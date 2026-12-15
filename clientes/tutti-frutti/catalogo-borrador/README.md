# Catálogo con precios · BORRADOR (no publicado)

Catálogo estilo Repollo para sumar a la landing: categorías desplegables, buscador, elegir por **kilos o unidades** (½, 1, 2, 3 kg / 1, 2, 3, 6 u / "Otra"), promos, etiqueta OFERTA, barra "Ver pedido", panel con envío/retiro, nombre, pago y aclaraciones, y mensaje armado por WhatsApp al 351-8197542.

- Va en la página entre "Verduras frescas" y "Comprar fresco nunca fue tan fácil" (`#catalogo`).
- Precios: se cargan en la lista `PRODUCTOS` de `catalogo.js` (`kg`, `unidad`, `promoKg`, `promoUnidad`, `oferta`). Sin precio → "Precio a consultar".
- Para publicar: copiar `catalogo.js` y `catalogo.css` a `landing/catalogo/` y sumar en `landing/index.html`, después del CSS:
  `<link rel="stylesheet" href="./catalogo/catalogo.css">` y `<script defer src="./catalogo/catalogo.js"></script>`.

**Estado:** esperando la imagen con los precios. No subir a Netlify hasta que Rocío dé el ok.
