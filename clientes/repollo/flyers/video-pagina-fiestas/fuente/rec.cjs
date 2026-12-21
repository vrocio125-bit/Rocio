// Recorrido de la página de Fiestas dentro del celular (formato "grabación de pantalla").
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const SL = 1 / 6; const OUT = path.join(__dirname, 'vf');
const ONLY = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1080, height: 1920 }, timezoneId: 'America/Argentina/Cordoba', locale: 'es-AR' });
  await ctx.addInitScript(S => {
    if (location.port !== '8765') return;
    const rN = performance.now.bind(performance), t0 = rN(), FIJO = Date.parse('2026-12-22T13:30:00Z'), RD = Date, DN = RD.now.bind(RD), r0 = DN();
    const ahora = () => FIJO + (DN() - r0) * S;
    performance.now = () => t0 + (rN() - t0) * S;
    class FD extends RD { constructor(...a) { if (a.length) super(...a); else super(ahora()); } static now() { return ahora(); } }
    window.Date = FD;
    const rAF = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => rAF(() => cb(performance.now()));
    const sT = window.setTimeout.bind(window); window.setTimeout = (f, ms, ...a) => sT(f, (ms || 0) / S, ...a);
    const sI = window.setInterval.bind(window); window.setInterval = (f, ms, ...a) => sI(f, (ms || 0) / S, ...a);
    window.__destino = null;
    document.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a) return; e.preventDefault();
      const h = a.getAttribute('href') || '';
      if (h.startsWith('#') && h.length > 1) { const el = document.querySelector(h); if (el) window.__destino = Math.round(el.getBoundingClientRect().top + scrollY); }
    }, true);
    const st = document.createElement('style'); st.textContent = 'html{scroll-behavior:auto!important}::-webkit-scrollbar{display:none}.jesus-globo{display:none!important}.carrusel{scroll-snap-type:none!important;scroll-behavior:auto!important}';
    document.addEventListener('DOMContentLoaded', () => document.head.append(st));
  }, SL);
  const pg = await ctx.newPage(); if (!ONLY) { fs.rmSync(OUT, { recursive: true, force: true }); } fs.mkdirSync(OUT, { recursive: true });
  const cdp = await ctx.newCDPSession(pg); await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: SL });
  await pg.goto('http://localhost:8766/scene.html'); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
  const fr = pg.frames().find(f => f.url().includes('8765')); await fr.waitForLoadState('load');
  await fr.evaluate(() => document.fonts.ready); await pg.waitForTimeout(1500);
  const S = 1.7333;
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => cl((t - a) / (b - a));
  const done = new Set(); const once = async (k, fn) => { if (!done.has(k)) { done.add(k); await fn(); } };
  const SEL = {
    cta: '.btn-amarillo[href="#bolsones"]',
    ver: '#bolson-completo-navidad .ver-todo',
    pedir: '#bolson-frutal-navideno .pedir-uno',
    nombre: '#p-nombre', dir: '#p-dir', pago: 'pago', enviar: '#panel-enviar',
  };
  async function rect(sel) {
    return await fr.evaluate(s => {
      let e = s === 'pago' ? [...document.querySelectorAll('#panel button')].find(x => /Transferencia/.test(x.innerText)) : document.querySelector(s);
      if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    }, sel);
  }
  const tapEl = async s => { const r = await rect(s); if (r) await fr.evaluate(({ x, y }) => { const el = document.elementFromPoint(x, y); el && el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window })); }, r); else console.log('no encontré', s); };
  const type = (sel, txt) => fr.evaluate(({ sel, txt }) => { const e = document.querySelector(sel); e.value = txt; e.dispatchEvent(new Event('input', { bubbles: true })); }, { sel, txt });
  const Y = {}; const FPS = 30, T = 26.5; let y = 0, sx = 0; const startReal = Date.now();
  const NOM = 'Laura', DIR = 'Av. San Martín 450, Centro';
  for (let i = 0; i < FPS * T; i++) {
    const t = i / FPS;
    const due = startReal + t / SL * 1000; const w = due - Date.now(); if (w > 0) await new Promise(r => setTimeout(r, w));
    if (!Y.ok) {
      Y.ok = 1; Y.bol = await fr.evaluate(() => document.querySelector('#bolsones').getBoundingClientRect().top + scrollY - 6);
      Y.cw = await fr.evaluate(() => { const c = document.querySelectorAll('#carrusel > *'); return c[1].offsetLeft - c[0].offsetLeft; });
      console.log(Y);
    }
    let cap = '', tap = null;
    if (t < 3.4) { cap = 'Entrá a<em>nuestra página.</em>'; y = 0 }
    else if (t < 7) {
      cap = 'Tocá<em>“Elegí tu bolsón”.</em>';
      if (t >= 3.9 && t < 4.7) tap = { sel: SEL.cta, a: seg(t, 3.9, 4.7) };
      if (t >= 4.4) await once('cta', () => tapEl(SEL.cta));
      y = ease(seg(t, 4.6, 6.0)) * Y.bol;
    }
    else if (t < 11.4) {
      cap = 'Mirá todo<em>lo que trae.</em>'; 
      if (t >= 7.4 && t < 8.2) tap = { sel: SEL.ver, a: seg(t, 7.4, 8.2) };
      if (t >= 7.9) await once('ver', () => tapEl(SEL.ver));
      y = Y.bol + ease(seg(t, 8.6, 10.6)) * 420;
    }
    else if (t < 16.6) {
      cap = 'Elegí el tuyo<em>entre 4 bolsones.</em>';
      if (t >= 11.4) await once('cerrar', () => fr.evaluate(s => { const v = document.querySelector(s); if (v && /menos|ocultar/i.test(v.innerText)) v.click(); }, SEL.ver));
      y = Y.bol + 420 - ease(seg(t, 11.4, 12.4)) * 420;
      sx = (ease(seg(t, 12.5, 13.4)) + ease(seg(t, 13.8, 14.7)) + ease(seg(t, 15.1, 16.0))) * Y.cw;
    }
    else if (t < 21.4) {
      cap = 'Pedí con<em>un toque.</em>'; y = Y.bol;
      if (t >= 16.9 && t < 17.7) tap = { sel: SEL.pedir, a: seg(t, 16.9, 17.7) };
      if (t >= 17.4) await once('pedir', () => tapEl(SEL.pedir));
      if (t >= 18.6) { const n = Math.round(seg(t, 18.6, 19.4) * NOM.length); await type(SEL.nombre, NOM.slice(0, n)); }
      if (t >= 19.6) { const n = Math.round(seg(t, 19.6, 21.2) * DIR.length); await type(SEL.dir, DIR.slice(0, n)); }
    }
    else {
      cap = 'Y llega directo<em>a WhatsApp.</em>'; y = Y.bol;
      if (t >= 21.6 && t < 22.4) tap = { sel: SEL.pago, a: seg(t, 21.6, 22.4) };
      if (t >= 22.1) await once('pago', () => tapEl(SEL.pago));
      if (t >= 22.6) await once('scrollp', () => {});
      const pk = ease(seg(t, 22.6, 23.4)); await fr.evaluate(k => { const p = document.querySelector('#panel'); const s = p.querySelector('.panel-cuerpo') || p; s.scrollTop = k * 400; p.scrollTop = k * 400; }, pk);
      if (t >= 24.0 && t < 24.9) tap = { sel: SEL.enviar, a: seg(t, 24.0, 24.9) };
    }
    const dest = await fr.evaluate(() => { const d = window.__destino; window.__destino = null; return d; });
    await fr.evaluate(({ y, sx }) => { scrollTo(0, y); const c = document.getElementById('carrusel'); if (c) c.scrollLeft = sx; }, { y, sx });
    let tp = null; if (tap) { const r = await rect(tap.sel); if (r) tp = { x: r.x * S, y: r.y * S, a: tap.a }; }
    await pg.evaluate(({ cap, tp, t }) => {
      const c = document.getElementById('cap'); if (c.dataset.v !== cap) { c.innerHTML = cap; c.dataset.v = cap; } c.style.opacity = cap ? 1 : 0;
      const k = document.getElementById('tap'); if (tp) { k.style.left = tp.x + 'px'; k.style.top = tp.y + 'px'; k.style.opacity = Math.sin(Math.PI * tp.a); k.style.transform = `scale(${0.7 + 0.5 * tp.a})`; } else k.style.opacity = 0;
      window.deco(t);
    }, { cap, tp, t });
    if (!ONLY || ONLY.some(s => Math.round(s * FPS) === i))
      await pg.screenshot({ path: path.join(OUT, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 90 });
  }
  console.log('real s', (Date.now() - startReal) / 1000);
  await b.close();
})();
