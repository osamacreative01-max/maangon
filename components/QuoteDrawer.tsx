"use client";

import Link from "next/link";
import { useEffect } from "react";
import { X, Trash2, Plus, Minus, ClipboardList } from "lucide-react";
import { useQuoteStore } from "@/lib/quote-store";
import { siteConfig, CONTACT } from "@/data/site";

/**
 * Slide-in quote-list drawer (opens from the header button and whenever an
 * item is added). Mirrors the /quote page for quick review.
 */
export default function QuoteDrawer() {
  const { items, open, setOpen, remove, setQty, clear } = useQuoteStore();

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Quote list">
      <div
        className="absolute inset-0 bg-panel/60 backdrop-blur-sm"
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div className="absolute inset-y-0 right-0 flex w-[92%] max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
          <h2 className="flex items-center gap-2 text-base font-extrabold">
            <ClipboardList size={18} className="text-brand-dark" />
            Quote List
            <span className="text-sm font-semibold text-zinc-500">({items.length})</span>
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded border border-zinc-300 p-2"
            aria-label="Close quote list"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {items.length === 0 ? (
            <div className="py-16 text-center text-zinc-500">
              <ClipboardList size={40} className="mx-auto mb-3 text-zinc-300" />
              <p className="text-sm">Your quote list is empty.</p>
              <p className="mt-1 text-xs text-zinc-400">
                Add products and sizes, then send us one request.
              </p>
              <Link
                href="/products"
                onClick={() => setOpen(false)}
                className="mt-5 inline-block rounded bg-brand px-4 py-2 text-sm font-semibold text-black hover:bg-brand-dark transition-colors"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.sku} className="rounded-xl border border-zinc-200 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-zinc-900">{item.name}</p>
                      <p className="mt-0.5 font-mono text-xs font-bold text-brand-dark">{item.sku}</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {[item.label, item.sizes, item.packaging, item.origin]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(item.sku)}
                      className="rounded p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-accent-red transition-colors"
                      aria-label={`Remove ${item.sku}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-zinc-500">Qty</span>
                    <div className="inline-flex items-center rounded border border-zinc-300">
                      <button
                        type="button"
                        className="px-2 py-1 hover:bg-zinc-100"
                        onClick={() => setQty(item.sku, item.qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={9999}
                        value={item.qty}
                        onChange={(e) => setQty(item.sku, Number(e.target.value) || 1)}
                        className="w-14 border-x border-zinc-300 bg-transparent px-1 py-1 text-center text-sm"
                        aria-label={`Quantity for ${item.sku}`}
                      />
                      <button
                        type="button"
                        className="px-2 py-1 hover:bg-zinc-100"
                        onClick={() => setQty(item.sku, item.qty + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-zinc-200 px-4 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">
                {items.length} line{items.length === 1 ? "" : "s"}
              </span>
              <button
                type="button"
                onClick={clear}
                className="text-xs font-semibold text-zinc-400 hover:text-accent-red transition-colors"
              >
                Clear all
              </button>
            </div>
            <Link
              href="/quote"
              onClick={() => setOpen(false)}
              className="block rounded bg-brand px-4 py-3 text-center text-sm font-bold text-black hover:bg-brand-dark transition-colors"
            >
              Review &amp; Request Quote
            </Link>
            <a
              href={CONTACT.tel}
              className="block rounded border border-zinc-300 px-4 py-2.5 text-center text-sm font-semibold hover:border-brand transition-colors"
            >
              Or call {siteConfig.phone}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
