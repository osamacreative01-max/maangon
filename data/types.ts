/**
 * Product data model — transcribed from the client catalog PDF + data appendix.
 *
 * Design notes:
 * - A "product" is a logical item (e.g. "Red Coated Work Gloves").
 * - Each product has one or more `variants` (the orderable SKUs, often split by
 *   origin / packaging / size). Item numbers are kept EXACTLY as printed.
 * - No prices anywhere — the whole site runs on a Request-a-Quote model.
 * - Tags follow the rule: "hi-vis" for Lime/Orange/reflective apparel,
 *   "winter" for Winter/Fleece/Fur-Lined/Thermal items.
 */

export type ProductTag = "hi-vis" | "winter";

export type Variant = {
  /** Item / SKU exactly as printed in the catalog. */
  sku: string;
  /** Optional short label (e.g. color or packaging style). */
  label?: string;
  /** Size run, e.g. "S–XL" or "6–13". */
  sizes?: string;
  /** Packaging, e.g. "200 pairs/box, individually tagged, 10×20 bags". */
  packaging: string;
  /** Country of origin, when the catalog states it. */
  origin?: "Vietnam" | "Korea";
  /** Relative path to the cropped catalog image, when available. */
  image?: string;
};

export type Product = {
  /** Stable URL slug (unique across the catalog). */
  slug: string;
  name: string;
  categorySlug: string;
  /** Sub-group inside the category (e.g. "Latex Gloves"), used as a filter. */
  group?: string;
  /** Brand slug (data/brands.ts), when the product has one. */
  brand?: string;
  /** Extra gallery photos shown after the variant photos. */
  images?: string[];
  /** Set on a listing split out of a multi-colour product: the original slug. */
  parentSlug?: string;
  /** Origin / theme tags for filtering. */
  tags: ProductTag[];
  /** One-line description used on cards. */
  description?: string;
  /** Bullet applications ("Ideal for"). */
  applications?: string[];
  /** Bullet features / selling points. */
  features?: string[];
  /** Origin stated by the catalog ("" if mixed / per-variant). */
  origin?: "Vietnam" | "Korea";
  /** Glove fit / hand-size note. */
  fit?: string;
  /** Approx. weight per pair, when stated. */
  weight?: string;
  /** Show in "Popular Picks" / "Featured Gear". */
  featured?: boolean;
  variants: Variant[];
};

export type Category = {
  slug: string;
  name: string;
  /** Short tagline shown on cards. */
  tagline: string;
  /** Short description on the category hero. */
  description: string;
  /** Catalog page this category came from (used for ordering + provenance). */
  page: number;
  /** Cover image path for the category card. */
  image?: string;
  /** In-use photograph (data/photos.ts key) for the category tile. */
  photo?: string;
  /** Highlight tags surfaced as filter chips on the category page. */
  filters?: ProductTag[];
};

/** Origin display helper — catalog prints slanted "MADE IN …" tags. */
export function originLabel(origin?: Variant["origin"]): string | undefined {
  return origin ? `Made in ${origin}` : undefined;
}

/** Total number of orderable SKUs across a product's variants. */
export function skuCount(p: Product): number {
  return p.variants.length;
}
