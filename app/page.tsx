import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone, Mail, Download } from "lucide-react";
import CinematicHero from "@/components/home/CinematicHero";
import SupplyChain from "@/components/home/SupplyChain";
import StockImage from "@/components/StockImage";
import StatCounter from "@/components/StatCounter";
import { CATEGORIES } from "@/data/categories";
import { TOTAL_PRODUCTS, TOTAL_CATEGORIES } from "@/data/products";
import { siteConfig, CONTACT } from "@/data/site";

const BUYERS = [
  { name: "Distributors", note: "Full-case and pallet replenishment across every line." },
  { name: "Retailers & hardware stores", note: "Individually tagged gloves, ready for the peg hook." },
  { name: "Contractors & construction", note: "Gloves, hi-vis, boots, tarps and sandbags for the site." },
  { name: "Janitorial & sanitation", note: "Rubber, PVC and disposable gloves in bulk." },
  { name: "Food service & healthcare", note: "Latex, vinyl and nitrile examination gloves." },
  { name: "Property & facilities", note: "Seasonal winter wear and everyday site supplies." },
];

const BRANDS = ["SHOWA", "Shamrock", "Emerald", "Total Max", "Jacata", "Sigma"];

const STEPS = [
  {
    title: "Send us your list",
    body: "Build a quote list from the catalog or email the SKUs, sizes and quantities you need.",
  },
  {
    title: "Get wholesale pricing",
    body: "Our sales team replies with case and pallet pricing, stock on hand and lead times.",
  },
  {
    title: "Ship from New Jersey",
    body: "We pick, wrap and load from Little Ferry, or arrange freight to your warehouse.",
  },
];

export default function Home() {
  const facts = [
    { value: "Korea · Vietnam", label: "Factory origins" },
    { value: `${TOTAL_PRODUCTS}+`, label: "Products in stock lines" },
    { value: String(TOTAL_CATEGORIES), label: "Product categories" },
    { value: "Little Ferry, NJ", label: "Warehouse" },
  ];

  return (
    <>
      {/* 1. Cinematic hero */}
      <CinematicHero facts={facts} />

      {/* 2. Who we are: importer, not a shop */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-brand-dark">Who we are</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              A New Jersey importer that keeps the shelves full.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
              {siteConfig.company} imports industrial work gloves and safety
              supplies and distributes them wholesale across the United States.
              We are not a web shop: we are the supplier behind the distributor,
              the hardware store and the contractor&apos;s storeroom.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 sm:max-w-md">
              <div>
                <p className="font-display text-5xl font-bold text-panel">
                  <StatCounter value={`${TOTAL_PRODUCTS}+`} />
                </p>
                <p className="mt-1 text-sm text-zinc-500">Products across the catalog</p>
              </div>
              <div>
                <p className="font-display text-5xl font-bold text-panel">
                  <StatCounter value={String(TOTAL_CATEGORIES)} />
                </p>
                <p className="mt-1 text-sm text-zinc-500">Product categories</p>
              </div>
            </div>
            <Link href="/about" className="link-draw mt-10 inline-flex items-center gap-2 font-semibold text-panel">
              Read our story <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="photo-frame relative col-span-2 aspect-[16/10]">
              <StockImage photo="warehouseWarm" sizes="(max-width: 1024px) 100vw, 50vw" className="photo-zoom" />
            </div>
            <div className="photo-frame relative aspect-[4/3]">
              <StockImage photo="dockDoors" sizes="(max-width: 1024px) 50vw, 25vw" className="photo-zoom" />
            </div>
            <div className="photo-frame relative aspect-[4/3] bg-[#f4f5f7]">
              <Image
                src="/hero.webp"
                alt="Worker wearing white and red-dipped work gloves from the Moongoon range"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="photo-zoom object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Supply chain — pinned scroll story */}
      <SupplyChain />

      {/* 4. Who we supply */}
      <section className="bg-[#f4f3f0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brand-dark">Who we supply</p>
              <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
                Six kinds of buyer, one supplier on the invoice.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-zinc-600 lg:col-span-5">
              Most of our customers resell or use our goods every day. They come
              to us for steady stock, wholesale pricing and a team that answers
              the phone.
            </p>
          </div>

          <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-zinc-300 bg-zinc-300 sm:grid-cols-2 lg:grid-cols-3">
            {BUYERS.map((b, i) => (
              <li
                key={b.name}
                className="group bg-[#f4f3f0] p-8 transition-colors duration-300 hover:bg-white"
              >
                <p className="text-sm font-semibold text-brand-dark">0{i + 1}</p>
                <h3 className="mt-3 text-2xl text-panel transition-colors group-hover:text-brand-dark">{b.name}</h3>
                <p className="mt-2 text-zinc-600">{b.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Distribution categories */}
      <section id="categories" className="bg-panel py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow text-brand">Distribution categories</p>
              <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
                What comes off our trucks
              </h2>
            </div>
            <Link href="/products" className="btn-ghost-light">
              Browse the full catalog <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="group relative flex aspect-[4/5] flex-col overflow-hidden rounded-xl bg-[#f4f5f7] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="relative flex-1">
                  {c.image && (
                    <Image
                      src={c.image}
                      alt={c.name}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-contain p-[12%] mix-blend-multiply transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="flex items-center justify-between gap-3 bg-[#1b1819] px-4 py-4 md:px-5">
                  <h3 className="text-base leading-tight text-white md:text-lg">{c.name}</h3>
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border sm:flex border-white/20 text-white transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-black">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Brands & origins */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-brand-dark">Brands and origins</p>
              <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
                Known names and our own factory lines.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-zinc-600">
                We carry established glove brands next to our own imported
                lines, made in Vietnam and Korea. Our premium heavy-duty rubber
                gloves are produced under ISO 9001:2015.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                {[
                  { src: "/images/flag-vietnam.png", alt: "Flag of Vietnam", label: "Made in Vietnam" },
                  { src: "/images/flag-korea.png", alt: "Flag of South Korea", label: "Made in Korea" },
                ].map((o) => (
                  <div key={o.label} className="flex items-center gap-3">
                    <Image src={o.src} alt={o.alt} width={44} height={30} className="h-[30px] w-auto rounded-sm border border-zinc-200" />
                    <span className="font-semibold text-panel">{o.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-5">
                <Image src="/images/badge-iso.png" alt="ISO 9001:2015 certification mark" width={72} height={72} className="h-16 w-auto" />
                <Image src="/images/badge-jasanz.png" alt="JAS-ANZ accreditation mark" width={72} height={72} className="h-14 w-auto" />
                <Link href="/certifications" className="link-draw text-sm font-semibold text-panel">
                  See certifications
                </Link>
              </div>
            </div>

            <ul className="grid grid-cols-2 self-center border-l border-t border-zinc-200 sm:grid-cols-3 lg:col-span-7">
              {BRANDS.map((b) => (
                <li
                  key={b}
                  className="flex aspect-[3/2] items-center justify-center border-b border-r border-zinc-200 px-4 text-center font-display text-2xl font-bold tracking-tight text-zinc-400 transition-colors duration-300 hover:text-panel md:text-3xl"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. How wholesale ordering works */}
      <section className="bg-[#f4f3f0] py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-12 lg:items-center">
          <div className="photo-frame relative aspect-[4/5] lg:col-span-5">
            <StockImage photo="warehouseAisle" sizes="(max-width: 1024px) 100vw, 40vw" className="photo-zoom" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-brand-dark">Wholesale ordering</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              Three steps from quote to delivery.
            </h2>
            <ol className="mt-10 space-y-0 border-t border-zinc-300">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-zinc-300 py-7">
                  <span className="font-display text-3xl font-bold text-brand-dark">0{i + 1}</span>
                  <div>
                    <h3 className="text-2xl text-panel">{s.title}</h3>
                    <p className="mt-2 text-zinc-600">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-zinc-500">
              {siteConfig.pricing}. Office hours {siteConfig.hours}.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Closing band */}
      <section className="relative isolate overflow-hidden bg-panel text-white">
        <div className="absolute inset-0 -z-10">
          <StockImage photo="truckDusk" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0c0c]/90 via-[#0d0c0c]/60 to-[#0d0c0c]/20" />
        </div>
        <div className="mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-center px-4 py-24">
          <p className="eyebrow text-brand">Open an account</p>
          <h2 className="mt-4 max-w-[14ch] text-[clamp(2.6rem,6vw,5.8rem)] leading-[0.98]">
            Stock your shelves from New Jersey.
          </h2>
          <p className="mt-6 max-w-lg text-lg text-zinc-300">
            Tell us what you move each month. We&apos;ll come back with pricing,
            stock and a delivery plan.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary group">
              <Mail size={17} /> Request a quote
            </Link>
            <a href={CONTACT.tel} className="btn-ghost-light">
              <Phone size={17} /> Call {siteConfig.phone}
            </a>
            <a href={siteConfig.catalogPdf} download className="btn-ghost-light">
              <Download size={17} /> Catalog PDF
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
