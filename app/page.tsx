import Image from "next/image";
import Link from "next/link";
import { Phone, ClipboardList, FileText, Mail, Download } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import Marquee from "@/components/Marquee";
import ProductCarousel from "@/components/ProductCarousel";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import { CATEGORIES } from "@/data/categories";
import { TOTAL_PRODUCTS, TOTAL_CATEGORIES, featuredProducts } from "@/data/products";
import { siteConfig, CONTACT } from "@/data/site";

const VALUES = [
  {
    title: "Quality Products",
    body: "We source and supply reliable, durable and cost-effective gloves and safety supplies.",
  },
  {
    title: "Customer Focus",
    body: "We build long-term partnerships through trust, service and responsive support.",
  },
  {
    title: "Global Supply",
    body: "We serve distributors, retailers and industrial buyers in multiple markets worldwide.",
  },
  {
    title: "Sustainable Practices",
    body: "We are committed to responsible and sustainable business practices.",
  },
];

const STEPS = [
  {
    icon: ClipboardList,
    title: "Browse the Catalog",
    body: "Explore gloves, apparel, footwear and jobsite supplies across every category.",
  },
  {
    icon: FileText,
    title: "Build Your Quote List",
    body: "Add the SKUs and sizes you need — quantities are indicative, no online pricing.",
  },
  {
    icon: Mail,
    title: "Get Your Custom Quote",
    body: "Send one request and our team responds with wholesale pricing and availability.",
  },
];

export default function Home() {
  const picks = featuredProducts(8);
  const gear = featuredProducts(6);

  // Stat cells — the grid columns must follow this count, otherwise the dark
  // bar renders half-empty when the optional stats are unconfigured.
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
      {/* 1. Hero slider (5 slides) */}
      <HeroSlider />

      {/* 2. Category marquee */}
      <Marquee />

      {/* 3. About + stats */}
      <section id="about" className="stripe-bg py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative">
                <div className="wedge relative aspect-[4/3] overflow-hidden rounded-xl border border-zinc-200">
                  <Image
                    src="/images/hero-jobsite.jpg"
                    alt="Mason laying block while wearing red-dipped work gloves"
                    fill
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
              <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">
                About Our Company
              </span>
              <h2 className="mt-3 text-3xl font-black leading-tight text-panel md:text-4xl">
                Your Trusted Partner in Industrial{" "}
                <span className="text-accent">Work Gloves</span>
              </h2>
              <p className="mt-5 leading-relaxed text-zinc-600">
                We are a professional importer and supplier of industrial work
                gloves, dedicated to providing high-quality hand protection
                solutions to businesses worldwide.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-zinc-600">
                With a strong commitment to reliability, quality and customer
                satisfaction, we serve B2B and wholesale customers — including
                distributors, retailers, contractors and industrial buyers. Our
                products are designed to meet the demands of various industries,
                helping workers stay safe, comfortable and productive.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {VALUES.map((v, i) => (
                  <Reveal key={v.title} delay={200 + i * 100}>
                    <div className="h-full rounded-lg border border-zinc-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-md">
                      <h3 className="flex items-center gap-2 font-bold text-panel">
                        <span className="h-2 w-2 rounded-full bg-brand" />
                        {v.title}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-600">{v.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Count-up stats (computed from data; optional stats stay hidden) */}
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

      {/* 4. Popular Picks */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">
                  Popular Picks
                </span>
                <h2 className="mt-2 text-3xl font-black text-panel md:text-4xl">
                  Frequently <span className="text-accent">Requested</span>
                </h2>
              </div>
              <Link
                href="/products"
                className="text-sm font-bold text-panel underline-offset-4 hover:text-brand-dark hover:underline"
              >
                View all products →
              </Link>
            </div>
          </Reveal>
          <ProductCarousel products={picks} />
        </div>
      </section>

      {/* 5. Product Categories */}
      <section id="categories" className="stripe-bg py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <div className="mb-10 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">
                Shop by Category
              </span>
              <h2 className="mt-2 text-3xl font-black text-panel md:text-4xl">
                Product <span className="text-accent">Categories</span>
              </h2>
              <p className="mt-3 text-zinc-500">
                {TOTAL_PRODUCTS} products across {TOTAL_CATEGORIES} categories
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 80}>
                <Link
                  href={`/category/${c.slug}`}
                  className="group relative block h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_18px_40px_-16px_rgba(35,31,32,0.3)]"
                >
                  <span className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="stripe-bg relative h-72 overflow-hidden xl:h-96">
                    {c.image && (
                      <Image
                        src={c.image}
                        alt={c.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    )}
                  </div>
                  <div className="border-t border-zinc-200 p-4">
                    <h3 className="font-bold text-panel transition-colors group-hover:text-brand-dark">
                      {c.name}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500">{c.tagline}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Gear */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">
                  Specially Selected
                </span>
                <h2 className="mt-2 text-3xl font-black text-panel md:text-4xl">
                  Featured <span className="text-accent">Gear</span>
                </h2>
              </div>
              <Link
                href="/products"
                className="rounded-sm bg-brand px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-brand-dark"
              >
                View All Products
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {gear.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How wholesale ordering works */}
      <section className="stripe-bg py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">
                Simple Process
              </span>
              <h2 className="mt-2 text-3xl font-black text-panel md:text-4xl">
                How Wholesale <span className="text-accent">Ordering Works</span>
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <div className="relative h-full rounded-2xl border border-zinc-200 bg-white p-8 text-center">
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-panel px-3.5 py-1.5 text-sm font-black text-brand">
                    {i + 1}
                  </span>
                  <s.icon size={34} className="mx-auto mt-2 text-brand-dark" />
                  <h3 className="mt-4 text-lg font-bold text-panel">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA banner (catalog back-cover style) */}
      <section className="panel-bg relative overflow-hidden py-16 text-white">
        {/* Background image with dark overlay for readability */}
        <Image
          src="/images/hero-jobsite.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden
        />
        <span
          className="absolute inset-0 bg-panel/85"
          aria-hidden
        />
        <span className="absolute inset-x-0 top-0 z-10 h-1.5 bg-brand" aria-hidden />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          <Reveal>
            <h2 className="text-3xl font-black md:text-4xl">
              Wholesale &amp; Bulk Orders <span className="text-accent">Welcome</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-300">
              Competitive wholesale pricing available. Contact us today for a
              personalized quote — no online pricing, just honest B2B service.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={CONTACT.tel}
                className="inline-flex items-center gap-2 rounded-sm bg-brand px-6 py-3 font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                <Phone size={17} /> Call {siteConfig.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-6 py-3 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
              >
                <Mail size={17} /> Request a Quote
              </Link>
              <a
                href={siteConfig.catalogPdf}
                download
                className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-6 py-3 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
              >
                <Download size={17} /> Download Catalog (PDF)
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
