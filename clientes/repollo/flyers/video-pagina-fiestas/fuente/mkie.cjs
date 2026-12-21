// Intro y cierre cuadro por cuadro (mismas animaciones que los videos de casos anteriores).
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = __dirname;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const FPS = 30;
  if (!process.argv.includes('--solo-cierre')) {
    const vi = path.join(D, 'vi'); fs.rmSync(vi, { recursive: true, force: true }); fs.mkdirSync(vi);
    await p.goto('http://localhost:8766/intro.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
    const M = Math.round(3.6 * FPS);
    for (let i = 0; i < M; i++) {
      const t = i / FPS;
      await p.evaluate(t => {
        const cl = x => Math.max(0, Math.min(1, x)), e = x => 1 - Math.pow(1 - x, 3);
        [...document.querySelectorAll('.el')].forEach((el, k) => { const q = e(cl((t - .15 - k * .25) / .8)); el.style.opacity = q; el.style.transform = el.classList.contains('sym') ? `scale(${.7 + .3 * q}) rotate(${(1 - q) * -60}deg)` : `translateY(${(1 - q) * 26}px)`; });
        document.querySelectorAll('.bola').forEach((b,i)=>b.style.transform='rotate('+Math.sin(t*1.5+i)*4+'deg)'); const s=document.getElementById('santa'); const q=e(cl((t-1.2)/1)); s.style.opacity=q; s.style.transform='translateY('+(1-q)*120+'px)';
      }, t);
      await p.screenshot({ path: path.join(vi, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 90 });
    }
  }
  const ve = path.join(D, 've'); fs.rmSync(ve, { recursive: true, force: true }); fs.mkdirSync(ve);
  const last = fs.readdirSync(path.join(D, 'vf')).sort().pop();
  fs.copyFileSync(path.join(D, 'vf', last), path.join(D, 'ultimo.jpg'));
  await p.goto('http://localhost:8766/end.html?bg=ultimo.jpg'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
  const M = Math.round(5 * FPS);
  for (let i = 0; i < M; i++) {
    const t = i / FPS;
    await p.evaluate(t => {
      const cl = x => Math.max(0, Math.min(1, x)), e = x => 1 - Math.pow(1 - x, 3); const f = e(cl(t / 1.1));
      const bg = document.getElementById('bg'); bg.style.transform = `scale(${1 - .05 * f})`; bg.style.filter = `blur(${8 * f}px)`; bg.style.opacity = 1 - f;
      document.getElementById('end').style.opacity = e(cl((t - .15) / 1.0));
      {const s=document.getElementById('santa'); const qs=e(cl((t-1.6)/.9)); s.style.opacity=qs; s.style.transform='translateY('+(1-qs)*120+'px)';} [...document.querySelectorAll('.el')].forEach((el, k) => { const q = e(cl((t - .6 - k * .22) / .8)); el.style.opacity = q; el.style.transform = el.classList.contains('sym') ? `scale(${.7 + .3 * q}) rotate(${(1 - q) * -60}deg)` : `translateY(${(1 - q) * 22}px)`; });
    }, t);
    await p.screenshot({ path: path.join(ve, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 90 });
  }
  await b.close();
})();
