# AGENTS.md

## 1. Información del proyecto

**Nombre:** Dulces y Delicias  
**Tipo:** Landing page comercial  
**Objetivo:** Desarrollar una página web moderna, atractiva y responsive para presentar los productos y servicios de un negocio gastronómico especializado en repostería, cafetería y atención de eventos.

El sitio debe funcionar como una vitrina digital que permita a los visitantes conocer el negocio, explorar su catálogo, visualizar sus productos y contactar con el establecimiento.

## 2. Contexto del negocio

Dulces y Delicias ofrece productos y servicios organizados en tres líneas principales:

### 2.1. Repostería y cafetería

Incluye:

- Tortas y pasteles.
- Postres.
- Masitas dulces.
- Galletas.
- Bocaditos dulces.
- Café y capuchinos.
- Bebidas naturales.

### 2.2. Gastronomía

Incluye:

- Masitas saladas.
- Empanadas.
- Bocaditos salados.
- Sándwiches.
- Otros productos gastronómicos.

### 2.3. Eventos y catering

Incluye servicios gastronómicos para ocasiones especiales:

- Platos gourmet.
- Chancho al horno.
- Buffets.
- Bocaditos.
- Mesas dulces.
- Servicios gastronómicos para eventos.

## 3. Objetivos del sitio web

- Presentar profesionalmente la identidad del negocio.
- Mostrar los productos mediante catálogos visuales.
- Facilitar la exploración de las diferentes categorías.
- Presentar los servicios gastronómicos para eventos.
- Transmitir confianza y calidad mediante fotografías y contenido visual.
- Facilitar el contacto entre los visitantes y el negocio.

## 4. Alcance funcional

El proyecto contempla las siguientes secciones:

| Sección | Descripción |
|---|---|
| Inicio | Presentación del negocio y acceso a sus principales secciones. |
| Nosotros | Información sobre el negocio y su propuesta. |
| Menú dulce | Catálogo de productos de repostería. |
| Menú salado | Catálogo de productos gastronómicos salados. |
| Bebidas | Catálogo de bebidas disponibles. |
| Eventos | Presentación de servicios gastronómicos para eventos. |
| Galería | Fotografías de productos y servicios. |
| Contacto | Información de contacto y acceso a WhatsApp. |

Las historias de usuario ubicadas en `docs/user-stories/` representan la referencia funcional del proyecto.

## 5. Reglas generales

1. Leer las historias de usuario relacionadas antes de implementar una funcionalidad.
2. Respetar el alcance definido para el proyecto.
3. No inventar productos, precios, promociones, horarios, direcciones ni información comercial.
4. No asumir que todos los productos tienen precios publicados.
5. No implementar funcionalidades que no estén contempladas en los requisitos.
6. Priorizar una experiencia de usuario sencilla, intuitiva y visualmente atractiva.
7. Mantener consistencia en los componentes, estilos y navegación.
8. Evitar duplicar código cuando sea posible crear componentes reutilizables.
9. Mantener el código organizado y tipado.
10. Validar los cambios antes de considerarlos terminados.

## 6. Restricciones del proyecto

El sitio es una landing page comercial, no una plataforma de comercio electrónico.

Por tanto, no se deben implementar sin una modificación explícita de los requisitos:

- Carrito de compras.
- Pasarela de pagos.
- Registro e inicio de sesión.
- Panel administrativo.
- Gestión de inventario.
- Sistema de pedidos.
- Base de datos para administrar productos.

El contacto mediante WhatsApp tiene como finalidad facilitar la comunicación con el negocio.

## 7. Documentación de referencia

Antes de realizar cambios, consultar los siguientes documentos cuando sean relevantes:

- `docs/technical-stack.md`: tecnologías y convenciones técnicas.
- `docs/design-guidelines.md`: identidad visual y criterios de diseño.
- `docs/user-stories/`: requisitos funcionales y criterios de aceptación.

## 8. Diseño y experiencia de usuario

- Utilizar Impeccable como herramienta de apoyo para el diseño y la evaluación de interfaces.
- Seguir los lineamientos establecidos en `docs/design-guidelines.md`.
- Evitar interfaces genéricas y patrones visuales sin justificación.
- Priorizar la presentación visual de los productos.
- Mantener una experiencia consistente en dispositivos móviles, tablets y escritorio.
- Utilizar animaciones cuando aporten valor a la experiencia.
- Respetar las preferencias de accesibilidad del usuario, incluyendo `prefers-reduced-motion`.

## 9. Arquitectura modular del frontend

El frontend debe seguir una arquitectura modular basada en la separación de responsabilidades.

La aplicación se encuentra dentro de `DulcesyDelicias/`.

La estructura principal de `src/` será:

```text
src/
├── app/
│   ├── layouts/
│   ├── routes/
│   └── styles/
├── components/
│   ├── ui/
│   ├── navigation/
│   └── sections/
├── features/
│   ├── home/
│   ├── about/
│   ├── menu/
│   ├── events/
│   ├── gallery/
│   └── contact/
├── assets/
└── main.tsx
```

### Responsabilidades

**app/**
- Configuración general de la aplicación.
- Definición y configuración de rutas.
- Layouts compartidos.
- Estilos globales y configuración visual global.

**components/**
- Componentes reutilizables en diferentes secciones.
- Elementos de interfaz como botones, tarjetas, badges y otros elementos visuales.
- Componentes de navegación compartidos.
- Secciones visuales que realmente sean reutilizables.

**features/**
- Páginas correspondientes a las funcionalidades del negocio.
- Componentes exclusivos de cada sección.
- Lógica y elementos específicos de cada funcionalidad.

Cada feature debe mantener sus responsabilidades dentro de su propio módulo.

**assets/**
- Imágenes.
- Iconos.
- Ilustraciones.
- Recursos estáticos.

**main.tsx**
- Punto de entrada de la aplicación React.

### Reglas de arquitectura

1. No colocar páginas completas dentro de `components/`.
2. No colocar componentes globales dentro de una feature.
3. No duplicar componentes reutilizables.
4. Evitar dependencias circulares entre módulos.
5. Mantener separada la configuración global de la lógica específica de cada feature.
6. No crear carpetas adicionales sin una justificación.
7. Respetar la estructura existente antes de proponer reorganizaciones.

## 10. Diseño y experiencia de usuario

- Utilizar Impeccable como herramienta de apoyo para el diseño y la evaluación visual.
- Seguir obligatoriamente `docs/design-guidelines.md`.
- Utilizar exclusivamente la paleta cromática oficial definida en dicho documento, salvo que exista una modificación explícita.
- Centralizar los colores y estilos globales en `app/styles/`.
- Evitar interfaces genéricas y patrones visuales sin justificación.
- Priorizar la presentación visual de los productos.
- Mantener consistencia entre todas las páginas.
- Diseñar con enfoque mobile-first.
- Utilizar animaciones cuando aporten valor a la experiencia.
- Respetar las preferencias de accesibilidad del usuario, incluyendo `prefers-reduced-motion`.