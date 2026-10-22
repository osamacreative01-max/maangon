import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, Mail, ChevronLeft, ChevronRight } from "lucide-react";
import ProductGallery from "@/components/ProductGallery";
import ProductTabs from "@/components/ProductTabs";
import VariantsTable from "@/components/VariantsTable";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { getCategory } from "@/data/categories";
import {
  ALL_PRODUCTS,
  adjacentProducts,
  getProduct,
  productImages,
  productsByCategory,
} from "@/data/products";
import { siteConfig, CONTACT } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

// This is a fully prerendered catalog route: every product slug is known at
// build time via generateStaticParams, so there is no runtime param resolution
// or streaming — the whole page ships in the static shell. Instant Navigation
// validation flags reading `params` outside <Suspense> as a possible navigation
// block, which is a false positive here, so we opt this segment out of that
// dev-only check rather than move real content behind a Suspense boundary
// (which would keep it out of the prerendered shell and hurt SEO/LCP).
export const instant = false;

// Every product page is statically generated.
export function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description:
      product.description ??
      `${product.name} — wholesale and bulk orders welcome. Call for pricing.`,
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const images = productImages(product);
  const { prev, next } = adjacentProducts(product);
  const related = productsByCategory(product.categorySlug)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);
  const isGlove = product.categorySlug.includes("glove");

  // Product structured data (no prices anywhere — quote model).
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description ?? `${product.name} — wholesale supply.`,
    sku: product.variants.map((v) => v.sku).join(", "),
    image: images.map((img) => `https://www.moongooncorp.com${img}`),
    brand: { "@type": "Brand", name: siteConfig.company },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      offerCount: product.variants.length,
      availability: "https://schema.org/InStock",
      url: `https://www.moongooncorp.com/product/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4">
          {/* Breadcrumb + prev/next */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="text-sm text-zinc-500">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-brand-dark">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/products" className="hover:text-brand-dark">
                    Products
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href={`/category/${product.categorySlug}`}
                    className="hover:text-brand-dark"
                  >
                    {category?.name}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="font-semibold text-panel">{product.name}</li>
              </ol>
            </nav>

            <div className="flex items-center gap-2">
              {prev ? (
                <Link
                  href={`/product/${prev.slug}`}
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-semibold text-zinc-600 transition-colors hover:border-brand"
                >
                  <ChevronLeft size={15} /> Previous
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-3 py-1.5 text-sm text-zinc-300">
                  <ChevronLeft size={15} /> Previous
                </span>
              )}
              {next ? (
                <Link
                  href={`/product/${next.slug}`}
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-semibold text-zinc-600 transition-colors hover:border-brand"
                >
                  Next <ChevronRight size={15} />
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-3 py-1.5 text-sm text-zinc-300">
                  Next <ChevronRight size={15} />
                </span>
              )}
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* Gallery */}
            <ProductGallery
              images={images}
              alt={product.name}
              showSizingGuide={isGlove}
            />

            {/* Info */}
            <div className="min-w-0">
              {category && (
                <Link
                  href={`/category/${category.slug}`}
                  className="text-sm font-bold uppercase tracking-wider text-brand-dark hover:underline"
                >
                  {category.name}
                </Link>
              )}
              <h1 className="mt-2 text-3xl font-black text-panel md:text-4xl">
                {product.name}
              </h1>

              {product.description && (
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600">
                  {product.description}
                </p>
              )}

              {/* Badges (data-only) */}
              <div className="mt-4 flex flex-wrap gap-2">
                {product.origin && (
                  <span className="origin-tag rounded-sm px-2.5 py-1 text-xs font-bold uppercase tracking-wider">
                    <span>Made in {product.origin}</span>
                  </span>
                )}
                {product.categorySlug === "rubber-pvc-gloves" && (
                  <span className="rounded-sm bg-panel px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-brand">
                    ISO 9001 Certified
                  </span>
                )}
              </div>

              <p className="mt-5 max-w-2xl rounded-lg bg-zinc-100 px-4 py-3 text-sm font-semibold text-zinc-700">
                {siteConfig.pricing} · Wholesale &amp; bulk orders welcome
              </p>

              {/* CTA row */}
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={CONTACT.tel}
                  className="inline-flex items-center gap-2 rounded-sm bg-brand px-5 py-3 font-bold text-black transition-colors hover:bg-brand-dark"
                >
                  <Phone size={16} /> Call to order
                </a>
                <a
                  href={CONTACT.mail}
                  className="inline-flex items-center gap-2 rounded-sm border border-zinc-300 px-5 py-3 font-semibold text-zinc-700 transition-colors hover:border-brand"
                >
                  <Mail size={16} /> Email inquiry
                </a>
                <Link
                  href={`/category/${product.categorySlug}`}
                  className="inline-flex items-center rounded-sm px-2 py-3 text-sm font-semibold text-brand-dark hover:underline"
                >
                  More in {category?.name} →
                </Link>
              </div>

              {/* Variants */}
              <div className="mt-8">
                <h2 className="mb-3 text-lg font-bold text-panel">
                  Variants &amp; Packaging
                </h2>
                <VariantsTable product={product} />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-14">
            <ProductTabs product={product} />
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="stripe-bg py-14">
          <div className="mx-auto max-w-7xl px-4">
            <Reveal>
              <h2 className="mb-6 text-2xl font-black text-panel">
                More in <span className="text-accent">{category?.name}</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 80}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
