---
name: ui-design-workflow
description: Guía el análisis, la planificación y el refinamiento de interfaces para Dulces y Delicias utilizando Impeccable. Usar cuando se diseñen nuevas secciones, páginas, componentes o se evalúe la calidad visual de una interfaz.
---

# UI Design Workflow

## Objetivo

Establecer un proceso de diseño de interfaces consistente para la landing page Dulces y Delicias, utilizando Impeccable como herramienta especializada de diseño y evaluación.

## Referencias obligatorias

Antes de diseñar:

1. Leer `AGENTS.md`.
2. Leer `docs/design-guidelines.md`.
3. Consultar la historia de usuario correspondiente.
4. Inspeccionar la interfaz y los componentes existentes.
5. Identificar los recursos gráficos disponibles.

La identidad visual y las decisiones aprobadas del proyecto tienen prioridad sobre las recomendaciones genéricas de diseño.

## Dirección visual

La interfaz debe transmitir:

- Calidad artesanal.
- Elegancia.
- Cercanía.
- Dulzura.
- Confianza.
- Profesionalismo.

El diseño debe evitar una apariencia genérica de plantilla.

## Proceso de diseño

### Fase 1. Análisis de requisitos

Identificar:

- Objetivo de la sección.
- Información que debe presentar.
- Acciones disponibles para el usuario.
- Jerarquía del contenido.
- Componentes necesarios.
- Criterios de aceptación.

No diseñar elementos que no respondan a una necesidad identificada.

### Fase 2. Exploración visual

Analizar las alternativas de composición considerando:

- Distribución del contenido.
- Jerarquía tipográfica.
- Espaciado.
- Uso de fotografías.
- Contraste.
- Colores.
- Equilibrio visual.
- Adaptación responsive.

Priorizar la presentación de los productos y servicios del negocio.

### Fase 3. Uso de Impeccable

Utilizar Impeccable como apoyo durante el proceso de diseño.

Aplicar sus capacidades cuando correspondan:

- `init`: establecer criterios iniciales de diseño.
- `critique`: evaluar una interfaz e identificar problemas.
- `polish`: refinar detalles visuales.
- `audit`: revisar aspectos de calidad de la interfaz.
- `animate`: analizar o mejorar comportamientos animados.

Utilizar únicamente los comandos disponibles en la instalación actual. Si alguno no está disponible, no asumir que existe.

Impeccable complementa las directrices del proyecto; no puede reemplazar ni modificar unilateralmente:

- La paleta oficial.
- La identidad de marca.
- La arquitectura definida.
- Los requisitos de las historias de usuario.
- Las decisiones aprobadas por el usuario.

### Fase 4. Definición de la propuesta

Presentar una propuesta que incluya:

1. Estructura de la sección.
2. Distribución de los elementos.
3. Jerarquía visual.
4. Componentes necesarios.
5. Uso de imágenes y recursos gráficos.
6. Interacciones.
7. Animaciones propuestas.
8. Comportamiento responsive.

Explicar brevemente las decisiones importantes.

No comenzar la implementación hasta recibir aprobación.

### Fase 5. Evaluación visual

Después de implementar y disponer de una vista funcional:

- Utilizar `critique` para detectar problemas.
- Aplicar `polish` cuando se necesite refinamiento.
- Aplicar `audit` para revisar la calidad general.
- Comprobar coherencia con las directrices visuales.

Las recomendaciones deben convertirse en cambios concretos y justificados.

## Diseño responsive

Diseñar considerando primero la experiencia en dispositivos móviles y adaptar posteriormente la composición a pantallas mayores.

Verificar:

- Legibilidad.
- Espaciado.
- Tamaños de imágenes.
- Distribución de tarjetas.
- Navegación.
- Interacciones táctiles.
- Ausencia de desbordamientos horizontales.

## Fotografía y recursos gráficos

Las imágenes son importantes para presentar los productos.

Priorizar:

- Fotografías reales del negocio cuando estén disponibles.
- Imágenes de alta calidad.
- Encuadres que destaquen los productos.
- Proporciones consistentes.
- Tratamientos visuales discretos.

No inventar fotografías reales del negocio ni utilizar imágenes que representen productos que no se ofrecen.

## Reglas de diseño

- Mantener la paleta oficial del proyecto.
- Evitar combinaciones de colores sin justificación.
- Utilizar una jerarquía tipográfica clara.
- Mantener consistencia en botones, tarjetas y elementos interactivos.
- Evitar interfaces sobrecargadas.
- Priorizar el contenido y la facilidad de navegación.
- Considerar accesibilidad y contraste.
- Evitar patrones visuales genéricos cuando no aporten valor.

## Entregable

La propuesta de diseño debe ser suficientemente clara para que `frontend-developer` pueda implementarla sin tener que tomar decisiones visuales importantes por su cuenta.

El agente debe distinguir entre:

- Decisiones de diseño propuestas.
- Decisiones ya aprobadas.
- Aspectos que necesitan información del usuario.