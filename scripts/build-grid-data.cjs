// Generate lib/grid-pages.ts from the catalog text + image manifests.
// Grid pages (11-15) are dense product grids; each cell has an item number,
// a short label, and a case pack. We pair them with the cropped photos by index.
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");

const grid = JSON.parse(fs.readFileSync(path.join(ROOT, "_pdf_maps/grid-images.json"), "utf8"));

// Product labels transcribed from the catalog, in the same row-major order as the crops.
const LABELS = {
  11: {
    category: "work-gloves",
    name: "Work Gloves",
    tagline: "Coated, leather, jersey, dotted and PVC",
    intro: "General-purpose and specialty work gloves for construction, industrial and janitorial use.",
    items: [
      ["SF621C", "Golden Elephant – Blue", "240 / Case"],
      ["SF626C", "Golden Elephant – Red", "240 / Case"],
      ["SF628C", "Golden Elephant – Yellow", "240 / Case"],
      ["SF629C", "Golden Elephant – Orange", "240 / Case"],
      ["SF630C", "Golden Elephant – Green", "240 / Case"],
      ["HR240YW", "Heng Rui Light – Yellow", "240 / Case"],
      ["CHBK240", "Heng Rui – Black / Black", "240 / Case"],
      ["CHGY240", "Heng Rui – Grey / Blue", "240 / Case"],
      ["CHOR240", "Heng Rui – Grey / Orange", "240 / Case"],
      ["CHRD240", "Heng Rui – White / Red", "240 / Case"],
      ["LK425", "Leather Winter Gloves", "72 / Case"],
      ["LK-DP", "Split Leather Palm Gloves", "72 / Case"],
      ["CW1400T", "14oz Brown Jersey Gloves", "144 / Case"],
      ["CW900T", "9oz Brown Jersey Gloves", "300 / Case"],
      ["T961L", "Single Dotted Gloves", "300 / Case"],
      ["DDT-GV", "Double Dotted Gloves", "300 / Case"],
      ["HL-100", "Rubber Flock Gloves", "Sizes: S–XL, 144 / Case"],
      ["OR2648D", "Orange, Heavy PVC Gloves", "72 / Case"],
      ["OR2740D", "Navy, Heavy PVC Gloves", "72 / Case"],
    ],
  },
  12: {
    category: "safety-apparel",
    name: "Safety & Site Supplies",
    tagline: "Eyewear, rainwear, boots, cones and tape",
    intro: "Safety eyewear, rainwear, work boots, traffic cones and jobsite consumables.",
    items: [
      ["SG1712ANF", "SG Winter Gloves – Lime", "72 / Case"],
      ["SG1712AWH", "SG Winter Gloves – Black", "72 / Case"],
      ["SG1712AWR", "SG Winter Gloves – Orange", "72 / Case"],
      ["SG1612ANF", "SG Nitrile Gloves – Lime", "144 / Case"],
      ["SAS5330", "SAS Eyewear – Clear", "144 / Case"],
      ["SAS5331", "SAS Eyewear – Black", "144 / Case"],
      ["SAS5332", "SAS Eyewear – Yellow", "144 / Case"],
      ["SAS5333", "SAS Eyewear – Blue", "144 / Case"],
      ["RW300", "3-Piece Rainwear", "Sizes: S–5XL, 10 / Case"],
      ["RC300", "2-Piece Raincoat", "Sizes: S–5XL, 10 / Case"],
      ["S-BOOT", '17" Slush Boot', "Sizes: 6-15, 6 / Case"],
      ["B-BOOT", '17" Black Boot', "Sizes: 6-15, 6 / Case"],
      ["CONE18", '18" Safety Cone', "1 / Pc"],
      ["CONE18-RE", '18" Reflective Safety Cone', "1 / Pc"],
      ["CONE28", '28" Safety Cone', "1 / Pc"],
      ["CONE28-RE", '28" Reflective Safety Cone', "1 / Pc"],
      ["FLAG-OR", "Orange Construction Flag", "100 / Case"],
      ["TUF30CL", 'Tuf Tape – Clear, 2" x 110 yd', "36 / Case"],
      ["TUF30BR", 'Tuf Tape – Brown, 2" x 110 yd', "36 / Case"],
    ],
  },
  13: {
    category: "winter-apparel",
    name: "Winter Apparel",
    tagline: "Hoodies, bomber jackets and fleece vests",
    intro: "Fur-lined hoodies, bomber jackets, waterproof outerwear and fleece vests for cold-weather crews.",
    items: [
      ["H0515F-LM", "Winter Fur-Lined Hoodie", "Sizes: S–3XL, 12 / Case"],
      ["H0518R-OR", "Winter Fur-Lined Hoodie", "Sizes: S–3XL, 12 / Case"],
      ["H0521K-BK", "Winter Fur-Lined Hoodie", "Sizes: S–3XL, 12 / Case"],
      ["H0523C-GY", "Winter Fur-Lined Hoodie", "Sizes: S–3XL, 12 / Case"],
      ["J203F-LM", "Winter Bomber Jacket", "Sizes: M-3XL, 12 / Case"],
      ["J203K-BK", "Winter Bomber Jacket", "Sizes: M-3XL, 12 / Case"],
      ["J203R-OR", "Winter Bomber Jacket", "Sizes: M-3XL, 12 / Case"],
      ["J203M-LM", "Winter Bomber Jacket", "Sizes: M-3XL, 12 / Case"],
      ["J203S-BK", "Winter Bomber Jacket", "Sizes: S-XL, 12 Pcs / Case"],
      ["J208F-LM", "Waterproof Light Jacket", "Sizes: S-3XL, 12 Pcs / Case"],
      ["J208K-BK", "Waterproof Light Jacket", "Sizes: S-3XL, 12 Pcs / Case"],
      ["J208R-OR", "Waterproof Light Jacket", "Sizes: S-3XL, 12 Pcs / Case"],
      ["J206F-LM", "Waterproof Winter Jacket", "Sizes: M-3XL, 12 / Case"],
      ["J206K-BK", "Waterproof Winter Jacket", "Sizes: M-3XL, 12 / Case"],
      ["V0518F-LM", "Winter Fleece Vest", "Sizes: S-3XL, 12 / Case"],
      ["V0518K-BK", "Winter Fleece Vest", "Sizes: S-XL, 12 / Case"],
      ["V0518R-OR", "Winter Fleece Vest", "Sizes: S-3XL, 12 / Case"],
      ["V0518M-LM", "Winter Fleece Vest", "Sizes: S-2XL, 12 / Case"],
      ["V0518S-BK", "Winter Fleece Vest", "Sizes: S-2XL, 12 / Case"],
    ],
  },
  14: {
    category: "hi-vis-apparel",
    name: "Hi-Vis & Workwear",
    tagline: "Dry-fit, reflective and long-sleeve shirts",
    intro: "Breathable dry-fit hoodies, long and short sleeve shirts, and fleece-lined work pants.",
    items: [
      ["H0522F-LM", "Solid Polyester Hoodie", "Sizes: S-3XL, 12 / Case"],
      ["H0522R-OR", "Solid Polyester Hoodie", "Sizes: S-3XL, 12 / Case"],
      ["TH0518X-LM", "Reflective Dry-Fit Hoodie", "Sizes: S-3XL, 48 / Case"],
      ["TH0518X-OR", "Reflective Dry-Fit Hoodie", "Sizes: S-3XL, 48 / Case"],
      ["TH0518X-BK", "Reflective Dry-Fit Hoodie", "Sizes: S-3XL, 48 / Case"],
      ["TH0518M-LM", "Solid Bird Eye Hoodie", "Sizes: S-3XL, 48 / Case"],
      ["TH0518M-OR", "Solid Bird Eye Hoodie", "Sizes: S-3XL, 48 / Case"],
      ["TL0518F-LM", "Solid Long Sleeves", "Sizes: S-3XL, 48 / Case"],
      ["TL0518R-OR", "Solid Long Sleeves", "Sizes: S-3XL, 48 / Case"],
      ["TL0518SF-LM", "Reflective Long Sleeves", "Sizes: S-3XL, 48 / Case"],
      ["TL0518SH-BK", "Reflective Long Sleeves", "Sizes: S-3XL, 48 / Case"],
      ["TL0518SR-OR", "Reflective Long Sleeves", "Sizes: S-3XL, 48 / Case"],
      ["TL0519F-LM", "Solid Short Sleeves", "Sizes: S-3XL, 48 / Case"],
      ["TL0519H-BK", "Solid Short Sleeves", "Sizes: S-3XL, 48 / Case"],
      ["TL0519R-OR", "Solid Short Sleeves", "Sizes: S-3XL, 48 / Case"],
      ["P016B-NV", "Fleece Lined Pants", "Sizes: 30-40, 24 / Case"],
      ["P016K-BK", "Fleece Lined Pants", "Sizes: 30-40, 24 / Case"],
      ["P016T-BG", "Fleece Lined Pants", "Sizes: 30-40, 12 / Case"],
      ["P016M-CM", "Fleece Lined Pants", "Sizes: 30-40, 12 / Case"],
    ],
  },
  15: {
    category: "boots-socks",
    name: "Boots, Socks & Hats",
    tagline: "Work boots, crew socks and driver gloves",
    intro: "Jacata work boots, army and waterproof boots, crew socks, trooper hats and leather driver gloves.",
    items: [
      ["B061-CL", "Jacata Work Boots", "Sizes: 6-13, 12 / Case"],
      ["B8601-TN", "Jacata Work Boots", "Sizes: 5-13, 12 / Case"],
      ["B8602-BR", "Jacata Work Boots", "Sizes: 5-13, 12 / Case"],
      ["B8605-BR", "Jacata Steel Toe", "Sizes: 5-13, 12 / Case"],
      ["B8603-BK", "Jacata Work Boots", "Sizes: 5-13, 12 / Case"],
      ["B8821-BK", "Army Boots", "Sizes: 5-13, 12 / Case"],
      ["B8821-BR", "Army Boots", "Sizes: 5-13, 12 / Case"],
      ["B0705-BR", "Waterproof Boots", "Sizes: 6-13, 12 / Case"],
      ["S012BK", "Crew Socks – Black", "Size: 09-11 / 10-13, 12 / Pairs"],
      ["S012GY", "Crew Socks – Grey", "Size: 09-11 / 10-13, 12 / Pairs"],
      ["S012WH", "Crew Socks – White", "Size: 09-11 / 10-13, 12 / Pairs"],
      ["S012MT", "Multi Color Crew Socks", "Size: 09-11 / 10-13, 12 / Pairs"],
      ["HT608F-LM", "Winter Trooper Hat", "Onesize, 72 / Case"],
      ["HT608K-BK", "Winter Trooper Hat", "Onesize, 72 / Case"],
      ["HT608M-CM", "Winter Trooper Hat", "Onesize, 72 / Case"],
      ["DG100/100L", "S/Split Driver Gloves", "Sizes: S-XL"],
      ["DG200/200L", "Full Grain Leather Gloves", "Sizes: S-XL"],
      ["DGC200", "Full Cowhide Driver Gloves", "Sizes: S-XL"],
    ],
  },
};

// Emit as a single-quoted JS string literal with proper escaping.
const esc = (s) => "'" + s.replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";

let out = `// AUTO-GENERATED by scripts/build-grid-data.cjs — do not edit by hand.
// Grid product pages (catalog pages 11-15) with cropped photos.
import type { CategoryPage } from "./catalog";

export const GRID_PAGES: CategoryPage[] = [
`;

for (const pageKey of [11, 12, 13, 14, 15]) {
  const meta = LABELS[pageKey];
  const images = grid.filter((g) => g.page === pageKey);
  if (images.length !== meta.items.length) {
    console.warn(`page ${pageKey}: ${images.length} images vs ${meta.items.length} labels`);
  }
  out += `  {\n`;
  out += `    slug: '${meta.category}',\n`;
  out += `    name: ${esc(meta.name)},\n`;
  out += `    tagline: ${esc(meta.tagline)},\n`;
  out += `    page: ${pageKey},\n`;
  out += `    intro: ${esc(meta.intro)},\n`;
  out += `    products: [\n`;
  meta.items.forEach(([sku, name, pack], i) => {
    const img = images[i] ? `'/${images[i].file}'` : "undefined";
    out += `      { sku: ${esc(sku)}, name: ${esc(name)}, packaging: ${esc(pack)}, image: ${img} },\n`;
  });
  out += `    ],\n`;
  out += `  },\n`;
}

out += `];\n`;
fs.writeFileSync(path.join(ROOT, "lib", "grid-pages.ts"), out);
console.log("wrote lib/grid-pages.ts");
