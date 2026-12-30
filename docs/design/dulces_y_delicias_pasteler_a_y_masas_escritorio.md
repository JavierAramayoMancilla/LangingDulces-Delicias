# Diseño: Catálogo de pastelería y masas

## Propósito y alcance

Describe el wireframe de escritorio para la vista de pastelería, masas dulces y productos salados horneados. La página combina una portada editorial, una pieza destacada de temporada y un catálogo filtrable. Las acciones de las tarjetas conducen a contacto por WhatsApp; no existe flujo de compra dentro del sitio.

Los productos, ingredientes, fotografías, datos de contacto y textos concretos de la maqueta requieren validación del negocio antes de publicarse.

## Secuencia de contenido

1. Header compartido con “Pastelería y masas” activo.
2. Hero “Recién salido del horno”.
3. Bloque de producto destacado de temporada.
4. Catálogo “Nuestra vitrina” con filtros y seis tarjetas.
5. CTA de encargo por WhatsApp.
6. Footer con navegación e información de contacto.
7. Acceso flotante a WhatsApp.

## Encabezado

Barra clara y sticky con borde inferior y sombra suave. A la izquierda, icono de panadería en círculo vino y nombre de marca; a la derecha, navegación a Inicio, Bebidas, Pastelería y masas y Eventos. La categoría actual se identifica con texto vino y una línea inferior rosa. Mantener este patrón coherente en todas las páginas y sustituir los enlaces de maqueta por rutas reales.

## 1. Hero de pastelería

Fondo cálido claro y dos columnas en escritorio, dentro de un contenedor centrado:

- **Columna textual:** badge celeste “Obrador artesanal” con icono; titular serif grande “Recién salido del horno” con énfasis cursivo; descripción sobre tartas, hojaldres y bocados salados horneados en pequeños lotes.
- **Acción:** botón principal frambuesa “Explorar la vitrina”, con flecha descendente, que lleva al ancla de catálogo.
- **Columna visual:** fotografía protagonista de una tarta, apaisada 4:3, con recorte `object-cover`, marco de tono rosa suave, esquinas redondeadas y sombra ligera.

La composición debe equilibrar fotografía y texto, sin sobrecargar la portada. En móvil, apilar los elementos y mantener el botón cerca del mensaje.

## 2. Producto destacado

Panel destacado en superficie clara, con relleno rosado muy tenue, borde sutil, esquinas redondeadas y espacio interior generoso. En escritorio se divide en dos columnas:

- **Imagen:** foto 4:3 del producto destacado, con recorte y tratamiento coherentes con el hero.
- **Contenido:** insignia celeste “Producto de temporada”; título “Tarta de Frambuesa y Pistacho”; descripción que detalla masa sablé, crema de pistacho y frambuesas; botón “Pedir” con icono de chat.

La tarjeta debe leerse como una pieza editorial prioritaria, distinta de las tarjetas regulares sin abandonar el sistema visual común. El CTA inicia conversación con mensaje prellenado en la maqueta; nunca debe implicar compra confirmada.

## 3. Catálogo “Nuestra vitrina”

Sección amplia de fondo claro. En el encabezado:

- Título “Nuestra vitrina” y texto breve sobre tartas, masas dulces y bocados salados.
- Filtros tipo píldora alineados al otro lado en escritorio.

### Categorías

- “Todas” (activa al cargar).
- “Tartas”.
- “Masas”.
- “Salados”.

El filtro activo tiene fondo vino y texto claro. Los inactivos tienen superficie clara, borde tenue, texto vino y fondo cálido al hover. Al seleccionar una opción, mostrar solo los productos de esa categoría y comunicar el estado de forma accesible. “Todas” muestra nuevamente los seis productos.

### Cuadrícula de tarjetas

Cuadrícula de tres columnas en escritorio, dos en tablet y una en móvil. Cada tarjeta se compone de fotografía 4:3, badge de categoría, título de producto, descripción y botón “Pedir” con icono de chat. Superficie cálida tenue, borde fino, esquinas redondeadas, sombra discreta y elevación leve al hover. Conservar proporciones de imagen y alineación de contenido; no incluir precios ausentes del wireframe.

Ejemplos de contenido presentes:

| Categoría | Producto | Descripción resumida de la maqueta |
|---|---|---|
| Tartas | Tarta de Frutos Rojos | Crema de vainilla, frutos del bosque y base dorada. |
| Tartas | Torta de Vainilla y Frambuesa | Bizcocho, compota de frambuesa y buttercream. |
| Masas | Croissant de Mantequilla | Hojaldre laminado con corteza crujiente y miga aireada. |
| Masas | Macarons y Masas Finas | Surtido de frambuesa, pistacho y vainilla. |
| Salados | Quiche de Espinaca y Queso | Masa salada, espinaca, queso y nuez moscada. |
| Salados | Hojaldres de Jamón y Romero | Bocaditos con jamón, queso y hierbas. |

Son referencias textuales de la maqueta, no confirmación de oferta, receta o disponibilidad. Validarlas antes de producción.

## 4. Llamada de encargo

Después del catálogo hay un bloque de alto contraste moderado con texto invitando a encargar una torta/producto y un botón prominente “Cotizar por WhatsApp”. La composición privilegia el mensaje y acción, puede distribuirlos en horizontal en escritorio y apilarlos en móvil. No introducir formulario, carrito ni mecanismo de pago.

## Footer y botón persistente

Footer común de fondo vino con cuatro grupos de contenido: marca y texto introductorio; navegación; horario y ubicación; redes sociales. Una franja inferior separada contiene copyright y teléfono. En el wireframe también aparece un acceso flotante a WhatsApp en la parte inferior derecha. Evitar que este elemento cubra los CTAs o el contenido al desplazarse; en móvil considerar el área segura y el ancho disponible.

## Sistema visual

- Colores de marca: vino `#7E0D1C`, frambuesa `#DD2D4A`, rosa intenso `#F26A8D`, rosa suave `#F49CBB`, celeste pastel `#CBEEF3`; complementar solo con neutros compatibles para texto, superficie y bordes.
- Cormorant Garamond para titulares editoriales; Lato para cuerpo, navegación, etiquetas y botones.
- Contenedor centrado, gutters constantes, separaciones de sección amplias, tarjetas de borde/sombra delicados y radios redondeados.
- Fotografía de producto prioritaria, sin deformación ni recortes que oculten su presentación. Usar imágenes reales autorizadas por el negocio cuando estén disponibles.
- Iconografía Material Symbols para panadería, flechas y chat.

## Comportamiento, semántica y responsive

- “Explorar la vitrina” desplaza al catálogo. Los filtros muestran categorías. “Pedir” y “Cotizar por WhatsApp” abren un contacto externo con mensaje contextual tras confirmar el número oficial.
- Usar un `h1` en el hero, `h2` para el producto destacado, el catálogo y el CTA, y `h3` para las tarjetas.
- Los filtros y enlaces deben poder usarse con teclado y tener un indicador de foco visible. Los badges deben incluir texto, no depender únicamente del color.
- Cada imagen informativa debe tener texto alternativo descriptivo, no genérico.
- En móvil, apilar el hero y el destacado; los filtros se ajustan a varias líneas; la cuadrícula pasa a una columna y los botones se mantienen táctiles y legibles.
- Transiciones sutiles; no depender del hover para acceder a funciones. Respetar `prefers-reduced-motion`.

## Validación de datos y rutas

La maqueta utiliza un número de WhatsApp de ejemplo, enlaces a archivos de mockup, una dirección y horarios no verificados, además de nombres y descripciones de productos ilustrativos. No publicar esos datos sin confirmación. Confirmar también fotografía, recetas y disponibilidad. No inferir precios. Reemplazar rutas y anchors del HTML por los destinos reales de la aplicación Astro.

Para implementar, tomar `docs/technical-stack.md` y `docs/design-guidelines.md` como referencia técnica y de marca. El HTML de wireframe usa Tailwind por CDN; el sitio debe integrarse con los estilos, tokens, componentes y convenciones que ya tenga el proyecto.
