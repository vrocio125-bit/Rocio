# KAMA · Plantilla base de web de pedidos

Una web de pedidos por WhatsApp a partir de **dos archivos**: `config.json` (datos del negocio) y `productos.csv` (la carta).

Ejemplo publicado: https://kama-web.netlify.app/ejemplo/

## Nuevo cliente en 5 pasos
1. Copiá la carpeta `clientes/ejemplo` con el nombre del cliente (ej: `clientes/panaderia-lola`).
2. Completá `config.json` con lo que respondió en la ficha (https://kama-fichas.netlify.app/comida).
3. Cargá la carta en `productos.csv`. Lo más cómodo es una planilla de Google Sheets con las mismas columnas y después "Archivo › Descargar › CSV".
4. Poné las fotos en `fotos/`: horizontales, unos 720 × 540 px y menos de 150 KB cada una. La portada, unos 1600 px de ancho.
5. Corré `node build.cjs clientes/panaderia-lola` y publicá la carpeta `dist/<slug>/` en Netlify.

## config.json
| Campo | Qué es |
|---|---|
| `slug` | Nombre de la carpeta de salida, sin espacios |
| `ejemplo` | `true` muestra la cinta "Ejemplo hecho por KAMA" y la oculta de Google. **En clientes reales, `false`** |
| `negocio.tipo` | panaderia, pasteleria, cafeteria, pizzeria, hamburgueseria, heladeria o restaurante (para Google) |
| `negocio.whatsapp` | Solo números, con código de país. Ej: `34600000000`, `5493511234567` |
| `negocio.moneda` / `idioma` | `EUR` + `es-ES`, `USD` + `es-US`, `MXN` + `es-MX`, `ARS` + `es-AR`, `UYU` + `es-UY` |
| `negocio.trato` | `tu` o `vos` |
| `negocio.color` | Color de la marca, en hex. El texto de los botones se ajusta solo (blanco o negro) |
| `negocio.logo` | Ruta del logo (ej: `logo.png`, dentro de la carpeta del cliente). Vacío = iniciales |
| `negocio.url` | Dirección final de la web, terminada en `/`. Sirve para Google y para la vista previa en WhatsApp |
| `horarios` | Por día: `"8:00-14:00, 17:00-20:30"` o `"cerrado"`. `zona` es la zona horaria (ej: `Europe/Madrid`, `America/Argentina/Cordoba`) |
| `horarios.pedidosFueraDeHorario` | `true` deja pedir con el local cerrado, con un aviso |
| `entrega` | `retiro`, `envio`, `zonas` (nombre y costo), `gratisDesde`, `minimoEnvio`, `programar` (dejar elegir día y hora) |
| `pagos` | Lista de formas de pago |
| `aviso` | Franja arriba de la carta (promos, feriados). Vacío = no se muestra |
| `legal` | **Obligatorio en España.** `titular`, `nif`, `domicilio`, `email`, `registro` (si es sociedad) y `preciosConIVA`. Genera `legal.html` con aviso legal, privacidad y cookies, links en el pie y una nota de privacidad en el carrito |
| `textos` | Para cambiar cualquier texto. Ej: `"retiro": "Recoger en tienda"`, `"agregar": "Añadir"` |

## productos.csv
Columnas: `categoria, nombre, descripcion, precio, foto, opciones, etiqueta, destacado, disponible`

- **precio:** número. Sirve `4.5` o `4,5`.
- **foto:** nombre del archivo en `fotos/`. Vacío = iniciales del negocio.
- **opciones:** grupos separados por `;`.
  - Ejemplo: `Tamaño: Chica, Grande (+4); Extras (varios): Crema (+1.5), Nueces (+2)`
  - En un grupo normal el cliente elige una opción; la primera queda marcada.
  - Con `(varios)` puede elegir varias o ninguna.
  - `(+n)` suma n al precio.
- **etiqueta:** cartelito sobre la foto (`Nuevo`, `Sin gluten`, `Por encargo 48 h`).
- **destacado:** `si` lo muestra en "Los más pedidos".
- **disponible:** `no` lo muestra como "Agotado".

## Qué hace la web
- **Estado del local:** muestra si está abierto o cerrado según el horario y la zona horaria del negocio.
- **Carta:**
  - Categorías fijas arriba y buscador.
  - Fichas de producto con opciones, cantidad y aclaración.
- **Carrito:** se guarda aunque cierren la página.
- **Pedido:**
  - Retiro o envío por zonas, con envío gratis desde un monto y pedido mínimo.
  - Día y hora, forma de pago y notas.
  - Recuerda el nombre y la dirección para la próxima vez.
- **Mensaje de WhatsApp ordenado:** productos, opciones, total, entrega, pago y número de pedido.
- **Google y vista previa:** la carta va escrita en la página, con datos estructurados del negocio (horarios, dirección) y vista previa al compartir.
- **Pie de página:** "Web hecha por KAMA", con link a la landing.

## Legal (España)
- El texto legal es un **modelo de base** pensado para estas webs: no guardan datos en servidores, no usan cookies de seguimiento y las fuentes van dentro de la web. Pedile al cliente que lo revise con su gestoría.
- Si el cliente agrega Google Analytics, píxel de Meta u otro servicio externo, hay que sumar un banner de consentimiento y actualizar la política de cookies.

## Fotos del ejemplo
Las fotos de `clientes/ejemplo` son de Pexels (licencia libre, uso comercial permitido). En clientes reales van sus propias fotos.
