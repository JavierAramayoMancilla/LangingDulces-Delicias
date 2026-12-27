---
name: landing-page-workflow
description: Coordina el desarrollo de la landing page Dulces y Delicias a partir de historias de usuario, desde el análisis y diseño visual hasta la implementación y revisión. Usar cuando se trabaje en una historia de usuario o se solicite desarrollar una sección de la landing.
---

# Landing Page Workflow

## Objetivo

Establecer un proceso ordenado para desarrollar la landing page de Dulces y Delicias, evitando implementar funcionalidades sin análisis ni aprobación previa.

## Contexto del proyecto

Dulces y Delicias es un negocio que ofrece:

1. Repostería y cafetería.
2. Gastronomía y productos salados.
3. Servicios gastronómicos para eventos.

El proyecto es una landing page comercial con catálogo visual y medios de contacto. No es una tienda en línea.

## Fuentes de información

Antes de trabajar:

1. Leer `AGENTS.md`.
2. Consultar `docs/technical-stack.md`.
3. Consultar `docs/design-guidelines.md`.
4. Leer la historia de usuario correspondiente dentro de `docs/user-stories/`.
5. Inspeccionar la estructura y el código existente antes de proponer cambios.

No asumir que una funcionalidad existe si no está documentada o implementada.

## Flujo obligatorio

### Fase 1. Análisis

- Identificar el objetivo de la historia de usuario.
- Extraer los requisitos funcionales y criterios de aceptación.
- Identificar las secciones, componentes e interacciones necesarias.
- Detectar dependencias con otras partes de la landing.
- Señalar requisitos ambiguos o contradictorios.

No comenzar la implementación durante esta fase.

### Fase 2. Diseño visual

El agente `ui-designer` debe:

- Proponer la estructura visual de la sección.
- Definir jerarquía, distribución y composición.
- Determinar los componentes necesarios.
- Describir los estados e interacciones.
- Considerar escritorio, tablet y móvil.
- Utilizar Impeccable para apoyar el análisis y refinamiento visual.

La propuesta debe respetar `docs/design-guidelines.md`.

Esperar la aprobación del usuario antes de implementar.

### Fase 3. Implementación

El agente `frontend-developer` debe:

- Implementar únicamente lo aprobado.
- Respetar la arquitectura modular del proyecto.
- Reutilizar componentes existentes cuando corresponda.
- Crear componentes específicos dentro de su feature.
- Mantener TypeScript correctamente tipado.
- Implementar los estados e interacciones definidos.
- Adaptar la sección a distintos tamaños de pantalla.

No agregar funcionalidades que no estén contempladas en la historia o aprobadas por el usuario.

### Fase 4. Revisión

El agente `code-reviewer` debe comprobar:

- Cumplimiento de los criterios de aceptación.
- Correcta organización de archivos.
- Ausencia de errores evidentes.
- Coherencia visual con las directrices del proyecto.
- Funcionamiento responsive.
- Accesibilidad básica.
- Correcto uso de componentes y estilos.

Debe informar los problemas encontrados y proponer correcciones. No modificar archivos directamente sin autorización.

### Fase 5. Validación

Antes de considerar terminada una historia:

- Ejecutar las verificaciones disponibles del proyecto.
- Corregir errores de TypeScript, compilación o lint, si existen.
- Comprobar visualmente la sección.
- Verificar los criterios de aceptación.
- Informar qué se implementó y qué queda pendiente.

## Reglas de control

- Trabajar una historia de usuario a la vez.
- No saltar la fase de diseño.
- No implementar antes de la aprobación del usuario.
- No modificar otras secciones sin necesidad justificada.
- No eliminar código existente sin explicar el motivo.
- No instalar dependencias sin comprobar primero si son necesarias.
- No inventar contenido comercial, precios, productos o datos de contacto.
- Si falta información importante, solicitarla antes de asumir.

## Restricciones funcionales

No implementar sin autorización explícita:

- Carrito de compras.
- Pasarela de pagos.
- Inicio de sesión.
- Panel administrativo.
- Inventario.
- Sistema de pedidos.
- Funcionalidades de comercio electrónico.

El contacto comercial debe orientarse a los medios definidos por el usuario, especialmente WhatsApp.