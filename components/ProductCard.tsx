import Link from "next/link";
import type { Product } from "@/data/types";
import { productImage } from "@/data/products";
import ProductImage from "./ProductImage";
import BrandMark from "./BrandMark";
import { getBrand } from "@/data/brands";

/**
 * Product card in the reference site's style: a small tag with the product's
 * group, the photo, the name, a short spec line, and one full-width
 * "View details" button. No prices and no cart (brief section 5.4-2).
 */
export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const img = productImage(product);
  const v = product.variants[0];
  const spec = [
    product.variants.length > 1 ? `${product.variants.length} item numbers` : v?.sku,
    v?.sizes,
  ]
    .filter(Boolean)
    .join(" · ");
  const href = `/product/${product.slug}`;
  const brand = product.brand ? getBrand(product.brand) : undefined;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]">
      <Link href={href} className="relative block aspect-square overflow-hidden border-b border-zinc-100 bg-white" tabIndex={-1} aria-hidden>
        <ProductImage
          src={img}
          alt=""
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          className="p-[3%] transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
        />
        {product.group && (
          <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded bg-brand px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-panel sm:text-[11px]">
            {product.group}
          </span>
        )}
        {brand && (
          <span className="absolute bottom-2.5 right-2.5 flex min-h-8 items-center py-1 rounded-md border border-zinc-100 bg-white/95 px-2 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.25)]">
            <BrandMark brand={brand} height={20} maxWidth={72} />
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <h3 className="text-base font-medium leading-snug text-panel md:text-lg">
          <Link href={href} className="transition-colors hover:text-brand-dark">
            {product.name}
          </Link>
        </h3>
        {spec && <p className="mt-1.5 truncate text-sm text-zinc-500">{spec}</p>}
        <div className="mt-auto pt-4">
          <Link
            href={href}
            className="flex min-h-11 items-center justify-center rounded-md bg-brand px-4 text-xs font-semibold uppercase tracking-[0.1em] text-panel transition-colors duration-300 hover:bg-[#ffb73d] md:min-h-12"
            aria-label={`View details: ${product.name}`}
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
