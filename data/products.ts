import type { Category, Product, Variant } from "./types";
import { CATEGORIES, getCategory } from "./categories";
import { DETAIL_PRODUCTS } from "./products-detail";
import { APPAREL_PRODUCTS } from "./products-apparel";
import { GRID_PRODUCTS } from "./products-grid";
import { siteConfig } from "./site";

// ---------------------------------------------------------------------------
// Combined catalog. Order: detail pages first, then grid pages, then apparel —
// matching catalog page order (p3–p10, p11–p12/p15, p13–p14).
// ---------------------------------------------------------------------------
export const PRODUCTS: Product[] = [
  ...DETAIL_PRODUCTS,
  ...GRID_PRODUCTS,
  ...APPAREL_PRODUCTS,
];

// Deduplicate by slug (last occurrence wins) so a SKU is never listed twice.
const bySlug = new Map<string, Product>();
for (const p of PRODUCTS) bySlug.set(p.slug, p);
export const ALL_PRODUCTS: Product[] = Array.from(bySlug.values());

// ---------------------------------------------------------------------------
// Lookups
// ---------------------------------------------------------------------------
export function getProduct(slug: string): Product | undefined {
  return bySlug.get(slug);
}

export function productsByCategory(categorySlug: string): Product[] {
  return ALL_PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getCategoryWithCount(slug: string) {
  const category = getCategory(slug);
  if (!category) return undefined;
  return { ...category, productCount: productsByCategory(slug).length };
}

/** All categories with their product counts, in catalog order. */
export function categoriesWithCounts() {
  return CATEGORIES.map((c) => ({
    ...c,
    productCount: productsByCategory(c.slug).length,
  }));
}

// ---------------------------------------------------------------------------
// Computed stats (used by the stats row on the homepage + footer).
// ---------------------------------------------------------------------------
export const TOTAL_PRODUCTS = ALL_PRODUCTS.length;
export const TOTAL_CATEGORIES = CATEGORIES.length;

/** Number of orderable SKUs across the whole catalog. */
export const TOTAL_SKUS = ALL_PRODUCTS.reduce(
  (n, p) => n + p.variants.length,
  0
);

// Populate computed stats so `siteConfig.stats` stays a single source.
(siteConfig.stats as { totalProducts: number }).totalProducts = TOTAL_PRODUCTS;
(siteConfig.stats as { totalCategories: number }).totalCategories =
  TOTAL_CATEGORIES;

// ---------------------------------------------------------------------------
// Helpers for cards / product pages
// ---------------------------------------------------------------------------

/** Representative image for a product (first variant that has one). */
export function productImage(p: Product): string | undefined {
  return p.variants.find((v) => v.image)?.image;
}

/** All distinct images across a product's variants (for galleries). */
export function productImages(p: Product): string[] {
  const seen = new Set<string>();
  for (const v of p.variants) if (v.image) seen.add(v.image);
  return Array.from(seen);
}

/** Products flagged as featured (Popular Picks / Featured Gear). */
export function featuredProducts(limit = 8): Product[] {
  const flagged = ALL_PRODUCTS.filter((p) => p.featured);
  const pool = flagged.length >= limit ? flagged : ALL_PRODUCTS;
  return pool.slice(0, limit);
}

/** Previous / next product within the same category (for product pages). */
export function adjacentProducts(product: Product) {
  const list = productsByCategory(product.categorySlug);
  const i = list.findIndex((p) => p.slug === product.slug);
  return {
    prev: i > 0 ? list[i - 1] : undefined,
    next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined,
  };
}

/** Distinct origins available in a product's variants. */
export function productOrigins(p: Product): Exclude<Variant["origin"], undefined>[] {
  const s = new Set<Exclude<Variant["origin"], undefined>>();
  for (const v of p.variants) if (v.origin) s.add(v.origin);
  return Array.from(s);
}

/** Distinct size runs across a product's variants. */
export function productSizes(p: Product): string[] {
  const s = new Set<string>();
  for (const v of p.variants) if (v.sizes) s.add(v.sizes);
  return Array.from(s);
}

/** Flat list of all SKUs (useful for search). */
export function allSkus(): { sku: string; product: Product }[] {
  return ALL_PRODUCTS.flatMap((p) =>
    p.variants.map((v) => ({ sku: v.sku, product: p }))
  );
}

export { CATEGORIES, getCategory };
export type { Category, Product, Variant };
