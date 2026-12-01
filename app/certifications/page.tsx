import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, FileCheck2, Globe2, ArrowRight, Ruler } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import StockImage from "@/components/StockImage";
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
      <PageHero
        photo="warehouseAisle"
        eyebrow="Quality and sourcing"
        title="Certifications and where our goods are made."
        crumbs={[{ href: "/", label: "Home" }, { label: "Certifications" }]}
        description={
          <p>
            We only state what we can document: the certifications held for
            specific lines, the countries we import from, and how we check
            quality before goods ship.
          </p>
        }
      />

      {/* Certifications */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand-dark">Product-line certifications</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              Certified per line, never across the board.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600">
              Certifications apply to a production line, not the whole
              catalog. Need documentation for a specific item number? Ask and
              we&apos;ll confirm what applies.
            </p>
          </div>
          <div className="grid gap-4 lg:col-span-7">
            {certs.map((c) => (
              <article
                key={c.name}
                className="grid gap-6 rounded-xl border border-zinc-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_18px_40px_-20px_rgba(20,18,19,0.35)] sm:grid-cols-[96px_1fr] md:p-8"
              >
                <div className="relative h-24 w-24 overflow-hidden rounded-lg bg-[#f4f5f7]">
                  <Image
                    src={c.badge}
                    alt={`${c.name} mark`}
                    fill
                    sizes="96px"
                    className="object-contain p-2 mix-blend-multiply"
                  />
                </div>
                <div>
                  <h3 className="text-3xl text-panel">{c.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-dark">
                    Applies to: {c.appliesTo}
                  </p>
                  <p className="mt-4 leading-relaxed text-zinc-600">{c.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Origins */}
      <section className="bg-panel py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow text-brand">Countries of origin</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              Made in Vietnam and Korea.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
              We import from established factories in both countries. Every
              item on this site and in the catalog shows its country of origin,
              and each category page can be filtered by it.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {ORIGINS.map((o) => (
                <div key={o.name} className="flex items-center gap-4 rounded-xl border border-white/15 p-5">
                  <Image
                    src={o.flag}
                    alt={`Flag of ${o.name}`}
                    width={64}
                    height={44}
                    className="h-11 w-auto rounded"
                  />
                  <div>
                    <p className="font-display text-2xl font-bold">{o.name}</p>
                    <p className="text-sm text-zinc-400">Gloves, apparel and more</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="photo-frame relative aspect-[4/3] lg:col-span-6">
            <StockImage photo="shipCranes" sizes="(max-width: 1024px) 100vw, 50vw" className="photo-zoom" />
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="bg-[#f4f3f0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl">
            <p className="eyebrow text-brand-dark">Quality</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              How we keep every shipment right.
            </h2>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-zinc-300 bg-zinc-300 md:grid-cols-3">
            {PROMISES.map((p) => (
              <li key={p.title} className="bg-[#f4f3f0] p-8 transition-colors duration-300 hover:bg-white">
                <p.icon size={30} className="text-brand-dark" />
                <h3 className="mt-5 text-2xl text-panel">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-600">{p.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-xl bg-panel p-8 text-white md:flex-row md:items-center md:p-10">
            <div>
              <h3 className="text-2xl md:text-3xl">Ordering gloves by size?</h3>
              <p className="mt-2 text-zinc-400">
                Our sizing guide covers palm measurement and the S–XL runs used
                across the catalog.
              </p>
            </div>
            <Link href="/sizing-guide" className="btn-primary shrink-0">
              <Ruler size={17} /> Open the sizing guide <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand photo="dockDoors" />
    </>
  );
}
