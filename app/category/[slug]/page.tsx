import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryExplorer from "@/components/CategoryExplorer";
import CollectionsNav from "@/components/CollectionsNav";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { CATEGORIES } from "@/data/categories";
import { productsByCategory } from "@/data/products";
import { getCategory } from "@/data/categories";

type Params = { params: Promise<{ slug: string }> };

// This is a fully prerendered catalog route: every category slug is known at
// build time via generateStaticParams, so there is no runtime param resolution
// or streaming — the whole page ships in the static shell. Instant Navigation
// validation flags reading `params` outside <Suspense> as a possible navigation
// block, which is a false positive here, so we opt this segment out of that
// dev-only check rather than move real content behind a Suspense boundary
// (which would keep it out of the prerendered shell and hurt SEO/LCP).
export const instant = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return {};
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: Params) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const products = productsByCategory(slug);

  return (
    <>
      {/* Hero banner */}
      <section className="panel-bg relative overflow-hidden py-14 text-white">
        <span className="absolute inset-y-0 left-0 w-1.5 bg-brand" aria-hidden />
        <div className="mx-auto max-w-7xl px-4">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-zinc-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-brand">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/products" className="hover:text-brand">
                  Products
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-zinc-200">{cat.name}</li>
            </ol>
          </nav>

          <div className="flex max-w-4xl flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black md:text-4xl">
                {cat.name.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="text-accent">
                  {cat.name.split(" ").slice(-1)}
                </span>
              </h1>
              <p className="mt-3 max-w-2xl text-zinc-300">{cat.description}</p>
            </div>
            <span className="rounded-sm bg-brand px-3 py-1.5 text-sm font-bold text-panel">
              {products.length} Product{products.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
            <CollectionsNav active={slug} />
            <Reveal>
              <CategoryExplorer products={products} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related categories */}
      <section className="stripe-bg py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-black text-panel">
              More from the <span className="text-accent">Catalog</span>
            </h2>
            <Link
              href="/products"
              className="text-sm font-bold text-brand-dark hover:underline"
            >
              View all products →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {CATEGORIES.filter((c) => c.slug !== slug)
              .slice(0, 4)
              .map((c, i) => {
                const cover = productsByCategory(c.slug)[0];
                return (
                  <Reveal key={c.slug} delay={i * 80}>
                    {cover ? (
                      <ProductCard product={cover} />
                    ) : (
                      <Link
                        href={`/category/${c.slug}`}
                        className="block rounded-2xl border border-zinc-200 bg-white p-6 text-center font-semibold text-panel hover:border-brand"
                      >
                        {c.name}
                      </Link>
                    )}
                  </Reveal>
                );
              })}
          </div>
        </div>
      </section>
    </>
  );
}
