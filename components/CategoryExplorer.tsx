"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import SearchInput from "./SearchInput";
import type { Product, ProductTag } from "@/data/types";
import { productOrigins } from "@/data/products";

type SortKey = "default" | "name" | "sku";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "default", label: "Default" },
  { key: "name", label: "Name A–Z" },
  { key: "sku", label: "Item No." },
];

const TAG_FILTERS: { tag: ProductTag; label: string }[] = [
  { tag: "hi-vis", label: "Hi-Vis" },
  { tag: "winter", label: "Winter" },
];

/**
 * Client explorer for a single category: text search (name/SKU), sort, and
 * filter chips for origin + product tags. Receives the category's products as
 * props (static, no network).
 */
export default function CategoryExplorer({ products }: { products: Product[] }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortKey>("default");
  const [origins, setOrigins] = useState<string[]>([]);
  const [tags, setTags] = useState<ProductTag[]>([]);

  const availableOrigins = useMemo(() => {
    const s = new Set<string>();
    for (const p of products) for (const o of productOrigins(p)) s.add(o);
    return Array.from(s);
  }, [products]);

  const toggle = <T,>(list: T[], value: T, set: (v: T[]) => void) =>
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = products.filter((p) => {
      if (needle) {
        const inName = p.name.toLowerCase().includes(needle);
        const inDesc = p.description?.toLowerCase().includes(needle) ?? false;
        const inSku = p.variants.some((v) => v.sku.toLowerCase().includes(needle));
        if (!inName && !inDesc && !inSku) return false;
      }
      if (origins.length) {
        const pOrigins = productOrigins(p).map(String);
        if (!origins.some((o) => pOrigins.includes(o))) return false;
      }
      if (tags.length && !tags.some((t) => p.tags.includes(t))) return false;
      return true;
    });

    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "sku")
      list = [...list].sort((a, b) => a.variants[0].sku.localeCompare(b.variants[0].sku));
    return list;
  }, [products, q, sort, origins, tags]);

  const activeCount = origins.length + tags.length + (q ? 1 : 0);

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="w-full max-w-sm">
          <SearchInput value={q} onChange={setQ} />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-semibold text-zinc-500">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap items-center gap-2">
          {availableOrigins.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => toggle(origins, o, setOrigins)}
              aria-pressed={origins.includes(o)}
              className={
                origins.includes(o)
                  ? "rounded-full bg-panel px-3 py-1.5 text-xs font-bold text-brand"
                  : "rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:border-brand"
              }
            >
              Made in {o}
            </button>
          ))}
          {TAG_FILTERS.map(({ tag, label }) => (
            <button
              key={tag}
              type="button"
              onClick={() => toggle(tags, tag, setTags)}
              aria-pressed={tags.includes(tag)}
              className={
                tags.includes(tag)
                  ? "rounded-full bg-panel px-3 py-1.5 text-xs font-bold text-brand"
                  : "rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:border-brand"
              }
            >
              {label}
            </button>
          ))}
          {activeCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setQ("");
                setOrigins([]);
                setTags([]);
              }}
              className="text-xs font-semibold text-brand-dark hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center">
          <p className="font-semibold text-zinc-700">No products match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setOrigins([]);
              setTags([]);
            }}
            className="mt-2 text-sm font-semibold text-brand-dark hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
      )}

      <p className="mt-6 text-sm text-zinc-400">
        Showing {filtered.length} of {products.length} products.
      </p>
    </div>
  );
}
