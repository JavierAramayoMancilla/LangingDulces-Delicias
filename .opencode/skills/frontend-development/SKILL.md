---
name: frontend-development
description: Define las reglas y procedimientos para desarrollar el frontend de Dulces y Delicias utilizando React, TypeScript, Tailwind CSS y una arquitectura modular. Utilizar al crear, modificar o refactorizar componentes, páginas, rutas y estilos.
---

# Frontend Development

## 1. Objetivo

Establecer los estándares técnicos para desarrollar el frontend de Dulces y Delicias.

Todo desarrollo debe respetar el stack tecnológico, la arquitectura modular y las convenciones definidas en `AGENTS.md` y `docs/technical-stack.md`.

## 2. Stack tecnológico

- React: construcción de interfaces.
- TypeScript: tipado estático.
- Vite: entorno de desarrollo y compilación.
- Tailwind CSS: estilización.
- pnpm: administración de dependencias.
- React Router: navegación.
- CSS: estilos personalizados cuando sean necesarios.

Antes de instalar una dependencia, verificar si ya está disponible en `package.json`.

No asumir versiones ni instalar paquetes innecesarios.

## 3. Arquitectura modular

El código de la aplicación se encuentra en:

`DulcesyDelicias/src/`

La arquitectura debe respetar esta distribución:

```text
src/
├── app/
│   ├── layouts/
│   ├── routes/
│   └── styles/
│
├── components/
│   ├── ui/
│   ├── navigation/
│   └── sections/
│
├── features/
│   ├── home/
│   ├── about/
│   ├── menu/
│   ├── events/
│   ├── gallery/
│   └── contact/
│
├── assets/
└── main.tsx
```

### 3.1. App

Responsable de la configuración global:

- Configuración de rutas.
- Layouts compartidos.
- Estilos globales.
- Configuración general de la aplicación.

No colocar aquí componentes específicos de una página.

### 3.2. Components

Contiene los elementos reutilizables:

- Botones.
- Tarjetas.
- Badges.
- Elementos de navegación.
- Componentes de interfaz.
- Elementos visuales compartidos.

Organizar los componentes por responsabilidad.

Un componente exclusivo de una página debe permanecer dentro de su correspondiente feature.

### 3.3. Features

Contiene las páginas y funcionalidades específicas del negocio.

Cada feature debe mantener sus propios componentes y lógica.

Ejemplo:

```text
features/
└── home/
    ├── pages/
    │   └── HomePage.tsx
    └── components/
        ├── HeroSection.tsx
        ├── FeaturedProducts.tsx
        └── AboutSection.tsx
```

No trasladar componentes a `components/` únicamente por querer separar archivos.

La reutilización debe estar justificada.

### 3.4. Assets

Contiene:

- Imágenes.
- Iconos.
- Ilustraciones.
- Recursos gráficos.

Evitar duplicar archivos multimedia.

## 4. Reglas de React

1. Utilizar componentes funcionales.
2. Mantener componentes pequeños y enfocados.
3. Utilizar props tipadas.
4. Evitar `any`.
5. Separar responsabilidades.
6. Evitar lógica innecesaria dentro del JSX.
7. Reutilizar componentes cuando exista una necesidad real.
8. Evitar componentes excesivamente configurables sin justificación.

## 5. Reglas de TypeScript

- Definir interfaces o tipos para las propiedades.
- Mantener tipado explícito cuando sea necesario.
- Evitar conversiones de tipos innecesarias.
- No utilizar `any` para solucionar errores.
- Mantener consistencia en nombres y estructuras.

## 6. Estilos y diseño

Tailwind CSS será la herramienta principal de estilización.

### Reglas

- Utilizar las clases de Tailwind cuando corresponda.
- Evitar repetir grandes bloques de estilos.
- Centralizar los estilos globales en `app/styles/`.
- Mantener consistencia en espaciados, tipografía y tamaños.
- Utilizar las variables y tokens de diseño definidos para el proyecto.
- No introducir códigos HEX directamente en múltiples componentes.

La paleta oficial se encuentra en:

`docs/design-guidelines.md`

Los colores deben respetar esa documentación.

## 7. Responsive Design

Implementar con enfoque mobile-first.

Verificar:

- Navegación móvil.
- Distribución de tarjetas.
- Tamaños de imágenes.
- Legibilidad.
- Espaciados.
- Botones y elementos interactivos.

Evitar desbordamientos horizontales y elementos inaccesibles.

## 8. Accesibilidad

- Utilizar HTML semántico.
- Añadir textos alternativos a las imágenes.
- Mantener contraste adecuado.
- Garantizar navegación mediante teclado.
- Utilizar etiquetas descriptivas.
- No depender exclusivamente del color para transmitir información.

## 9. Rendimiento

- Evitar renderizados innecesarios.
- Optimizar imágenes.
- Utilizar formatos adecuados para recursos gráficos.
- Evitar dependencias innecesarias.
- Priorizar soluciones sencillas antes de introducir nuevas bibliotecas.

## 10. Validación

Después de implementar cambios:

1. Revisar el código modificado.
2. Ejecutar las comprobaciones disponibles en `package.json`.
3. Verificar errores de TypeScript.
4. Comprobar la compilación.
5. Revisar el comportamiento responsive.
6. Confirmar que se respeta la arquitectura modular.

No asumir que una tarea está terminada únicamente porque el código fue generado.

## 11. Restricciones

- No modificar la arquitectura sin justificación.
- No mover archivos arbitrariamente.
- No instalar dependencias sin necesidad.
- No duplicar componentes existentes.
- No introducir funcionalidades fuera de las historias de usuario.
- No modificar información comercial sin confirmación.
- No reemplazar decisiones visuales establecidas sin justificación.