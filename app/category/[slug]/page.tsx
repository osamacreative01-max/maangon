import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryExplorer from "@/components/CategoryExplorer";
import CollectionsNav from "@/components/CollectionsNav";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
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
      <PageHero
        photo="containers"
        eyebrow={`Distribution category · ${products.length} product${products.length === 1 ? "" : "s"}`}
        title={cat.name}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/products", label: "Products" },
          { label: cat.name },
        ]}
        description={<p>{cat.description}</p>}
        aside={
          cat.image ? (
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f4f5f7]">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                priority
                sizes="420px"
                className="object-contain p-[10%] mix-blend-multiply"
              />
            </div>
          ) : undefined
        }
      />

      {/* Explorer */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
            <CollectionsNav active={slug} />
            <CategoryExplorer products={products} />
          </div>
        </div>
      </section>

      {/* Related categories */}
      <section className="bg-[#f4f3f0] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-brand-dark">Also distributed</p>
              <h2 className="mt-3 text-4xl leading-[1.05] md:text-5xl">More from the catalog</h2>
            </div>
            <Link href="/products" className="btn-ghost-dark">
              View all products <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {CATEGORIES.filter((c) => c.slug !== slug)
              .slice(0, 4)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl bg-white transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-square bg-[#f4f5f7]">
                    {c.image && (
                      <Image
                        src={c.image}
                        alt={c.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-contain p-[12%] mix-blend-multiply transition-transform duration-[600ms] group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <h3 className="text-lg leading-tight text-panel">{c.name}</h3>
                    <ArrowUpRight size={17} className="shrink-0 text-zinc-400 transition-colors group-hover:text-brand-dark" />
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CtaBand photo="roadAerial" />
    </>
  );
}
