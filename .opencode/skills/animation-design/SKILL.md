---
name: animation-design
description: Define y aplica criterios de animación e interacciones visuales para la landing Dulces y Delicias. Usar cuando se diseñen transiciones, animaciones, efectos al desplazarse, interacciones de botones, tarjetas o elementos visuales.
---

# Animation Design

## Objetivo

Utilizar animaciones para mejorar la experiencia de navegación, comunicar estados y aportar dinamismo a la landing de Dulces y Delicias.

Las animaciones deben complementar el diseño, no convertirse en el centro de atención.

## Principios

### 1. Propósito

Toda animación debe tener una función:

- Guiar la atención.
- Comunicar una interacción.
- Mostrar una transición entre estados.
- Mejorar la percepción de continuidad.
- Dar retroalimentación al usuario.

No agregar animaciones únicamente por decoración.

### 2. Sutileza

Priorizar movimientos discretos y naturales.

Evitar:

- Rebotes exagerados.
- Movimientos constantes sin interacción.
- Elementos que giran o parpadean innecesariamente.
- Animaciones que dificulten la lectura.
- Efectos que distraigan del contenido principal.

### 3. Consistencia

Mantener criterios similares en toda la landing:

- Duraciones coherentes.
- Transiciones naturales.
- Desplazamientos moderados.
- Comportamientos similares para elementos del mismo tipo.

## Tipos de animaciones

### Entrada de elementos

Se pueden utilizar para presentar contenido:

- Aparición gradual mediante opacidad.
- Desplazamiento vertical corto.
- Aparición progresiva de elementos relacionados.

No retrasar demasiado la visualización del contenido principal.

### Interacciones

Los elementos interactivos pueden responder mediante:

- Cambios sutiles de escala.
- Transiciones de color.
- Elevación ligera de tarjetas.
- Cambios de opacidad.
- Indicadores visuales de estado.

Los botones deben proporcionar retroalimentación clara al pasar el cursor, recibir foco y ser presionados.

### Navegación y desplazamiento

Se pueden utilizar:

- Desplazamiento suave hacia secciones.
- Transiciones entre estados de navegación.
- Aparición progresiva de contenido al entrar en pantalla.

Evitar efectos que interfieran con el desplazamiento natural.

## Rendimiento

- Priorizar `transform` y `opacity`.
- Evitar animar propiedades que provoquen recálculos o repintados costosos.
- No utilizar animaciones pesadas en múltiples elementos simultáneamente.
- Evitar bibliotecas adicionales si CSS o las herramientas existentes son suficientes.
- Comprobar el rendimiento en dispositivos móviles.

## Accesibilidad

Respetar la preferencia del sistema:

`prefers-reduced-motion`

Cuando el usuario solicite reducir movimiento:

- Desactivar animaciones decorativas.
- Evitar desplazamientos innecesarios.
- Mantener las transiciones funcionales comprensibles.
- No ocultar información detrás de una animación.

## Responsive

Las animaciones deben funcionar correctamente en:

- Escritorio.
- Tablet.
- Dispositivos móviles.

No depender exclusivamente de `hover`, porque los dispositivos táctiles no utilizan ese comportamiento de la misma manera.

## Uso de Motion

Si Motion está instalado y definido en el stack:

- Utilizarlo cuando aporte ventajas claras.
- Mantener las animaciones declarativas y fáciles de mantener.
- Evitar duplicar con Motion animaciones que ya están resueltas con CSS.
- Reutilizar variantes cuando existan patrones repetidos.

Si no está instalado, comprobar primero las alternativas disponibles antes de proponer una nueva dependencia.

## Proceso de trabajo

Antes de implementar una animación:

1. Identificar el elemento que se animará.
2. Definir el propósito de la animación.
3. Determinar el evento que la activa.
4. Establecer el comportamiento inicial y final.
5. Definir duración y transición.
6. Comprobar accesibilidad y responsive.
7. Verificar que no perjudique el rendimiento.

## Restricciones

- No animar todos los elementos de una sección por defecto.
- No utilizar movimiento excesivo.
- No introducir dependencias sin justificación.
- No modificar la identidad visual del proyecto.
- No sacrificar legibilidad o accesibilidad por efectos visuales.
- No implementar animaciones que el usuario no haya aprobado cuando formen parte de una propuesta de diseño.