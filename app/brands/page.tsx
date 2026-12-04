import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import BrandTile from "@/components/BrandTile";
import StockImage from "@/components/StockImage";
import { BRANDS } from "@/data/brands";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  title: "Our Brands",
  description:
    "Moongoon Corp.'s portfolio of brands across industrial safety, hand protection and workplace supplies, including SHOWA, Emerald, Shamrock, SAS Safety Corp and Sigma Stretch Film.",
};

// Copy from the client's brief (section 5.3).
export default function BrandsPage() {
  return (
    <>
      <PageBanner
        title="Building Strong Partnerships with Quality Brands"
        text="Quality brands across industrial safety, hand protection and workplace supplies."
        photo="leatherGloves"
        crumbs={[{ href: "/", label: "Home" }, { label: "Brands" }]}
      />

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 data-reveal="up" className="text-3xl leading-tight text-panel md:text-5xl">Featured Brands</h2>
            <p data-reveal="up-3" className="mt-6 text-lg leading-relaxed text-zinc-600">
              Explore our portfolio of brands across industrial safety, hand
              protection, and workplace supplies. At Moongoon, we are committed
              to expanding our product offerings and building long-term business
              relationships with quality brands and manufacturers.
            </p>
          </div>
          <div data-reveal-stagger="up" className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 lg:grid-cols-5">
            {BRANDS.map((b) => (
              <BrandTile key={b.slug} brand={b} />
            ))}
          </div>
        </div>
      </section>

      {/* Partnership invitation */}
      <section className="relative isolate overflow-hidden bg-panel text-white">
        <div className="absolute inset-0 -z-10">
          <StockImage photo="dockDoors" sizes="100vw" />
          <div className="absolute inset-0 bg-[#111]/75" />
        </div>
        <div className="mx-auto max-w-4xl px-4 py-24 text-center md:py-32">
          <h2 data-reveal="up-2" className="text-3xl leading-tight md:text-5xl">Let&apos;s Grow Together</h2>
          <p data-reveal="up-3" className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-200">
            We welcome opportunities to collaborate with brands and
            manufacturers looking to develop new distribution opportunities and
            build long-term business relationships.
          </p>
          <div data-reveal="up-3" className="mt-10 flex justify-center">
            <Link href="/contact?type=brand" className="btn-primary">
              Partner With Us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <RevealObserver />
    </>
  );
}
