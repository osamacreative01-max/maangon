"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send, Phone, Mail, CheckCircle2 } from "lucide-react";
import { INQUIRY_TYPES, quoteRequestSchema, type QuoteRequest } from "@/lib/quote-schema";
import { siteConfig, CONTACT } from "@/data/site";

/** `?type=` values used by links across the site → inquiry type. */
const TYPE_FROM_QUERY: Record<string, QuoteRequest["inquiryType"]> = {
  brand: "Brand Partnership",
  supplier: "Supplier Inquiry",
  wholesale: "Wholesale Inquiry",
  product: "Product Inquiry",
  general: "General Business Inquiry",
};

/**
 * Business inquiry form (brief section 5.5): full name, company, business
 * email, phone, inquiry type and message. Spam protection: a hidden honeypot
 * field plus a per-IP rate limit in /api/quote. A product page link
 * (?type=product&product=<slug>) preselects the type and names the product.
 */
export default function InquiryForm({ productName }: { productName?: Record<string, string> }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [delivered, setDelivered] = useState(true);
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<QuoteRequest>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: {
      inquiryType: undefined,
      name: "",
      company: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  // Preselect from the link the visitor came through.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const type = TYPE_FROM_QUERY[params.get("type") ?? ""];
    if (type) setValue("inquiryType", type);
    const slug = params.get("product");
    const name = slug && productName?.[slug];
    if (name) setValue("message", `I would like more information about ${name}: `);
  }, [setValue, productName]);

  const onSubmit = async (values: QuoteRequest) => {
    setStatus("sending");
    setServerError(null);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Honeypot — humans never see this field; bots fill it.
        body: JSON.stringify({ ...values, items: [], website: honeypot }),
      });
      const data = (await res.json()) as { ok: boolean; delivered?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerError(data.error ?? "Something went wrong. Please call or email us instead.");
        return;
      }
      setDelivered(Boolean(data.delivered));
      setStatus("done");
      reset();
      setHoneypot("");
    } catch {
      setStatus("error");
      setServerError("Network error. Please call or email us instead.");
    }
  };

  if (status === "done") {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center" role="status">
        <CheckCircle2 size={44} className="mx-auto text-brand-dark" />
        <h3 className="mt-4 text-3xl text-panel">Thank you, we received your inquiry</h3>
        {delivered ? (
          <p className="mt-3 leading-relaxed text-zinc-600">
            Our team will review it and reply by email, usually within one business day.
          </p>
        ) : (
          <p className="mt-3 leading-relaxed text-zinc-600">
            Your details were checked, but email delivery is not switched on for this
            site yet. Please also reach us directly so nothing is missed:
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={CONTACT.tel} className="btn-primary">
            <Phone size={15} /> {siteConfig.phone}
          </a>
          <a href={CONTACT.mail} className="btn-ghost-dark">
            <Mail size={15} /> {siteConfig.email}
          </a>
        </div>
      </div>
    );
  }

  const field =
    "w-full rounded-md border bg-white px-4 py-3 text-base text-panel outline-none transition-colors placeholder:text-zinc-400";
  const okBorder = "border-zinc-300 focus:border-brand focus:ring-2 focus:ring-brand/25";
  const errBorder = "border-accent-red focus:border-accent-red focus:ring-2 focus:ring-accent-red/20";
  const label = "mb-1.5 block text-sm font-semibold text-panel";
  const errMsg = (key: keyof QuoteRequest) => errors[key]?.message as string | undefined;
  const err = (k: keyof QuoteRequest) =>
    errMsg(k) ? (
      <p id={`qf-${k}-err`} className="mt-1.5 text-sm text-accent-red">
        {errMsg(k)}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot — hidden from humans */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-name" className={label}>
            Full Name *
          </label>
          <input
            id="qf-name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errMsg("name")}
            aria-describedby={errMsg("name") ? "qf-name-err" : undefined}
            className={`${field} ${errMsg("name") ? errBorder : okBorder}`}
            {...register("name")}
          />
          {err("name")}
        </div>

        <div>
          <label htmlFor="qf-company" className={label}>
            Company Name
          </label>
          <input id="qf-company" type="text" autoComplete="organization" className={`${field} ${okBorder}`} {...register("company")} />
        </div>

        <div>
          <label htmlFor="qf-email" className={label}>
            Business Email *
          </label>
          <input
            id="qf-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errMsg("email")}
            aria-describedby={errMsg("email") ? "qf-email-err" : undefined}
            className={`${field} ${errMsg("email") ? errBorder : okBorder}`}
            {...register("email")}
          />
          {err("email")}
        </div>

        <div>
          <label htmlFor="qf-phone" className={label}>
            Phone Number
          </label>
          <input
            id="qf-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errMsg("phone")}
            aria-describedby={errMsg("phone") ? "qf-phone-err" : undefined}
            className={`${field} ${errMsg("phone") ? errBorder : okBorder}`}
            {...register("phone")}
          />
          {err("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="qf-inquiryType" className={label}>
          Inquiry Type *
        </label>
        <select
          id="qf-inquiryType"
          defaultValue=""
          aria-invalid={!!errMsg("inquiryType")}
          aria-describedby={errMsg("inquiryType") ? "qf-inquiryType-err" : undefined}
          className={`${field} ${errMsg("inquiryType") ? errBorder : okBorder} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23231f20' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}
          {...register("inquiryType")}
        >
          <option value="" disabled>
            Select an inquiry type
          </option>
          {INQUIRY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {err("inquiryType")}
      </div>

      <div>
        <label htmlFor="qf-message" className={label}>
          Message *
        </label>
        <textarea
          id="qf-message"
          rows={6}
          aria-invalid={!!errMsg("message")}
          aria-describedby={errMsg("message") ? "qf-message-err" : undefined}
          className={`${field} ${errMsg("message") ? errBorder : okBorder} resize-y`}
          placeholder="Tell us about the products, brands or partnership you have in mind"
          {...register("message")}
        />
        {err("message")}
      </div>

      {serverError && (
        <p className="rounded-md bg-accent-red/10 px-4 py-3 text-sm font-semibold text-accent-red" role="alert">
          {serverError}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send size={16} /> Send Inquiry
          </>
        )}
      </button>
    </form>
  );
}
