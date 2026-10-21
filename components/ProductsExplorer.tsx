"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import SearchInput from "./SearchInput";
import type { Product } from "@/data/types";
import type { Category } from "@/data/types";

/**
 * Client-side product index: text search (name / SKU / description) plus a
 * category filter. Purely static — no network calls; the full product list is
 * passed in from the server component.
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

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      {/* Sidebar */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-zinc-500">
          Categories
        </h2>
        <ul className="space-y-1">
          <li>
            <button
              type="button"
              onClick={() => setCat(null)}
              className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                cat === null
                  ? "bg-panel font-semibold text-brand"
                  : "text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              All Products
              <span className="ml-2 text-xs opacity-70">{products.length}</span>
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <button
                type="button"
                onClick={() => setCat(c.slug)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                  cat === c.slug
                    ? "bg-panel font-semibold text-brand"
                    : "text-zinc-600 hover:bg-zinc-100"
                }`}
              >
                {c.name}
                <span className="ml-2 text-xs opacity-70">{c.productCount}</span>
              </button>
            </li>
          ))}
        </ul>
        <Link
          href="/"
          className="mt-6 block text-sm font-semibold text-brand-dark hover:underline"
        >
          ← Back to home
        </Link>
      </aside>

      {/* Results */}
      <div>
        <div className="mb-6 max-w-md">
          <SearchInput value={q} onChange={setQ} placeholder="Search all products…" />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center">
            <p className="font-semibold text-zinc-700">No products match “{q}”.</p>
            <p className="mt-2 text-sm text-zinc-500">
              Try a different name or item number, or{" "}
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setCat(null);
                }}
                className="font-semibold text-brand-dark hover:underline"
              >
                clear the filters
              </button>
              .
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 8} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
