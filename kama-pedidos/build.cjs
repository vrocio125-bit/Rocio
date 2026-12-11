// KAMA · Plantilla base de web de pedidos por WhatsApp
// Uso: node build.cjs clientes/<carpeta>   → genera dist/<slug>/
const fs = require("fs"), path = require("path");
const dir = path.resolve(process.argv[2] || "clientes/ejemplo");
const cfg = JSON.parse(fs.readFileSync(path.join(dir, "config.json"), "utf8"));
const N = cfg.negocio, slug = cfg.slug || "web";
const out = path.join(__dirname, "dist", slug);

/* ---------- Textos (tú / vos), se pueden pisar con cfg.textos ---------- */
const BASE = {
  agregar: "Agregar", agotado: "Agotado", verCarta: "Ver la carta", escribenos: "Escríbenos", buscar: "Buscar productos",
  destacados: "Los más pedidos", sinResultados: "No encontramos productos con ese nombre.",
  tuPedido: "Tu pedido", vacio: "Tu pedido está vacío. Agrega productos de la carta.", verPedido: "Ver pedido",
  entrega: "¿Cómo lo quieres recibir?", retiro: "Retiro en el local", envio: "Envío a domicilio",
  zona: "Zona de envío", direccion: "Dirección de entrega", direccionPh: "Calle, número, piso",
  nombre: "Tu nombre", cuando: "¿Para cuándo?", yaMismo: "Lo antes posible", programar: "Elegir día y hora",
  pago: "¿Cómo vas a pagar?", notas: "Notas (opcional)", notasPh: "Ej: timbre 3B, sin azúcar, mensaje para la tarta",
  enviar: "Enviar pedido por WhatsApp", subtotal: "Subtotal", costoEnvio: "Envío", total: "Total", gratis: "Gratis",
  faltaGratis: "Te faltan {x} para el envío gratis", minimo: "El pedido mínimo para envío es {x}. Te faltan {y}.",
  abierto: "Abierto ahora · cierra a las {h}", cerrado: "Cerrado · abre {d} a las {h}", cerradoHoy: "Cerrado",
  fueraHorario: "Ahora estamos cerrados. Puedes dejar tu pedido y te lo confirmamos cuando abramos.",
  listo: "¡Listo! Se abrió WhatsApp con tu pedido. Solo tienes que tocar enviar.", noAbrio: "¿No se abrió?",
  elige: "Elige una opción", opcional: "Opcional, puedes elegir varias", cantidad: "Cantidad", nota: "Aclaración (opcional)",
  faltan: "Completa: {x}", horarios: "Horarios", donde: "Dónde estamos", envios: "Envíos", pagos: "Formas de pago",
  comoPedir: "Cómo pedir", paso1: "Elige tus productos", paso2: "Indica cómo lo quieres recibir", paso3: "Envía el pedido por WhatsApp y te lo confirmamos",
  verMapa: "Ver en el mapa", hechoPor: "Web hecha por KAMA", quitar: "Quitar", hoy: "hoy", manana: "mañana",
  envioDesde: "Envío desde {x}", gratisDesde: "Envío gratis desde {x}", minimoEnvio: "Pedido mínimo para envío: {x}", cerradoDia: "Cerrado",
  ejemplo: "Ejemplo de web de pedidos hecha por KAMA · Los datos son ficticios", ejemploCta: "Quiero una así",
  privNota: "Al enviar, tus datos van al WhatsApp de {n} solo para gestionar tu pedido.", privacidad: "Privacidad",
  avisoLegal: "Aviso legal", cookies: "Cookies"
};
const VOS = {
  vacio: "Tu pedido está vacío. Agregá productos de la carta.", entrega: "¿Cómo lo querés recibir?", escribenos: "Escribinos",
  fueraHorario: "Ahora estamos cerrados. Podés dejar tu pedido y te lo confirmamos cuando abramos.",
  listo: "¡Listo! Se abrió WhatsApp con tu pedido. Solo tenés que tocar enviar.",
  elige: "Elegí una opción", opcional: "Opcional, podés elegir varias", faltan: "Completá: {x}",
  paso1: "Elegí tus productos", paso2: "Indicá cómo lo querés recibir", paso3: "Enviá el pedido por WhatsApp y te lo confirmamos",
  notasPh: "Ej: timbre 3B, sin azúcar, mensaje para la torta"
};
const T = { ...BASE, ...(N.trato === "vos" ? VOS : {}), ...(cfg.textos || {}) };

/* ---------- Productos desde CSV (exportado de Google Sheets o Excel) ---------- */
function csv(text) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift().map(h => h.trim().toLowerCase());
  return rows.filter(r => r.some(x => x.trim())).map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
}
const num = s => { const n = parseFloat(String(s).replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3}\b)/g, "").replace(",", ".")); return isFinite(n) ? n : 0; };
const yes = s => /^(s[ií]|x|1|true|yes)$/i.test(String(s).trim());
const slugify = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// "Tamaño: Chica, Grande (+4); Extras (varios): Crema (+1.5), Nueces (+2)"
function opciones(s) {
  if (!s) return [];
  return s.split(";").map(g => g.trim()).filter(Boolean).map(g => {
    const i = g.indexOf(":"); let name = (i > -1 ? g.slice(0, i) : "Opción").trim();
    const multi = /\(varios\)/i.test(name); name = name.replace(/\(varios\)/i, "").trim();
    const ops = (i > -1 ? g.slice(i + 1) : g).split(",").map(o => o.trim()).filter(Boolean).map(o => {
      const m = o.match(/\(\s*\+\s*([\d.,]+)\s*\)/); return { n: o.replace(/\(\s*\+.*?\)/, "").trim(), p: m ? num(m[1]) : 0 };
    });
    return { n: name, multi, o: ops };
  });
}
const raw = csv(fs.readFileSync(path.join(dir, "productos.csv"), "utf8"));
const seen = {};
const P = raw.filter(r => r.nombre).map(r => {
  let id = slugify(r.nombre) || "p"; seen[id] = (seen[id] || 0) + 1; if (seen[id] > 1) id += "-" + seen[id];
  return { id, cat: r.categoria || "Productos", n: r.nombre, d: r.descripcion || "", p: num(r.precio), f: r.foto || "",
    op: opciones(r.opciones), tag: r.etiqueta || "", top: yes(r.destacado), off: /^no$/i.test(r.disponible || "") };
});
const CATS = [...new Set(P.map(p => p.cat))];

/* ---------- Utilidades ---------- */
const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const DEC = { CLP: 0, COP: 0, ARS: 0, UYU: 0, PYG: 0 };
const money = v => new Intl.NumberFormat(N.idioma || "es", { style: "currency", currency: N.moneda || "USD",
  minimumFractionDigits: DEC[N.moneda] ?? 2, maximumFractionDigits: DEC[N.moneda] ?? 2 }).format(v);
const fill = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => o[k] ?? m);
const DIAS = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"], DIAS_L = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const H = cfg.horarios || {};
const rangos = s => !s || /cerrado/i.test(s) ? [] : s.split(",").map(r => r.trim().split("-").map(t => t.trim())).filter(r => r.length === 2);
const HOR = Object.fromEntries(DIAS.map(d => [d, rangos(H[d])]));
const E = cfg.entrega || {};
const zonas = (E.envio && E.zonas) || [];
const color = N.color || "#7A3E2B";
const lum = (() => { const h = color.replace("#", ""); const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; })();
const ini = N.nombre.split(/\s+/).filter(w => !/^(la|el|los|las|de|del|y)$/i.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const img = (f, alt, cls, w, h, lazy = true) => f ? `<img src="fotos/${e(f)}" alt="${e(alt)}" width="${w}" height="${h}"${lazy ? ' loading="lazy" decoding="async"' : ""}${cls ? ` class="${cls}"` : ""}>` : `<div class="noimg${cls ? " " + cls : ""}" aria-hidden="true">${e(ini)}</div>`;

/* ---------- HTML pre-renderizado (bueno para Google) ---------- */
function card(p) {
  const desde = p.op.some(g => !g.multi && g.o.some(o => o.p > 0));
  return `<article class="card${p.off ? " off" : ""}" data-id="${p.id}">
  <div class="ph">${img(p.f, p.n, "", 720, 540)}${p.tag ? `<span class="tag">${e(p.tag)}</span>` : ""}</div>
  <div class="cb"><h3>${e(p.n)}</h3>${p.d ? `<p>${e(p.d)}</p>` : ""}
  <div class="cf"><span class="pr">${desde ? "<small>desde</small> " : ""}${money(p.p)}</span>${p.off ? `<span class="soldout">${e(T.agotado)}</span>` : `<span class="ctl" data-ctl="${p.id}"><button type="button" class="add" data-add="${p.id}" aria-label="${e(T.agregar + " " + p.n)}">${e(T.agregar)}</button></span>`}</div></div></article>`;
}
const navHTML = CATS.map(c => `<a href="#c-${slugify(c)}">${e(c)}</a>`).join("");
const tops = P.filter(p => p.top && !p.off);
const catalogHTML = (tops.length ? `<section class="cat tops" aria-labelledby="h-top"><h2 id="h-top">${e(T.destacados)}</h2><div class="row">${tops.map(p => `<button type="button" class="mini" data-open="${p.id}">${img(p.f, "", "", 360, 270)}<b>${e(p.n)}</b><span>${money(p.p)}</span></button>`).join("")}</div></section>` : "")
  + CATS.map(c => `<section class="cat" id="c-${slugify(c)}" aria-labelledby="h-${slugify(c)}"><h2 id="h-${slugify(c)}">${e(c)}</h2><div class="grid">${P.filter(p => p.cat === c).map(card).join("")}</div></section>`).join("");
const horTabla = [1, 2, 3, 4, 5, 6, 0].map(i => `<tr><th>${DIAS_L[i]}</th><td>${HOR[DIAS[i]].length ? HOR[DIAS[i]].map(r => r.join(" a ")).join(" · ") : e(T.cerradoDia)}</td></tr>`).join("");
const infoHTML = `<div class="info-grid">
 <div class="box"><h3>${e(T.horarios)}</h3><table>${horTabla}</table></div>
 ${N.direccion ? `<div class="box"><h3>${e(T.donde)}</h3><p>${e(N.direccion)}</p>${N.mapa ? `<p><a href="${e(N.mapa)}" target="_blank" rel="noopener">${e(T.verMapa)} →</a></p>` : ""}</div>` : ""}
 ${E.envio && zonas.length ? `<div class="box"><h3>${e(T.envios)}</h3><ul>${zonas.map(z => `<li><span>${e(z.nombre)}</span><b>${money(z.costo)}</b></li>`).join("")}</ul>${E.gratisDesde ? `<p>${e(fill(T.gratisDesde, { x: money(E.gratisDesde) }))}</p>` : ""}${E.minimoEnvio ? `<p>${e(fill(T.minimoEnvio, { x: money(E.minimoEnvio) }))}</p>` : ""}</div>` : ""}
 ${(cfg.pagos || []).length ? `<div class="box"><h3>${e(T.pagos)}</h3><ul class="plain">${cfg.pagos.map(p => `<li>${e(p)}</li>`).join("")}</ul></div>` : ""}
</div>`;
const facts = [E.retiro ? T.retiro : "", E.envio && zonas.length ? fill(T.envioDesde, { x: money(Math.min(...zonas.map(z => z.costo))) }) : "", E.gratisDesde ? fill(T.gratisDesde, { x: money(E.gratisDesde) }) : ""].filter(Boolean);

/* ---------- SEO ---------- */
const TIPO_LD = { panaderia: "Bakery", pasteleria: "Bakery", cafeteria: "CafeOrCoffeeShop", heladeria: "IceCreamShop", hamburgueseria: "FastFoodRestaurant", pizzeria: "Restaurant" };
const DAY_LD = { lun: "Monday", mar: "Tuesday", mie: "Wednesday", jue: "Thursday", vie: "Friday", sab: "Saturday", dom: "Sunday" };
const pad = t => t.split(":").map((x, i) => i ? x.padEnd(2, "0") : x.padStart(2, "0")).join(":");
const ld = { "@context": "https://schema.org", "@type": TIPO_LD[N.tipo] || "Restaurant", name: N.nombre, description: N.eslogan || N.descripcion,
  url: N.url || undefined, image: N.url && N.portada ? N.url + N.portada : undefined, telephone: "+" + String(N.whatsapp).replace(/\D/g, ""),
  address: N.direccion ? { "@type": "PostalAddress", streetAddress: N.direccion, addressLocality: N.ciudad, addressCountry: N.pais } : undefined,
  currenciesAccepted: N.moneda, paymentAccepted: (cfg.pagos || []).join(", ") || undefined,
  openingHoursSpecification: Object.entries(HOR).flatMap(([d, rs]) => rs.map(([a, b]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: DAY_LD[d], opens: pad(a), closes: pad(b) }))) };
const title = `${N.nombre} · ${N.eslogan ? N.eslogan.replace(/\.$/, "") : "Pedidos por WhatsApp"}`;
const desc = (N.descripcion || N.eslogan || "").slice(0, 160);

/* ---------- Datos para el navegador ---------- */
const DATA = { n: N.nombre, wa: String(N.whatsapp).replace(/\D/g, ""), cur: N.moneda, loc: N.idioma || "es", dec: DEC[N.moneda] ?? 2, slug,
  P: P.map(({ id, n, p, op, off, f, d }) => ({ id, n, p, op, off, f, d })), T, HOR, tz: H.zona || "", fuera: H.pedidosFueraDeHorario !== false,
  E: { retiro: !!E.retiro, envio: !!(E.envio && zonas.length), zonas, gratis: E.gratisDesde || 0, minimo: E.minimoEnvio || 0, programar: E.programar !== false },
  pagos: cfg.pagos || [], legal: !!cfg.legal };

/* ---------- Armar ---------- */
const V = {
  LANG: (N.idioma || "es").split("-")[0], TITLE: e(title), DESC: e(desc), URL: e(N.url || ""), OGIMG: e(N.url && N.portada ? N.url + N.portada : ""),
  COLOR: color, ONCOLOR: lum > 0.6 ? "#16110D" : "#FFFFFF", NAME: e(N.nombre), SLOGAN: e(N.eslogan || ""), ABOUT: e(N.descripcion || ""),
  LOGO: N.logo ? `<img class="logo" src="${e(N.logo)}" alt="${e(N.nombre)}" width="72" height="72">` : `<span class="logo mono" aria-hidden="true">${e(ini)}</span>`,
  HERO: N.portada ? `<img class="hero-img" src="${e(N.portada)}" alt="" width="1600" height="1200" fetchpriority="high">` : "",
  FACTS: facts.map(f => `<span>${e(f)}</span>`).join(""), AVISO: cfg.aviso ? `<p class="aviso">${e(cfg.aviso)}</p>` : "",
  EJEMPLO: cfg.ejemplo ? `<div class="kama-rib"><span>${e(T.ejemplo)}</span><a href="https://kama-web.netlify.app/comida">${e(T.ejemploCta)} →</a></div>` : "",
  ROBOTS: cfg.ejemplo ? '\n<meta name="robots" content="noindex">' : "",
  FONTS: fs.readFileSync(path.join(__dirname, "fuentes", "fuentes.css"), "utf8").replace(/\s+/g, " "),
  LEGALLINKS: cfg.legal ? `<span class="legal"><a href="legal.html#aviso">${e(T.avisoLegal)}</a><a href="legal.html#privacidad">${e(T.privacidad)}</a><a href="legal.html#cookies">${e(T.cookies)}</a></span>` : "",
  NAV: navHTML, CATALOG: catalogHTML, INFO: infoHTML, IG: N.instagram ? `<a href="https://instagram.com/${e(N.instagram.replace(/^@/, ""))}" target="_blank" rel="noopener">Instagram</a>` : "",
  WA: e(DATA.wa), T_VERCARTA: e(T.verCarta), T_ESCRIBENOS: e(T.escribenos), T_BUSCAR: e(T.buscar), T_SINRES: e(T.sinResultados),
  T_COMO: e(T.comoPedir), T_P1: e(T.paso1), T_P2: e(T.paso2), T_P3: e(T.paso3), T_HECHO: e(T.hechoPor), T_TUPEDIDO: e(T.tuPedido), T_VERPEDIDO: e(T.verPedido),
  YEAR: String(new Date().getFullYear()), LD: JSON.stringify(ld).replace(/</g, "\\u003c"), DATA: JSON.stringify(DATA).replace(/</g, "\\u003c")
};
let html = fs.readFileSync(path.join(__dirname, "plantilla.html"), "utf8").replace(/\{\{([A-Z0-9_]+)\}\}/g, (m, k) => (k in V ? V[k] : m));
const left = html.match(/\{\{[A-Z0-9_]+\}\}/g); if (left) throw new Error("Sin reemplazar: " + left.join(", "));
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, "fotos"), { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), html);
const fdir = path.join(dir, "fotos");
if (fs.existsSync(fdir)) for (const f of fs.readdirSync(fdir)) fs.copyFileSync(path.join(fdir, f), path.join(out, "fotos", f));
if (N.logo && fs.existsSync(path.join(dir, N.logo))) fs.copyFileSync(path.join(dir, N.logo), path.join(out, N.logo));
for (const f of fs.readdirSync(path.join(__dirname, "fuentes"))) if (f.endsWith(".woff2")) { fs.mkdirSync(path.join(out, "fuentes"), { recursive: true }); fs.copyFileSync(path.join(__dirname, "fuentes", f), path.join(out, "fuentes", f)); }
if (cfg.legal) fs.writeFileSync(path.join(out, "legal.html"), require("./legal.cjs")({ cfg, N, e, wa: DATA.wa, color, on: V.ONCOLOR, fonts: V.FONTS }));
else if (N.pais === "ES") console.warn("Ojo: negocio en España sin datos legales (cfg.legal). La web necesita aviso legal y privacidad.");
const faltan = P.filter(p => p.f && !fs.existsSync(path.join(fdir, p.f))).map(p => p.f);
console.log(`ok · ${N.nombre} · ${P.length} productos en ${CATS.length} categorías → dist/${slug}/`);
if (faltan.length) console.warn("Ojo, faltan fotos:", faltan.join(", "));
