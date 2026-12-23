# Catálogo con precios · BORRADOR (no publicado)

Catálogo estilo Repollo para la landing de Tutti Frutti. Precios cargados de las listas del 15/12/2026.

**Qué hace**
- **Bolsones con precio** (reemplazan las tarjetas de "Consultar"): Express $10.900, Frutas N° 1 $11.900, N° 2 $17.900, N° 3 $23.900, Completo $41.900. Cada uno con "Lo que trae", "Pedir ahora" (WhatsApp directo) y "Sumarle productos" (lo suma al pedido y lleva al catálogo). (El Bolsón Verduras no existe: se sacó.)
- **Catálogo "Armá tu pedido"** (después de los bolsones): buscador y pestañas fijas arriba (Lo más pedido, Frutas, Verduras, Hojas, Huevos y más). Cada producto tiene **+ / −** en la misma fila: + suma 1 kg (o 1 unidad), − resta ½ kg (o 1 kg si el ½ kg no conviene). Chip **kg / unid.** cuando el producto se vende de las dos formas; por unidad a precio aproximado si tiene `peso`.
- **Una sola barra abajo**: "Armá tu pedido" cuando está vacía, "Ver pedido · N productos · $X" + "Enviar" cuando hay productos. Se oculta el botón fijo original de la página.
- **½ kg** = mitad del kilo + $1.000 (como Repollo). Si así cuesta igual que el kilo (papa, cebolla, zapallito, cuzza, naranja de jugo, sandía), no se ofrece ½ kg.
- Promos (2 kg $3.000, 2 x $2.500…) y etiqueta OFERTA.
- **Pedido**: barra "Ver pedido" + panel con bolsones (+/−), envío (costo a confirmar) o retiro, dirección, nombre, pago (Efectivo / Transferencia / Mercado Pago o tarjeta), aclaraciones. Mensaje armado al 351-8197542.
- Los botones **"Hacé tu pedido"** y las fotos de frutas/verduras llevan al catálogo (la foto busca ese producto).

**Para cambiar precios:** listas `BOLSONES` y `PRODUCTOS` al principio de `catalogo.js`.

**Para publicar:** copiar `catalogo.js` y `catalogo.css` a `landing/catalogo/` y sumar en `landing/index.html`, después del CSS:
`<link rel="stylesheet" href="./catalogo/catalogo.css">` y `<script defer src="./catalogo/catalogo.js"></script>`.

**Estado:** dudas de la lista confirmadas (15/12). Fotos propias de los bolsones: pendientes. Esperando el ok de Rocío para publicar. No subir a Netlify antes.

**Vista previa privada:** https://claude.ai/artifact/WSRgcqoFhjNpsKfAL9QWiq (no es la página publicada).

## Rediseño y Especial Fiestas (21/12/2026, vista previa)
- **Precio de los bolsones:** precio grande en verde + "Ahorrás $X" al lado y "Suelto te sale ~~$Y~~" abajo. Sin cintas en la esquina. Las tarjetas ya no se estiran (sin huecos blancos).
- **Portada de Fiestas** (`FIESTAS.hasta` en `catalogo.js`, hasta el 6/1/2027 inclusive): esferas colgando, "Especial Fiestas", "Tu mesa de Fiestas, fresca y lista.", Papá Noel, botón "Elegí tu bolsón" y debajo Envíos · Retiro · WhatsApp. Se oculta la portada original; después de la fecha vuelve sola.
- **Bolsones de Fiestas:** lista `BOLSONES_FIESTAS` (vacía hasta que Rocío pase la lista). Salen primero, con "Edición limitada" y borde dorado.
- Imágenes de Fiestas en `fiestas/` (van en `images/fiestas/` de la página).

### 21/12/2026 · Estilo rojo elegido
- Portada roja con adornos con forma de frutas (naranja, frutilla, limón, cereza, kiwi, ananá) y Papá Noel con canasta de frutas (imágenes de Rocío, recortadas con rembg). Bolsones sobre crema, borde dorado, precio en rojo, "Pedir ahora" en verde. Cierre en rojo.
- Bolsones actualizados: Básico $14.900 (reemplaza Frutas N° 1), Frutas N° 2 $22.900 (con ananá y durazno), Combo Frutos Rojos $44.900 (nuevo). Express, N° 3 y Completo siguen igual.
- Tipografía en variables (`--font-display`, `--font-sans`, `--font-mano`), 3 opciones con `data-letra` en `<html>` (o `?letra=2` en la URL para probar). Comparación en `opciones-letra.jpg`.
- 21/12 (tarde): durante las Fiestas se muestran SOLO los 3 bolsones de Fiestas (`BOLSONES_FIESTAS`: Básico $14.900, Frutas N° 2 $22.900, Combo Frutos Rojos $44.900), en lista vertical (3 columnas en compu), con todo el contenido a la vista. Después del 6/1 vuelven los 5 de siempre con sus precios anteriores. Portada más compacta: Papá Noel a la derecha del título.
- 21/12: tarjetas de Fiestas con borde neón rojo, "Edición limitada" y precio con descuento (`antes` tachado + "% OFF"). Precios de referencia puestos: Básico $17.500, Frutas N° 2 $26.900, Combo $52.900 (a confirmar por el local). Envíos/Retiro/WhatsApp pasó a una cinta corrediza arriba de la portada. Botón "Elegí tu bolsón" flotando con luz neón.
- 21/12: versión más delicada: rojo más profundo (#b3262f → #7c1219), tarjetas sin borde (solo luz roja suave detrás), botón con luz dorada suave, etiquetas y % OFF más livianos.
- 21/12: animaciones sutiles en botones (brillo que cruza, flechita que empuja, toque/hover suaves, "Elegir" de la barra que respira). Se apagan con reducir movimiento.

## 21/12 · Estilo elegante (igual a los flyers v4)
- Portada clara (crema), títulos en verde, frase en cursiva naranja, botón verde oscuro.
- Cinta corrediza en verde con estrellitas doradas; encabezado legible sobre fondo claro.
- Papá Noel reemplazado por la foto del Combo Frutos Rojos en arco con filete dorado.
- Tarjetas blancas con borde dorado fino, foto en arco, precio en naranja, "Edición limitada" sutil.
- Cierre de la página en verde de la marca.
- Respaldo de la versión roja: `catalogo-v3-rojo.js` / `catalogo-v3-rojo.css`.
- 21/12: a pedido de Rocío se volvió a la versión roja (el estilo elegante no quedó). Flyers v4 sin los adornos colgando.
- 23/12: sumado **Bolsón Navideño Completo $48.900** (16 productos: remolacha, acelga, zapallito, tomate, 2 kg papa, cebolla, limón, zanahoria, pimiento rojo y verde, ajo, perejil, naranja, banana, manzana, melón). Sin precio "antes". Foto: `fiestas/bolson-navideno.webp` (generada por Rocío con IA, 23/12).
