import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import CategoryExplorer from "@/components/CategoryExplorer";
import CategoryTile from "@/components/CategoryTile";
import PageBanner from "@/components/PageBanner";
import { CATEGORIES, getCategory } from "@/data/categories";
import { productsByCategory, groupsOf } from "@/data/products";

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
  const others = CATEGORIES.filter((c) => c.slug !== slug).slice(0, 4);

  return (
    <>
      <PageBanner
        tag="Product Categories"
        title={cat.name}
        text={cat.description}
        photo="warehouseWarm"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/products", label: "Product Categories" },
          { label: cat.name },
        ]}
      />

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <CategoryExplorer products={products} groups={groupsOf(slug)} />
        </div>
      </section>

      <section className="bg-[#f6f4ef] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span data-reveal="up" className="tag">More categories</span>
              <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight text-panel md:text-4xl">Explore other categories</h2>
            </div>
            <Link href="/products" className="btn-dark">
              All categories <ArrowRight size={17} />
            </Link>
          </div>
          <div data-reveal-stagger="up" className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {others.map((c) => (
              <CategoryTile key={c.slug} category={c} count={productsByCategory(c.slug).length} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
