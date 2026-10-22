import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import { CATEGORIES } from "@/data/categories";
import { TOTAL_PRODUCTS, TOTAL_CATEGORIES } from "@/data/products";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Moongoon Corporation is a professional importer and supplier of industrial work gloves and safety supplies, serving distributors, retailers, contractors and industrial buyers worldwide.",
};

const VALUES = [
  {
    title: "Quality Products",
    body: "We source and supply reliable, durable and cost-effective gloves and safety supplies — and we verify quality before it ships.",
  },
  {
    title: "Customer Focus",
    body: "We build long-term partnerships through trust, service and responsive support, not one-off transactions.",
  },
  {
    title: "Global Supply",
    body: "We serve distributors, retailers and industrial buyers across multiple markets, with import logistics handled end to end.",
  },
  {
    title: "Sustainable Practices",
    body: "We are committed to responsible and sustainable business practices across sourcing and operations.",
  },
];

const AUDIENCE = [
  "Distributors",
  "Retailers",
  "Contractors",
  "Industrial buyers",
  "Janitorial & sanitation suppliers",
  "Construction & demolition crews",
  "Restaurants & food processing",
  "Healthcare providers",
  "Property management companies",
  "Government & institutions",
];

export default function AboutPage() {
  const stats = [
    { value: `${TOTAL_PRODUCTS}+`, label: "Catalog Products" },
    { value: String(TOTAL_CATEGORIES), label: "Product Categories" },
    ...(siteConfig.stats.countries
      ? [{ value: String(siteConfig.stats.countries), label: "Countries Served" }]
      : []),
    ...(siteConfig.stats.years
      ? [{ value: `${siteConfig.stats.years}+`, label: "Years in Business" }]
      : []),
  ];

  return (
    <>
      {/* Hero */}
      <section className="panel-bg relative overflow-hidden py-16 text-white">
        <span className="absolute inset-x-0 top-0 h-1.5 bg-brand" aria-hidden />
        <div className="mx-auto max-w-7xl px-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">
            About Our Company
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-black leading-tight md:text-5xl">
            A trusted partner in{" "}
            <span className="text-accent">industrial hand protection</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-zinc-300">
            Professional importer and supplier of industrial work gloves and
            safety supplies — dedicated to quality, reliability and honest B2B
            service.
          </p>
        </div>
      </section>

      {/* Story + image */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative">
                <div className="wedge relative aspect-[4/3] overflow-hidden rounded-xl border border-zinc-200">
                  <Image
                    src="/images/hero-jobsite.jpg"
                    alt="Worker laying block while wearing red-dipped work gloves"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 left-6 rounded-sm bg-brand px-5 py-3 shadow-lg shadow-brand/30">
                  <p className="text-xs font-bold uppercase tracking-wider text-panel">
                    Wholesale &amp; B2B
                  </p>
                  <p className="text-sm font-extrabold text-panel">
                    Serving buyers worldwide
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <h2 className="text-3xl font-black text-panel">
                Who <span className="text-accent">We Are</span>
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-zinc-600">
                We are a professional importer and supplier of industrial work
                gloves, dedicated to providing high-quality hand protection
                solutions to businesses worldwide. From general-purpose knit
                gloves to wet-work rubber, examination disposables, hi-vis
                apparel and jobsite consumables, our catalog covers the everyday
                needs of working crews.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-zinc-600">
                With a strong commitment to reliability, quality and customer
                satisfaction, we serve B2B and wholesale customers — importing
                and distributing products from{" "}
                <strong className="text-panel">Vietnam</strong> and{" "}
                <strong className="text-panel">Korea</strong> to buyers in the
                USA and worldwide.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {VALUES.map((v, i) => (
                  <Reveal key={v.title} delay={220 + i * 90}>
                    <div className="h-full rounded-lg border border-zinc-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-md">
                      <h3 className="flex items-center gap-2 font-bold text-panel">
                        <span className="h-2 w-2 rounded-full bg-brand" />
                        {v.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {v.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Stats */}
          <Reveal delay={100}>
            <div
              className={`mt-16 grid grid-cols-2 gap-6 rounded-2xl bg-panel px-6 py-10 text-center${
                stats.length > 2 ? " md:grid-cols-4" : ""
              }`}
            >
              {stats.map((s) => (
                <div key={s.label} className="text-white">
                  <div className="text-3xl font-black md:text-4xl">
                    <StatCounter value={s.value} />
                  </div>
                  <div className="mt-1 text-sm font-medium text-zinc-400">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="stripe-bg py-16">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-zinc-200 bg-white p-8">
              <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">
                Our Mission
              </span>
              <p className="mt-4 leading-relaxed text-zinc-600">
                To be the dependable supply partner behind safe, productive
                crews — delivering consistent quality, honest lead times and
                pricing that works for wholesale buyers.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-2xl border border-zinc-200 bg-white p-8">
              <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">
                Our Vision
              </span>
              <p className="mt-4 leading-relaxed text-zinc-600">
                To be the importer of choice for industrial work gloves and
                safety supplies — recognized for quality products, reliable
                service and long-term partnerships with distributors and
                industrial buyers.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who we serve */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <h2 className="text-center text-3xl font-black text-panel">
              Who <span className="text-accent">We Serve</span>
            </h2>
          </Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {AUDIENCE.map((a, i) => (
              <Reveal key={a} delay={i * 60}>
                <span className="inline-block rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-brand">
                  {a}
                </span>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-12 text-center">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded bg-brand px-6 py-3 font-bold text-black transition-colors hover:bg-brand-dark"
              >
                Explore the catalog <ArrowRight size={16} />
              </Link>
              <p className="mt-3 text-sm text-zinc-500">
                {TOTAL_PRODUCTS} products across {TOTAL_CATEGORIES} categories —{" "}
                {CATEGORIES.slice(0, 3)
                  .map((c) => c.name)
                  .join(", ")}
                …
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
