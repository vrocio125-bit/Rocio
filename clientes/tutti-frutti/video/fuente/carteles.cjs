// Renderiza la intro y el cierre cuadro por cuadro.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const FPS = 30;
const ESC = { intro: 5.2, outro: 6 };
const ONLY = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 });
  for (const [s, dur] of Object.entries(ESC)) {
    const out = path.join(__dirname, 'frames-' + s);
    fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
    await p.goto('http://localhost:8766/tfvideo/cartel.html?s=' + s, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const fr = ONLY ? ONLY.map(t => Math.round(t * FPS)) : [...Array(Math.round(dur * FPS)).keys()];
    for (const f of fr) {
      await p.evaluate(t => irA(t), f / FPS);
      await p.screenshot({ path: path.join(out, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 92 });
    }
    console.log(s, fr.length, 'cuadros');
  }
  await b.close();
})();
