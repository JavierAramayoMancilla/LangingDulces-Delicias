# Dulces y Delicias

Landing page comercial para **Dulces y Delicias**, un negocio gastronómico dedicado a la repostería, la cafetería y la atención de eventos. Este repositorio contiene la documentación y la base del frontend del proyecto, cuyo objetivo es presentar la oferta del negocio de forma clara, visual y accesible.

## Propósito del proyecto

El sitio funciona como una vitrina digital para:

- Presentar la identidad y propuesta del negocio.
- Mostrar productos de repostería, opciones saladas y bebidas.
- Difundir los servicios gastronómicos para eventos.
- Exhibir fotografías de productos y preparaciones en una galería.
- Facilitar el contacto con el negocio para consultas y cotizaciones.

El proyecto está planteado como una **landing page informativa** (no como plataforma de comercio electrónico).

## Alcance

### Incluye
- Página de inicio con presentación del negocio y accesos a secciones principales.
- Sección **Nosotros**.
- Sección **Menú** con categorías: Dulce, Salado y Bebidas.
- Sección **Eventos** con: Platos gourmet, Bocaditos y Servicios especiales.
- Sección **Galería**.
- Sección **Contacto** (incluye contacto mediante WhatsApp).

### Fuera de alcance
- Carrito de compras.
- Pagos en línea.
- Registro o inicio de sesión.
- Panel administrativo.
- Gestión de inventario o pedidos.
- Base de datos para administrar productos.

## Estructura de navegación prevista

- Inicio
- Nosotros
- Menú
  - Dulce
  - Salado
  - Bebidas
- Eventos
  - Platos gourmet
  - Bocaditos
  - Servicios especiales
- Galería
- Contacto

## Stack tecnológico

El frontend se desarrolla en `DulcesyDelicias/` con:

- **React** + **TypeScript** (interfaz y tipado)
- **Vite** (entorno de desarrollo y build)
- **Tailwind CSS** (estilos)
- **pnpm** (gestión de dependencias y scripts)
- **Git / GitHub** (control de versiones)

> Nota: la navegación multipágina está contemplada en la documentación técnica del proyecto (React Router). Antes de implementar rutas, se debe verificar las dependencias instaladas en `DulcesyDelicias/package.json`.

## Estructura del repositorio

```text
.
├── AGENTS.md                 # Reglas generales y contexto operativo del proyecto
├── README.md                 # Presentación del proyecto
├── docs/
│   ├── design-guidelines.md  # Identidad visual, paleta, UX y lineamientos de diseño
│   ├── technical-stack.md    # Stack, arquitectura y convenciones técnicas
│   └── user-stories/         # Historias de usuario (referencia funcional)
├── .opencode/
│   ├── agents/               # Agentes de trabajo (UI, frontend, revisión)
│   ├── commands/             # Comandos de apoyo
│   └── skills/               # Skills de flujo de trabajo y diseño/desarrollo
└── DulcesyDelicias/          # Aplicación frontend (React + Vite)
    ├── src/
    │   ├── app/              # Configuración global, rutas/layouts/estilos
    │   ├── components/       # Componentes reutilizables
    │   ├── features/         # Módulos por sección (home, about, menu, etc.)
    │   ├── assets/           # Recursos estáticos
    │   └── main.tsx          # Punto de entrada
    ├── package.json
    └── vite.config.ts
```

## Documentación de referencia

Antes de realizar cambios, revisar:

- `AGENTS.md`: reglas generales, alcance y arquitectura esperada.
- `docs/technical-stack.md`: tecnologías, convenciones y estructura técnica.
- `docs/design-guidelines.md`: identidad visual, paleta oficial y criterios de UX/UI.
- `docs/user-stories/`: requisitos funcionales y criterios de aceptación.

### Historias de usuario disponibles

- `HU-01` — Exploración de la página principal
- `HU-02` — Exploración del catálogo dulce
- `HU-03` — Exploración del catálogo salado y bebidas
- `HU-04` — Exploración de servicios para eventos
- `HU-05` — Exploración de la galería
- `HU-06` — Contacto con el negocio

## Flujo de trabajo (OpenCode)

El repositorio incluye configuración en `.opencode/` para apoyar el desarrollo por historias de usuario:

- **Agentes**: `ui-designer`, `frontend-developer`, `code-reviewer`.
- **Skills**: flujo de landing page, diseño UI (Impeccable), desarrollo frontend y animación.

El flujo esperado es: analizar la historia de usuario → diseñar/proponer interfaz → implementar lo aprobado → revisar calidad y cumplimiento.

## Desarrollo local

Desde la carpeta del frontend:

```bash
cd DulcesyDelicias
pnpm install
pnpm dev
```

### Scripts disponibles (`DulcesyDelicias/package.json`)

- `pnpm dev`: inicia el servidor de desarrollo.
- `pnpm build`: compila TypeScript y genera el build de producción.
- `pnpm lint`: ejecuta el linting con Oxlint.
- `pnpm preview`: previsualiza el build de producción.

## Criterios de diseño y calidad

- Diseño mobile-first y responsive.
- Identidad visual coherente con la marca (paleta definida en `docs/design-guidelines.md`).
- Componentes reutilizables y arquitectura modular por responsabilidades.
- Accesibilidad y respeto por `prefers-reduced-motion`.
- Sin invención de información comercial (productos, precios, promociones, horarios o datos de contacto no confirmados).
