import type { Metadata } from "next";
import ProductsExplorer from "@/components/ProductsExplorer";
import Reveal from "@/components/Reveal";
import { ALL_PRODUCTS, categoriesWithCounts } from "@/data/products";
import { TOTAL_PRODUCTS, TOTAL_CATEGORIES } from "@/data/products";

export const metadata: Metadata = {
  title: "All Products",
  description: `Browse ${TOTAL_PRODUCTS} industrial work gloves, safety apparel, footwear and jobsite supplies across ${TOTAL_CATEGORIES} categories. Wholesale and B2B orders welcome.`,
};

export default function ProductsPage() {
  const categories = categoriesWithCounts();

  return (
    <>
      {/* Header band */}
      <section className="panel-bg py-14 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">
            Catalog
          </span>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">
            All <span className="text-accent">Products</span>
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Search our full catalog of industrial work gloves, safety apparel,
            footwear and jobsite supplies. Add items to your quote list and we’ll
            send wholesale pricing.
          </p>
          <p className="mt-4 text-sm font-semibold text-brand">
            {TOTAL_PRODUCTS} products · {TOTAL_CATEGORIES} categories
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <ProductsExplorer products={ALL_PRODUCTS} categories={categories} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
