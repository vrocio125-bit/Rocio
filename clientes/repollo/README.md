# Repollo · Verdulería y Pollería (La Calera)

- **Tipo:** cliente real (dio testimonio, se usa como caso en KAMA).
- **WhatsApp del negocio en la página:** 351 806-4617 · Envío gratis.
- **Dominio publicado:** https://repollo-lacalera.netlify.app/

## Links
| Qué | Link |
|---|---|
| Página actual (Repollo La Calera) | https://claude.ai/artifact/NyHC1Z8TFXFR39fX7XGmg1 |
| Versión anterior (Verdulería y Pollería) | https://claude.ai/artifact/DAcz2wo4pANdwV5RXpcgpS |
| Repollo Express | https://claude.ai/artifact/54Cn5rmBA8b1vuMm8GCV5D |
| Repollo Express · Modelo de negocio | https://claude.ai/artifact/Eofhv12zLdEYJJwQxur49a |

## Precios de productos
La lista completa está en [`precios-repollo.csv`](precios-repollo.csv) (sacada de la página publicada el 4/12/2026): 5 bolsones, verduras, hojas, frutas, pollo, rebozados, pastas, huevos, condimentos y leña/carbón, con promos (ej. "2 x $3.000").
Para actualizar precios: editar la lista y pedir que se republique la página y el sitio en Netlify.

## Pendientes
- [ ] Revisar y actualizar la lista de precios (ver CSV).

## Precios desde Google Sheets (en prueba)
- Planilla: https://docs.google.com/spreadsheets/d/1KnaimcHZtiM_HVcuYjwi9cmqwCZJ4Yfy7HBpqIQDy6c/edit (compartida con el vínculo, Lector).
- Código: [`precios-planilla.js`](precios-planilla.js). Va en un `<script>` justo antes de la lógica de la página y se activa poniendo el link en `planillaPrecios`.
- Actualiza precio, unidad, promo, oferta, peso y "disponible" de lo que la página ya muestra. Pollo, rebozados, pastas y menú del día se sacaron de la planilla (la página es solo verdulería y frutería).
- Si la planilla no responde en 4 segundos, la página usa los precios del archivo.
- Vista previa: https://claude.ai/artifact/S8nbn6tv46oFRMVUcM383t (la página publicada todavía no está conectada).

## Fiestas (en vista previa)
- Portada roja, cinta dorada y bolsones navideños (moño y acebo; el Completo se muestra como "Bolsón de Fiestas"): https://claude.ai/artifact/V7LVXs817CcaNTqPNsRZuL
- Código en [`fiestas/`](fiestas/): CSS, bloque `fiestas` de los datos (textos y fecha `hasta`) y lógica.
- Se apaga solo después del 6/1/2027: vuelve la portada "¿Qué pedimos hoy?" y la cinta de siempre.
- Cinta: con varias frases se pone una sola vez por tramo (`frase` en vez de `frase + frase + frase`); una tira muy larga el iPhone no la dibuja.
- Todavía no está en la página publicada ni en Netlify.

### Fotos de Fiestas (esferas, moño, Papá Noel)
- Las imágenes las generó Rocío; venían con fondo blanco y se recortaron con `rembg` (modelo isnet-general-use).
- Recortes en PNG transparente en `fiestas/fotos/`. En la página van como WebP embebido en `fiestas/fiestas-img.js` (`var FXI`).
- La guirnalda usa las esferas reales colgando de la cinta; el moño de cada bolsón es la foto; Papá Noel aparece arriba a la derecha en el celular y en lugar de la foto de Jesús en la compu.
- `fiestas/build.py` arma la página: inserta css, datos, previo, cinta, `fiestas-img.js` + `fiestas-logica.js` en el HTML actual.
- Portada compacta (pedido de Rocío): cinta blanca y finita (30px), sin bajada bajo el título, Papá Noel al lado del título en el celular, esferas chicas en la portada y sin guirnalda ni copete extra en "Bolsones" en el celular, para que el Bolsón de Fiestas asome en la primera pantalla.
- Celular: la portada ocupa toda la primera pantalla (min-height 100svh), con aire entre las esferas y "Especial Fiestas", texto más abajo y Papá Noel más grande (160px) al lado del título. (La versión "limpia" sin categorías se probó y se descartó.)
- Celular: guirnalda propia de 6 esferas enteras y parejas (`.fx-guirnalda-movil`); sin categorías en la portada (también en la compu); la portada mide la pantalla menos 80px.
- Tarjetas de bolsones en Fiestas: sin cintas de esquina ("Para arrancar", "Edición Fiestas", etc.), moño en la zona del precio, arriba a la derecha sobre "Envío gratis" y borde de neón dorado (box-shadow con resplandor). La tarjeta pasa a `overflow: visible` y la foto redondea sus propias esquinas.
- Bolsones de Fiestas (en `fiestas.bolsones`, etiqueta "Edición limitada"): Completo Navidad $39.999, Ensalada de Fruta $32.900, Clericó (precio a confirmar: muestra "Consultar precio" por WhatsApp y no se puede sumar al pedido). Van primero, todos juntos con los de siempre en una sola tira ("Todos los bolsones"); el Bolsón Completo de siempre no se muestra en Fiestas (`reemplaza`). Fotos prestadas (`fotoDe`) hasta tener las propias. El moño se reemplazó por un 🎁 chico junto al precio.
- En Fiestas se muestran SOLO los 3 bolsones de edición limitada (`soloFiestas: true`); debajo, link "¿Otra cosa? Armá tu pedido de la lista →" (#pedido). Sin acebo ni 🎁 en las tarjetas.
- Fotos propias de los bolsones de Fiestas (generadas por Rocío): `fiestas/fotos/completo-navidad.jpg`, `ensalada-fruta.jpg`, `clerico.jpg`. En la página van como WebP en `FXI['foto-<id>']`; las tarjetas de Fiestas usan proporción 16:10 para mostrarlas enteras.
- Clericó: $30.900. Fotos de los bolsones de Fiestas con +22% de color, +8% de contraste y nitidez suave, a 1200px (los originales quedan como `*-original.jpg`). En Fiestas las tarjetas del costado del carrusel no se atenúan (opacity 1).

## Sitio de Netlify con Fiestas (listo, sin publicar)
- El sitio de Netlify sale de la rama `claude/repollo-landing-page-no35ll` (carpeta `repollo/`, varios archivos), no del HTML del artifact.
- [`netlify-fiestas/`](netlify-fiestas/) es esa carpeta con Fiestas ya sumado: CSS al final de `styles.css`, datos en `datos.js`, lógica en `app.js` y las fotos en `assets/fiestas/` (archivos, no embebidas).
- Probado: 3 bolsones de Fiestas, pedido por WhatsApp con el precio y vuelta sola a la portada de siempre después del 6/1/2027.
- 21/12/2026: Netlify rechazó la publicación con "Account credit usage exceeded". Hay que cargar créditos en la cuenta de Netlify y volver a publicar esta carpeta (zip por API al sitio 4c262bc0-b394-42f1-bd82-8b3a9f7084d9).
