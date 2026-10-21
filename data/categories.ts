import type { Category } from "./types";

/**
 * All 12 catalog categories, in catalog-page order.
 * (The 13th appendix category "Coated & Foam Gloves" is intentionally excluded
 * because no cropped images exist for it yet — TODO confirm with client.)
 */
export const CATEGORIES: Category[] = [
  {
    slug: "coated-work-gloves",
    name: "Coated Work Gloves",
    tagline: "Red & blue polymer-coated knit work gloves",
    description:
      "Breathable knit liners with a protective polymer coating for a secure dry and light-wet grip. Individually tagged for retail and sold in bulk for industrial use.",
    page: 3,
    image: "/products/red-coated-work-gloves.webp",
  },
  {
    slug: "cotton-jersey-dotted-gloves",
    name: "Cotton, Jersey & Dotted Gloves",
    tagline: "White cotton, brown jersey and dotted grip gloves",
    description:
      "General-purpose cotton and jersey work gloves, plus single- and double-dotted grip gloves for dependable everyday protection.",
    page: 3,
    image: "/products/white-cotton-work-gloves.webp",
  },
  {
    slug: "rubber-pvc-gloves",
    name: "Rubber, Flock & PVC Gloves",
    tagline: "Waterproof wet-work and commercial cleaning",
    description:
      "Long-cuff rubber and heavy PVC gloves built for demanding wet work. Textured grip, water resistant and flexible for comfort during long shifts.",
    page: 4,
    image: "/products/heavy-rubber-gloves-pink.webp",
    filters: [],
  },
  {
    slug: "showa-atlas-gloves",
    name: "SHOWA Atlas Gloves",
    tagline: "Atlas 451 and 300 series grip gloves",
    description:
      "Trusted SHOWA Atlas crinkle-finish gloves with naturally contoured fingers for comfort and an excellent wet/dry grip.",
    page: 5,
    image: "/products/showa-atlas-451.webp",
  },
  {
    slug: "disposable-gloves",
    name: "Disposable Gloves",
    tagline: "Latex, vinyl & nitrile examination gloves",
    description:
      "Powder-free disposable gloves for medical, examination, food service and general-purpose use. Call for competitive wholesale pricing.",
    page: 6,
    image: "/products/shamrock-latex-gloves.webp",
  },
  {
    slug: "tarps-sandbags-packaging",
    name: "Tarps, Sandbags & Packaging",
    tagline: "Tarps, sandbags, stretch film & tape",
    description:
      "Heavy-duty poly tarps, woven polypropylene sandbags, cast stretch film and packaging tape for construction, logistics and outdoor storage.",
    page: 8,
    image: "/products/blue-poly-tarp.webp",
  },
  {
    slug: "work-gloves",
    name: "Work Gloves",
    tagline: "Foam-coated, leather, jersey, dotted & PVC",
    description:
      "General-purpose and specialty work gloves — foam-coated, leather, jersey, dotted and PVC — for construction, industrial and janitorial use.",
    page: 11,
    image: "/products/p11-sf621c.webp",
  },
  {
    slug: "safety-site-supplies",
    name: "Safety & Site Supplies",
    tagline: "Eyewear, rainwear, cones & jobsite consumables",
    description:
      "Safety eyewear, rainwear, work boots, traffic cones, flags and jobsite tape for a fully equipped crew.",
    page: 12,
    image: "/products/p12-sas5330.webp",
  },
  {
    slug: "winter-apparel",
    name: "Winter Apparel",
    tagline: "Fur-lined hoodies, bomber jackets & fleece vests",
    description:
      "Fur-lined hoodies, bomber jackets, waterproof outerwear and fleece vests for cold-weather crews.",
    page: 13,
    image: "/products/p13-h0515f-lm.webp",
    filters: ["winter", "hi-vis"],
  },
  {
    slug: "hi-vis-workwear",
    name: "Hi-Vis & Workwear",
    tagline: "Dry-fit, reflective shirts & work pants",
    description:
      "Breathable dry-fit hoodies, long and short sleeve shirts, reflective layers and fleece-lined work pants.",
    page: 14,
    image: "/products/p14-th0518x-lm.webp",
    filters: ["hi-vis"],
  },
  {
    slug: "boots-socks-headwear",
    name: "Boots, Socks & Headwear",
    tagline: "Work boots, crew socks & winter hats",
    description:
      "Jacata work and steel-toe boots, army and waterproof boots, crew socks, slush boots and winter trooper hats.",
    page: 15,
    image: "/products/p15-b061-cl.webp",
  },
  {
    slug: "leather-driver-gloves",
    name: "Leather & Driver Gloves",
    tagline: "Winter, split, full-grain & cowhide driver gloves",
    description:
      "Leather winter, split-palm, split driver, full-grain and full cowhide driver gloves for demanding jobsite and driving use.",
    page: 15,
    image: "/products/p15-dg200-200l.webp",
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
