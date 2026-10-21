import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin, Printer, Smartphone } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import Reveal from "@/components/Reveal";
import { siteConfig, CONTACT, FULL_ADDRESS } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Call, email or send an online inquiry — Moongoon Corporation supplies industrial work gloves and safety supplies wholesale. Monday–Friday, 8 AM–4 PM EST.",
};

const DETAILS = [
  {
    icon: Phone,
    label: `Telephone — ${siteConfig.phone}`,
    href: CONTACT.tel,
    note: "T",
  },
  {
    icon: Smartphone,
    label: `Cell — ${siteConfig.cell}`,
    href: `tel:${siteConfig.cell.replace(/-/g, "")}`,
    note: "C",
  },
  {
    icon: Printer,
    label: `Fax — ${siteConfig.fax}`,
    note: "F",
  },
  {
    icon: Mail,
    label: siteConfig.email,
    href: CONTACT.mail,
    note: "E",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="panel-bg py-14 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">
            Get in touch
          </span>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">
            Contact <span className="text-accent">Us</span>
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Questions about products, packaging or wholesale pricing? Call us
            during business hours or send an inquiry — we respond within one
            business day.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            {/* Details */}
            <Reveal>
              <div>
                <h2 className="text-xl font-black text-panel">Reach out</h2>

                <ul className="mt-5 space-y-3">
                  {DETAILS.map((d) => (
                    <li key={d.label}>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-brand"
                        >
                          <d.icon size={19} className="shrink-0 text-brand-dark" />
                          <span className="font-semibold text-panel">{d.label}</span>
                          <span className="ml-auto rounded bg-zinc-100 px-1.5 py-0.5 text-xs font-bold text-zinc-500">
                            {d.note}
                          </span>
                        </a>
                      ) : (
                        <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                          <d.icon size={19} className="shrink-0 text-brand-dark" />
                          <span className="font-semibold text-panel">{d.label}</span>
                          <span className="ml-auto rounded bg-zinc-100 px-1.5 py-0.5 text-xs font-bold text-zinc-500">
                            {d.note}
                          </span>
                        </div>
                      )}
                    </li>
                  ))}

                  <li className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                    <MapPin size={19} className="mt-0.5 shrink-0 text-brand-dark" />
                    <span>
                      <a
                        href={CONTACT.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-panel hover:text-brand-dark"
                      >
                        {FULL_ADDRESS}
                      </a>
                      <span className="mt-1 block text-sm text-zinc-500">
                        Little Ferry, New Jersey — serving buyers in the USA and
                        worldwide.
                      </span>
                    </span>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                    <Clock size={19} className="mt-0.5 shrink-0 text-brand-dark" />
                    <span>
                      <span className="font-semibold text-panel">Business hours</span>
                      <span className="mt-1 block text-sm text-zinc-500">
                        {siteConfig.hours}
                      </span>
                    </span>
                  </li>
                </ul>

                <p className="mt-5 rounded-lg bg-zinc-100 px-4 py-3 text-sm text-zinc-600">
                  Distributors, retailers, contractors and industrial buyers —
                  wholesale and bulk orders are our core business.
                </p>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={120}>
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8">
                <h2 className="text-xl font-black text-panel">Send an inquiry</h2>
                <p className="mb-6 mt-1 text-sm text-zinc-500">
                  Prefer email? Write to{" "}
                  <a
                    href={CONTACT.mail}
                    className="font-semibold text-brand-dark hover:underline"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  or use the form below.
                </p>
                <InquiryForm
                  submitLabel="Send Inquiry"
                  defaultMessage="Hi, I'm interested in wholesale pricing for…"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
