import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, Send, ChevronLeft, ChevronRight } from "lucide-react";
import ProductGallery from "@/components/ProductGallery";
import ProductTabs from "@/components/ProductTabs";
import VariantsTable from "@/components/VariantsTable";
import ProductCard from "@/components/ProductCard";
import { getCategory } from "@/data/categories";
import { BRANDS } from "@/data/brands";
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
  const isGlove = product.categorySlug === "hand-protection";
  const brandKey = (n: string) => n.toLowerCase().replace(/[^a-z]/g, "");
  const brand = BRANDS.find((b) => {
    const first = brandKey(b.name.split(" ")[0]);
    return brandKey(product.name).includes(first) || (b.slug === "hengrui" && /heng ?rui/i.test(product.name));
  });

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
      <section className="bg-white pb-20 pt-10 md:pt-14">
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
                    Product Categories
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
                  className="inline-flex h-10 items-center gap-1 rounded-md border border-zinc-300 px-4 text-sm font-semibold text-zinc-700 transition-colors duration-300 hover:border-brand hover:bg-[#fff6e3]"
                >
                  <ChevronLeft size={15} /> Previous
                </Link>
              ) : (
                <span className="inline-flex h-10 items-center gap-1 rounded-md border border-zinc-200 px-4 text-sm text-zinc-300">
                  <ChevronLeft size={15} /> Previous
                </span>
              )}
              {next ? (
                <Link
                  href={`/product/${next.slug}`}
                  className="inline-flex h-10 items-center gap-1 rounded-md border border-zinc-300 px-4 text-sm font-semibold text-zinc-700 transition-colors duration-300 hover:border-brand hover:bg-[#fff6e3]"
                >
                  Next <ChevronRight size={15} />
                </Link>
              ) : (
                <span className="inline-flex h-10 items-center gap-1 rounded-md border border-zinc-200 px-4 text-sm text-zinc-300">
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
              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <Link href={`/category/${category.slug}`} className="tag transition-colors hover:text-brand-dark">
                    {category.name}
                  </Link>
                )}
                {product.group && (
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">{product.group}</span>
                )}
              </div>
              <h1 className="mt-5 text-4xl leading-[1.08] text-panel md:text-5xl">
                {product.name}
              </h1>

              {product.description && (
                <p data-reveal="up-3" className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600">
                  {product.description}
                </p>
              )}

              {brand && (
                <p data-reveal="up-3" className="mt-4 text-sm text-zinc-600">
                  Brand: <span className="font-semibold text-panel">{brand.name}</span>
                </p>
              )}

              {/* Badges (data-only) */}
              <div className="mt-4 flex flex-wrap gap-2">
                {product.origin && (
                  <span className="rounded bg-panel px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                    Made in {product.origin}
                  </span>
                )}
                {product.slug === "premium-heavy-duty-rubber-gloves" && (
                  <span className="rounded border border-panel px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-panel">
                    ISO 9001:2015 production line
                  </span>
                )}
              </div>

              <p data-reveal="up-3" className="mt-6 max-w-2xl border-l-2 border-brand pl-4 text-sm font-semibold text-zinc-700">
                {siteConfig.pricing} · Wholesale &amp; bulk orders welcome
              </p>

              {/* CTA row */}
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`/contact?type=product&product=${product.slug}`} className="btn-primary">
                  <Send size={16} /> Send product inquiry
                </Link>
                <a href={CONTACT.tel} className="btn-ghost-dark">
                  <Phone size={16} /> {siteConfig.phone}
                </a>
              </div>

              {/* Variants */}
              <div className="mt-8">
                <h2 data-reveal="up-2" className="mb-4 text-2xl text-panel">
                  Item numbers, sizes &amp; packaging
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
        <section className="bg-[#f6f4ef] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4">
            <span data-reveal="up" className="tag">Same category</span>
            <h2 data-reveal="up-2" className="mb-10 mt-5 text-3xl leading-tight text-panel md:text-4xl">
              More {category?.name}
            </h2>
            <div data-reveal-stagger="up" className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
