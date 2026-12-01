import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Ship,
  SearchCheck,
  Handshake,
  Building2,
  ShieldCheck,
  Truck,
  BadgeCheck,
  Users,
  Phone,
} from "lucide-react";
import StockImage from "@/components/StockImage";
import BrandTile from "@/components/BrandTile";
import CategoryTile from "@/components/CategoryTile";
import ProductCard from "@/components/ProductCard";
import { BRANDS } from "@/data/brands";
import { CATEGORIES } from "@/data/categories";
import { ALL_PRODUCTS, productsByCategory, getProduct } from "@/data/products";
import { siteConfig, CONTACT } from "@/data/site";

// Brief section 5.2, "What We Do".
const APPROACH = [
  {
    icon: Ship,
    title: "Import & Distribution",
    body: "Sourcing and distributing industrial safety work gloves, PPE and industrial supplies to meet the evolving needs of the market.",
  },
  {
    icon: SearchCheck,
    title: "Product Sourcing",
    body: "Identifying quality products and innovative safety solutions from manufacturers and brands.",
  },
  {
    icon: Handshake,
    title: "Brand Partnerships",
    body: "Developing mutually beneficial relationships with brands and suppliers to expand market opportunities.",
  },
  {
    icon: Building2,
    title: "B2B Supply Solutions",
    body: "Supporting businesses with reliable products and professional service.",
  },
];

// Built from the brief's commitments (trust, transparency, reliability,
// mutual growth) and facts in the catalog.
const WHY = [
  {
    icon: ShieldCheck,
    title: "Hand protection specialists",
    body: "Our focus is industrial safety work gloves and hand protection, not a general online store.",
  },
  {
    icon: Truck,
    title: "Reliable distribution",
    body: "Stock held in Little Ferry, New Jersey and shipped to business customers by the case or the pallet.",
  },
  {
    icon: BadgeCheck,
    title: "Quality you can document",
    body: "Products from established factories in Vietnam and Korea, with certifications stated per product line.",
  },
  {
    icon: Users,
    title: "Long-term partnerships",
    body: "Trust, transparency, reliability and mutual growth guide every brand and customer relationship.",
  },
];

// Featured products: one strong item from each main line.
const FEATURED = [
  "red-coated-work-gloves",
  "showa-atlas-451",
  "emerald-6-mil-nitrile-gloves",
  "premium-heavy-duty-rubber-gloves",
  "reflective-dry-fit-hoodie",
  "jacata-steel-toe-boots",
  "sas-eyewear",
  "sigma-stretch-film",
];

export default function Home() {
  const featured = FEATURED.map((s) => getProduct(s)).filter((p) => p !== undefined);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden bg-panel text-white">
        <div className="absolute inset-0 -z-10">
          <StockImage photo="gloveWorker" sizes="100vw" priority className="hero-zoom" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111]/90 via-[#111]/70 to-[#111]/25" />
        </div>
        <div className="mx-auto flex min-h-[calc(100svh-var(--header-h))] max-w-7xl flex-col justify-center px-4 py-20 md:min-h-[640px] lg:min-h-[calc(100svh-var(--header-h))] lg:max-h-[820px]">
          <span className="enter-1 tag tag-light">Importer &amp; distributor · Little Ferry, NJ</span>
          <h1 className="enter-2 mt-6 max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.04]">
            Your Partner in Industrial <span className="text-brand">Hand Protection</span>
          </h1>
          <p className="enter-3 mt-6 max-w-2xl text-lg leading-relaxed text-zinc-200">
            {siteConfig.shortName} Corp. specializes in the import and distribution of
            industrial safety work gloves, personal protective equipment and
            industrial supplies, connecting quality products with business
            customers and building long-term partnerships with brands and
            manufacturers.
          </p>
          <div className="enter-4 mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/products" className="btn-primary">
              Explore Our Products <ArrowRight size={17} />
            </Link>
            <Link href="/contact?type=supplier" className="btn-ghost-light">
              Become a Supplier Partner
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Brand logos */}
      <section className="bg-[#f6f4ef] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 data-reveal="up-2" className="mx-auto max-w-2xl text-center text-2xl leading-snug text-panel md:text-3xl">
            Building partnerships with quality brands across hand protection and workplace supplies
          </h2>
          <div data-reveal-stagger="up" className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 md:grid-cols-4">
            {BRANDS.map((b) => (
              <BrandTile key={b.slug} brand={b} compact />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/brands" className="link-draw text-sm font-semibold uppercase tracking-[0.1em] text-panel">
              View all brands
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Company introduction */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="image" className="photo-frame relative aspect-[4/3]">
            <Image
              src="/images/hero-jobsite.jpg"
              alt="Mason laying block while wearing red-dipped work gloves"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="photo-zoom object-cover"
            />
          </div>
          <div>
            <span data-reveal="up" className="tag">About us</span>
            <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight text-panel md:text-5xl">
              Your Trusted Partner in Industrial Hand Protection
            </h2>
            <p data-reveal="up-3" className="mt-6 text-lg leading-relaxed text-zinc-600">
              {siteConfig.shortName} Corp. is an importer and distributor specializing in
              industrial safety work gloves, hand protection solutions, personal
              protective equipment and industrial supplies.
            </p>
            <p data-reveal="up-3" className="mt-4 leading-relaxed text-zinc-600">
              We connect quality products from manufacturers and trusted brands
              with the needs of businesses and industrial professionals, with a
              commitment to reliable products, competitive solutions and
              professional business service.
            </p>
            <ul data-reveal-stagger="up" className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Industrial safety work gloves", "Personal protective equipment", "Packaging & shipping supplies", "General industrial supplies"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-panel">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-dark mt-10">
              Learn more about us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Product categories */}
      <section className="bg-[#f6f4ef] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span data-reveal="up" className="tag">Product categories</span>
            <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight text-panel md:text-5xl">What we distribute</h2>
            <p data-reveal="up-3" className="mt-4 text-lg text-zinc-600">
              {ALL_PRODUCTS.length} catalog products across eight categories of
              hand protection, PPE and industrial supplies.
            </p>
          </div>
          <div data-reveal-stagger="up" className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {CATEGORIES.map((c) => (
              <CategoryTile key={c.slug} category={c} count={productsByCategory(c.slug).length} />
            ))}
          </div>
          <div data-reveal="up" className="mt-10 text-center">
            <Link href="/products" className="btn-primary">
              Explore all categories <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Featured products */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span data-reveal="up" className="tag">Featured products</span>
              <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight text-panel md:text-5xl">From the Moongoon catalog</h2>
            </div>
            <Link href="/products" className="link-draw text-sm font-semibold uppercase tracking-[0.1em] text-panel">
              View all products
            </Link>
          </div>
          <div data-reveal-stagger="up" className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Business approach & distribution capabilities */}
      <section className="bg-panel py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <span data-reveal="up" className="tag tag-light">What we do</span>
              <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight md:text-5xl">
                Our business approach and distribution capabilities
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-zinc-300">
              Our mission is to provide reliable industrial safety solutions
              through strategic product sourcing, effective distribution and
              strong business partnerships.
            </p>
          </div>
          <div data-reveal-stagger="up" className="mt-14 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH.map((a, i) => (
              <div key={a.title} className="group bg-panel p-8 transition-colors duration-300 hover:bg-[#2c2829]">
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-brand text-panel transition-transform duration-300 group-hover:-translate-y-0.5">
                    <a.icon size={26} strokeWidth={1.8} />
                  </span>
                  <span className="text-sm font-semibold text-zinc-500">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-xl md:text-2xl">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-400">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Brand partnership & supplier opportunities */}
      <section className="bg-[#f6f4ef] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2">
            <div data-reveal="image" className="photo-frame relative aspect-[4/3]">
              <StockImage photo="leatherGloves" sizes="(max-width: 1024px) 100vw, 50vw" className="photo-zoom" />
            </div>
          </div>
          <div>
            <span data-reveal="up" className="tag">Brand partnership</span>
            <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight text-panel md:text-5xl">
              Supplier and brand partnership opportunities
            </h2>
            <p data-reveal="up-3" className="mt-6 text-lg leading-relaxed text-zinc-600">
              We welcome opportunities to collaborate with manufacturers,
              established brands and business partners who share our commitment
              to quality, workplace safety and sustainable growth.
            </p>
            <p data-reveal="up-3" className="mt-4 leading-relaxed text-zinc-600">
              Together, we aim to build stronger partnerships and bring better
              industrial safety solutions to the market.
            </p>
            <div data-reveal="up-3" className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact?type=supplier" className="btn-primary">
                Become a Supplier Partner <ArrowRight size={17} />
              </Link>
              <Link href="/brands" className="btn-ghost-dark">
                See our brands
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Why partner with Moongoon */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span data-reveal="up" className="tag">Why Moongoon</span>
            <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight text-panel md:text-5xl">Why partner with Moongoon</h2>
          </div>
          <div data-reveal-stagger="up" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w) => (
              <div
                key={w.title}
                className="group rounded-xl border border-zinc-200 p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.3)]"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fff6e3] text-brand-dark">
                  <w.icon size={26} strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 text-xl text-panel">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-600">{w.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-lg font-medium uppercase tracking-[0.12em] text-panel">
            Quality Products. Reliable Distribution. Strong Partnerships.
          </p>
        </div>
      </section>

      {/* 9. Contact & business inquiry */}
      <section className="relative isolate overflow-hidden bg-panel text-white">
        <div className="absolute inset-0 -z-10">
          <StockImage photo="warehouseAisle" sizes="100vw" />
          <div className="absolute inset-0 bg-[#111]/75" />
        </div>
        <div className="mx-auto max-w-4xl px-4 py-24 text-center md:py-32">
          <span data-reveal="up" className="tag tag-light">Business inquiries</span>
          <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight md:text-5xl">Let&apos;s Connect</h2>
          <p data-reveal="up-3" className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-200">
            Whether you are interested in our products, wholesale opportunities
            or becoming a business partner, we welcome the opportunity to
            connect with you.
          </p>
          <div data-reveal="up-3" className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Contact Us <ArrowRight size={17} />
            </Link>
            <a href={CONTACT.tel} className="btn-ghost-light">
              <Phone size={16} /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
