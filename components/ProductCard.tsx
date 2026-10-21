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
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_18px_40px_-14px_rgba(35,31,32,0.28)]">
      {/* Orange accent bar sweeps in on hover */}
      <span className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />

      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-gradient-to-b from-zinc-50 to-zinc-100"
        aria-label={product.name}
      >
        <ProductImage
          src={img}
          alt={product.name}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          className="transition-transform duration-500 ease-out group-hover:scale-110"
        />
        {origin && (
          <span className="origin-tag absolute left-3 top-3 rounded-sm px-2 py-1 text-[10px] font-bold uppercase tracking-wider">
            <span>Made in {origin}</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-dark">
          {getCategory(product.categorySlug)?.name ?? "Product"} ·{" "}
          {product.variants.length > 1
            ? `${product.variants.length} SKUs`
            : v?.sku}
        </span>
        <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-zinc-800 transition-colors group-hover:text-zinc-950">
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

        <div className="mt-auto flex items-center justify-between pt-3">
          <Link
            href={`/product/${product.slug}`}
            className="text-sm font-semibold text-zinc-700 transition-colors hover:text-brand-dark"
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
            className="inline-flex items-center gap-1 rounded bg-brand px-2.5 py-1.5 text-xs font-bold text-black transition-colors hover:bg-brand-dark"
            aria-label={`Add ${product.name} to quote list`}
          >
            <Plus size={13} /> Quote
          </button>
        </div>
      </div>
    </div>
  );
}
