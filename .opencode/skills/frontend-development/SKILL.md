---
name: frontend-development
description: Reglas técnicas del frontend de Dulces y Delicias con Astro, React, TypeScript y Tailwind CSS. Usar siempre que se creen, modifiquen o refactoricen páginas, componentes, layouts, estilos, imágenes o dependencias.
---

# Frontend Development

El proyecto está en `DulcesyDelicias/`. Antes de cambiar algo, revisa `AGENTS.md`, `docs/technical-stack.md` y `package.json` (versiones reales y dependencias instaladas).

## Stack
Astro (base y rutas), React solo para interactividad, TypeScript, Tailwind CSS y pnpm.
No usar React Router ni `main.tsx`: las rutas son los archivos de `src/pages/`.

## Estructura
```text
src/
├── pages/        index, bebidas, pasteleria, eventos (.astro)
├── features/
│   ├── home/     HomePage.astro + components/
│   ├── drinks/   DrinksPage.astro
│   ├── bakery/   BakeryPage.astro
│   └── events/   EventsPage.astro
├── app/
│   ├── components/  Navbar, Footer
│   ├── config/      site.ts
│   └── layouts/     MainLayout.astro
├── components/
│   ├── ui/       Icon, Badge, Button
│   └── shared/   WhatsAppLink, ProductCard, SectionHeader
├── assets/       fonts, icons, images
└── styles/       global.css
```

## Dependencias entre carpetas
- `pages` solo une layout y feature.
- Una feature puede importar de `components` y `app/config`, nunca de otra feature.
- `components` no importa de `features`.
- Algo usado por una sola feature vive en `features/<nombre>/components/`.
- Crea carpetas y componentes cuando se necesiten, no vacíos.

## Astro y React
- Usar `.astro` por defecto y `.tsx` solo si hay estado o eventos en el navegador.
- Toda isla React interactiva lleva directiva `client:*`. Preferir `client:visible` o `client:idle`; `client:load` solo si debe responder de inmediato.
- Props tipadas, sin `any`.

## Estilos y contenido
- Colores y fuentes en `@theme` dentro de `src/styles/global.css`, según `docs/design-guidelines.md`. No escribir HEX en componentes.
- `global.css` se importa una vez, en `MainLayout.astro`.
- Mobile-first, sin desbordamiento horizontal.
- Imágenes en `src/assets/`, mostradas con `astro:assets`, con `alt` descriptivo.
- Número de WhatsApp y datos del negocio en `app/config/site.ts`.
- `WhatsAppLink` flotante se coloca una sola vez, en `MainLayout`.
- `MainLayout` recibe `title` y `description`.

## Accesibilidad
HTML semántico, uso con teclado, foco visible y contraste suficiente.

## Antes de terminar
Ejecutar las comprobaciones de `package.json` (como mínimo el build) y revisar móvil y escritorio. Informar lo que no se pudo verificar.
