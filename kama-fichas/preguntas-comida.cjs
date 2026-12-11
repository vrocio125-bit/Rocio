// Ficha de inicio para la web de pedidos (negocios de comida, clientes en USD). Trato: tú.
const T=(k,l,o={})=>({k,l,type:"text",...o}),A=(k,l,o={})=>({k,l,type:"area",...o}),
      R=(k,l,opts,o={})=>({k,l,type:"radio",o:opts,...o}),C=(k,l,opts,o={})=>({k,l,type:"chips",o:opts,...o});
module.exports=[
 {id:"negocio",t:"Tu negocio",d:"Lo básico para presentarte.",q:[
  T("nombre","Nombre del negocio",{ph:"Ej: Panadería Lola",req:1}),
  T("responsable","Tu nombre"),
  R("tipo","¿Qué tipo de negocio es?",["Panadería","Pastelería","Cafetería","Pizzería","Hamburguesería","Comida casera o viandas","Heladería","Restaurante","Otro"]),
  T("ciudad","Ciudad y país",{ph:"Ej: Madrid, España"}),
  T("estrella","¿Cuál es tu producto estrella?",{ph:"Ej: la tarta de queso"}),
  A("diferencial","¿Por qué te eligen tus clientes?",{ph:"Ej: todo casero, masa madre, porciones grandes, entregamos rápido"})]},
 {id:"pedidos",t:"Cómo recibes los pedidos",d:"Esto define cómo funciona el carrito y qué datos te llegan en cada pedido.",q:[
  T("whatsapp","WhatsApp que recibirá los pedidos",{ph:"Con código de país. Ej: +34 612 345 678",req:1}),
  R("moneda","¿En qué moneda vendes?",["USD · Dólar","EUR · Euro","MXN · Peso mexicano","UYU · Peso uruguayo","ARS · Peso argentino","Otra"]),
  C("entrega","¿Cómo entregas?",["Retiro en el local","Envío a domicilio","Encargos con anticipación","Mesas o eventos"]),
  A("zonas","Zonas y costo de envío",{ph:"Ej: Centro y Chamberí 3 €. Resto de Madrid 5 €. Gratis desde 40 €.",h:"Si no haces envíos, déjalo en blanco."}),
  T("minimo","¿Hay pedido mínimo?",{ph:"Ej: 15 € para envíos"}),
  T("anticipacion","¿Hay productos que se encargan con anticipación?",{ph:"Ej: tortas con 48 h de aviso"}),
  C("pagos","¿Cómo te pagan?",["Efectivo","Transferencia","Tarjeta al retirar o entregar","Link de pago","Bizum","Mercado Pago","Otro"]),
  A("horarios","Días y horarios en que recibes pedidos",{ph:"Ej: Lunes a sábado de 8 a 20. Domingos de 9 a 14."})]},
 {id:"catalogo",t:"Productos y precios",d:"Es lo más importante. Con la carta o la lista de precios ya puedo empezar.",q:[
  R("cantidad","¿Cuántos productos quieres mostrar?",["Menos de 15","Entre 15 y 30","Entre 30 y 60","Más de 60"]),
  R("lista","¿Cómo me pasas los productos y precios?",["Te mando la carta o lista de precios (foto o PDF)","Están en mi Instagram","Te los escribo por WhatsApp","Prefiero que me mandes una planilla para completar"]),
  A("categorias","Categorías de tu carta",{ph:"Ej: Panes, Tortas, Desayunos, Combos, Bebidas"}),
  C("variantes","¿Tus productos tienen opciones?",["Tamaños","Sabores o gustos","Agregados o extras","Sin gluten","Vegano","No tienen opciones"]),
  A("promos","Promos o combos que quieras destacar",{ph:"Ej: Combo desayuno para 2 a 12 €. Martes 2x1 en cookies."})]},
 {id:"fotos",t:"Fotos",d:"Las fotos venden. Si no tienes, te digo cómo sacarlas con el celular.",q:[
  R("fotos","¿Qué fotos tienes de tus productos?",["Fotos profesionales","Fotos de celular que se ven bien","Las de mi Instagram","Pocas o ninguna, necesito ayuda"]),
  T("fotos_link","Link a la carpeta de fotos",{ph:"Google Drive, Dropbox o WeTransfer",h:"Si te resulta más fácil, mándamelas por WhatsApp."})]},
 {id:"marca",t:"Marca e imagen",d:"Para que la web se parezca a tu negocio.",q:[
  R("logo","¿Tienes el logo en buena calidad?",["Sí, en archivo editable (AI, PDF, SVG)","Sí, en PNG o JPG","Solo una foto del cartel","No tengo logo"]),
  T("colores","Colores de tu marca",{ph:"Ej: negro, crema y dorado"}),
  C("estilo","¿Cómo quieres que se sienta la web?",["Artesanal y cálida","Moderna y simple","Gourmet o premium","Divertida y colorida","Tradicional"]),
  T("frase","Frase o eslogan",{ph:"Ej: Hecho a mano, todos los días."}),
  A("referencias","Webs o cuentas que te gusten (de cualquier rubro)",{h:"Pega links o nombres. Me ayuda mucho a entender tu gusto."})]},
 {id:"web",t:"Dirección web y datos",d:"Dónde va a vivir tu web y cómo te encuentran.",q:[
  R("dominio","¿Tienes dominio propio?",["Sí, ya tengo uno","No, quiero comprar uno","Por ahora uso un link gratuito"],{h:"El dominio es la dirección de tu web, por ejemplo panaderialola.com."}),
  T("dominio_cual","¿Cuál es o cuál te gustaría?",{ph:"Ej: panaderialola.com"}),
  T("direccion","Dirección del local",{h:"Si no tienes local a la calle, déjalo en blanco."}),
  T("redes","Instagram y otras redes",{ph:"Ej: @panaderialola"}),
  R("google","¿Tienes perfil en Google Maps?",["Sí","No","No sé"]),
  T("email","Email para mandarte los accesos",{ph:"Ej: hola@panaderialola.com"})]},
 {id:"final",t:"Algo más",d:"Cualquier cosa que quieras que tenga en cuenta.",q:[
  A("comentarios","Comentarios",{ph:"Ej: en enero cerramos dos semanas, queremos sumar una sección de catering"})]}
];
