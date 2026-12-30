# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Personas locales (clientes de vitrina/cafetería):** buscan conocer la oferta de repostería, café/bebidas y productos salados, ver cómo se ven los productos y contactar al negocio (principalmente por WhatsApp) para consultar o encargar.
- **Personas que planean un evento (clientes de catering/eventos):** buscan entender las opciones gastronómicas para ocasiones especiales (platos gourmet, bocaditos, buffets, mesas dulces y servicios especiales) y obtener la información necesaria para solicitar una cotización por los canales de contacto.
- Ambos públicos tienen el mismo peso en el sitio.

## Product Purpose

Dulces y Delicias es una landing page comercial que funciona como vitrina digital de un negocio gastronómico especializado en repostería, cafetería y atención de eventos. Su propósito es presentar profesionalmente el negocio, mostrar productos y servicios de forma visual y facilitar el contacto con el establecimiento. El éxito se refleja en que un visitante comprenda rápido la oferta, encuentre la categoría que le interesa y pueda iniciar contacto (por ejemplo, por WhatsApp).

## Positioning

Propuesta integral "todo en un lugar": reúne repostería y cafetería, gastronomía salada y servicios para eventos/catering bajo una misma marca y un mismo punto de contacto. (Diferencial confirmado por el dueño; no ampliar con claims no verificados.)

## Operating Context

- Sitio público, mobile-first, consultado desde móvil y escritorio.
- El visitante explora categorías (dulce, salado, bebidas, eventos), revisa fotografías/descripciones y decide contactar.
- El contacto/cotización se realiza por canales externos (WhatsApp u otros medios publicados en el sitio); no hay flujo transaccional en la web.
- Contenido e idioma en español.

## Capabilities and Constraints

- Secciones contempladas: Inicio, Nosotros, Menú dulce/Pastelería, Menú salado, Bebidas, Eventos (con subsecciones como Platos gourmet, Bocaditos, Servicios especiales), Galería y Contacto.
- La navegación principal usa anclas en la landing (`/#...`); existen páginas independientes `/bebidas`, `/pasteleria` y `/eventos` para accesos "Ver más".
- No es comercio electrónico: sin carrito, pagos, registro/inicio de sesión, panel administrativo, inventario, pedidos ni base de datos de productos.
- No inventar productos, precios, promociones, horarios, direcciones ni información comercial. No asumir que todos los productos tienen precio publicado.
- La solicitud de cotización de eventos no es automática; se dirige a los medios de contacto disponibles.
- Decisión abierta: catálogo/ítems y precios publicados (solo mostrar lo confirmado).
- Decisión abierta: canales y datos de contacto definitivos a publicar.

## Brand Commitments

- Nombre confirmado: **Dulces y Delicias**.
- Tono/identidad deseada (según lineamientos del proyecto): calidez, calidad, elegancia, creatividad, confianza y cercanía; estética artesanal contemporánea, no infantil ni corporativa.
- Paleta oficial definida en `docs/design-guidelines.md` (vino `#7E0D1C`, frambuesa `#DD2D4A`, rosa `#F26A8D`, rosa suave `#F49CBB`, celeste `#CBEEF3`); no introducir colores de marca nuevos sin autorización.
- Activos de marca (logo, tipografías de marca, material gráfico) no confirmados como definitivos.

## Evidence on Hand

- Nombre del negocio: confirmado ("Dulces y Delicias").
- Contenido de la maqueta/código actual: textos, productos e imágenes marcados como **de prueba/placeholder** (ver `src/app/config/site.ts` y `src/features/home/homeContent.ts`); no representan oferta confirmada.
- Datos de contacto en `site.ts` (WhatsApp, horario, dirección): explícitamente de prueba; sustituir antes de publicar. No hay contacto/ubicación real confirmada.
- Fotografías reales de productos/local/eventos: no confirmadas como disponibles.
- Logo/identidad visual real: no confirmado.
- Precios, carta definitiva y testimonios: no proporcionados (no fabricar).

## Product Principles

1. **Claridad ante todo:** el visitante debe entender en segundos qué ofrece el negocio y hacia dónde ir.
2. **Confianza por lo real:** mostrar solo información y visuales confirmados; los placeholders deben ser obviamente provisionales y nunca presentarse como reales.
3. **Apetito visual con sobriedad:** la comida y el oficio son protagonistas; la presentación se siente artesanal y cuidada, no recargada.
4. **Un solo negocio, tres líneas:** dulce, salado/bebidas y eventos se perciben como parte de la misma marca.
5. **Contacto sin fricción:** el paso para consultar o cotizar es visible y directo, sin exigir registro ni flujos complejos.

## Accessibility & Inclusion

- Interfaz legible y utilizable en móvil y escritorio (mobile-first).
- Contraste suficiente entre texto y fondo.
- Respetar `prefers-reduced-motion`.
- No hay requisitos de accesibilidad formales (p. ej. WCAG nivel) confirmados; tratar como decisión abierta si se requiere un estándar.
