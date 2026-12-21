  // Fiestas: ¿está activa? se muestran los bolsones de Fiestas (y, si no es soloFiestas, los de siempre después).
  var F = D.fiestas, enFiestas = !!(F && F.hasta && new Date() <= new Date(F.hasta + 'T23:59:59'));
  if (enFiestas) {
    document.documentElement.classList.add('es-fiestas');
    var fxPorId = {}; bolsones.forEach(function (b) { fxPorId[b.id] = b; });
    var fxNuevos = (F.bolsones || []).map(function (b) {
      var base = fxPorId[b.fotoDe] || {};
      return Object.assign({ foto: base.foto, fondo: base.fondo }, b, { precio: b.precio || 0, sinPrecio: !b.precio, edicion: true });
    });
    var fxQuedan = F.soloFiestas ? [] : bolsones.filter(function (b) { return (F.reemplaza || []).indexOf(b.id) < 0; });
    fxQuedan.forEach(function (b) { b.destacado = false; });
    bolsones.splice.apply(bolsones, [0, bolsones.length].concat(fxNuevos, fxQuedan));
  }
