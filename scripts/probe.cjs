const sharp = require('sharp');
const regs = [
  ['p06 stripe area', '_pdf_pages/page-006.png', 760, 1560, 120, 60],
  ['p06 latex glove', '_pdf_pages/page-006.png', 900, 300, 120, 120],
  ['p06 vinyl glove', '_pdf_pages/page-006.png', 900, 800, 120, 120],
  ['p09 sandbag body', '_pdf_pages/page-009.png', 700, 400, 120, 120],
  ['p09 sandbag edge', '_pdf_pages/page-009.png', 600, 500, 40, 120],
  ['p03 blue glove', '_pdf_pages/page-003.png', 800, 900, 80, 80],
  ['p04 orange glove', '_pdf_pages/page-004.png', 850, 700, 80, 80],
  ['p10 roll', '_pdf_pages/page-010.png', 800, 700, 80, 80],
  ['p16 photo', '_pdf_pages/page-016.png', 800, 600, 80, 80],
];
(async () => {
  for (const [name, f, left, top, w, h] of regs) {
    const { data, info } = await sharp(f).extract({ left, top, width: w, height: h }).raw().toBuffer({ resolveWithObject: true });
    let mn = 255, mx = 0, satMax = 0;
    const c = info.channels;
    for (let i = 0; i < data.length; i += c) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const lo = Math.min(r, g, b), hi = Math.max(r, g, b);
      if (lo < mn) mn = lo;
      if (hi > mx) mx = hi;
      if (hi - lo > satMax) satMax = hi - lo;
    }
    console.log(name.padEnd(18), 'min=', mn, 'max=', mx, 'maxsat=', satMax);
  }
})();
