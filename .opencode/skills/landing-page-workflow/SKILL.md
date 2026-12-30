---
name: landing-page-workflow
description: Coordina el desarrollo de Dulces y Delicias desde una historia de usuario hasta su revisión. Usar cuando se pida desarrollar, continuar o revisar una historia, página o sección, aunque no se mencione el número de historia.
---

# Landing Page Workflow

Sitio comercial de repostería, cafetería, productos salados y catering. Páginas y rutas: Inicio (`/`), Bebidas (`/bebidas`), Pastelería y masas (`/pasteleria`), Eventos (`/eventos`). Referencias visuales en `docs/design/`. No es tienda en línea; el contacto es por WhatsApp.

## Pasos
1. **Analizar.** Leer `AGENTS.md`, la historia en `docs/user-stories/` y el código existente. Resumir requisitos y criterios de aceptación. Si la historia contradice las páginas actuales, avisar y preguntar.
2. **Diseñar.** Seguir la skill `ui-design-workflow` y esperar aprobación.
3. **Implementar.** Seguir `frontend-development` (y `animation-design` si hay movimiento). Solo lo aprobado.
4. **Revisar.** Criterios de aceptación, móvil y escritorio, accesibilidad y build.
5. **Informar.** Qué se hizo y qué queda pendiente.

Si el proyecto tiene los agentes `ui-designer`, `frontend-developer` y `code-reviewer`, usarlos en los pasos 2, 3 y 4. El revisor informa y no modifica sin autorización.

Para una corrección pequeña (un texto, un espaciado, un error) basta con hacer el cambio y verificarlo.

## Control
- Una historia a la vez.
- No inventar precios, productos, testimonios ni datos de contacto. Si hacen falta, pedirlos o marcarlos como ejemplo.
- Sin carrito, pagos, login, administración, inventario ni pedidos, salvo autorización explícita.
