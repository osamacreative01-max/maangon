// Product images from the client's ORIGINAL photos (folder _originals/,
// not committed). Each image: background made pure white (#FFFFFF) by a
// flood fill from the edges, trimmed, single disposable gloves turned into a
// pair, then centred at the same size on a 1000 x 1000 white canvas.
// Products with no original are cleaned the same way from their current file.
// Output overwrites the files data/*.ts already point to.
// Run: node scripts/build-original-images.cjs
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const ORIG = path.join(ROOT, "_originals");
const PUB = path.join(ROOT, "public", "products");

// output file (in public/products) -> source ("o:" original, "c:" current file)
const MAP = {
  "red-coated-work-gloves.webp": "o:RD-Main_3dd516de-22d8-4601-a2e4-978ce59c5eab.webp",
  "blue-coated-work-gloves.webp": "o:Main_7bfcb476-c7a0-41ba-8c31-59f882e98be6.webp",
  "white-cotton-work-gloves.webp": "o:WT-main_22dd4d87-cca6-435b-86d8-01521a2fb0af.webp",
  "showa-atlas-451.webp": "o:451.png",
  "showa-atlas-300-blue.webp": "o:Blue 300.png",
  "showa-atlas-300-black.webp": "o:Black 300 (1).png",
  "heavy-rubber-gloves-pink.webp": "o:01_main_1.jpg",
  "heavy-rubber-gloves-orange.webp": "o:01_main_orange_1.jpg",
  "shamrock-latex-gloves.webp": "o:Shamrock glove.png|pair",
  "total-max-15mil.webp": "o:Emerald High-Risk Gloves.png|pair",
  "emerald-nitrile-3mil.webp": "o:Emerald 3mil gloves.png|pair",
  "emerald-nitrile-6mil.webp": "o:Emerald 6mil gloves.png|pair",
  "emerald-vinyl-gloves.webp": "o:Emerald Vinyl Gloves.png|pair",
  "sandbag.webp": "o:ChatGPT Image Sep 30_ 2026_ 12_48_33 PM.png",
  "p11-hl-100.webp": "o:HL100.png",
  "p11-or2648d.webp": "o:OR2648D.png",
  "p11-or2740d.webp": "o:G2740D.png",
  "p11-lk425.webp": "o:LK425.png",
  "p11-lk-dp.webp": "o:LK-DP (2).png",
  "p11-t961l.webp": "o:T961L.png",
  "p11-cw1400t.webp": "o:CW1400T.png",
  "p11-cw900t.webp": "o:CW900T.png",
  "p11-hr240yw.webp": "o:HR240YW.png",
  "p11-chbl240.webp": "o:61uUqn9pP5L._SL1024_.jpg",
  "p15-dg100-100l.webp": "o:DG100.png",
  "p15-dg200-200l.webp": "o:DG200.png",
  "p15-dgc200.webp": "o:DGC200.png",
  "p12-tuf30cl.webp": "o:TUF30CL.png",
  "p12-tuf30br.webp": "o:TUF30BR.png",
  "p12-flag-or.webp": "o:flag.png",
  "p12-rw300.webp": "o:RW-300.png",
  "p12-rc300.webp": "o:RC300.png",
  "p12-s-boot.webp": "o:S-BOOT.png",
  "p12-b-boot.webp": "o:B-BOOT.png",
  "p13-h0515f-lm.webp": "o:H0515F-YW.png",
  "p13-j203f-lm.webp": "o:J203F-YW.png",
  "p13-j203m-lm.webp": "o:J203M-YW.png",
  "p14-tl0518f-lm.webp": "o:T0518F-LM.png",
  "p14-tl0519f-lm.webp": "o:TS0519F-LM.png",
  "p14-tl0519h-bk.webp": "o:TS0519K-BK.png",
  "p14-tl0519r-or.webp": "o:TS0519R-OR.png",
  "p15-b061-cl.webp": "o:B061-CLS.png",
  // No original supplied: clean the current image.
  "p12-sg1612anf.webp": "c",
  "p12-sg1712anf.webp": "c",
  "p12-sg1712awh.webp": "c",
  "p12-sg1712awr.webp": "c",
  "p11-ddt-gv.webp": "o:DDT-GV.png",
  "p15-b8603-bk.webp": "o:B8603.png",
  "p15-b8821-bk.webp": "o:B8821-BK.png",
  "p15-b8821-br.webp": "o:B8821-BR.png",
  "p15-b0705-br.webp": "o:B0705-BR.png",
  "stretch-film.webp": "o:Upright Clear Stretch Film Roll.png",
  "stretch-film-rolls.webp": "o:Clear Stretch Wrap Rolls Arrangement.png",
  "blue-poly-tarp.webp": "o:3604b78c-e90a-4201-a367-d7709ed61425.png",
};
// Originals named exactly like the SKU (SF621C.png -> p11-sf621c.webp etc.).
const SAME = {
  p11: ["SF621C", "SF626C", "SF628C", "SF629C", "SF630C", "CHBK240", "CHGY240", "CHOR240", "CHRD240"],
  p12: ["SAS5330:5330.jpg", "SAS5331:5331.jpg", "SAS5332:5332.jpg", "SAS5333:5333.jpg", "CONE18", "CONE18-RE", "CONE28", "CONE28-RE"],
  p13: ["H0518R-OR", "H0521K-BK", "H0523C-GY", "J203K-BK", "J203R-OR", "J203S-BK", "J208F-LM", "J208K-BK", "J208R-OR", "J206F-LM", "J206K-BK", "V0518F-LM", "V0518K-BK", "V0518R-OR", "V0518M-LM", "V0518S-BK"],
  p14: ["H0522F-LM", "H0522R-OR", "TH0518X-LM", "TH0518X-OR", "TH0518X-BK", "TH0518M-LM", "TH0518M-OR", "TL0518R-OR", "TL0518SF-LM", "TL0518SH-BK", "TL0518SR-OR", "P016B-NV", "P016K-BK", "P016T-BG", "P016M-CM"],
  p15: ["S012BK:S012BK.webp", "S012GY:S012GY.webp", "S012WH:S012WH.webp", "S012MT:S012MT.webp", "HT608F-LM", "HT608K-BK", "HT608M-CM", "B8601-TN", "B8602-BR", "B8605-BR"],
};
for (const [page, list] of Object.entries(SAME))
  for (const e of list) {
    const [sku, file] = e.split(":");
    MAP[`${page}-${sku.toLowerCase()}.webp`] = `o:${file ?? sku + ".png"}`;
  }

const CANVAS = 1000;
const BOX = 860;

/** RGBA buffer with the edge-connected light background made transparent. */
async function cutout(file, minLight) {
  const { data, info } = await sharp(file).flatten({ background: "#ffffff" }).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const bg = new Uint8Array(w * h);
  const light = (i) => Math.min(data[i * c], data[i * c + 1], data[i * c + 2]) >= minLight;
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const i = stack.pop();
    if (bg[i] || !light(i)) continue;
    bg[i] = 1;
    const x = i % w, y = (i / w) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  const out = Buffer.alloc(w * h * 4);
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let i = 0; i < w * h; i++) {
    out[i * 4] = data[i * c];
    out[i * 4 + 1] = data[i * c + 1];
    out[i * 4 + 2] = data[i * c + 2];
    out[i * 4 + 3] = bg[i] ? 0 : 255;
    if (!bg[i]) {
      const x = i % w, y = (i / w) | 0;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) throw new Error("empty image");
  return sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .png()
    .toBuffer();
}

/** Two gloves: a mirrored copy behind, the original in front. */
async function makePair(png) {
  const m = await sharp(png).metadata();
  const back = await sharp(png).flop().toBuffer();
  const W = Math.round(m.width * 1.62), H = Math.round(m.height * 1.04);
  return sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: back, left: 0, top: 0 },
      { input: png, left: W - m.width, top: H - m.height },
    ])
    .png()
    .toBuffer();
}

(async () => {
  let ok = 0;
  const missing = [];
  for (const [out, src] of Object.entries(MAP)) {
    const [kind, rest] = [src[0], src.slice(2)];
    const [name, flag] = rest.split("|");
    const file = kind === "o" ? path.join(ORIG, name) : path.join(PUB, out);
    if (!fs.existsSync(file)) {
      missing.push(`${out} <- ${file}`);
      continue;
    }
    const input = fs.readFileSync(file); // read fully: output may overwrite it
    let png = await cutout(input, kind === "o" ? 246 : 236);
    if (flag === "pair") png = await makePair(png);
    const fitted = await sharp(png).resize(BOX, BOX, { fit: "inside" }).toBuffer();
    const fm = await sharp(fitted).metadata();
    await sharp({ create: { width: CANVAS, height: CANVAS, channels: 3, background: "#ffffff" } })
      .composite([{ input: fitted, left: Math.round((CANVAS - fm.width) / 2), top: Math.round((CANVAS - fm.height) / 2) }])
      .webp({ quality: 88 })
      .toFile(path.join(PUB, out));
    ok++;
  }
  console.log(`wrote ${ok} images`);
  if (missing.length) console.log("missing:\n " + missing.join("\n "));
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
