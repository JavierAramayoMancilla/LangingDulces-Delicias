# Diseño: Inicio de Dulces y Delicias

## Propósito y alcance

Este documento describe la composición del wireframe de escritorio de la página de inicio. La página funciona como presentación general del negocio y como distribuidor hacia bebidas, pastelería y masas, y eventos. Las secciones están pensadas para leerse en una sola página vertical; no representan una tienda en línea ni incorporan carrito o pago.

El wireframe sirve como referencia visual, no como fuente definitiva de información comercial. Los textos, productos, fotografías, datos de contacto y enlaces deben confirmarse antes de publicarse.

## Estructura general

El orden de lectura, desde arriba, es:

1. Encabezado de marca y navegación.
2. Hero de bienvenida con dos llamadas a la acción.
3. Presentación del negocio.
4. Vitrina resumida de bebidas.
5. Vitrina resumida de pastelería y masas.
6. Vitrina resumida de eventos.
7. Llamada final a contactar.
8. Pie de página con navegación e información de contacto.
9. Acceso flotante a WhatsApp.

El contenido se centra en un contenedor ancho y alineado (en el wireframe, `max-w-7xl`) con márgenes laterales de página. Las secciones alternan superficies claras y cálidas para separar temas sin introducir identidades visuales distintas.

## Encabezado y navegación

- Barra horizontal clara, fija al borde superior al desplazarse (`sticky top-0`), con una línea inferior sutil y sombra ligera.
- A la izquierda: distintivo circular color vino con icono de panadería y el nombre “Dulces y Delicias”.
- A la derecha: enlaces “Inicio”, “Bebidas”, “Pastelería y masas” y “Eventos”.
- “Inicio” aparece seleccionado mediante texto vino y un subrayado rosa; los enlaces restantes usan texto neutro y cambian de color al pasar el puntero.
- El nombre de marca también enlaza al inicio de la página.

En pantallas estrechas esta fila no debe comprimirse hasta provocar desbordamiento: adaptar la navegación a un patrón móvil accesible sin alterar su jerarquía.

## 1. Hero de bienvenida

Sección de fondo claro, con espacio generoso arriba y abajo y una composición de dos columnas en escritorio:

- **Columna de texto (aproximadamente la mitad):** insignia celeste “Horneado cada mañana” con icono de sol; titular grande “Hoy es un buen día para darte un gusto”, con énfasis cursivo en la frase final; descripción breve de la propuesta de pastelería, café y catering.
- **Acciones:** botón principal relleno frambuesa “Pedir por WhatsApp” con icono de chat; botón secundario delineado “Explorar la carta” con flecha hacia abajo. La primera acción inicia conversación; la segunda desplaza al visitante hacia la oferta.
- **Columna visual:** fotografía principal de producto en marco apaisado 4:3, recortada con `object-cover`, esquinas redondeadas, sombra y una superficie rosada clara detrás. Sobre la imagen aparece una pequeña tarjeta superpuesta con icono de taza, producto destacado y una breve etiqueta.

El titular es el primer nivel de lectura. El texto y los botones se alinean a la izquierda; el conjunto debe mantener balance vertical con la fotografía. En móvil, apilar texto e imagen y conservar primero el mensaje y las acciones.

## 2. Presentación del negocio

Bloque de fondo cálido y padding amplio, organizado en dos columnas:

- **Columna visual:** fotografía apaisada 4:3 del equipo horneando y decorando en el obrador, con esquinas redondeadas, sombra y recorte cuidado.
- **Columna de texto:** insignia “Nuestra historia”; titular “Sobre nosotros”; dos párrafos que explican el trabajo artesanal, la preparación diaria y la atención cercana.
- **Atributos breves:** dos distintivos visuales con iconos: “Recetas de familia” (corazón/rosa) e “Ingredientes frescos” (hoja/celeste). Son apoyos de lectura, no botones.

La fotografía aparece primero en la columna izquierda y el texto a la derecha en escritorio; en móvil se apilan en ese orden. La sección debe transmitir cercanía y elaboración artesanal. Evitar que los distintivos parezcan filtros o controles interactivos.

## 3. Bloque de bebidas

Sección de superficie clara. Encabezado alineado en una fila: etiqueta “Cafetería de especialidad”, título “Bebidas” y enlace “Ver más” con flecha hacia la página/catálogo correspondiente.

Debajo, cuadrícula de tres tarjetas en escritorio. Cada tarjeta incluye:

- Fotografía horizontal con proporción uniforme y recorte sin deformación.
- Nombre del producto como subtítulo.
- Descripción corta de sabor o preparación.
- Superficie cálida muy tenue, borde fino, esquinas redondeadas y sombra discreta.
- Elevación y sombra un poco más pronunciadas al pasar el cursor.

El wireframe muestra “Espresso y Cold Brew”, “Rose Latte Artesanal” e “Infusión de Frambuesa”. Son contenido de muestra por confirmar. No muestra precios; no añadirlos por inferencia.

## 4. Bloque de pastelería y masas

Se repite la estructura del bloque de bebidas para mantener consistencia: etiqueta “Dulce y salado del día”, título “Pastelería y masas”, enlace “Ver más” y tres tarjetas en escritorio.

Las tarjetas presentan imagen, nombre y descripción. Los ejemplos del wireframe son “Tartas de Fruta”, “Tortas de Autor” y “Masas y Hojaldres”. La última categoría incluye también opciones saladas, por lo que la fotografía y el texto deben comunicar claramente esa variedad sin desordenar la presentación.

## 5. Bloque de eventos

Sección de superficie clara con etiqueta “Catering a medida”, título “Eventos” y enlace “Ver más”. A continuación, tres tarjetas con la misma estructura y proporciones que los bloques anteriores:

- “Mesas Dulces”.
- “Coffee Breaks”.
- “Catering Integral”.

Cada tarjeta usa fotografía, título y descripción breve. Su objetivo es introducir los servicios y derivar al detalle de eventos; no debe convertirse en una lista exhaustiva ni en una cotización.

## 6. Llamada final

Panel de cierre de alto contraste visual, con borde/superficie rosada suave y distribución horizontal:

- A la izquierda: pequeña insignia “Catering a medida”, titular de invitación y texto breve.
- A la derecha: botón prominente “Pedir por WhatsApp” con icono de chat.

En móvil, apilar el contenido y mantener el botón suficientemente grande y visible. La acción abre una conversación externa; no presenta formulario ni crea un pedido dentro del sitio.

## Pie de página y contacto flotante

El pie ocupa todo el ancho y utiliza fondo rojo vino con texto claro. En escritorio se organiza en columnas:

1. Marca y breve descripción del negocio.
2. Navegación a Inicio, Bebidas, Pastelería y masas, y Eventos.
3. “Horario y ubicación”.
4. “Redes sociales”.

Una franja inferior separada por un borde sutil contiene derechos reservados y un teléfono de contacto. En el wireframe también hay un botón de WhatsApp fijo en la esquina inferior derecha, con forma de píldora, icono, etiqueta, sombra y estado hover. Debe respetar el área segura móvil y no tapar contenido o controles.

## Lenguaje visual y componentes

- **Paleta de marca:** rojo vino `#7E0D1C` para identidad y títulos; frambuesa `#DD2D4A` para acciones; rosa intenso `#F26A8D` y rosa suave `#F49CBB` para acentos; celeste pastel `#CBEEF3` como contraste. Usar neutros coherentes para superficies y texto.
- **Tipografía:** Cormorant Garamond para titulares y títulos editoriales; Lato para texto, etiquetas, navegación y botones. Mantener jerarquía clara, contraste y longitud de línea cómoda.
- **Formas:** tarjetas y marcos con esquinas redondeadas, badges tipo píldora, bordes y sombras suaves.
- **Iconografía:** Material Symbols; los iconos decorativos no deben duplicar etiquetas accesibles.
- **Imágenes:** preferir fotografías reales verificadas, de buena resolución, con proporciones consistentes y sin estiramiento.

## Comportamiento, accesibilidad y adaptación

- Los enlaces de navegación y “Ver más” llevan a la ruta o sección correcta; los dos CTA de WhatsApp abren una conversación externa.
- Los botones y enlaces deben tener estados de foco de teclado visibles, objetivos táctiles adecuados y nombres accesibles.
- Mantener semántica de encabezados: un `h1` en el hero, `h2` por sección y `h3` por tarjeta.
- Proporcionar texto alternativo descriptivo para imágenes informativas; marcar como decorativas las que no aportan contenido.
- El diseño del HTML usa rejillas que pasan de una columna a varias en breakpoints de escritorio. En móvil: apilar hero y presentación, apilar o desplazar las tarjetas sin desbordamiento, y permitir que encabezados y acciones se reorganicen.
- Respetar `prefers-reduced-motion`; las transiciones y animaciones son sutiles y no deben ser necesarias para comprender la interfaz.

## Datos por confirmar antes de implementar

Los horarios, la dirección “Av. Las Flores 245, Zona Centro”, los perfiles sociales, el número `+52 55 1234 5678`, los enlaces `wa.me` y los productos/textos concretos son valores del wireframe, no información comercial validada. Confirmarlos y sustituirlos antes de publicar. Las rutas de navegación del HTML son referencias de maqueta; mapearlas a las rutas Astro reales del proyecto. No inventar precios ni disponibilidad.

## Nota de implementación en el proyecto

El HTML es una maqueta independiente que carga Tailwind desde CDN. Para el sitio real, seguir la arquitectura y el stack documentados en `docs/technical-stack.md`: usar los componentes Astro existentes, centralizar tokens globales y estilos según `docs/design-guidelines.md`, y conservar la estructura semántica y el comportamiento descritos aquí, no copiar literalmente la configuración de CDN.
