import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import StatCounter from "@/components/StatCounter";
import StockImage from "@/components/StockImage";
import StatementReveal from "@/components/about/StatementReveal";
import ValueStack, { type Value } from "@/components/about/ValueStack";
import { CATEGORIES } from "@/data/categories";
import { TOTAL_PRODUCTS, TOTAL_CATEGORIES } from "@/data/products";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Moongoon Corporation imports work gloves and safety supplies from Vietnam and Korea and distributes them wholesale from Little Ferry, New Jersey to distributors, retailers and contractors.",
};

const VALUES: Value[] = [
  {
    tag: "Quality",
    title: "Checked before it ships",
    body: "Reliable, durable and cost-effective gloves and safety supplies, with packaging, sizing and finish checked before an order leaves the warehouse.",
    photo: "warehouseAisle",
    points: ["Packaging checked", "Sizing and finish checked", "ISO 9001:2015 rubber line"],
  },
  {
    tag: "Customers",
    title: "Partners, not one-off orders",
    body: "We build long-term relationships through trust, steady stock and a sales team that picks up the phone.",
    photo: "forkliftLoading",
    points: ["One sales desk, one invoice", "Reply within one business day", "Mon–Fri, 8 AM–4 PM EST"],
  },
  {
    tag: "Supply",
    title: "Import handled end to end",
    body: "We buy from the factory, bring the containers in and hold the stock, so you buy from a US company on wholesale terms.",
    photo: "shipCranes",
    points: ["Factories in Vietnam and Korea", "Stock held in Little Ferry, NJ", "Case, bundle or pallet orders"],
  },
  {
    tag: "Responsibility",
    title: "Responsible by default",
    body: "We are committed to responsible and sustainable practices across sourcing and operations.",
    photo: "roadAerial",
    points: ["Established factory partners", "Country of origin on every item", "Documented claims only"],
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
  const facts = [
    { value: "Vietnam · Korea", label: "Where we buy" },
    { value: `${TOTAL_PRODUCTS}+`, label: "Products" },
    { value: String(TOTAL_CATEGORIES), label: "Categories" },
    { value: "Little Ferry, NJ", label: "Where we ship from" },
  ];

  return (
    <>
      {/* 1. Hero */}
      <PageHero
        size="lg"
        photo="containers"
        eyebrow="About Moongoon"
        title="The importer behind the glove aisle."
        crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
        description={
          <p>
            {siteConfig.company} imports work gloves and safety supplies from
            Vietnam and Korea and distributes them wholesale from Little Ferry,
            New Jersey.
          </p>
        }
      >
        <dl className="grid grid-cols-2 border-t border-white/15 pt-6 md:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`flex flex-col-reverse gap-1 py-2 ${i % 2 === 1 ? "pl-4" : ""} md:px-6 ${
                i === 0 ? "md:pl-0" : "md:border-l md:border-white/15"
              }`}
            >
              <dt className="text-xs uppercase tracking-[0.18em] text-zinc-400">{f.label}</dt>
              <dd className="font-display text-xl font-bold lg:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* 2. Statement — words light up on scroll */}
      <StatementReveal
        eyebrow="What we do"
        text="We buy at the factory, bring the containers home and keep the stock in New Jersey, so the businesses that outfit working crews never run short."
        accent={["factory,", "containers", "New", "Jersey,"]}
      />

      {/* 3. Story */}
      <section className="bg-[#f4f3f0] py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 lg:grid-cols-12">
          {/* Photo collage */}
          <div className="grid aspect-[7/6] grid-cols-6 grid-rows-6 gap-3 md:gap-4 lg:col-span-7">
            <div className="photo-frame relative col-span-4 row-span-4">
              <Image
                src="/images/hero-jobsite.jpg"
                alt="Mason laying block while wearing red-dipped work gloves"
                fill
                sizes="(max-width: 1024px) 66vw, 33vw"
                className="photo-zoom object-cover"
              />
            </div>
            <div className="photo-frame relative col-span-2 row-span-3">
              <StockImage photo="dockDoors" sizes="(max-width: 1024px) 33vw, 16vw" className="photo-zoom" />
            </div>
            <div className="relative col-span-2 row-span-3 flex flex-col justify-end rounded-xl bg-brand p-5 text-panel">
              <p className="font-display text-4xl font-bold md:text-5xl">
                <StatCounter value={`${TOTAL_PRODUCTS}+`} />
              </p>
              <p className="mt-1 text-sm font-semibold">Products in the catalog</p>
            </div>
            <div className="photo-frame relative col-span-4 row-span-2">
              <StockImage photo="warehouseWarm" sizes="(max-width: 1024px) 66vw, 33vw" className="photo-zoom" />
            </div>
          </div>

          <div className="lg:col-span-5">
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
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="btn-primary">
                Explore the catalog <ArrowRight size={17} />
              </Link>
              <a href={siteConfig.catalogPdf} download className="btn-ghost-dark">
                <Download size={17} /> Catalog PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Values — stacking cards */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brand-dark">How we work</p>
              <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
                Four promises behind every pallet.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-zinc-600 lg:col-span-5">
              The same four rules run our buying, our warehouse and our sales
              desk, whether you order one case or a full truck.
            </p>
          </div>
          <ValueStack values={VALUES} />
        </div>
      </section>

      {/* 5. Mission & vision */}
      <section className="relative isolate overflow-hidden bg-panel py-28 text-white md:py-36">
        <div className="absolute inset-0 -z-10 opacity-60">
          <StockImage photo="portDusk" sizes="100vw" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#141213] via-[#141213]/80 to-[#141213]/60" />
        <div className="mx-auto grid max-w-7xl gap-16 px-4 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-brand">Our mission</p>
            <p className="mt-6 font-display text-2xl leading-snug md:text-[2.6rem] md:leading-tight">
              To be the dependable supply partner behind safe, productive crews,
              with consistent quality, honest lead times and pricing that works
              for wholesale buyers.
            </p>
          </div>
          <div className="lg:border-l lg:border-white/15 lg:pl-16">
            <p className="eyebrow text-brand">Our vision</p>
            <p className="mt-6 font-display text-2xl leading-snug text-zinc-300 md:text-[2.6rem] md:leading-tight">
              To be the importer of choice for work gloves and safety supplies,
              known for quality products, reliable service and long-term
              partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Who we serve */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand-dark">Who we serve</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              Ten kinds of business we supply.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600">
              {TOTAL_PRODUCTS} products across {TOTAL_CATEGORIES} categories,
              from {CATEGORIES[0].name.toLowerCase()} to{" "}
              {CATEGORIES[CATEGORIES.length - 1].name.toLowerCase()}.
            </p>
            <div className="photo-frame relative mt-10 hidden aspect-[4/3] lg:block">
              <StockImage photo="truckDusk" sizes="40vw" className="photo-zoom" />
            </div>
          </div>
          <ul className="self-stretch border-t border-zinc-200 lg:col-span-6 lg:col-start-7 lg:flex lg:flex-col">
            {AUDIENCE.map((a, i) => (
              <li key={a} className="border-b border-zinc-200 lg:flex-1">
                <Link
                  href="/contact"
                  className="group flex h-full min-h-[64px] items-center gap-5 py-4 text-xl text-panel md:text-2xl"
                >
                  <span className="w-8 shrink-0 text-sm font-semibold text-brand-dark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="transition-colors group-hover:text-brand-dark">{a}</span>
                  <ArrowUpRight
                    size={18}
                    className="ml-auto shrink-0 text-zinc-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-dark"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Close */}
      <CtaBand photo="roadAerial" tall />
    </>
  );
}
