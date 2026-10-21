const sharp = require('sharp');
const f = process.argv[2];
const y = parseInt(process.argv[3], 10), h = parseInt(process.argv[4], 10);
const x0 = parseInt(process.argv[5], 10), x1 = parseInt(process.argv[6], 10), step = parseInt(process.argv[7] || '10', 10);
(async () => {
  for (let x = x0; x <= x1; x += step) {
    const { data, info } = await sharp(f).extract({ left: x, top: y, width: 2, height: h }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    let mn = 255; const c = info.channels;
    for (let i = 0; i < data.length; i += c) { const v = Math.min(data[i], data[i + 1], data[i + 2]); if (v < mn) mn = v; }
    console.log('x=', x, 'min=', mn);
  }
})();
