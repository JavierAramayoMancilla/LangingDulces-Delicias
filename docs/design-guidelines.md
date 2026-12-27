# Design Guidelines

## 1. Dirección visual

**Proyecto:** Dulces y Delicias

La identidad visual del sitio debe transmitir:

- Calidez.
- Calidad.
- Elegancia.
- Creatividad.
- Confianza.
- Cercanía.

### Concepto visual

Se busca una estética artesanal contemporánea que combine la calidez de una pastelería tradicional con la presentación visual de una marca gastronómica moderna.

El diseño debe ser atractivo y sofisticado, pero sin perder la sensación de cercanía y familiaridad.

Evitar una estética excesivamente infantil, recargada o demasiado corporativa.

## 2. Identidad de marca

La identidad visual debe representar las tres líneas del negocio:

1. Repostería y cafetería.
2. Gastronomía.
3. Eventos y catering.

Las tres deben sentirse parte de una misma marca.

No se deben crear identidades visuales independientes para cada categoría.

**Pendiente de confirmar:**
- Logotipo oficial.
- Colores corporativos definitivos.
- Tipografías de marca.
- Fotografías oficiales.
- Material gráfico existente.

Mientras no se disponga de estos elementos, se utilizará una propuesta visual provisional coherente con el concepto del negocio.

## 3. Paleta cromática oficial

La identidad visual de Dulces y Delicias utilizará la siguiente paleta de colores:

| Color | Código HEX | Uso |
|---|---|---|
| Rojo vino | `#7E0D1C` | Color principal, encabezados, elementos destacados y fondos de énfasis. |
| Rojo frambuesa | `#DD2D4A` | Botones principales, enlaces y llamadas a la acción. |
| Rosa intenso | `#F26A8D` | Acentos, detalles visuales y elementos interactivos. |
| Rosa suave | `#F49CBB` | Fondos secundarios, detalles decorativos y superficies suaves. |
| Celeste pastel | `#CBEEF3` | Fondos complementarios, secciones destacadas y contraste visual. |

### Reglas de aplicación

1. `#7E0D1C` será el color principal de identidad.
2. `#DD2D4A` se utilizará para acciones importantes.
3. `#F26A8D` y `#F49CBB` aportarán variedad visual sin competir con el color principal.
4. `#CBEEF3` funcionará como color complementario para equilibrar la paleta cálida.
5. Los colores deben mantener suficiente contraste con los textos.
6. No introducir nuevos colores de marca sin autorización.
7. Los colores neutros necesarios para textos, bordes y fondos deben seleccionarse de manera coherente con esta paleta.

### Implementación

La paleta debe centralizarse en las variables CSS globales dentro de `app/styles/`.

Los componentes no deben repetir códigos HEX directamente. Deben utilizar las variables o los tokens de diseño definidos para el proyecto.

## 4. Tipografía

La tipografía debe combinar personalidad y legibilidad.

Dirección recomendada:

- Títulos: tipografía con personalidad, elegante y expresiva.
- Textos: tipografía sans-serif limpia y fácil de leer.
- Botones y elementos de navegación: tipografía clara y consistente.

Evitar utilizar demasiadas familias tipográficas.

La jerarquía debe diferenciar claramente:

- Títulos principales.
- Subtítulos.
- Encabezados de secciones.
- Descripciones.
- Etiquetas.
- Botones.

## 5. Fotografía y recursos visuales

La fotografía será uno de los elementos más importantes del sitio.

Los productos deben presentarse de forma atractiva y profesional.

Priorizar fotografías que destaquen:

- Texturas.
- Ingredientes.
- Presentación.
- Detalles de los productos.
- Preparaciones gastronómicas.
- Decoración de eventos.

### Reglas

- Priorizar fotografías reales del negocio.
- Mantener una iluminación y tratamiento visual coherentes.
- Utilizar imágenes de buena resolución.
- Evitar imágenes pixeladas o deformadas.
- No utilizar imágenes que representen productos diferentes a los ofrecidos.
- No inventar fotografías ni presentarlas como productos reales del negocio.

Si todavía no existen fotografías oficiales, utilizar recursos provisionales claramente identificados.

## 6. Composición y layout

La composición debe priorizar el contenido visual sin sacrificar la facilidad de navegación.

### Página de inicio

Debe incluir:

- Hero section con una presentación atractiva del negocio.
- Mensaje principal que comunique la propuesta de valor.
- Accesos visuales a las principales categorías.
- Selección de productos destacados, si se dispone de información.
- Presentación de los servicios para eventos.
- Acceso a la galería.
- Llamada a la acción para contactar.

### Catálogos

Los catálogos deben facilitar la exploración de productos.

Cada producto podrá presentarse mediante una tarjeta que incluya:

- Fotografía.
- Nombre.
- Descripción breve.
- Precio, únicamente cuando esté confirmado.

Las tarjetas deben mantener dimensiones y proporciones coherentes.

### Eventos

Esta sección debe tener una presentación visual diferenciada que destaque los servicios gastronómicos.

Debe comunicar variedad, calidad y capacidad para atender ocasiones especiales.

### Galería

Priorizar una composición visual atractiva que permita apreciar los productos y servicios.

### Contacto

La información de contacto debe ser fácil de encontrar.

El acceso a WhatsApp debe ser visible y permitir iniciar una conversación con el negocio.

## 7. Componentes visuales

Mantener consistencia en:

- Botones.
- Tarjetas de productos.
- Navegación.
- Encabezados.
- Formularios, si corresponden a los requisitos.
- Iconografía.
- Espaciados.
- Bordes y sombras.
- Estados de interacción.

Evitar crear componentes visualmente diferentes cuando cumplen la misma función.

## 8. Animaciones e interacciones

Las animaciones deben mejorar la percepción de calidad de la interfaz.

Se pueden utilizar:

- Apariciones suaves de elementos.
- Transiciones entre estados.
- Efectos hover en tarjetas.
- Animaciones discretas en botones.
- Revelaciones progresivas durante el desplazamiento.
- Transiciones en elementos de navegación.

### Restricciones

- Evitar animaciones excesivas.
- No bloquear la interacción del usuario.
- No utilizar animaciones que dificulten la lectura.
- Evitar efectos que perjudiquen el rendimiento.
- Respetar `prefers-reduced-motion`.
- Mantener una experiencia adecuada en dispositivos móviles.

## 9. Diseño responsive

El diseño debe adaptarse a diferentes tamaños de pantalla.

Priorizar:

- Navegación sencilla en móviles.
- Tarjetas que se adapten al espacio disponible.
- Imágenes correctamente proporcionadas.
- Textos legibles.
- Botones accesibles.
- Espaciados equilibrados.

No limitarse a reducir el tamaño de la versión de escritorio. La composición debe adaptarse a cada dispositivo.

## 10. Accesibilidad

- Mantener contraste suficiente entre texto y fondo.
- Utilizar etiquetas semánticas de HTML.
- Añadir textos alternativos descriptivos a las imágenes.
- Garantizar que los controles puedan utilizarse con teclado.
- Evitar depender exclusivamente del color para comunicar información.
- Mantener tamaños de texto legibles.

## 11. Referencia para herramientas de diseño

Impeccable será la herramienta especializada para apoyar el diseño, la evaluación y el refinamiento de las interfaces.

Los agentes deben utilizar estas directrices como referencia antes de tomar decisiones visuales.

No deben limitarse a generar interfaces genéricas siguiendo patrones habituales de landing pages.

Cada decisión de diseño debe responder a la identidad del negocio, al contenido que se presenta y a las necesidades del usuario.