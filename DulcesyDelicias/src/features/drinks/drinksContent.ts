import type { ImageMetadata } from "astro";
import cafeAmericano from "../../assets/images/cafe_americano.jpeg";
import capuccino from "../../assets/images/capuccino.jpg";
import cafeLatte from "../../assets/images/coffe.webp";
import frapeFrutilla from "../../assets/images/Frape_de_frutilla.jpeg";
import frapeOreo from "../../assets/images/frape_de_oreo.webp";
import jugoMango from "../../assets/images/jugo de mango.jpeg";
import jugoNaranja from "../../assets/images/jugo_de_naranja.jpg";
import limonada from "../../assets/images/limonada.jpeg";
import batidoFrutilla from "../../assets/images/batidoe_de_frutilla.jpeg";
import portadaImage from "../../assets/images/coffe.webp";
import acompanamientoImage from "../../assets/images/hero-tarta-prueba.jpg";

export interface Drink {
  name: string;
  image: ImageMetadata;
  alt: string;
  description: string;
  price: string;
}

export interface DrinkCategory {
  id: "cafes" | "frappes-batidos" | "jugos";
  title: string;
  description: string;
  badgeVariant: "rosa" | "celeste";
  background: "surface" | "warm";
  products: Drink[];
}

export const drinkCategories: DrinkCategory[] = [
  {
    id: "cafes",
    title: "Cafés",
    description: "Cafés para acompañar tu pausa.",
    badgeVariant: "rosa",
    background: "surface",
    products: [
      {
        name: "Café americano",
        image: cafeAmericano,
        alt: "Taza de café americano con granos de café (imagen de ejemplo)",
        description: "Espresso suave alargado con agua caliente.",
        price: "$45",
      },
      {
        name: "Capuchino",
        image: capuccino,
        alt: "Capuchino en vaso de vidrio con espuma de leche (imagen de ejemplo)",
        description: "Café con leche cremosa y espuma suave.",
        price: "$55",
      },
      {
        name: "Café latte",
        image: cafeLatte,
        alt: "Café latte con arte latte en taza blanca y granos de café (imagen de ejemplo)",
        description: "Espresso con leche y arte latte en la superficie.",
        price: "$55",
      },
      {
        name: "Café moka",
        image: cafeLatte,
        alt: "Foto reutilizada de café latte como imagen de prueba para café moka",
        description: "Café con leche y chocolate, presentado como ejemplo.",
        price: "$65",
      },
      {
        name: "Café cortado",
        image: cafeAmericano,
        alt: "Foto reutilizada de café americano como imagen de prueba para café cortado",
        description: "Espresso con un toque de leche, como ejemplo.",
        price: "$50",
      },
    ],
  },
  {
    id: "frappes-batidos",
    title: "Frappés y batidos",
    description: "Frappés y batidos de frutas para disfrutar fríos.",
    badgeVariant: "rosa",
    background: "warm",
    products: [
      {
        name: "Frappé de frutilla",
        image: frapeFrutilla,
        alt: "Frappé rosado de frutilla con crema batida y frutillas frescas (imagen de ejemplo)",
        description: "Bebida fría batida con frutilla y crema.",
        price: "$75",
      },
      {
        name: "Frappé de Oreo",
        image: frapeOreo,
        alt: "Frappé de galletas con crema batida y galleta encima (imagen de ejemplo)",
        description: "Frappé cremoso con trozos de galleta y crema.",
        price: "$78",
      },
      {
        name: "Batido de frutilla",
        image: batidoFrutilla,
        alt: "Dos vasos de batido de frutilla con frutillas frescas (imagen de ejemplo)",
        description: "Batido de frutilla servido con fruta fresca.",
        price: "$68",
      },
      {
        name: "Frappé de chocolate",
        image: frapeOreo,
        alt: "Foto reutilizada de frappé como imagen de prueba para frappé de chocolate",
        description: "Bebida fría con chocolate, como ejemplo.",
        price: "$82",
      },
      {
        name: "Batido de mango",
        image: jugoMango,
        alt: "Foto reutilizada de jugo de mango como imagen de prueba para batido de mango",
        description: "Batido frutal de mango con textura cremosa, como ejemplo.",
        price: "$70",
      },
    ],
  },
  {
    id: "jugos",
    title: "Jugos naturales",
    description: "Jugos de frutas naturales en opciones de ejemplo.",
    badgeVariant: "celeste",
    background: "surface",
    products: [
      {
        name: "Jugo de mango",
        image: jugoMango,
        alt: "Jarra de jugo de mango con cubos de mango y menta (imagen de ejemplo)",
        description: "Jugo natural de mango con hojas de menta.",
        price: "$62",
      },
      {
        name: "Jugo de naranja",
        image: jugoNaranja,
        alt: "Jarra y vaso de jugo de naranja con una naranja partida (imagen de ejemplo)",
        description: "Jugo natural de naranja servido en jarra y vaso.",
        price: "$58",
      },
      {
        name: "Limonada",
        image: limonada,
        alt: "Jarra y vaso de limonada con rodajas de limón (imagen de ejemplo)",
        description: "Limonada fresca con limón y hielo.",
        price: "$52",
      },
      {
        name: "Jugo de piña",
        image: jugoNaranja,
        alt: "Foto reutilizada de jugo de naranja como imagen de prueba para jugo de piña",
        description: "Jugo natural de piña, como ejemplo.",
        price: "$60",
      },
      {
        name: "Jugo de frutilla",
        image: batidoFrutilla,
        alt: "Foto reutilizada de batido de frutilla como imagen de prueba para jugo de frutilla",
        description: "Jugo natural de frutilla, como ejemplo.",
        price: "$64",
      },
    ],
  },
];

export const hero = {
  badge: "Barra de cafetería artesanal",
  titleStart: "Tu pausa",
  titleEmphasis: "favorita",
  description:
    "Cafés, frappés, jugos naturales y batidos o licuados de frutas preparados para acompañar tu día.",
  image: portadaImage,
  imageAlt:
    "Café latte con arte latte en taza blanca junto a granos de café (imagen de ejemplo)",
};

export const sweetPairing = {
  badge: "Maridaje perfecto",
  title: "Acompáñalo con algo dulce",
  description:
    "Suma una torta, un pastel o masitas dulces a tu bebida favorita.",
  image: acompanamientoImage,
  imageAlt:
    "Tarta artesanal de frambuesa y crema para acompañar las bebidas (imagen de ejemplo)",
  href: "/pasteleria",
  ctaLabel: "Ver pastelería y masas",
};
