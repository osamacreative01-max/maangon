import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import StatCounter from "@/components/StatCounter";
import { CATEGORIES } from "@/data/categories";
import { TOTAL_PRODUCTS, TOTAL_CATEGORIES } from "@/data/products";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Moongoon Corporation imports work gloves and safety supplies from Vietnam and Korea and distributes them wholesale from Little Ferry, New Jersey to distributors, retailers and contractors.",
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
      <PageHero
        size="lg"
        photo="containers"
        eyebrow="About Moongoon"
        title="The importer behind the glove aisle."
        crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
        description={
          <p>
            {siteConfig.company} imports industrial work gloves and safety
            supplies from Vietnam and Korea and distributes them wholesale from
            Little Ferry, New Jersey.
          </p>
        }
      />

      {/* Story */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 lg:grid-cols-12">
          <div className="photo-frame relative aspect-[4/5] lg:col-span-5">
            <Image
              src="/images/hero-jobsite.jpg"
              alt="Mason laying block while wearing red-dipped work gloves"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="photo-zoom object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-brand-dark">Who we are</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              Factory sourcing, US stock, wholesale terms.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600">
              From general-purpose knit gloves to wet-work rubber, examination
              disposables, hi-vis apparel and jobsite consumables, our catalog
              covers the everyday needs of working crews.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600">
              We import from established factories in{" "}
              <strong className="text-panel">Vietnam</strong> and{" "}
              <strong className="text-panel">Korea</strong>, hold the stock in
              New Jersey and sell to distributors, retailers, contractors and
              industrial buyers.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 sm:max-w-md">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-sm text-zinc-500">{s.label}</dt>
                  <dd className="font-display text-5xl font-bold text-panel">
                    <StatCounter value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f4f3f0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <p className="eyebrow text-brand-dark">How we work</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              Four things our customers count on.
            </h2>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-zinc-300 bg-zinc-300 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <li key={v.title} className="bg-[#f4f3f0] p-8 transition-colors duration-300 hover:bg-white">
                <p className="text-sm font-semibold text-brand-dark">0{i + 1}</p>
                <h3 className="mt-3 text-2xl text-panel">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-600">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-panel py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-brand">Our mission</p>
            <p className="mt-6 font-display text-3xl leading-tight md:text-4xl">
              To be the dependable supply partner behind safe, productive crews,
              with consistent quality, honest lead times and pricing that works
              for wholesale buyers.
            </p>
          </div>
          <div className="lg:border-l lg:border-white/15 lg:pl-16">
            <p className="eyebrow text-brand">Our vision</p>
            <p className="mt-6 font-display text-3xl leading-tight text-zinc-300 md:text-4xl">
              To be the importer of choice for work gloves and safety supplies,
              known for quality products, reliable service and long-term
              partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand-dark">Who we serve</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              Ten kinds of business we supply.
            </h2>
            <Link href="/products" className="btn-ghost-dark mt-10">
              Explore the catalog <ArrowRight size={17} />
            </Link>
            <p className="mt-4 text-sm text-zinc-500">
              {TOTAL_PRODUCTS} products across {TOTAL_CATEGORIES} categories, including{" "}
              {CATEGORIES.slice(0, 3)
                .map((c) => c.name)
                .join(", ")}
              .
            </p>
          </div>
          <ul className="grid self-start border-t border-zinc-200 sm:grid-cols-2 lg:col-span-7">
            {AUDIENCE.map((a, i) => (
              <li
                key={a}
                className="flex items-baseline gap-4 border-b border-zinc-200 py-5 text-xl text-panel sm:odd:pr-6 sm:even:pl-6"
              >
                <span className="w-8 shrink-0 text-sm font-semibold text-brand-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand photo="roadAerial" />
    </>
  );
}
