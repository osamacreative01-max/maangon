import type { Metadata } from "next";
import ProductsExplorer from "@/components/ProductsExplorer";
import { Download } from "lucide-react";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { siteConfig } from "@/data/site";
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
      <PageHero
        photo="warehouseAisle"
        eyebrow="Wholesale catalog"
        title="Everything we import and stock."
        crumbs={[{ href: "/", label: "Home" }, { label: "Products" }]}
        description={
          <p>
            {TOTAL_PRODUCTS} products across {TOTAL_CATEGORIES} categories: work
            gloves, disposables, hi-vis apparel, boots and jobsite supplies. Add
            items to your quote list and we&apos;ll send wholesale pricing.
          </p>
        }
      >
        <a href={siteConfig.catalogPdf} download className="btn-ghost-light">
          <Download size={17} /> Download the PDF catalog
          <span className="hidden text-white/60 sm:inline">({siteConfig.catalogPdfSize})</span>
        </a>
      </PageHero>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <ProductsExplorer products={ALL_PRODUCTS} categories={categories} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
