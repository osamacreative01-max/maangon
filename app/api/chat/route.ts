import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT, answerOffline, compactSystemPrompt } from "@/lib/chat-knowledge";
import type { Turn } from "@/lib/chat-offline";

/**
 * POST /api/chat — the website assistant.
 *
 * Body: { messages: { role: "user" | "assistant"; content: string }[] }
 * Reply: plain text, streamed as it is written.
 *
 * Answers come from the first AI service with a key set in the environment
 * (Vercel → Project → Settings → Environment Variables), tried in this order:
 *   ANTHROPIC_API_KEY   Claude (paid)
 *   GEMINI_API_KEY      Google Gemini, free tier (aistudio.google.com/apikey)
 *   GROQ_API_KEY        Groq, free tier (console.groq.com/keys)
 *   OPENROUTER_API_KEY  OpenRouter free models (openrouter.ai/keys)
 * The model can be changed with GEMINI_MODEL / GROQ_MODEL / OPENROUTER_MODEL.
 * If a service is out of free quota or down, the next one is tried; with no
 * key or no service answering, the built-in search answers (lib/chat-offline)
 * so the chat always responds. The reference is built from /data
 * (lib/chat-knowledge.ts). The `x-chat-mode` response header says who
 * answered: "claude", "gemini", "groq", "openrouter" or "offline".
 */

const CLAUDE_MODEL = "claude-opus-5-5";
// A free service that hasn't started answering within this time (busy or
// overloaded) is skipped for the next one, so visitors aren't kept waiting.
const START_TIMEOUT_MS = 9_000;
const TOTAL_TIMEOUT_MS = 30_000; // per request, including the whole reply
const MAX_TURNS = 12; // most recent messages kept per request
const MAX_CHARS = 1000; // per visitor message

// Best-effort in-memory rate limit: 30 messages / 15 minutes per IP.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 30;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function parseMessages(body: unknown): Anthropic.MessageParam[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) {
    return null;
  }
  const list = (body as { messages: unknown[] }).messages
    .filter(
      (m): m is { role: "user" | "assistant"; content: string } =>
        !!m &&
        typeof m === "object" &&
        ((m as { role?: unknown }).role === "user" || (m as { role?: unknown }).role === "assistant") &&
        typeof (m as { content?: unknown }).content === "string" &&
        (m as { content: string }).content.trim() !== "",
    )
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  // The conversation must start with the visitor and end with their question.
  while (list.length && list[0].role !== "user") list.shift();
  if (!list.length || list[list.length - 1].role !== "user") return null;
  return list;
}

function textResponse(text: string, mode: string, status = 200) {
  return new Response(text, {
    status,
    headers: { "content-type": "text/plain; charset=utf-8", "x-chat-mode": mode, "cache-control": "no-store" },
  });
}

export async function POST(req: Request) {
  if (rateLimited(clientIp(req))) {
    return textResponse(
      "You've sent a lot of messages in a short time. Please wait a few minutes, or call us at 201-814-0813.",
      "offline",
      429,
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return textResponse("Sorry, I couldn't read that message.", "offline", 400);
  }
  const messages = parseMessages(body);
  if (!messages) return textResponse("Sorry, I couldn't read that message.", "offline", 400);

  const turns: Turn[] = messages.map((m) => ({ role: m.role as Turn["role"], content: m.content as string }));
  const offline = () => answerOffline(turns);

  if (process.env.ANTHROPIC_API_KEY) {
    const stream = claudeStream(messages, offline);
    if (stream) return streamResponse(stream, "claude");
  }

  for (const provider of freeProviders()) {
    const res = await openAiCompatible(provider, turns);
    if (res) return streamResponse(sseText(res, provider.name, offline), provider.name);
  }

  return textResponse(offline(), "offline");
}

function streamResponse(body: ReadableStream<Uint8Array>, mode: string) {
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "x-chat-mode": mode, "cache-control": "no-store" },
  });
}

// ---------------------------------------------------------------------------
// Free services (OpenAI-compatible chat APIs)
// ---------------------------------------------------------------------------

type Provider = { name: string; url: string; key: string; model: string; compact: boolean };

function freeProviders(): Provider[] {
  const env = process.env;
  const list: Provider[] = [];
  if (env.GEMINI_API_KEY) {
    const url = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
    // Gemini's free tier has a large context, so it gets the whole catalog.
    list.push({ name: "gemini", url, key: env.GEMINI_API_KEY, model: env.GEMINI_MODEL || "gemini-flash-latest", compact: false });
    // Flash-Lite has its own, larger free quota: used when Flash runs out.
    list.push({ name: "gemini", url, key: env.GEMINI_API_KEY, model: "gemini-flash-lite-latest", compact: false });
  }
  if (env.GROQ_API_KEY) {
    list.push({
      name: "groq",
      url: "https://api.groq.com/openai/v1/chat/completions",
      key: env.GROQ_API_KEY,
      model: env.GROQ_MODEL || "llama-3.3-70b-versatile",
      compact: true, // free tier allows only a few thousand tokens a minute
    });
  }
  if (env.OPENROUTER_API_KEY) {
    list.push({
      name: "openrouter",
      url: "https://openrouter.ai/api/v1/chat/completions",
      key: env.OPENROUTER_API_KEY,
      model: env.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free",
      compact: true,
    });
  }
  if (env.AI_API_KEY && env.AI_BASE_URL && env.AI_MODEL) {
    // Any other OpenAI-compatible service (Cerebras, Mistral, Together, ...).
    list.push({
      name: "custom",
      url: `${env.AI_BASE_URL.replace(/\/+$/, "")}/chat/completions`,
      key: env.AI_API_KEY,
      model: env.AI_MODEL,
      compact: env.AI_COMPACT !== "false",
    });
  }
  return list;
}

/** Starts a streamed reply; null if the service refuses (quota, bad key, down). */
async function openAiCompatible(p: Provider, turns: Turn[]): Promise<Response | null> {
  const abort = new AbortController();
  const startTimer = setTimeout(() => abort.abort(new Error("no answer in time")), START_TIMEOUT_MS);
  setTimeout(() => abort.abort(new Error("reply took too long")), TOTAL_TIMEOUT_MS);
  try {
    const res = await fetch(p.url, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${p.key}` },
      body: JSON.stringify({
        model: p.model,
        stream: true,
        temperature: 0.4,
        max_tokens: 700,
        messages: [{ role: "system", content: p.compact ? compactSystemPrompt(turns) : SYSTEM_PROMPT }, ...turns],
      }),
      signal: abort.signal,
    });
    clearTimeout(startTimer);
    if (res.ok && res.body) return res;
    console.error(`[chat] ${p.name} (${p.model}) returned ${res.status}`, (await res.text()).slice(0, 300));
  } catch (err) {
    console.error(`[chat] ${p.name} (${p.model}) unreachable or too slow`, err);
  }
  return null;
}

/** Turns a server-sent-events chat stream into plain text. */
function sseText(res: Response, name: string, offline: () => string): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  return new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      let buffer = "";
      try {
        const reader = res.body!.getReader();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const data = line.trim();
            if (!data.startsWith("data:")) continue;
            const json = data.slice(5).trim();
            if (!json || json === "[DONE]") continue;
            try {
              const text = JSON.parse(json)?.choices?.[0]?.delta?.content;
              if (typeof text === "string" && text) {
                sent = true;
                controller.enqueue(encoder.encode(text));
              }
            } catch {
              // ignore keep-alive or partial lines
            }
          }
        }
      } catch (err) {
        console.error(`[chat] ${name} stream failed`, err);
      }
      // Nothing came through: give the built-in answer so the visitor still gets a reply.
      if (!sent) controller.enqueue(encoder.encode(offline()));
      controller.close();
    },
  });
}

// ---------------------------------------------------------------------------
// Claude (paid, when ANTHROPIC_API_KEY is set)
// ---------------------------------------------------------------------------

function claudeStream(messages: Anthropic.MessageParam[], offline: () => string): ReadableStream<Uint8Array> | null {
  const client = new Anthropic();
  let stream;
  try {
    stream = client.beta.messages.stream({
      model: CLAUDE_MODEL,
      max_tokens: 2048,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      // The reference is the same on every request, so it is cached.
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral", ttl: "1h" } }],
      messages,
    });
  } catch (err) {
    console.error("[chat] could not start Claude request", err);
    return null;
  }

  const encoder = new TextEncoder();
  return new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sent = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal" && !sent) {
          controller.enqueue(encoder.encode(offline()));
        }
      } catch (err) {
        if (err instanceof Anthropic.AuthenticationError) {
          console.error("[chat] ANTHROPIC_API_KEY is invalid");
        } else if (err instanceof Anthropic.RateLimitError) {
          console.error("[chat] Anthropic rate limit reached");
        } else if (err instanceof Anthropic.APIError) {
          console.error(`[chat] Anthropic API error ${err.status}`, err.message);
        } else {
          console.error("[chat] stream failed", err);
        }
        // Fall back to the built-in answer so the visitor still gets a reply.
        if (!sent) controller.enqueue(encoder.encode(offline()));
      } finally {
        controller.close();
      }
    },
  });
}
