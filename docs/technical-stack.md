# Technical Stack

## 1. Arquitectura general

El proyecto utiliza una arquitectura frontend basada en React.

La aplicación será una landing page multipágina desarrollada dentro de un único proyecto. Las diferentes secciones compartirán componentes, estilos y elementos de navegación.

**Ubicación del frontend:**

`DulcesyDelicias/`

## 2. Stack tecnológico

| Tecnología | Responsabilidad |
|---|---|
| React | Construcción de interfaces mediante componentes. |
| TypeScript | Tipado estático y mantenimiento del código. |
| Vite | Entorno de desarrollo y construcción de la aplicación. |
| Tailwind CSS | Estilización de componentes e interfaces. |
| pnpm | Administración de dependencias y ejecución de scripts. |
| React Router | Navegación entre las diferentes páginas. |
| Git | Control de versiones. |
| GitHub | Almacenamiento y seguimiento del código fuente. |
| OpenCode | Asistente de desarrollo basado en agentes. |
| Impeccable | Herramienta especializada en diseño y calidad visual. |

Las dependencias deben verificarse antes de instalarse para evitar duplicaciones o incompatibilidades.

## 3. Herramientas de desarrollo

- Visual Studio Code: editor de código.
- Ubuntu: entorno de desarrollo.
- Terminal: ejecución de comandos y administración del proyecto.
- OpenCode: coordinación de agentes y ejecución de tareas.

## 4. Arquitectura de frontend

La aplicación debe organizarse mediante componentes reutilizables y separación de responsabilidades.

Estructura de referencia:

```text
DulcesyDelicias/
├── public/
├── src/
│   ├── app/
│   ├── assets/
│   ├── components/
│   ├── features/
│   ├── main.tsx
│   └── ...
├── index.html
├── package.json
├── pnpm-lock.yaml
└── vite.config.ts
```

### Responsabilidades

- `app/`: configuración principal de la aplicación, rutas y composición general.
- `assets/`: imágenes, iconos y recursos visuales.
- `components/`: componentes reutilizables.
- `features/`: funcionalidades y secciones organizadas por dominio.
- `main.tsx`: punto de entrada de React.

La estructura podrá evolucionar si el crecimiento del proyecto lo justifica.

## 5. Navegación

Se utilizará React Router para gestionar la navegación entre las secciones del sitio.

Rutas de referencia:

```text
/
├── /nosotros
├── /menu/dulce
├── /menu/salado
├── /menu/bebidas
├── /eventos
├── /galeria
└── /contacto
```

Las rutas adicionales podrán definirse cuando los requisitos lo justifiquen.

## 6. Convenciones de desarrollo

### TypeScript

- Utilizar TypeScript en los componentes y módulos.
- Definir interfaces o tipos para las propiedades de los componentes.
- Evitar el uso de `any`.
- Mantener tipado explícito cuando mejore la comprensión del código.

### React

- Utilizar componentes funcionales.
- Separar componentes reutilizables de componentes específicos de una sección.
- Evitar componentes excesivamente grandes.
- Mantener una separación clara de responsabilidades.

### Tailwind CSS

- Utilizar clases de utilidad para la estilización.
- Mantener consistencia en colores, tipografía, espaciados y tamaños.
- Evitar estilos duplicados.
- Extraer patrones visuales reutilizados cuando sea conveniente.

### Dependencias

- No instalar paquetes sin una justificación técnica.
- Revisar si React o las herramientas existentes ya ofrecen una solución adecuada.
- Evitar dependencias que aumenten innecesariamente el tamaño de la aplicación.

## 7. Diseño responsive

El desarrollo debe seguir un enfoque mobile-first.

La interfaz debe adaptarse correctamente a:

- Dispositivos móviles.
- Tablets.
- Computadoras de escritorio.

No deben existir desbordamientos horizontales ni elementos que pierdan funcionalidad en pantallas pequeñas.

## 8. Animaciones

Las animaciones deben complementar la experiencia visual.

Se podrán utilizar transiciones CSS, animaciones de Tailwind o bibliotecas especializadas cuando exista una justificación.

Priorizar:

- Transiciones suaves.
- Animaciones de entrada discretas.
- Microinteracciones.
- Efectos visuales al interactuar con elementos.

Evitar animaciones excesivas que afecten el rendimiento o dificulten la navegación.

## 9. Validación

Antes de finalizar una tarea, comprobar:

- Funcionamiento de la aplicación.
- Ausencia de errores de TypeScript.
- Compilación correcta.
- Navegación entre páginas.
- Comportamiento responsive.
- Consistencia visual.

Utilizar los scripts disponibles en `package.json` y no asumir nombres de comandos que no estén definidos.