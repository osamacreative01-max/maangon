// Build web-ready product images for the DETAIL pages (3-10, 16) + hero/logo/contact.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUB = path.join(ROOT, 'public');
const PAGES = path.join(ROOT, '_pdf_pages');
const IMGS = path.join(ROOT, '_pdf_images');
const PAGES_HD = path.join(ROOT, '_pdf_pages_hd');

// type: 'extract' -> convert an extracted embedded image
// type: 'crop'    -> tight-crop a region out of a page render (auto bbox)
// type: 'box'     -> fixed rectangle out of a page render (no auto bbox)
const JOBS = [
  // ---- page 3 -------------------------------------------------------------
  { type: 'extract', page: 3, src: 'img-p03-00-911x875.png', out: 'products/red-coated-work-gloves.webp',
    product: 'RED COATED WORK GLOVES', note: 'extracted from PDF' },
  { type: 'crop', page: 3, region: [665, 755, 526, 460], out: 'products/blue-coated-work-gloves.webp',
    product: 'BLUE COATED WORK GLOVES', note: 'cropped from page render (no extracted image)' },
  { type: 'extract', page: 3, src: 'img-p03-01-905x865.png', out: 'products/white-cotton-work-gloves.webp',
    product: 'WHITE COTTON WORK GLOVES', note: 'extracted from PDF' },
  // ---- page 4 -------------------------------------------------------------
  { type: 'extract', page: 4, src: 'img-p04-00-776x958.png', out: 'products/heavy-rubber-gloves-pink.webp',
    product: 'HEAVY-DUTY RUBBER GLOVES (Pink)', note: 'extracted from PDF' },
  { type: 'crop', page: 4, region: [740, 530, 451, 560], out: 'products/heavy-rubber-gloves-orange.webp',
    product: 'HEAVY-DUTY RUBBER GLOVES (Orange)', note: 'cropped from page render' },
  // ---- page 5 -------------------------------------------------------------
  { type: 'extract', page: 5, src: 'img-p05-00-1254x1254.png', out: 'products/showa-atlas-451.webp',
    product: 'SHOWA ATLAS 451', note: 'extracted from PDF' },
  { type: 'extract', page: 5, src: 'img-p05-01-1254x1254.png', out: 'products/showa-atlas-300-blue.webp',
    product: 'SHOWA ATLAS 300 (Blue)', note: 'extracted from PDF' },
  { type: 'extract', page: 5, src: 'img-p05-02-1254x1254.png', out: 'products/showa-atlas-300-black.webp',
    product: 'SHOWA ATLAS 300 (Black)', note: 'extracted from PDF' },
  // ---- page 6 (no extracted images at all -> crop) -------------------------
  { type: 'crop', page: 6, region: [850, 185, 341, 455], out: 'products/shamrock-latex-gloves.webp',
    product: 'SHAMROCK 5-MIL EXAMINATION LATEX GLOVES', note: 'cropped from page render' },
  { type: 'crop', page: 6, region: [850, 700, 341, 452], out: 'products/emerald-vinyl-gloves.webp',
    product: 'EMERALD 4-MIL VINYL GLOVES', note: 'cropped from page render' },
  { type: 'crop', page: 6, region: [850, 1205, 341, 470], out: 'products/emerald-nitrile-3mil.webp',
    product: 'EMERALD 3-MIL NITRILE GLOVES', note: 'cropped from page render' },
  // ---- page 7 (no extracted images -> crop) -------------------------------
  { type: 'crop', page: 7, region: [850, 185, 341, 455], out: 'products/emerald-nitrile-6mil.webp',
    product: 'EMERALD 6-MIL NITRILE GLOVES', note: 'cropped from page render' },
  { type: 'crop', page: 7, region: [850, 690, 341, 465], out: 'products/total-max-15mil.webp',
    product: 'TOTAL MAX 15-MIL HIGH RISK GLOVES', note: 'cropped from page render' },
  // ---- page 8 -------------------------------------------------------------
  { type: 'extract', page: 8, src: 'img-p08-00-1254x1254.png', out: 'products/blue-poly-tarp.webp',
    product: 'BLUE POLY TARP', note: 'extracted from PDF' },
  { type: 'extract', page: 8, src: 'img-p08-01-928x1152.png', out: 'products/tarp-application-1.webp',
    product: 'BLUE POLY TARP', note: 'extracted from PDF - tarp covering a truck load' },
  { type: 'extract', page: 8, src: 'img-p08-02-928x1152.png', out: 'products/tarp-application-2.webp',
    product: 'BLUE POLY TARP', note: 'extracted from PDF - tarp used as a shelter' },
  { type: 'extract', page: 8, src: 'img-p08-03-928x1152.png', out: 'products/tarp-application-3.webp',
    product: 'BLUE POLY TARP', note: 'extracted from PDF - tarp covering firewood' },
  // ---- page 9 -------------------------------------------------------------
  { type: 'crop', page: 9, region: [585, 155, 606, 720], out: 'products/sandbag.webp', expandFrac: 0.15,
    product: 'SANDBAG', note: 'cropped from page render - pair of bags' },
  { type: 'extract', page: 9, src: 'img-p09-02-1123x1401.png', out: 'products/sandbag-single.webp',
    product: 'SANDBAG', note: 'extracted from PDF - single bag' },
  // ---- page 10 (extracted "images" are only shadow ellipses) ---------------
  { type: 'crop', page: 10, region: [600, 330, 591, 1000], out: 'products/stretch-film.webp', expandFrac: 0.15,
    product: 'SIGMA STRETCH FILM', note: 'cropped from page render' },
  // ---- page 16 / site chrome ---------------------------------------------
  { type: 'extract', page: 16, src: 'img-p02-00-1254x1254.png', out: 'contact.webp',
    product: 'Worker wearing white / red-dipped gloves', max: 900, quality: 80,
    note: 'extracted - same photo as the p16 hero (p16 placement is clipped by the dark diagonal panel)' },
  { type: 'crop', page: 1, region: [340, 80, 520, 160], out: 'logo.webp',
    product: 'MOONGOON CORPORATION logo', pad: 0, max: null, quality: 90,
    note: 'cropped from cover render (img-p01-01 is a photo, not the logo)' },
  { type: 'extract', page: 1, src: 'img-p01-01-1254x1254.png', out: 'hero.webp',
    product: 'Cover hero - worker in white/red-dipped gloves', max: 1600, quality: 75,
    note: 'extracted - cover hero photo (img-p01-00 turned out to be the striped page background)' },
];

const isBg = (r, g, b) => (Math.min(r, g, b) >= 232 && (Math.max(r, g, b) - Math.min(r, g, b)) <= 14);

async function tightBox(page, [left, top, width, height], expandFrac) {
  const file = path.join(PAGES, `page-${String(page).padStart(3, '0')}.png`);
  const { data, info } = await sharp(file)
    .extract({ left, top, width, height })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const rowHit = new Int32Array(h), colHit = new Int32Array(w);
  const rowLoose = new Int32Array(h), colLoose = new Int32Array(w);
  let any = false;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * c;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const mn = Math.min(r, g, b), mx = Math.max(r, g, b);
      if (mn <= 246) { rowLoose[y]++; colLoose[x]++; }
      if (!isBg(r, g, b)) { rowHit[y]++; colHit[x]++; any = true; }
    }
  }
  if (!any) return null;
  const minRun = 3;
  const find = (arr, n) => { for (let i = 0; i < n; i++) if (arr[i] >= minRun) return i; return -1; };
  let x0 = find(colHit, w); let y0 = find(rowHit, h);
  let x1 = -1, y1 = -1;
  for (let i = w - 1; i >= 0; i--) if (colHit[i] >= minRun) { x1 = i; break; }
  for (let i = h - 1; i >= 0; i--) if (rowHit[i] >= minRun) { y1 = i; break; }
  if (x0 < 0 || y0 < 0 || x1 < 0 || y1 < 0) return null;
  // expand over soft drop-shadow / off-white photo background so the shadow is not cut mid-way
  const frac = expandFrac || 0;
  if (frac > 0) {
    while (x0 > 0 && colLoose[x0 - 1] >= h * frac) x0--;
    while (x1 < w - 1 && colLoose[x1 + 1] >= h * frac) x1++;
    while (y0 > 0 && rowLoose[y0 - 1] >= w * frac) y0--;
    while (y1 < h - 1 && rowLoose[y1 + 1] >= w * frac) y1++;
  }
  return { left: left + x0, top: top + y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}

async function save(pipeline, out, max, quality, allowEnlarge) {
  const dst = path.join(PUB, out);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  let p = pipeline.webp({ quality, effort: 6 });
  if (max) p = p.resize({ width: max, height: max, fit: 'inside', withoutEnlargement: !allowEnlarge });
  await p.toFile(dst);
  const m = await sharp(dst).metadata();
  return `${out}  ${m.width}x${m.height}  ${(fs.statSync(dst).size / 1024).toFixed(0)}KB`;
}

(async () => {
  const manifest = [];
  const errors = [];
  for (const j of JOBS) {
    try {
      let info;
      if (j.type === 'extract') {
        const src = path.join(IMGS, j.src);
        info = await save(sharp(src), j.out, Math.max(j.max ?? 0, 1400), j.quality ?? 82);
      } else if (j.type === 'crop') {
        const file = path.join(PAGES, `page-${String(j.page).padStart(3, '0')}.png`);
        const meta = await sharp(file).metadata();
        let box = { left: j.region[0], top: j.region[1], width: j.region[2], height: j.region[3] };
        box.left = Math.max(0, box.left); box.top = Math.max(0, box.top);
        box.width = Math.min(box.width, meta.width - box.left);
        box.height = Math.min(box.height, meta.height - box.top);
        if (j.auto !== false) {
          const tb = await tightBox(j.page, [box.left, box.top, box.width, box.height], j.expandFrac);
          if (!tb) throw new Error('no non-background pixels found in region');
          const pad = j.pad ?? 4;
          tb.left = Math.max(0, tb.left - pad); tb.top = Math.max(0, tb.top - pad);
          tb.width = Math.min(meta.width - tb.left, tb.width + pad * 2);
          tb.height = Math.min(meta.height - tb.top, tb.height + pad * 2);
          console.log(`  page ${j.page} region [${j.region}] -> tight ${JSON.stringify(tb)}`);
          box = tb;
        }
        // Box found on the 1191px render; pixels taken from the 4x mupdf render.
        const hd = path.join(PAGES_HD, `page-${String(j.page).padStart(3, '0')}.png`);
        if (fs.existsSync(hd)) {
          const k = 4764 / meta.width;
          const hb = {
            left: Math.round(box.left * k), top: Math.round(box.top * k),
            width: Math.round(box.width * k), height: Math.round(box.height * k),
          };
          info = await save(sharp(hd).extract(hb), j.out, j.max === null ? null : Math.max(j.max ?? 0, 1400), j.quality ?? 82);
        } else {
          info = await save(sharp(file).extract(box), j.out, j.max ?? 900, j.quality ?? 80);
        }
      } else throw new Error('unknown type ' + j.type);
      console.log('wrote', info);
      manifest.push({ page: j.page, file: j.out, product: j.product, note: j.note });
    } catch (e) {
      errors.push(`${j.out}: ${e.message}`);
      console.error('FAILED', j.out, e.message);
    }
  }
  fs.mkdirSync(path.join(ROOT, '_pdf_maps'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, '_pdf_maps', 'detail-images.json'), JSON.stringify(manifest, null, 2));
  console.log(`\nmanifest entries: ${manifest.length}`);
  if (errors.length) { console.error('ERRORS:'); errors.forEach(e => console.error(' -', e)); process.exitCode = 1; }
})();
