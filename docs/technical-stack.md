# Stack técnico

## 1. Arquitectura general

El proyecto utiliza **Astro** como framework principal para construir una landing page multipágina.

La aplicación se organiza en un único proyecto que comparte layouts, componentes, estilos y configuración. **React** queda disponible como integración para componentes interactivos puntuales cuando sean necesarios; las páginas y secciones estáticas se resuelven con componentes Astro.

**Ubicación de la aplicación:** `DulcesyDelicias/`

## 2. Tecnologías

| Tecnología | Responsabilidad |
|---|---|
| Astro | Framework principal. Genera el sitio, gestiona rutas por archivos (`src/pages/`) y compone la estructura de páginas con componentes `.astro`. |
| TypeScript | Tipado estático en configuración, componentes y módulos para mejorar mantenimiento y detección de errores. |
| Tailwind CSS 4 | Estilización mediante utilidades CSS. Se integra a través del plugin de Tailwind para Vite en la configuración de Astro. |
| React (integración) | Integración opcional (`@astrojs/react`) para futuros componentes interactivos que requieran estado o comportamiento en cliente. |
| pnpm | Gestión de dependencias y ejecución de scripts del proyecto. |
| Git | Control de versiones. |
| GitHub | Almacenamiento y seguimiento del código fuente. |
| OpenCode | Asistente de desarrollo basado en agentes para apoyar el flujo de trabajo. |
| Impeccable | Herramienta de apoyo para diseño y calidad visual de interfaces. |

Las dependencias deben verificarse antes de instalarse para evitar duplicaciones o incompatibilidades.

## 3. Herramientas de desarrollo

- Visual Studio Code: editor de código.
- Ubuntu: entorno de desarrollo.
- Terminal: ejecución de comandos y administración del proyecto.
- OpenCode: coordinación de agentes y ejecución de tareas.

## 4. Arquitectura modular

La aplicación se encuentra en `DulcesyDelicias/` y organiza su código fuente en `src/` con separación de responsabilidades:

```text
DulcesyDelicias/
├── public/
├── src/
│   ├── app/
│   │   ├── layouts/      # Layouts base de la aplicación (estructura HTML general)
│   │   ├── components/   # Componentes globales de la app (navegación, footer)
│   │   └── config/       # Configuración general del sitio (metadatos, navegación)
│   ├── assets/           # Recursos estáticos
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   ├── components/       # Componentes reutilizables de interfaz
│   │   ├── ui/           # Icon, Badge, Button
│   │   └── shared/       # WhatsAppLink, ProductCard, SectionHeader
│   ├── features/         # Páginas/funcionalidades por dominio
│   │   ├── home/         # HomePage.astro, homeContent.ts, components/
│   │   ├── drinks/       # DrinksPage.astro
│   │   ├── bakery/       # BakeryPage.astro
│   │   └── events/       # EventsPage.astro
│   ├── pages/            # Enrutamiento de Astro (archivos de ruta)
│   └── styles/           # global.css: tokens y Tailwind CSS 4
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

### Responsabilidades

- `app/`: composición global de la aplicación (layouts, navegación, footer y configuración).
- `assets/`: imágenes, iconos y tipografías.
- `components/`: componentes reutilizables de interfaz, independientes de una funcionalidad concreta (`ui/` y `shared/`).
- `features/`: implementación de páginas y funcionalidad específica por sección; los componentes exclusivos de una feature viven en `features/<nombre>/components/`.
- `pages/`: definición de rutas de Astro; cada archivo debe delegar en la página/feature correspondiente.
- `styles/`: `global.css` con los tokens de diseño (`@theme`) y Tailwind CSS 4.

### Reglas de arquitectura

1. Mantener `pages/` enfocado solo en enrutamiento.
2. No colocar páginas completas dentro de `components/`.
3. No colocar componentes globales dentro de una feature.
4. Reutilizar componentes cuando se repitan en distintas secciones.
5. Evitar dependencias circulares entre módulos.
6. No crear carpetas adicionales sin una justificación.

## 5. Enrutamiento

Astro gestiona el enrutamiento mediante archivos en `src/pages/`.

Rutas actuales:

```text
/
├── /bebidas
├── /pasteleria
└── /eventos
```

Las rutas adicionales se definirán cuando los requisitos o historias de usuario lo justifiquen.

## 6. Convenciones de desarrollo

### TypeScript

- Utilizar TypeScript en configuración y módulos del proyecto.
- Definir tipos o interfaces cuando mejoren la claridad del código.
- Evitar el uso de `any`.
- Mantener tipado explícito cuando aporte comprensión.

### Astro y componentes

- Priorizar componentes `.astro` para contenido estático y estructura de páginas.
- Usar React solo para componentes que requieran interactividad en cliente.
- Separar componentes reutilizables de componentes específicos de una feature.
- Mantener una separación clara de responsabilidades.

### Tailwind CSS

- Utilizar clases de utilidad para la estilización.
- Centralizar estilos globales y tokens en `src/styles/global.css`.
- Evitar estilos duplicados.
- Extraer patrones reutilizados cuando sea conveniente.

### Dependencias

- No instalar paquetes sin justificación técnica.
- Revisar si Astro o las herramientas existentes ya cubren la necesidad.
- Evitar dependencias que aumenten innecesariamente el tamaño del proyecto.

## 7. Diseño responsive

El desarrollo debe seguir un enfoque mobile-first.

La interfaz debe adaptarse correctamente a:

- Dispositivos móviles.
- Tablets.
- Computadoras de escritorio.

No deben existir desbordamientos horizontales ni elementos que pierdan funcionalidad en pantallas pequeñas.

## 8. Animaciones

Las animaciones deben complementar la experiencia visual.

Priorizar:

- Transiciones suaves.
- Animaciones de entrada discretas.
- Microinteracciones.
- Efectos visuales al interactuar con elementos.

Evitar animaciones excesivas que afecten el rendimiento o dificulten la navegación. Respetar `prefers-reduced-motion`.

## 9. Validación

Antes de finalizar una tarea, comprobar:

- Ejecución correcta en desarrollo.
- Compilación correcta (`pnpm build`).
- Ausencia de errores de tipos/comprobación de Astro.
- Navegación entre páginas.
- Comportamiento responsive.
- Consistencia visual.

Utilizar los scripts disponibles en `package.json` y no asumir nombres de comandos que no estén definidos.
