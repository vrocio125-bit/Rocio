/* ============================================================
   TUTTI FRUTTI · Catálogo con precios y pedido por WhatsApp
   Hecho por KAMA. Se suma a la página sin tocar el resto.

   ►► PARA CAMBIAR PRECIOS: editá solo la lista PRODUCTOS de abajo.
   ============================================================ */
(function () {
  'use strict';

  var CONFIG = {
    whatsapp: '5493518197542',
    negocio: 'Tutti Frutti',
    // Opciones rápidas de cantidad
    cantKg: [0.5, 1, 2, 3],
    cantUnidad: [1, 2, 3, 6],
    // Precio del ½ kg = mitad del kilo + este recargo (0 = sin recargo)
    recargoMedioKilo: 0,
    // Formas de pago que se ofrecen
    pagos: ['Efectivo', 'Transferencia'],
    textoEnvio: 'El costo del envío lo coordinamos por WhatsApp.'
  };

  var CATEGORIAS = [
    { id: 'frutas',   nombre: 'Frutas',             emoji: '🍎', foto: 'images/fruta-estacion.webp' },
    { id: 'verduras', nombre: 'Verduras',           emoji: '🥕', foto: 'images/verdura-estacion.webp' },
    { id: 'hojas',    nombre: 'Hojas y hortalizas', emoji: '🥬', foto: 'images/verdura-lechugas.webp' }
  ];

  /* ---------- PRODUCTOS ----------
     kg: 2900        → precio por kilo
     unidad: 800     → precio por unidad
     (si tiene los dos, el cliente elige Kilos o Unidades)
     promoKg: { 2: 5000 }      → precio especial por 2 kg (o 3 kg…)
     promoUnidad: { 3: 2000 }  → precio especial por 3 unidades
     oferta: true    → etiqueta OFERTA
     Sin precio → "Precio a consultar" y se puede pedir igual.          */
  var PRODUCTOS = [
    // 🍎 Frutas
    { nombre: 'banana', emoji: '🍌', cat: 'frutas' },
    { nombre: 'manzana roja', emoji: '🍎', cat: 'frutas' },
    { nombre: 'manzana verde', emoji: '🍏', cat: 'frutas' },
    { nombre: 'naranja', emoji: '🍊', cat: 'frutas' },
    { nombre: 'mandarina', emoji: '🍊', cat: 'frutas' },
    { nombre: 'pera', emoji: '🍐', cat: 'frutas' },
    { nombre: 'frutilla', emoji: '🍓', cat: 'frutas' },
    { nombre: 'kiwi', emoji: '🥝', cat: 'frutas' },
    { nombre: 'mango', emoji: '🥭', cat: 'frutas' },
    { nombre: 'uva', emoji: '🍇', cat: 'frutas' },
    { nombre: 'limón', emoji: '🍋', cat: 'frutas' },
    { nombre: 'palta', emoji: '🥑', cat: 'frutas' },
    // 🥕 Verduras
    { nombre: 'papa', emoji: '🥔', cat: 'verduras' },
    { nombre: 'cebolla', emoji: '🧅', cat: 'verduras' },
    { nombre: 'zanahoria', emoji: '🥕', cat: 'verduras' },
    { nombre: 'tomate', emoji: '🍅', cat: 'verduras' },
    { nombre: 'batata', emoji: '🍠', cat: 'verduras' },
    { nombre: 'zapallo', emoji: '🎃', cat: 'verduras' },
    { nombre: 'zapallito', emoji: '🥒', cat: 'verduras' },
    { nombre: 'pimiento', emoji: '🫑', cat: 'verduras' },
    { nombre: 'berenjena', emoji: '🍆', cat: 'verduras' },
    { nombre: 'choclo', emoji: '🌽', cat: 'verduras' },
    { nombre: 'ajo', emoji: '🧄', cat: 'verduras' },
    // 🥬 Hojas y hortalizas
    { nombre: 'lechuga', emoji: '🥬', cat: 'hojas' },
    { nombre: 'acelga', emoji: '🥬', cat: 'hojas' },
    { nombre: 'espinaca', emoji: '🍃', cat: 'hojas' },
    { nombre: 'rúcula', emoji: '🌿', cat: 'hojas' },
    { nombre: 'perejil', emoji: '🌿', cat: 'hojas' },
    { nombre: 'brócoli', emoji: '🥦', cat: 'hojas' }
  ];

  /* ============================================================
     De acá para abajo no hace falta tocar nada.
     ============================================================ */
  var KEY = 'tutti-frutti-pedido-v1';
  var U = { kg: { boton: 'Kilos', corto: '/kg' }, unidad: { boton: 'Unidades', corto: 'c/u' } };

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function clave(p) { return p.cat + '|' + p.nombre; }
  function waLink(t) { return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(t); }

  var ICO = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    abajo: '<path d="m6 9 6 6 6-6"/>',
    lupa: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    cesta: '<path d="m15 11-1 9M19 11l-4-7M2 11h20M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4M4.5 15.5h15M5 11l4-7M9 11l1 9"/>',
    tacho: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    wa: '<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>'
  };
  function ico(n, c) { return '<svg class="tfc-ico ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICO[n] + '</svg>'; }

  /* ---------- Estado ---------- */
  var pedido = { items: {}, entrega: '', direccion: '', nombre: '', pago: '', nota: '' };
  try { var g = JSON.parse(localStorage.getItem(KEY) || 'null'); if (g && g.items) pedido = Object.assign(pedido, g); } catch (e) { /* sin memoria */ }
  Object.keys(pedido.items).forEach(function (k) { if (!PRODUCTOS.some(function (p) { return clave(p) === k; })) delete pedido.items[k]; });
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(pedido)); } catch (e) { /* nada */ } }

  function unidades(p) {
    var u = [];
    if (p.kg) u.push('kg');
    if (p.unidad) u.push('unidad');
    return u.length ? u : ['kg', 'unidad'];
  }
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
    return null;
  }
  function textoCant(c) {
    if (!c) return '';
    if (c.otra !== undefined) return String(c.otra).trim() || 'cantidad a definir';
    if (c.u === 'kg') return c.n === 0.5 ? '½ kg' : c.n + ' kg';
    return c.n + (c.n === 1 ? ' unidad' : ' unidades');
  }
  function textoBoton(u, n) { return u === 'kg' ? (n === 0.5 ? '½ kg' : n + ' kg') : String(n); }
  function promoTxt(p) {
    var t = [];
    Object.keys(p.promoKg || {}).forEach(function (n) { t.push(n + ' kg ' + plata(p.promoKg[n])); });
    Object.keys(p.promoUnidad || {}).forEach(function (n) { t.push(n + ' x ' + plata(p.promoUnidad[n])); });
    return t.join(' · ');
  }
  function elegidos() { return PRODUCTOS.filter(function (p) { return pedido.items[clave(p)]; }); }
  function total() { return elegidos().reduce(function (t, p) { return t + (precioItem(p) || 0); }, 0); }
  function sinPrecio() { return elegidos().filter(function (p) { return precioItem(p) === null; }).length; }

  /* ---------- Sección del catálogo ---------- */
  function precioHTML(p) {
    var partes = [];
    if (p.kg) partes.push('<b>' + plata(p.kg) + ' <span>/kg</span></b>');
    if (p.unidad) partes.push('<b>' + plata(p.unidad) + ' <span>c/u</span></b>');
    if (!partes.length) return '<span class="tfc-consultar">Precio a consultar</span>';
    var pr = promoTxt(p);
    return partes.join('') + (pr ? '<small class="tfc-promo">' + esc(pr) + '</small>' : '');
  }
  function prodHTML(p) {
    var k = clave(p);
    return '<li class="tfc-prod" data-key="' + esc(k) + '" data-busca="' + esc(norm(p.nombre + ' ' + p.cat)) + '">' +
      '<button type="button" class="tfc-prod-btn" aria-expanded="false">' +
        '<span class="tfc-emoji" aria-hidden="true">' + p.emoji + '</span>' +
        '<span class="tfc-prod-nom"><span class="tfc-prod-n">' + esc(cap(p.nombre)) + '</span>' +
          (p.oferta ? '<span class="tfc-tag">Oferta</span>' : '') +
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
    var h = '';
    if (us.length > 1) {
      h += '<div class="tfc-unid" role="group" aria-label="Unidad">' + us.map(function (u) {
        return '<button type="button" class="tfc-unid-btn" data-u="' + u + '" aria-pressed="' + (c.u === u && c.otra === undefined) + '">' + U[u].boton + '</button>';
      }).join('') + '</div>';
    }
    var ops = c.u === 'kg' ? CONFIG.cantKg : CONFIG.cantUnidad;
    h += '<div class="tfc-opts" role="group" aria-label="Cantidad">' + ops.map(function (n) {
      return '<button type="button" class="tfc-opt" data-n="' + n + '" aria-pressed="' + (c.otra === undefined && c.n === n) + '">' + textoBoton(c.u, n) + '</button>';
    }).join('') + '<button type="button" class="tfc-opt" data-n="otra" aria-pressed="' + (c.otra !== undefined) + '">Otra</button></div>';
    h += '<input class="tfc-otra" type="text" maxlength="60" placeholder="Escribí la cantidad: 1½ kg, 8 unidades, 1 atado…"' +
      (c.otra !== undefined ? ' value="' + esc(c.otra) + '"' : ' hidden') + ' aria-label="Cantidad de ' + esc(p.nombre) + '">';
    var pr = precioItem(p);
    h += '<div class="tfc-pie"><p class="tfc-sub">' + esc(textoCant(c)) + (pr !== null ? ' · <b>' + plata(pr) + '</b>' : (c.otra === undefined ? ' · precio a consultar' : '')) + '</p>' +
      '<button type="button" class="tfc-quitar">' + ico('tacho') + 'Quitar</button></div>';
    return h;
  }

  function seccionHTML() {
    var cats = CATEGORIAS.map(function (c) {
      var ps = PRODUCTOS.filter(function (p) { return p.cat === c.id; });
      if (!ps.length) return '';
      return '<div class="tfc-cat" data-cat="' + c.id + '">' +
        '<button type="button" class="tfc-cat-btn" aria-expanded="false">' +
          '<span class="tfc-cat-foto"><img src="' + c.foto + '" alt="" loading="lazy"></span>' +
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
      '<p class="tfc-nota">Los precios pueden variar según la temporada. Te confirmamos el total por WhatsApp.</p>' +
    '</div>';
  }

  /* ---------- Barra y panel ---------- */
  function barraHTML() {
    return '<div class="tfc-barra-in">' +
      '<button type="button" class="tfc-ver">' +
        '<span class="tfc-cesta">' + ico('cesta') + '<b class="tfc-n">0</b></span>' +
        '<span class="tfc-ver-txt"><b>Ver pedido</b><small class="tfc-ver-sub"></small></span>' +
      '</button>' +
      '<button type="button" class="tfc-enviar-barra">' + ico('wa') + 'Enviar</button>' +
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
    var el = elegidos();
    if (!el.length) return '<div class="tfc-vacio"><span>' + ico('cesta') + '</span><p><b>Tu pedido está vacío.</b><br>Elegí productos del catálogo.</p></div>';
    var h = '';
    CATEGORIAS.forEach(function (c) {
      var ps = el.filter(function (p) { return p.cat === c.id; });
      if (!ps.length) return;
      h += '<div class="tfc-p-grupo"><h3>' + c.emoji + ' ' + esc(c.nombre) + '</h3>' + ps.map(function (p) {
        var pr = precioItem(p);
        return '<div class="tfc-p-item"><span class="tfc-emoji">' + p.emoji + '</span><span class="tfc-p-txt"><b>' + esc(cap(p.nombre)) + '</b><small>' + esc(textoCant(pedido.items[clave(p)])) + '</small></span>' +
          '<span class="tfc-p-pr">' + (pr !== null ? plata(pr) : 'a consultar') + '</span>' +
          '<button type="button" class="tfc-p-x" data-key="' + esc(clave(p)) + '" aria-label="Quitar ' + esc(p.nombre) + '">' + ico('x') + '</button></div>';
      }).join('') + '</div>';
    });
    var t = total(), f = sinPrecio();
    h += '<div class="tfc-total"><span>' + (f ? 'Total estimado' : 'Total') + '</span><b>' + (t ? plata(t) : 'A consultar') + '</b>' +
      (t && f ? '<small>Falta sumar lo que tiene precio a consultar.</small>' : '') + '</div>';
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
    var a = $('[data-ayuda="entrega"]');
    if (!a) return;
    a.textContent = pedido.entrega === 'Envío a domicilio' ? CONFIG.textoEnvio : (pedido.entrega === 'Retiro en el local' ? 'Saúl Moyano 133, B° Centro.' : '');
  }

  /* ---------- Mensaje ---------- */
  function mensaje() {
    var SEP = '━━━━━━━━━━━━━━';
    var l = ['🛒 *NUEVO PEDIDO · TUTTI FRUTTI*'];
    var el = elegidos();
    CATEGORIAS.forEach(function (c) {
      var ps = el.filter(function (p) { return p.cat === c.id; });
      if (!ps.length) return;
      l.push('', c.emoji + ' *' + c.nombre.toUpperCase() + '*');
      ps.forEach(function (p) {
        var pr = precioItem(p);
        l.push('• ' + cap(p.nombre) + ' · ' + textoCant(pedido.items[clave(p)]) + (pr !== null ? ' — ' + plata(pr) : ' — a consultar'));
      });
    });
    l.push('', SEP);
    var t = total(), f = sinPrecio();
    if (t) l.push('💰 *' + (f ? 'Total estimado' : 'Total') + ': ' + plata(t) + '*');
    else l.push('💲 Precios a consultar');
    if (t && f) l.push('➕ Falta sumar lo que tiene precio a consultar');
    var d = [];
    if (pedido.entrega) d.push((pedido.entrega === 'Envío a domicilio' ? '🛵 ' : '🏪 ') + pedido.entrega);
    if (pedido.entrega === 'Envío a domicilio' && pedido.direccion.trim()) d.push('📍 Dirección: ' + pedido.direccion.trim());
    if (pedido.pago) d.push('💳 Pago: ' + pedido.pago);
    if (pedido.nombre.trim()) d.push('🙋 Nombre: ' + pedido.nombre.trim());
    if (pedido.nota.trim()) d.push('📝 Aclaraciones: ' + pedido.nota.trim());
    if (d.length) l.push('', d.join('\n'));
    l.push('', '¡Gracias! Espero la confirmación 😊');
    return l.join('\n');
  }

  /* ---------- Montaje ---------- */
  var sec, barra, panel, toastEl, toastT;
  function crear() {
    sec = document.createElement('section');
    sec.id = 'catalogo'; sec.className = 'tfc'; sec.setAttribute('aria-label', 'Catálogo con precios');
    sec.innerHTML = seccionHTML();
    barra = document.createElement('div'); barra.className = 'tfc-barra'; barra.innerHTML = barraHTML();
    panel = document.createElement('dialog'); panel.className = 'tfc-panel'; panel.setAttribute('aria-label', 'Tu pedido'); panel.innerHTML = panelHTML();
    toastEl = document.createElement('div'); toastEl.className = 'tfc-toast'; toastEl.setAttribute('role', 'status');
    eventos();
  }
  function montar() {
    var antes = document.getElementById('como-comprar');
    if (!antes || !antes.parentNode) return false;
    if (!sec) crear();
    if (sec.parentNode !== antes.parentNode || sec.nextSibling !== antes) antes.parentNode.insertBefore(sec, antes);
    [barra, panel, toastEl].forEach(function (n) { if (!n.isConnected) document.body.appendChild(n); });
    pintarTodo();
    return true;
  }

  function pintarProd(li) {
    var p = PRODUCTOS.filter(function (x) { return clave(x) === li.getAttribute('data-key'); })[0];
    var c = pedido.items[clave(p)];
    var on = !!c;
    li.classList.toggle('is-on', on);
    var btn = $('.tfc-prod-btn', li);
    btn.setAttribute('aria-expanded', String(on));
    var cant = $('.tfc-cant', li);
    cant.hidden = !on;
    if (on) cant.innerHTML = cantHTML(p);
    var pr = on ? precioItem(p) : null;
    $('.tfc-resumen', li).textContent = on ? textoCant(c) + (pr !== null ? ' · ' + plata(pr) : '') : '';
  }
  function pintarResumen() {
    var n = elegidos().length;
    document.body.classList.toggle('tfc-con-pedido', n > 0);
    $('.tfc-n', barra).textContent = n;
    var t = total();
    $('.tfc-ver-sub', barra).textContent = n + (n === 1 ? ' producto' : ' productos') + (t ? ' · ' + plata(t) : '');
    $$('.tfc-cat', sec).forEach(function (cat) {
      var k = elegidos().filter(function (p) { return p.cat === cat.getAttribute('data-cat'); }).length;
      var b = $('.tfc-cat-cuenta', cat); b.hidden = !k; b.textContent = k + (k === 1 ? ' elegido' : ' elegidos');
    });
    if (panel.open) { $('.tfc-panel-body', panel).innerHTML = cuerpoPanel(); ayudaEntrega(); }
  }
  function pintarTodo() { $$('.tfc-prod', sec).forEach(pintarProd); pintarResumen(); }

  function toast(t) {
    toastEl.textContent = t; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 1600);
  }
  function abrirPanel() {
    $('.tfc-panel-body', panel).innerHTML = cuerpoPanel(); ayudaEntrega();
    if (panel.showModal) panel.showModal(); else panel.setAttribute('open', '');
  }
  function cerrarPanel() { if (panel.close) panel.close(); else panel.removeAttribute('open'); }
  function enviar() {
    if (!elegidos().length) { toast('Elegí al menos un producto'); return; }
    window.open(waLink(mensaje()), '_blank', 'noopener');
  }

  function eventos() {
    sec.addEventListener('click', function (e) {
      var catBtn = e.target.closest('.tfc-cat-btn');
      if (catBtn) {
        var cat = catBtn.parentNode, abierta = cat.classList.toggle('is-open');
        catBtn.setAttribute('aria-expanded', String(abierta));
        return;
      }
      var li = e.target.closest('.tfc-prod');
      if (!li) return;
      var key = li.getAttribute('data-key');
      var p = PRODUCTOS.filter(function (x) { return clave(x) === key; })[0];
      var c = pedido.items[key];
      if (e.target.closest('.tfc-prod-btn')) {
        if (c) { delete pedido.items[key]; }
        else { pedido.items[key] = { u: unidades(p)[0], n: 1 }; toast('¡' + cap(p.nombre) + ' agregado!'); }
      } else if (e.target.closest('.tfc-unid-btn')) {
        var u = e.target.closest('.tfc-unid-btn').getAttribute('data-u');
        pedido.items[key] = { u: u, n: 1 };
      } else if (e.target.closest('.tfc-opt')) {
        var n = e.target.closest('.tfc-opt').getAttribute('data-n');
        if (n === 'otra') { pedido.items[key] = { u: c.u, n: c.n, otra: c.otra || '' }; }
        else pedido.items[key] = { u: c.u, n: Number(n) };
      } else if (e.target.closest('.tfc-quitar')) {
        delete pedido.items[key];
      } else return;
      guardar(); pintarProd(li); pintarResumen();
      if (pedido.items[key] && pedido.items[key].otra !== undefined && e.target.closest('.tfc-opt')) { var inp = $('.tfc-otra', li); if (inp) inp.focus(); }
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
    $('.tfc-ver', barra).addEventListener('click', abrirPanel);
    $('.tfc-enviar-barra', barra).addEventListener('click', enviar);
    panel.addEventListener('click', function (e) {
      if (e.target === panel || e.target.closest('.tfc-cerrar') || e.target.closest('.tfc-seguir')) return cerrarPanel();
      if (e.target.closest('.tfc-enviar')) return enviar();
      var x = e.target.closest('.tfc-p-x');
      if (x) { delete pedido.items[x.getAttribute('data-key')]; guardar(); pintarTodo(); return; }
      if (e.target.closest('.tfc-vaciar')) { pedido.items = {}; guardar(); pintarTodo(); return; }
      var op = e.target.closest('.tfc-elegir button');
      if (op) {
        var campo = op.parentNode.getAttribute('data-campo');
        pedido[campo] = op.textContent; guardar();
        $$('button', op.parentNode).forEach(function (b) { b.setAttribute('aria-pressed', String(b === op)); });
        if (campo === 'entrega') { $('[data-dir]', panel).hidden = pedido.entrega !== 'Envío a domicilio'; ayudaEntrega(); }
      }
    });
    panel.addEventListener('input', function (e) {
      var campo = e.target.getAttribute('data-campo');
      if (campo) { pedido[campo] = e.target.value; guardar(); }
    });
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
      if (q && visibles) { cat.classList.add('is-open'); $('.tfc-cat-btn', cat).setAttribute('aria-expanded', 'true'); }
    });
    $('.tfc-nada', sec).hidden = hay > 0;
  }

  // La página principal se arma con React: esperamos a que esté y nos sumamos.
  function iniciar() {
    if (montar()) {
      new MutationObserver(function () { if (!sec.isConnected || !document.getElementById('como-comprar') || sec.nextSibling !== document.getElementById('como-comprar')) montar(); })
        .observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
      if (location.hash === '#catalogo') setTimeout(function () { sec.scrollIntoView(); }, 200);
      return;
    }
    setTimeout(iniciar, 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
