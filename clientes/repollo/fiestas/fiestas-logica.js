
  /* ---------- Fiestas: portada de bolsones ---------- */
  (function () {
    var F = D.fiestas;
    if (!F || !F.hasta || new Date() > new Date(F.hasta + 'T23:59:59')) return;
    document.documentElement.classList.add('es-fiestas');
    var hero = $('#inicio'), txt = $('.hero-txt', hero), h1 = $('h1', txt);
    var star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"/></svg>';
    h1.innerHTML = esc(F.titulo) + ' <em>' + esc(F.tituloCursiva) + '</em>';
    h1.insertAdjacentHTML('beforebegin', '<p class="fx-eyebrow">' + star + 'Especial Fiestas</p>');
    var orden = [estrella].concat(resto).filter(Boolean);
    h1.insertAdjacentHTML('afterend',
      '<p class="fx-lead">' + F.bajada + '</p>' +
      '<div class="fx-bols" role="list" aria-label="Bolsones">' + orden.map(function (b, i) {
        return '<button type="button" role="listitem" class="fx-bol' + (i === 0 ? ' is-star' : '') + '" data-fx-bolson="' + esc(b.id) + '">' +
          '<span class="fx-bol-foto">' + (b.foto ? '<img src="' + b.foto + '" alt="" loading="' + (i < 2 ? 'eager' : 'lazy') + '">' : '') +
            (i === 0 ? '<span class="fx-bol-tag">El favorito</span>' : '') + '</span>' +
          '<span class="fx-bol-txt"><b>' + esc(b.nombre) + '</b><small>' + plural(b.contenido.length, 'producto', 'productos') + ' · Envío gratis</small>' +
            '<span class="fx-bol-pie"><strong>' + precio(b.precio) + '</strong><span>' + ico('arrow-right') + '</span></span></span>' +
        '</button>';
      }).join('') + '</div>' +
      '<div class="fx-ctas"><a class="btn btn-rojo btn-lg" href="#bolsones">Elegí tu bolsón<span class="btn-ico">' + ico('arrow-right') + '</span></a></div>' +
      '<p class="fx-chiquito">¿Algo suelto? Elegí por categoría</p>');
    var d = document.createElement('div'); d.className = 'fx-destellos'; d.setAttribute('aria-hidden', 'true');
    [['6%', '22%', 22, 'var(--amarillo-3)'], ['88%', '14%', 18, 'var(--rojo)'], ['92%', '46%', 14, 'var(--verde-2)'], ['4%', '58%', 14, 'var(--rojo)'], ['70%', '6%', 12, 'var(--verde-2)']]
      .forEach(function (p) { d.insertAdjacentHTML('beforeend', star.replace('<svg ', '<svg style="left:' + p[0] + ';top:' + p[1] + ';width:' + p[2] + 'px;height:' + p[2] + 'px;color:' + p[3] + '" ')); });
    hero.appendChild(d);
    $('.fx-bols', hero).addEventListener('click', function (e) {
      var b = e.target.closest('[data-fx-bolson]'); if (!b) return;
      var card = document.getElementById('bolson-' + b.getAttribute('data-fx-bolson')); if (!card) return;
      var c = card.closest('.carrusel');
      if (c) c.scrollTo({ left: card.offsetLeft - (c.clientWidth - card.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
      card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  })();
