import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT, answerOffline } from "@/lib/chat-knowledge";

/**
 * POST /api/chat — the website assistant.
 *
 * Body: { messages: { role: "user" | "assistant"; content: string }[] }
 * Reply: plain text, streamed as it is written.
 *
 * With ANTHROPIC_API_KEY set (Vercel → Project → Settings → Environment
 * Variables), answers come from Claude using the whole catalog as its
 * reference (lib/chat-knowledge.ts). Without a key, or if the API fails, the
 * built-in search answers instead so the chat always responds.
 * The `x-chat-mode` response header says which one answered ("ai"/"offline").
 */

const MODEL = "claude-opus-5-5";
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

function textResponse(text: string, mode: "ai" | "offline", status = 200) {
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

  const turns = messages.map((m) => ({ role: m.role as "user" | "assistant", content: m.content as string }));
  const offline = () => answerOffline(turns);
  if (!process.env.ANTHROPIC_API_KEY) {
    return textResponse(offline(), "offline");
  }

  const client = new Anthropic();
  let stream;
  try {
    stream = client.beta.messages.stream({
      model: MODEL,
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
    return textResponse(offline(), "offline");
  }

  const encoder = new TextEncoder();
  const body$ = new ReadableStream<Uint8Array>({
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

  return new Response(body$, {
    headers: { "content-type": "text/plain; charset=utf-8", "x-chat-mode": "ai", "cache-control": "no-store" },
  });
}
