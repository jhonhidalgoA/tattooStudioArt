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
    src: "/images/hero/tattoo_01.jpg",
    alt: "Tatuaje realista de un lobo con cadenas y detalles de alto contraste en el pecho",
    title: "Instinto Salvaje",
    category: "realismo",
    groups: ["gallery"],
    description:
      "Un retrato imponente de un lobo que combina sombras profundas, texturas detalladas y un nivel de realismo que transmite fuerza y carácter.",
    artistSlug: "edwin-wood",
  },
  {
    id: 2,
    src: "/images/hero/tattoo_02.png",
    alt: "Tatuaje estilo boceto de una brújula con líneas geométricas y trazos de dibujo técnico",
    title: "Rumbo Propio",
    category: "Línea fina",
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
    category: "Tradicional",
    groups: ["gallery", "tatuajes"],
    description:
      "Una composición llena de simbolismo que reúne elementos clásicos del tatuaje tradicional, con contornos definidos, colores vibrantes y formas expresivas.",
    artistSlug: "edwin-wood",
  },
  {
    id: 4,
    src: "/images/hero/tattoo_04.png",
    alt: "Tatuaje de un elefante en estilo acuarela con pigmentos violetas, azules y rosados",
    title: "Esencia Natural",
    category: "Acuarela",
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
    category: "Tradicional",
    groups: ["footer", "gallery"],
    description:
      "Dos golondrinas y flores rojas se encuentran con formas geométricas y puntillismo, en una composición que une tradición y diseño contemporáneo.",
    artistSlug: "sara-martinez",
  },
  {
    id: 6,
    src: "/src/assets/images/gallery/tattoo_gallery_10.jpg",
    alt: "Tatuaje tribal negro de líneas fluidas sobre el hombro y el cuello",
    title: "Fuego Negro",
    category: "Tribal",
    groups: ["footer", "gallery"],
    description:
      "Líneas negras fluidas que siguen el movimiento del hombro y el cuello, con un contraste fuerte entre el trazo sólido y la piel.",
    artistSlug: "edwin-wood",
  },
  {
    id: 7,
    src: "/src/assets/images/gallery/tattoo_gallery_6.jpg",
    alt: "Tatuaje de línea fina con motivo ornamental de encaje en la zona lumbar",
    title: "Encaje de Tinta",
    category: "Línea Fina",
    groups: ["footer"],
    description:
      "Líneas finas y delicadas que imitan un encaje, pensadas para acompañar la forma de la zona lumbar con elegancia y discreción.",
    artistSlug: "sara-martinez",
  },
  {
    id: 8,
    src: "/src/assets/images/gallery/tattoo_gallery_9.jpg",
    alt: "Tatuaje tribal negro simétrico que recorre la espalda y sigue la columna",
    title: "Columna Viva",
    category: "Tribal",
    groups: ["footer", "gallery"],
    description:
      "Un diseño simétrico que recorre la espalda y sigue la columna, con volúmenes negros sólidos y remates en espiral.",
    artistSlug: "edwin-wood",
  },
  {
    id: 9,
    src: "/src/assets/images/gallery/tattoo_gallery_8.jpg",
    alt: "Tatuaje de línea fina con una flor delicada",
    title: "Jardín Sutil",
    category: "Línea Fina",
    groups: ["footer", "gallery"],
    description:
      "Trazos mínimos y precisos que dibujan una flor con delicadeza, para quien busca un tatuaje discreto y atemporal.",
    artistSlug: "sara-martinez",
  },
  {
    id: 10,
    src: "/src/assets/images/gallery/tattoo_gallery_5.jpg",
    alt: "Tatuaje de una mariposa en tonos naranja y ámbar",
    title: "Vuelo Ámbar",
    category: "Color",
    groups: ["footer"],
    description:
      "Una mariposa en tonos naranja y ámbar, con pequeños detalles de color que le dan movimiento y calidez.",
    artistSlug: "susy-smith",
  },

  /*artists */

  /* services */
  {
    id: 14,
    src: "/images/tattoo.avif",
    title: "Tatuajes",
    alt: "Tatuaje artístico personalizado sobre la piel",
    groups: ["portada"],
    description:
      "Diseños personalizados que combinan técnica y creatividad para expresar tu estilo.",
    link: "/services/tattoos",
  },
  {
    id: 15,
    src: "/images/piercing.avif",
    title: "Piercing",
    alt: "Perforación corporal con joyería de piercing",
    groups: ["portada"],
    description:
      "¿Quieres perforaciones nuevas? Nuestros maestros en piercing las harán por ti.",
    link: "/services/piercing",
  },
  {
    id: 16,
    src: "/images/transformation.avif",
    title: "Transformación",
    alt: "Transformación de un tatuaje antiguo mediante un nuevo diseño artístico",
    groups: ["portada"],
    description:
      "Renovamos tatuajes existentes con nuevas propuestas artísticas y técnicas especializadas.",
    link: "/services/cover-up",
  },
  {
    id: 17,
    src: "/images/design.avif",
    title: "Diseño de tatuajes",
    alt: "Diseño artístico de tatuaje plasmado en un boceto",
    groups: ["portada"],
    description:
      "Creamos propuestas originales a partir de tus ideas, gustos y referencias personales.",
    link: "/services/design",
  },

  /* testimonials */
  {
    id: 18,
    src: "/images/testimonials/men_01.png",
    alt: "Foto de Camilo Restrepo",
    title: "Camilo Restrepo",
    category: "Cubrimiento de tatuajes",
    groups: ["testimonios"],
    quote:
      "Llevaba años con un tatuaje que no me gustaba y vine a hacer un cubrimiento. El resultado superó lo que imaginaba.",
  },
  {
    id: 19,
    src: "/images/testimonials/woman_01.png",
    alt: "Foto de Laura Gómez",
    title: "Laura Gómez",
    category: "Tatuajes",
    groups: ["testimonios"],
    quote:
      "Fue mi primer tatuaje y estaba muy nerviosa. El equipo me explicó todo con paciencia y me hizo sentir segura. Quedó exactamente como lo soñé.",
  },
  {
    id: 20,
    src: "/images/testimonials/men_02.png",
    alt: "Foto de Andrés Molina",
    title: "Andrés Molina",
    category: "Tatuajes",
    groups: ["testimonios"],
    quote:
      "Se nota la dedicación en cada línea. Trabajan con mucho detalle y con un ambiente muy limpio. Ya reservé mi próxima cita.",
  },
  {
    id: 21,
    src: "/images/testimonials/woman_02.png",
    alt: "Foto de Valentina Ríos",
    title: "Valentina Ríos",
    category: "Tatuajes",
    groups: ["testimonios"],
    quote:
      "Le llevé una idea muy vaga a la artista y la convirtió en un diseño único. Cada vez que me lo miro, me acuerdo por qué lo hice.",
  },
  {
    id: 22,
    src: "/images/testimonials/woman_03.png",
    alt: "Foto de Alejandra Ramirez",
    title: "Alejandra Ramirez",
    category: "Cubrimiento de tatuajes",
    groups: ["testimonios"],
    quote:
      "Atención excelente de principio a fin. Respetaron el tiempo de cicatrización y me dieron todos los cuidados por escrito. Totalmente recomendado.",
  },
  {
    id: 23,
    src: "/images/testimonials/woman_04.jpg",
    alt: "Fotografía de Mariana Torres mostrando su piercing",
    title: "Mariana Torres",
    category: "Piercing",
    groups: ["testimonios"],
    quote:
      "Siempre quise hacerme un piercing, pero tenía muchas dudas. Me asesoraron durante todo el proceso, cuidaron cada detalle y el resultado quedó perfecto. Una experiencia excelente, con mucha profesionalidad y confianza.",
  },

  /*galley*/

  {
    id: 25,
    src: "/images/gallery/tattoo_40.webp",
    alt: "Tatuaje de golondrina tradicional con colores vibrantes",
    title: "Golondrina Tradicional",
    category: "Old School",
    groups: ["gallery"],
    description:
      "Golondrina de estilo tradicional con colores intensos y contornos definidos, inspirada en el arte clásico del tatuaje.",
    artistSlug: "sara-morgan",
  },

  {
    id: 24,
    src: "/images/gallery/tattoo_01.jpg",
    alt: "Diseño de tatuaje botánico de líneas finas sobre la mano",
    title: "Arte Botánico",
    category: "Fine Line",
    groups: ["gallery"],
    description:
      "Composición botánica de trazos delicados y detalles minimalistas que evocan la belleza de la naturaleza.",
    artistSlug: "sara-morgan",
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
