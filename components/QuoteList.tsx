"use client";

import Link from "next/link";
import { Trash2, Plus, Minus, ClipboardList, ArrowRight } from "lucide-react";
import { useQuoteStore } from "@/lib/quote-store";
import InquiryForm from "./InquiryForm";

/**
 * Quote list (client) — editable rows with quantity steppers, plus the
 * inquiry form that submits everything to /api/quote.
 */
export default function QuoteList() {
  const items = useQuoteStore((s) => s.items);
  const remove = useQuoteStore((s) => s.remove);
  const setQty = useQuoteStore((s) => s.setQty);
  const clear = useQuoteStore((s) => s.clear);

  return (
    <div className="grid max-w-6xl gap-10 lg:grid-cols-[1fr_420px]">
      {/* List */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-lg font-black text-panel">
            <ClipboardList size={18} className="text-brand-dark" />
            Your quote list
            <span className="text-sm font-semibold text-zinc-500">
              ({items.length} line{items.length === 1 ? "" : "s"})
            </span>
          </h2>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="text-xs font-semibold text-zinc-400 hover:text-accent-red transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
            <ClipboardList size={40} className="mx-auto mb-3 text-zinc-300" />
            <p className="font-semibold text-zinc-700">Your quote list is empty.</p>
            <p className="mt-1 text-sm text-zinc-500">
              Browse the catalog, add SKUs and sizes, then send one request.
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex items-center gap-2 rounded bg-brand px-5 py-2.5 text-sm font-bold text-black hover:bg-brand-dark"
            >
              Browse products <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={item.sku}
                className="flex flex-wrap items-start gap-4 rounded-xl border border-zinc-200 bg-white p-4"
              >
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/product/${item.productSlug}`}
                    className="font-semibold text-panel hover:text-brand-dark"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 font-mono text-sm font-bold text-brand-dark">
                    {item.sku}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {[item.label, item.sizes, item.packaging, item.origin]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-md border border-zinc-300">
                    <button
                      type="button"
                      className="px-2.5 py-1.5 text-zinc-500 hover:bg-zinc-100"
                      onClick={() => setQty(item.sku, item.qty - 1)}
                      aria-label={`Decrease quantity for ${item.sku}`}
                    >
                      <Minus size={13} />
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={9999}
                      value={item.qty}
                      onChange={(e) => setQty(item.sku, Number(e.target.value) || 1)}
                      className="w-16 border-x border-zinc-300 bg-transparent px-1 py-1.5 text-center text-sm"
                      aria-label={`Quantity for ${item.sku}`}
                    />
                    <button
                      type="button"
                      className="px-2.5 py-1.5 text-zinc-500 hover:bg-zinc-100"
                      onClick={() => setQty(item.sku, item.qty + 1)}
                      aria-label={`Increase quantity for ${item.sku}`}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.sku)}
                    className="rounded p-2 text-zinc-400 hover:bg-zinc-100 hover:text-accent-red transition-colors"
                    aria-label={`Remove ${item.sku}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4 text-xs text-zinc-400">
          Quantities are indicative only — final pricing, availability and
          packaging are confirmed by our team.
        </p>
      </div>

      {/* Form */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-black text-panel">
            Request <span className="text-accent">a quote</span>
          </h2>
          <p className="mb-5 mt-1 text-sm text-zinc-500">
            Send your list in one request — we reply with wholesale pricing.
          </p>
          <InquiryForm withItems submitLabel="Send Quote Request" />
        </div>
      </div>
    </div>
  );
}
