  /* ---------- FIESTAS ----------
     Portada roja, cinta blanca y bolsones navideños.
     Se muestran hasta el día "hasta" (incluido). Después la página
     vuelve sola a la portada, la cinta y los bolsones de siempre.
     bolsones: van primero, todos juntos con los de siempre, con la
       etiqueta "Edición limitada". fotoDe = usa la foto de ese bolsón
       mientras no haya foto propia. precio: null = "Precio a confirmar".
     soloFiestas: true = en Fiestas se muestran solo estos bolsones; lo demás
       se arma desde la lista (catálogo). Después vuelven los de siempre.   */
  fiestas: {
    hasta: "2027-01-06",
    titulo: "Tu mesa de Fiestas,",
    tituloCursiva: "en un bolsón",
    cinta: [
      "Pedí tu bolsón <b>para las Fiestas</b>",
      "Envíos a toda La Calera <b>gratis</b>",
      "<b>Felices Fiestas</b>"
    ],
    soloFiestas: true,
    bolsones: [
      {
        id: "completo-navidad", fotoDe: "completo",
        nombre: "Bolsón Completo Navidad",
        precio: 39999,
        contenido: [
          { emoji: "🥔", texto: "2 kg papas" },
          { emoji: "🧅", texto: "1 kg cebollas" },
          { emoji: "🥕", texto: "1 kg zanahorias" },
          { emoji: "🍅", texto: "1 kg tomates" },
          { emoji: "🍋", texto: "1 kg limones" },
          { emoji: "🟣", texto: "1 kg remolachas" },
          { emoji: "🥒", texto: "1 kg zapallitos" },
          { emoji: "🌽", texto: "2 choclos" },
          { emoji: "🥬", texto: "2 acelgas" },
          { emoji: "🧄", texto: "1 ajo" },
          { emoji: "🌿", texto: "Perejil" },
          { emoji: "🥬", texto: "1 lechuga" },
          { emoji: "🍊", texto: "1 kg naranjas" },
          { emoji: "🍎", texto: "1 kg manzanas" },
          { emoji: "🍌", texto: "1 kg bananas" },
          { emoji: "🍐", texto: "1 kg peras" }
        ]
      },
      {
        id: "ensalada-fruta", fotoDe: "completo-frutas",
        nombre: "Bolsón Ensalada de Fruta",
        precio: 32900,
        contenido: [
          { emoji: "🍊", texto: "1 kg naranjas" },
          { emoji: "🍎", texto: "1 kg manzanas" },
          { emoji: "🍌", texto: "1 kg bananas" },
          { emoji: "🍐", texto: "1 kg peras" },
          { emoji: "🍑", texto: "500 g duraznos" },
          { emoji: "🍍", texto: "1 ananá" },
          { emoji: "🍓", texto: "250 g frutillas" },
          { emoji: "🫐", texto: "1 bandeja de arándanos" },
          { emoji: "🍒", texto: "250 g cerezas" },
          { emoji: "🥝", texto: "3 kiwis" }
        ]
      },
      {
        id: "clerico", fotoDe: "frutas",
        nombre: "Bolsón Clericó",
        precio: 30900,
        contenido: [
          { emoji: "🍎", texto: "1 kg manzanas" },
          { emoji: "🍌", texto: "1 kg bananas" },
          { emoji: "🍐", texto: "1 kg peras" },
          { emoji: "🍊", texto: "1 kg naranjas" },
          { emoji: "🍑", texto: "500 g duraznos" },
          { emoji: "🍍", texto: "1 ananá" },
          { emoji: "🫐", texto: "1 bandeja de arándanos" },
          { emoji: "🥝", texto: "3 kiwis" },
          { emoji: "🍇", texto: "250 g uvas blancas" },
          { emoji: "🍇", texto: "250 g uvas Red Globe" }
        ]
      }
    ]
  },
