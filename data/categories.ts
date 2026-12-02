import type { Category } from "./types";

/**
 * The eight main product categories from the client's website brief (section
 * 5.4), in the brief's order. Every catalog product is assigned to one of
 * these in `data/products.ts` (see CATEGORY_OF / GROUP_OF there).
 *
 * To add a category: add an entry here, then map products to its slug.
 */
export const CATEGORIES: Category[] = [
  {
    slug: "hand-protection",
    name: "Hand Protection",
    tagline: "Work, rubber, latex, nitrile, coated, winter & cotton gloves",
    description:
      "Every glove in the Moongoon catalog: coated and cotton work gloves, heavy-duty rubber, SHOWA Atlas, latex, vinyl and nitrile disposables, leather drivers and lined winter gloves.",
    page: 3,
    image: "/products/red-coated-work-gloves.webp",
    photo: "catHand",
  },
  {
    slug: "eye-protection",
    name: "Eye Protection",
    tagline: "SAS Safety Corp eyewear",
    description:
      "SAS Safety Corp safety eyewear in clear and tinted lenses for construction, industrial and general jobsite use.",
    page: 12,
    image: "/products/p12-sas5330.webp",
    photo: "catEye",
  },
  {
    slug: "safety-apparel",
    name: "Safety Apparel",
    tagline: "Safety clothing, hi-vis, winter wear & work pants",
    description:
      "Hi-vis hoodies, reflective long and short sleeves, fur-lined and fleece winter wear, jackets, work pants, socks and winter hats.",
    page: 13,
    image: "/products/p14-th0518x-lm.webp",
    photo: "catApparel",
  },
  {
    slug: "safety-footwear",
    name: "Safety Footwear",
    tagline: "Work boots, steel toes & rain boots",
    description:
      "Jacata work and steel-toe boots, army and waterproof boots, and tall slush boots for wet jobsites.",
    page: 15,
    image: "/products/p15-b8605-br.webp",
    photo: "catFootwear",
  },
  {
    slug: "rainwear",
    name: "Rainwear",
    tagline: "Raincoats & rain suits",
    description: "Raincoats and multi-piece rain suits that keep crews dry on wet sites.",
    page: 12,
    image: "/products/p12-rw300.webp",
    photo: "catRain",
  },
  {
    slug: "packaging-shipping",
    name: "Packaging & Shipping Supplies",
    tagline: "Stretch wrap & warehouse tapes",
    description:
      "Sigma cast stretch film and heavy-duty warehouse and packaging tape for palletizing and shipping.",
    page: 10,
    image: "/products/stretch-film.webp",
    photo: "warehouseWarm",
  },
  {
    slug: "site-safety",
    name: "Site Safety",
    tagline: "Traffic cones & construction flags",
    description: "Traffic safety cones, including reflective cones, and orange construction flags.",
    page: 12,
    image: "/products/p12-cone28.webp",
    photo: "catSite",
  },
  {
    slug: "general-industrial",
    name: "General Industrial Supplies",
    tagline: "Sandbags & blue tarps",
    description:
      "Woven polypropylene sandbags and heavy-duty blue poly tarps for construction, logistics and outdoor storage.",
    page: 8,
    image: "/products/blue-poly-tarp.webp",
    photo: "catIndustrial",
  },
];

/** Old (pre-brief) category URLs, kept so existing links redirect. */
export const LEGACY_CATEGORY_REDIRECTS: Record<string, string> = {
  "coated-work-gloves": "hand-protection",
  "cotton-jersey-dotted-gloves": "hand-protection",
  "rubber-pvc-gloves": "hand-protection",
  "showa-atlas-gloves": "hand-protection",
  "disposable-gloves": "hand-protection",
  "work-gloves": "hand-protection",
  "leather-driver-gloves": "hand-protection",
  "tarps-sandbags-packaging": "general-industrial",
  "safety-site-supplies": "site-safety",
  "winter-apparel": "safety-apparel",
  "hi-vis-workwear": "safety-apparel",
  "boots-socks-headwear": "safety-footwear",
};

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
