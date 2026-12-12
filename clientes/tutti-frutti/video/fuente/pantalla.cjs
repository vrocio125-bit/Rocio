// Recorrido estilo "grabación de pantalla": deslizamientos con inercia, toques visibles y menú real.
// Área de la página 360x560 CSS a DPR 3 (1080x1680); arriba se suma la barra del teléfono (1080x240).
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'frames-pantalla');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const FPS = 30, DT = 1000 / FPS, VH = 560;
const ONLY = process.argv[2] ? process.argv[2].split(',').map(Number) : null;

// Guion: deslizamientos (d > 0 baja la página), toques y pausas.
const EV = [
  { t: 1.7, flick: 520, x: 205 }, { t: 3.1, flick: 600, x: 190 }, { t: 4.6, flick: 560, x: 215 },
  { t: 6.2, flick: 640, x: 200 }, { t: 7.6, flick: 640, x: 185 }, { t: 9.0, flick: 620, x: 210 },
  { t: 10.7, tap: 'menu' }, { t: 12.0, tap: 'frutas' },
  { t: 14.6, flick: 600, x: 195 }, { t: 16.1, flick: 660, x: 210 }, { t: 17.6, flick: 600, x: 190 },
  { t: 19.1, flick: 640, x: 205 }, { t: 20.6, flick: 1600, x: 200 },
  { t: 23.0, flick: -720, x: 210 }, { t: 24.9, tap: 'pedido' },
];
const DUR = 26.6;
const DRAG = 0.2;

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: VH }, deviceScaleFactor: 3, hasTouch: true, timezoneId: 'America/Argentina/Cordoba', locale: 'es-AR' });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.clock.install({ time: new Date('2026-12-15T13:30:00Z') }); // martes 10:30: "Abierto ahora"
  await p.goto('http://localhost:8765/', { waitUntil: 'load' });
  await p.clock.runFor(1500); await p.waitForTimeout(800);
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Animation.enable');
  const info = await p.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    const st = document.createElement('style');
    st.textContent = `#dedo{position:fixed;z-index:99999;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;
      background:rgba(140,140,140,.45);border:2.5px solid rgba(255,255,255,.95);box-shadow:0 0 0 1.5px rgba(0,0,0,.3),0 2px 10px rgba(0,0,0,.3);opacity:0;pointer-events:none}`;
    document.head.append(st);
    const d = document.createElement('div'); d.id = 'dedo'; document.body.append(d);
    // Los links internos y de WhatsApp no navegan: el desplazamiento lo anima el script.
    window.__destino = null;
    document.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a) return;
      const h = a.getAttribute('href') || '';
      e.preventDefault();
      if (h.startsWith('#')) {
        const el = document.querySelector(h);
        const mt = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        window.__destino = Math.round(el.getBoundingClientRect().top + scrollY - mt);
      }
    }, true);
    const v = document.querySelector('video'); if (v) { v.muted = true; v.loop = true; v.play().catch(() => { }); }
    return { max: document.documentElement.scrollHeight - innerHeight };
  });
  const clamp = y => Math.max(0, Math.min(info.max, y));

  // Estado del desplazamiento
  let y = 0, mode = 'quieto', ev = null, y0 = 0, vel = 0, tRel = 0, tau = .33, anim = null;
  let dedo = { on: 0, x: 0, y: 0, s: 1 };
  const pend = [...EV];
  const total = Math.round(DUR * FPS);
  let rate = 0.3; await cdp.send('Animation.setPlaybackRate', { playbackRate: rate });
  const t00 = Date.now();
  const rectDe = async sel => p.evaluate(sel => {
    let el;
    if (sel === 'menu') el = document.querySelector('header button[aria-controls="menu"]');
    else if (sel === 'frutas') el = [...document.querySelectorAll('#menu a, nav a')].find(a => a.getAttribute('href') === '#frutas' && a.offsetParent);
    else if (sel === 'pedido') el = [...document.querySelectorAll('section a')].find(a => /HACÉ TU PEDIDO/i.test(a.innerText) && a.getBoundingClientRect().top > 60 && a.getBoundingClientRect().bottom < 500);
    if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, sel);
  let tapState = null;

  for (let f = 0; f < total; f++) {
    const t = f / FPS;
    // Nuevos eventos
    while (pend.length && pend[0].t <= t + 1e-6) {
      const e = pend.shift();
      if (e.flick) {
        const d1 = e.flick * .38; vel = d1 / DRAG; tau = Math.abs(.62 * e.flick / vel);
        ev = { ...e, d1, fy0: e.flick > 0 ? 440 + (e.x % 30) : 150 + (e.x % 30) }; y0 = y; mode = 'arrastre'; anim = null;
      } else if (e.tap) {
        const r = await rectDe(e.tap);
        if (r) tapState = { t: e.t, ...r, sel: e.tap, done: false };
        else console.log('sin destino para', e.tap);
      }
    }
    // Física
    if (mode === 'arrastre') {
      const k = Math.min(1, (t - ev.t) / DRAG);
      y = clamp(y0 + ev.d1 * k);
      dedo = { on: Math.min(1, (t - ev.t) / .06), x: ev.x + k * 6, y: ev.fy0 - ev.d1 * k, s: 1 };
      if (k >= 1) { mode = 'inercia'; tRel = t; y0 = y; }
    } else if (mode === 'inercia') {
      const dt = t - tRel;
      y = clamp(y0 + vel * tau * (1 - Math.exp(-dt / tau)));
      dedo.on = Math.max(0, 1 - dt / .15); dedo.y -= vel * .004 * dedo.on;
      if (dt > 5 * tau) mode = 'quieto';
    } else if (mode === 'anim') {
      const k = Math.min(1, (t - anim.t) / anim.dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      y = anim.from + (anim.to - anim.from) * e; if (k >= 1) mode = 'quieto';
    }
    // Toques
    if (tapState) {
      const d = t - tapState.t;
      dedo = { on: d < 0.35 ? Math.min(1, (d + .001) / .06) : Math.max(0, 1 - (d - .35) / .15), x: tapState.x, y: tapState.y, s: d < .18 ? .85 : 1 };
      if (!tapState.done && d >= 0.12) {
        tapState.done = true;
        await p.touchscreen.tap(tapState.x, tapState.y);
        const dest = await p.evaluate(() => { const v = window.__destino; window.__destino = null; return v; });
        if (dest != null) { anim = { t: t + .25, dur: 1.0, from: y, to: clamp(dest) }; mode = 'esperaAnim'; }
      }
      if (d > .55) tapState = null;
    }
    if (mode === 'esperaAnim' && t >= anim.t) { anim.from = y; mode = 'anim'; }

    await p.evaluate(({ y, dedo, rate }) => {
      if (Math.abs(scrollY - y) > .5) scrollTo({ top: y, behavior: 'instant' });
      const el = document.getElementById('dedo');
      el.style.opacity = dedo.on; el.style.left = dedo.x + 'px'; el.style.top = dedo.y + 'px'; el.style.transform = `scale(${dedo.s})`;
      const v = document.querySelector('video'); if (v && v.playbackRate !== Math.max(.0625, rate)) v.playbackRate = Math.max(.0625, rate);
    }, { y, dedo, rate });
    await p.clock.runFor(DT);
    if (!ONLY || ONLY.some(s => Math.round(s * FPS) === f))
      await p.screenshot({ path: path.join(OUT, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 92 });
    if (!ONLY && f === 15) {
      const per = (Date.now() - t00) / 16; rate = Math.min(1, DT / per);
      await cdp.send('Animation.setPlaybackRate', { playbackRate: rate });
      console.log('ms por cuadro', per.toFixed(0), 'velocidad', rate.toFixed(3));
    }
  }
  console.log('listo en', ((Date.now() - t00) / 1000).toFixed(0), 's; scroll final', Math.round(y), 'max', info.max, errs);
  await b.close();
})();
