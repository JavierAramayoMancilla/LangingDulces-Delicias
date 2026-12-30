import type { ImageMetadata } from "astro";
import heroImage from "../../assets/images/hero-tarta-prueba.jpg";
import placeholderWarm from "../../assets/images/placeholder-warm.svg";
import placeholderRosa from "../../assets/images/placeholder-rosa.svg";
import placeholderCeleste from "../../assets/images/placeholder-celeste.svg";

export interface ShowcaseCard {
  title: string;
  description: string;
  image: ImageMetadata;
  alt: string;
}

export interface ShowcaseData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  moreHref: string;
  badge?: boolean;
  background?: "surface" | "rosa";
  cardAspect?: "square" | "wide";
  cardSurface?: "warm" | "surface";
  cards: ShowcaseCard[];
}

/** Contenido de muestra basado en la maqueta de Stitch.
 *  Productos, textos e imágenes son datos de prueba; no representan oferta confirmada.
 */
export const hero = {
  eyebrow: "Horneado cada mañana",
  titleStart: "Hoy es un buen día para",
  titleEmphasis: "darte un gusto",
  description:
    "Pastelería artesanal, café de especialidad y catering hecho con ingredientes reales, calma y mucho cariño en cada detalle.",
  image: heroImage,
  imageAlt: "Tarta artesanal de frambuesa y crema (imagen de prueba)",
  highlightTitle: "Tarta de Frambuesa",
  highlightCaption: "Favorita de la casa hoy (ejemplo)",
};

export const intro = {
  eyebrow: "Nuestra historia",
  title: "Sobre nosotros",
  paragraphs: [
    "En Dulces y Delicias creemos que compartir algo rico transforma cualquier día. Desde nuestro obrador familiar preparamos masas hojaldradas, tartas de fruta fresca y café recién molido sin atajos ni conservantes.",
    "Cada mañana encendemos los hornos temprano para que encuentres calidez, aroma a mantequilla y una atención cercana tanto en nuestra cafetería como en tus celebraciones.",
  ],
  image: placeholderWarm,
  imageAlt: "Imagen de prueba del obrador y equipo de repostería",
  traits: [
    { label: "Recetas de familia", icon: "heart" as const, variant: "neutro" as const },
    { label: "Ingredientes frescos", icon: "leaf" as const, variant: "celeste" as const },
  ],
  lines: [
    {
      title: "Dulce",
      description: "Tortas, pasteles, postres y masitas dulces.",
      href: "/#pasteleria",
    },
    {
      title: "Salado",
      description: "Masitas saladas, empanadas, bocaditos y sándwiches.",
      href: "/#pasteleria",
    },
    {
      title: "Eventos",
      description: "Platos gourmet, buffets y mesas dulces.",
      href: "/#eventos",
    },
  ],
};

export const showcases: ShowcaseData[] = [
  {
    id: "bebidas",
    eyebrow: "Cafetería de especialidad",
    title: "Bebidas",
    description:
      "Cafés, capuchinos y bebidas naturales pensadas para acompañar tu momento dulce.",
    moreHref: "/bebidas",
    cardAspect: "square",
    cardSurface: "warm",
    cards: [
      {
        title: "Espresso y Cold Brew",
        description: "Extracción lenta y grano seleccionado con notas suaves a cacao.",
        image: placeholderWarm,
        alt: "Imagen de prueba: espresso y bebidas frías de café",
      },
      {
        title: "Capuchinos artesanales",
        description: "Café cremoso y espuma suave, preparado al momento.",
        image: placeholderRosa,
        alt: "Imagen de prueba: capuchino artesanal",
      },
      {
        title: "Bebidas naturales",
        description: "Infusiones frescas de frutos rojos, jamaica y menta.",
        image: placeholderCeleste,
        alt: "Imagen de prueba: bebida natural de frutos rojos",
      },
    ],
  },
  {
    id: "pasteleria",
    eyebrow: "Dulce y salado del día",
    title: "Pastelería y masas",
    description:
      "Tortas, pasteles y postres junto a masitas saladas y empanadas horneadas en pequeños lotes.",
    moreHref: "/pasteleria",
    background: "rosa",
    cards: [
      {
        title: "Tortas y pasteles",
        description: "Bizcochos húmedos y rellenos suaves listos para compartir o regalar.",
        image: placeholderWarm,
        alt: "Imagen de prueba: tortas y pasteles de fruta",
      },
      {
        title: "Postres y masitas dulces",
        description: "Tartas individuales, galletas y bocados dulces recién horneados.",
        image: placeholderRosa,
        alt: "Imagen de prueba: postres y masitas dulces",
      },
      {
        title: "Masitas saladas y empanadas",
        description: "Hojaldres dorados, empanadas y sándwiches salidos del horno.",
        image: placeholderCeleste,
        alt: "Imagen de prueba: masitas saladas y empanadas",
      },
    ],
  },
  {
    id: "eventos",
    eyebrow: "Catering a medida",
    title: "Eventos",
    description:
      "Mesas dulces, coffee breaks y celebraciones familiares con presentación cuidada.",
    moreHref: "/eventos",
    badge: true,
    cards: [
      {
        title: "Platos gourmet",
        description: "Propuestas gastronómicas para ocasiones especiales, incluyendo chancho al horno.",
        image: placeholderWarm,
        alt: "Imagen de prueba: platos gourmet para eventos",
      },
      {
        title: "Bocaditos",
        description: "Selección de bocados dulces y salados para compartir.",
        image: placeholderRosa,
        alt: "Imagen de prueba: bocaditos para eventos",
      },
      {
        title: "Mesas dulces y buffets",
        description: "Montaje de mesas dulces y buffets con variedad de postres.",
        image: placeholderCeleste,
        alt: "Imagen de prueba: mesa dulce y buffet para eventos",
      },
    ],
  },
];
