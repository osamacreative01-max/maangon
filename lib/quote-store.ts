"use client";

/**
 * Quote List store (Zustand + localStorage).
 *
 * Replaces a shopping cart: the whole site runs on a Request-a-Quote model,
 * so visitors collect the SKUs they want quoted. Quantities are indicative
 * only (no prices anywhere).
 */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type QuoteItem = {
  /** Variant SKU (unique key). */
  sku: string;
  /** Product slug (for display + links). */
  productSlug: string;
  /** Product name snapshot. */
  name: string;
  /** Variant label snapshot (color / packaging style). */
  label?: string;
  /** Size run snapshot. */
  sizes?: string;
  /** Packaging snapshot. */
  packaging: string;
  /** Origin snapshot. */
  origin?: string;
  /** Relative image path (optional). */
  image?: string;
  /** Requested quantity (pairs / cases / pcs — unit is implied by packaging). */
  qty: number;
};

type QuoteState = {
  items: QuoteItem[];
  /** Drawer open state (header drawer). */
  open: boolean;
  add: (item: Omit<QuoteItem, "qty">, qty?: number) => void;
  remove: (sku: string) => void;
  setQty: (sku: string, qty: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  toggle: () => void;
};

export const useQuoteStore = create<QuoteState>()(
  persist(
    (set, get) => ({
      items: [],
      open: false,

      add: (item, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.sku === item.sku);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.sku === item.sku ? { ...i, qty: i.qty + qty } : i
              ),
              open: true,
            };
          }
          return { items: [...state.items, { ...item, qty }], open: true };
        }),

      remove: (sku) =>
        set((state) => ({ items: state.items.filter((i) => i.sku !== sku) })),

      setQty: (sku, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.sku === sku ? { ...i, qty: Math.max(1, Math.min(9999, qty)) } : i
          ),
        })),

      clear: () => set({ items: [] }),

      setOpen: (open) => set({ open }),
      toggle: () => set({ open: !get().open }),
    }),
    {
      name: "moongoon-quote-list",
      storage: createJSONStorage(() => localStorage),
      // Only the list is persisted — drawer state resets per session.
      partialize: (state) => ({ items: state.items }),
    }
  )
);

/** Total number of lines in the quote list (for the header badge). */
export function quoteCount(items: QuoteItem[]): number {
  return items.reduce((n, i) => n + i.qty, 0);
}
