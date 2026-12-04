import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import ProductCard from "@/components/ProductCard";
import RevealObserver from "@/components/RevealObserver";
import { BRANDS, getBrand } from "@/data/brands";
import { productsByBrand } from "@/data/products";

type Params = { params: Promise<{ slug: string }> };

// Fully prerendered: every brand slug is known at build time (see the note on
// the category route for why the Instant Navigation check is switched off).
export const instant = false;

export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) return {};
  return {
    title: `${brand.name} Products`,
    description: `${brand.name}${brand.line ? ` — ${brand.line.toLowerCase()}` : ""} supplied wholesale by Moongoon Corp.`,
  };
}

/** One brand: its logo, then only the products of that brand. */
export default async function BrandPage({ params }: Params) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const products = productsByBrand(slug);

  return (
    <>
      <PageBanner
        title={brand.name}
        text={brand.line}
        photo="leatherGloves"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/brands", label: "Brands" },
          { label: brand.name },
        ]}
      />

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-6">
              {brand.logo ? (
                <div className="relative h-16 w-48 shrink-0">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    fill
                    sizes="192px"
                    unoptimized={brand.logo.endsWith(".svg")}
                    className="object-contain object-left"
                  />
                </div>
              ) : (
                <span className="text-2xl font-semibold uppercase tracking-[0.06em] text-panel">{brand.name}</span>
              )}
              <p className="text-zinc-600">
                <span className="font-semibold text-panel">{products.length}</span>{" "}
                {products.length === 1 ? "product" : "products"}
              </p>
            </div>
            <Link href="/brands" className="link-draw inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-panel">
              <ArrowLeft size={16} /> All brands
            </Link>
          </div>

          {products.length > 0 ? (
            <div data-reveal-stagger="up" className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
              {products.map((p, i) => (
                <ProductCard key={p.slug} product={p} priority={i < 4} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl bg-[#f6f4ef] p-10 text-center">
              <h2 className="text-2xl text-panel md:text-3xl">The {brand.name} range is coming soon</h2>
              <p className="mx-auto mt-3 max-w-xl text-zinc-600">
                Contact our team for {brand.name} products, availability and wholesale pricing.
              </p>
              <Link href="/contact?type=product" className="btn-primary mt-8">
                Ask about {brand.name} <ArrowRight size={17} />
              </Link>
            </div>
          )}
        </div>
      </section>
      <RevealObserver />
    </>
  );
}
