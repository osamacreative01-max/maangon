const sharp = require('sharp');
const f = process.argv[2];
const [left, top, width, height] = process.argv.slice(3, 7).map(Number);
(async () => {
  const { data, info } = await sharp(f).extract({ left, top, width, height }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const c = info.channels;
  const hist = new Map();
  for (let i = 0; i < data.length; i += c) {
    const v = Math.min(data[i], data[i + 1], data[i + 2]);
    hist.set(v, (hist.get(v) || 0) + 1);
  }
  const keys = [...hist.keys()].sort((a, b) => a - b);
  const total = data.length / c;
  let cum = 0;
  for (const k of keys) { cum += hist.get(k); if (cum / total > 0.002 || k > 250) { console.log('min<=', k, (100 * cum / total).toFixed(2) + '%'); if (k >= 255) break; } }
  console.log('region', left, top, width, height, 'total', total);
})();
