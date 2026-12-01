import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CategoryTile from "@/components/CategoryTile";
import { CATEGORIES } from "@/data/categories";
import { ALL_PRODUCTS, productsByCategory } from "@/data/products";
import { siteConfig } from "@/data/site";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  title: "Product Categories",
  description: `Moongoon Corp.'s B2B product catalog: ${ALL_PRODUCTS.length} products across hand protection, eye protection, safety apparel, footwear, rainwear, packaging, site safety and general industrial supplies.`,
};

export default function ProductCategoriesPage() {
  return (
    <>
      <PageBanner
        title="Industrial safety products for business"
        text="Choose a category to see every product in it, then open a product for item numbers, sizes and packaging."
        photo="warehouseAisle"
        crumbs={[{ href: "/", label: "Home" }, { label: "Product Categories" }]}
      />

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div data-reveal-stagger="up" className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {CATEGORIES.map((c, i) => (
              <CategoryTile key={c.slug} category={c} count={productsByCategory(c.slug).length} priority={i < 4} />
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-xl bg-[#f6f4ef] p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h2 data-reveal="up-2" className="text-2xl text-panel md:text-3xl">Need the full printed catalog?</h2>
              <p className="mt-2 text-zinc-600">
                Download the Moongoon product catalog ({siteConfig.catalogPdfSize}) or ask our team for
                wholesale pricing.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={siteConfig.catalogPdf} download className="btn-dark">
                <Download size={17} /> Catalog PDF
              </a>
              <Link href="/contact?type=wholesale" className="btn-primary">
                Wholesale Inquiry <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <RevealObserver />
    </>
  );
}
