import { NextResponse } from "next/server";
import { quoteRequestSchema } from "@/lib/quote-schema";

/**
 * POST /api/quote — receives quote requests and contact inquiries.
 *
 * Layers:
 * 1. zod validation (shared with the client forms)
 * 2. honeypot field (bots fill it → fake success, nothing sent)
 * 3. best-effort in-memory rate limit (5 requests / 15 min per IP)
 * 4. email delivery via Resend REST API when RESEND_API_KEY is set;
 *    otherwise the request is logged to the console and the response says
 *    `delivered: false` so the UI can show an honest fallback (call/email us).
 *
 * TODO confirm with client: final inbox address and Resend (or SMTP) account.
 */

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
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

function buildEmailBody(data: {
  inquiryType: string;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  message?: string;
  items?: {
    sku: string;
    name: string;
    label?: string;
    sizes?: string;
    packaging?: string;
    origin?: string;
    qty: number;
  }[];
}): string {
  const lines: string[] = [
    `Inquiry type: ${data.inquiryType}`,
    `Full name: ${data.name}`,
    data.company ? `Company: ${data.company}` : null,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    "",
    data.message ? `Message:\n${data.message}` : "Message: (none)",
  ].filter((l): l is string => l !== null);

  if (data.items?.length) {
    lines.push("", `Quote list (${data.items.length} line(s)):`);
    for (const i of data.items) {
      const detail = [i.label, i.sizes, i.packaging, i.origin]
        .filter(Boolean)
        .join(" · ");
      lines.push(`- ${i.sku} — ${i.name}${detail ? ` (${detail})` : ""} × ${i.qty}`);
    }
  }

  lines.push("", "— Sent from the moongooncorp.com contact form");
  return lines.join("\n");
}

async function sendViaResend(subject: string, text: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const to = process.env.QUOTE_TO_EMAIL ?? "sales@moongooncorp.com";
  const from = process.env.RESEND_FROM ?? "Moongoon Website <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, subject, text }),
    });
    if (!res.ok) {
      console.error("[api/quote] Resend error:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("[api/quote] Resend fetch failed:", err);
    return false;
  }
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = quoteRequestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot: checked BEFORE validation-adjacent logic. Bots that fill the
  // hidden `website` field get a fake success so they can't probe the schema.
  // (read as unknown; not part of the zod schema on purpose)
  const honeypot = (json as { website?: unknown })?.website;
  if (typeof honeypot === "string" && honeypot !== "") {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests — please try again in a few minutes." },
      { status: 429 }
    );
  }

  const hasItems = (data.items?.length ?? 0) > 0;
  const subject = hasItems
    ? `${data.inquiryType} — ${data.name} (${data.items!.length} line(s))`
    : `${data.inquiryType} — ${data.name}${data.company ? ` (${data.company})` : ""}`;

  const text = buildEmailBody({
    inquiryType: data.inquiryType,
    name: data.name,
    company: data.company || undefined,
    email: data.email,
    phone: data.phone || undefined,
    message: data.message || undefined,
    items: data.items ?? [],
  });

  // Always log so nothing is silently lost while email is unconfigured.
  console.log(`\n[api/quote] ${subject}\n${text}\n`);

  const delivered = await sendViaResend(subject, text);

  return NextResponse.json({ ok: true, delivered });
}
