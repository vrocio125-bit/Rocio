module.exports=[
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
  "d": "Marcá lo que te gustaría tener. Si no sabés, lo vemos juntos.",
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
  "id": "instagram",
  "t": "Redes sociales",
  "d": "Para recomendarles el plan de Instagram que mejor les quede.",
  "q": [
   {
    "k": "ig_quien",
    "l": "¿Quién maneja hoy sus redes?",
    "type": "radio",
    "o": [
     "Nosotros",
     "Un familiar o empleado",
     "Una agencia o community manager",
     "Nadie, están quietas",
     "No tenemos redes"
    ]
   },
   {
    "k": "ig_frecuencia",
    "l": "¿Cada cuánto publican?",
    "type": "radio",
    "o": [
     "Todos los días",
     "2 o 3 veces por semana",
     "Una vez por semana",
     "Cada tanto",
     "Casi nunca"
    ]
   },
   {
    "k": "ig_seguidores",
    "l": "¿Cuántos seguidores tienen en Instagram, más o menos?",
    "type": "radio",
    "o": [
     "Menos de 500",
     "Entre 500 y 2.000",
     "Entre 2.000 y 10.000",
     "Más de 10.000"
    ]
   },
   {
    "k": "ig_mostrar",
    "l": "¿Qué les gustaría mostrar?",
    "type": "chips",
    "o": [
     "Productos recién hechos",
     "Detrás de escena en el horno",
     "Promos del día",
     "Tortas y encargos",
     "El equipo",
     "Fechas especiales",
     "Recetas o tips"
    ]
   },
   {
    "k": "ig_videos",
    "l": "¿Se animan a aparecer en videos?",
    "type": "radio",
    "o": [
     "Sí, sin problema",
     "Prefiero que se vean solo las manos y los productos",
     "No"
    ]
   },
   {
    "k": "ig_fotos",
    "l": "¿Quién sacaría las fotos y videos del día a día?",
    "type": "radio",
    "o": [
     "Nosotros, con el celular",
     "Preferimos que lo haga KAMA",
     "Un poco y un poco"
    ]
   },
   {
    "k": "ig_mensajes",
    "l": "¿Necesitan ayuda para responder mensajes y consultas?",
    "type": "radio",
    "o": [
     "Sí, nos vendría bien",
     "No, los respondemos nosotros"
    ]
   },
   {
    "k": "ig_objetivo",
    "l": "¿Qué quieren lograr con Instagram?",
    "type": "chips",
    "o": [
     "Más seguidores de la zona",
     "Más pedidos por mensaje",
     "Dar a conocer tortas y encargos",
     "Mostrar promos",
     "Verse más profesionales"
    ]
   },
   {
    "k": "ig_interes",
    "l": "¿Les interesa que KAMA maneje su Instagram?",
    "type": "radio",
    "h": "Tengo planes mensuales con publicaciones, reels, historias y un plan de contenido.",
    "o": [
     "Sí, nos interesa",
     "Queremos saber más",
     "No por ahora"
    ]
   }
  ]
 },
 {
  "id": "publicidad",
  "t": "Publicidad paga",
  "d": "Anuncios en Instagram y Facebook para llegar a más gente de la zona.",
  "q": [
   {
    "k": "ads_antes",
    "l": "¿Hicieron publicidad paga alguna vez?",
    "type": "radio",
    "o": [
     "Sí, y funcionó",
     "Sí, pero no vimos resultados",
     "Nunca"
    ]
   },
   {
    "k": "ads_que",
    "l": "¿Qué les gustaría promocionar?",
    "type": "chips",
    "o": [
     "La página nueva",
     "Tortas y encargos",
     "Promos y combos",
     "Fechas especiales (Navidad, Día de la Madre)",
     "Venta a otros negocios",
     "El local, para que vengan"
    ]
   },
   {
    "k": "ads_zona",
    "l": "¿A qué zona quieren llegar?",
    "type": "text",
    "ph": "Ej: La Calera y alrededores, hasta 5 km del local"
   },
   {
    "k": "ads_presupuesto",
    "l": "¿Cuánto podrían invertir por mes en anuncios?",
    "type": "radio",
    "h": "Es lo que se le paga directo a Meta (Instagram y Facebook), aparte de mi servicio.",
    "o": [
     "Hasta $50.000",
     "Entre $50.000 y $100.000",
     "Entre $100.000 y $200.000",
     "Más de $200.000",
     "No sé, quiero que me recomienden"
    ]
   },
   {
    "k": "ads_interes",
    "l": "¿Les interesa una campaña publicitaria?",
    "type": "radio",
    "o": [
     "Sí, ahora",
     "Más adelante, cuando esté la página",
     "No por ahora"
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
