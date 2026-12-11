// Página legal (aviso legal, privacidad y cookies) para webs de pedidos en España.
// Modelo de base: revisar con la gestoría o asesoría del cliente antes de publicar.
module.exports = ({ cfg, N, e, wa, color, on, fonts }) => {
  const L = cfg.legal, nom = e(N.nombre), tit = e(L.titular || N.nombre);
  const iva = L.preciosConIVA === false ? "Los precios no incluyen IVA, que se suma al confirmar el pedido." : "Los precios incluyen IVA.";
  const fila = (k, v) => v ? `<tr><th>${k}</th><td>${e(v)}</td></tr>` : "";
  const hoy = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Aviso legal, privacidad y cookies · ${nom}</title><meta name="robots" content="noindex">
<style>${fonts}
:root{--brand:${color};--on:${on};--ink:#14100D;--mut:#5A4E45;--line:#E9E0D5;color-scheme:light}
*{box-sizing:border-box}body{margin:0;background:#FBF8F4;color:var(--ink);font:16px/1.65 "DM Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.w{max-width:760px;margin:0 auto;padding:28px 20px 60px}
a{color:var(--brand);font-weight:700}
.back{display:inline-block;margin-bottom:18px;text-decoration:none}
h1,h2{font-family:"DM Serif Display",Georgia,serif;font-weight:400;line-height:1.1}
h1{font-size:2.4rem;margin:0 0 6px}h2{font-size:1.8rem;margin:40px 0 10px;padding-top:10px;border-top:1px solid var(--line)}
h3{font-size:1.05rem;margin:22px 0 4px}p,li{color:#2c241f}
table{border-collapse:collapse;width:100%;margin:10px 0}th{text-align:left;padding:6px 12px 6px 0;white-space:nowrap;vertical-align:top;font-weight:500}td{padding:6px 0;color:var(--mut)}
nav{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 0}nav a{background:var(--brand);color:var(--on);text-decoration:none;border-radius:99px;padding:6px 14px;font-size:.9rem}
.upd{color:var(--mut);font-size:.9rem}
</style></head><body><div class="w">
<a class="back" href="./">← Volver a ${nom}</a>
<h1>Información legal</h1><p class="upd">Última actualización: ${hoy}</p>
<nav><a href="#aviso">Aviso legal</a><a href="#privacidad">Privacidad</a><a href="#cookies">Cookies</a></nav>

<h2 id="aviso">Aviso legal</h2>
<p>En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), estos son los datos del titular de esta web:</p>
<table>${fila("Titular", L.titular || N.nombre)}${fila("Nombre comercial", N.nombre)}${fila("NIF / CIF", L.nif)}${fila("Domicilio", L.domicilio || N.direccion)}${fila("Email", L.email)}${fila("Teléfono / WhatsApp", "+" + wa)}${fila("Datos registrales", L.registro)}</table>
<h3>Para qué sirve esta web</h3>
<p>Desde esta web puedes consultar la carta de ${nom} y preparar un pedido que se envía por WhatsApp. El pedido queda confirmado cuando ${nom} te responde por WhatsApp con la disponibilidad, el importe final y la forma de pago.</p>
<h3>Precios</h3>
<p>${iva} Pueden cambiar sin previo aviso; en cada pedido se aplica el precio que se te confirma por WhatsApp.</p>
<h3>Alérgenos</h3>
<p>Si tienes alguna alergia o intolerancia alimentaria, consúltanos antes de hacer el pedido y te informamos de los alérgenos de cada producto.</p>
<h3>Propiedad intelectual</h3>
<p>Los textos, fotografías, logotipos y diseño de esta web pertenecen a ${tit} o se utilizan con autorización. No se pueden copiar ni reutilizar sin permiso.</p>
<h3>Responsabilidad</h3>
<p>${tit} procura que la información de la web sea correcta y esté actualizada, pero no se hace responsable de errores puntuales ni de interrupciones del servicio ajenas a su control.</p>

<h2 id="privacidad">Política de privacidad</h2>
<h3>Responsable</h3>
<p>${tit}${L.nif ? ", NIF " + e(L.nif) : ""}${(L.domicilio || N.direccion) ? ", " + e(L.domicilio || N.direccion) : ""}. Contacto: ${L.email ? `<a href="mailto:${e(L.email)}">${e(L.email)}</a>` : "+" + wa}.</p>
<h3>Qué datos tratamos</h3>
<p>Los que escribes al preparar un pedido (nombre, dirección de entrega, día y hora, forma de pago y notas) y tu número de WhatsApp cuando nos envías el mensaje.</p>
<h3>Cómo nos llegan</h3>
<p>Esta web no guarda tus datos en ningún servidor. Al tocar "Enviar pedido por WhatsApp" se abre WhatsApp con el mensaje ya escrito, y eres tú quien decide enviarlo. Para que no tengas que escribirlos otra vez, tu nombre y tu dirección se guardan solo en tu propio navegador.</p>
<h3>Para qué los usamos</h3>
<p>Para preparar y entregar tu pedido y para hablar contigo sobre él. No los usamos para enviarte publicidad.</p>
<h3>Base legal</h3>
<p>La ejecución del pedido que nos solicitas (artículo 6.1.b del Reglamento General de Protección de Datos).</p>
<h3>Cuánto tiempo los guardamos</h3>
<p>El tiempo necesario para gestionar el pedido y, después, el que exijan las obligaciones contables y fiscales.</p>
<h3>Con quién se comparten</h3>
<p>No cedemos tus datos a terceros, salvo obligación legal. La conversación se realiza a través de WhatsApp (Meta Platforms Ireland Ltd.), según sus propias condiciones. La web está alojada en Netlify, Inc., que puede registrar datos técnicos de conexión, como la dirección IP, por motivos de seguridad.</p>
<h3>Tus derechos</h3>
<p>Puedes pedir el acceso, la rectificación, la supresión, la oposición, la limitación o la portabilidad de tus datos escribiendo a ${L.email ? `<a href="mailto:${e(L.email)}">${e(L.email)}</a>` : "nuestro WhatsApp"}. Si consideras que no se han respetado tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">aepd.es</a>).</p>

<h2 id="cookies">Política de cookies</h2>
<p>Esta web <b>no usa cookies de análisis, de publicidad ni de terceros</b>, y las tipografías se sirven desde la propia web.</p>
<p>Solo usa el almacenamiento local de tu navegador para recordar tu pedido y tus datos de entrega mientras compras. Es un almacenamiento técnico, necesario para el servicio que pides, por lo que no requiere consentimiento. Puedes borrarlo cuando quieras desde la configuración de tu navegador.</p>
<p>El enlace a Google Maps y el botón de WhatsApp te llevan a servicios externos, que tienen sus propias políticas.</p>
</div></body></html>`;
};
