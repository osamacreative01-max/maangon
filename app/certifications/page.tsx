import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, FileCheck2, Globe2, ArrowRight, Ruler } from "lucide-react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Certifications & Sourcing",
  description:
    "Certifications, sourcing origins and quality practices behind Moongoon Corporation's industrial work gloves and safety supplies.",
};

const ORIGINS = [
  { name: "Vietnam", flag: "/images/flag-vietnam.png" },
  { name: "Korea", flag: "/images/flag-korea.png" },
];

const PROMISES = [
  {
    icon: FileCheck2,
    title: "Documented claims only",
    body: "We only state certifications that apply to specific product lines. If a document matters to your purchase, ask and we'll share what applies.",
  },
  {
    icon: ShieldCheck,
    title: "Consistent quality control",
    body: "Products are sourced from established factories and checked for packaging accuracy, sizing and finish before they ship.",
  },
  {
    icon: Globe2,
    title: "Traceable sourcing",
    body: "Country of origin is shown per item on the catalog and on this site — most gloves are Made in Vietnam or Made in Korea.",
  },
];

export default function CertificationsPage() {
  const certs = siteConfig.certifications;

  return (
    <>
      {/* Hero */}
      <section className="panel-bg relative overflow-hidden py-16 text-white">
        <span className="absolute inset-x-0 top-0 h-1.5 bg-brand" aria-hidden />
        <div className="mx-auto max-w-7xl px-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">
            Quality &amp; Compliance
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-black leading-tight md:text-5xl">
            Certifications &amp; <span className="text-accent">Sourcing</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-zinc-300">
            We only state what we can document. Below are the certifications we
            hold for specific lines, where our products come from, and how we
            approach quality.
          </p>
        </div>
      </section>

      {/* Certifications list */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <h2 className="text-3xl font-black text-panel">
              Product-line <span className="text-accent">certifications</span>
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-600">
              Certifications apply per production line, not across the whole
              catalog. If you need documentation for a specific item number,
              ask us and we&apos;ll confirm what applies.
            </p>
          </Reveal>

          <div className="mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
            {certs.map((c, i) => (
              <Reveal key={c.name} delay={i * 100}>
                <div className="h-full rounded-2xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_18px_40px_-16px_rgba(35,31,32,0.25)]">
                  <div className="flex items-start gap-5">
                    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-zinc-100 bg-zinc-50">
                      <Image
                        src={c.badge}
                        alt={
                          c.name.includes("ISO")
                            ? `${c.name} certification badge`
                            : `${c.appliesTo} origin`
                        }
                        fill
                        sizes="80px"
                        className="object-contain p-1.5"
                      />
                      <span className="absolute bottom-1 right-1 rounded bg-panel px-1 py-0.5 text-[8px] font-bold uppercase tracking-wider text-brand">
                        {c.name}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-panel">{c.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-brand-dark">
                        Applies to: {c.appliesTo}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 leading-relaxed text-zinc-600">{c.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Origins */}
      <section className="stripe-bg py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <h2 className="text-3xl font-black text-panel">
              Made in <span className="text-accent">Vietnam &amp; Korea</span>
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-600">
              We import from established factories in Vietnam and Korea. Every
              item on this site and in our catalog shows its country of origin —
              just look for the slanted tag, or filter by origin on any category
              page.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
            {ORIGINS.map((o, i) => (
              <Reveal key={o.name} delay={i * 100}>
                <div className="flex items-center gap-5 rounded-2xl border border-zinc-200 bg-white p-6">
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md border border-zinc-100">
                    <Image
                      src={o.flag}
                      alt={`${o.name} flag`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-panel">{o.name}</h3>
                    <p className="mt-1 text-sm text-zinc-500">
                      Gloves, apparel and more — imported direct.
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality promise */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <h2 className="text-3xl font-black text-panel">
              How we approach <span className="text-accent">quality</span>
            </h2>
          </Reveal>
          <div className="mt-8 grid max-w-6xl gap-6 md:grid-cols-3">
            {PROMISES.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-zinc-200 bg-white p-8">
                  <p.icon size={30} className="text-brand-dark" />
                  <h3 className="mt-4 text-lg font-bold text-panel">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={250}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4 rounded-2xl bg-panel px-8 py-10 text-center text-white">
              <div className="text-left">
                <h3 className="text-xl font-black">
                  Need fit guidance for glove orders?
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Our sizing guide covers palm measurement and the S–XL runs used
                  across the catalog.
                </p>
              </div>
              <Link
                href="/sizing-guide"
                className="inline-flex items-center gap-2 rounded bg-brand px-5 py-3 font-bold text-black transition-colors hover:bg-brand-dark"
              >
                <Ruler size={16} /> View sizing guide <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
