# Catálogo con precios · BORRADOR (no publicado)

Catálogo estilo Repollo para la landing de Tutti Frutti. Precios cargados de las listas del 15/12/2026.

**Qué hace**
- **Bolsones con precio** (reemplazan las tarjetas de "Consultar"): Express $10.900, Frutas N° 1 $11.900, N° 2 $17.900, N° 3 $23.900, Completo $41.900. Cada uno con "Lo que trae", "Pedir ahora" (WhatsApp directo) y "Sumarle productos" (lo suma al pedido y lleva al catálogo). (El Bolsón Verduras no existe: se sacó.)
- **Catálogo "Armá tu pedido"** (entre "Verduras frescas" y "Comprar fresco…"): buscador; Frutas, Verduras, Hojas y aromáticas, Huevos/miel/jugos; elegir **Kilos o Unidades** (½, 1, 2, 3 kg / 1, 2, 3, 6 / "Otra"). Productos por kilo con `peso` se pueden pedir por unidad a precio aproximado.
- **½ kg** = mitad del kilo + $1.000 (como Repollo). Si así cuesta igual que el kilo (papa, cebolla, zapallito, cuzza, naranja de jugo, sandía), no se ofrece ½ kg.
- Promos (2 kg $3.000, 2 x $2.500…) y etiqueta OFERTA.
- **Pedido**: barra "Ver pedido" + panel con bolsones (+/−), envío (costo a confirmar) o retiro, dirección, nombre, pago (Efectivo / Transferencia / Mercado Pago o tarjeta), aclaraciones. Mensaje armado al 351-8197542.
- Los botones **"Hacé tu pedido"** y las fotos de frutas/verduras llevan al catálogo (la foto busca ese producto).

**Para cambiar precios:** listas `BOLSONES` y `PRODUCTOS` al principio de `catalogo.js`.

**Para publicar:** copiar `catalogo.js` y `catalogo.css` a `landing/catalogo/` y sumar en `landing/index.html`, después del CSS:
`<link rel="stylesheet" href="./catalogo/catalogo.css">` y `<script defer src="./catalogo/catalogo.js"></script>`.

**Estado:** dudas de la lista confirmadas (15/12). Fotos propias de los bolsones: pendientes. Esperando el ok de Rocío para publicar. No subir a Netlify antes.

**Vista previa privada:** https://claude.ai/artifact/WSRgcqoFhjNpsKfAL9QWiq (no es la página publicada).
