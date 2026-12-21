import sys
d='./'; H=open(d+'actual.html').read()
css=open(d+'fiestas.css').read(); i=H.rindex('</style>'); H=H[:i]+css+H[i:]
def after(H,mark,txt):
    i=H.index(mark)+len(mark); j=H.index('\n',i)+1; return H[:j]+txt+H[j:]
H=after(H,'palabraClaveBolson: "BOLSÓN",',open(d+'fiestas-datos.js').read())
H=after(H,'var bolsones = D.bolsones || [];',open(d+'fiestas-previo.js').read())
old="""  var frase = '<span>Envíos a todas las zonas de La Calera <b>gratis</b></span>';
  var tramo = '<span class="cinta-tramo" aria-hidden="true">' + frase + frase + frase + '</span>';
  $('#cinta').innerHTML = tramo + tramo;
"""
new="""  var frase = enFiestas && F.cinta && F.cinta.length
    ? F.cinta.map(function (t) { return '<span>' + t + '<i>✦</i></span>'; }).join('')
    : '<span>Envíos a todas las zonas de La Calera <b>gratis</b></span>';
  // Con varias frases va una sola vez por tramo: una tira muy larga el iPhone no la dibuja.
  var tramo = '<span class="cinta-tramo" aria-hidden="true">' + (enFiestas && F.cinta && F.cinta.length > 1 ? frase : frase + frase + frase) + '</span>';
  $('#cinta').innerHTML = tramo + tramo;
  if (enFiestas) $('.cinta').setAttribute('aria-label', 'Pedí tu bolsón para las Fiestas. Envíos gratis a toda La Calera.');
"""
assert old in H; H=H.replace(old,new)
H=after(H,"carrusel.innerHTML = resto.map",open(d+'fiestas-img.js').read()+open(d+'fiestas-logica.js').read())
open(d+'nuevo.html','w').write(H)
