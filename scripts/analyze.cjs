// Detect non-background regions on a page render and annotate them for visual verification.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PAGE = parseInt(process.argv[2], 10);
const scale = 4; // downscale factor

(async () => {
  const src = path.join(__dirname, '..', '_pdf_pages', `page-${String(PAGE).padStart(3, '0')}.png`);
  const meta = await sharp(src).metadata();
  const W = meta.width, H = meta.height;
  const dw = Math.floor(W / scale), dh = Math.floor(H / scale);

  const small = await sharp(src)
    .resize(dw, dh, { kernel: 'cubic' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const buf = small.data;
  const mask = new Uint8Array(dw * dh);
  for (let i = 0; i < dw * dh; i++) {
    const r = buf[i * 3], g = buf[i * 3 + 1], b = buf[i * 3 + 2];
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    // background = near white / very light grey stripes
    mask[i] = (mn < 232 || (mx - mn) > 14) ? 1 : 0;
  }

  // dilate by radius R (in downscaled px)
  const R = 3;
  const dil = new Uint8Array(dw * dh);
  for (let y = 0; y < dh; y++) {
    for (let x = 0; x < dw; x++) {
      if (!mask[y * dw + x]) continue;
      for (let dy = -R; dy <= R; dy++) {
        const yy = y + dy; if (yy < 0 || yy >= dh) continue;
        for (let dx = -R; dx <= R; dx++) {
          const xx = x + dx; if (xx < 0 || xx >= dw) continue;
          dil[yy * dw + xx] = 1;
        }
      }
    }
  }

  // connected components (4-neighbour flood fill)
  const label = new Int32Array(dw * dh).fill(-1);
  const comps = [];
  const stack = [];
  for (let i = 0; i < dw * dh; i++) {
    if (!dil[i] || label[i] !== -1) continue;
    const id = comps.length;
    let x0 = dw, y0 = dh, x1 = -1, y1 = -1, area = 0;
    stack.length = 0; stack.push(i); label[i] = id;
    while (stack.length) {
      const p = stack.pop();
      const px = p % dw, py = (p / dw) | 0;
      area++;
      if (px < x0) x0 = px; if (px > x1) x1 = px;
      if (py < y0) y0 = py; if (py > y1) y1 = py;
      if (px > 0 && dil[p - 1] && label[p - 1] === -1) { label[p - 1] = id; stack.push(p - 1); }
      if (px < dw - 1 && dil[p + 1] && label[p + 1] === -1) { label[p + 1] = id; stack.push(p + 1); }
      if (py > 0 && dil[p - dw] && label[p - dw] === -1) { label[p - dw] = id; stack.push(p - dw); }
      if (py < dh - 1 && dil[p + dw] && label[p + dw] === -1) { label[p + dw] = id; stack.push(p + dw); }
    }
    comps.push({ x0, y0, x1, y1, area });
  }

  // candidate boxes: size filtering, convert to full-res, expand by R*scale
  const cands = comps
    .filter(c => c.area >= 25 && (c.x1 - c.x0) >= 4 && (c.y1 - c.y0) >= 4)
    .map(c => ({
      x: Math.max(0, (c.x0 - R) * scale),
      y: Math.max(0, (c.y0 - R) * scale),
      w: Math.min(W, (c.x1 + R + 1) * scale) - Math.max(0, (c.x0 - R) * scale),
      h: Math.min(H, (c.y1 + R + 1) * scale) - Math.max(0, (c.y0 - R) * scale),
      area: c.area * scale * scale,
    }))
    .sort((a, b) => a.y - b.y || a.x - b.x);

  // refine each box to the tight non-white extent of the underlying (non-dilated) mask
  const refined = cands.map(c => {
    let x0 = c.x + c.w, y0 = c.y + c.h, x1 = c.x, y1 = c.y;
    const sx0 = Math.max(0, Math.floor(c.x / scale)), sx1 = Math.min(dw - 1, Math.floor((c.x + c.w) / scale));
    const sy0 = Math.max(0, Math.floor(c.y / scale)), sy1 = Math.min(dh - 1, Math.floor((c.y + c.h) / scale));
    for (let y = sy0; y <= sy1; y++)
      for (let x = sx0; x <= sx1; x++)
        if (mask[y * dw + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < x0) return c;
    return { x: Math.max(0, x0 * scale - 2), y: Math.max(0, y0 * scale - 2), w: Math.min(W, (x1 + 1) * scale + 4) - Math.max(0, x0 * scale - 2), h: Math.min(H, (y1 + 1) * scale + 4) - Math.max(0, y0 * scale - 2), area: c.area };
  });

  fs.mkdirSync(path.join(__dirname, '..', '_pdf_maps'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, '..', '_pdf_maps', `boxes-${String(PAGE).padStart(2, '0')}.json`), JSON.stringify(refined, null, 1));

  // annotate
  const svg = refined.map((c, i) => `
    <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" fill="none" stroke="red" stroke-width="3"/>
    <rect x="${c.x}" y="${c.y - 26}" width="${String(i).length * 15 + 12}" height="26" fill="red"/>
    <text x="${c.x + 6}" y="${c.y - 7}" font-family="Arial" font-size="20" fill="white">${i}</text>`).join('');
  const out = path.join(__dirname, '..', '_pdf_pages', `boxes-${String(PAGE).padStart(2, '0')}.png`);
  await sharp(src).composite([{ input: Buffer.from(`<svg width="${W}" height="${H}">${svg}</svg>`), top: 0, left: 0 }]).png().toFile(out);
  console.log(`page ${PAGE}: ${refined.length} boxes -> ${out}`);
  refined.forEach((c, i) => console.log(i, JSON.stringify(c)));
})();
