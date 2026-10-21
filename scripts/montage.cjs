// Build a labeled contact sheet from a list of image paths.
// usage: node scripts/montage.cjs out.png "path1" "path2" ...
const sharp = require('sharp');
const path = require('path');

(async () => {
  const out = process.argv[2];
  const files = process.argv.slice(3);
  const CELL = 300, PAD = 8, LABEL = 22;
  const cols = Math.min(files.length, 4);
  const rows = Math.ceil(files.length / cols);
  const composites = [];
  const W = cols * (CELL + PAD) + PAD;
  const H = rows * (CELL + PAD + LABEL) + PAD;
  const labels = [];
  for (let i = 0; i < files.length; i++) {
    const buf = await sharp(path.resolve(files[i])).resize(CELL, CELL, { fit: 'inside', withoutEnlargement: true }).png().toBuffer();
    const m = await sharp(buf).metadata();
    const c = i % cols, r = (i / cols) | 0;
    const left = PAD + c * (CELL + PAD) + Math.floor((CELL - m.width) / 2);
    const top = PAD + r * (CELL + PAD + LABEL) + Math.floor((CELL - m.height) / 2) + LABEL;
    composites.push({ input: buf, left, top });
    labels.push({ i, x: PAD + c * (CELL + PAD), y: PAD + r * (CELL + PAD + LABEL) + 16, name: path.basename(files[i]) });
  }
  const svg = `<svg width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="#888"/>
    ${labels.map(l => `<text x="${l.x}" y="${l.y}" font-family="Arial" font-size="15" fill="yellow">${l.i}: ${l.name}</text>`).join('')}
  </svg>`;
  await sharp({ create: { width: W, height: H, channels: 3, background: '#888888' } })
    .composite([{ input: Buffer.from(svg), top: 0, left: 0 }, ...composites])
    .png().toFile(out);
  console.log('wrote', out, W, H);
})();
