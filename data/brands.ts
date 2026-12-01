/**
 * Brands in the Moongoon portfolio — the list and order from the client's
 * website brief (section 5.3).
 *
 * LOGOS: the brief asks for each brand's official logo (SVG or transparent
 * PNG) to be supplied and approved before publishing. Until a file is added,
 * the brand shows as a typeset name. To add one: put the file in
 * /public/brands/ and set `logo: "/brands/<file>"` below.
 *
 * `line` is what Moongoon carries from that brand, taken from the catalog;
 * it is left out where the catalog does not say.
 */
export type Brand = {
  slug: string;
  name: string;
  line?: string;
  logo?: string;
  /** Category page that holds this brand's products, when known. */
  category?: string;
};

export const BRANDS: Brand[] = [
  { slug: "sigma", name: "Sigma Stretch Film", line: "Cast stretch film", category: "packaging-shipping" },
  { slug: "showa", name: "SHOWA", line: "Atlas grip gloves", category: "hand-protection" },
  { slug: "hengrui", name: "Hengrui", line: "Coated work gloves", category: "hand-protection" },
  { slug: "safeguard", name: "Safeguard", line: "Hi-vis winter & nitrile gloves", category: "hand-protection" },
  { slug: "emerald", name: "Emerald", line: "Vinyl & nitrile gloves", category: "hand-protection" },
  { slug: "shamrock", name: "Shamrock", line: "Latex exam gloves", category: "hand-protection" },
  { slug: "jumuk", name: "Jumuk Supplies" },
  { slug: "sas", name: "SAS Safety Corp", line: "Safety eyewear", category: "eye-protection" },
];
