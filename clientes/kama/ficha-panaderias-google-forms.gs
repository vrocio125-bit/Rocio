/**
 * KAMA · Ficha de inicio para panaderías → Google Forms
 * Cómo usarlo:
 * 1. Entrá a https://script.google.com con tu cuenta de Google y tocá "Nuevo proyecto".
 * 2. Borrá lo que aparece y pegá todo este código.
 * 3. Arriba elegí la función "crearFicha" y tocá "Ejecutar". Aceptá los permisos.
 * 4. Abajo, en "Registro de ejecución", aparecen los dos links: el que mandás a la panadería y el para editar.
 * El formulario queda guardado en tu Google Drive.
 */
const SECCIONES = [
 {
  "id": "negocio",
  "t": "La panadería",
  "d": "Lo básico para presentarlos.",
  "q": [
   {
    "k": "nombre",
    "l": "Nombre de la panadería",
    "type": "text",
    "ph": "Ej: Panadería La Espiga",
    "req": 1
   },
   {
    "k": "responsable",
    "l": "Nombre del dueño o responsable",
    "type": "text",
    "half": 1
   },
   {
    "k": "anios",
    "l": "¿Hace cuántos años están?",
    "type": "text",
    "ph": "Ej: 12 años",
    "half": 1
   },
   {
    "k": "hacen",
    "l": "¿Qué hacen?",
    "type": "chips",
    "o": [
     "Pan",
     "Facturas",
     "Tortas y postres",
     "Masas finas",
     "Sándwiches de miga",
     "Pizzas y prepizzas",
     "Sin TACC",
     "Integral o masa madre",
     "Cafetería"
    ]
   },
   {
    "k": "estrella",
    "l": "¿Cuál es su producto estrella?",
    "type": "text",
    "ph": "Ej: las medialunas de manteca"
   },
   {
    "k": "diferencial",
    "l": "¿Qué los diferencia de otras panaderías?",
    "type": "area",
    "ph": "Ej: receta de la abuela, todo casero, horno a leña, abrimos temprano"
   }
  ]
 },
 {
  "id": "contacto",
  "t": "Contacto y horarios",
  "d": "Cómo los encuentran y les hacen pedidos.",
  "q": [
   {
    "k": "whatsapp",
    "l": "WhatsApp para pedidos",
    "type": "text",
    "ph": "Ej: 351 000-0000",
    "half": 1
   },
   {
    "k": "direccion",
    "l": "Dirección del local",
    "type": "text",
    "half": 1
   },
   {
    "k": "horarios",
    "l": "Días y horarios de atención",
    "type": "area",
    "ph": "Ej: Lunes a sábado de 7 a 13 y de 17 a 21. Domingos de 8 a 13."
   },
   {
    "k": "redes",
    "l": "Instagram, Facebook u otras redes",
    "type": "text",
    "ph": "Ej: @panaderia"
   },
   {
    "k": "apps",
    "l": "¿Venden por alguna app?",
    "type": "chips",
    "o": [
     "PedidosYa",
     "Rappi",
     "Ninguna",
     "Otra"
    ]
   }
  ]
 },
 {
  "id": "marca",
  "t": "Marca e imagen",
  "d": "Para que la página se parezca a ustedes.",
  "q": [
   {
    "k": "logo",
    "l": "¿Tienen el logo en buena calidad?",
    "type": "radio",
    "o": [
     "Sí, en archivo editable (AI, PDF, SVG)",
     "Sí, en PNG o JPG",
     "Solo una foto del cartel",
     "No tenemos logo"
    ]
   },
   {
    "k": "colores",
    "l": "Colores de la marca",
    "type": "text",
    "ph": "Ej: marrón, crema y rojo"
   },
   {
    "k": "estilo",
    "l": "¿Cómo quieren que se sienta la página?",
    "type": "chips",
    "o": [
     "Artesanal y cálida",
     "Tradicional de barrio",
     "Moderna y simple",
     "Gourmet o premium",
     "Rústica, de campo"
    ]
   },
   {
    "k": "frase",
    "l": "Frase o eslogan",
    "type": "text",
    "ph": "Ej: Pan recién hecho, todos los días."
   },
   {
    "k": "referencias",
    "l": "Páginas o cuentas que les gusten (de cualquier rubro)",
    "type": "area",
    "h": "Pegá links o nombres. Nos ayuda mucho a entender su gusto."
   }
  ]
 },
 {
  "id": "productos",
  "t": "Productos y precios",
  "d": "Cómo se muestran y se mantienen al día.",
  "q": [
   {
    "k": "cantidad",
    "l": "¿Cuántos productos quieren mostrar?",
    "type": "radio",
    "o": [
     "Menos de 20",
     "Entre 20 y 50",
     "Entre 50 y 100",
     "Más de 100"
    ]
   },
   {
    "k": "venta",
    "l": "¿Cómo venden?",
    "type": "chips",
    "o": [
     "Por kilo",
     "Por unidad",
     "Por docena",
     "Por porción",
     "Por combo"
    ]
   },
   {
    "k": "cambio_precios",
    "l": "¿Cada cuánto cambian los precios?",
    "type": "radio",
    "o": [
     "Todas las semanas",
     "Una vez por mes",
     "Cada tanto"
    ]
   },
   {
    "k": "temporada",
    "l": "Productos de temporada o especiales",
    "type": "chips",
    "o": [
     "Pan dulce y Navidad",
     "Rosca de Pascua",
     "Día de la Madre o del Padre",
     "Tortas de cumpleaños personalizadas",
     "Viandas"
    ]
   },
   {
    "k": "fotos",
    "l": "¿Tienen fotos de los productos?",
    "type": "radio",
    "o": [
     "Sí, profesionales",
     "Sí, sacadas con celular",
     "No tenemos"
    ]
   },
   {
    "k": "carga",
    "l": "¿Quién va a actualizar productos y precios?",
    "type": "radio",
    "o": [
     "Nosotros",
     "Preferimos que lo haga KAMA",
     "Todavía no sabemos"
    ]
   },
   {
    "k": "abono",
    "l": "¿Les interesa un abono mensual de mantenimiento?",
    "type": "radio",
    "h": "Todos los meses KAMA actualiza precios, suma productos nuevos y saca los que ya no hacen.",
    "o": [
     "Sí, nos interesa",
     "Queremos saber más",
     "No por ahora"
    ]
   }
  ]
 },
 {
  "id": "pedidos",
  "t": "Pedidos y entregas",
  "d": "Cómo trabajan los encargos.",
  "q": [
   {
    "k": "encargos",
    "l": "¿Toman pedidos por encargo?",
    "type": "radio",
    "o": [
     "Sí, todos los días",
     "Solo para tortas y fechas especiales",
     "No"
    ]
   },
   {
    "k": "anticipacion",
    "l": "¿Con cuánta anticipación hay que pedir?",
    "type": "text",
    "ph": "Ej: tortas con 48 h, lo demás el mismo día"
   },
   {
    "k": "envios",
    "l": "¿Hacen envíos?",
    "type": "radio",
    "o": [
     "Sí, con reparto propio",
     "Sí, por una app",
     "Solo retiro en el local"
    ]
   },
   {
    "k": "zonas",
    "l": "Zonas y costo de envío",
    "type": "area",
    "ph": "Ej: gratis en el barrio, $1.500 a otros barrios, pedido mínimo $10.000"
   },
   {
    "k": "pagos",
    "l": "Formas de pago",
    "type": "chips",
    "o": [
     "Efectivo",
     "Transferencia",
     "Mercado Pago",
     "Débito",
     "Crédito"
    ]
   },
   {
    "k": "mayorista",
    "l": "¿Venden a otros negocios (cafeterías, almacenes, eventos)?",
    "type": "radio",
    "o": [
     "Sí",
     "No",
     "Nos gustaría empezar"
    ]
   }
  ]
 },
 {
  "id": "funciones",
  "t": "Funciones de la página",
  "d": "Marquen lo que les gustaría tener. Si no saben, lo vemos juntos.",
  "q": [
   {
    "k": "funciones",
    "l": "",
    "type": "feats",
    "o": [
     [
      "Catálogo con precios",
      "Por categoría: pan, facturas, tortas"
     ],
     [
      "Pedido armado por WhatsApp",
      "El cliente elige y el pedido llega listo"
     ],
     [
      "Tortas a pedido",
      "Elige sabor, tamaño, decoración y fecha"
     ],
     [
      "Encargos con día y hora",
      "Para retirar o recibir en un horario"
     ],
     [
      "Recién salido del horno",
      "Lo que está saliendo ahora o el menú del día"
     ],
     [
      "Promos y combos",
      "Desayunos, meriendas, docenas"
     ],
     [
      "Envíos por zona",
      "Con costo y pedido mínimo"
     ],
     [
      "Pago con Mercado Pago",
      "Pagan al hacer el pedido"
     ],
     [
      "Pedidos mayoristas",
      "Para cafeterías, almacenes y eventos"
     ],
     [
      "Abierto ahora",
      "Muestra si el local está abierto según el horario"
     ],
     [
      "Opiniones de clientes",
      "Reseñas reales"
     ]
    ]
   },
   {
    "k": "otra",
    "l": "¿Algo más que quieran que tenga?",
    "type": "area"
   }
  ]
 },
 {
  "id": "contenido",
  "t": "Contenido",
  "d": "Lo que cuenta quiénes son.",
  "q": [
   {
    "k": "historia",
    "l": "Contanos su historia",
    "type": "area",
    "h": "Cómo empezaron, de dónde viene la receta, qué los mueve."
   },
   {
    "k": "equipo",
    "l": "¿Quieren mostrar al equipo o a los panaderos?",
    "type": "radio",
    "o": [
     "Sí, con fotos",
     "Sí, solo nombres",
     "No"
    ]
   },
   {
    "k": "resenas",
    "l": "¿Tienen reseñas de clientes?",
    "type": "radio",
    "o": [
     "Sí, en Google",
     "Sí, por WhatsApp o Instagram",
     "Todavía no"
    ]
   },
   {
    "k": "faq",
    "l": "Preguntas que más les hacen los clientes",
    "type": "area",
    "ph": "Ej: ¿Tienen sin TACC? ¿Hasta qué hora toman pedidos? ¿Hacen envíos los domingos?"
   }
  ]
 },
 {
  "id": "dominio",
  "t": "Dirección web",
  "d": "Para publicar la página con su nombre.",
  "q": [
   {
    "k": "tiene_dominio",
    "l": "¿Tienen dirección web propia (dominio)?",
    "type": "radio",
    "o": [
     "Sí",
     "No",
     "No sé"
    ]
   },
   {
    "k": "dominio",
    "l": "¿Cuál es?",
    "type": "text",
    "ph": "Ej: panaderialaespiga.com.ar"
   },
   {
    "k": "titular",
    "l": "¿A nombre de quién está?",
    "type": "radio",
    "h": "Se puede ver en nic.ar buscando la dirección.",
    "o": [
     "Del negocio o del dueño",
     "De quien nos hizo la página",
     "No sé"
    ]
   },
   {
    "k": "correo",
    "l": "¿Su email termina con el nombre de su página?",
    "type": "radio",
    "h": "Por ejemplo pedidos@supanaderia.com.ar.",
    "o": [
     "Sí",
     "No, usamos Gmail, Hotmail u otro",
     "No sé"
    ]
   }
  ]
 },
 {
  "id": "objetivos",
  "t": "Objetivos y tiempos",
  "d": "Para saber qué priorizar.",
  "q": [
   {
    "k": "objetivos",
    "l": "¿Qué esperan de la página?",
    "type": "chips",
    "o": [
     "Recibir más pedidos",
     "Ordenar los pedidos de WhatsApp",
     "Vender más tortas por encargo",
     "Llegar a más barrios",
     "Verse más profesionales",
     "Vender a otros negocios"
    ]
   },
   {
    "k": "plazo",
    "l": "¿Para cuándo les gustaría tenerla?",
    "type": "radio",
    "h": "Si quieren llegar a las fiestas, conviene empezar cuanto antes.",
    "o": [
     "Lo antes posible",
     "En un mes",
     "En 2 o 3 meses",
     "Sin apuro"
    ]
   },
   {
    "k": "material",
    "l": "¿Qué nos pueden enviar?",
    "type": "chips",
    "o": [
     "Logo",
     "Fotos de productos",
     "Fotos del local y el equipo",
     "Lista de productos y precios",
     "Menú o folleto que ya usen",
     "Reseñas de clientes"
    ]
   },
   {
    "k": "comentarios",
    "l": "Comentarios",
    "type": "area"
   }
  ]
 }
];

function crearFicha() {
  const form = FormApp.create("Ficha KAMA · Panaderías");
  form.setTitle("Ficha de inicio · Panadería · KAMA");
  form.setDescription("¡Hola! Soy Rocío, de KAMA. Con estas preguntas conozco su panadería para armarles la página. " +
    "Lleva unos 10 minutos. Si alguna no la saben, déjenla en blanco y la vemos juntos.\n\n" +
    "Consultas: WhatsApp 3543 58-9401");
  form.setConfirmationMessage("¡Gracias! Ya recibí sus respuestas. En breve les escribo por WhatsApp con la propuesta. Rocío · KAMA");
  form.setProgressBar(true);
  form.setAllowResponseEdits(true);

  SECCIONES.forEach((sec, i) => {
    const titulo = (i + 1) + ". " + sec.t;
    if (i === 0) form.addSectionHeaderItem().setTitle(titulo).setHelpText(sec.d);
    else form.addPageBreakItem().setTitle(titulo).setHelpText(sec.d);

    sec.q.forEach(q => {
      const ayuda = [q.h, q.ph].filter(Boolean).join("  ");
      let item;
      if (q.type === "text") item = form.addTextItem();
      else if (q.type === "area") item = form.addParagraphTextItem();
      else if (q.type === "radio") item = form.addMultipleChoiceItem().setChoiceValues(q.o).showOtherOption(false);
      else if (q.type === "chips") item = form.addCheckboxItem().setChoiceValues(q.o.filter(o => o !== "Otra")).showOtherOption(q.o.includes("Otra"));
      else if (q.type === "feats") item = form.addCheckboxItem().setChoiceValues(q.o.map(([n, d]) => n + " · " + d));
      item.setTitle(q.l || "¿Qué les gustaría que tenga la página?");
      if (ayuda) item.setHelpText(ayuda);
      if (q.req) item.setRequired(true);
    });
  });

  Logger.log("Link para mandar a la panadería: " + form.getPublishedUrl());
  Logger.log("Link para editar el formulario: " + form.getEditUrl());
}
