// Graba el recorrido de la landing cuadro por cuadro (360x640 CSS a DPR 3 = 1080x1920).
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'frames-tour');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const FPS = 30, DT = 1000 / FPS;
const ONLY = process.argv[2] ? process.argv[2].split(',').map(Number) : null; // tiempos sueltos para pruebas

// Recorrido: [t, y]. Entre puntos se desplaza con easeInOut.
const KEYS = [[0, 0], [3.6, 0], [5.1, 1753], [6.4, 1753], [11, 4200], [12.3, 4738], [14.2, 4738], [15.2, 5590], [16.6, 5590],
  [17.9, 6442], [19, 6442], [21.6, 6960], [22.9, 'CTA'], [27.2, 'CTA'], [28.5, 'END'], [32.5, 'END2']];
const CAPS = [
  [0.3, 3.5, 'Entrás y ves el local, los productos y si está abierto'],
  [5.2, 11.1, 'Elegís tu bolsón: express, frutas, verduras o completo'],
  [12.4, 16.6, 'Frutas y verduras frescas, de estación'],
  [18.0, 22.0, 'Comprar es fácil: elegís, pedís y coordinás la entrega'],
  [23.0, 27.2, 'Tocás «Hacé tu pedido» y te abre WhatsApp'],
  [28.6, 32.5, 'Dirección, horarios y teléfono, siempre a mano'],
];
const TAP = 24.6; // toque sobre el botón
const DUR = 32.5;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, timezoneId: 'America/Argentina/Cordoba', locale: 'es-AR' });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  // Martes 10:30 en Córdoba: el local figura abierto.
  await p.clock.install({ time: new Date('2026-12-15T13:30:00Z') });
  await p.goto('http://localhost:8765/', { waitUntil: 'load' });
  await p.clock.runFor(1500);
  await p.waitForTimeout(800);
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Animation.enable');
  const info = await p.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    const st = document.createElement('style');
    st.textContent = `#cap{position:fixed;left:14px;right:14px;top:78px;z-index:99999;background:#F2C94C;color:#173F2B;font:700 21px/1.22 Fredoka,sans-serif;
      padding:14px 18px;border-radius:20px;box-shadow:0 10px 26px -8px #0008;text-align:center;opacity:0;text-wrap:balance}
      #tap{position:fixed;z-index:99998;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:rgba(255,255,255,.55);border:4px solid #fff;outline:3px solid rgba(23,63,43,.5);box-shadow:0 0 0 0 #ffffff88;opacity:0;pointer-events:none}`;
    document.head.append(st);
    const c = document.createElement('div'); c.id = 'cap'; document.body.append(c);
    const t = document.createElement('div'); t.id = 'tap'; document.body.append(t);
    const v = document.querySelector('video'); if (v) { v.muted = true; v.loop = true; v.play().catch(() => { }); }
    const sec = [...document.querySelectorAll('section')].find(s => /PRÓXIMA COMPRA/i.test(s.innerText));
    const ctaY = Math.round(sec.getBoundingClientRect().top + scrollY - 150);
    return { ctaY, end: Math.round(document.querySelector('footer').getBoundingClientRect().top + scrollY - 105), hasVideo: !!v };
  });
  const Y = v => v === 'CTA' ? info.ctaY : v === 'END' ? info.end : v === 'END2' ? info.end + 250 : v;
  const yAt = t => {
    for (let i = 0; i < KEYS.length - 1; i++) {
      const [t0, a] = KEYS[i], [t1, c] = KEYS[i + 1];
      if (t >= t0 && t <= t1) return Y(a) + (Y(c) - Y(a)) * ease((t - t0) / (t1 - t0));
    }
    return Y(KEYS[KEYS.length - 1][1]);
  };
  console.log(info);
  const total = Math.round(DUR * FPS);
  let rate = 0.25, t0 = Date.now();
  await cdp.send('Animation.setPlaybackRate', { playbackRate: rate });
  const frames = ONLY ? ONLY.map(s => Math.round(s * FPS)) : [...Array(total).keys()];
  for (const f of frames) {
    const t = f / FPS;
    const cap = CAPS.find(([a, z]) => t >= a - .05 && t <= z + .35);
    await p.evaluate(({ y, cap, t, TAP, rate }) => {
      scrollTo({ top: y, behavior: 'instant' });
      const c = document.getElementById('cap');
      if (cap) {
        const [a, z, txt] = cap; if (c.textContent !== txt) c.textContent = txt;
        const kin = Math.min(1, Math.max(0, (t - a) / .35)), kout = Math.min(1, Math.max(0, (t - z) / .3));
        const k = kin * (1 - kout), e = 1 - Math.pow(1 - kin, 3);
        c.style.opacity = k; c.style.transform = `translateY(${(1 - e) * -18 + kout * -10}px) scale(${.96 + .04 * e})`;
      } else c.style.opacity = 0;
      const tap = document.getElementById('tap');
      const btn = [...document.querySelectorAll('section a')].find(x => /HACÉ TU PEDIDO/i.test(x.innerText) && x.getBoundingClientRect().top > 100 && x.getBoundingClientRect().bottom < 560);
      const d = t - TAP;
      if (btn && d > -0.5 && d < 1.2) {
        const r = btn.getBoundingClientRect();
        tap.style.left = (r.left + r.width / 2) + 'px'; tap.style.top = (r.top + r.height / 2) + 'px';
        const k = d < 0 ? (d + .5) / .5 : 1 - Math.max(0, d - .7) / .5;
        tap.style.opacity = Math.max(0, Math.min(1, k));
        const press = d >= 0 && d < .35;
        tap.style.transform = `scale(${press ? .8 : 1})`;
        tap.style.boxShadow = d >= 0 ? `0 0 0 ${Math.min(40, d * 90)}px rgba(255,255,255,${Math.max(0, .5 - d * .6)})` : 'none';
        btn.style.transform = press ? 'scale(.95)' : ''; btn.style.transition = 'none';
      } else tap.style.opacity = 0;
      const v = document.querySelector('video'); if (v && v.playbackRate !== Math.max(.0625, rate)) v.playbackRate = Math.max(.0625, rate);
    }, { y: yAt(t), cap, t, TAP, rate });
    await p.clock.runFor(DT);
    await p.screenshot({ path: path.join(OUT, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 92 });
    if (!ONLY && f === 15) { // ajusta la velocidad de las animaciones al ritmo real de captura
      const per = (Date.now() - t0) / 16; rate = Math.min(1, DT / per);
      await cdp.send('Animation.setPlaybackRate', { playbackRate: rate });
      console.log('ms por cuadro', per.toFixed(0), 'velocidad', rate.toFixed(3));
    }
  }
  console.log('listo', frames.length, 'cuadros en', ((Date.now() - t0) / 1000).toFixed(0), 's', errs);
  await b.close();
})();
