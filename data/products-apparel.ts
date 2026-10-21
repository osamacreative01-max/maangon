import type { Product } from "./types";

/**
 * Products from catalog pages 13–14 (apparel). Grid crops live in
 * /public/products/p13-*.webp and p14-*.webp.
 */
export const APPAREL_PRODUCTS: Product[] = [
  // ---------------- Winter Apparel (p13) ----------------
  {
    slug: "winter-fur-lined-hoodie",
    name: "Winter Fur-Lined Hoodie",
    categorySlug: "winter-apparel",
    tags: ["winter"],
    description: "Warm fur-lined hoodie for cold-weather crews.",
    features: ["Fur-lined interior", "Warm & comfortable"],
    featured: true,
    variants: [
      { sku: "H0515F-LM", label: "Lime", sizes: "S–3XL", packaging: "12/case", image: "/products/p13-h0515f-lm.webp" },
      { sku: "H0518R-OR", label: "Orange", sizes: "S–3XL", packaging: "12/case", image: "/products/p13-h0518r-or.webp" },
      { sku: "H0521K-BK", label: "Black", sizes: "S–3XL", packaging: "12/case", image: "/products/p13-h0521k-bk.webp" },
      { sku: "H0523C-GY", label: "Grey", sizes: "S–3XL", packaging: "12/case", image: "/products/p13-h0523c-gy.webp" },
    ],
  },
  {
    slug: "winter-bomber-jacket",
    name: "Winter Bomber Jacket",
    categorySlug: "winter-apparel",
    tags: ["winter", "hi-vis"],
    description: "Insulated bomber jacket for cold jobsites; lime and orange hi-vis colorways.",
    features: ["Insulated warmth", "Durable bomber cut"],
    variants: [
      { sku: "J203F-LM", label: "Lime", sizes: "M–3XL", packaging: "12/case", image: "/products/p13-j203f-lm.webp" },
      { sku: "J203K-BK", label: "Black", sizes: "M–3XL", packaging: "12/case", image: "/products/p13-j203k-bk.webp" },
      { sku: "J203R-OR", label: "Orange", sizes: "M–3XL", packaging: "12/case", image: "/products/p13-j203r-or.webp" },
      { sku: "J203M-LM", label: "Lime marble print", sizes: "M–3XL", packaging: "12/case", image: "/products/p13-j203m-lm.webp" },
      { sku: "J203S-BK", label: "Black marble print", sizes: "S–XL", packaging: "12 pcs/case", image: "/products/p13-j203s-bk.webp" },
    ],
  },
  {
    slug: "waterproof-light-jacket",
    name: "Waterproof Light Jacket",
    categorySlug: "winter-apparel",
    tags: ["hi-vis"],
    description: "Lightweight waterproof jacket for rain and wind protection.",
    features: ["Waterproof", "Lightweight"],
    variants: [
      { sku: "J208F-LM", label: "Lime", sizes: "S–3XL", packaging: "12 pcs/case", image: "/products/p13-j208f-lm.webp" },
      { sku: "J208K-BK", label: "Black", sizes: "S–3XL", packaging: "12 pcs/case", image: "/products/p13-j208k-bk.webp" },
      { sku: "J208R-OR", label: "Orange", sizes: "S–3XL", packaging: "12 pcs/case", image: "/products/p13-j208r-or.webp" },
    ],
  },
  {
    slug: "waterproof-winter-jacket",
    name: "Waterproof Winter Jacket",
    categorySlug: "winter-apparel",
    tags: ["winter", "hi-vis"],
    description: "Insulated waterproof jacket for cold, wet conditions.",
    features: ["Waterproof", "Insulated warmth"],
    variants: [
      { sku: "J206F-LM", label: "Lime", sizes: "M–3XL", packaging: "12/case", image: "/products/p13-j206f-lm.webp" },
      { sku: "J206K-BK", label: "Black", sizes: "M–3XL", packaging: "12/case", image: "/products/p13-j206k-bk.webp" },
    ],
  },
  {
    slug: "winter-fleece-vest",
    name: "Winter Fleece Vest",
    categorySlug: "winter-apparel",
    tags: ["winter", "hi-vis"],
    description: "Warm fleece vest for layering; lime and orange hi-vis options.",
    features: ["Soft fleece", "Warm layering piece"],
    variants: [
      { sku: "V0518F-LM", label: "Lime", sizes: "S–3XL", packaging: "12/case", image: "/products/p13-v0518f-lm.webp" },
      { sku: "V0518K-BK", label: "Black", sizes: "S–XL", packaging: "12/case", image: "/products/p13-v0518k-bk.webp" },
      { sku: "V0518R-OR", label: "Orange", sizes: "S–3XL", packaging: "12/case", image: "/products/p13-v0518r-or.webp" },
      { sku: "V0518M-LM", label: "Lime marble print", sizes: "S–2XL", packaging: "12/case", image: "/products/p13-v0518m-lm.webp" },
      { sku: "V0518S-BK", label: "Black marble print", sizes: "S–2XL", packaging: "12/case", image: "/products/p13-v0518s-bk.webp" },
    ],
  },

  // ---------------- Hi-Vis & Workwear (p14) ----------------
  {
    slug: "solid-polyester-hoodie",
    name: "Solid Polyester Hoodie",
    categorySlug: "hi-vis-workwear",
    tags: ["hi-vis"],
    description: "Breathable solid polyester hoodie for everyday workwear.",
    features: ["Breathable polyester", "Everyday workwear"],
    variants: [
      { sku: "H0522F-LM", label: "Lime", sizes: "S–3XL", packaging: "12/case", image: "/products/p14-h0522f-lm.webp" },
      { sku: "H0522R-OR", label: "Orange", sizes: "S–3XL", packaging: "12/case", image: "/products/p14-h0522r-or.webp" },
    ],
  },
  {
    slug: "reflective-dry-fit-hoodie",
    name: "Reflective Dry-Fit Hoodie",
    categorySlug: "hi-vis-workwear",
    tags: ["hi-vis"],
    description: "Moisture-wicking dry-fit hoodie with reflective accents for visibility.",
    features: ["Dry-fit moisture wicking", "Reflective accents"],
    featured: true,
    variants: [
      { sku: "TH0518X-LM", label: "Lime", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-th0518x-lm.webp" },
      { sku: "TH0518X-OR", label: "Orange", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-th0518x-or.webp" },
      { sku: "TH0518X-BK", label: "Black", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-th0518x-bk.webp" },
    ],
  },
  {
    slug: "solid-bird-eye-hoodie",
    name: "Solid Bird Eye Hoodie",
    categorySlug: "hi-vis-workwear",
    tags: ["hi-vis"],
    description: "Lightweight bird-eye knit hoodie for breathable everyday wear.",
    features: ["Bird-eye knit", "Breathable"],
    variants: [
      { sku: "TH0518M-LM", label: "Lime", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-th0518m-lm.webp" },
      { sku: "TH0518M-OR", label: "Orange", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-th0518m-or.webp" },
    ],
  },
  {
    slug: "solid-long-sleeves",
    name: "Solid Long Sleeves",
    categorySlug: "hi-vis-workwear",
    tags: ["hi-vis"],
    description: "Solid long-sleeve work shirt in breathable fabric.",
    features: ["Breathable", "Long-sleeve coverage"],
    variants: [
      { sku: "TL0518F-LM", label: "Lime", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-tl0518f-lm.webp" },
      { sku: "TL0518R-OR", label: "Orange", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-tl0518r-or.webp" },
    ],
  },
  {
    slug: "reflective-long-sleeves",
    name: "Reflective Long Sleeves",
    categorySlug: "hi-vis-workwear",
    tags: ["hi-vis"],
    description: "Long-sleeve work shirt with reflective stripes for low-light visibility.",
    features: ["Reflective stripes", "Long-sleeve coverage"],
    variants: [
      { sku: "TL0518SF-LM", label: "Lime", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-tl0518sf-lm.webp" },
      { sku: "TL0518SH-BK", label: "Black", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-tl0518sh-bk.webp" },
      { sku: "TL0518SR-OR", label: "Orange", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-tl0518sr-or.webp" },
    ],
  },
  {
    slug: "solid-short-sleeves",
    name: "Solid Short Sleeves",
    categorySlug: "hi-vis-workwear",
    tags: ["hi-vis"],
    description: "Solid short-sleeve work shirt for warm-weather crews.",
    features: ["Breathable", "Short-sleeve comfort"],
    variants: [
      { sku: "TL0519F-LM", label: "Lime", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-tl0519f-lm.webp" },
      { sku: "TL0519H-BK", label: "Black", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-tl0519h-bk.webp" },
      { sku: "TL0519R-OR", label: "Orange", sizes: "S–3XL", packaging: "48/case", image: "/products/p14-tl0519r-or.webp" },
    ],
  },
  {
    slug: "fleece-lined-pants",
    name: "Fleece Lined Pants",
    categorySlug: "hi-vis-workwear",
    tags: ["winter"],
    description: "Warm fleece-lined work pants for cold conditions.",
    features: ["Fleece-lined", "Warm & durable"],
    variants: [
      { sku: "P016B-NV", label: "Navy", sizes: "30–40", packaging: "24/case", image: "/products/p14-p016b-nv.webp" },
      { sku: "P016K-BK", label: "Black", sizes: "30–40", packaging: "24/case", image: "/products/p14-p016k-bk.webp" },
      { sku: "P016T-BG", label: "Beige", sizes: "30–40", packaging: "12/case", image: "/products/p14-p016t-bg.webp" },
      { sku: "P016M-CM", label: "Camo", sizes: "30–40", packaging: "12/case", image: "/products/p14-p016m-cm.webp" },
    ],
  },
];
