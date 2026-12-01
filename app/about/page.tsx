import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Ship, SearchCheck, Handshake, Building2 } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import StockImage from "@/components/StockImage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Moongoon Corp. is an importer and distributor specializing in industrial safety work gloves, hand protection solutions, personal protective equipment and industrial supplies.",
};

// All copy on this page is the client's own text (brief section 5.2).
const WHAT_WE_DO = [
  {
    icon: Ship,
    title: "Import & Distribution",
    body: "Sourcing and distributing industrial safety work gloves, PPE, and industrial supplies to meet the evolving needs of the market.",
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

export default function AboutPage() {
  return (
    <>
      <PageBanner
        tag="About Us"
        title="Your Trusted Partner in Industrial Hand Protection"
        text="An importer and distributor specializing in industrial safety work gloves, hand protection, PPE and industrial supplies."
        photo="hiVisCrew"
        crumbs={[{ href: "/", label: "Home" }, { label: "About Us" }]}
      />

      {/* Introduction */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="image" className="photo-frame relative aspect-[4/3]">
            <Image
              src="/hero.webp"
              alt="Worker wearing white and red-dipped work gloves from the Moongoon range"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="photo-zoom object-cover"
            />
          </div>
          <div>
            <span data-reveal="up" className="tag">Who we are</span>
            <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight text-panel md:text-5xl">
              A specialized industrial safety business
            </h2>
            <p data-reveal="up-3" className="mt-6 text-lg leading-relaxed text-zinc-600">
              Moongoon Corp. is an importer and distributor specializing in
              industrial safety work gloves, hand protection solutions, personal
              protective equipment, and industrial supplies.
            </p>
            <p data-reveal="up-3" className="mt-4 leading-relaxed text-zinc-600">
              Our focus is on connecting quality products from manufacturers and
              trusted brands with the needs of businesses and industrial
              professionals. We are committed to providing reliable products,
              competitive solutions, and professional business service.
            </p>
            <p data-reveal="up-3" className="mt-4 leading-relaxed text-zinc-600">
              With a specialized focus on hand protection and workplace safety,
              we aim to deliver products that support safety, comfort, and
              productivity across a wide range of industries.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-[#f6f4ef] py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span data-reveal="up" className="tag">Our mission</span>
          <p data-reveal="up-3" className="mt-6 text-2xl font-medium leading-snug text-panel md:text-4xl">
            Our mission is to provide reliable industrial safety solutions
            through strategic product sourcing, effective distribution, and
            strong business partnerships.
          </p>
          <p data-reveal="up-3" className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600">
            We believe that quality products, integrity, and consistent service
            are the foundation of sustainable business growth.
          </p>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-panel py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span data-reveal="up" className="tag tag-light">What we do</span>
            <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight md:text-5xl">
              From sourcing to supply, one dependable partner
            </h2>
            <div data-reveal="image" className="photo-frame relative mt-10 aspect-[4/3]">
              <StockImage photo="warehouseAisle" sizes="(max-width: 1024px) 100vw, 40vw" className="photo-zoom" />
            </div>
          </div>
          <ul data-reveal-stagger="up" className="grid gap-px self-center overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2 lg:col-span-7">
            {WHAT_WE_DO.map((w) => (
              <li key={w.title} className="bg-panel p-8 transition-colors duration-300 hover:bg-[#2c2829]">
                <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-brand text-panel">
                  <w.icon size={26} strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 text-xl md:text-2xl">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-400">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Commitment */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
          <div>
            <span data-reveal="up" className="tag">Our commitment</span>
            <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight text-panel md:text-5xl">
              Built on trust, transparency, reliability and mutual growth
            </h2>
            <p data-reveal="up-3" className="mt-6 text-lg leading-relaxed text-zinc-600">
              At Moongoon, we believe that successful business relationships are
              built on trust, transparency, reliability, and mutual growth.
            </p>
            <p data-reveal="up-3" className="mt-4 leading-relaxed text-zinc-600">
              We are committed to working closely with our suppliers and
              customers to create long-term value while continuously expanding
              our product portfolio and business opportunities.
            </p>
            <div data-reveal="up-3" className="mt-10 flex flex-wrap items-center gap-6 border-t border-zinc-200 pt-8">
              <Image src="/images/badge-iso.png" alt="ISO 9001:2015 certification mark" width={72} height={72} className="h-16 w-auto" />
              <Image src="/images/badge-jasanz.png" alt="JAS-ANZ accreditation mark" width={72} height={72} className="h-14 w-auto" />
              <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
                ISO 9001:2015 applies to our premium heavy-duty rubber glove
                line made in Korea.
              </p>
            </div>
          </div>
          <div data-reveal="image" className="photo-frame relative aspect-[4/3]">
            <StockImage photo="forkliftLoading" sizes="(max-width: 1024px) 100vw, 50vw" className="photo-zoom" />
          </div>
        </div>
      </section>

      {/* Growing together */}
      <section className="relative isolate overflow-hidden bg-panel text-white">
        <div className="absolute inset-0 -z-10">
          <StockImage photo="containers" sizes="100vw" />
          <div className="absolute inset-0 bg-[#111]/75" />
        </div>
        <div className="mx-auto max-w-4xl px-4 py-24 text-center md:py-32">
          <span data-reveal="up" className="tag tag-light">Growing together</span>
          <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight md:text-5xl">
            We welcome opportunities to collaborate
          </h2>
          <p data-reveal="up-3" className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-200">
            We welcome opportunities to collaborate with manufacturers,
            established brands, and business partners who share our commitment
            to quality, workplace safety, and sustainable growth. Together, we
            aim to build stronger partnerships and bring better industrial
            safety solutions to the market.
          </p>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-brand">
            {siteConfig.slogan}
          </p>
          <div data-reveal="up-3" className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact?type=brand" className="btn-primary">
              Partner With Us <ArrowRight size={17} />
            </Link>
            <Link href="/products" className="btn-ghost-light">
              Explore Our Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
