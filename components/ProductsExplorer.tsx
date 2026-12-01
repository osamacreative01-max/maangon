"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import SearchInput from "./SearchInput";
import type { Product } from "@/data/types";
import type { Category } from "@/data/types";

/**
 * Client-side product index: text search (name / SKU / description) plus a
 * category filter. Purely static — no network calls; the full product list is
 * passed in from the server component.
 *
 * Phones get the categories as one sideways-scrolling row of chips above the
 * grid (so products start on the first screen); desktops get a sticky sidebar.
 */
export default function ProductsExplorer({
  products,
  categories,
}: {
  products: Product[];
  categories: (Category & { productCount: number })[];
}) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products.filter((p) => {
      if (cat && p.categorySlug !== cat) return false;
      if (!needle) return true;
      if (p.name.toLowerCase().includes(needle)) return true;
      if (p.description?.toLowerCase().includes(needle)) return true;
      return p.variants.some((v) => v.sku.toLowerCase().includes(needle));
    });
  }, [products, q, cat]);

  const options = [
    { slug: null as string | null, name: "All products", count: products.length },
    ...categories.map((c) => ({ slug: c.slug as string | null, name: c.name, count: c.productCount })),
  ];
  const activeName = options.find((o) => o.slug === cat)?.name ?? "All products";

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:block lg:self-start">
        <p className="eyebrow mb-4 text-brand-dark">Categories</p>
        <ul className="border-t border-zinc-200">
          {options.map((o) => {
            const active = cat === o.slug;
            return (
              <li key={o.slug ?? "all"} className="border-b border-zinc-200">
                <button
                  type="button"
                  onClick={() => setCat(o.slug)}
                  aria-pressed={active}
                  className={`group flex min-h-11 w-full items-center justify-between gap-3 py-2.5 pl-3 pr-1 text-left text-[15px] transition-colors ${
                    active
                      ? "border-l-2 border-brand bg-[#f4f3f0] font-semibold text-panel"
                      : "border-l-2 border-transparent text-zinc-600 hover:border-zinc-300 hover:text-panel"
                  }`}
                >
                  {o.name}
                  <span
                    className={`min-w-7 rounded-full px-2 py-0.5 text-center text-xs font-semibold ${
                      active ? "bg-panel text-white" : "bg-zinc-100 text-zinc-500 group-hover:bg-zinc-200"
                    }`}
                  >
                    {o.count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Results */}
      <div className="min-w-0">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="w-full md:max-w-lg">
            <SearchInput value={q} onChange={setQ} placeholder="Search by product name or item number" />
          </div>
          <p className="text-sm text-zinc-500" aria-live="polite">
            <span className="font-semibold text-panel">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "product" : "products"}
            {cat ? (
              <>
                {" "}in <span className="font-semibold text-panel">{activeName}</span>
              </>
            ) : null}
          </p>
        </div>

        {/* Phone / tablet category chips */}
        <div className="-mx-4 mt-5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
          <ul className="flex w-max gap-2">
            {options.map((o) => {
              const active = cat === o.slug;
              return (
                <li key={o.slug ?? "all"}>
                  <button
                    type="button"
                    onClick={() => setCat(o.slug)}
                    aria-pressed={active}
                    className={`inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors ${
                      active
                        ? "border-panel bg-panel text-white"
                        : "border-zinc-300 bg-white text-zinc-700 hover:border-panel"
                    }`}
                  >
                    {o.name}
                    <span className={active ? "text-brand" : "text-zinc-400"}>{o.count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-[#f4f3f0] p-12 text-center">
            <p className="text-xl font-semibold text-panel">No products match “{q}”.</p>
            <p className="mt-2 text-zinc-500">
              Try a different name or item number, or{" "}
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setCat(null);
                }}
                className="link-draw font-semibold text-panel"
              >
                clear the filters
              </button>
              .
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 8} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
