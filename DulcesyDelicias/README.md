# Dulces y Delicias (aplicación web)

Aplicación web del proyecto **Dulces y Delicias**, construida con **Astro** como framework principal. Esta base contiene la estructura modular inicial y las rutas principales para continuar la implementación de las historias de usuario.

## Stack

- **Astro** (framework principal)
- **TypeScript**
- **Tailwind CSS 4** (integrado mediante plugin de Vite en `astro.config.mjs`)
- **React** (integración opcional para componentes interactivos futuros)
- **pnpm** (gestión de dependencias y scripts)

## Estructura de carpetas

```text
src/
├── app/
│   ├── layouts/        # Layout principal (estructura HTML base)
│   ├── components/     # Componentes globales de la app (Navbar, Footer)
│   └── config/         # Configuración del sitio (nombre, descripción, navegación)
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── components/
│   ├── ui/             # Componentes UI reutilizables
│   └── shared/         # Componentes compartidos
├── features/
│   ├── home/           # Página/feature de inicio
│   ├── catalog/        # Página/feature de catálogo
│   └── events/         # Página/feature de eventos
├── pages/              # Rutas de Astro (enrutamiento)
│   ├── index.astro
│   ├── catalogo.astro
│   └── eventos.astro
└── styles/
    └── global.css      # Estilos globales e importación de Tailwind
```

### Convención de rutas
- `src/pages/` contiene únicamente el enrutamiento.
- Cada ruta importa su página desde `src/features/` y la renderiza dentro del layout principal.

## Comandos disponibles

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

- `pnpm install`: instala las dependencias.
- `pnpm dev`: inicia el servidor de desarrollo.
- `pnpm build`: genera el build de producción.
- `pnpm preview`: sirve localmente el build generado.

## Notas

- El idioma base del sitio está configurado en español (`es`) desde la configuración del layout/sitio.
- La integración de React está disponible para futuros componentes interactivos; las páginas actuales están implementadas con componentes Astro.
