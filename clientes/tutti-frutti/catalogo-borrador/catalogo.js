/* ============================================================
   TUTTI FRUTTI · Catálogo con precios, bolsones y pedido por WhatsApp
   Hecho por KAMA. Se suma a la página sin tocar el resto.

   ►► PARA CAMBIAR PRECIOS: editá solo BOLSONES y PRODUCTOS (más abajo).
   ============================================================ */
(function () {
  'use strict';

  var CONFIG = {
    whatsapp: '5493518197542',
    // Opciones rápidas de cantidad
    cantKg: [0.5, 1, 2, 3],
    cantUnidad: [1, 2, 3, 6],
    // Precio del ½ kg = mitad del kilo + este recargo.
    // Si con el recargo el ½ kg cuesta lo mismo que el kilo, no se ofrece ½ kg.
    recargoMedioKilo: 1000,
    pagos: ['Efectivo', 'Transferencia', 'Mercado Pago o tarjeta'],
    textoEnvio: 'El envío tiene un costo que te confirmamos por WhatsApp.',
    direccionLocal: 'Saúl Moyano 133, B° Centro.'
  };

  /* ---------- BOLSONES ----------
     precio: sin precio → muestra "Consultar por WhatsApp".
     cinta: texto de la cinta en la esquina.
     porSeparado: lo que sale comprar lo mismo suelto (con los precios del catálogo).
                  Si es mayor que el precio, muestra el tachado y el % de ahorro.
     destacado: true → borde naranja.                              */
  var BOLSONES = [
    { id: 'express', nombre: 'Bolsón Express', etiqueta: 'Rápido y práctico', foto: 'images/bolson-express.webp', precio: 10900, porSeparado: 14300, cinta: 'Ahorrás 24%',
      contenido: ['1 kg de papa', '1 kg de cebolla', '1 kg de tomate', '1 kg de zanahoria', '1 lechuguín', '½ docena de huevos'] },
    { id: 'frutas-1', nombre: 'Bolsón Frutas N° 1', etiqueta: 'De temporada', foto: 'images/bolson-frutas.webp', precio: 11900, porSeparado: 14300, cinta: 'Ahorrás 17%',
      contenido: ['1 kg de banana', '1 kg de naranja', '1 kg de manzana', '1 kg de pera'] },
    { id: 'frutas-2', nombre: 'Bolsón Frutas N° 2', etiqueta: 'De temporada', foto: 'images/bolson-frutas.webp', precio: 17900, cinta: 'Con frutillas',
      contenido: ['1 kg de naranja', '1 kg de banana', '1 kg de manzana', '½ kg de frutilla'] },
    { id: 'frutas-3', nombre: 'Bolsón Frutas N° 3', etiqueta: 'El más frutal', foto: 'images/bolson-frutas.webp', precio: 23900, cinta: 'Más variedad',
      contenido: ['1 kg de banana', '1 kg de manzana', '1 kg de naranja', '1 kg de pera', '3 kiwis', '¼ kg de frutilla', '1 mango'] },
    { id: 'completo', nombre: 'Bolsón Completo', etiqueta: 'El más completo', foto: 'images/bolson-completo.webp', precio: 41900, porSeparado: 47700, cinta: 'Ahorrás 12%', destacado: true,
      contenido: ['1 kg de remolacha', '1 kg de zapallito', '1 kg de tomate', '2 kg de papa', '1 kg de cebolla', '1 kg de limón', '1 kg de zanahoria',
        '1 pimiento rojo', '1 pimiento verde', '1 ajo XXL', 'Perejil', '1 kg de naranja', '1 kg de banana', '1 kg de manzana', '1 melón'] }
  ];

  var CATEGORIAS = [
    { id: 'frutas',   nombre: 'Frutas',                 emoji: '🍎', foto: 'images/fruta-estacion.webp' },
    { id: 'verduras', nombre: 'Verduras',               emoji: '🥕', foto: 'images/verdura-estacion.webp' },
    { id: 'hojas',    nombre: 'Hojas y aromáticas',     emoji: '🥬', foto: 'images/verdura-lechugas.webp' },
    { id: 'almacen',  nombre: 'Huevos, miel y jugos',   emoji: '🥚' }
  ];

  /* ---------- PRODUCTOS ----------
     kg: 2900          → precio por kilo
     unidad: 800       → precio por unidad (o por atado, paquete, bandeja…)
     como: ['atado', 'atados']  → cómo se llama la unidad (si no, "unidad")
     peso: 200         → (productos por kilo) gramos promedio de 1 unidad:
                         permite pedir por unidad a precio aproximado
     promoKg: { 2: 3000 }      → precio especial por 2 kg
     promoUnidad: { 2: 2500 }  → precio especial por 2 unidades
     oferta: true      → etiqueta OFERTA
     detalle: 'seleccionada'   → texto chico debajo del nombre
     Sin precio → "Precio a consultar" y se puede pedir igual.           */
  var ATADO = ['atado', 'atados'], PAQ = ['paquete', 'paquetes'], BANDEJA = ['bandeja', 'bandejas'];
  var PRODUCTOS = [
    // 🍎 Frutas
    { nombre: 'banana ecuador', emoji: '🍌', cat: 'frutas', kg: 4500, peso: 180 },
    { nombre: 'banana boliviana', emoji: '🍌', cat: 'frutas', kg: 3500, peso: 150 },
    { nombre: 'manzana roja moño azul', emoji: '🍎', cat: 'frutas', kg: 6900, peso: 200 },
    { nombre: 'manzana roja deliciosa', emoji: '🍎', cat: 'frutas', kg: 4900, peso: 180 },
    { nombre: 'manzana verde', emoji: '🍏', cat: 'frutas', kg: 4900, peso: 180, detalle: 'moño azul' },
    { nombre: 'naranja de jugo', emoji: '🍊', cat: 'frutas', kg: 2000, peso: 200, detalle: 'de primera' },
    { nombre: 'naranja de ombligo', emoji: '🍊', cat: 'frutas', kg: 3500, peso: 250 },
    { nombre: 'mandarina afourer', emoji: '🍊', cat: 'frutas', kg: 3900, peso: 120 },
    { nombre: 'pomelo rosado', emoji: '🍊', cat: 'frutas', kg: 3900, peso: 350 },
    { nombre: 'pera', emoji: '🍐', cat: 'frutas', kg: 3900, peso: 180, detalle: 'packham' },
    { nombre: 'frutilla', emoji: '🍓', cat: 'frutas', unidad: 7000, como: ['bandeja de ½ kg', 'bandejas de ½ kg'] },
    { nombre: 'arándano', emoji: '🫐', cat: 'frutas', unidad: 3500, promoUnidad: { 2: 5900 }, oferta: true },
    { nombre: 'kiwi', emoji: '🥝', cat: 'frutas', kg: 12000, peso: 100, detalle: 'moño azul' },
    { nombre: 'mango', emoji: '🥭', cat: 'frutas', unidad: 3000, detalle: 'brasilero' },
    { nombre: 'palta', emoji: '🥑', cat: 'frutas', unidad: 1900, detalle: 'Hass chilena' },
    { nombre: 'ananá', emoji: '🍍', cat: 'frutas', unidad: 5900 },
    { nombre: 'piña', emoji: '🍍', cat: 'frutas', unidad: 7900 },
    { nombre: 'durazno pelón', emoji: '🍑', cat: 'frutas', kg: 13000, peso: 150 },
    { nombre: 'ciruela', emoji: '🍑', cat: 'frutas', kg: 13000 },
    { nombre: 'cereza', emoji: '🍒', cat: 'frutas', kg: 13000, detalle: 'moño azul' },
    { nombre: 'uva blanca', emoji: '🍇', cat: 'frutas', kg: 13000, detalle: 'de Brasil' },
    { nombre: 'uva red globe', emoji: '🍇', cat: 'frutas', kg: 13000, detalle: 'de Brasil' },
    { nombre: 'uva negra', emoji: '🍇', cat: 'frutas', kg: 13000, detalle: 'de Brasil' },
    { nombre: 'melón', emoji: '🍈', cat: 'frutas', unidad: 7900, detalle: 'rocío de miel' },
    { nombre: 'sandía', emoji: '🍉', cat: 'frutas', kg: 1500, detalle: 'brasilera' },
    { nombre: 'lima', emoji: '🍋', cat: 'frutas', kg: 10000, peso: 80 },

    // 🥕 Verduras
    { nombre: 'papa', emoji: '🥔', cat: 'verduras', kg: 2000, peso: 200, promoKg: { 2: 3000 }, oferta: true, detalle: 'seleccionada' },
    { nombre: 'cebolla', emoji: '🧅', cat: 'verduras', kg: 2000, peso: 150, promoKg: { 2: 3000 }, oferta: true },
    { nombre: 'cebolla morada', emoji: '🧅', cat: 'verduras', kg: 3900, peso: 150 },
    { nombre: 'zanahoria', emoji: '🥕', cat: 'verduras', kg: 2500, peso: 100, detalle: 'seleccionada' },
    { nombre: 'tomate perita', emoji: '🍅', cat: 'verduras', kg: 4900, peso: 100, detalle: 'de invernadero' },
    { nombre: 'tomate redondo', emoji: '🍅', cat: 'verduras', kg: 4900, peso: 180, detalle: 'de invernadero' },
    { nombre: 'tomate cherry', emoji: '🍅', cat: 'verduras', kg: 10000 },
    { nombre: 'limón', emoji: '🍋', cat: 'verduras', kg: 3000, peso: 120, detalle: 'seleccionado' },
    { nombre: 'batata', emoji: '🍠', cat: 'verduras', kg: 3900, peso: 300, detalle: 'brasilera' },
    { nombre: 'boñato', emoji: '🍠', cat: 'verduras', kg: 6500, peso: 300, detalle: 'brasilero' },
    { nombre: 'zapallo negro', emoji: '🎃', cat: 'verduras', kg: 2500, peso: 1200 },
    { nombre: 'zapallo criollo', emoji: '🎃', cat: 'verduras', kg: 2500, peso: 2000 },
    { nombre: 'calabacín Coquena', emoji: '🎃', cat: 'verduras', kg: 2500, peso: 1000 },
    { nombre: 'zapallito verde', emoji: '🥒', cat: 'verduras', kg: 2000, peso: 250, promoKg: { 2: 3000 }, oferta: true },
    { nombre: 'cuzza', emoji: '🥒', cat: 'verduras', kg: 2000, peso: 250, promoKg: { 2: 3000 }, oferta: true },
    { nombre: 'berenjena', emoji: '🍆', cat: 'verduras', kg: 4500, peso: 300 },
    { nombre: 'pimiento rojo', emoji: '🫑', cat: 'verduras', kg: 8900, peso: 200 },
    { nombre: 'pimiento verde', emoji: '🫑', cat: 'verduras', kg: 8900, peso: 180 },
    { nombre: 'pimiento amarillo', emoji: '🫑', cat: 'verduras', kg: 8900, peso: 200 },
    { nombre: 'pepino', emoji: '🥒', cat: 'verduras', kg: 3900, peso: 250 },
    { nombre: 'chaucha rolliza', emoji: '🫛', cat: 'verduras', kg: 10000 },
    { nombre: 'choclo', emoji: '🌽', cat: 'verduras', unidad: 1500, promoUnidad: { 2: 2500 }, oferta: true },
    { nombre: 'ajo XXL', emoji: '🧄', cat: 'verduras', unidad: 2000 },
    { nombre: 'ajo chico', emoji: '🧄', cat: 'verduras', unidad: 800 },
    { nombre: 'champiñones', emoji: '🍄', cat: 'verduras', unidad: 7900, como: ['bandeja de 250 g', 'bandejas de 250 g'] },

    // 🥬 Hojas y aromáticas
    { nombre: 'lechuga criolla', emoji: '🥬', cat: 'hojas', kg: 3900, peso: 300 },
    { nombre: 'lechuga manteca', emoji: '🥬', cat: 'hojas', kg: 4900, peso: 250 },
    { nombre: 'lechuga arrepollada', emoji: '🥬', cat: 'hojas', kg: 4900, peso: 400 },
    { nombre: 'lechuguín', emoji: '🥬', cat: 'hojas', unidad: 1800 },
    { nombre: 'lechuguín morado', emoji: '🥬', cat: 'hojas', unidad: 1800 },
    { nombre: 'acelga', emoji: '🥬', cat: 'hojas', unidad: 2500, como: ATADO },
    { nombre: 'espinaca', emoji: '🍃', cat: 'hojas', unidad: 3000, como: ATADO },
    { nombre: 'rúcula', emoji: '🌿', cat: 'hojas', unidad: 1500, como: PAQ },
    { nombre: 'achicoria', emoji: '🌿', cat: 'hojas', unidad: 1500, como: ATADO },
    { nombre: 'kale', emoji: '🥬', cat: 'hojas', unidad: 3900 },
    { nombre: 'repollo blanco', emoji: '🥬', cat: 'hojas', kg: 2500, peso: 1500 },
    { nombre: 'repollo morado', emoji: '🥬', cat: 'hojas', kg: 2500, peso: 1500 },
    { nombre: 'brócoli', emoji: '🥦', cat: 'hojas', unidad: 3900 },
    { nombre: 'coliflor', emoji: '🥦', cat: 'hojas', unidad: 3900 },
    { nombre: 'remolacha', emoji: '🟣', cat: 'hojas', unidad: 3500 },
    { nombre: 'apio', emoji: '🥬', cat: 'hojas', kg: 7900 },
    { nombre: 'verdeo', emoji: '🌱', cat: 'hojas', kg: 7900 },
    { nombre: 'puerro', emoji: '🌱', cat: 'hojas', kg: 7900 },
    { nombre: 'perejil', emoji: '🌿', cat: 'hojas', unidad: 3000, como: PAQ },
    { nombre: 'albahaca', emoji: '🌿', cat: 'hojas', unidad: 3500 },
    { nombre: 'menta', emoji: '🌿', cat: 'hojas', unidad: 3900, como: PAQ },
    { nombre: 'ciboulette', emoji: '🌿', cat: 'hojas', unidad: 3900 },
    { nombre: 'cilantro', emoji: '🌿', cat: 'hojas', unidad: 2000, como: ['paquete de 100 g', 'paquetes de 100 g'] },

    // 🥚 Huevos, miel y jugos
    { nombre: 'huevos', emoji: '🥚', cat: 'almacen', unidad: 5500, como: ['maple de 30', 'maples de 30'], detalle: 'medianos' },
    { nombre: 'miel', emoji: '🍯', cat: 'almacen', unidad: 4900, como: ['frasco de 500 g', 'frascos de 500 g'] },
    { nombre: 'jugo de arándano con chía', emoji: '🧃', cat: 'almacen', unidad: 4900 }
  ];

  /* ============================================================
     De acá para abajo no hace falta tocar nada.
     ============================================================ */
  var KEY = 'tutti-frutti-pedido-v2';
  var UNO = ['unidad', 'unidades'];

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function clave(p) { return p.cat + '|' + p.nombre; }
  function waLink(t) { return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(t); }
  function porKey(k) { return PRODUCTOS.filter(function (p) { return clave(p) === k; })[0]; }
  function bolPorId(id) { return BOLSONES.filter(function (b) { return b.id === id; })[0]; }

  var ICO = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    abajo: '<path d="m6 9 6 6 6-6"/>',
    lupa: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    menos: '<path d="M5 12h14"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    cesta: '<path d="m15 11-1 9M19 11l-4-7M2 11h20M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4M4.5 15.5h15M5 11l4-7M9 11l1 9"/>',
    tacho: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    wa: '<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>'
  };
  function ico(n, c) { return '<svg class="tfc-ico ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICO[n] + '</svg>'; }

  /* ---------- Estado ---------- */
  var pedido = { items: {}, bolsones: {}, entrega: '', direccion: '', nombre: '', pago: '', nota: '' };
  try { var g = JSON.parse(localStorage.getItem(KEY) || 'null'); if (g && g.items) pedido = Object.assign(pedido, g); } catch (e) { /* sin memoria */ }
  Object.keys(pedido.items).forEach(function (k) { if (!porKey(k)) delete pedido.items[k]; });
  Object.keys(pedido.bolsones).forEach(function (id) { var b = bolPorId(id); if (!b || !b.precio || !(pedido.bolsones[id] > 0)) delete pedido.bolsones[id]; });
  if (CONFIG.pagos.indexOf(pedido.pago) < 0) pedido.pago = '';
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(pedido)); } catch (e) { /* nada */ } }

  /* ---------- Precios ---------- */
  function unidades(p) {
    var u = [];
    if (p.kg) u.push('kg');
    if (p.unidad || (p.kg && p.peso)) u.push('unidad');
    return u.length ? u : ['kg', 'unidad'];
  }
  function nombresUnidad(p) { return p.como || UNO; }
  function hayMedioKilo(p) { return !p.kg || Math.round(p.kg / 2) + CONFIG.recargoMedioKilo < p.kg; }
  function opcionesKg(p) { return CONFIG.cantKg.filter(function (n) { return n !== 0.5 || hayMedioKilo(p); }); }
  function precioUnidadAprox(p) { return Math.ceil(p.kg * p.peso / 1000 / 100) * 100; }
  function conPromos(n, base, promos) {
    if (!promos) return n * base;
    var t = 0, r = n;
    Object.keys(promos).map(Number).sort(function (a, b) { return b - a; }).forEach(function (k) {
      if (r >= k) { var q = Math.floor(r / k); t += q * promos[k]; r -= q * k; }
    });
    return t + r * base;
  }
  function precioItem(p) {
    var c = pedido.items[clave(p)];
    if (!c || c.otra !== undefined) return null;
    if (c.u === 'kg' && p.kg) {
      if (c.n === 0.5) return Math.round(p.kg / 2) + CONFIG.recargoMedioKilo;
      return conPromos(c.n, p.kg, p.promoKg);
    }
    if (c.u === 'unidad' && p.unidad) return conPromos(c.n, p.unidad, p.promoUnidad);
    if (c.u === 'unidad' && p.kg && p.peso) return c.n * precioUnidadAprox(p);
    return null;
  }
  function esAprox(p) { var c = pedido.items[clave(p)]; return !!(c && c.otra === undefined && c.u === 'unidad' && !p.unidad && p.kg && p.peso); }
  function textoCant(p, c) {
    if (!c) return '';
    if (c.otra !== undefined) return String(c.otra).trim() || 'cantidad a definir';
    if (c.u === 'kg') return c.n === 0.5 ? '½ kg' : c.n + ' kg';
    var nu = nombresUnidad(p);
    return c.n + ' ' + (c.n === 1 ? nu[0] : nu[1]);
  }
  function textoBoton(u, n) { return u === 'kg' ? (n === 0.5 ? '½ kg' : n + ' kg') : String(n); }
  function corto(p) {
    if (!p.como) return 'c/u';
    var n = p.como[0];
    return n.indexOf(' ') > 0 ? 'la ' + n.split(' ')[0] : 'el ' + n;
  }
  function promoTxt(p) {
    var t = [];
    Object.keys(p.promoKg || {}).forEach(function (n) { t.push(n + ' kg ' + plata(p.promoKg[n])); });
    Object.keys(p.promoUnidad || {}).forEach(function (n) { t.push(n + ' x ' + plata(p.promoUnidad[n])); });
    return t.join(' · ');
  }
  function elegidos() { return PRODUCTOS.filter(function (p) { return pedido.items[clave(p)]; }); }
  function bolsonesElegidos() { return BOLSONES.filter(function (b) { return pedido.bolsones[b.id] > 0; }); }
  function cantidadTotal() { return elegidos().length + bolsonesElegidos().reduce(function (t, b) { return t + pedido.bolsones[b.id]; }, 0); }
  function total() {
    return elegidos().reduce(function (t, p) { return t + (precioItem(p) || 0); }, 0) +
      bolsonesElegidos().reduce(function (t, b) { return t + b.precio * pedido.bolsones[b.id]; }, 0);
  }
  function sinPrecio() { return elegidos().filter(function (p) { return precioItem(p) === null; }).length; }
  function hayAprox() { return elegidos().some(esAprox); }

  /* ---------- Catálogo ---------- */
  function precioHTML(p) {
    var partes = [];
    if (p.kg) partes.push('<b>' + plata(p.kg) + ' <span>/kg</span></b>');
    if (p.unidad) partes.push('<b>' + plata(p.unidad) + ' <span>' + esc(corto(p)) + '</span></b>');
    if (!partes.length) return '<span class="tfc-consultar">Precio a consultar</span>';
    var pr = promoTxt(p);
    return partes.join('') + (pr ? '<small class="tfc-promo">' + esc(pr) + '</small>' : '');
  }
  function detalleTxt(p) {
    var d = [];
    if (p.detalle) d.push(p.detalle);
    if (p.como && p.unidad) d.push(p.como[0]);
    return d.join(' · ');
  }
  function prodHTML(p) {
    var det = detalleTxt(p);
    return '<li class="tfc-prod" data-key="' + esc(clave(p)) + '" data-busca="' + esc(norm(p.nombre + ' ' + (p.detalle || '') + ' ' + p.cat)) + '">' +
      '<button type="button" class="tfc-prod-btn" aria-expanded="false">' +
        '<span class="tfc-prod-nom"><span class="tfc-prod-n">' + esc(cap(p.nombre)) + '</span>' +
          (p.oferta ? '<span class="tfc-tag">Oferta</span>' : '') +
          (det ? '<small class="tfc-det">' + esc(det) + '</small>' : '') +
          '<small class="tfc-resumen"></small></span>' +
        '<span class="tfc-prod-der">' + precioHTML(p) + '</span>' +
        '<span class="tfc-mas" aria-hidden="true">' + ico('check') + '</span>' +
      '</button>' +
      '<div class="tfc-cant" hidden></div>' +
    '</li>';
  }
  function cantHTML(p) {
    var c = pedido.items[clave(p)];
    var us = unidades(p);
    var nu = nombresUnidad(p);
    var h = '';
    if (us.length > 1) {
      h += '<div class="tfc-unid" role="group" aria-label="Unidad">' + us.map(function (u) {
        return '<button type="button" class="tfc-unid-btn" data-u="' + u + '" aria-pressed="' + (c.u === u && c.otra === undefined) + '">' + (u === 'kg' ? 'Kilos' : cap(nu[1])) + '</button>';
      }).join('') + '</div>';
    }
    var ops = c.u === 'kg' ? opcionesKg(p) : CONFIG.cantUnidad;
    h += '<div class="tfc-opts" role="group" aria-label="Cantidad">' + ops.map(function (n) {
      return '<button type="button" class="tfc-opt" data-n="' + n + '" aria-pressed="' + (c.otra === undefined && c.n === n) + '">' + textoBoton(c.u, n) + '</button>';
    }).join('') + '<button type="button" class="tfc-opt" data-n="otra" aria-pressed="' + (c.otra !== undefined) + '">Otra</button></div>';
    h += '<input class="tfc-otra" type="text" maxlength="60" placeholder="Escribí la cantidad: 1½ kg, 8 unidades…"' +
      (c.otra !== undefined ? ' value="' + esc(c.otra) + '"' : ' hidden') + ' aria-label="Cantidad de ' + esc(p.nombre) + '">';
    var pr = precioItem(p);
    var sub = c.otra !== undefined ? (String(c.otra).trim() || 'Escribí la cantidad') :
      esc(textoCant(p, c)) + (pr !== null ? ' · <b>' + plata(pr) + '</b>' + (esAprox(p) ? ' <span class="tfc-aprox">aprox.</span>' : '') : ' · precio a consultar');
    h += '<div class="tfc-pie"><p class="tfc-sub">' + sub + '</p>' +
      '<button type="button" class="tfc-quitar">' + ico('tacho') + 'Quitar</button></div>';
    if (esAprox(p)) h += '<p class="tfc-nota-aprox">Precio aproximado: se cobra por peso.</p>';
    return h;
  }
  function seccionHTML() {
    var cats = CATEGORIAS.map(function (c) {
      var ps = PRODUCTOS.filter(function (p) { return p.cat === c.id; });
      if (!ps.length) return '';
      return '<div class="tfc-cat" data-cat="' + c.id + '">' +
        '<button type="button" class="tfc-cat-btn" aria-expanded="false">' +
          '<span class="tfc-cat-foto">' + (c.foto ? '<img src="' + c.foto + '" alt="" loading="lazy">' : '<span aria-hidden="true">' + c.emoji + '</span>') + '</span>' +
          '<span class="tfc-cat-txt"><b>' + esc(c.nombre) + '</b><small>' + ps.length + ' opciones</small></span>' +
          '<span class="tfc-cat-cuenta" hidden></span>' +
          '<span class="tfc-cat-flecha">' + ico('abajo') + '</span>' +
        '</button>' +
        '<div class="tfc-cat-cuerpo"><div><ul class="tfc-lista">' + ps.map(prodHTML).join('') + '</ul></div></div>' +
      '</div>';
    }).join('');
    return '<div class="tfc-wrap">' +
      '<span class="tfc-eyebrow">Precios del día</span>' +
      '<h2 class="tfc-titulo">Armá tu pedido</h2>' +
      '<p class="tfc-mano">en un minuto.</p>' +
      '<p class="tfc-lead">Abrí una categoría, tocá lo que querés y elegí cuánto: en kilos o por unidad. Al final lo mandás por WhatsApp.</p>' +
      '<label class="tfc-buscador">' + ico('lupa') + '<input type="search" placeholder="Buscá: banana, tomate, papa…" aria-label="Buscar producto"></label>' +
      '<div class="tfc-cats">' + cats + '</div>' +
      '<p class="tfc-nada" hidden>No lo encontramos en la lista. Podés escribirlo en “Aclaraciones” al enviar el pedido.</p>' +
      '<p class="tfc-nota">Los precios pueden variar de un día para el otro. Te confirmamos el total por WhatsApp.</p>' +
    '</div>';
  }

  /* ---------- Bolsones ---------- */
  var VISIBLES = 4;
  function bolsonHTML(b) {
    var cont = b.contenido || [];
    var h = '<li class="tfc-bol' + (b.destacado ? ' is-star' : '') + '" data-id="' + b.id + '">' +
      '<div class="tfc-bol-foto"><img src="' + b.foto + '" alt="' + esc(b.nombre) + '" loading="lazy">' +
        (b.etiqueta ? '<span class="tfc-bol-tag">' + esc(b.etiqueta) + '</span>' : '') +
        (b.cinta ? '<span class="tfc-cinta' + (/ahorr/i.test(b.cinta) ? ' is-ahorro' : '') + '">' + esc(b.cinta) + '</span>' : '') + '</div>' +
      '<div class="tfc-bol-body"><h3>' + esc(b.nombre) + '</h3>';
    if (cont.length) {
      h += '<p class="tfc-bol-sub">Lo que trae</p><ul class="tfc-bol-cont">' + cont.map(function (c, i) {
        return '<li' + (i >= VISIBLES ? ' class="extra"' : '') + '>' + ico('check') + '<span>' + esc(c) + '</span></li>';
      }).join('') + '</ul>';
      if (cont.length > VISIBLES) h += '<button type="button" class="tfc-bol-vermas" aria-expanded="false"><span>Ver los ' + cont.length + ' productos</span><b class="tfc-vm-n">+' + (cont.length - VISIBLES) + '</b>' + ico('abajo') + '</button>';
    } else if (b.descripcion) h += '<p class="tfc-bol-desc">' + esc(b.descripcion) + '</p>';
    if (b.precio) {
      var ahorro = b.porSeparado > b.precio ? Math.round((1 - b.precio / b.porSeparado) * 100) : 0;
      h += '<div class="tfc-bol-precio">' +
          (ahorro ? '<p class="tfc-antes"><s>' + plata(b.porSeparado) + '</s><span>-' + ahorro + '%</span></p>' : '') +
          '<b>' + plata(b.precio) + '</b><small>' + (ahorro ? 'Comprando todo suelto pagás ' + plata(b.porSeparado) : 'Precio del día') + '</small></div>' +
        '<div class="tfc-bol-acc">' +
          '<a class="tfc-btn tfc-btn-am tfc-bol-pedir" href="' + waLink(mensajeBolson(b)) + '" target="_blank" rel="noopener">Pedir ahora ' + ico('flecha') + '</a>' +
          '<button type="button" class="tfc-btn tfc-btn-claro tfc-bol-sumar">' + ico('mas') + '<span>Sumarle productos</span></button>' +
        '</div>';
    } else {
      h += '<div class="tfc-bol-acc"><a class="tfc-btn" href="' + waLink('¡Hola Tutti Frutti! Quiero consultar por el ' + b.nombre + '.') + '" target="_blank" rel="noopener">' + ico('wa') + 'Consultar por WhatsApp</a></div>';
    }
    return h + '</div></li>';
  }
  function bolsonesHTML() {
    return '<ul class="tfc-bol-lista">' + BOLSONES.map(bolsonHTML).join('') + '</ul>' +
      '<div class="tfc-bol-dots" aria-hidden="true">' + BOLSONES.map(function () { return '<span></span>'; }).join('') + '</div>';
  }

  /* ---------- Barra y panel ---------- */
  function barraHTML() {
    return '<div class="tfc-barra-in">' +
      '<button type="button" class="tfc-ver">' +
        '<span class="tfc-cesta">' + ico('cesta') + '<b class="tfc-n">0</b></span>' +
        '<span class="tfc-ver-txt"><b>Ver pedido</b><small class="tfc-ver-sub"></small></span>' +
      '</button>' +
      '<button type="button" class="tfc-btn tfc-enviar-barra">' + ico('wa') + 'Enviar</button>' +
    '</div>';
  }
  function panelHTML() {
    return '<div class="tfc-panel-in">' +
      '<div class="tfc-panel-head"><h2>Tu pedido</h2><button type="button" class="tfc-cerrar" aria-label="Cerrar">' + ico('x') + '</button></div>' +
      '<div class="tfc-panel-body"></div>' +
      '<div class="tfc-panel-foot">' +
        '<button type="button" class="tfc-btn tfc-enviar">' + ico('wa') + 'Enviar pedido por WhatsApp</button>' +
        '<button type="button" class="tfc-seguir">Seguir eligiendo</button>' +
      '</div></div>';
  }
  function cuerpoPanel() {
    var el = elegidos(), bs = bolsonesElegidos();
    if (!el.length && !bs.length) return '<div class="tfc-vacio"><span>' + ico('cesta') + '</span><p><b>Tu pedido está vacío.</b><br>Elegí un bolsón o productos del catálogo.</p></div>';
    var h = '';
    if (bs.length) {
      h += '<div class="tfc-p-grupo"><h3>🧺 Bolsones</h3>' + bs.map(function (b) {
        var n = pedido.bolsones[b.id];
        return '<div class="tfc-p-item"><span class="tfc-p-txt"><b>' + esc(b.nombre) + '</b><small>' + plata(b.precio) + ' c/u</small></span>' +
          '<span class="tfc-stepper"><button type="button" data-bol="' + b.id + '" data-d="-1" aria-label="Uno menos">' + ico('menos') + '</button><output>' + n + '</output>' +
          '<button type="button" data-bol="' + b.id + '" data-d="1" aria-label="Uno más">' + ico('mas') + '</button></span></div>';
      }).join('') + '</div>';
    }
    CATEGORIAS.forEach(function (c) {
      var ps = el.filter(function (p) { return p.cat === c.id; });
      if (!ps.length) return;
      h += '<div class="tfc-p-grupo"><h3>' + c.emoji + ' ' + esc(c.nombre) + '</h3>' + ps.map(function (p) {
        var pr = precioItem(p);
        return '<div class="tfc-p-item"><span class="tfc-p-txt"><b>' + esc(cap(p.nombre)) + '</b><small>' + esc(textoCant(p, pedido.items[clave(p)])) + '</small></span>' +
          '<span class="tfc-p-pr">' + (pr !== null ? plata(pr) + (esAprox(p) ? '<small>aprox.</small>' : '') : 'a consultar') + '</span>' +
          '<button type="button" class="tfc-p-x" data-key="' + esc(clave(p)) + '" aria-label="Quitar ' + esc(p.nombre) + '">' + ico('x') + '</button></div>';
      }).join('') + '</div>';
    });
    var t = total(), estimado = sinPrecio() || hayAprox();
    h += '<div class="tfc-total"><span>' + (estimado ? 'Total estimado' : 'Total') + '</span><b>' + (t ? plata(t) : 'A consultar') + '</b>' +
      '<small>' + (sinPrecio() && t ? 'Falta sumar lo que tiene precio a consultar. ' : '') + (pedido.entrega === 'Envío a domicilio' ? 'Más el costo del envío.' : '') + '</small></div>';
    h += '<div class="tfc-campos">' +
      '<div class="tfc-campo"><span class="tfc-lbl">¿Cómo lo recibís?</span><div class="tfc-elegir" data-campo="entrega">' +
        ['Envío a domicilio', 'Retiro en el local'].map(function (o) { return '<button type="button" aria-pressed="' + (pedido.entrega === o) + '">' + o + '</button>'; }).join('') + '</div>' +
        '<small class="tfc-ayuda" data-ayuda="entrega"></small></div>' +
      '<label class="tfc-campo" data-dir' + (pedido.entrega === 'Envío a domicilio' ? '' : ' hidden') + '><span class="tfc-lbl">Dirección</span><input data-campo="direccion" type="text" autocomplete="street-address" placeholder="Calle, número y barrio" value="' + esc(pedido.direccion) + '"></label>' +
      '<label class="tfc-campo"><span class="tfc-lbl">Tu nombre</span><input data-campo="nombre" type="text" autocomplete="name" placeholder="Ej.: Laura" value="' + esc(pedido.nombre) + '"></label>' +
      '<div class="tfc-campo"><span class="tfc-lbl">¿Cómo pagás?</span><div class="tfc-elegir" data-campo="pago">' +
        CONFIG.pagos.map(function (o) { return '<button type="button" aria-pressed="' + (pedido.pago === o) + '">' + o + '</button>'; }).join('') + '</div></div>' +
      '<label class="tfc-campo"><span class="tfc-lbl">Aclaraciones <small>(opcional)</small></span><textarea data-campo="nota" rows="2" placeholder="Ej.: bananas no muy maduras, horario de entrega…">' + esc(pedido.nota) + '</textarea></label>' +
    '</div>';
    h += '<button type="button" class="tfc-vaciar">Vaciar pedido</button>';
    return h;
  }
  function ayudaEntrega() {
    var a = $('[data-ayuda="entrega"]', panel);
    if (!a) return;
    a.textContent = pedido.entrega === 'Envío a domicilio' ? CONFIG.textoEnvio : (pedido.entrega === 'Retiro en el local' ? CONFIG.direccionLocal : '');
  }

  /* ---------- Mensajes ---------- */
  var SEP = '━━━━━━━━━━━━━━';
  function mensajeBolson(b) {
    return ['🛒 *NUEVO PEDIDO · TUTTI FRUTTI*', '', '🧺 *BOLSONES*', '• ' + b.nombre + ' x1 — ' + plata(b.precio), '', SEP,
      '💰 *Total: ' + plata(b.precio) + '*', '', '¿Me confirman envío o retiro? ¡Gracias! 😊'].join('\n');
  }
  function mensaje() {
    var l = ['🛒 *NUEVO PEDIDO · TUTTI FRUTTI*'];
    var bs = bolsonesElegidos(), el = elegidos();
    if (bs.length) {
      l.push('', '🧺 *BOLSONES*');
      bs.forEach(function (b) { var n = pedido.bolsones[b.id]; l.push('• ' + b.nombre + ' x' + n + ' — ' + plata(b.precio * n)); });
    }
    CATEGORIAS.forEach(function (c) {
      var ps = el.filter(function (p) { return p.cat === c.id; });
      if (!ps.length) return;
      l.push('', c.emoji + ' *' + c.nombre.toUpperCase() + '*');
      ps.forEach(function (p) {
        var pr = precioItem(p);
        l.push('• ' + cap(p.nombre) + ' · ' + textoCant(p, pedido.items[clave(p)]) + (pr !== null ? ' — ' + plata(pr) + (esAprox(p) ? ' aprox.' : '') : ' — a consultar'));
      });
    });
    l.push('', SEP);
    var t = total(), estimado = sinPrecio() || hayAprox();
    if (t) l.push('💰 *' + (estimado ? 'Total estimado' : 'Total') + ': ' + plata(t) + '*');
    else l.push('💲 Precios a consultar');
    if (t && sinPrecio()) l.push('➕ Falta sumar lo que tiene precio a consultar');
    var d = [];
    if (pedido.entrega === 'Envío a domicilio') d.push('🛵 Envío a domicilio (costo a confirmar)');
    if (pedido.entrega === 'Retiro en el local') d.push('🏪 Retiro en el local');
    if (pedido.entrega === 'Envío a domicilio' && pedido.direccion.trim()) d.push('📍 Dirección: ' + pedido.direccion.trim());
    if (pedido.pago) d.push('💳 Pago: ' + pedido.pago);
    if (pedido.nombre.trim()) d.push('🙋 Nombre: ' + pedido.nombre.trim());
    if (pedido.nota.trim()) d.push('📝 Aclaraciones: ' + pedido.nota.trim());
    if (d.length) l.push('', d.join('\n'));
    l.push('', '¡Gracias! Espero la confirmación 😊');
    return l.join('\n');
  }

  /* ---------- Montaje ---------- */
  var sec, bol, barra, panel, toastEl, toastT;
  function crear() {
    sec = document.createElement('section');
    sec.id = 'catalogo'; sec.className = 'tfc'; sec.setAttribute('aria-label', 'Catálogo con precios');
    sec.innerHTML = seccionHTML();
    bol = document.createElement('div'); bol.className = 'tfc-bolsones'; bol.innerHTML = bolsonesHTML();
    barra = document.createElement('div'); barra.className = 'tfc-barra'; barra.innerHTML = barraHTML();
    panel = document.createElement('dialog'); panel.className = 'tfc-panel'; panel.setAttribute('aria-label', 'Tu pedido'); panel.innerHTML = panelHTML();
    toastEl = document.createElement('div'); toastEl.className = 'tfc-toast'; toastEl.setAttribute('role', 'status');
    eventos();
  }
  function lugarBolsones() { return $('#bolsones .wrap > ul.grid'); }
  function enSuLugar() {
    var antes = document.getElementById('como-comprar'), ul = lugarBolsones();
    return sec && sec.isConnected && antes && sec.nextSibling === antes && (!ul || ul.nextSibling === bol);
  }
  function marcarSecciones() {
    // Orden nuevo: portada, bolsones, catálogo, cómo comprar, la dueña y el cierre.
    // Se ocultan las grillas de fotos de frutas y verduras (el catálogo las reemplaza).
    $$('main > section').forEach(function (s) {
      var t = norm(($('h2', s) || {}).textContent || '');
      var c = s.id === 'inicio' ? 'tfc-o-portada' : s.id === 'bolsones' ? 'tfc-o-bolsones' : s.id === 'catalogo' ? 'tfc-o-catalogo' :
        s.id === 'como-comprar' ? 'tfc-o-como' : t.indexOf('elegimos lo mejor') >= 0 ? 'tfc-o-duena' :
        $('#frutas', s) ? 'tfc-o-fotos' : t.indexOf('proxima compra') >= 0 ? 'tfc-o-cierre' : '';
      if (c && !s.classList.contains(c)) s.classList.add(c);
    });
  }
  function textos() {
    marcarSecciones();
    // Textos de la página que ya no corresponden ahora que hay precios
    $$('#bolsones .wrap > p, #frutas p, #verduras p').forEach(function (p) {
      var t = p.textContent.trim();
      var nuevo = t === 'Consultanos contenido y precio del día.' ? 'Precios del día. Pedilo directo o sumale productos.' :
        (t === 'Consultanos precios y disponibilidad.' ? 'Tocá un producto para ver su precio y sumarlo a tu pedido.' : null);
      if (nuevo && t !== nuevo) p.textContent = nuevo;
    });
  }
  function montar() {
    var antes = document.getElementById('como-comprar');
    if (!antes || !antes.parentNode) return false;
    if (!sec) crear();
    if (sec.nextSibling !== antes) antes.parentNode.insertBefore(sec, antes);
    var ul = lugarBolsones();
    if (ul && ul.nextSibling !== bol) ul.parentNode.insertBefore(bol, ul.nextSibling);
    [barra, panel, toastEl].forEach(function (n) { if (!n.isConnected) document.body.appendChild(n); });
    textos();
    pintarTodo();
    return true;
  }

  function pintarProd(li) {
    var p = porKey(li.getAttribute('data-key'));
    var c = pedido.items[clave(p)];
    var on = !!c;
    li.classList.toggle('is-on', on);
    $('.tfc-prod-btn', li).setAttribute('aria-expanded', String(on));
    var cant = $('.tfc-cant', li);
    cant.hidden = !on;
    cant.innerHTML = on ? cantHTML(p) : '';
    var pr = on ? precioItem(p) : null;
    $('.tfc-resumen', li).textContent = on ? textoCant(p, c) + (pr !== null ? ' · ' + plata(pr) + (esAprox(p) ? ' aprox.' : '') : '') : '';
  }
  function pintarBolsones() {
    $$('.tfc-bol', bol).forEach(function (li) {
      var id = li.getAttribute('data-id'), n = pedido.bolsones[id] || 0, s = $('.tfc-bol-sumar', li);
      li.classList.toggle('is-on', n > 0);
      if (s) s.innerHTML = n > 0 ? ico('check') + '<span>En tu pedido' + (n > 1 ? ' (' + n + ')' : '') + ' · Sumar productos</span>' : ico('mas') + '<span>Sumarle productos</span>';
    });
  }
  function pintarResumen() {
    var n = cantidadTotal();
    document.body.classList.toggle('tfc-con-pedido', n > 0);
    $('.tfc-n', barra).textContent = n;
    var t = total();
    $('.tfc-ver-sub', barra).textContent = n + (n === 1 ? ' producto' : ' productos') + (t ? ' · ' + plata(t) : '');
    $$('.tfc-cat', sec).forEach(function (cat) {
      var k = elegidos().filter(function (p) { return p.cat === cat.getAttribute('data-cat'); }).length;
      var b = $('.tfc-cat-cuenta', cat); b.hidden = !k; b.textContent = k + (k === 1 ? ' elegido' : ' elegidos');
    });
    pintarBolsones();
    if (panel.open) { var body = $('.tfc-panel-body', panel), y = body.scrollTop; body.innerHTML = cuerpoPanel(); body.scrollTop = y; ayudaEntrega(); }
  }
  function pintarTodo() { $$('.tfc-prod', sec).forEach(pintarProd); pintarResumen(); }

  function toast(t) {
    toastEl.textContent = t; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 1900);
  }
  function abrirPanel() {
    $('.tfc-panel-body', panel).innerHTML = cuerpoPanel(); ayudaEntrega();
    if (panel.showModal) panel.showModal(); else panel.setAttribute('open', '');
  }
  function cerrarPanel() { if (panel.close) panel.close(); else panel.removeAttribute('open'); }
  function enviar() {
    if (!cantidadTotal()) { toast('Elegí al menos un producto'); return; }
    var a = document.createElement('a');
    a.href = waLink(mensaje()); a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  }
  function irAlCatalogo(buscarTxt, catId) {
    var inp = $('.tfc-buscador input', sec);
    inp.value = buscarTxt || ''; buscar(inp.value);
    if (catId) abrirCat($('.tfc-cat[data-cat="' + catId + '"]', sec), true);
    var y = sec.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  function abrirCat(cat, abrir) {
    if (!cat) return;
    var a = abrir === undefined ? !cat.classList.contains('is-open') : abrir;
    cat.classList.toggle('is-open', a);
    $('.tfc-cat-btn', cat).setAttribute('aria-expanded', String(a));
  }

  function eventos() {
    sec.addEventListener('click', function (e) {
      var catBtn = e.target.closest('.tfc-cat-btn');
      if (catBtn) return abrirCat(catBtn.parentNode);
      var li = e.target.closest('.tfc-prod');
      if (!li) return;
      var key = li.getAttribute('data-key'), p = porKey(key), c = pedido.items[key];
      if (e.target.closest('.tfc-prod-btn')) {
        if (c) delete pedido.items[key];
        else { pedido.items[key] = { u: unidades(p)[0], n: 1 }; toast('¡' + cap(p.nombre) + ' agregado!'); }
      } else if (e.target.closest('.tfc-unid-btn')) {
        pedido.items[key] = { u: e.target.closest('.tfc-unid-btn').getAttribute('data-u'), n: 1 };
      } else if (e.target.closest('.tfc-opt')) {
        var n = e.target.closest('.tfc-opt').getAttribute('data-n');
        pedido.items[key] = n === 'otra' ? { u: c.u, n: c.n, otra: c.otra || '' } : { u: c.u, n: Number(n) };
      } else if (e.target.closest('.tfc-quitar')) {
        delete pedido.items[key];
      } else return;
      guardar(); pintarProd(li); pintarResumen();
      if (e.target.closest('.tfc-opt') && pedido.items[key] && pedido.items[key].otra !== undefined) { var inp = $('.tfc-otra', li); if (inp) inp.focus(); }
    });
    sec.addEventListener('input', function (e) {
      if (e.target.matches('.tfc-buscador input')) return buscar(e.target.value);
      if (e.target.matches('.tfc-otra')) {
        var li = e.target.closest('.tfc-prod'), key = li.getAttribute('data-key');
        pedido.items[key].otra = e.target.value; guardar();
        $('.tfc-resumen', li).textContent = e.target.value;
        $('.tfc-sub', li).textContent = e.target.value || 'Escribí la cantidad';
        pintarResumen();
      }
    });
    bol.addEventListener('click', function (e) {
      var li = e.target.closest('.tfc-bol');
      if (!li) return;
      var b = bolPorId(li.getAttribute('data-id'));
      var vm = e.target.closest('.tfc-bol-vermas');
      if (vm) {
        var ab = li.classList.toggle('ver-todo');
        vm.setAttribute('aria-expanded', String(ab));
        vm.firstChild.textContent = ab ? 'Ver menos' : 'Ver los ' + b.contenido.length + ' productos';
        return;
      }
      if (e.target.closest('.tfc-bol-sumar')) {
        if (!pedido.bolsones[b.id]) { pedido.bolsones[b.id] = 1; guardar(); pintarResumen(); }
        toast(b.nombre + ' sumado. Ahora elegí lo que quieras');
        setTimeout(function () { irAlCatalogo(); }, 350);
      }
    });
    var lista = $('.tfc-bol-lista', bol);
    lista.addEventListener('scroll', function () {
      var cards = $$('.tfc-bol', lista), mid = lista.scrollLeft + lista.clientWidth / 2, best = 0, bd = 1e9;
      cards.forEach(function (c, i) { var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
      $$('.tfc-bol-dots span', bol).forEach(function (s, i) { s.classList.toggle('is-on', i === best); });
    }, { passive: true });
    lista.dispatchEvent(new Event('scroll'));

    $('.tfc-ver', barra).addEventListener('click', abrirPanel);
    $('.tfc-enviar-barra', barra).addEventListener('click', enviar);
    panel.addEventListener('click', function (e) {
      if (e.target === panel || e.target.closest('.tfc-cerrar') || e.target.closest('.tfc-seguir')) return cerrarPanel();
      if (e.target.closest('.tfc-enviar')) return enviar();
      var st = e.target.closest('[data-bol]');
      if (st) {
        var id = st.getAttribute('data-bol'), n = (pedido.bolsones[id] || 0) + Number(st.getAttribute('data-d'));
        if (n > 0) pedido.bolsones[id] = n; else delete pedido.bolsones[id];
        guardar(); pintarResumen(); return;
      }
      var x = e.target.closest('.tfc-p-x');
      if (x) { delete pedido.items[x.getAttribute('data-key')]; guardar(); pintarTodo(); return; }
      if (e.target.closest('.tfc-vaciar')) { pedido.items = {}; pedido.bolsones = {}; guardar(); pintarTodo(); return; }
      var op = e.target.closest('.tfc-elegir button');
      if (op) {
        var campo = op.parentNode.getAttribute('data-campo');
        pedido[campo] = op.textContent; guardar();
        if (campo === 'entrega') pintarResumen();
        else $$('button', op.parentNode).forEach(function (b) { b.setAttribute('aria-pressed', String(b === op)); });
      }
    });
    panel.addEventListener('input', function (e) {
      var campo = e.target.getAttribute('data-campo');
      if (campo) { pedido[campo] = e.target.value; guardar(); }
    });

    // Los botones "Hacé tu pedido" y las fotos de frutas y verduras llevan al catálogo
    document.addEventListener('click', function (e) {
      var ancla = e.target.closest('a[href="#frutas"], a[href="#verduras"]');
      if (ancla) { e.preventDefault(); irAlCatalogo('', ancla.getAttribute('href').slice(1)); return; }
      var a = e.target.closest('a[href*="wa.me"]');
      if (!a || a.closest('.tfc, .tfc-bolsones, .tfc-panel, footer')) return;
      var texto = decodeURIComponent(a.getAttribute('href').split('text=')[1] || '');
      var m;
      if (/Quiero hacer un pedido/.test(texto) && !a.classList.contains('estado')) { e.preventDefault(); cerrarMenu(); irAlCatalogo(); }
      else if ((m = texto.match(/precio y disponibilidad de (frutas|verduras) de estaci/))) { e.preventDefault(); irAlCatalogo('', m[1]); }
      else if ((m = texto.match(/precio y disponibilidad de ([^.]+)\./))) { e.preventDefault(); irAlCatalogo(singular(m[1])); }
      else if ((m = texto.match(/consultar por las (frutas|verduras)/))) { e.preventDefault(); irAlCatalogo('', m[1]); }
    }, true);
  }
  function singular(s) { return s.trim().toLowerCase().replace(/s$/, ''); }
  function cerrarMenu() {
    var abierto = document.querySelector('header button[aria-expanded="true"]');
    if (abierto) abierto.click();
  }

  function buscar(q) {
    q = norm(q.trim());
    var hay = 0;
    $$('.tfc-cat', sec).forEach(function (cat) {
      var visibles = 0;
      $$('.tfc-prod', cat).forEach(function (li) {
        var ok = !q || li.getAttribute('data-busca').indexOf(q) >= 0;
        li.hidden = !ok; if (ok) visibles++;
      });
      cat.hidden = !visibles; hay += visibles;
      if (q && visibles) abrirCat(cat, true);
    });
    $('.tfc-nada', sec).hidden = hay > 0;
  }

  // La página principal se arma con React: esperamos a que esté y nos sumamos.
  function iniciar() {
    if (montar()) {
      new MutationObserver(function () { if (!enSuLugar()) montar(); else textos(); })
        .observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
      if (location.hash === '#catalogo') setTimeout(function () { irAlCatalogo(); }, 200);
      return;
    }
    setTimeout(iniciar, 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
