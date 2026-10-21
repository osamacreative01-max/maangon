// Debug: print detected segments per row band for grid pages.
const sharp = require("sharp");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SRC = (n) => path.join(ROOT, "_pdf_pages", `page-${String(n).padStart(3, "0")}.png`);
const BANDS = [
  [40, 252],
  [380, 230],
  [695, 224],
  [1015, 224],
  [1325, 237],
];
const INK = Number(process.argv[4] || 10);
const GAP = Number(process.argv[3] || 24);

async function segments(page, bandY, bandH, mergeGap) {
  const { data, info } = await sharp(SRC(page))
    .extract({ left: 0, top: bandY, width: 1191, height: bandH })
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const samples = [];
  for (let y = 0; y < height; y += 3)
    for (let x = 0; x < 4; x++) {
      const i = (y * width + x) * channels;
      samples.push([data[i], data[i + 1], data[i + 2]]);
    }
  const bg = [0, 1, 2].map((c) => samples.map((s) => s[c]).sort((a, b) => a - b)[Math.floor(samples.length / 2)]);
  const colInk = new Uint16Array(width);
  for (let x = 0; x < width; x++) {
    let cnt = 0;
    for (let y = 0; y < height; y++) {
      const i = (y * width + x) * channels;
      if (Math.abs(data[i] - bg[0]) > INK || Math.abs(data[i + 1] - bg[1]) > INK || Math.abs(data[i + 2] - bg[2]) > INK) cnt++;
    }
    colInk[x] = cnt;
  }
  const segs = [];
  let start = -1, lastInk = -1;
  for (let x = 0; x < width; x++) {
    if (colInk[x] > 2) {
      if (start < 0) start = x;
      lastInk = x;
    } else if (start >= 0 && x - lastInk > mergeGap) {
      segs.push([start, lastInk]);
      start = -1;
    }
  }
  if (start >= 0) segs.push([start, lastInk]);
  return segs;
}

(async () => {
  const pages = process.argv[2] ? [Number(process.argv[2])] : [11, 12, 13, 14, 15];
  for (const page of pages) {
    console.log(`--- page ${page} (gap=${GAP}) ---`);
    for (let r = 0; r < BANDS.length; r++) {
      const segs = await segments(page, BANDS[r][0], BANDS[r][1], GAP);
      console.log(`row ${r + 1}: ${segs.length} segs: ${segs.map(([a, b]) => `${a}-${b}(${b - a})`).join("  ")}`);
    }
  }
})();

