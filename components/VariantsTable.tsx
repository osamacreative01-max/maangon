"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import type { Product, Variant } from "@/data/types";
import { useQuoteStore } from "@/lib/quote-store";

/**
 * Variants table: one row per SKU with size, packaging, origin, a quantity
 * input and an "Add to Quote" button. Rows already in the quote list show a
 * checkmark state.
 */
export default function VariantsTable({ product }: { product: Product }) {
  const items = useQuoteStore((s) => s.items);
  const add = useQuoteStore((s) => s.add);
  const [qtys, setQtys] = useState<Record<string, number>>({});

  const inList = (sku: string) => items.some((i) => i.sku === sku);
  const qtyOf = (sku: string) => qtys[sku] ?? 1;
  const setQty = (sku: string, v: number) =>
    setQtys((q) => ({ ...q, [sku]: Math.max(1, Math.min(9999, v || 1)) }));

  const addToQuote = (v: Variant) => {
    add(
      {
        sku: v.sku,
        productSlug: product.slug,
        name: product.name,
        label: v.label,
        sizes: v.sizes,
        packaging: v.packaging,
        origin: v.origin,
        image: v.image,
      },
      qtyOf(v.sku)
    );
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs font-bold uppercase tracking-wider text-zinc-500">
            <th className="px-4 py-3">Item No.</th>
            <th className="px-4 py-3">Size</th>
            <th className="px-4 py-3">Packaging</th>
            <th className="px-4 py-3">Origin</th>
            <th className="px-4 py-3 text-center">Qty</th>
            <th className="px-4 py-3 text-right">Quote</th>
          </tr>
        </thead>
        <tbody>
          {product.variants.map((v) => {
            const added = inList(v.sku);
            return (
              <tr
                key={v.sku}
                className="border-b border-zinc-100 last:border-0 hover:bg-zinc-50/60"
              >
                <td className="px-4 py-3">
                  <span className="font-mono font-bold text-brand-dark">{v.sku}</span>
                  {v.label && (
                    <span className="ml-2 rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-600">
                      {v.label}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-zinc-600">{v.sizes ?? "—"}</td>
                <td className="px-4 py-3 whitespace-nowrap text-zinc-600">{v.packaging}</td>
                <td className="px-4 py-3 text-zinc-600">{v.origin ?? "—"}</td>
                <td className="px-4 py-3">
                  <div className="mx-auto inline-flex items-center rounded-md border border-zinc-300">
                    <button
                      type="button"
                      onClick={() => setQty(v.sku, qtyOf(v.sku) - 1)}
                      className="px-2 py-1 text-zinc-500 hover:bg-zinc-100"
                      aria-label={`Decrease quantity for ${v.sku}`}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={9999}
                      value={qtyOf(v.sku)}
                      onChange={(e) => setQty(v.sku, Number(e.target.value))}
                      className="w-14 border-x border-zinc-300 bg-transparent px-1 py-1 text-center text-sm"
                      aria-label={`Quantity for ${v.sku}`}
                    />
                    <button
                      type="button"
                      onClick={() => setQty(v.sku, qtyOf(v.sku) + 1)}
                      className="px-2 py-1 text-zinc-500 hover:bg-zinc-100"
                      aria-label={`Increase quantity for ${v.sku}`}
                    >
                      <Plus size={12} className="inline" />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => addToQuote(v)}
                    className={
                      added
                        ? "inline-flex items-center gap-1 rounded bg-panel px-3 py-1.5 text-xs font-bold text-brand"
                        : "inline-flex items-center gap-1 rounded bg-brand px-3 py-1.5 text-xs font-bold text-black transition-colors hover:bg-brand-dark"
                    }
                    aria-label={`Add ${v.sku} to quote list`}
                  >
                    {added ? (
                      <>
                        <Check size={13} /> Added
                      </>
                    ) : (
                      "Add to Quote"
                    )}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
