# Diseño: Catálogo de bebidas

## Propósito y alcance

Especificación del wireframe de escritorio para la vista de bebidas. La página presenta la barra de cafetería, permite explorar seis opciones por categorías y facilita iniciar una conversación para consultar o pedir. No es un sistema de pedidos ni incluye carrito, pago, precios o disponibilidad confirmada.

Los nombres, ingredientes, fotografías, teléfono y textos del wireframe son ilustrativos hasta que el negocio los valide.

## Orden de la página

1. Encabezado compartido con navegación.
2. Portada de la barra de bebidas.
3. Catálogo con filtros y seis tarjetas.
4. Enlace complementario a pastelería y masas.
5. Pie de página con datos de contacto.
6. Botón de WhatsApp fijo.

## Encabezado

Barra horizontal clara, pegada al borde superior durante el scroll, con borde inferior tenue y sombra ligera. A la izquierda se ubican un icono de panadería dentro de un círculo vino y el nombre “Dulces y Delicias”. La navegación a la derecha incluye Inicio, Bebidas, Pastelería y masas, y Eventos. “Bebidas” queda seleccionado con texto vino y subrayado rosa. El header debe coincidir con el resto de páginas y señalar claramente la ubicación actual.

## 1. Portada

Fondo rosa cálido pálido y composición de dos columnas centrada en un contenedor ancho:

- **Texto a la izquierda:** insignia celeste con icono de taza y rótulo “Barra de cafetería artesanal”; titular grande “Tu pausa favorita”, con “favorita” en cursiva; párrafo que presenta café de tueste reciente, bebidas frías con fruta e infusiones.
- **Acción principal:** botón frambuesa redondeado “Ver la carta”, acompañado de flecha descendente. Su destino es el ancla del catálogo en esta página.
- **Imagen a la derecha:** fotografía de barista/bebida de café en marco apaisado 4:3, con recorte `object-cover`, esquinas redondeadas, sombra y una base rosada tenue.

El texto va antes que la imagen en el orden de lectura. En pantallas pequeñas se apilan; la imagen no debe forzar una anchura mayor que la pantalla.

## 2. Catálogo “Nuestra barra”

Sección de fondo claro y espaciado amplio. El encabezado del catálogo distribuye en escritorio:

- A la izquierda: título “Nuestra barra” y descripción que invita a elegir categoría y continuar por WhatsApp.
- A la derecha: conjunto de filtros tipo píldora, accesible como lista de pestañas o controles equivalentes.

### Filtros

Cuatro opciones:

- “Todas” (seleccionada inicialmente).
- “Cafés”.
- “Bebidas frías”.
- “Infusiones”.

El estado seleccionado usa fondo vino y texto claro. Las opciones no seleccionadas usan fondo claro, borde fino y texto vino, con un hover cálido. La selección se comunica tanto visualmente como mediante estado accesible; los controles deben funcionar con teclado. Al elegir una categoría, mostrar solo las tarjetas correspondientes; “Todas” restaura la cuadrícula completa. Si el filtro se implementa como interacción real, actualizar `aria-selected`/`aria-pressed` de forma coherente y no depender solo del color.

### Cuadrícula y tarjetas

Seis tarjetas en orden de lectura, dispuestas en tres columnas en escritorio, dos en tablet y una en móvil. Cada tarjeta tiene:

1. Imagen cuadrada con recorte uniforme.
2. Cuerpo sobre superficie cálida muy tenue, borde claro, esquinas redondeadas y sombra suave.
3. Etiqueta de categoría tipo badge.
4. Nombre de bebida.
5. Descripción breve.
6. Acción “Pedir” con icono de chat, alineada de forma consistente en la parte inferior.

Las tarjetas se elevan levemente y ganan sombra al pasar el cursor. Mantener alturas visualmente alineadas aunque las descripciones varíen. No incluir un precio porque el wireframe no lo define.

Contenido de muestra presente en la maqueta:

| Categoría | Bebida | Enfoque descriptivo mostrado |
|---|---|---|
| Cafés | Flat White de Origen | Doble espresso, microespuma y notas a avellana. |
| Cafés | Rose Latte Artesanal | Leche con infusión de pétalos y vainilla. |
| Bebidas frías | Cold Brew con Naranja | Café extraído en frío con naranja. |
| Bebidas frías | Matcha Latte Frío | Té verde con leche de avena fría. |
| Infusiones | Jamaica y Frambuesa | Jamaica, frambuesa y menta. |
| Infusiones | Chai Especiado | Té negro, especias y leche. |

Estos ejemplos documentan el contenido visual existente; confirmar catálogo, ingredientes y denominaciones con el negocio antes de usarlos en producción.

## 3. Enlace complementario

Después de la cuadrícula, el wireframe incluye una sección de transición que recomienda explorar pastelería y masas. Debe sentirse como continuidad del catálogo, con fondo cálido/superficie suave y un enlace destacado con flecha (“Ver pastelería y masas”). Su función es cruzar entre categorías relacionadas, no abrir un carrito ni interrumpir la consulta del catálogo.

## Pie de página y acceso a WhatsApp

El footer reutiliza el patrón común del sitio: fondo vino, marca y breve descripción, columna de navegación, bloque de “Horario y ubicación”, redes sociales y franja inferior con derechos reservados y teléfono. En el HTML los enlaces de navegación apuntan a rutas de archivos de maqueta y los enlaces sociales no son URLs finales: conectarlos a destinos reales al implementar.

Un botón tipo píldora queda fijo en la esquina inferior derecha con icono y texto “WhatsApp”. Debe permanecer visible sin cubrir la cuadrícula ni controles, incluir etiqueta accesible y adaptarse al ancho móvil.

## Estilo compartido

- Paleta oficial: vino `#7E0D1C`, frambuesa `#DD2D4A`, rosa intenso `#F26A8D`, rosa suave `#F49CBB` y celeste pastel `#CBEEF3`; usar neutros apropiados para superficies, bordes y textos.
- Titulares/títulos en Cormorant Garamond; navegación, etiquetas y descripciones en Lato.
- Contenedor centrado ancho, separaciones generosas entre secciones, esquinas redondeadas y sombras discretas.
- Fotografías claras y atractivas, sin deformar; mantener proporción uniforme dentro de las seis tarjetas.
- Iconos Material Symbols de apoyo, nunca como único indicador de la acción.

## Navegación, accesibilidad y responsive

- La flecha de portada desplaza a “Nuestra barra”; cada filtro actualiza la categoría visible; cada CTA “Pedir” abre el canal externo de contacto tras sustituir el número provisional por el verificado.
- Usar `h1` solo para el mensaje principal; el título del catálogo es `h2`; cada bebida es `h3`.
- Filtros y enlaces con foco visible y uso por teclado. Informar el estado de selección y conservar suficiente contraste.
- Añadir alternativas textuales específicas a las fotos de bebidas; las imágenes puramente ornamentales se ocultan a tecnologías de asistencia.
- En escritorio, título/descrición y filtros comparten fila cuando hay espacio; en móvil se apilan. Los filtros pueden envolver en varias líneas, y la cuadrícula cambia de tres a dos y una columna sin scroll horizontal.
- Respetar `prefers-reduced-motion`; el hover no debe comunicar información que solo esté disponible con puntero.

## Información a validar y correspondencia técnica

Los seis productos, ingredientes, descripciones, imágenes, horarios, dirección, redes sociales y teléfono del HTML no deben considerarse datos oficiales por defecto. Las URLs de `wa.me` incluyen un número de ejemplo. Validar todos antes de publicar; no agregar precios o disponibilidad no confirmados. Reemplazar las rutas de archivos mock por las rutas Astro previstas en el proyecto.

El HTML fuente carga Tailwind desde CDN para representar el wireframe. La implementación real debe usar Astro/Tailwind según `docs/technical-stack.md` y los tokens/variables centralizados que establezca `docs/design-guidelines.md`, manteniendo el diseño y los estados descritos en lugar de copiar dependencias o rutas de maqueta.
