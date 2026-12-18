/* ============================================================
   REPOLLO · Precios desde la planilla de Google
   Lee la planilla (planillaPrecios) antes de armar la página.
   Columnas: tipo, categoria, producto, precio, por, oferta, promo,
             disponible, peso unidad (g)
   - precio vacío      → "Precio a consultar"
   - disponible = NO   → no se muestra
   - Si la planilla no responde en unos segundos, se usan los precios
     de este archivo.
   ============================================================ */
window.cargarPreciosRepollo = function (listo) {
  var D = window.REPOLLO, hecho = false;
  function fin() { if (!hecho) { hecho = true; listo(); } }
  var link = D && D.planillaPrecios;
  if (!link || !window.fetch) return fin();

  // Acepta el link común de la planilla o uno ya publicado como CSV
  var id = (link.match(/\/spreadsheets\/d\/([\w-]+)/) || [])[1];
  var gid = (link.match(/[#&?]gid=(\d+)/) || [])[1];
  var url = /output=csv|out:csv/.test(link) || !id ? link :
    'https://docs.google.com/spreadsheets/d/' + id + '/gviz/tq?tqx=out:csv' + (gid ? '&gid=' + gid : '');

  setTimeout(fin, 4000);
  fetch(url, { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
    .then(function (t) { if (!hecho) { try { aplicar(leerCSV(t)); } catch (e) { console.warn('Planilla:', e); } } fin(); })
    .catch(function (e) { console.warn('No se pudo leer la planilla, uso los precios del archivo.', e); fin(); });

  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim(); }
  function num(s) { var d = String(s || '').replace(/[^\d]/g, ''); return d ? Number(d) : null; }
  function si(s) { return /^s[ií]/i.test(String(s || '').trim()); }
  function no(s) { return /^no\b/i.test(String(s || '').trim()); }

  function leerCSV(t) {
    var filas = [], fila = [], campo = '', q = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { campo += '"'; i++; } else q = false; } else campo += c; }
      else if (c === '"') q = true;
      else if (c === ',') { fila.push(campo); campo = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; fila.push(campo); filas.push(fila); fila = []; campo = ''; }
      else campo += c;
    }
    if (campo || fila.length) { fila.push(campo); filas.push(fila); }
    var cab = (filas.shift() || []).map(norm);
    function col(nombre) { for (var k = 0; k < cab.length; k++) if (cab[k].indexOf(nombre) === 0) return k; return -1; }
    var C = { tipo: col('tipo'), cat: col('categ'), prod: col('producto'), precio: col('precio'), por: col('por'),
      oferta: col('oferta'), promo: col('promo'), disp: col('disponible'), peso: col('peso') };
    if (C.prod < 0 || C.precio < 0) throw new Error('Faltan las columnas producto / precio');
    return filas.filter(function (f) { return f[C.prod] && f[C.prod].trim(); }).map(function (f) {
      function v(k) { return C[k] >= 0 ? (f[C[k]] || '').trim() : ''; }
      return { tipo: norm(v('tipo')), cat: v('cat'), prod: v('prod'), precio: num(v('precio')), por: norm(v('por')),
        oferta: v('oferta'), promo: v('promo'), disp: v('disp'), peso: num(v('peso')) };
    });
  }

  function unidad(por) {
    if (!por) return null;
    if (/^kg|kilo/.test(por)) return 'kg';
    if (/^100 ?g|^g100/.test(por)) return 'g100';
    if (/^unid/.test(por)) return 'unidad';
    if (/^maple|^x$/.test(por)) return 'x';
    if (/^paquete/.test(por)) return 'paquete';
    if (/^bolsa/.test(por)) return 'bolsa';
    if (/^bandeja/.test(por)) return 'bandeja';
    return null;
  }
  // "2 kg: 3900; 3 kg: 14000" · "2 u: 4000" · "2 x: 9000" → { 2: 3900, 3: 14000 }
  function promos(s) {
    var o = {}, hay = false;
    String(s || '').split(/[;\n]/).forEach(function (p) {
      var m = p.match(/(\d+)[^:\d]*:\s*\$?\s*([\d.,]+)/);
      if (m) { o[m[1]] = num(m[2]); hay = true; }
    });
    return hay ? o : null;
  }

  function aplicar(filas) {
    var prods = D.productos || [], usados = {};
    filas.forEach(function (f) {
      if (f.tipo && f.tipo !== 'producto') {
        var lista = /bols/.test(f.tipo) ? D.bolsones : /men/.test(f.tipo) ? D.menuDelDia : /ofert/.test(f.tipo) ? D.ofertas : null;
        if (!lista) return;
        for (var j = 0; j < lista.length; j++) {
          if (norm(lista[j].nombre) !== norm(f.prod)) continue;
          if (no(f.disp)) { lista.splice(j, 1); }
          else if (f.precio) lista[j].precio = f.precio;
          return;
        }
        return;
      }
      var p = null;
      for (var i = 0; i < prods.length; i++) if (!usados[i] && norm(prods[i].nombre) === norm(f.prod)) { p = prods[i]; usados[i] = 1; break; }
      if (!p) return;   // productos que la página no muestra: se ignoran
      if (no(f.disp)) { p._fuera = true; return; }
      if (f.precio) p.precio = f.precio; else { delete p.precio; delete p.promos; delete p.oferta; return; }
      var u = unidad(f.por); if (u) p.por = u;
      var pr = promos(f.promo); if (pr) p.promos = pr; else delete p.promos;
      if (si(f.oferta)) p.oferta = true; else if (no(f.oferta)) delete p.oferta;
      if (f.peso) p.pesoUnidad = f.peso;
    });
    D.productos = prods.filter(function (p) { return !p._fuera; });
    D._planilla = true;
  }
};
