"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import SearchInput from "./SearchInput";
import type { Product } from "@/data/types";

/**
 * Product listing for one category: sub-group filter chips (e.g. "Latex
 * Gloves", "Work Boots") plus a name / item-number search.
 */
export default function CategoryExplorer({
  products,
  groups,
}: {
  products: Product[];
  groups: string[];
}) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products.filter((p) => {
      if (group && p.group !== group) return false;
      if (!needle) return true;
      return (
        p.name.toLowerCase().includes(needle) ||
        (p.description?.toLowerCase().includes(needle) ?? false) ||
        p.variants.some((v) => v.sku.toLowerCase().includes(needle))
      );
    });
  }, [products, q, group]);

  const chips = [{ value: null as string | null, label: "All" }, ...groups.map((g) => ({ value: g as string | null, label: g }))];

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-zinc-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        {groups.length > 1 ? (
          <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden">
            <ul className="flex w-max gap-2 lg:w-auto lg:flex-wrap">
              {chips.map((c) => {
                const active = group === c.value;
                const count = c.value ? products.filter((p) => p.group === c.value).length : products.length;
                return (
                  <li key={c.label}>
                    <button
                      type="button"
                      onClick={() => setGroup(c.value)}
                      aria-pressed={active}
                      className={`inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md border px-4 text-sm font-medium transition-colors ${
                        active
                          ? "border-panel bg-panel text-white"
                          : "border-zinc-300 bg-white text-panel hover:border-brand hover:bg-[#fff6e3]"
                      }`}
                    >
                      {c.label}
                      <span className={active ? "text-brand" : "text-zinc-400"}>{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <p className="text-zinc-600">
            <span className="font-semibold text-panel">{products.length}</span> {products.length === 1 ? "product" : "products"}
          </p>
        )}
        <div className="w-full lg:max-w-sm">
          <SearchInput value={q} onChange={setQ} placeholder="Search name or item number" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-zinc-300 bg-[#f6f4ef] p-12 text-center">
          <p className="text-lg font-medium text-panel">No products match “{q}”.</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setGroup(null);
            }}
            className="link-draw mt-3 font-semibold text-panel"
          >
            Clear the filters
          </button>
        </div>
      ) : (
        <div data-reveal-stagger="up" className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
