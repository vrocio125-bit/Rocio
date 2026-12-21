
  /* ---------- Fiestas: portada roja y bolsones navideños ---------- */
  if (enFiestas) (function () {
    // Todos los bolsones juntos en una sola tira (sin tarjeta destacada aparte)
    resto = bolsones.slice();
    $('#bolson-estrella').innerHTML = '';
    carrusel.innerHTML = resto.map(function (b, i) { return tarjetaHTML(b, 'bolson', i, false); }).join('');
    var hm = $('.carrusel-head .h-mini'); if (hm) hm.textContent = 'Todos los bolsones';
    resto.forEach(function (b) {
      var c = $('#bolson-' + b.id); if (!c) return;
      if (b.edicion) $('h3', c).insertAdjacentHTML('beforebegin', '<span class="fx-edicion">✦ Edición limitada</span>');
      if (b.sinPrecio) {
        $('.precio-row', c).innerHTML = '<p class="precio fx-consultar">Precio a confirmar<small>Consultanos por WhatsApp</small></p>';
        var bt = $('.pedir-uno', c);
        bt.classList.remove('pedir-uno');
        bt.href = waLink('¡Hola! 🎄 Quiero consultar el precio del *' + b.nombre + '*.');
        bt.firstChild.textContent = 'Consultar precio';
        var su = $('[data-sumar]', c); if (su) su.remove();
      }
    });
    var hero = $('#inicio'), txt = $('.hero-txt', hero), h1 = $('h1', txt);
    var star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"/></svg>';
    h1.innerHTML = esc(F.titulo) + ' <em>' + esc(F.tituloCursiva) + '</em>';
    h1.insertAdjacentHTML('beforebegin', '<p class="fx-eyebrow">' + star + 'Especial Fiestas</p>');
    h1.insertAdjacentHTML('afterend',
      '<div class="fx-ctas"><a class="btn btn-amarillo btn-lg" href="#bolsones">Elegí tu bolsón<span class="btn-ico">' + ico('arrow-right') + '</span></a></div>' +
      '<p class="fx-chiquito">¿Algo suelto? Elegí por categoría</p>');

    // Esferas reales colgando de la cinta (fotos recortadas)
    function guirnalda() {
      var prop = [2.89, 3.575, 2.68, 2.825, 3.667, 2.733], anchos = [46, 34, 50, 46, 34, 50];
      var bajos = [70, 98, 60, 90, 74, 104, 66, 94, 80, 58, 100, 72, 88, 62, 96, 76];
      // En la portada del celular cuelgan cortitas (ver CSS: .fx-guirnalda.fx-corta)
      var s = '';
      for (var i = 0; i < 16; i++) {
        var k = i % 6, w = anchos[k], h = Math.round(w * prop[k]);
        s += '<img class="fx-balanceo" src="' + FXI['b' + k] + '" alt="" style="--i:' + i + ';width:' + w + 'px;top:' + (bajos[i] - h) + 'px;animation-delay:' + (-i * .45) + 's">';
      }
      return '<div class="fx-guirnalda" aria-hidden="true">' + s + '</div>';
    }
    hero.insertAdjacentHTML('afterbegin', guirnalda().replace('fx-guirnalda', 'fx-guirnalda fx-corta'));
    // Celular: 6 esferas parejas a lo ancho, enteras y a distintas alturas
    (function () {
      var prop = [2.89, 3.575, 2.68, 2.825, 3.667, 2.733], anchos = [40, 30, 44, 40, 30, 44], bajos = [84, 112, 72, 104, 88, 118], s = '';
      for (var i = 0; i < 6; i++) {
        var w = anchos[i], h = Math.round(w * prop[i]);
        s += '<img class="fx-balanceo" src="' + FXI['b' + i] + '" alt="" style="left:' + ((i + .5) / 6 * 100).toFixed(2) + '%;margin-left:' + (-w / 2) + 'px;width:' + w + 'px;top:' + (bajos[i] - h) + 'px;animation-delay:' + (-i * .6) + 's">';
      }
      hero.insertAdjacentHTML('afterbegin', '<div class="fx-guirnalda-movil" aria-hidden="true">' + s + '</div>');
    })();
    // Papá Noel: al lado del título en el celular, en lugar de la foto en la compu
    txt.insertAdjacentHTML('afterbegin', '<img class="fx-santa" src="' + FXI.santa + '" alt="">');
    var av = $('.hero-avatar img', hero); if (av) { av.src = FXI.santa; av.parentNode.classList.add('fx-santa-grande'); }
    var d = document.createElement('div'); d.className = 'fx-destellos'; d.setAttribute('aria-hidden', 'true');
    [['88%', '30%', 22], ['93%', '52%', 14], ['76%', '62%', 12], ['4%', '82%', 14], ['60%', '88%', 16], ['50%', '24%', 10]]
      .forEach(function (p) { d.insertAdjacentHTML('beforeend', star.replace('<svg ', '<svg style="left:' + p[0] + ';top:' + p[1] + ';width:' + p[2] + 'px;height:' + p[2] + 'px" ')); });
    hero.appendChild(d);

    // Sección de bolsones
    var sec = $('#bolsones');
    $('.eyebrow', sec).textContent = 'Bolsones de Fiestas';
    $('#t-bolsones').innerHTML = 'Bolsones para <em>tus Fiestas</em>';
    $('.sec-lead', sec).textContent = 'Armados y listos para la mesa de Navidad y Año Nuevo.';
    sec.insertAdjacentHTML('afterbegin', guirnalda());

    // Regalito y acebo en cada bolsón
    var mono = '<span class="fx-regalo" aria-hidden="true">🎁</span>';
    var acebo = '<svg class="fx-acebo" viewBox="0 0 70 40" aria-hidden="true">' +
      '<path d="M35 22 C 26 6, 12 10, 4 4 C 8 12, 4 18, 10 20 C 6 24, 12 30, 18 26 C 20 32, 28 30, 35 22Z" fill="#1E7B3A" stroke="#0E4D24" stroke-width="1.2"/>' +
      '<path d="M35 22 C 44 6, 58 10, 66 4 C 62 12, 66 18, 60 20 C 64 24, 58 30, 52 26 C 50 32, 42 30, 35 22Z" fill="#2FA352" stroke="#0E4D24" stroke-width="1.2"/>' +
      '<circle cx="31" cy="25" r="5" fill="#D21F1F"/><circle cx="39" cy="25" r="5" fill="#E8352B"/><circle cx="35" cy="31" r="5" fill="#B8161A"/>' +
      '<circle cx="29.5" cy="23.5" r="1.4" fill="#fff" opacity=".7"/><circle cx="37.5" cy="23.5" r="1.4" fill="#fff" opacity=".7"/></svg>';
    $$('.bolson-card', sec).forEach(function (c) {
      var m = $('.bolson-media', c); if (m) m.insertAdjacentHTML('beforeend', acebo);
      var pr = $('.precio-row', c); if (pr && !pr.querySelector('.fx-consultar')) pr.insertAdjacentHTML('beforeend', mono); // 🎁 junto al precio
    });
  })();
