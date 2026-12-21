  // Fiestas: ¿está activa? El bolsón destacado pasa a ser el Bolsón de Fiestas.
  var F = D.fiestas, enFiestas = !!(F && F.hasta && new Date() <= new Date(F.hasta + 'T23:59:59'));
  if (enFiestas) {
    document.documentElement.classList.add('es-fiestas');
    var bf = bolsones.filter(function (b) { return b.destacado; })[0] || bolsones[0];
    if (bf && F.bolsonFiestas) { bf.nombre = F.bolsonFiestas; bf.etiqueta = F.etiquetaFiestas || bf.etiqueta; bf.color = 'rojo'; }
  }
