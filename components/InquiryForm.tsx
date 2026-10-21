"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send, Phone, Mail, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { quoteRequestSchema, type QuoteRequest } from "@/lib/quote-schema";
import { useQuoteStore, type QuoteItem } from "@/lib/quote-store";
import { siteConfig, CONTACT } from "@/data/site";

type Props = {
  /** Include the quote-list items in the payload (quote page). */
  withItems?: boolean;
  submitLabel?: string;
  /** Prefill a message (contact page uses a general-inquiry default). */
  defaultMessage?: string;
};

function toQuoteItemInput(i: QuoteItem) {
  return {
    sku: i.sku,
    productSlug: i.productSlug,
    name: i.name,
    label: i.label,
    sizes: i.sizes,
    packaging: i.packaging,
    origin: i.origin,
    image: i.image,
    qty: i.qty,
  };
}

export default function InquiryForm({
  withItems = false,
  submitLabel = "Send Quote Request",
  defaultMessage = "",
}: Props) {
  const items = useQuoteStore((s) => s.items);
  const clear = useQuoteStore((s) => s.clear);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [delivered, setDelivered] = useState(true);
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuoteRequest>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      message: defaultMessage,
    },
  });

  const onSubmit = async (values: QuoteRequest) => {
    setStatus("sending");
    setServerError(null);
    try {
      const payload = {
        ...values,
        items: withItems ? items.map(toQuoteItemInput) : [],
        // Honeypot — humans never see this field; bots fill it.
        website: honeypot,
      };
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok: boolean; delivered?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerError(data.error ?? "Something went wrong — please call us instead.");
        return;
      }
      setDelivered(Boolean(data.delivered));
      setStatus("done");
      reset();
      setHoneypot("");
      if (withItems) clear();
    } catch {
      setStatus("error");
      setServerError("Network error — please call us instead.");
    }
  };

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center">
        <CheckCircle2 size={44} className="mx-auto text-brand-dark" />
        <h3 className="mt-4 text-xl font-black text-panel">Request received</h3>
        {delivered ? (
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Thank you — our team will review your request and reply by email,
            usually within one business day.
          </p>
        ) : (
          <div className="mt-3 rounded-lg bg-zinc-50 p-4 text-left text-sm text-zinc-600">
            <p className="font-semibold text-panel">Your details were validated.</p>
            <p className="mt-1">
              Online delivery is not configured on this site yet, so please
              reach us directly — we don&apos;t want your request lost:
            </p>
          </div>
        )}
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={CONTACT.tel}
            className="inline-flex items-center gap-2 rounded bg-brand px-4 py-2.5 text-sm font-bold text-black hover:bg-brand-dark"
          >
            <Phone size={15} /> Call {siteConfig.phone}
          </a>
          <a
            href={CONTACT.mail}
            className="inline-flex items-center gap-2 rounded border border-zinc-300 px-4 py-2.5 text-sm font-semibold hover:border-brand"
          >
            <Mail size={15} /> {siteConfig.email}
          </a>
          <Link
            href="/products"
            className="inline-flex items-center rounded px-4 py-2.5 text-sm font-semibold text-brand-dark hover:underline"
            onClick={() => setTimeout(() => setStatus("idle"), 0)}
          >
            Continue browsing
          </Link>
        </div>
      </div>
    );
  }

  const field =
    "w-full rounded-md border bg-white px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-zinc-400";
  const okBorder = "border-zinc-300 focus:border-brand focus:ring-2 focus:ring-brand/20";
  const errBorder = "border-accent-red focus:border-accent-red focus:ring-2 focus:ring-accent-red/20";

  const errMsg = (key: keyof QuoteRequest) =>
    errors[key]?.message as string | undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Honeypot — hidden from humans */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-name" className="mb-1 block text-sm font-semibold text-zinc-700">
            Name *
          </label>
          <input
            id="qf-name"
            type="text"
            autoComplete="name"
            className={`${field} ${errMsg("name") ? errBorder : okBorder}`}
            {...register("name")}
          />
          {errMsg("name") && (
            <p className="mt-1 text-xs text-accent-red">{errMsg("name")}</p>
          )}
        </div>

        <div>
          <label htmlFor="qf-company" className="mb-1 block text-sm font-semibold text-zinc-700">
            Company
          </label>
          <input
            id="qf-company"
            type="text"
            autoComplete="organization"
            className={`${field} ${okBorder}`}
            {...register("company")}
          />
        </div>

        <div>
          <label htmlFor="qf-email" className="mb-1 block text-sm font-semibold text-zinc-700">
            Email *
          </label>
          <input
            id="qf-email"
            type="email"
            autoComplete="email"
            className={`${field} ${errMsg("email") ? errBorder : okBorder}`}
            {...register("email")}
          />
          {errMsg("email") && (
            <p className="mt-1 text-xs text-accent-red">{errMsg("email")}</p>
          )}
        </div>

        <div>
          <label htmlFor="qf-phone" className="mb-1 block text-sm font-semibold text-zinc-700">
            Phone
          </label>
          <input
            id="qf-phone"
            type="tel"
            autoComplete="tel"
            className={`${field} ${errMsg("phone") ? errBorder : okBorder}`}
            {...register("phone")}
          />
          {errMsg("phone") && (
            <p className="mt-1 text-xs text-accent-red">{errMsg("phone")}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="qf-message" className="mb-1 block text-sm font-semibold text-zinc-700">
          {withItems ? "Message (optional)" : "How can we help? *"}
        </label>
        <textarea
          id="qf-message"
          rows={withItems ? 4 : 5}
          className={`${field} ${errMsg("message") ? errBorder : okBorder} resize-y`}
          placeholder={
            withItems
              ? "Delivery location, target dates, or anything we should know…"
              : "Tell us about your requirements…"
          }
          {...register("message")}
        />
        {errMsg("message") && (
          <p className="mt-1 text-xs text-accent-red">{errMsg("message")}</p>
        )}
      </div>

      {serverError && (
        <p className="rounded-md bg-accent-red/10 px-3 py-2 text-sm font-semibold text-accent-red">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded bg-brand px-6 py-3 font-bold text-black transition-colors hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send size={16} /> {submitLabel}
          </>
        )}
      </button>

      <p className="text-xs text-zinc-400">
        No prices online — we reply with wholesale pricing. Prefer to talk?{" "}
        <a href={CONTACT.tel} className="font-semibold text-brand-dark hover:underline">
          Call {siteConfig.phone}
        </a>
      </p>
    </form>
  );
}
