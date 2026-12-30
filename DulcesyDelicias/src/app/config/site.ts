export interface NavItem {
  label: string;
  href: string;
}

/** Configuración general del sitio.
 *  Los datos de contacto son de prueba (maqueta Stitch): sustituir antes de publicar.
 *  La navegación apunta a las secciones de la landing principal mediante anclas (`/#...`).
 */
export const site = {
  name: "Dulces y Delicias",
  description:
    "Repostería, cafetería y servicios gastronómicos para eventos.",
  language: "es",
  contact: {
    whatsappNumber: "525548219073",
    whatsappDisplay: "+52 55 4821 9073",
    whatsappLabel: "Datos de prueba",
    hours: ["Mañana: 8:00 a 12:00", "Tarde: 16:00 a 22:30"],
    address: "Calle Azucena 128, Zona Centro",
  },
  navigation: [
    { label: "Inicio", href: "/#inicio" },
    { label: "Nosotros", href: "/#nosotros" },
    { label: "Pastelería", href: "/#pasteleria" },
    { label: "Bebidas", href: "/#bebidas" },
    { label: "Eventos", href: "/#eventos" },
    { label: "Contacto", href: "/#contacto" },
  ] satisfies NavItem[],
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
