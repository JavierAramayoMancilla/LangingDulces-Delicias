# Diseño: Eventos y catering

## Propósito y alcance

Especificación del wireframe de escritorio para presentar los servicios de catering. La página debe transmitir capacidad de personalizar una experiencia gastronómica, explicar de forma sencilla el proceso de consulta y mostrar ejemplos visuales de eventos. Las acciones orientan a cotizar por WhatsApp; no se implementa reserva, pago, gestión de eventos ni formulario de pedidos.

Los servicios, imágenes, textos y datos de contacto del wireframe deben tratarse como ejemplos hasta su confirmación.

## Estructura de la vista

1. Header compartido con “Eventos” activo.
2. Portada de alto contraste en rojo vino.
3. Tres tarjetas de servicios.
4. Franja vino “Cómo trabajamos” con tres pasos.
5. Galería de eventos.
6. CTA de cotización.
7. Footer y acceso flotante a WhatsApp.

## Encabezado

Barra clara y sticky con borde y sombra discretos. Incluye icono circular de panadería y marca a la izquierda, y navegación a Inicio, Bebidas, Pastelería y masas y Eventos a la derecha. La página activa se distingue con texto vino y subrayado rosa. El header de eventos no crea una marca aparte: conserva los mismos tamaños, tipografías, distancias y comportamiento de las demás vistas.

## 1. Portada de catering

Sección principal con fondo rojo vino sólido y texto claro, diferenciada visualmente de las portadas claras de los catálogos. En un contenedor centrado, la distribución es dos columnas:

- **Texto:** badge celeste “Catering y mesas a medida” con icono de celebración; titular grande “Celebraciones que se recuerdan en cada mesa”, destacando en cursiva/rosa suave “cada mesa”; descripción de servicios para bodas, encuentros empresariales y cumpleaños.
- **CTA principal:** botón frambuesa con icono de chat y texto “Cotizar mi evento por WhatsApp”.
- **Fotografía:** imagen apaisada 4:3 de una mesa servida/catering, dentro de una superficie semitransparente clara con borde tenue, esquinas redondeadas y sombra.

El contraste entre vino y texto claro da protagonismo a la sección. Mantener legibilidad del párrafo y del titular, y evitar que el texto se mezcle visualmente con la fotografía. En móvil, apilar contenido e imagen sin perder la prominencia del CTA.

## 2. Servicios

Sección de fondo claro, con etiqueta “Nuestros servicios”, título “Bodas, empresas y cumpleaños” y texto introductorio que explica la adaptación del montaje, la vajilla y la propuesta culinaria.

Debajo hay tres tarjetas de igual jerarquía en una fila de escritorio:

1. **Bodas — Mesas dulces y tortas:** fotografía; badge “Bodas”; título y texto sobre mini postres y torta nupcial personalizada.
2. **Empresas — Bocadillos y coffee breaks:** fotografía; badge “Empresas”; título y texto sobre estaciones de café, hojaldres y bocadillos para reuniones.
3. **Cumpleaños — Platos gourmet y tablas:** fotografía; badge “Cumpleaños”; título y descripción de platos para compartir y opciones para celebrar en casa.

Cada tarjeta tiene una imagen 4:3, superficie cálida clara, borde fino, radio redondeado, sombra leve y elevación pequeña al hover. Las categorías se diferencian con badges de la paleta existente, pero la etiqueta textual debe seguir presente para no depender solo del color. Las tarjetas describen servicios y no deben aparecer como opciones de compra individual.

## 3. Proceso “Cómo trabajamos”

Franja de fondo vino y texto claro para explicar el recorrido de consulta en tres pasos. Debajo de la etiqueta “Cómo trabajamos”, el título es “Tres pasos simples para reservar”. En escritorio, los pasos se presentan en columnas alineadas y con iconos dentro de elementos circulares/superficies de acento:

1. **Cuéntanos tu idea** — icono de nota/edición; invita a comunicar el tipo de evento y necesidades.
2. **Recibe tu cotización** — icono de documento; explica la propuesta económica personalizada.
3. **Confirma tu fecha** — icono de verificación; indica el paso final para coordinar el servicio.

El orden debe ser evidente sin depender del color; conservar numeración, texto y asociación visual. En móvil, disponer los pasos en columna o en una secuencia vertical legible. La maqueta describe el proceso conceptualmente, pero no define un formulario ni una función de reserva automática.

## 4. Galería

Sección de fondo claro con etiqueta “Galería” y título “Momentos que acompañamos”. El wireframe usa una rejilla de 12 columnas en escritorio: una imagen principal ocupa 7 columnas con proporción aproximada 16:10 y una imagen secundaria ocupa 5 columnas con proporción 4:3. En pantallas menores se apilan. Mantener separación uniforme, esquinas redondeadas, sombra sutil y superficies limpias; no añadir carrusel ni lightbox si no hay un requisito nuevo.

Las fotografías deben mostrar trabajo real y representativo. No inventar servicios ni presentar material provisional como si fueran eventos del negocio. Cada foto informativa necesita texto alternativo descriptivo; si son enlaces o se amplían, añadir nombre accesible y foco visible. El wireframe no requiere controles de carrusel, filtros ni lightbox.

## 5. CTA de cotización

Bloque de cierre tras las imágenes, dentro de la sección de galería. Sobre una superficie rosada tenue y redondeada, alinea el titular “¿Planeas una celebración?” y un párrafo invitando a compartir una fecha tentativa; en escritorio, el botón “Cotizar mi evento por WhatsApp” queda al otro lado. El botón utiliza fondo frambuesa, forma de píldora, icono de chat y estado hover vino. En móvil el contenido se apila y el botón conserva un tamaño táctil adecuado.

La acción inicia una conversación; no debe confirmar disponibilidad, registrar un evento ni sugerir que se ha emitido una cotización automáticamente.

## Footer y contacto persistente

El pie de página reutiliza el patrón de marca: fondo vino y texto claro; columnas para descripción, navegación, horario/ubicación y redes sociales; franja final con copyright y teléfono. Hay además un botón flotante de WhatsApp en la parte inferior derecha. Mantener el footer y el botón consistentes con las páginas de catálogo e inicio.

En móvil, reorganizar columnas verticalmente y asegurar que el CTA flotante no oculte enlaces ni contenido. No duplicar acciones visuales de forma que compitan con el CTA dentro de la sección.

## Dirección visual común

- Paleta: rojo vino `#7E0D1C` como fondo y color de identidad; frambuesa `#DD2D4A` para CTA; rosa intenso `#F26A8D`, rosa suave `#F49CBB` y celeste pastel `#CBEEF3` como acentos; neutros compatibles para fondos y texto.
- Tipografía: Cormorant Garamond en titulares y encabezados; Lato en descripciones, navegación, etiquetas y acciones.
- Tratamiento fotográfico consistente, con imágenes de buena calidad, recortes intencionales y radios redondeados.
- Tarjetas, badges, bordes y sombras siguen el sistema del resto del sitio; la variación de eventos proviene del bloque hero y la franja de proceso en vino, no de una identidad independiente.
- Iconografía Material Symbols, con etiquetas visibles que describan la acción.

## Interacción, accesibilidad y adaptación

- Navegación hacia la portada y otras secciones mediante rutas válidas; CTA de cotización con enlace externo configurado con número verificado.
- Jerarquía semántica: un `h1` en portada; `h2` para servicios, proceso y galería; `h3` para cada servicio, paso y el titular de cierre que aparece dentro de la sección de galería.
- Mantener contraste alto en las superficies vino; foco visible y controles accesibles por teclado.
- No usar solo color para distinguir las categorías o el orden de los pasos.
- En escritorio, portada en dos columnas, servicios y pasos en tres columnas y galería en rejilla. En anchos menores, reflujo a una columna/tarjetas apiladas y espaciados más compactos sin desbordamiento.
- Usar imágenes adaptables sin estirarlas y con textos alternativos significativos.
- Animación de hover o entrada solo si es discreta y no interfiere; respetar `prefers-reduced-motion`.

## Datos ilustrativos que requieren confirmación

El texto de la maqueta menciona bodas, empresas, cumpleaños y ejemplos concretos de catering. Confirmar que describan los servicios reales. También se deben verificar horarios, dirección, perfiles sociales y teléfono. Las URLs de WhatsApp contienen un número de muestra (`+52 55 1234 5678`); no deben publicarse. Las rutas del HTML apuntan a páginas mock, así que hay que sustituirlas por rutas reales del sitio.

## Implementación en el proyecto

El documento describe intención y estructura, no fija el diseño para siempre: puede evolucionar con fotografías, contenido validado y pruebas responsive. Integrar la vista con Astro y los componentes existentes; centralizar tokens visuales según `docs/design-guidelines.md` y seguir `docs/technical-stack.md`. No copiar directamente el Tailwind cargado desde CDN en el HTML independiente ni añadir funcionalidades ajenas al alcance de landing page.
