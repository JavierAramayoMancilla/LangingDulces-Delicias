# HU-03: Bebidas

## Descripción

**Como** visitante interesado en la cafetería  
**Quiero** explorar las bebidas disponibles  
**Para** conocer sus opciones y consultar con el negocio.

## Alcance implementado

La ruta `/bebidas` presenta una portada, un catálogo dividido en tres categorías y una sección de sugerencia dulce enlazada con Pastelería. La página reutiliza el layout y los componentes compartidos del sitio; no incluye carrito, pagos, pedidos ni botones para pedir.

El catálogo está organizado en:

- Cafés.
- Frappés y batidos.
- Jugos naturales.

Cada categoría contiene cinco tarjetas con fotografía, nombre, breve descripción y precio. Las tarjetas muestran la etiqueta **Ejemplo** cuando el producto es contenido de muestra.

## Criterios de aceptación

1. Se accede a `/bebidas` desde la navegación del sitio; el enlace Bebidas queda marcado como página activa.
2. La portada muestra una fotografía, título, descripción y enlace para avanzar al catálogo.
3. Tres botones llevan a las secciones Cafés, Frappés y batidos, y Jugos naturales.
4. Cada categoría presenta cinco tarjetas en un carrusel horizontal con CSS scroll-snap, deslizable con táctil y sin reproducción automática.
5. En móvil se ve una tarjeta y parte de la siguiente; en escritorio se ven cuatro.
6. En escritorio hay flechas circulares junto al carrusel, centradas a la altura de las imágenes, con área de al menos 44 px y etiquetas accesibles. Se desactivan y atenúan en los extremos; no aparecen en móvil.
7. El control **Ver todos** cambia el carrusel por una cuadrícula con todos los productos de la categoría; el control cambia a **Ver carrusel** para regresar.
8. Cada bebida muestra foto, nombre, precio a la derecha del texto y descripción breve.
9. Los productos de muestra se identifican con la etiqueta **Ejemplo** y los precios se presentan sin la frase “precio de prueba”.
10. Las tarjetas no incluyen botón para pedir ni funcionalidad de carrito.
11. La sección de sugerencia dulce enlaza a `/pasteleria`.
12. La composición es responsive y las animaciones de aparición son sutiles; se respeta `prefers-reduced-motion`.
13. El contenido y las interacciones se mantienen dentro del alcance de una landing comercial.

## Comportamiento y presentación

- Los carruseles avanzan una tarjeta por flecha; el desplazamiento táctil y el scroll-snap siguen disponibles.
- La cuadrícula **Ver todos** contiene los mismos cinco productos de la categoría.
- El layout común aporta navegación, pie de página y enlace flotante de WhatsApp.
- La revelación al hacer scroll usa la animación compartida del sitio con ajustes locales en Bebidas: duración de 500 ms y desplazamiento de 8 px.
- Las imágenes se importan como metadatos de Astro y se renderizan con `Image` de `astro:assets`.

## Estructura de archivos

```text
DulcesyDelicias/
└── src/
    ├── app/
    │   ├── components/
    │   │   ├── Navbar.astro
    │   │   └── Footer.astro
    │   ├── config/
    │   │   └── site.ts
    │   └── layouts/
    │       └── MainLayout.astro
    ├── components/
    │   ├── shared/
    │   │   ├── Carousel.astro
    │   │   ├── ProductCard.astro
    │   │   ├── SectionHeader.astro
    │   │   └── WhatsAppLink.astro
    │   └── ui/
    │       ├── Badge.astro
    │       ├── Button.astro
    │       └── Icon.astro
    ├── features/
    │   └── drinks/
    │       ├── DrinksPage.astro
    │       ├── drinksContent.ts
    │       └── components/
    │           ├── DrinkCategorySection.astro
    │           ├── DrinkProductCard.astro
    │           ├── DrinksCatalog.astro
    │           ├── DrinksHero.astro
    │           └── SweetPairing.astro
    ├── pages/
    │   └── bebidas.astro
    ├── assets/
    │   └── images/
    │       ├── Frape_de_frutilla.jpeg
    │       ├── batidoe_de_frutilla.jpeg
    │       ├── cafe_americano.jpeg
    │       ├── capuccino.jpg
    │       ├── coffe.webp
    │       ├── frape_de_oreo.webp
    │       ├── hero-tarta-prueba.jpg
    │       ├── jugo de mango.jpeg
    │       ├── jugo_de_naranja.jpg
    │       └── limonada.jpeg
    └── styles/
        └── global.css
```

### Responsabilidad de los archivos principales

| Archivo | Responsabilidad |
|---|---|
| `src/pages/bebidas.astro` | Define la ruta `/bebidas` y la enlaza con `MainLayout` y `DrinksPage`. |
| `src/features/drinks/DrinksPage.astro` | Compone portada, catálogo y sugerencia dulce; configura el ajuste local de revelación. |
| `src/features/drinks/drinksContent.ts` | Define categorías, datos de las bebidas, precios, descripciones e imágenes. |
| `src/features/drinks/components/DrinksHero.astro` | Presenta la portada de la página. |
| `src/features/drinks/components/DrinksCatalog.astro` | Presenta el encabezado del catálogo y los enlaces a sus categorías. |
| `src/features/drinks/components/DrinkCategorySection.astro` | Compone cada categoría, carrusel, cuadrícula y control **Ver todos**. |
| `src/features/drinks/components/DrinkProductCard.astro` | Adapta los datos de bebida al componente compartido `ProductCard`. |
| `src/features/drinks/components/SweetPairing.astro` | Presenta la sugerencia de acompañamiento y el enlace a Pastelería. |
| `src/components/shared/Carousel.astro` | Carrusel reutilizable con scroll-snap, flechas accesibles y controles responsive. |
| `src/components/shared/ProductCard.astro` | Tarjeta reutilizable de producto con imagen, etiqueta, texto y precio. |
| `src/components/shared/SectionHeader.astro` | Encabezado compartido del catálogo con espacio para navegación por categorías. |
| `src/app/layouts/MainLayout.astro` | Aplica estilos globales, Navbar, Footer, WhatsApp y la lógica común de revelación al desplazarse. |
| `src/app/components/Navbar.astro` | Muestra navegación principal y marca Bebidas como activa en `/bebidas`. |
| `src/app/components/Footer.astro` | Muestra el pie compartido del sitio. |
| `src/app/config/site.ts` | Provee nombre, navegación y datos de contacto compartidos. |
| `src/styles/global.css` | Centraliza tokens visuales, animación de revelación y soporte para movimiento reducido. |

`Badge`, `Button` e `Icon` son componentes de interfaz reutilizados por la página. `WhatsAppLink` se incluye una sola vez desde `MainLayout`.

## Contenido de ejemplo pendiente de validar

Los siguientes nombres, descripciones y precios son **muestras**; no representan una carta o precios confirmados por el negocio. Las fotografías del catálogo también son de ejemplo.

| Categoría | Producto de ejemplo | Descripción de ejemplo | Precio de muestra |
|---|---|---|---:|
| Cafés | Café americano | Espresso suave alargado con agua caliente. | $45 |
| Cafés | Capuchino | Café con leche cremosa y espuma suave. | $55 |
| Cafés | Café latte | Espresso con leche y arte latte en la superficie. | $55 |
| Cafés | Café moka | Café con leche y chocolate. | $65 |
| Cafés | Café cortado | Espresso con un toque de leche. | $50 |
| Frappés y batidos | Frappé de frutilla | Bebida fría batida con frutilla y crema. | $75 |
| Frappés y batidos | Frappé de Oreo | Frappé cremoso con trozos de galleta y crema. | $78 |
| Frappés y batidos | Batido de frutilla | Batido de frutilla servido con fruta fresca. | $68 |
| Frappés y batidos | Frappé de chocolate | Bebida fría con chocolate. | $82 |
| Frappés y batidos | Batido de mango | Batido frutal de mango con textura cremosa. | $70 |
| Jugos naturales | Jugo de mango | Jugo natural de mango con hojas de menta. | $62 |
| Jugos naturales | Jugo de naranja | Jugo natural de naranja servido en jarra y vaso. | $58 |
| Jugos naturales | Limonada | Limonada fresca con limón y hielo. | $52 |
| Jugos naturales | Jugo de piña | Jugo natural de piña. | $60 |
| Jugos naturales | Jugo de frutilla | Jugo natural de frutilla. | $64 |

También son textos e imágenes de ejemplo pendientes de confirmación:

- Portada: “Barra de cafetería artesanal”, “Tu pausa favorita” y el texto introductorio de la cafetería.
- Descripciones breves de cada categoría y el aviso de que el catálogo contiene muestras.
- Cierre: “Maridaje perfecto”, “Acompáñalo con algo dulce” y su descripción.
- Foto de café latte reutilizada para Café moka; foto de café americano para Café cortado.
- Foto de frappé de Oreo reutilizada para Frappé de chocolate.
- Foto de jugo de mango reutilizada para Batido de mango.
- Foto de jugo de naranja reutilizada para Jugo de piña.
- Foto de batido de frutilla reutilizada para Jugo de frutilla.
- Foto de tarta usada en el cierre dulce.

Los precios deben confirmarse antes de publicar. Se muestran únicamente como valores de precio, sin la leyenda “precio de prueba”. La información de contacto visible en el layout es configuración global de prueba y también debe validarse antes de publicar.

## Evidencias

Las capturas fueron realizadas sobre `/bebidas`: la vista de escritorio muestra la portada y el acceso al catálogo; las vistas móviles muestran la portada y el carrusel de Cafés con parte de la siguiente tarjeta.

![Página Bebidas en escritorio](../evidencias/bebidas-escritorio.png)

![Portada de Bebidas en vista móvil](../evidencias/bebidas-movil.png)

![Carrusel de Cafés en vista móvil](../evidencias/bebidas-carrusel-movil.png)

## Reglas de negocio

- Presentar bebidas de cafetería dentro de una landing informativa.
- No implementar carrito, pagos, pedidos ni botones para pedir.
- Validar con el negocio nombres, descripciones, imágenes, precios y textos de ejemplo antes de publicación.

## Prioridad

Alta
