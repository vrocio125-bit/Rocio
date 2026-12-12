// Recorrido de la landing dentro del celular, mismo formato que los videos de casos anteriores.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const SL = 1 / 6; // el tiempo de la página corre 6 veces más lento que el real; cada cuadro = 1/30 s de video
const OUT = path.join(__dirname, 'vf');
const ONLY = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1080, height: 1920 }, timezoneId: 'America/Argentina/Cordoba', locale: 'es-AR' });
  await ctx.addInitScript(S => {
    if (location.port !== '8765') return;
    // Tiempo lento y fijo en un martes 10:30 (local abierto)
    const rN = performance.now.bind(performance), t0 = rN(), FIJO = Date.parse('2026-12-15T13:30:00Z'), RD = Date, DN = RD.now.bind(RD), r0 = DN();
    const ahora = () => FIJO + (DN() - r0) * S;
    performance.now = () => t0 + (rN() - t0) * S;
    class FD extends RD { constructor(...a) { if (a.length) super(...a); else super(ahora()); } static now() { return ahora(); } }
    window.Date = FD;
    const rAF = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => rAF(() => cb(performance.now()));
    const sT = window.setTimeout.bind(window); window.setTimeout = (f, ms, ...a) => sT(f, (ms || 0) / S, ...a);
    const sI = window.setInterval.bind(window); window.setInterval = (f, ms, ...a) => sI(f, (ms || 0) / S, ...a);
    document.addEventListener('play', e => { if (e.target.tagName === 'VIDEO') e.target.playbackRate = S }, true);
    document.addEventListener('playing', e => { if (e.target.tagName === 'VIDEO') e.target.playbackRate = S }, true);
    // Los links no navegan: los internos dejan el destino para que el script anime el desplazamiento
    window.__destino = null;
    document.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a) return; e.preventDefault();
      const h = a.getAttribute('href') || '';
      if (h.startsWith('#')) { const el = document.querySelector(h); const mt = parseFloat(getComputedStyle(el).scrollMarginTop) || 0; window.__destino = Math.round(el.getBoundingClientRect().top + scrollY - mt); }
    }, true);
    const st = document.createElement('style'); st.textContent = 'html{scroll-behavior:auto!important}::-webkit-scrollbar{display:none}';
    document.addEventListener('DOMContentLoaded', () => document.head.append(st));
  }, SL);
  const pg = await ctx.newPage(); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
  const cdp = await ctx.newCDPSession(pg); await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: SL });
  await pg.goto('http://localhost:8766/tfcaso/scene.html'); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
  const fr = pg.frames().find(f => f.url().includes('8765')); await fr.waitForLoadState('load');
  await fr.evaluate(() => document.fonts.ready); await pg.waitForTimeout(1500);
  const S = 1.7333;
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => cl((t - a) / (b - a));
  const top = s => fr.evaluate(s => document.querySelector(s).getBoundingClientRect().top + scrollY, s);
  const done = new Set(); const once = async (k, fn) => { if (!done.has(k)) { done.add(k); await fn(); } };
  const SEL = {
    menu: 'header button[aria-controls="menu"]',
    frutas: '#menu a[href="#frutas"]',
  };
  async function rect(sel) {
    return await fr.evaluate(s => {
      let e;
      if (s === 'pedido') e = [...document.querySelectorAll('section a')].find(a => /HACÉ TU PEDIDO/i.test(a.innerText) && a.getBoundingClientRect().top > 70 && a.getBoundingClientRect().bottom < 760);
      else e = document.querySelector(s) || [...document.querySelectorAll('a')].find(a => a.getAttribute('href') === '#frutas' && a.offsetParent && a.getBoundingClientRect().top > 60 && a.getBoundingClientRect().top < 600);
      if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    }, sel);
  }
  const tapEl = async s => { const r = await rect(s); if (r) await fr.evaluate(({ x, y }) => { const el = document.elementFromPoint(x, y); el && el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window })); }, r); else console.log('no encontré', s); };
  const Y = {}; const FPS = 30, T = 29.6; let y = 0; const startReal = Date.now();
  for (let i = 0; i < FPS * T; i++) {
    const t = i / FPS;
    const due = startReal + t / SL * 1000; const w = due - Date.now(); if (w > 0) await new Promise(r => setTimeout(r, w));
    if (!Y.ok) {
      Y.ok = 1; Y.bol = await top('#bolsones') - 10; Y.fru = await top('#frutas') - 64; Y.ver = await top('#verduras') - 64; Y.com = await top('#como-comprar') - 64;
      Y.cta = await fr.evaluate(() => { const s = [...document.querySelectorAll('section')].find(s => /PRÓXIMA COMPRA/i.test(s.innerText)); return s.getBoundingClientRect().top + scrollY - 150; });
      Y.pie = await top('#contacto') - 64; Y.max = await fr.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      console.log(Y);
    }
    let cap = '', tap = null;
    if (t < 3.6) { cap = 'Frescura<em>a un toque.</em>'; y = 0 }
    else if (t < 8.4) { cap = 'Elegís<em>tu bolsón.</em>'; y = ease(seg(t, 3.6, 4.8)) * Y.bol + ease(seg(t, 5.3, 8.2)) * 1500 }
    else if (t < 12.6) {
      cap = 'Todo a mano<em>en el menú.</em>';
      if (t >= 8.9 && t < 9.6) tap = { sel: SEL.menu, a: seg(t, 8.9, 9.6) }; if (t >= 9.4) await once('m', () => tapEl(SEL.menu));
      if (t >= 10.4 && t < 11.1) tap = { sel: SEL.frutas, a: seg(t, 10.4, 11.1) };
      if (t >= 10.9) await once('fr', async () => { await tapEl(SEL.frutas); Y.fr0 = y; Y.frT = t + .15; });
      y = Y.frT ? Y.fr0 + ease(seg(t, Y.frT, Y.frT + 1.1)) * (Y.fru - Y.fr0) : Y.bol + 1500;
    }
    else if (t < 16.4) { cap = 'Frutas y verduras<em>de estación.</em>'; y = Y.fru + ease(seg(t, 13.8, 15)) * (Y.ver - Y.fru) }
    else if (t < 20.2) { cap = 'Comprar es<em>muy fácil.</em>'; y = Y.ver + ease(seg(t, 16.4, 17.6)) * (Y.com - Y.ver) + ease(seg(t, 18, 20)) * 520 }
    else if (t < 25.2) {
      cap = 'Tu pedido, directo<em>al WhatsApp.</em>'; y = Y.com + 520 + ease(seg(t, 20.2, 21.4)) * (Y.cta - Y.com - 520);
      if (t >= 22.3 && t < 23.1) tap = { sel: 'pedido', a: seg(t, 22.3, 23.1) }; if (t >= 22.8) await once('pd', () => tapEl('pedido'));
    }
    else { cap = 'Dirección<em>y horarios.</em>'; y = Y.cta + ease(seg(t, 25.2, 26.4)) * (Y.pie - Y.cta) + ease(seg(t, 27, 28.8)) * Math.min(300, Y.max - Y.pie) }
    await fr.evaluate(y => scrollTo(0, y), y);
    let tp = null; if (tap) { const r = await rect(tap.sel); if (r) tp = { x: r.x * S, y: r.y * S, a: tap.a }; }
    await pg.evaluate(({ cap, tp }) => {
      const c = document.getElementById('cap'); if (c.dataset.v !== cap) { c.innerHTML = cap; c.dataset.v = cap; } c.style.opacity = cap ? 1 : 0;
      const k = document.getElementById('tap'); if (tp) { k.style.left = tp.x + 'px'; k.style.top = tp.y + 'px'; k.style.opacity = Math.sin(Math.PI * tp.a); k.style.transform = `scale(${0.7 + 0.5 * tp.a})`; } else k.style.opacity = 0;
    }, { cap, tp });
    if (!ONLY || ONLY.some(s => Math.round(s * FPS) === i))
      await pg.screenshot({ path: path.join(OUT, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 90 });
  }
  console.log('real s', (Date.now() - startReal) / 1000);
  await b.close();
})();
