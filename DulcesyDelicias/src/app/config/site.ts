export const site = {
  name: "Dulces y Delicias",
  description:
    "Repostería, cafetería y servicios gastronómicos para eventos.",
  language: "es",
  navigation: [
    { label: "Inicio", href: "/" },
    { label: "Catálogo", href: "/catalogo" },
    { label: "Eventos", href: "/eventos" },
  ],
} as const;

export type SiteConfig = typeof site;
