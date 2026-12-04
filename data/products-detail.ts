import type { Product } from "./types";

/**
 * Products transcribed from catalog pages 3–6 and 8–10 (rich detail pages).
 * Item numbers are kept EXACTLY as printed. Spelling corrections from the
 * appendix are already applied. No prices anywhere.
 *
 * Page 11–15 grid products live in `products-grid.ts`.
 */
export const DETAIL_PRODUCTS: Product[] = [
  // ------------------------------------------------------------------
  // Coated Work Gloves (p3)
  // ------------------------------------------------------------------
  {
    slug: "red-coated-work-gloves",
    name: "Red Coated Work Gloves",
    categorySlug: "coated-work-gloves",
    tags: [],
    description:
      "Breathable red polymer-coated knit gloves for a secure dry and light-wet grip. Individually tagged for retail.",
    fit: "Fits Medium to Large hands",
    weight: "30–35 g per pair",
    features: [
      "Breathable knit liner",
      "Protective polymer coating",
      "Secure dry / light-wet grip",
      "Individually tagged options",
    ],
    variants: [
      { sku: "VTRD200T", packaging: "200 pairs/box, individually tagged, 10×20 bags", origin: "Vietnam", image: "/products/red-coated-work-gloves.webp" },
      { sku: "VTRD240BDL", packaging: "240 pairs/bundle, 8×30 bags", origin: "Vietnam" },
      { sku: "VTRD300BDL", packaging: "300 pairs/bundle, 10×30 bags", origin: "Vietnam" },
      { sku: "VTRD300BX", packaging: "300 pairs/box, 10×30 bags", origin: "Vietnam" },
      { sku: "KRRD240BDL", packaging: "240 pairs/bundle, 8×30 bags", origin: "Korea" },
      { sku: "KRRD300BDL", packaging: "300 pairs/bundle, 10×30 bags", origin: "Korea" },
      { sku: "KRRD300BX", packaging: "300 pairs/box, 10×30 bags", origin: "Korea" },
    ],
    featured: true,
  },
  {
    slug: "blue-coated-work-gloves",
    name: "Blue Coated Work Gloves",
    categorySlug: "coated-work-gloves",
    tags: [],
    description:
      "Blue polymer-coated knit work gloves sized for larger hands. Breathable liner with a dependable dry grip.",
    fit: "Fits Large to X-Large hands",
    weight: "45–50 g per pair",
    features: [
      "Breathable knit liner",
      "Protective polymer coating",
      "Secure dry / light-wet grip",
    ],
    variants: [
      { sku: "VTBL200T", packaging: "200 pairs/box, individually tagged, 10×20 bags", origin: "Vietnam", image: "/products/blue-coated-work-gloves.webp" },
      { sku: "VTBL250BX", packaging: "250 pairs/box, 10×25 bags", origin: "Vietnam" },
    ],
  },

  // ------------------------------------------------------------------
  // Cotton, Jersey & Dotted Gloves (p3)
  // ------------------------------------------------------------------
  {
    slug: "white-cotton-work-gloves",
    name: "White Cotton Work Gloves",
    categorySlug: "cotton-jersey-dotted-gloves",
    tags: [],
    description:
      "General-purpose white cotton knit gloves for light-duty jobsite and handling tasks.",
    fit: "Fits Medium to Large hands",
    weight: "25–30 g per pair",
    features: ["Soft breathable cotton", "General-purpose light duty"],
    variants: [
      { sku: "VTWH300BX", packaging: "300 pairs/box, 10×30 bags", origin: "Vietnam", image: "/products/white-cotton-work-gloves.webp" },
    ],
  },
  {
    slug: "dotted-gloves",
    name: "Dotted Gloves",
    categorySlug: "cotton-jersey-dotted-gloves",
    tags: [],
    description:
      "Cotton knit gloves with latex dots on the palm and fingers for an enhanced grip.",
    features: ["Enhanced dotted grip", "Breathable knit liner"],
    variants: [
      { sku: "T961L", label: "Single dotted", packaging: "300/case", image: "/products/p11-t961l.webp" },
      { sku: "DDT-GV", label: "Double dotted", packaging: "300/case", image: "/products/p11-ddt-gv.webp" },
    ],
  },
  // ------------------------------------------------------------------
  // Rubber Gloves (p4)
  // ------------------------------------------------------------------
  {
    slug: "premium-heavy-duty-rubber-gloves",
    name: "Premium Heavy-Duty Rubber Gloves",
    categorySlug: "rubber-pvc-gloves",
    tags: [],
    description:
      "Long-cuff heavy-duty rubber gloves with a textured wet grip. Water resistant, durable and flexible for demanding wet work.",
    origin: "Korea",
    featured: true,
    features: [
      "Heavy-duty rubber",
      "Excellent wet grip",
      "Water resistant",
      "Durable & long-lasting",
      "Textured grip",
      "Long cuff protection",
      "Flexible & comfortable",
    ],
    applications: [
      "Fish markets",
      "Seafood handling",
      "Food processing",
      "Commercial kitchens",
      "Dishwashing",
      "Janitorial & cleaning",
      "Wet work environments",
      "Household cleaning",
    ],
    // ISO 9001:2015 / JAS-ANZ per catalog (Korea line). TODO confirm with client.
    variants: [
      { sku: "OTG100M", label: "Pink", sizes: "Medium", packaging: "100 pairs/box", origin: "Korea", image: "/products/heavy-rubber-gloves-pink.webp" },
      { sku: "ITY100L", label: "Orange", sizes: "Large", packaging: "100 pairs/box", origin: "Korea", image: "/products/heavy-rubber-gloves-orange.webp" },
      { sku: "ITY100XL", label: "Orange", sizes: "X-Large", packaging: "100 pairs/box", origin: "Korea" },
    ],
  },
  // ------------------------------------------------------------------
  // SHOWA Atlas Gloves (p5)
  // ------------------------------------------------------------------
  {
    slug: "showa-atlas-451",
    name: "SHOWA Atlas 451",
    categorySlug: "showa-atlas-gloves",
    tags: ["winter"],
    description:
      "Warm thermal acrylic liner protects against cold; rough textured surface for excellent wet/dry grip.",
    fit: "S, M, L, XL",
    featured: true,
    features: [
      "Warm thermal acrylic liner protects against cold",
      "Rough textured surface for excellent wet/dry grip",
    ],
    variants: [
      { sku: "SW451T", label: "With hanging tag", sizes: "S–XL", packaging: "12 dozen/box, individual hanging tag", image: "/products/showa-atlas-451.webp" },
      { sku: "SW451", sizes: "S–XL", packaging: "12 dozen/box", image: "/products/showa-atlas-451.webp" },
    ],
  },
  {
    slug: "showa-atlas-300-blue",
    name: "SHOWA Atlas 300 (Blue)",
    categorySlug: "showa-atlas-gloves",
    tags: [],
    description:
      "Naturally contoured fingers for comfort; durable poly/cotton liner with a crinkle finish.",
    fit: "S, M, L, XL",
    features: [
      "Naturally contoured fingers for comfort",
      "Durable poly/cotton liner, crinkle finish",
    ],
    variants: [
      { sku: "SW300TBL", label: "Blue", sizes: "S–XL", packaging: "12 dozen/box, individual hanging tag", image: "/products/showa-atlas-300-blue.webp" },
      { sku: "SW300BL", label: "Blue", sizes: "S–XL", packaging: "12 dozen/box", image: "/products/showa-atlas-300-blue.webp" },
    ],
  },
  {
    slug: "showa-atlas-300-black",
    name: "SHOWA Atlas 300 (Black/Grey)",
    categorySlug: "showa-atlas-gloves",
    tags: [],
    description:
      "Naturally contoured fingers for comfort; durable poly/cotton liner with a crinkle finish.",
    fit: "S, M, L, XL",
    features: [
      "Naturally contoured fingers for comfort",
      "Durable poly/cotton liner, crinkle finish",
    ],
    variants: [
      { sku: "SW300TBK", label: "Black/Grey", sizes: "S–XL", packaging: "12 dozen/box, individual hanging tag", image: "/products/showa-atlas-300-black.webp" },
      { sku: "SW300BK", label: "Black/Grey", sizes: "S–XL", packaging: "12 dozen/box", image: "/products/showa-atlas-300-black.webp" },
    ],
  },

  // ------------------------------------------------------------------
  // Disposable Gloves (p6) — all powder-free
  // ------------------------------------------------------------------
  {
    slug: "shamrock-5-mil-exam-latex-gloves",
    name: "Shamrock 5-Mil Examination Latex Gloves",
    categorySlug: "disposable-gloves",
    tags: [],
    description:
      "Excellent barrier protection, durability and tactile sensitivity. Fully textured for a secure wet/dry grip.",
    features: [
      "Excellent barrier protection",
      "Durable & tactile",
      "Fully textured grip",
      "Powder-free latex",
    ],
    applications: ["Medical", "Examination", "Healthcare", "Laboratory", "General use"],
    featured: true,
    variants: [
      { sku: "SHR10111S", label: "Small", sizes: "S", packaging: "100 gloves × 10 boxes/case", image: "/products/shamrock-latex-gloves.webp" },
      { sku: "SHR10112M", label: "Medium", sizes: "M", packaging: "100 gloves × 10 boxes/case", image: "/products/shamrock-latex-gloves.webp" },
      { sku: "SHR10113L", label: "Large", sizes: "L", packaging: "100 gloves × 10 boxes/case", image: "/products/shamrock-latex-gloves.webp" },
      { sku: "SHR10114XL", label: "X-Large", sizes: "XL", packaging: "100 gloves × 10 boxes/case", image: "/products/shamrock-latex-gloves.webp" },
    ],
  },
  {
    slug: "emerald-4-mil-vinyl-gloves",
    name: "Emerald 4-Mil Vinyl Gloves",
    categorySlug: "disposable-gloves",
    tags: [],
    description:
      "Latex-free, tear-resistant vinyl gloves with beaded cuffs for comfortable everyday protection.",
    features: ["Latex-free", "Tear-resistant", "Beaded cuffs", "Powder-free"],
    variants: [
      { sku: "EMVN9705-S", label: "Small", sizes: "S", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-vinyl-gloves.webp" },
      { sku: "EMVN9706-M", label: "Medium", sizes: "M", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-vinyl-gloves.webp" },
      { sku: "EMVN9708-L", label: "Large", sizes: "L", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-vinyl-gloves.webp" },
      { sku: "EMVN9709-XL", label: "X-Large", sizes: "XL", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-vinyl-gloves.webp" },
    ],
  },
  {
    slug: "emerald-3-mil-nitrile-gloves",
    name: "Emerald 3-Mil Nitrile Gloves",
    categorySlug: "disposable-gloves",
    tags: [],
    description:
      "Economical black nitrile gloves, ideal for food service and general-purpose use. Powder-free and latex-free.",
    features: ["Economical 3 mil nitrile", "Black", "Powder-free, latex-free"],
    applications: ["Food service", "General purpose"],
    variants: [
      { sku: "EM6750BK-S", label: "Small", sizes: "S", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-nitrile-3mil.webp" },
      { sku: "EM6751BK-M", label: "Medium", sizes: "M", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-nitrile-3mil.webp" },
      { sku: "EM6752BK-L", label: "Large", sizes: "L", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-nitrile-3mil.webp" },
      { sku: "EM6753BK-XL", label: "X-Large", sizes: "XL", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-nitrile-3mil.webp" },
    ],
  },
  {
    slug: "emerald-6-mil-nitrile-gloves",
    name: "Emerald 6-Mil Nitrile Gloves",
    categorySlug: "disposable-gloves",
    tags: [],
    description:
      "Heavy-duty, exam-grade black nitrile gloves for automotive, tattoo, industrial and general-purpose use.",
    features: ["Heavy-duty 6 mil nitrile", "Exam-grade", "Latex-free, powder-free"],
    applications: ["Automotive", "Tattoo", "Industrial", "General purpose"],
    variants: [
      { sku: "EM6100-S", label: "Small", sizes: "S", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-nitrile-6mil.webp" },
      { sku: "EM6101-M", label: "Medium", sizes: "M", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-nitrile-6mil.webp" },
      { sku: "EM6102-L", label: "Large", sizes: "L", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-nitrile-6mil.webp" },
      { sku: "EM6103-XL", label: "X-Large", sizes: "XL", packaging: "100 gloves × 10 boxes/case", image: "/products/emerald-nitrile-6mil.webp" },
    ],
  },
  {
    slug: "total-max-15-mil-high-risk-gloves",
    name: "Total Max 15-Mil High Risk Gloves",
    categorySlug: "disposable-gloves",
    tags: [],
    description:
      "Extra-thick blue latex gloves for enhanced protection and tactile sensitivity in high-risk tasks.",
    features: ["Extra-thick 15 mil latex", "Enhanced protection", "Excellent tactile sensitivity"],
    applications: [
      "Healthcare",
      "Emergency services",
      "Law enforcement",
      "Technicians",
      "Examination",
      "High-risk tasks",
    ],
    variants: [
      { sku: "TM4600-M", label: "Medium", sizes: "M", packaging: "50 gloves × 10 boxes/case", image: "/products/total-max-15mil.webp" },
      { sku: "TM4601-L", label: "Large", sizes: "L", packaging: "50 gloves × 10 boxes/case", image: "/products/total-max-15mil.webp" },
      { sku: "TM4602-XL", label: "X-Large", sizes: "XL", packaging: "50 gloves × 10 boxes/case", image: "/products/total-max-15mil.webp" },
    ],
  },

  // ------------------------------------------------------------------
  // Tarps, Sandbags & Packaging (p8–10)
  // ------------------------------------------------------------------
  {
    slug: "blue-poly-tarp",
    name: "Blue Poly Tarp",
    categorySlug: "tarps-sandbags-packaging",
    tags: [],
    description:
      "Heavy-duty polyethylene tarp — waterproof, UV resistant and tear resistant. Ideal for construction, vehicles, equipment and outdoor storage.",
    features: ["Heavy-duty polyethylene", "Waterproof", "UV resistant", "Tear resistant"],
    applications: ["Construction", "Industrial use", "Vehicles", "Equipment", "Outdoor storage"],
    featured: true,
    variants: [
      { sku: "BLT-810", sizes: "8′ × 10′", packaging: "24/case", image: "/products/blue-poly-tarp.webp" },
      { sku: "BLT-1012", sizes: "10′ × 12′", packaging: "18/case" },
      { sku: "BLT-1016", sizes: "10′ × 16′", packaging: "15/case" },
      { sku: "BLT-1020", sizes: "10′ × 20′", packaging: "12/case" },
      { sku: "BLT-1216", sizes: "12′ × 16′", packaging: "12/case" },
      { sku: "BLT-1220", sizes: "12′ × 20′", packaging: "10/case" },
      { sku: "BLT-1620", sizes: "16′ × 20′", packaging: "8/case" },
      { sku: "BLT-2020", sizes: "20′ × 20′", packaging: "6/case" },
      { sku: "BLT-2030", sizes: "20′ × 30′", packaging: "4/case" },
      { sku: "BLT-2040", sizes: "20′ × 40′", packaging: "2/case" },
      { sku: "BLT-3040", sizes: "30′ × 40′", packaging: "2/case" },
      { sku: "BLT-3050", sizes: "30′ × 50′", packaging: "1/case" },
      { sku: "BLT-4040", sizes: "40′ × 40′", packaging: "1/case" },
      { sku: "BLT-4050", sizes: "40′ × 50′", packaging: "1/case" },
      { sku: "BLT-4060", sizes: "40′ × 60′", packaging: "1/case" },
    ],
  },
  {
    slug: "sandbag",
    name: "Sandbag",
    categorySlug: "tarps-sandbags-packaging",
    tags: [],
    description:
      "Durable woven polypropylene bag, easy to fill and tie. Multi-purpose for indoor and outdoor use.",
    features: [
      "Durable woven PP",
      "Heavy-duty",
      "Easy to fill & tie",
      "Multi-purpose, indoor & outdoor",
    ],
    applications: [
      "Flood control",
      "Erosion control",
      "Construction sites",
      "Waste handling",
      "Landscaping",
      "Traffic & barrier support",
      "Emergency preparedness",
    ],
    variants: [
      // TODO confirm with client — catalog body reads 18′ × 30′; likely 18″ × 30″.
      { sku: "SBW1830", label: "White", sizes: "18″ × 30″", packaging: "Woven polypropylene (PP), approx. 25–30 kg capacity", image: "/products/sandbag.webp" },
    ],
  },
  {
    slug: "sigma-stretch-film",
    name: "Sigma Stretch Film",
    categorySlug: "tarps-sandbags-packaging",
    tags: [],
    description:
      "Durable all-purpose cast hand film with high clarity and easy unwind for efficient pallet wrapping.",
    features: ["All-purpose cast hand film", "High clarity", "Easy unwind"],
    applications: [
      "Warehousing & distribution",
      "Shipping & logistics",
      "Manufacturing",
      "Food distribution",
      "Building materials",
      "Pallet wrapping",
      "Heavy-duty packaging",
      "General-purpose use",
    ],
    images: ["/products/stretch-film-rolls.webp"],
    variants: [
      { sku: "SG1880-4R", sizes: "18″ × 1500 ft × 0.80 mil", packaging: "4 rolls/box", image: "/products/stretch-film.webp" },
      { sku: "SG1890-4R", sizes: "18″ × 1500 ft × 0.90 mil", packaging: "4 rolls/box", image: "/products/stretch-film.webp" },
    ],
  },
];
