---
name: animation-design
description: Criterios de animación e interacción para Dulces y Delicias. Usar al crear o revisar transiciones, efectos de scroll o hover, cintas en movimiento, carruseles, galerías, filtros o pestañas.
---

# Animation Design

Cada animación guía la atención, responde a una acción o muestra un cambio. Si no hace nada de eso, no se agrega.

## Qué usar
- CSS y Tailwind primero: hover, foco, entrada del hero, cinta de beneficios.
- Motion solo para lo que CSS resuelve mal: reacomodo de filtros, cambio de pestañas, apertura de galería. Requiere una isla React con `client:*`. Comprobar si está instalado y justificarlo antes de agregarlo.

## Criterios
- Interacciones de 150 a 300 ms; entradas de hasta 600 ms.
- Animar `transform` y `opacity`.
- Sin rebotes exagerados ni parpadeos.
- No animar cada sección al hacer scroll.
- El contenido principal debe verse aunque no cargue JavaScript.
- No depender de `hover`: en táctil debe funcionar igual.

## Movimiento continuo
Solo en la cinta de beneficios o un carrusel aprobado. Lento, y si dura más de 5 segundos debe poder pausarse (botón accesible; la pausa al pasar el cursor no basta).

## Accesibilidad
Con `prefers-reduced-motion`, quitar el movimiento decorativo y continuo, y mantener los cambios de estado comprensibles.
