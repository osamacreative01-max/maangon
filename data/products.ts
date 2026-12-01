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

/**
 * Brief section 5.4: every product belongs to one of eight main categories,
 * with a sub-group shown as a filter on the category page. The source data
 * files keep their original catalog grouping; this table maps each product.
 * Order of groups inside a category follows the order of this table.
 */
const ASSIGN: Record<string, [category: string, group: string]> = {
  // Hand Protection
  "red-coated-work-gloves": ["hand-protection", "Work Gloves"],
  "blue-coated-work-gloves": ["hand-protection", "Work Gloves"],
  "golden-elephant-foam-gloves": ["hand-protection", "Work Gloves"],
  "heng-rui-coated-gloves": ["hand-protection", "Work Gloves"],
  "sg-nitrile-gloves": ["hand-protection", "Nitrile-Coated Gloves"],
  "showa-atlas-451": ["hand-protection", "SHOWA Atlas Gloves"],
  "showa-atlas-300-blue": ["hand-protection", "SHOWA Atlas Gloves"],
  "showa-atlas-300-black": ["hand-protection", "SHOWA Atlas Gloves"],
  "premium-heavy-duty-rubber-gloves": ["hand-protection", "Rubber Gloves"],
  "rubber-flock-gloves": ["hand-protection", "Rubber Gloves"],
  "heavy-pvc-gloves": ["hand-protection", "Rubber Gloves"],
  "shamrock-5-mil-exam-latex-gloves": ["hand-protection", "Latex Gloves"],
  "total-max-15-mil-high-risk-gloves": ["hand-protection", "Latex Gloves"],
  "emerald-3-mil-nitrile-gloves": ["hand-protection", "Nitrile Gloves"],
  "emerald-6-mil-nitrile-gloves": ["hand-protection", "Nitrile Gloves"],
  "emerald-4-mil-vinyl-gloves": ["hand-protection", "Vinyl Gloves"],
  "sg-winter-gloves": ["hand-protection", "Lined Winter Gloves"],
  "leather-winter-gloves": ["hand-protection", "Lined Winter Gloves"],
  "white-cotton-work-gloves": ["hand-protection", "Cotton Gloves"],
  "dotted-gloves": ["hand-protection", "Cotton Gloves"],
  "brown-jersey-gloves": ["hand-protection", "Cotton Gloves"],
  "split-leather-palm-gloves": ["hand-protection", "Leather & Driver Gloves"],
  "split-driver-gloves": ["hand-protection", "Leather & Driver Gloves"],
  "full-grain-leather-gloves": ["hand-protection", "Leather & Driver Gloves"],
  "full-cowhide-driver-gloves": ["hand-protection", "Leather & Driver Gloves"],
  // Eye Protection
  "sas-eyewear": ["eye-protection", "SAS Safety Eyewear"],
  // Safety Apparel
  "solid-polyester-hoodie": ["safety-apparel", "Safety Clothing"],
  "reflective-dry-fit-hoodie": ["safety-apparel", "Safety Clothing"],
  "solid-bird-eye-hoodie": ["safety-apparel", "Safety Clothing"],
  "solid-long-sleeves": ["safety-apparel", "Safety Clothing"],
  "reflective-long-sleeves": ["safety-apparel", "Safety Clothing"],
  "solid-short-sleeves": ["safety-apparel", "Safety Clothing"],
  "winter-fur-lined-hoodie": ["safety-apparel", "Safety Clothing"],
  "winter-bomber-jacket": ["safety-apparel", "Safety Clothing"],
  "waterproof-light-jacket": ["safety-apparel", "Safety Clothing"],
  "waterproof-winter-jacket": ["safety-apparel", "Safety Clothing"],
  "winter-fleece-vest": ["safety-apparel", "Safety Vests"],
  "fleece-lined-pants": ["safety-apparel", "Safety Pants"],
  "crew-socks": ["safety-apparel", "Socks & Headwear"],
  "winter-trooper-hat": ["safety-apparel", "Socks & Headwear"],
  // Safety Footwear
  "jacata-work-boots": ["safety-footwear", "Work Boots"],
  "jacata-steel-toe-boots": ["safety-footwear", "Work Boots"],
  "army-boots": ["safety-footwear", "Work Boots"],
  "waterproof-boots": ["safety-footwear", "Work Boots"],
  "slush-boots": ["safety-footwear", "Rain Boots"],
  // Rainwear
  rainwear: ["rainwear", "Raincoats & Rain Suits"],
  // Packaging & Shipping Supplies
  "sigma-stretch-film": ["packaging-shipping", "Stretch Wrap"],
  "tuf-tape": ["packaging-shipping", "Warehouse & Packaging Tapes"],
  // Site Safety
  "safety-cones": ["site-safety", "Safety Cones"],
  "construction-flag": ["site-safety", "Construction Flags"],
  // General Industrial Supplies
  sandbag: ["general-industrial", "Sandbags"],
  "blue-poly-tarp": ["general-industrial", "Blue Tarps"],
};

const ORDER = Object.keys(ASSIGN);

// Deduplicate by slug (last occurrence wins) so a SKU is never listed twice,
// then assign each product to its brief category and sort by the table order.
const bySlug = new Map<string, Product>();
for (const p of PRODUCTS) {
  const a = ASSIGN[p.slug];
  if (!a) throw new Error(`Product "${p.slug}" has no category in data/products.ts ASSIGN`);
  bySlug.set(p.slug, { ...p, categorySlug: a[0], group: a[1] });
}
export const ALL_PRODUCTS: Product[] = Array.from(bySlug.values()).sort(
  (x, y) => ORDER.indexOf(x.slug) - ORDER.indexOf(y.slug)
);

/** Sub-groups of a category, in table order. */
export function groupsOf(categorySlug: string): string[] {
  const seen: string[] = [];
  for (const p of ALL_PRODUCTS)
    if (p.categorySlug === categorySlug && p.group && !seen.includes(p.group)) seen.push(p.group);
  return seen;
}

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
