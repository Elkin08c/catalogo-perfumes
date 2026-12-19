/* =========================================================
   DATOS DEL CATÁLOGO
   Aquí se agregan / editan los perfumes. Nada más hay que tocar.
   ========================================================= */

import type { Familia, Perfume, Tienda } from "./tipos";

export const TIENDA: Tienda = {
  nombre: "Jonnas Perfum",            // nombre de tu tienda
  whatsapp: "",                       // Pon aquí tu número comercial con código de país, entre comillas.
  moneda: "$",
  eslogan: "Perfumes originales para ella y para él",
  // perfumes que salen en la vitrina principal (por id)
  // Preguntas frecuentes de la sección «Cómo pedir». Cámbialas por las reglas reales de tu tienda.
  ayuda: [
    ["¿Cómo sé el precio?", "Escríbenos por WhatsApp desde el perfume que te gusta y te confirmamos el precio y si está disponible."],
    ["¿Puedo pedir varios perfumes a la vez?", "Sí. Guarda los que te gusten con el corazón y envíalos todos juntos en un solo mensaje desde esta sección."],
    ["¿Cómo pago y cómo me llega?", "Cuando nos escribas te contamos las formas de pago y de entrega que tenemos para tu ciudad."],
    ["No sé cuál elegir, ¿me ayudan?", "Haz el test «Encuentra tu aroma» o cuéntanos por WhatsApp qué perfumes te han gustado antes y te recomendamos."],
  ],
  destacados: ["yara","good-girl","khamrah","xerjoff-naxos","delina","valentino-uomo-born-in-roma","mugler-angel","hawas-for-him","cloud","bad-boy"],
  // los 3 frascos de cada puerta de «¿Para quién buscas?» (por id). Quedan mejor si son de la misma línea.
  puertas: {
    mujer: ["yara-tous", "yara", "yara-candy"],
    hombre: ["hawas-ice", "hawas-for-him", "hawas-elixir"],
    unisex: ["xerjoff-erba-pura", "xerjoff-naxos", "xerjoff-erba-gold"],
  },
  // Selecciones para regalar (salen como pestañas en «Nuestras colecciones»).
  // Cada perfume va con la ocasión en que mejor queda: [id, ocasión].
  selecciones: [
    {
      id: "mama-abuela",
      nombre: "Para mamá o abuela",
      frase: "Florales clásicos y suaves, con una estela que acompaña sin marear.",
      perfumes: [
        ["miss-dior", "Para todos los días"],
        ["club-de-nuit-woman", "Para visitas y reuniones"],
        ["badee-al-oud-noble-blush", "Para el día"],
        ["212-nyc-women", "Para el día y la casa"],
        ["perfect-marc-jacobs", "Para el día"],
        ["delina", "Para ocasiones especiales"],
        ["ameerat-al-arab", "Para la noche y las fiestas"],
      ],
    },
    {
      id: "jovenes",
      nombre: "Para jóvenes",
      frase: "Frutales y dulces ligeros para el colegio, el día y las salidas.",
      perfumes: [
        ["cloud", "Para todos los días"],
        ["yara", "Para todos los días"],
        ["thank-u-next", "Para el colegio y el día"],
        ["cloud-pink", "Para el día"],
        ["yara-tous", "Para el día y la playa"],
        ["prada-candy-florale", "Para el día"],
        ["odyssey-candee", "Para el día"],
        ["sweet-like-candy", "Para las salidas"],
        ["very-good-girl", "Para fiestas y quince años"],
      ],
    },
  ],
};

/* Familias olfativas: cada una tiene su propia atmósfera
   (colores de luz, partículas animadas y textura). */
export const FAMILIAS: Record<string, Familia> = {
  floral:    { nombre: "Floral",           luz: "#F6C9D6", tinta: "#B23A66", particula: "petalo",  frase: "Pétalos, polvo de rosa y jazmín" },
  frutal:    { nombre: "Frutal",           luz: "#FFD0B5", tinta: "#D2502C", particula: "gota",    frase: "Jugoso, brillante, comestible" },
  gourmand:  { nombre: "Gourmand",         luz: "#F0D6BC", tinta: "#8A5530", particula: "gota",    frase: "Vainilla, caramelo y cacao" },
  oriental:  { nombre: "Oriental · Ámbar", luz: "#EDC27E", tinta: "#8C3F12", particula: "humo",    frase: "Ámbar, especias y resinas cálidas" },
  amaderado: { nombre: "Amaderado",        luz: "#D9C2A1", tinta: "#5A3B26", particula: "veta",    frase: "Cedro, sándalo y vetiver" },
  aromatico: { nombre: "Aromático",        luz: "#CFE1C2", tinta: "#355F33", particula: "hoja",    frase: "Lavanda, hierbas y musgo" },
  citrico:   { nombre: "Cítrico",          luz: "#F3EA94", tinta: "#8E7A00", particula: "chispa",  frase: "Bergamota, limón y luz de mañana" },
  acuatico:  { nombre: "Acuático · Fresco",luz: "#C4E2F1", tinta: "#22648C", particula: "burbuja", frase: "Brisa marina y aire limpio" },
};

/* ---------------------------------------------------------
   PERFUMES
   - genero: "mujer" | "hombre" | "unisex"
   - familia: una de las claves de FAMILIAS
   - imagen: ruta a la foto (ej: "img/perfumes/nombre.webp"). Si está vacía
     se dibuja un frasco de muestra con los colores de su familia.
   - intensidad / duracion / estela: de 1 a 5
   - momento: "dia" | "noche" | "ambos"
   - demo: true = ficha de ejemplo (se borra cuando lleguen las fotos reales)
   --------------------------------------------------------- */
export const PERFUMES: Perfume[] = [
  {
    id: "yara",
    nombre: "Yara",
    marca: "Lattafa",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/yara.webp",
    descripcion: "Dulce, cremosa y suave, con un toque de fruta tropical sobre vainilla y almizcle. Cómoda y delicada para el día a día, perfecta si te gustan los aromas golosos y empolvados.",
    notas: {
      salida: [
        "Orquídea",
        "Heliotropo",
        "Mandarina"
      ],
      corazon: [
        "Acorde gourmand",
        "Frutas tropicales"
      ],
      fondo: [
        "Vainilla",
        "Sándalo",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "yara-tous",
    nombre: "Yara Tous",
    marca: "Lattafa",
    genero: "mujer",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/yara-tous.webp",
    descripcion: "Un frutal tropical y cremoso: mango y coco que se funden en una vainilla suave. Dulce y alegre, ideal para el día y salidas casuales.",
    notas: {
      salida: [
        "Mango",
        "Coco",
        "Maracuyá"
      ],
      corazon: [
        "Jazmín",
        "Heliotropo",
        "Flor de naranjo"
      ],
      fondo: [
        "Vainilla",
        "Cashmeran",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 4,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "yara-candy",
    nombre: "Yara Candy",
    marca: "Lattafa",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/yara-candy.webp",
    descripcion: "Un gourmand muy dulce, con caramelo de fresa y vainilla sobre sándalo y almizcle. Juvenil y divertido, para el día o una salida informal.",
    notas: {
      salida: [
        "Mandarina verde",
        "Grosella negra"
      ],
      corazon: [
        "Caramelo de fresa",
        "Gardenia"
      ],
      fondo: [
        "Sándalo",
        "Jarabe de vainilla",
        "Almizcle",
        "Ámbar"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "ameerat-al-arab",
    nombre: "Ameerat Al Arab",
    marca: "Asdaaf",
    genero: "mujer",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/ameerat-al-arab.webp",
    descripcion: "Oriental floral y almizclado: abre con cítricos y se asienta en maderas suaves y almizcle. Elegante y cálido, para la noche u ocasiones especiales.",
    notas: {
      salida: [
        "Bergamota",
        "Cítricos"
      ],
      corazon: [
        "Almizcle blanco",
        "Aloe vera"
      ],
      fondo: [
        "Jazmín",
        "Maderas",
        "Almizcle",
        "Oud"
      ]
    },
    intensidad: 3,
    duracion: 4,
    estela: 3,
    momento: "noche"
  },
  {
    id: "diesel-zero-plus-feminine",
    nombre: "Zero Plus Feminine",
    marca: "Diesel",
    genero: "mujer",
    familia: "frutal",
    presentacion: "75 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/diesel-zero-plus-feminine.webp",
    descripcion: "Frutal floral especiado: piña, manzana y canela al inicio y un fondo cálido de cacao y vainilla. Un clásico con aire retro, para la tarde o la noche.",
    notas: {
      salida: [
        "Piña",
        "Manzana roja",
        "Canela",
        "Ciruela",
        "Naranja amarga"
      ],
      corazon: [
        "Magnolia",
        "Orquídea",
        "Jazmín",
        "Rosa marroquí",
        "Iris"
      ],
      fondo: [
        "Cacao",
        "Vainilla",
        "Almizcle blanco",
        "Ámbar",
        "Sándalo"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "noche"
  },
  {
    id: "valentino-donna-coral-fantasy",
    nombre: "Donna Born in Roma Coral Fantasy",
    marca: "Valentino",
    genero: "mujer",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/valentino-donna-coral-fantasy.webp",
    descripcion: "Un floral frutal luminoso, con kiwi y naranja jugosos sobre un fondo suave de almizcle. Alegre y juvenil, ideal para el día y la primavera.",
    notas: {
      salida: [
        "Kiwi",
        "Naranja"
      ],
      corazon: [
        "Jazmín",
        "Rosa"
      ],
      fondo: [
        "Ámbar",
        "Almizcle",
        "Ambrette"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "valentino-donna-intense",
    nombre: "Donna Born in Roma Intense",
    marca: "Valentino",
    genero: "mujer",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/valentino-donna-intense.webp",
    descripcion: "Una versión más cálida y densa, con vainilla y maderas envolventes bajo un corazón floral. Sensual, perfecta para noches y clima fresco.",
    notas: {
      salida: [
        "Bergamota",
        "Pimienta rosa"
      ],
      corazon: [
        "Jazmín",
        "Rosa",
        "Flor de naranjo"
      ],
      fondo: [
        "Vainilla",
        "Madera de cachemira",
        "Ámbar",
        "Almizcle"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "mugler-angel",
    nombre: "Angel",
    marca: "Mugler",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/mugler-angel.webp",
    descripcion: "El gourmand pionero: caramelo y chocolate sobre un pachulí profundo. Dulce, adictivo y muy llamativo, ideal para la noche y el frío.",
    notas: {
      salida: [
        "Bergamota",
        "Mandarina",
        "Melón",
        "Coco"
      ],
      corazon: [
        "Miel",
        "Frutos rojos",
        "Jazmín",
        "Orquídea"
      ],
      fondo: [
        "Pachulí",
        "Chocolate",
        "Caramelo",
        "Vainilla",
        "Ámbar"
      ]
    },
    intensidad: 5,
    duracion: 5,
    estela: 5,
    momento: "noche"
  },
  {
    id: "miss-dior",
    nombre: "Miss Dior",
    marca: "Dior",
    genero: "mujer",
    familia: "floral",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/miss-dior.webp",
    descripcion: "Un floral fresco y romántico, con rosa y peonía sobre un fondo suave. Elegante y femenino, para el día y las ocasiones especiales.",
    notas: {
      salida: [
        "Mandarina",
        "Pimienta rosa"
      ],
      corazon: [
        "Rosa de Grasse",
        "Peonía",
        "Lirio de los valles"
      ],
      fondo: [
        "Pachulí",
        "Almizcle blanco"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "la-bomba-intensa",
    nombre: "La Bomba Intensa",
    marca: "Carolina Herrera",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "80 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/la-bomba-intensa.webp",
    descripcion: "Dulce y floral, con vainilla cremosa en el fondo de su frasco rojo. Seductora y atrevida, para salidas nocturnas.",
    notas: {
      salida: [
        "Frambuesa",
        "Mandarina"
      ],
      corazon: [
        "Jazmín",
        "Rosa",
        "Flor de azahar"
      ],
      fondo: [
        "Vainilla",
        "Cacao",
        "Sándalo"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "very-good-girl",
    nombre: "Very Good Girl",
    marca: "Carolina Herrera",
    genero: "mujer",
    familia: "floral",
    presentacion: "80 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/very-good-girl.webp",
    descripcion: "Floral afrutado con corazón de rosa y fondo de vainilla. Atrevido y juvenil, ideal para salir de noche o una cita.",
    notas: {
      salida: [
        "Grosella roja",
        "Lichi"
      ],
      corazon: [
        "Rosa",
        "Jazmín",
        "Peonía"
      ],
      fondo: [
        "Vetiver",
        "Vainilla",
        "Ámbar"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "good-girl",
    nombre: "Good Girl",
    marca: "Carolina Herrera",
    genero: "mujer",
    familia: "oriental",
    presentacion: "80 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/good-girl.webp",
    descripcion: "Dulce, cremoso y floral con haba tonka, cacao y nardo. Sensual y llamativo, pensado para la noche y el clima fresco.",
    notas: {
      salida: [
        "Almendra",
        "Café",
        "Bergamota",
        "Limón"
      ],
      corazon: [
        "Nardo",
        "Jazmín sambac",
        "Flor de azahar",
        "Rosa búlgara"
      ],
      fondo: [
        "Haba tonka",
        "Cacao",
        "Vainilla",
        "Sándalo",
        "Almizcle"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "212-sexy",
    nombre: "212 Sexy",
    marca: "Carolina Herrera",
    genero: "mujer",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/212-sexy.webp",
    descripcion: "Dulce, empolvado y sensual, con algodón de azúcar y vainilla sobre almizcle. Para la noche y las citas.",
    notas: {
      salida: [
        "Mandarina",
        "Bergamota",
        "Pimienta rosa"
      ],
      corazon: [
        "Gardenia",
        "Algodón de azúcar"
      ],
      fondo: [
        "Sándalo",
        "Almizcle blanco",
        "Vainilla"
      ]
    },
    intensidad: 3,
    duracion: 4,
    estela: 3,
    momento: "noche"
  },
  {
    id: "212-nyc-women",
    nombre: "212 NYC",
    marca: "Carolina Herrera",
    genero: "mujer",
    familia: "floral",
    presentacion: "100 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/212-nyc-women.webp",
    descripcion: "Un floral limpio y urbano, moderno y fácil de llevar. Ideal para el día, la oficina o el calor.",
    notas: {
      salida: [
        "Gardenia",
        "Naranja",
        "Bergamota"
      ],
      corazon: [
        "Jazmín",
        "Azucena"
      ],
      fondo: [
        "Almizcle",
        "Sándalo",
        "Vetiver"
      ]
    },
    intensidad: 2,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "perfect-marc-jacobs",
    nombre: "Perfect",
    marca: "Marc Jacobs",
    genero: "mujer",
    familia: "floral",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/perfect-marc-jacobs.webp",
    descripcion: "Floral cremoso y luminoso, con un toque de leche y almizcle suave. Optimista, ideal para el día y la oficina.",
    notas: {
      salida: [
        "Ruibarbo",
        "Narciso"
      ],
      corazon: [
        "Almendra",
        "Jazmín"
      ],
      fondo: [
        "Leche",
        "Cedro",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "dg-devotion",
    nombre: "Devotion",
    marca: "Dolce&Gabbana",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/dg-devotion.webp",
    descripcion: "Un gourmand cálido con crema de limón y vainilla, delicado pero envolvente. Elegante de día o de noche.",
    notas: {
      salida: [
        "Limón de Sicilia",
        "Cidra"
      ],
      corazon: [
        "Crema de limón",
        "Flor de azahar"
      ],
      fondo: [
        "Vainilla",
        "Maderas",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "cool-water-woman",
    nombre: "Cool Water Woman",
    marca: "Davidoff",
    genero: "mujer",
    familia: "acuatico",
    presentacion: "100 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/cool-water-woman.webp",
    descripcion: "Acuático floral fresco y ligero, con sandía y almizcle suave. Muy cómodo para el día y el verano.",
    notas: {
      salida: [
        "Sandía",
        "Melón",
        "Mandarina"
      ],
      corazon: [
        "Lirio de los valles",
        "Jazmín",
        "Rosa"
      ],
      fondo: [
        "Almizcle",
        "Ámbar",
        "Sándalo"
      ]
    },
    intensidad: 2,
    duracion: 2,
    estela: 2,
    momento: "dia"
  },
  {
    id: "prada-candy-florale",
    nombre: "Candy Florale",
    marca: "Prada",
    genero: "mujer",
    familia: "floral",
    presentacion: "80 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/prada-candy-florale.webp",
    descripcion: "Un floral fresco y dulce, con peonía y un toque de caramelo ligero. Juvenil y fácil de llevar, ideal para primavera.",
    notas: {
      salida: [
        "Limón"
      ],
      corazon: [
        "Peonía",
        "Flor de limonero"
      ],
      fondo: [
        "Caramelo",
        "Almizcle"
      ]
    },
    intensidad: 2,
    duracion: 3,
    estela: 2,
    momento: "dia"
  },
  {
    id: "meow-katy-perry",
    nombre: "Meow!",
    marca: "Katy Perry",
    genero: "mujer",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/meow-katy-perry.webp",
    descripcion: "Floral dulce y juguetón en un frasco con forma de gato. Divertido y juvenil, para el uso diario.",
    notas: {
      salida: [
        "Mandarina",
        "Grosella"
      ],
      corazon: [
        "Jazmín",
        "Almizcle"
      ],
      fondo: [
        "Vainilla",
        "Sándalo",
        "Pachulí"
      ]
    },
    intensidad: 3,
    duracion: 2,
    estela: 2,
    momento: "ambos"
  },
  {
    id: "ari",
    nombre: "Ari",
    marca: "Ariana Grande",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/ari.webp",
    descripcion: "Dulce y cremoso: frutas rojas que se funden en un fondo de malvavisco y almizcle. Suave y juvenil, para el día a día.",
    notas: {
      salida: [
        "Frambuesa",
        "Pera",
        "Pomelo"
      ],
      corazon: [
        "Flor de cerezo",
        "Orquídea",
        "Vainilla"
      ],
      fondo: [
        "Malvavisco",
        "Almizcle",
        "Sándalo"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "cloud",
    nombre: "Cloud",
    marca: "Ariana Grande",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/cloud.webp",
    descripcion: "Como un postre aireado: coco y crema batida sobre vainilla suave y almizcle. Reconfortante y dulce, ideal para clima fresco.",
    notas: {
      salida: [
        "Lavanda",
        "Pera",
        "Bergamota"
      ],
      corazon: [
        "Crema batida",
        "Coco",
        "Orquídea de vainilla"
      ],
      fondo: [
        "Praliné",
        "Vainilla",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "cloud-pink",
    nombre: "Cloud Pink",
    marca: "Ariana Grande",
    genero: "mujer",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/cloud-pink.webp",
    descripcion: "La versión más fresca y frutal de Cloud: fruta tropical y agua de coco sobre una base cremosa. Perfecta para el día.",
    notas: {
      salida: [
        "Piña",
        "Fruta del dragón",
        "Bayas"
      ],
      corazon: [
        "Orquídea de vainilla",
        "Agua de coco"
      ],
      fondo: [
        "Maderas ámbar",
        "Almizcle",
        "Praliné"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "thank-u-next",
    nombre: "Thank U, Next",
    marca: "Ariana Grande",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/thank-u-next.webp",
    descripcion: "Dulce y juguetón, con fruta, praliné y vainilla cremosa. Un gourmand cómodo para el día y la noche.",
    notas: {
      salida: [
        "Pera",
        "Frambuesa",
        "Coco"
      ],
      corazon: [
        "Flor de cerezo",
        "Praliné"
      ],
      fondo: [
        "Almizcle",
        "Vainilla"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "thank-u-next-2",
    nombre: "Thank U, Next 2.0",
    marca: "Ariana Grande",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/thank-u-next-2.webp",
    descripcion: "La variante lila de Thank U, Next: floral, frutal y gourmand, con fondo cremoso. Dulzura juvenil de día o de noche.",
    notas: {
      salida: [
        "Pera",
        "Frambuesa"
      ],
      corazon: [
        "Flor de cerezo",
        "Praliné"
      ],
      fondo: [
        "Vainilla",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "mod-blush",
    nombre: "MOD Blush",
    marca: "Ariana Grande",
    genero: "mujer",
    familia: "floral",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/mod-blush.webp",
    descripcion: "Floral rosado y suave con un toque afrutado y fondo cremoso de vainilla. Femenino y fácil de llevar de día.",
    notas: {
      salida: [
        "Mandarina",
        "Pera"
      ],
      corazon: [
        "Rosa",
        "Flor de azahar"
      ],
      fondo: [
        "Vainilla",
        "Almizcle",
        "Maderas"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "sweet-like-candy",
    nombre: "Sweet Like Candy",
    marca: "Ariana Grande",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/sweet-like-candy.webp",
    descripcion: "Dulzor de caramelo y mora confitada con vainilla y malvavisco. Goloso, para el día y ocasiones informales.",
    notas: {
      salida: [
        "Mora",
        "Bergamota",
        "Pera"
      ],
      corazon: [
        "Madreselva",
        "Frambuesa"
      ],
      fondo: [
        "Malvavisco",
        "Almizcle",
        "Vainilla"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "delina",
    nombre: "Delina",
    marca: "Parfums de Marly",
    genero: "mujer",
    familia: "floral",
    presentacion: "75 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/delina.webp",
    descripcion: "Una rosa jugosa y elegante, con lichi y ruibarbo sobre un fondo cremoso. Romántica y sofisticada, de día o en ocasiones especiales.",
    notas: {
      salida: [
        "Lichi",
        "Ruibarbo",
        "Bergamota",
        "Nuez moscada"
      ],
      corazon: [
        "Rosa turca",
        "Peonía"
      ],
      fondo: [
        "Vainilla",
        "Almizcle",
        "Cachemira",
        "Cedro"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "yara-moi",
    nombre: "Yara Moi",
    marca: "Lattafa",
    genero: "mujer",
    familia: "floral",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/yara-moi.webp",
    descripcion: "Floral cremoso y afrutado, dulce y suave con vainilla. Femenino y fácil de llevar de día o de noche.",
    notas: {
      salida: [
        "Pera",
        "Pimienta rosa",
        "Grosella negra"
      ],
      corazon: [
        "Tuberosa",
        "Jazmín",
        "Almendra"
      ],
      fondo: [
        "Vainilla",
        "Cashmeran",
        "Pachulí"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "qimmah",
    nombre: "Qimmah for Women",
    marca: "Lattafa",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/qimmah.webp",
    descripcion: "Gourmand con café, almendra y cacao sobre flores blancas. Cálido y con carácter, para el frío y las noches.",
    notas: {
      salida: [
        "Almendra",
        "Café"
      ],
      corazon: [
        "Tuberosa",
        "Haba tonka",
        "Jazmín"
      ],
      fondo: [
        "Vainilla",
        "Cacao",
        "Sándalo"
      ]
    },
    intensidad: 4,
    duracion: 3,
    estela: 3,
    momento: "noche"
  },
  {
    id: "9am-femme",
    nombre: "9 AM pour Femme",
    marca: "Afnan",
    genero: "mujer",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/9am-femme.webp",
    descripcion: "Cítrico y de frutos rojos, jugoso y luminoso con fondo cálido de ámbar. Para el día o la oficina.",
    notas: {
      salida: [
        "Mandarina",
        "Bergamota",
        "Pomelo"
      ],
      corazon: [
        "Frambuesa",
        "Grosella negra"
      ],
      fondo: [
        "Almizcle",
        "Ámbar",
        "Naranja"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "odyssey-candee",
    nombre: "Odyssey Candee",
    marca: "Armaf",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/odyssey-candee.webp",
    descripcion: "Dulce, frutal y cremoso, con fresa y caramelo sobre un fondo suave de almizcle. Juvenil y divertido, ideal para el día a día.",
    notas: {
      salida: [
        "Fresa",
        "Frambuesa",
        "Bergamota",
        "Durazno"
      ],
      corazon: [
        "Caramelo",
        "Jazmín",
        "Maracuyá"
      ],
      fondo: [
        "Almizcle",
        "Pachulí",
        "Ámbar"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "rome-melancholia-pour-femme",
    nombre: "Rome Melancholia Pour Femme",
    marca: "Mast Perfume",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/rome-melancholia-pour-femme.webp",
    descripcion: "Floral con caramelo, dulce y suave, con un toque de lavanda y violeta. Femenino y acogedor, para tardes y noches.",
    notas: {
      salida: [
        "Frutas amarillas"
      ],
      corazon: [
        "Flores blancas",
        "Lavanda",
        "Caramelo",
        "Violeta"
      ],
      fondo: [
        "Ámbar blanco"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "rome-pour-femme",
    nombre: "Rome Pour Femme",
    marca: "Mast Perfume",
    genero: "mujer",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/rome-pour-femme.webp",
    descripcion: "Frutal y floral, con frutos rojos y rosas sobre un fondo cremoso de vainilla. Alegre y fácil de llevar, de día o de noche.",
    notas: {
      salida: [
        "Grosella negra",
        "Bergamota",
        "Pimienta rosa"
      ],
      corazon: [
        "Jazmín",
        "Violeta",
        "Rosa",
        "Frambuesa"
      ],
      fondo: [
        "Vainilla",
        "Ámbar",
        "Almizcle",
        "Sándalo"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "armaf-yum-yum",
    nombre: "Delights Yum Yum",
    marca: "Armaf",
    genero: "mujer",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/armaf-yum-yum.webp",
    descripcion: "Dulce y juguetón, con cereza y frutos rojos sobre un corazón floral cremoso. Muy femenino, para el día a día.",
    notas: {
      salida: [
        "Bergamota",
        "Naranja",
        "Cereza",
        "Frutos rojos"
      ],
      corazon: [
        "Rosa",
        "Flores blancas",
        "Vainilla"
      ],
      fondo: [
        "Almizcle",
        "Ámbar"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "club-de-nuit-woman",
    nombre: "Club de Nuit Woman",
    marca: "Armaf",
    genero: "mujer",
    familia: "floral",
    presentacion: "105 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/club-de-nuit-woman.webp",
    descripcion: "Floral frutal y luminoso, con cítricos y lichi. Femenino y elegante, para el día o una ocasión formal.",
    notas: {
      salida: [
        "Bergamota",
        "Toronja",
        "Durazno",
        "Naranja"
      ],
      corazon: [
        "Geranio",
        "Jazmín",
        "Lichi",
        "Rosa"
      ],
      fondo: []
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "badee-al-oud-noble-blush",
    nombre: "Badee Al Oud Noble Blush",
    marca: "Lattafa",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/badee-al-oud-noble-blush.webp",
    descripcion: "Dulce y cremoso, con una rosa suave envuelta en merengue y almendra. Muy femenino y juvenil, para el día o una cita casual.",
    notas: {
      salida: [
        "Leche de rosas"
      ],
      corazon: [
        "Merengue",
        "Almendra"
      ],
      fondo: [
        "Vainilla",
        "Almizcle",
        "Sándalo"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "her-confession",
    nombre: "Her Confession",
    marca: "Lattafa",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/her-confession.webp",
    descripcion: "Floral blanco y especiado, con vainilla y tonka cálidas en el fondo. Sensual y elegante, para la noche y ocasiones especiales.",
    notas: {
      salida: [
        "Canela"
      ],
      corazon: [
        "Tuberosa",
        "Jazmín",
        "Incienso"
      ],
      fondo: [
        "Vainilla",
        "Haba tonka",
        "Almizcle"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "creme-of-clouds",
    nombre: "Crème of Clouds",
    marca: "Fragrance World",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/creme-of-clouds.webp",
    descripcion: "Gourmand cremoso y tropical, con coco, vainilla y caramelo. Muy dulce y envolvente.",
    notas: {
      salida: [
        "Leche de coco"
      ],
      corazon: [
        "Vainilla"
      ],
      fondo: [
        "Crema batida",
        "Caramelo"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "eilish",
    nombre: "Eilish",
    marca: "Billie Eilish",
    genero: "mujer",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/eilish.webp",
    descripcion: "Ámbar gourmand con vainilla cremosa y almizcle cálido, suave y envolvente. Muy cómodo de día y de noche.",
    notas: {
      salida: [
        "Pétalos azucarados"
      ],
      corazon: [
        "Vainilla cremosa"
      ],
      fondo: [
        "Almizcle cálido"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "odyssey-marshmallow",
    nombre: "Odyssey Marshmallow",
    marca: "Armaf",
    genero: "unisex",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/odyssey-marshmallow.webp",
    descripcion: "Gourmand juguetón: frutas jugosas, malvavisco y crema de mascarpone sobre vainilla y praliné. Para quien ama lo dulce, cómodo de día o en salidas casuales.",
    notas: {
      salida: [
        "Manzana rosa",
        "Coco",
        "Limón",
        "Peonía"
      ],
      corazon: [
        "Fresa",
        "Durazno",
        "Frambuesa",
        "Malvavisco"
      ],
      fondo: [
        "Mascarpone",
        "Vainilla",
        "Praliné",
        "Haba tonka",
        "Ámbar"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "nebras",
    nombre: "Nebras",
    marca: "Lattafa",
    genero: "unisex",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/nebras.webp",
    descripcion: "Frutos rojos y mandarina que se funden en cacao, vainilla y azúcar. Cálido y goloso, perfecto para noches y días fríos.",
    notas: {
      salida: [
        "Frutos rojos",
        "Mandarina"
      ],
      corazon: [
        "Vainilla",
        "Cacao",
        "Rosa"
      ],
      fondo: [
        "Azúcar",
        "Haba tonka",
        "Ámbar",
        "Almizcle"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "khamrah-waha",
    nombre: "Khamrah Waha",
    marca: "Lattafa",
    genero: "unisex",
    familia: "acuatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/khamrah-waha.webp",
    descripcion: "La versión fresca y marina de la línea Khamrah: cítricos y pepino que terminan en una base cremosa de vainilla y almizcle. Limpia pero con presencia, ideal para el día y el calor.",
    notas: {
      salida: [
        "Pepino",
        "Bergamota",
        "Yuzu",
        "Enebro"
      ],
      corazon: [
        "Jengibre",
        "Iris",
        "Salvia",
        "Sal marina"
      ],
      fondo: [
        "Akigalawood",
        "Haba tonka",
        "Vainilla",
        "Almizcle"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "dia"
  },
  {
    id: "ana-abiyedh",
    nombre: "Ana Abiyedh",
    marca: "Lattafa",
    genero: "unisex",
    familia: "citrico",
    presentacion: "60 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/ana-abiyedh.webp",
    descripcion: "Limpio y luminoso: cítricos frescos sobre vainilla suave y almizcle, con un fondo ligeramente ambarado. Fácil de llevar en la oficina o a diario.",
    notas: {
      salida: [
        "Bergamota",
        "Naranja"
      ],
      corazon: [
        "Vainilla",
        "Pera"
      ],
      fondo: [
        "Almizcle",
        "Ámbar"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "badee-al-oud-sublime",
    nombre: "Badee Al Oud Sublime",
    marca: "Lattafa",
    genero: "unisex",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/badee-al-oud-sublime.webp",
    descripcion: "Manzana y lichi jugosos con rosa y jazmín, sobre un fondo cálido de vainilla y pachulí. Elegante y envolvente, de tarde y de noche.",
    notas: {
      salida: [
        "Manzana",
        "Lichi",
        "Rosa"
      ],
      corazon: [
        "Ciruela",
        "Jazmín"
      ],
      fondo: [
        "Vainilla",
        "Musgo",
        "Pachulí"
      ]
    },
    intensidad: 3,
    duracion: 4,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "ajwad",
    nombre: "Ajwad",
    marca: "Lattafa",
    genero: "unisex",
    familia: "frutal",
    presentacion: "60 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/ajwad.webp",
    descripcion: "Frutal y dulce, con flores suaves y un fondo de vainilla y ámbar. Alegre y fácil de llevar, para el día o una salida.",
    notas: {
      salida: [
        "Notas frutales"
      ],
      corazon: [
        "Jazmín",
        "Rosa"
      ],
      fondo: [
        "Ámbar",
        "Vainilla",
        "Almizcle",
        "Cedro"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "amber-rouge",
    nombre: "Amber Rouge",
    marca: "Orientica",
    genero: "unisex",
    familia: "oriental",
    presentacion: "80 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/amber-rouge.webp",
    descripcion: "Ámbar amaderado y especiado con azafrán y jazmín, de fondo ahumado y dulce. Opulento y sensual, en un frasco joya que se luce solo.",
    notas: {
      salida: [
        "Azafrán",
        "Jazmín"
      ],
      corazon: [
        "Madera de ámbar",
        "Ámbar gris"
      ],
      fondo: [
        "Cedro",
        "Resina de abeto"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "amber-oud-ruby",
    nombre: "Amber Oud Ruby Edition",
    marca: "Al Haramain",
    genero: "unisex",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/amber-oud-ruby.webp",
    descripcion: "Oriental cremoso y especiado: azafrán y almendra dulce sobre un fondo cálido de ámbar y maderas. Elegante, brilla en las noches y el clima fresco.",
    notas: {
      salida: [
        "Azafrán",
        "Almendra amarga"
      ],
      corazon: [
        "Jazmín egipcio",
        "Cedro"
      ],
      fondo: [
        "Ámbar gris",
        "Almizcle amaderado"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "amber-oud-gold",
    nombre: "Amber Oud Gold Edition",
    marca: "Al Haramain",
    genero: "unisex",
    familia: "oriental",
    presentacion: "120 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/amber-oud-gold.webp",
    descripcion: "Dulce y frutal, con melón y piña sobre un fondo ambarado y vainillado. Llama la atención y deja una estela cálida, de día o de noche.",
    notas: {
      salida: [
        "Bergamota",
        "Notas verdes"
      ],
      corazon: [
        "Melón",
        "Piña",
        "Ámbar"
      ],
      fondo: [
        "Maderas",
        "Vainilla",
        "Almizcle"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "rayhaan-elixir",
    nombre: "Elixir",
    marca: "Rayhaan",
    genero: "unisex",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/rayhaan-elixir.webp",
    descripcion: "Lavanda y bergamota al abrir, miel en el corazón y una base cálida de vainilla y benjuí. Pensado para otoño, invierno y las noches.",
    notas: {
      salida: [
        "Bergamota",
        "Lavanda"
      ],
      corazon: [
        "Artemisa",
        "Miel"
      ],
      fondo: [
        "Benjuí",
        "Vainilla",
        "Haba tonka"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 3,
    momento: "noche"
  },
  {
    id: "eilish-no2",
    nombre: "Eilish No. 2",
    marca: "Billie Eilish",
    genero: "unisex",
    familia: "amaderado",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/eilish-no2.webp",
    descripcion: "Cálido y amaderado con almizcle y flores suaves; algo oscuro, íntimo y con carácter. Para la tarde y la noche.",
    notas: {
      salida: [
        "Flor de manzano"
      ],
      corazon: [
        "Amapola",
        "Flores húmedas"
      ],
      fondo: [
        "Palo santo",
        "Almizcle",
        "Maderas"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "xerjoff-erba-pura",
    nombre: "Erba Pura",
    marca: "Xerjoff",
    genero: "unisex",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/xerjoff-erba-pura.webp",
    descripcion: "Cítricos mediterráneos y fruta dulce sobre ámbar y vainilla. Intenso, alegre y con gran proyección, para el día y el calor.",
    notas: {
      salida: [
        "Naranja siciliana",
        "Limón",
        "Bergamota"
      ],
      corazon: [
        "Frutas"
      ],
      fondo: [
        "Almizcle blanco",
        "Ámbar",
        "Vainilla"
      ]
    },
    intensidad: 5,
    duracion: 5,
    estela: 5,
    momento: "dia"
  },
  {
    id: "xerjoff-erba-gold",
    nombre: "Erba Gold",
    marca: "Xerjoff",
    genero: "unisex",
    familia: "citrico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/xerjoff-erba-gold.webp",
    descripcion: "Una explosión de cítricos y jengibre con fruta jugosa y fondo especiado. Fresco y energético, ideal para el verano.",
    notas: {
      salida: [
        "Limón de Amalfi",
        "Naranja",
        "Bergamota",
        "Jengibre"
      ],
      corazon: [
        "Manzana verde",
        "Melón",
        "Pera"
      ],
      fondo: [
        "Canela",
        "Cardamomo",
        "Almizcle",
        "Ámbar",
        "Vainilla"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "dia"
  },
  {
    id: "xerjoff-naxos",
    nombre: "1861 Naxos",
    marca: "Xerjoff",
    genero: "unisex",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/xerjoff-naxos.webp",
    descripcion: "Miel, tabaco y vainilla con un arranque cítrico de lavanda. Cálido, dulce y adictivo, para noches y clima fresco.",
    notas: {
      salida: [
        "Bergamota",
        "Limón",
        "Lavanda"
      ],
      corazon: [
        "Jazmín sambac",
        "Canela",
        "Miel"
      ],
      fondo: [
        "Hoja de tabaco",
        "Haba tonka",
        "Vainilla"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "montale-arabians-tonka",
    nombre: "Arabians Tonka",
    marca: "Montale",
    genero: "unisex",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/montale-arabians-tonka.webp",
    descripcion: "Oud, rosa y azafrán sobre tonka dulce y ámbar. Opulento y envolvente, para la noche y el invierno.",
    notas: {
      salida: [
        "Bergamota",
        "Azafrán"
      ],
      corazon: [
        "Rosa búlgara",
        "Oud"
      ],
      fondo: [
        "Ámbar",
        "Musgo de roble",
        "Haba tonka",
        "Azúcar moreno",
        "Almizcle blanco"
      ]
    },
    intensidad: 5,
    duracion: 5,
    estela: 5,
    momento: "noche"
  },
  {
    id: "game-of-spades-trick",
    nombre: "Game of Spades Trick",
    marca: "Jo Milano",
    genero: "unisex",
    familia: "aromatico",
    presentacion: "100 ml · Parfum",
    precio: null,
    imagen: "img/perfumes/game-of-spades-trick.webp",
    descripcion: "Cítrico y herbal con un corazón limpio de geranio y un fondo ahumado de té e incienso. Fresco pero con carácter.",
    notas: {
      salida: [
        "Bergamota",
        "Hierba limón"
      ],
      corazon: [
        "Geranio"
      ],
      fondo: [
        "Té mate",
        "Incienso",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "summer-hammer",
    nombre: "Summer Hammer",
    marca: "Lorenzo Pazzaglia",
    genero: "unisex",
    familia: "frutal",
    presentacion: "50 ml · Extrait de Parfum",
    precio: null,
    imagen: "img/perfumes/summer-hammer.webp",
    descripcion: "Una explosión tropical de mango, piña y coco cremoso sobre sándalo. Veraniego y adictivo, para el día y el calor.",
    notas: {
      salida: [
        "Mango",
        "Piña",
        "Bergamota"
      ],
      corazon: [
        "Coco"
      ],
      fondo: [
        "Sándalo",
        "Ron blanco"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "dia"
  },
  {
    id: "asad-bourbon",
    nombre: "Asad Bourbon",
    marca: "Lattafa",
    genero: "unisex",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/asad-bourbon.webp",
    descripcion: "Dulce y cálido, con cacao, vainilla y especias suaves sobre un fondo ambarado. Ideal para clima fresco y noches.",
    notas: {
      salida: [
        "Pimienta rosa",
        "Lavanda",
        "Ciruela mirabel"
      ],
      corazon: [
        "Cacao",
        "Davana",
        "Nuez moscada"
      ],
      fondo: [
        "Vetiver",
        "Vainilla bourbon",
        "Ámbar"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "khamrah",
    nombre: "Khamrah",
    marca: "Lattafa",
    genero: "unisex",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/khamrah.webp",
    descripcion: "Dulce y especiado, con dátiles, praliné y vainilla. Muy envolvente, pensado para el frío y las noches.",
    notas: {
      salida: [
        "Canela",
        "Nuez moscada",
        "Bergamota"
      ],
      corazon: [
        "Dátiles",
        "Praliné",
        "Tuberosa"
      ],
      fondo: [
        "Vainilla",
        "Haba tonka",
        "Madera de ámbar",
        "Mirra",
        "Benjuí"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "khamrah-qahwa",
    nombre: "Khamrah Qahwa",
    marca: "Lattafa",
    genero: "unisex",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/khamrah-qahwa.webp",
    descripcion: "Café y especias dulces con praliné y vainilla. Un gourmand cálido para tardes y noches frías.",
    notas: {
      salida: [
        "Canela",
        "Cardamomo",
        "Jengibre"
      ],
      corazon: [
        "Praliné",
        "Frutas confitadas",
        "Flores blancas"
      ],
      fondo: [
        "Café",
        "Vainilla",
        "Haba tonka",
        "Benjuí",
        "Almizcle"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "khamrah-dukhan",
    nombre: "Khamrah Dukhan",
    marca: "Lattafa",
    genero: "unisex",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/khamrah-dukhan.webp",
    descripcion: "La variante ahumada de Khamrah, con tabaco, incienso y ámbar. Más intensa, para noches y clima fresco.",
    notas: {
      salida: [
        "Especias",
        "Pimienta de Jamaica",
        "Mandarina"
      ],
      corazon: [
        "Incienso",
        "Láudano",
        "Azahar",
        "Pachulí"
      ],
      fondo: [
        "Tabaco",
        "Praliné",
        "Ámbar",
        "Haba tonka"
      ]
    },
    intensidad: 5,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "nebras-elixir",
    nombre: "Nebras Elixir",
    marca: "Lattafa",
    genero: "unisex",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/nebras-elixir.webp",
    descripcion: "Dulce y cremoso, con leche, vainilla y almizcle. Un gourmand suave y reconfortante.",
    notas: {
      salida: [
        "Leche",
        "Crema"
      ],
      corazon: [
        "Heliotropo",
        "Caña de azúcar"
      ],
      fondo: [
        "Ambroxan",
        "Vainilla",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "musamam-white-intense",
    nombre: "Musamam White Intense",
    marca: "Lattafa",
    genero: "unisex",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/musamam-white-intense.webp",
    descripcion: "Cálido y cremoso, con coco, especias y madera suave. Elegante y versátil para el día a día.",
    notas: {
      salida: [
        "Especias",
        "Bergamota",
        "Naranja"
      ],
      corazon: [
        "Coco",
        "Ylang ylang",
        "Ambroxan"
      ],
      fondo: [
        "Sándalo",
        "Almizcle",
        "Benjuí"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "victoria",
    nombre: "Victoria",
    marca: "Lattafa",
    genero: "unisex",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/victoria.webp",
    descripcion: "Cítrico dulce de tarta de limón con neroli y vainilla. Alegre, ligero y para cualquier ocasión.",
    notas: {
      salida: [
        "Tarta de limón y merengue"
      ],
      corazon: [
        "Neroli"
      ],
      fondo: [
        "Vainilla"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "9pm-elixir",
    nombre: "9 PM Elixir",
    marca: "Afnan",
    genero: "unisex",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/9pm-elixir.webp",
    descripcion: "Oriental especiado con cuero ahumado y resinas ambaradas, oscuro e intenso. Para noches y ocasiones especiales.",
    notas: {
      salida: [
        "Nuez moscada",
        "Elemí",
        "Cardamomo"
      ],
      corazon: [
        "Pimienta de Jamaica",
        "Lavandín",
        "Cuero"
      ],
      fondo: [
        "Cisto",
        "Láudano",
        "Pachulí",
        "Vainilla"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "9am-dive",
    nombre: "9 AM Dive",
    marca: "Afnan",
    genero: "unisex",
    familia: "acuatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/9am-dive.webp",
    descripcion: "Fresco, helado y limpio, con menta y limón, y un fondo suave amaderado. Ideal para el día y el verano.",
    notas: {
      salida: [
        "Limón",
        "Pimienta rosa",
        "Menta",
        "Grosella negra"
      ],
      corazon: [
        "Manzana",
        "Incienso",
        "Cedro"
      ],
      fondo: [
        "Pachulí",
        "Jazmín",
        "Jengibre",
        "Sándalo"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "9pm-rebel",
    nombre: "9 PM Rebel",
    marca: "Afnan",
    genero: "unisex",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/9pm-rebel.webp",
    descripcion: "Frutal y dulce, con manzana y piña sobre vainilla, caramelo y maderas. Juvenil y con buena proyección, para salidas nocturnas.",
    notas: {
      salida: [
        "Manzana verde",
        "Piña",
        "Mandarina"
      ],
      corazon: [
        "Cedro",
        "Vainilla",
        "Musgo de roble"
      ],
      fondo: [
        "Ámbar gris",
        "Caramelo",
        "Almizcle",
        "Maderas secas"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "9pm-night-out",
    nombre: "9 PM Night Out",
    marca: "Afnan",
    genero: "unisex",
    familia: "gourmand",
    presentacion: "100 ml · Extrait de Parfum",
    precio: null,
    imagen: "img/perfumes/9pm-night-out.webp",
    descripcion: "Dulce y licoroso, con coñac y toffee sobre maderas y ante. Intenso y llamativo, para la noche.",
    notas: {
      salida: [
        "Pitahaya",
        "Lavanda",
        "Coñac",
        "Manzana",
        "Bergamota"
      ],
      corazon: [
        "Toffee",
        "Cardamomo",
        "Ante",
        "Cedro"
      ],
      fondo: [
        "Haba tonka",
        "Ambrofix",
        "Akigalawood",
        "Pachulí"
      ]
    },
    intensidad: 5,
    duracion: 5,
    estela: 4,
    momento: "noche"
  },
  {
    id: "odyssey-mandarin-sky-elixir",
    nombre: "Odyssey Mandarin Sky Elixir",
    marca: "Armaf",
    genero: "unisex",
    familia: "citrico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/odyssey-mandarin-sky-elixir.webp",
    descripcion: "Mandarina brillante con un corazón de caramelo e incienso y fondo de vainilla y vetiver. Para el día y noches templadas.",
    notas: {
      salida: [
        "Mandarina",
        "Naranja",
        "Lavanda",
        "Cardamomo"
      ],
      corazon: [
        "Caramelo",
        "Haba tonka",
        "Incienso"
      ],
      fondo: [
        "Vainilla",
        "Vetiver"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "khadlaj-island",
    nombre: "Island",
    marca: "Khadlaj",
    genero: "unisex",
    familia: "frutal",
    presentacion: "100 ml · Extrait de Parfum",
    precio: null,
    imagen: "img/perfumes/khadlaj-island.webp",
    descripcion: "Piña y coco tropicales sobre un fondo cremoso de tonka y sándalo. Fresco y dulce, ideal para el día y el verano.",
    notas: {
      salida: [
        "Piña",
        "Jengibre",
        "Ciprés"
      ],
      corazon: [
        "Coco",
        "Maderas"
      ],
      fondo: [
        "Haba tonka",
        "Sándalo",
        "Ámbar"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "rayhaan-tropical-vibe",
    nombre: "Tropical Vibe",
    marca: "Rayhaan",
    genero: "unisex",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/rayhaan-tropical-vibe.webp",
    descripcion: "Mango y piña jugosos con coco y flores blancas sobre una base ambarada suave. Veraniego, para el día.",
    notas: {
      salida: [
        "Mango",
        "Piña",
        "Bergamota"
      ],
      corazon: [
        "Flores blancas",
        "Brisa marina",
        "Coco"
      ],
      fondo: [
        "Ámbar",
        "Sándalo",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "amber-oud-aqua-dubai",
    nombre: "Amber Oud Aqua Dubai",
    marca: "Al Haramain",
    genero: "unisex",
    familia: "frutal",
    presentacion: "100 ml · Extrait de Parfum",
    precio: null,
    imagen: "img/perfumes/amber-oud-aqua-dubai.webp",
    descripcion: "Fresco, frutal y verde, con melón y piña sobre una base suave de ámbar y vainilla. Ligero y luminoso, para el día y el calor.",
    notas: {
      salida: [
        "Bergamota",
        "Notas verdes",
        "Mandarina"
      ],
      corazon: [
        "Melón",
        "Grosella negra",
        "Piña"
      ],
      fondo: [
        "Almizcle",
        "Gálbano",
        "Vainilla"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "club-de-nuit-sillage",
    nombre: "Club de Nuit Sillage",
    marca: "Armaf",
    genero: "unisex",
    familia: "citrico",
    presentacion: "105 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/club-de-nuit-sillage.webp",
    descripcion: "Cítrico fresco que pasa a un fondo amaderado y almizclado, limpio y elegante. Muy bueno para el día y la oficina.",
    notas: {
      salida: [
        "Bergamota",
        "Limón",
        "Jengibre",
        "Grosella negra"
      ],
      corazon: [
        "Rosa",
        "Iris",
        "Jazmín"
      ],
      fondo: [
        "Ambroxan",
        "Almizcle",
        "Sándalo",
        "Cedro"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "badee-al-oud-honor-glory",
    nombre: "Badee Al Oud Honor & Glory",
    marca: "Lattafa",
    genero: "unisex",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/badee-al-oud-honor-glory.webp",
    descripcion: "Crème brûlée y piña con un corazón especiado y cálido. Llamativo y goloso, ideal para noches y clima fresco.",
    notas: {
      salida: [
        "Piña",
        "Crème brûlée"
      ],
      corazon: [
        "Canela",
        "Cúrcuma",
        "Pimienta negra",
        "Benjuí"
      ],
      fondo: [
        "Vainilla",
        "Sándalo",
        "Cashmeran",
        "Musgo"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "badee-al-oud-amethyst",
    nombre: "Badee Al Oud Amethyst",
    marca: "Lattafa",
    genero: "unisex",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/badee-al-oud-amethyst.webp",
    descripcion: "Rosas y oud sobre ámbar y vainilla, cálido y envolvente. Para la noche o el clima frío, y se nota bastante.",
    notas: {
      salida: [
        "Pimienta rosa",
        "Bergamota"
      ],
      corazon: [
        "Rosa turca",
        "Rosa búlgara",
        "Jazmín"
      ],
      fondo: [
        "Oud",
        "Ámbar",
        "Vainilla"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "lattafa-atlas",
    nombre: "Atlas",
    marca: "Lattafa",
    genero: "unisex",
    familia: "acuatico",
    presentacion: "55 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/lattafa-atlas.webp",
    descripcion: "Fresco, marino y salado, con iris y un fondo suave de madera y musgo. Limpio y fácil de usar de día y con calor.",
    notas: {
      salida: [
        "Sal",
        "Notas marinas",
        "Limón"
      ],
      corazon: [
        "Iris",
        "Davana"
      ],
      fondo: [
        "Ámbar gris",
        "Sándalo",
        "Musgo de roble"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "vulcan-feu",
    nombre: "Vulcan Feu",
    marca: "French Avenue",
    genero: "unisex",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/vulcan-feu.webp",
    descripcion: "Abre frutal y chispeante, con mango y jengibre, y cierra dulce y amaderado. Divertido y llamativo, para el día y el calor.",
    notas: {
      salida: [
        "Jengibre",
        "Mango",
        "Limón",
        "Ruibarbo"
      ],
      corazon: [
        "Jazmín",
        "Violeta",
        "Praliné",
        "Pimienta rosa"
      ],
      fondo: [
        "Cedro",
        "Ámbar gris",
        "Haba tonka",
        "Musgo"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "aether-extrait",
    nombre: "Aether Extrait",
    marca: "French Avenue",
    genero: "unisex",
    familia: "aromatico",
    presentacion: "100 ml · Extrait de Parfum",
    precio: null,
    imagen: "img/perfumes/aether-extrait.webp",
    descripcion: "Fresco, verde y cítrico, con un fondo limpio de madera y musgo. Para la oficina y los días cálidos.",
    notas: {
      salida: [
        "Manzana verde",
        "Bergamota",
        "Mandarina"
      ],
      corazon: [
        "Petitgrain",
        "Cedro",
        "Violeta"
      ],
      fondo: [
        "Musgo de roble",
        "Almizcle",
        "Madera de ámbar"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "azzure-aoud",
    nombre: "Azzure Aoud",
    marca: "French Avenue",
    genero: "unisex",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/azzure-aoud.webp",
    descripcion: "Oud con azafrán, rosa y cuero, suavizado por vainilla y ámbar. Profundo y elegante, para la noche y el clima fresco.",
    notas: {
      salida: [
        "Maracuyá",
        "Azafrán",
        "Rosa"
      ],
      corazon: [
        "Oud",
        "Pachulí",
        "Benjuí"
      ],
      fondo: [
        "Cuero",
        "Vainilla",
        "Ámbar"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "his-confession",
    nombre: "His Confession",
    marca: "Lattafa",
    genero: "hombre",
    familia: "amaderado",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/his-confession.webp",
    descripcion: "Especiado y aromático al abrir, con iris y benjuí en el corazón y un fondo de vainilla, maderas e incienso. Masculino y elegante, para la noche.",
    notas: {
      salida: [
        "Mandarina",
        "Canela",
        "Lavanda"
      ],
      corazon: [
        "Iris",
        "Ciprés",
        "Benjuí"
      ],
      fondo: [
        "Vainilla",
        "Haba tonka",
        "Cedro",
        "Incienso",
        "Ámbar"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "hawas-fire",
    nombre: "Hawas Fire",
    marca: "Rasasi",
    genero: "hombre",
    familia: "acuatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/hawas-fire.webp",
    descripcion: "Fresco y marino con un fondo ambarado y mineral que le da un aire moderno. Funciona muy bien de día y en clima cálido, con buena presencia.",
    notas: {
      salida: [
        "Salvia esclarea"
      ],
      corazon: [
        "Notas marinas",
        "Jazmín egipcio"
      ],
      fondo: [
        "Ámbar",
        "Notas minerales",
        "Ámbar gris"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "dia"
  },
  {
    id: "odyssey-mandarin-sky",
    nombre: "Odyssey Mandarin Sky",
    marca: "Armaf",
    genero: "hombre",
    familia: "citrico",
    presentacion: "100 ml · Eau de Parfum · Edición limitada",
    precio: null,
    imagen: "img/perfumes/odyssey-mandarin-sky.webp",
    descripcion: "Cítrico y dulce a la vez: mandarina brillante sobre caramelo y haba tonka, con fondo amaderado. Alegre y juvenil, ideal para el día y el calor.",
    notas: {
      salida: [
        "Mandarina",
        "Naranja",
        "Azafrán",
        "Salvia"
      ],
      corazon: [
        "Caramelo",
        "Haba tonka",
        "Tagetes"
      ],
      fondo: [
        "Ambroxan",
        "Vetiver",
        "Cedro"
      ]
    },
    intensidad: 4,
    duracion: 3,
    estela: 4,
    momento: "dia"
  },
  {
    id: "valentino-uomo-born-in-roma",
    nombre: "Uomo Born in Roma",
    marca: "Valentino",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/valentino-uomo-born-in-roma.webp",
    descripcion: "Aromático y especiado con un fondo amaderado de vetiver, moderno y urbano. Versátil para el día a día, la oficina o salidas casuales.",
    notas: {
      salida: [
        "Salvia",
        "Jengibre",
        "Bergamota"
      ],
      corazon: [
        "Lavanda",
        "Violeta"
      ],
      fondo: [
        "Vetiver",
        "Cedro",
        "Madera de ámbar"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "valentino-uomo-extradose",
    nombre: "Uomo Born in Roma Extradose",
    marca: "Valentino",
    genero: "hombre",
    familia: "oriental",
    presentacion: "100 ml · Parfum",
    precio: null,
    imagen: "img/perfumes/valentino-uomo-extradose.webp",
    descripcion: "Más denso y dulce: lavanda cremosa sobre vainilla y ámbar, con gran presencia. Para noches y clima fresco.",
    notas: {
      salida: [
        "Lavanda",
        "Bergamota"
      ],
      corazon: [
        "Salvia",
        "Cardamomo"
      ],
      fondo: [
        "Vainilla",
        "Haba tonka",
        "Ámbar"
      ]
    },
    intensidad: 5,
    duracion: 5,
    estela: 4,
    momento: "noche"
  },
  {
    id: "valentino-uomo-purple-melancholia",
    nombre: "Uomo Born in Roma Purple Melancholia",
    marca: "Valentino",
    genero: "hombre",
    familia: "amaderado",
    presentacion: "100 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/valentino-uomo-purple-melancholia.webp",
    descripcion: "Ámbar amaderado con un toque cremoso de coco y especias suaves, más cálido que el clásico. Para otoño, invierno y noches informales.",
    notas: {
      salida: [
        "Bergamota",
        "Cardamomo"
      ],
      corazon: [
        "Lavanda",
        "Coco"
      ],
      fondo: [
        "Madera de ámbar"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "valentino-uomo-intense",
    nombre: "Uomo Born in Roma Intense",
    marca: "Valentino",
    genero: "hombre",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/valentino-uomo-intense.webp",
    descripcion: "Ámbar dulce y especiado, con vainilla y lavandín sobre vetiver; cálido y llamativo. Para noches y temporada fría.",
    notas: {
      salida: [
        "Vainilla"
      ],
      corazon: [
        "Lavandín"
      ],
      fondo: [
        "Vetiver"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "bad-boy",
    nombre: "Bad Boy",
    marca: "Carolina Herrera",
    genero: "hombre",
    familia: "amaderado",
    presentacion: "100 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/bad-boy.webp",
    descripcion: "Contraste picante y dulce: pimienta y salvia sobre cacao y haba tonka. Seductor y atrevido, para la noche o el clima fresco.",
    notas: {
      salida: [
        "Bergamota",
        "Pimienta blanca"
      ],
      corazon: [
        "Salvia",
        "Cedro",
        "Pimienta rosa"
      ],
      fondo: [
        "Haba tonka",
        "Cacao",
        "Ámbar"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "bad-boy-cobalt-elixir",
    nombre: "Bad Boy Cobalt Elixir",
    marca: "Carolina Herrera",
    genero: "hombre",
    familia: "amaderado",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/bad-boy-cobalt-elixir.webp",
    descripcion: "Una versión más profunda y dulce de Cobalt, con trufa y vainilla sobre una base amaderada. Para la noche y el invierno.",
    notas: {
      salida: [
        "Salvia",
        "Pimienta negra"
      ],
      corazon: [
        "Trufa negra"
      ],
      fondo: [
        "Vainilla"
      ]
    },
    intensidad: 4,
    duracion: 3,
    estela: 4,
    momento: "noche"
  },
  {
    id: "212-men-nyc",
    nombre: "212 Men NYC",
    marca: "Carolina Herrera",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/212-men-nyc.webp",
    descripcion: "Aromático y fresco con un toque floral limpio y almizclado. Fácil de llevar a diario y a la oficina.",
    notas: {
      salida: [
        "Hojas de limón",
        "Pasto"
      ],
      corazon: [
        "Gardenia",
        "Lavanda"
      ],
      fondo: [
        "Sándalo",
        "Almizcle blanco"
      ]
    },
    intensidad: 2,
    duracion: 3,
    estela: 2,
    momento: "dia"
  },
  {
    id: "212-vip-black",
    nombre: "212 VIP Black",
    marca: "Carolina Herrera",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/212-vip-black.webp",
    descripcion: "Aromático con acorde de cuero, nocturno y fiestero. Dulce y fresco a la vez, pensado para salir de noche.",
    notas: {
      salida: [
        "Ajenjo",
        "Anís",
        "Hinojo"
      ],
      corazon: [
        "Lavanda",
        "Cuero"
      ],
      fondo: [
        "Vainilla",
        "Almizcle"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "gentleman-reserve-privee",
    nombre: "Gentleman Réserve Privée",
    marca: "Givenchy",
    genero: "hombre",
    familia: "amaderado",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/gentleman-reserve-privee.webp",
    descripcion: "Ámbar vainillado con acorde de whisky y un corazón cremoso de iris y castaña. Elegante y cálido, para otoño, invierno o eventos.",
    notas: {
      salida: [
        "Bergamota"
      ],
      corazon: [
        "Iris",
        "Castaña"
      ],
      fondo: [
        "Whisky",
        "Ámbar",
        "Maderas"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "halloween-man",
    nombre: "Halloween Man",
    marca: "Halloween",
    genero: "hombre",
    familia: "oriental",
    presentacion: "125 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/halloween-man.webp",
    descripcion: "Especiado y dulce con un toque de cuero y vainilla; seductor y juvenil. Para la noche y el clima fresco.",
    notas: {
      salida: [
        "Mandarina",
        "Albahaca",
        "Hoja de violeta"
      ],
      corazon: [
        "Canela",
        "Jengibre",
        "Lavanda"
      ],
      fondo: [
        "Vainilla",
        "Ámbar",
        "Almizcle",
        "Cuero"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "noche"
  },
  {
    id: "a-men",
    nombre: "A*Men",
    marca: "Mugler",
    genero: "hombre",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/a-men.webp",
    descripcion: "Un clásico muy potente de café, pachulí y vainilla con un toque de menta. Ideal para invierno y la noche; con pocos sprays basta.",
    notas: {
      salida: [
        "Menta",
        "Lavanda"
      ],
      corazon: [
        "Café tostado"
      ],
      fondo: [
        "Pachulí",
        "Vainilla",
        "Haba tonka",
        "Almizcle"
      ]
    },
    intensidad: 5,
    duracion: 4,
    estela: 5,
    momento: "noche"
  },
  {
    id: "tommy",
    nombre: "Tommy",
    marca: "Tommy Hilfiger",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/tommy.webp",
    descripcion: "Fresco y aromático con manzana, lavanda y madera suave; un clásico informal y limpio. Para el día, el calor y la oficina.",
    notas: {
      salida: [
        "Manzana",
        "Bergamota",
        "Menta"
      ],
      corazon: [
        "Lavanda",
        "Mandarina"
      ],
      fondo: [
        "Cedro",
        "Ámbar",
        "Flor de algodón"
      ]
    },
    intensidad: 2,
    duracion: 2,
    estela: 2,
    momento: "dia"
  },
  {
    id: "most-wanted-intense",
    nombre: "The Most Wanted Intense",
    marca: "Azzaro",
    genero: "hombre",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum Intense",
    precio: null,
    imagen: "img/perfumes/most-wanted-intense.webp",
    descripcion: "Dulce y especiado, con toffee y cardamomo sobre ámbar amaderado. Muy seductor para noches y clima fresco.",
    notas: {
      salida: [
        "Cardamomo"
      ],
      corazon: [
        "Toffee"
      ],
      fondo: [
        "Madera de ámbar"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "scandal-pour-homme-le-parfum",
    nombre: "Scandal Pour Homme Le Parfum",
    marca: "Jean Paul Gaultier",
    genero: "hombre",
    familia: "amaderado",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/scandal-pour-homme-le-parfum.webp",
    descripcion: "Ámbar amaderado y dulce, con geranio, haba tonka y sándalo; intenso y llamativo. Para la noche y el clima fresco.",
    notas: {
      salida: [],
      corazon: [
        "Geranio"
      ],
      fondo: [
        "Haba tonka",
        "Sándalo"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "asad",
    nombre: "Asad",
    marca: "Lattafa",
    genero: "hombre",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/asad.webp",
    descripcion: "Ámbar especiado y oscuro, con tabaco y café que le dan un aire intenso y masculino. Para noches frescas y ocasiones en las que quieras dejar huella.",
    notas: {
      salida: [
        "Pimienta negra",
        "Piña",
        "Tabaco"
      ],
      corazon: [
        "Pachulí",
        "Café",
        "Iris"
      ],
      fondo: [
        "Vainilla",
        "Ámbar",
        "Maderas secas",
        "Benjuí"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "asad-elixir",
    nombre: "Asad Elixir",
    marca: "Lattafa",
    genero: "hombre",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/asad-elixir.webp",
    descripcion: "La versión más profunda de Asad, con azafrán, tabaco ahumado y resinas. Para la noche y para quien busca carácter.",
    notas: {
      salida: [
        "Pimienta rosa",
        "Azafrán",
        "Pomelo"
      ],
      corazon: [
        "Tabaco",
        "Cedro",
        "Vainilla"
      ],
      fondo: [
        "Pachulí",
        "Olíbano",
        "Ámbar"
      ]
    },
    intensidad: 5,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "hawas-for-him",
    nombre: "Hawas for Him",
    marca: "Rasasi",
    genero: "hombre",
    familia: "acuatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/hawas-for-him.webp",
    descripcion: "Fresco, cítrico y marino con un toque frutal; huele limpio y deportivo. Ideal para el día y el calor, para un hombre activo.",
    notas: {
      salida: [
        "Manzana",
        "Bergamota",
        "Limón",
        "Piña",
        "Pera"
      ],
      corazon: [
        "Notas acuáticas",
        "Melón",
        "Violeta",
        "Flor de naranjo"
      ],
      fondo: [
        "Sándalo",
        "Cedro",
        "Almizcle",
        "Ámbar gris"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "hawas-ice",
    nombre: "Hawas Ice",
    marca: "Rasasi",
    genero: "hombre",
    familia: "acuatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/hawas-ice.webp",
    descripcion: "Frescura helada de cítricos y manzana con un fondo ámbar y amaderado limpio. Muy versátil, para el día y el verano.",
    notas: {
      salida: [
        "Manzana",
        "Limón italiano",
        "Bergamota siciliana",
        "Anís estrellado"
      ],
      corazon: [
        "Ciruela",
        "Flor de naranjo",
        "Cardamomo"
      ],
      fondo: [
        "Almizcle",
        "Ámbar",
        "Madera flotante",
        "Musgo"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "hawas-elixir",
    nombre: "Hawas Elixir",
    marca: "Rasasi",
    genero: "hombre",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/hawas-elixir.webp",
    descripcion: "Dulce y cálido, con vainilla, chocolate y tabaco sobre un toque fresco de menta. Perfecto para noches y clima fresco.",
    notas: {
      salida: [
        "Menta",
        "Bergamota",
        "Artemisa"
      ],
      corazon: [
        "Vainilla",
        "Benjuí",
        "Lavanda",
        "Chocolate negro"
      ],
      fondo: [
        "Miel",
        "Haba tonka",
        "Tabaco",
        "Almizcle blanco"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "hawas-chrome",
    nombre: "Hawas Chrome",
    marca: "Rasasi",
    genero: "hombre",
    familia: "frutal",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/hawas-chrome.webp",
    descripcion: "Frutal tropical y jugoso con fondo dulce de ámbar y vainilla. Alegre y energético, para el día o salidas casuales.",
    notas: {
      salida: [
        "Frutas amarillas",
        "Durazno",
        "Naranja"
      ],
      corazon: [
        "Mango",
        "Maracuyá"
      ],
      fondo: [
        "Ámbar",
        "Vainilla",
        "Almizcle"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "hawas-malibu",
    nombre: "Hawas Malibu",
    marca: "Rasasi",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/hawas-malibu.webp",
    descripcion: "Cítrico y soleado con lavanda y un fondo amaderado cálido, como una brisa de playa. Versátil, del día a la tarde.",
    notas: {
      salida: [
        "Piña",
        "Naranja",
        "Pomelo"
      ],
      corazon: [
        "Iris",
        "Lavanda",
        "Ámbar"
      ],
      fondo: [
        "Haba tonka",
        "Cashmeran",
        "Almizcle",
        "Pachulí"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "hawas-thunder",
    nombre: "Hawas Thunder",
    marca: "Rasasi",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/hawas-thunder.webp",
    descripcion: "Fresco y especiado, con manzana y jengibre sobre un fondo ambarado y amaderado. Moderno y con carácter, para el día o la noche.",
    notas: {
      salida: [
        "Manzana",
        "Bergamota",
        "Jengibre",
        "Mandarina"
      ],
      corazon: [
        "Hierba mate",
        "Peonía",
        "Flor de naranjo",
        "Pachulí"
      ],
      fondo: [
        "Ámbar gris",
        "Haba tonka",
        "Cedro",
        "Vainilla",
        "Almizcle"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "9pm",
    nombre: "9 PM",
    marca: "Afnan",
    genero: "hombre",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/9pm.webp",
    descripcion: "Dulce, especiado y de vainilla, con manzana y canela al inicio. Muy de noche y de clima fresco, con buena proyección.",
    notas: {
      salida: [
        "Manzana",
        "Canela",
        "Lavanda silvestre",
        "Bergamota"
      ],
      corazon: [
        "Flor de naranjo",
        "Muguete"
      ],
      fondo: [
        "Vainilla",
        "Haba tonka",
        "Ámbar",
        "Pachulí"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "odyssey-homme",
    nombre: "Odyssey Homme",
    marca: "Armaf",
    genero: "hombre",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/odyssey-homme.webp",
    descripcion: "Cálido, dulce y empolvado, con vainilla y cuero suave que lo vuelven envolvente. Para tardes frescas y salidas de noche.",
    notas: {
      salida: [
        "Mandarina"
      ],
      corazon: [
        "Iris",
        "Especias"
      ],
      fondo: [
        "Vainilla",
        "Cuero",
        "Ámbar"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "odyssey-homme-white",
    nombre: "Odyssey Homme White Edition",
    marca: "Armaf",
    genero: "hombre",
    familia: "acuatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/odyssey-homme-white.webp",
    descripcion: "La versión fresca y marina del Odyssey, con cítricos y pimienta rosa sobre una base ambarada limpia. Para el día y el calor.",
    notas: {
      salida: [
        "Toronja",
        "Pimienta rosa",
        "Cardamomo"
      ],
      corazon: [
        "Notas marinas",
        "Hoja de violeta"
      ],
      fondo: [
        "Ámbar gris",
        "Madera de ámbar",
        "Guayaco"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "rayhaan-aquatica",
    nombre: "Aquatica",
    marca: "Rayhaan",
    genero: "hombre",
    familia: "acuatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/rayhaan-aquatica.webp",
    descripcion: "Cítrico y tropical, con coco y caña de azúcar y un toque de ron en el fondo. De verano, para el día y el calor.",
    notas: {
      salida: [
        "Lima",
        "Coco",
        "Bergamota"
      ],
      corazon: [
        "Caña de azúcar",
        "Jazmín"
      ],
      fondo: [
        "Ron",
        "Almizcle",
        "Haba tonka"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "rayhaan-italia",
    nombre: "Italia Pour Homme",
    marca: "Rayhaan",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/rayhaan-italia.webp",
    descripcion: "Abre con lavanda y cítricos y se vuelve dulce y especiado, con tabaco y vainilla. Elegante, para el día y la noche.",
    notas: {
      salida: [
        "Lavanda",
        "Bergamota",
        "Limón"
      ],
      corazon: [
        "Miel",
        "Canela",
        "Jazmín"
      ],
      fondo: [
        "Hoja de tabaco",
        "Vainilla",
        "Haba tonka"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "bharara-king",
    nombre: "King",
    marca: "Bharara",
    genero: "hombre",
    familia: "citrico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/bharara-king.webp",
    descripcion: "Abre con cítricos brillantes y frutas y cierra con ámbar, almizcle y vainilla. Versátil, de día o en una salida casual.",
    notas: {
      salida: [
        "Bergamota",
        "Limón",
        "Naranja"
      ],
      corazon: [
        "Notas frutales"
      ],
      fondo: [
        "Ámbar",
        "Almizcle",
        "Vainilla"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "liquid-brun",
    nombre: "Liquid Brun",
    marca: "French Avenue",
    genero: "hombre",
    familia: "gourmand",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/liquid-brun.webp",
    descripcion: "Canela y especias cálidas con vainilla y praliné, dulce y envolvente. Para noches frías.",
    notas: {
      salida: [
        "Canela",
        "Bergamota",
        "Cardamomo"
      ],
      corazon: [
        "Vainilla bourbon",
        "Elemí"
      ],
      fondo: [
        "Almizcle",
        "Praliné",
        "Ambroxan",
        "Guayaco"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "dumont-nitro-white-intensely",
    nombre: "Nitro White Intensely",
    marca: "Dumont Paris",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Extrait de Parfum",
    precio: null,
    imagen: "img/perfumes/dumont-nitro-white-intensely.webp",
    descripcion: "Fresco y limpio, con chispa cítrica y pimienta suave sobre un fondo cálido de almizcle y ámbar. Cómodo para el día a día.",
    notas: {
      salida: [
        "Bergamota",
        "Limón",
        "Pimienta blanca",
        "Hierbas"
      ],
      corazon: [],
      fondo: [
        "Almizcle",
        "Ámbar",
        "Cedro"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "dumont-nitro-red-intensely",
    nombre: "Nitro Red Intensely",
    marca: "Dumont Paris",
    genero: "hombre",
    familia: "oriental",
    presentacion: "100 ml · Extrait de Parfum",
    precio: null,
    imagen: "img/perfumes/dumont-nitro-red-intensely.webp",
    descripcion: "Frutal y amaderado con un toque salino; abre jugoso y se vuelve denso. Para quien busca presencia en salidas de noche.",
    notas: {
      salida: [
        "Bergamota",
        "Durazno",
        "Manzana",
        "Sandía"
      ],
      corazon: [
        "Cedro",
        "Lirio de los valles",
        "Ambroxan",
        "Sal marina"
      ],
      fondo: []
    },
    intensidad: 5,
    duracion: 5,
    estela: 4,
    momento: "noche"
  },
  {
    id: "dumont-nitro-gold",
    nombre: "Nitro Gold",
    marca: "Dumont Paris",
    genero: "hombre",
    familia: "amaderado",
    presentacion: "100 ml · Extrait de Parfum",
    precio: null,
    imagen: "img/perfumes/dumont-nitro-gold.webp",
    descripcion: "Cítrico, salino y licoroso con un fondo dulce de toffee y vainilla. Llamativo y versátil, de día y de noche.",
    notas: {
      salida: [
        "Pimienta negra",
        "Pimienta rosa",
        "Toronja",
        "Mandarina",
        "Piña"
      ],
      corazon: [
        "Sal",
        "Notas marinas",
        "Cedro",
        "Vetiver",
        "Coñac"
      ],
      fondo: [
        "Madera de ámbar",
        "Almizcle",
        "Sándalo",
        "Vainilla",
        "Toffee"
      ]
    },
    intensidad: 5,
    duracion: 5,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "dumont-nitro-elixir",
    nombre: "Nitro Elixir",
    marca: "Dumont Paris",
    genero: "hombre",
    familia: "gourmand",
    presentacion: "100 ml · Extrait de Parfum",
    precio: null,
    imagen: "img/perfumes/dumont-nitro-elixir.webp",
    descripcion: "Gourmand aromático con frescor mentolado y un corazón de praliné. Intenso y envolvente, muy bueno para noches frías.",
    notas: {
      salida: [
        "Cardamomo",
        "Naranja",
        "Manzana",
        "Bergamota"
      ],
      corazon: [
        "Azahar",
        "Praliné",
        "Menta",
        "Geranio"
      ],
      fondo: [
        "Haba tonka",
        "Ámbar gris",
        "Ámbar",
        "Musgo"
      ]
    },
    intensidad: 5,
    duracion: 5,
    estela: 4,
    momento: "noche"
  },
  {
    id: "rome-melancholia-pour-homme",
    nombre: "Rome Melancholia Pour Homme",
    marca: "Mast Perfume",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/rome-melancholia-pour-homme.webp",
    descripcion: "Aromático y especiado, con lavanda y cardamomo y un fondo dulce de vainilla y coco. Masculino y elegante, para tardes y noches.",
    notas: {
      salida: [
        "Lavanda",
        "Ajenjo",
        "Cardamomo",
        "Nuez moscada",
        "Bergamota"
      ],
      corazon: [
        "Piña",
        "Manzanilla",
        "Violeta"
      ],
      fondo: [
        "Ciprés",
        "Cedro",
        "Coco",
        "Vainilla bourbon",
        "Ámbar gris"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "noche"
  },
  {
    id: "club-de-nuit-intense-man",
    nombre: "Club de Nuit Intense Man",
    marca: "Armaf",
    genero: "hombre",
    familia: "amaderado",
    presentacion: "105 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/club-de-nuit-intense-man.webp",
    descripcion: "Frutal y ahumado, con piña y abedul sobre un fondo almizclado. Masculino, potente y muy versátil.",
    notas: {
      salida: [
        "Limón",
        "Piña",
        "Bergamota",
        "Grosella negra",
        "Manzana"
      ],
      corazon: [
        "Abedul",
        "Jazmín",
        "Rosa"
      ],
      fondo: [
        "Almizcle",
        "Ámbar gris",
        "Pachulí",
        "Vainilla"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "club-de-nuit-iconic",
    nombre: "Club de Nuit Iconic",
    marca: "Armaf",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "105 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/club-de-nuit-iconic.webp",
    descripcion: "Abre fresco con cítricos y menta, se vuelve especiado y termina en madera e incienso. Con carácter, para el día y la noche.",
    notas: {
      salida: [
        "Toronja",
        "Menta",
        "Limón",
        "Pimienta rosa"
      ],
      corazon: [
        "Jengibre",
        "Nuez moscada",
        "Jazmín",
        "Melón"
      ],
      fondo: [
        "Sándalo",
        "Ámbar",
        "Incienso",
        "Cedro",
        "Pachulí"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "hawas-highness",
    nombre: "Hawas for Him Highness",
    marca: "Rasasi",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/hawas-highness.webp",
    descripcion: "Especiado y cítrico, con un corazón floral y una base amaderada. Elegante y masculino, para todo el año.",
    notas: {
      salida: [
        "Especias",
        "Cítricos"
      ],
      corazon: [
        "Rosa",
        "Jazmín",
        "Violeta"
      ],
      fondo: [
        "Pachulí",
        "Vetiver",
        "Cedro"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "odyssey-aqua",
    nombre: "Odyssey Aqua Edition",
    marca: "Armaf",
    genero: "hombre",
    familia: "acuatico",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/odyssey-aqua.webp",
    descripcion: "Acuático aromático muy fresco: cítricos jugosos y menta sobre una base limpia y ambarada. Ideal para el día, el calor y la oficina.",
    notas: {
      salida: [
        "Toronja",
        "Naranja",
        "Artemisa"
      ],
      corazon: [
        "Menta",
        "Lavanda"
      ],
      fondo: [
        "Ambroxan",
        "Pachulí",
        "Ciprés"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  },
  {
    id: "phantom",
    nombre: "Phantom",
    marca: "Rabanne",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "100 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/phantom.webp",
    descripcion: "Lavanda fresca y limón con un fondo suave de vainilla; divertido y moderno. Para el día a día o salir de noche.",
    notas: {
      salida: [
        "Limón",
        "Lavanda"
      ],
      corazon: [
        "Manzana"
      ],
      fondo: [
        "Vainilla",
        "Pachulí",
        "Cedro"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 4,
    momento: "ambos"
  },
  {
    id: "le-beau-narcisse",
    nombre: "Le Beau Narcisse",
    marca: "Jean Paul Gaultier",
    genero: "hombre",
    familia: "gourmand",
    presentacion: "125 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/le-beau-narcisse.webp",
    descripcion: "Una variante cremosa del Le Beau, con almizcle suave y tonka. Dulce y cálida, agradable para el día y el buen clima.",
    notas: {
      salida: [
        "Bergamota"
      ],
      corazon: [
        "Almizcle empolvado"
      ],
      fondo: [
        "Haba tonka"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "ambos"
  },
  {
    id: "le-male-le-parfum",
    nombre: "Le Male Le Parfum",
    marca: "Jean Paul Gaultier",
    genero: "hombre",
    familia: "oriental",
    presentacion: "125 ml · Eau de Parfum Intense",
    precio: null,
    imagen: "img/perfumes/le-male-le-parfum.webp",
    descripcion: "Ámbar y vainilla especiados con lavanda y cardamomo. Cálido, sensual e intenso, ideal para la noche y el frío.",
    notas: {
      salida: [
        "Cardamomo"
      ],
      corazon: [
        "Lavanda",
        "Iris"
      ],
      fondo: [
        "Vainilla",
        "Haba tonka",
        "Ámbar"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "212-vip-black-elixir",
    nombre: "212 VIP Black Elixir",
    marca: "Carolina Herrera",
    genero: "hombre",
    familia: "oriental",
    presentacion: "100 ml · Eau de Parfum",
    precio: null,
    imagen: "img/perfumes/212-vip-black-elixir.webp",
    descripcion: "Ámbar aromático y goloso con lavanda, regaliz y vainilla. Oscuro, sensual y llamativo, sobre todo para la noche.",
    notas: {
      salida: [
        "Lavanda"
      ],
      corazon: [
        "Regaliz"
      ],
      fondo: [
        "Vainilla"
      ]
    },
    intensidad: 4,
    duracion: 4,
    estela: 4,
    momento: "noche"
  },
  {
    id: "hugo-man",
    nombre: "Hugo Man",
    marca: "Hugo Boss",
    genero: "hombre",
    familia: "aromatico",
    presentacion: "125 ml · Eau de Toilette",
    precio: null,
    imagen: "img/perfumes/hugo-man.webp",
    descripcion: "Verde, fresco y ligeramente ahumado, con manzana crujiente sobre bálsamo de abeto. Un clásico versátil para el día a día.",
    notas: {
      salida: [
        "Manzana verde",
        "Menta"
      ],
      corazon: [
        "Lavanda",
        "Salvia"
      ],
      fondo: [
        "Abeto",
        "Cedro"
      ]
    },
    intensidad: 3,
    duracion: 3,
    estela: 3,
    momento: "dia"
  }
];
