
  /* ---------- Fiestas: portada roja y bolsones navideños ---------- */
  if (enFiestas) (function () {
    var hero = $('#inicio'), txt = $('.hero-txt', hero), h1 = $('h1', txt);
    var star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"/></svg>';
    h1.innerHTML = esc(F.titulo) + ' <em>' + esc(F.tituloCursiva) + '</em>';
    h1.insertAdjacentHTML('beforebegin', '<p class="fx-eyebrow">' + star + 'Especial Fiestas</p>');
    h1.insertAdjacentHTML('afterend',
      '<p class="fx-lead">' + F.bajada + '</p>' +
      '<div class="fx-ctas"><a class="btn btn-amarillo btn-lg" href="#bolsones">Elegí tu bolsón<span class="btn-ico">' + ico('arrow-right') + '</span></a></div>' +
      '<p class="fx-chiquito">¿Algo suelto? Elegí por categoría</p>');

    // Esferas colgando de un hilo dorado
    function guirnalda() {
      var cols = [['#FF6B5E', '#C81E1E', '#7E0A0E'], ['#FFF0B0', '#E3AE2A', '#8A5A00'], ['#FF6B5E', '#C81E1E', '#7E0A0E'], ['#FFFFFF', '#E9E4D6', '#A79E86']];
      var s = '<svg viewBox="0 0 1200 130" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>';
      cols.forEach(function (c, i) { s += '<radialGradient id="fxb' + i + '" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".55" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient>'; });
      s += '</defs><path d="M-10 6 Q 150 46 300 10 T 600 10 T 900 10 T 1210 6" fill="none" stroke="#E3AE2A" stroke-width="2.5"/>';
      for (var i = 0; i < 14; i++) {
        var x = 40 + i * 86, base = 8 + Math.abs(Math.sin(x / 300 * Math.PI)) * 30, largo = 12 + (i % 3) * 14, r = 11 + (i % 2) * 6;
        s += '<g class="fx-balanceo" style="animation-delay:' + (-i * .45) + 's;transform-origin:' + x + 'px ' + base + 'px">' +
          '<line x1="' + x + '" y1="' + base + '" x2="' + x + '" y2="' + (base + largo) + '" stroke="#E3AE2A" stroke-width="1.5"/>' +
          '<rect x="' + (x - 4) + '" y="' + (base + largo - 2) + '" width="8" height="6" rx="1.5" fill="#E3AE2A"/>' +
          '<circle cx="' + x + '" cy="' + (base + largo + 4 + r) + '" r="' + r + '" fill="url(#fxb' + (i % 4) + ')"/>' +
          '<ellipse cx="' + (x - r * .35) + '" cy="' + (base + largo + 4 + r * .6) + '" rx="' + (r * .25) + '" ry="' + (r * .16) + '" fill="#fff" opacity=".7"/></g>';
      }
      return '<div class="fx-guirnalda">' + s + '</svg></div>';
    }
    hero.insertAdjacentHTML('afterbegin', guirnalda());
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

    // Moño y acebo en cada bolsón
    var mono = '<svg class="fx-mono" viewBox="0 0 74 60" aria-hidden="true">' +
      '<path d="M37 30 C 22 8, 2 10, 6 26 C 9 38, 26 36, 37 30Z" fill="#C81E1E" stroke="#F6D36B" stroke-width="2"/>' +
      '<path d="M37 30 C 52 8, 72 10, 68 26 C 65 38, 48 36, 37 30Z" fill="#C81E1E" stroke="#F6D36B" stroke-width="2"/>' +
      '<path d="M33 32 L 22 56 L 30 52 L 34 58 L 37 34Z" fill="#A5161A" stroke="#F6D36B" stroke-width="1.6"/>' +
      '<path d="M41 32 L 52 56 L 44 52 L 40 58 L 37 34Z" fill="#A5161A" stroke="#F6D36B" stroke-width="1.6"/>' +
      '<path d="M14 22 C 20 18, 28 22, 33 28" fill="none" stroke="#8E0F14" stroke-width="2" opacity=".5"/>' +
      '<path d="M60 22 C 54 18, 46 22, 41 28" fill="none" stroke="#8E0F14" stroke-width="2" opacity=".5"/>' +
      '<circle cx="37" cy="30" r="7" fill="#D9A21B" stroke="#F6D36B" stroke-width="1.6"/></svg>';
    var acebo = '<svg class="fx-acebo" viewBox="0 0 70 40" aria-hidden="true">' +
      '<path d="M35 22 C 26 6, 12 10, 4 4 C 8 12, 4 18, 10 20 C 6 24, 12 30, 18 26 C 20 32, 28 30, 35 22Z" fill="#1E7B3A" stroke="#0E4D24" stroke-width="1.2"/>' +
      '<path d="M35 22 C 44 6, 58 10, 66 4 C 62 12, 66 18, 60 20 C 64 24, 58 30, 52 26 C 50 32, 42 30, 35 22Z" fill="#2FA352" stroke="#0E4D24" stroke-width="1.2"/>' +
      '<circle cx="31" cy="25" r="5" fill="#D21F1F"/><circle cx="39" cy="25" r="5" fill="#E8352B"/><circle cx="35" cy="31" r="5" fill="#B8161A"/>' +
      '<circle cx="29.5" cy="23.5" r="1.4" fill="#fff" opacity=".7"/><circle cx="37.5" cy="23.5" r="1.4" fill="#fff" opacity=".7"/></svg>';
    $$('.bolson-card', sec).forEach(function (c) {
      var m = $('.bolson-media', c); if (m) m.insertAdjacentHTML('beforeend', mono + acebo);
    });
  })();
