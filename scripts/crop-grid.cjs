// Crop product photos from grid pages (11-15) of the catalog renders.
// Strategy: for each row band (photo area only, labels excluded), compute a
// column-wise "ink" profile to find the horizontal segments occupied by photos,
// then crop each segment's bounding box. This handles varying photo widths.
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SRC = (n) => path.join(ROOT, "_pdf_pages", `page-${String(n).padStart(3, "0")}.png`);
const SRC_HD = (n) => path.join(ROOT, "_pdf_pages_hd", `page-${String(n).padStart(3, "0")}.png`);
const HD_SCALE = 4764 / 1191;
const OUT = path.join(ROOT, "public", "products");
fs.mkdirSync(OUT, { recursive: true });

// Generous row bands covering only the photo areas (labels excluded), on 1191x1684 renders.
const BANDS = [
  [40, 252],
  [380, 230],
  [695, 224],
  [1015, 224],
  [1325, 237],
];

// Item numbers in row-major order per page (verified against page renders).
const ITEMS = {
  11: ["SF621C", "SF626C", "SF628C", "SF629C",
       "SF630C", "HR240YW", "CHBK240", "CHGY240",
       "CHOR240", "CHRD240", "LK425", "LK-DP",
       "CW1400T", "CW900T", "T961L", "DDT-GV",
       "HL-100", "OR2648D", "OR2740D"],
  12: ["SG1712ANF", "SG1712AWH", "SG1712AWR", "SG1612ANF",
       "SAS5330", "SAS5331", "SAS5332", "SAS5333",
       "RW300", "RC300", "S-BOOT", "B-BOOT",
       "CONE18", "CONE18-RE", "CONE28", "CONE28-RE",
       "FLAG-OR", "TUF30CL", "TUF30BR"],
  13: ["H0515F-LM", "H0518R-OR", "H0521K-BK", "H0523C-GY",
       "J203F-LM", "J203K-BK", "J203R-OR", "J203M-LM",
       "J203S-BK", "J208F-LM", "J208K-BK", "J208R-OR",
       "J206F-LM", "J206K-BK", "V0518F-LM", "V0518K-BK",
       "V0518R-OR", "V0518M-LM", "V0518S-BK"],
  14: ["H0522F-LM", "H0522R-OR", "TH0518X-LM", "TH0518X-OR",
       "TH0518X-BK", "TH0518M-LM", "TH0518M-OR", "TL0518F-LM",
       "TL0518R-OR", "TL0518SF-LM", "TL0518SH-BK", "TL0518SR-OR",
       "TL0519F-LM", "TL0519H-BK", "TL0519R-OR", "P016B-NV",
       "P016K-BK", "P016T-BG", "P016M-CM"],
  15: ["B061-CL", "B8601-TN", "B8602-BR", "B8605-BR",
       "B8603-BK", "B8821-BK", "B8821-BR", "B0705-BR",
       "S012BK", "S012GY", "S012WH", "S012MT",
       "HT608F-LM", "HT608K-BK", "HT608M-CM",
       "DG100-100L", "DG200-200L", "DGC200"],
};

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Find photo segments in a row band. Returns [{x, w, yTop, yBot}] sorted by x.
async function detectSegments(pagePath, bandY, bandH) {
  const { data, info } = await sharp(pagePath)
    .extract({ left: 0, top: bandY, width: 1191, height: bandH })
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  // background = median of the leftmost 4 columns
  const samples = [];
  for (let y = 0; y < height; y += 3)
    for (let x = 0; x < 4; x++) {
      const i = (y * width + x) * channels;
      samples.push([data[i], data[i + 1], data[i + 2]]);
    }
  const bg = [0, 1, 2].map((c) => samples.map((s) => s[c]).sort((a, b) => a - b)[Math.floor(samples.length / 2)]);
  const INK = 20; // per-channel difference from bg to count as ink (ignores faint stripes)
  // column ink counts
  const colInk = new Uint16Array(width);
  for (let x = 0; x < width; x++) {
    let cnt = 0;
    for (let y = 0; y < height; y++) {
      const i = (y * width + x) * channels;
      if (
        Math.abs(data[i] - bg[0]) > INK ||
        Math.abs(data[i + 1] - bg[1]) > INK ||
        Math.abs(data[i + 2] - bg[2]) > INK
      )
        cnt++;
    }
    colInk[x] = cnt;
  }
  // segments of columns with any ink, merging gaps < 24px
  const segs = [];
  let start = -1;
  let lastInk = -1;
  for (let x = 0; x < width; x++) {
    if (colInk[x] > 2) {
      if (start < 0) start = x;
      lastInk = x;
    } else if (start >= 0 && x - lastInk > 12) {
      segs.push([start, lastInk]);
      start = -1;
    }
  }
  if (start >= 0) segs.push([start, lastInk]);
  // drop tiny noise segments (anti-aliasing slivers), keep real photos
  const MIN_W = 30;
  const filtered = segs.filter(([x0, x1]) => x1 - x0 >= MIN_W);
  // per segment: vertical extent
  return filtered.map(([x0, x1]) => {
    let top = -1, bot = -1;
    for (let y = 0; y < height; y++) {
      for (let x = x0; x <= x1; x++) {
        const i = (y * width + x) * channels;
        if (
          Math.abs(data[i] - bg[0]) > INK ||
          Math.abs(data[i + 1] - bg[1]) > INK ||
          Math.abs(data[i + 2] - bg[2]) > INK
        ) {
          if (top < 0) top = y;
          bot = y;
          break;
        }
      }
    }
    return { x: x0, w: x1 - x0 + 1, yTop: top, yBot: bot };
  });
}

async function main() {
  const only = process.argv[2] ? Number(process.argv[2]) : null;
  const sheet = process.argv[3] === "sheet";
  const manifest = [];
  for (const page of Object.keys(ITEMS).map(Number)) {
    if (only && page !== only) continue;
    const items = ITEMS[page];
    const src = SRC(page);
    const tiles = [];
    let idx = 0;
    for (let r = 0; r < BANDS.length; r++) {
      const [bandY, bandH] = BANDS[r];
      const segs = await detectSegments(src, bandY, bandH);
      const expected = Math.min(4, items.length - idx);
      if (segs.length !== expected) {
        console.warn(`page ${page} row ${r + 1}: detected ${segs.length} segments, expected ${expected}`);
      }
      for (const seg of segs) {
        const itemNo = items[idx];
        if (!itemNo) break;
        const pad = 8;
        const left = Math.max(0, seg.x - pad);
        const top = Math.max(0, bandY + seg.yTop - pad);
        const right = Math.min(1191, seg.x + seg.w + pad);
        const bottom = Math.min(1684, bandY + seg.yBot + pad);
        // Boxes are found on the 1191px render; pixels come from the 4x render
        // (_pdf_pages_hd, made by mupdf) so the crops stay sharp on retina screens.
        const hd = SRC_HD(page);
        const useHd = fs.existsSync(hd);
        const k = useHd ? HD_SCALE : 1;
        const buf = await sharp(useHd ? hd : src)
          .extract({
            left: Math.round(left * k),
            top: Math.round(top * k),
            width: Math.round((right - left) * k),
            height: Math.round((bottom - top) * k),
          })
          .flatten({ background: "#f4f5f7" })
          .resize(1000, 1000, { fit: "inside", withoutEnlargement: true })
          .webp({ quality: 82 })
          .toBuffer();
        if (sheet) tiles.push(buf);
        else {
          const name = `p${page}-${slug(itemNo)}.webp`;
          fs.writeFileSync(path.join(OUT, name), buf);
          manifest.push({ page, itemNo, file: `products/${name}` });
        }
        idx++;
      }
    }
    if (sheet) {
      const cols = 4;
      const cell = 270;
      const rowsN = Math.ceil(tiles.length / cols);
      const composite = [];
      for (let i = 0; i < tiles.length; i++) {
        const input = await sharp(tiles[i]).resize(260, 260, { fit: "inside" }).png().toBuffer();
        composite.push({ input, left: (i % cols) * cell + 5, top: Math.floor(i / cols) * cell + 5 });
      }
      await sharp({ create: { width: cols * cell, height: rowsN * cell, channels: 3, background: "#ffffff" } })
        .composite(composite)
        .png()
        .toFile(path.join(ROOT, "_pdf_pages", `verify-grid-${page}.png`));
      console.log(`sheet page ${page}: _pdf_pages/verify-grid-${page}.png`);
    } else {
      console.log(`page ${page}: ${idx} cells processed`);
    }
  }
  if (!sheet && !only) {
    fs.mkdirSync(path.join(ROOT, "_pdf_maps"), { recursive: true });
    fs.writeFileSync(
      path.join(ROOT, "_pdf_maps", "grid-images.json"),
      JSON.stringify(manifest, null, 2)
    );
    console.log("manifest written:", manifest.length, "images");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
