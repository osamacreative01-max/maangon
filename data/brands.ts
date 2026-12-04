/**
 * Brands in the Moongoon portfolio — the list and order from the client's
 * website brief (section 5.3).
 *
 * LOGOS: official logo files supplied by the client, trimmed and saved in
 * /public/brands/ (lossless WebP; SAS as SVG, cropped from the client's
 * combined Raven/SAS file and recoloured from white to charcoal so it reads
 * on the white grid). To add or swap a logo, put the file in /public/brands/
 * and set `logo` below. A brand without a logo shows its name in type.
 *
 * `line` is what Moongoon carries from that brand (shown under the logo).
 */
export type Brand = {
  slug: string;
  name: string;
  line?: string;
  logo?: string;
  /** Intrinsic logo size (width, height), used to balance logos visually. */
  logoSize?: [number, number];
  /** Category page that holds this brand's products, when known. */
  category?: string;
};

export const BRANDS: Brand[] = [
  { slug: "sigma", name: "Sigma Stretch Film", line: "Cast stretch film", logo: "/brands/sigma.webp", logoSize: [483, 66], category: "packaging-shipping" },
  { slug: "showa", name: "SHOWA", line: "Atlas grip gloves", logo: "/brands/showa.webp", logoSize: [388, 173], category: "hand-protection" },
  { slug: "hengrui", name: "Hengrui", line: "Coated work gloves", logo: "/brands/hengrui.webp", logoSize: [275, 256], category: "hand-protection" },
  { slug: "safeguard", name: "Safeguard", line: "Hi-vis winter & nitrile gloves", logo: "/brands/safeguard.webp", logoSize: [271, 256], category: "hand-protection" },
  { slug: "emerald", name: "Emerald", line: "Vinyl & nitrile gloves", logo: "/brands/emerald.webp", logoSize: [280, 82], category: "hand-protection" },
  { slug: "shamrock", name: "Shamrock", line: "Latex exam gloves", logo: "/brands/shamrock.webp", logoSize: [300, 56], category: "hand-protection" },
  { slug: "jumuk", name: "Jumuk Supplies", line: "Industrial & general supplies", logo: "/brands/jumuk.webp", logoSize: [575, 169] },
  { slug: "sas", name: "SAS Safety Corp", line: "Safety eyewear", logo: "/brands/sas.svg", logoSize: [108.3, 65.8], category: "eye-protection" },
  { slug: "jacata", name: "Jacata", line: "Work & safety boots", logo: "/brands/jacata.webp", logoSize: [360, 103], category: "safety-footwear" },
  { slug: "golden-elephant", name: "Golden Elephant", line: "Foam-coated work gloves", logo: "/brands/golden-elephant.webp", logoSize: [279, 97], category: "hand-protection" },
];

export function getBrand(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
