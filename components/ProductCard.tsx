"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/data/types";
import { productImage } from "@/data/products";
import { getCategory } from "@/data/categories";
import { useQuoteStore } from "@/lib/quote-store";
import ProductImage from "./ProductImage";

/**
 * Product card (grid + carousel). Shows the primary image, origin tag (when
 * known), a few spec chips, and an "Add to Quote" button that adds the first
 * variant to the quote list.
 */
export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const add = useQuoteStore((s) => s.add);
  const img = productImage(product);
  const v = product.variants[0];
  const origin = v?.origin;

  const chips = [v?.sizes, v?.label].filter(Boolean) as string[];

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_20px_40px_-24px_rgba(20,18,19,0.35)]">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-[#f4f5f7]"
        aria-label={product.name}
      >
        <ProductImage
          src={img}
          alt={product.name}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          className="p-[8%] mix-blend-multiply transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
        />
        {origin && (
          <span className="absolute left-3 top-3 rounded-full bg-panel px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
            Made in {origin}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <span className="block truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-dark">
          {getCategory(product.categorySlug)?.name ?? "Product"} ·{" "}
          {product.variants.length > 1
            ? `${product.variants.length} SKUs`
            : v?.sku}
        </span>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-panel">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        {chips.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {chips.slice(0, 2).map((c) => (
              <span
                key={c}
                title={c}
                className="max-w-full truncate rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-600 transition-colors group-hover:bg-zinc-200/70"
              >
                {c}
              </span>
            ))}
          </div>
        )}
        {v?.packaging && (
          <span title={v.packaging} className="mt-1.5 block truncate text-[11px] text-zinc-400">
            {v.packaging}
          </span>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <Link
            href={`/product/${product.slug}`}
            className="link-draw hidden whitespace-nowrap text-sm font-semibold text-panel sm:inline"
          >
            View details
          </Link>
          <button
            type="button"
            onClick={() =>
              v &&
              add({
                sku: v.sku,
                productSlug: product.slug,
                name: product.name,
                label: v.label,
                sizes: v.sizes,
                packaging: v.packaging,
                origin: v.origin,
                image: v.image,
              })
            }
            className="inline-flex h-11 w-full items-center justify-center gap-1 whitespace-nowrap rounded-full bg-brand px-4 text-sm font-semibold sm:h-10 sm:w-auto sm:text-xs text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffb73d] active:translate-y-0 active:scale-95"
            aria-label={`Add ${product.name} to quote list`}
          >
            <Plus size={14} /> Add to quote
          </button>
        </div>
      </div>
    </div>
  );
}
