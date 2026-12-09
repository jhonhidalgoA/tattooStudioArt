import { artistsData } from "./artistsData";

const resolveArtist = (slug) => {
  const artist = artistsData.find((item) => item.slug === slug);
  if (!artist) return undefined;

  return {
    name: artist.name,
    href: artist.link,
    photo: artist.avatar ?? artist.image,
  };
};

const withArtist = (image) =>
  image?.artistSlug
    ? { ...image, artist: resolveArtist(image.artistSlug) }
    : image;

export const imagesData = [
  {
    id: 1,
    src: "/images/gallery/realism_01.webp",
    alt: "Tatuaje realista de un lobo con cadenas y detalles de alto contraste en el pecho",
    title: "Instinto Salvaje",
    category: "realism",
    groups: ["gallery"],
    description:
      "Un retrato imponente de un lobo que combina sombras profundas, texturas detalladas y un nivel de realismo que transmite fuerza y carácter.",
    artistSlug: "andrea-torres",
  },
  {
    id: 2,
    src: "/images/gallery/line_09.webp",
    alt: "Tatuaje estilo boceto de una brújula con líneas geométricas y trazos de dibujo técnico",
    title: "Rumbo Propio",
    category: "line",
    groups: ["gallery"],
    description:
      "Una composición geométrica inspirada en la exploración y el movimiento, creada mediante trazos espontáneos, líneas superpuestas y detalles de boceto.",
    artistSlug: "sara-martinez",
  },
  {
    id: 3,
    src: "/images/hero/tattoo_03.jpg",
    alt: "Tatuaje tradicional a color con barco, corazón, mariposa, rosa y elementos clásicos",
    title: "Tradición en Color",
    category: "traditional",
    groups: ["gallery", "tatuajes"],
    description:
      "Una composición llena de simbolismo que reúne elementos clásicos del tatuaje tradicional, con contornos definidos, colores vibrantes y formas expresivas.",
    artistSlug: "edwin-morales",
  },
  {
    id: 4,
    src: "/images/hero/tattoo_04.png",
    alt: "Tatuaje de un elefante en estilo acuarela con pigmentos violetas, azules y rosados",
    title: "Esencia Natural",
    category: "watercolor",
    groups: ["gallery", "tatuajes"],
    description:
      "Un elefante lleno de personalidad, acompañado de pinceladas libres y fusiones de color que crean una apariencia artística inspirada en la pintura en acuarela.",
    artistSlug: "sara-martinez",
  },

  /* footer */
  {
    id: 5,
    src: "/src/assets/images/gallery/tatoo_gallery_2.jpg",
    alt: "Tatuaje de dos golondrinas, flores rojas y formas geométricas en la cadera",
    title: "Vuelo Geométrico",
    category: "traditional",
    groups: ["footer", "gallery"],
    description:
      "Dos golondrinas y flores rojas se encuentran con formas geométricas y puntillismo, en una composición que une tradición y diseño contemporáneo.",
    artistSlug: "andrea-torres",
  },
  {
    id: 6,
    src: "/src/assets/images/gallery/tattoo_gallery_10.jpg",
    alt: "Tatuaje tribal negro de líneas fluidas sobre el hombro y el cuello",
    title: "Fuego Negro",
    category: "tribal",
    groups: ["footer", "gallery"],
    description:
      "Líneas negras fluidas que siguen el movimiento del hombro y el cuello, con un contraste fuerte entre el trazo sólido y la piel.",
    artistSlug: "edwin-morales",
  },
  {
    id: 7,
    src: "/src/assets/images/gallery/tattoo_gallery_9.jpg",
    alt: "Tatuaje tribal negro simétrico que recorre la espalda y sigue la columna",
    title: "Columna Viva",
    category: "tribal",
    groups: ["footer", "gallery"],
    description:
      "Un diseño simétrico que recorre la espalda y sigue la columna, con volúmenes negros sólidos y remates en espiral.",
    artistSlug: "edwin-morales",
  },
  {
    id: 8,
    src: "/images/gallery/line_07.webp",
    alt: "Tatuaje de mariposa ornamental con líneas finas en la espalda",
    title: "Mariposa de Trazos Finos",
    category: "line",
    groups: ["footer", "gallery"],
    description:
      "Diseño de mariposa con trazos delicados, detalles ornamentales y líneas sutiles que crean una composición elegante y ligera.",
    artistSlug: "sara-martinez",
  },
  {
    id: 9,
    src: "/src/assets/images/gallery/tattoo_gallery_5.jpg",
    alt: "Tatuaje de una mariposa en tonos naranja y ámbar",
    title: "Vuelo Ámbar",
    category: "realism",
    groups: ["footer", "gallery"],
    description:
      "Una mariposa en tonos naranja y ámbar, con pequeños detalles de color que le dan movimiento y calidez.",
    artistSlug: "andrea-torres",
  },

  /* services */
  {
    id: 10,
    src: "/images/tattoo.avif",
    title: "Tatuajes",
    alt: "Tatuaje artístico personalizado sobre la piel",
    groups: ["portada", "gallery"],
    description:
      "Diseños personalizados que combinan técnica y creatividad para expresar tu estilo.",
    link: "/services/tattoos",
  },
  {
    id: 11,
    src: "/images/piercing.avif",
    title: "Piercing",
    alt: "Perforación corporal con joyería de piercing",
    groups: ["portada",  "gallery"],
    description:
      "¿Quieres perforaciones nuevas? Nuestros maestros en piercing las harán por ti.",
    link: "/services/piercing",
  },
  {
    id: 12,
    src: "/images/transformation.avif",
    title: "Transformación",
    alt: "Transformación de un tatuaje antiguo mediante un nuevo diseño artístico",
    groups: ["portada",  "gallery"],
    description:
      "Renovamos tatuajes existentes con nuevas propuestas artísticas y técnicas especializadas.",
    link: "/services/cover-up",
  },
  {
    id: 13,
    src: "/images/design.avif",
    title: "Diseño de tatuajes",
    alt: "Diseño artístico de tatuaje plasmado en un boceto",
    groups: ["portada",  "gallery"],
    description:
      "Creamos propuestas originales a partir de tus ideas, gustos y referencias personales.",
    link: "/services/design",
  },

  /* testimonials */
  {
    id: 14,
    src: "/images/testimonials/men_01.png",
    alt: "Foto de Camilo Restrepo",
    title: "Camilo Restrepo",
    category: "Cubrimiento de tatuajes",
    groups: ["testimonios"],
    quote:
      "Llevaba años con un tatuaje que no me gustaba y vine a hacer un cubrimiento. El resultado superó lo que imaginaba.",
  },
  {
    id: 15,
    src: "/images/testimonials/woman_01.png",
    alt: "Foto de Laura Gómez",
    title: "Laura Gómez",
    category: "Tatuajes",
    groups: ["testimonios"],
    quote:
      "Fue mi primer tatuaje y estaba muy nerviosa. El equipo me explicó todo con paciencia y me hizo sentir segura. Quedó exactamente como lo soñé.",
  },
  {
    id: 16,
    src: "/images/testimonials/men_02.png",
    alt: "Foto de Andrés Molina",
    title: "Andrés Molina",
    category: "Tatuajes",
    groups: ["testimonios"],
    quote:
      "Se nota la dedicación en cada línea. Trabajan con mucho detalle y con un ambiente muy limpio. Ya reservé mi próxima cita.",
  },
  {
    id: 17,
    src: "/images/testimonials/woman_02.png",
    alt: "Foto de Valentina Ríos",
    title: "Valentina Ríos",
    category: "Tatuajes",
    groups: ["testimonios"],
    quote:
      "Le llevé una idea muy vaga a la artista y la convirtió en un diseño único. Cada vez que me lo miro, me acuerdo por qué lo hice.",
  },
  {
    id: 18,
    src: "/images/testimonials/woman_03.png",
    alt: "Foto de Alejandra Ramirez",
    title: "Alejandra Ramirez",
    category: "Cubrimiento de tatuajes",
    groups: ["testimonios"],
    quote:
      "Atención excelente de principio a fin. Respetaron el tiempo de cicatrización y me dieron todos los cuidados por escrito. Totalmente recomendado.",
  },
  {
    id: 19,
    src: "/images/testimonials/woman_04.jpg",
    alt: "Fotografía de Mariana Torres mostrando su piercing",
    title: "Mariana Torres",
    category: "Piercing",
    groups: ["testimonios"],
    quote:
      "Siempre quise hacerme un piercing, pero tenía muchas dudas. Me asesoraron durante todo el proceso, cuidaron cada detalle y el resultado quedó perfecto. Una experiencia excelente, con mucha profesionalidad y confianza.",
  },

  /* Sara Martinez */
  {
    id: 20,
    src: "/images/gallery/acuarela_01.webp",
    alt: "Tatuaje de manga completa con colores vibrantes y efecto acuarela",
    title: "Explosión de Color",
    category: "watercolor",
    groups: ["footer", "gallery"],
    description:
      "Composición de colores intensos y transparencias que se mezclan para crear una pieza artística de gran impacto visual.",
    artistSlug: "sara-martinez",
  },
  {
    id: 21,
    src: "/images/gallery/acuarela_02.webp",
    alt: "Tatuaje floral de colores sobre el hombro y la espalda",
    title: "Jardín de Color",
    category: "watercolor",
    groups: ["gallery"],
    description:
      "Composición floral de tonos vivos y delicados matices que aportan movimiento y naturalidad al diseño.",
    artistSlug: "sara-martinez",
  },
  {
    id: 22,
    src: "/images/gallery/acuarela_03.webp",
    alt: "Tatuaje de calavera con pigmentos de colores y efecto acuarela",
    title: "Calavera Cromática",
    category: "watercolor",
    groups: ["gallery"],
    description:
      "Calavera artística acompañada de pigmentos difuminados que combinan intensidad, contraste y expresión.",
    artistSlug: "sara-martinez",
  },
  {
    id: 23,
    src: "/images/gallery/acuarela_04.webp",
    alt: "Tatuajes pequeños de flores y pigmentos de colores en las piernas",
    title: "Flores en Acuarela",
    category: "watercolor",
    groups: ["gallery"],
    description:
      "Diseños florales delicados con pinceladas de color que crean una composición ligera y expresiva.",
    artistSlug: "sara-martinez",
  },
  {
    id: 24,
    src: "/images/gallery/acuarela_06.webp",
    alt: "Tatuaje floral de gran formato con tonos rosados y violetas",
    title: "Florecer",
    category: "watercolor",
    groups: ["gallery"],
    description:
      "Pieza floral de gran formato con degradados y matices suaves que aportan profundidad y movimiento.",
    artistSlug: "sara-martinez",
  },
  {
    id: 25,
    src: "/images/gallery/acuarela_05.webp",
    alt: "Tatuaje de manga con flores y elementos de colores",
    title: "Naturaleza Vibrante",
    category: "watercolor",
    groups: ["gallery"],
    description:
      "Composición artística de elementos florales y colores intensos que se integran sobre el brazo.",
    artistSlug: "sara-martinez",
  },
  {
    id: 26,
    src: "/images/gallery/line_01.webp",
    alt: "Tatuaje minimalista de elementos geométricos y líneas delicadas",
    title: "Geometría Delicada",
    category: "line",
    groups: ["gallery"],
    description:
      "Composición minimalista que combina líneas finas, geometría y pequeños detalles ornamentales.",
    artistSlug: "sara-martinez",
  },
  {
    id: 27,
    src: "/images/gallery/line_02.webp",
    alt: "Tatuaje botánico de líneas finas sobre la espalda",
    title: "Botánica Minimalista",
    category: "line",
    groups: ["gallery"],
    description:
      "Diseño botánico de trazos delicados que representa la naturaleza mediante líneas ligeras y detalles sutiles.",
    artistSlug: "sara-martinez",
  },
  {
    id: 28,
    src: "/images/gallery/line_06.webp",
    alt: "Tatuaje floral delicado de líneas finas y tonos rosados",
    title: "Florecer en Trazos",
    category: "line",
    groups: ["gallery"],
    description:
      "Composición floral minimalista con líneas delicadas y detalles de color que aportan sutileza al diseño.",
    artistSlug: "sara-martinez",
  },
  {
    id: 29,
    src: "/images/gallery/line_08.webp",
    alt: "Tatuaje ornamental de líneas finas sobre la parte superior del pecho",
    title: "Ornamento Delicado",
    category: "line",
    groups: ["gallery"],
    description:
      "Composición ornamental simétrica de líneas finas y detalles delicados que siguen la anatomía del pecho.",
    artistSlug: "sara-martinez",
  },
  {
    id: 30,
    src: "/images/gallery/tattoo_37.webp",
    alt: "Tatuaje pequeño y minimalista de líneas finas en la espalda",
    title: "Minimalismo Natural",
    category: "line",
    groups: ["gallery"],
    description:
      "Composición minimalista de pequeños elementos y trazos delicados que destacan por su sencillez.",
    artistSlug: "sara-martinez",
  },
  {
    id: 31,
    src: "/images/gallery/line_10.webp",
    alt: "Tatuaje de reloj ornamental con detalles finos en el abdomen",
    title: "Tiempo y Detalle",
    category: "line",
    groups: ["gallery"],
    description:
      "Diseño ornamental que combina un reloj con detalles delicados y elementos gráficos de inspiración geométrica.",
    artistSlug: "sara-martinez",
  },
  {
    id: 32,
    src: "/images/gallery/line_11.webp",
    alt: "Tatuaje ornamental de mariposas y motivos florales que recorre verticalmente la espalda, con detalles simétricos y estrellas",
    title: "Alas de Simetría",
    category: "line",
    groups: ["gallery"],
    description:
      "Composición ornamental de inspiración naturalista que combina mariposas, elementos botánicos y detalles geométricos en un diseño vertical de líneas finas y trazos delicados.",
    artistSlug: "sara-martinez",
  },
  {
    id: 33,
    src: "/images/gallery/tattoo_23.webp",
    alt: "Tatuaje ornamental de mariposas y motivos florales que recorre verticalmente la espalda, con detalles simétricos y estrellas",
    title: "Sendero de Mariposas",
    category: "line",
    groups: ["gallery"],
    description:
      "Recorrido vertical de líneas precisas donde alas, flores y estrellas se entrelazan con equilibrio y armonía.",
    artistSlug: "sara-martinez",
  },
  {
    id: 34,
    src: "/images/gallery/tattoo_39.webp",
    alt: "Tatuaje ornamental de mariposas y motivos florales que recorre verticalmente la espalda, con detalles simétricos y estrellas",
    title: "Armonía Celestial",
    category: "line",
    groups: ["gallery"],
    description:
      "Trazos finos y simetría floral que acompañan la línea de la espalda con destellos sutiles y aire ornamentado.",
    artistSlug: "sara-martinez",
  },

  /* Andrea Torres */
  {
    id: 35,
    src: "/images/gallery/tattoo_40.webp",
    alt: "Tatuaje de golondrina tradicional con colores vibrantes",
    title: "Golondrina Tradicional",
    category: "realism",
    groups: ["gallery"],
    description:
      "Golondrina de estilo tradicional con colores intensos y contornos definidos, inspirada en el arte clásico del tatuaje.",
    artistSlug: "andrea-torres",
  },
  {
    id: 36,
    src: "/images/gallery/coverUp_01.webp",
    alt: "Recubrimiento de tatuaje anterior mediante una composición de flores y color",
    title: "Renacer Floral",
    category: "coverUp",
    groups: ["gallery"],
    description:
      "Transformación de un tatuaje anterior mediante una nueva composición artística que integra volumen, sombras y color.",
    artistSlug: "andrea-torres",
  },
  {
    id: 37,
    src: "/images/gallery/coverUp_02.webp",
    alt: "Transformación de tatuaje anterior con retrato y elementos de colores",
    title: "Nueva Identidad",
    category: "coverUp",
    groups: ["gallery"],
    description:
      "Trabajo de transformación que incorpora nuevos elementos visuales y contrastes para renovar una pieza existente.",
    artistSlug: "andrea-torres",
  },
  {
    id: 38,
    src: "/images/gallery/coverUp_03.webp",
    alt: "Comparación de tatuaje anterior y nuevo diseño de retrato realista",
    title: "Segunda Historia",
    category: "coverUp",
    groups: ["gallery"],
    description:
      "Proceso de renovación de un tatuaje mediante un nuevo diseño de retrato y una composición de mayor profundidad.",
    artistSlug: "andrea-torres",
  },
  {
    id: 39,
    src: "/images/gallery/coverUp_04.webp",
    alt: "Tatuajes transformados con nuevas composiciones florales y artísticas",
    title: "Transformación Artística",
    category: "coverUp",
    groups: ["gallery"],
    description:
      "Renovación de piezas anteriores mediante composiciones de mayor cobertura, color y riqueza de detalles.",
    artistSlug: "andrea-torres",
  },
  {
    id: 40,
    src: "/images/gallery/coverUp_05.webp",
    alt: "Comparación de tatuaje anterior y recubrimiento con diseño oscuro",
    title: "Antes y Después",
    category: "coverUp",
    groups: ["gallery"],
    description:
      "Transformación visual de un tatuaje existente mediante una nueva propuesta de diseño y cobertura.",
    artistSlug: "andrea-torres",
  },
  {
    id: 41,
    src: "/images/gallery/realism_02.webp",
    alt: "Tatuaje realista de retrato femenino con detalles ornamentales",
    title: "Mirada de Leyenda",
    category: "realism",
    groups: ["gallery"],
    description:
      "Composición de retrato con detalles ornamentales, contrastes y profundidad visual.",
    artistSlug: "andrea-torres",
  },
  {
    id: 42,
    src: "/images/gallery/realism_03.webp",
    alt: "Tatuaje de composición realista en el brazo con retratos y detalles",
    title: "Historias en la Piel",
    category: "realism",
    groups: ["gallery"],
    description:
      "Composición de retratos y elementos gráficos integrados mediante contrastes y sombreado detallado.",
    artistSlug: "andrea-torres",
  },
  {
    id: 43,
    src: "/images/gallery/realism_05.webp",
    alt: "Tatuaje de gran formato con retratos realistas en la espalda",
    title: "Retratos de Identidad",
    category: "realism",
    groups: ["gallery"],
    description:
      "Pieza de gran formato que reúne retratos y elementos ornamentales con profundidad y transiciones de sombras.",
    artistSlug: "andrea-torres",
  },
  {
    id: 44,
    src: "/images/gallery/realism_07.webp",
    alt: "Tatuaje realista de cabeza de lobo en negro y gris",
    title: "Mirada del Lobo",
    category: "realism",
    groups: ["gallery"],
    description:
      "Retrato de lobo con detalles de pelaje, mirada intensa y contrastes que aportan realismo a la pieza.",
    artistSlug: "andrea-torres",
  },

  /* Edwin Morales */
  {
    id: 45,
    src: "/images/gallery/design_10.webp",
    alt: "Tatuaje de mariposas monarca en tonos naranjas con detalles ornamentales y líneas decorativas",
    title: "Mariposas en Color",
    category: "traditional",
    groups: ["gallery", "tatuajes"],
    description:
      "Composición ornamental de mariposas monarca que combina tonos cálidos, detalles decorativos y líneas curvas para crear una pieza delicada y llena de movimiento.",
    artistSlug: "edwin-morales",
  },
  {
    id: 46,
    src: "/images/gallery/realism_04.webp",
    alt: "Tatuaje realista de cabeza de león en blanco y negro con geometría y líneas ornamentales",
    title: "Fuerza del León",
    category: "realism",
    groups: ["gallery", "tatuajes"],
    description:
      "Retrato de un león realizado en blanco y negro, acompañado de figuras geométricas, trazos finos y contrastes que transmiten fuerza y carácter.",
    artistSlug: "edwin-morales",
  },
  {
    id: 47,
    src: "/images/gallery/realism_06.webp",
    alt: "Tatuaje de guerrera con casco y plumas en composición realista sobre el hombro",
    title: "Espíritu Guerrero",
    category: "realism",
    groups: ["gallery", "tatuajes"],
    description:
      "Retrato de inspiración guerrera con detalles de casco y plumas, trabajado mediante sombras, texturas y contrastes para conseguir profundidad visual.",
    artistSlug: "edwin-morales",
  },
  {
    id: 48,
    src: "/images/gallery/realism_08.webp",
    alt: "Tatuaje ornamental de gran flor en el pecho y cuello con tonalidades negras y verdes",
    title: "Florecimiento Ornamental",
    category: "realism",
    groups: ["gallery", "tatuajes"],
    description:
      "Diseño floral de gran formato que se extiende por el pecho y el cuello, combinando pétalos detallados, sombras y matices para crear una composición envolvente.",
    artistSlug: "edwin-morales",
  },
  {
    id: 49,
    src: "/images/gallery/tribal_01.webp",
    alt: "Tatuaje tribal simétrico en cuello y pecho con cruz central y patrones negros",
    title: "Cruz Tribal",
    category: "tribal",
    groups: ["gallery", "tatuajes"],
    description:
      "Composición tribal de gran formato que destaca por su simetría, patrones geométricos y una cruz central integrada en un diseño de líneas negras intensas.",
    artistSlug: "edwin-morales",
  },
  {
    id: 50,
    src: "/images/gallery/tribal_04.webp",
    alt: "Tatuaje tribal de gran formato en el hombro y brazo con patrones entrelazados",
    title: "Fuerza Ancestral",
    category: "tribal",
    groups: ["gallery", "tatuajes"],
    description:
      "Diseño tribal envolvente que combina patrones entrelazados, curvas y espacios negativos para crear una pieza de gran impacto visual en el brazo.",
    artistSlug: "edwin-morales",
  },
  {
    id: 51,
    src: "/images/gallery/tribal_05.webp",
    alt: "Tatuaje tribal alargado en el antebrazo con formas curvas y líneas negras",
    title: "Movimiento Tribal",
    category: "tribal",
    groups: ["gallery", "tatuajes"],
    description:
      "Diseño de inspiración tribal que sigue la anatomía del antebrazo mediante trazos alargados, formas curvas y contrastes negros bien definidos.",
    artistSlug: "edwin-morales",
  },
  {
    id: 52,
    src: "/images/gallery/realism_09.webp",
    alt: "Tatuaje tribal alargado en el antebrazo con formas curvas y líneas negras",
    title: "Flujo Sombrío",
    category: "tribal",
    groups: ["gallery", "tatuajes"],
    description:
      "Trazos oscuros con curvas envolventes que se adaptan al relieve del antebrazo con transiciones limpias y ritmo marcado.",
    artistSlug: "edwin-morales",
  },
  {
    id: 53,
    src: "/images/gallery/realism_10.webp",
    alt: "Tatuaje tribal alargado en el antebrazo con formas curvas y líneas negras",
    title: "Impulso en Tinta",
    category: "tribal",
    groups: ["gallery", "tatuajes"],
    description:
      "Líneas continuas y ángulos cerrados que recorren el antebrazo reforzando el volumen y el dinamismo de la zona.",
    artistSlug: "edwin-morales",
  },

  {
  id: 54,
  src: "/images/gallery/tattoo_40.webp",
  alt: "Tatuaje de cabeza de lobo feroz con cadenas metálicas en el pecho",
  title: "Lobo Salvaje con Cadenas",
  category: "realism",
  groups: ["gallery"],
  description:
    "Tatuaje de un lobo de expresión feroz, rodeado de cadenas metálicas que refuerzan su carácter imponente. Una composición de realismo con detalles hiperrealistas en el pelaje, sombras profundas y contrastes intensos que transmiten fuerza, libertad y carácter.",
  artistSlug: "edwin-morales",  
},
{
  id: 55,
  src: "/images/gallery/acuarela_07.webp",
  alt: "Tatuaje de elefante en estilo acuarela con tonos violetas, azules y rosados en el antebrazo",
  title: "Elefante en Acuarela",
  category: "acuarela",
  groups: ["gallery"],
  description:
    "Tatuaje de un elefante realizado en estilo acuarela, con pinceladas fluidas y salpicaduras de color en tonos violetas, azules y rosados. Una composición artística que combina delicados detalles, transparencias y contrastes para transmitir sensibilidad, sabiduría y conexión con la naturaleza.",
  artistSlug: "sara-martinez",
},

{
  id: 56,
  src: "/images/gallery/piercing_02.webp", 
  category: "piercing",
  groups: ["piercing"],
},
{
  id: 57,
  src: "/images/gallery/piercing_03.webp",
  category: "piercing",
  groups: ["piercing"],  
},
{
  id: 58,
  src: "/images/gallery/piercing_04.webp",
  category: "piercing",
  groups: ["piercing"],  
},
{
  id: 59,
  src: "/images/gallery/piercing_05.webp", 
  category: "piercing",
  groups: ["piercing"],
},


];

export const getImage = (id) =>
  withArtist(imagesData.find((image) => image.id === id));

export const getImages = (ids) => ids.map(getImage).filter(Boolean);

export const getImagesByGroup = (group) =>
  imagesData.filter((image) => image.groups?.includes(group)).map(withArtist);

export const getImagesByService = getImagesByGroup;

export const getImagesByCategory = (category, group = null) => {
  const base = group ? getImagesByGroup(group) : imagesData.map(withArtist);

  if (!category || category === "all") {
    return base;
  }

  const normalizedCategory = category.trim().toLowerCase();
  return base.filter(
    (item) => item.category?.trim().toLowerCase() === normalizedCategory,
  );
};

export const getImagesByArtist = (artistSlug) =>
  imagesData.filter((image) => image.artistSlug === artistSlug).map(withArtist);