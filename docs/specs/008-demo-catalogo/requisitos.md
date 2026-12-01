# Requisitos — 008 Demo: catálogo de comidas rápidas con pedido por WhatsApp

Carril: estándar · Aprobado por el Director: 2026-11-30 (pedido directo) · Código: `demos/catalogo-comida-rapida/`

## Criterios de aceptación

- **R1.1** Dado un celular de 360–430 px, cuando se abre la demo, entonces en 5 segundos se entiende qué vende ("Brasa Norte · Comidas rápidas") y cómo comprar (texto guía + barra "Ver pedido").
- **R1.2** Dado un producto, cuando se toca "Agregar", entonces aparece un control − 1 + de 44 px o más y la barra inferior muestra unidades y total.
- **R1.3** Dado el carrito, cuando se completa nombre, dirección y barrio y se toca "Pedir por WhatsApp", entonces se abre WhatsApp con el mensaje completo (productos, cantidades, subtotal, domicilio, total, pago y notas) al 573218050211.
- **R1.4** Dado datos faltantes o pedido bajo el mínimo de domicilio, entonces se explica qué falta junto al campo, sin enviar.
- **R1.5** Sin registro, sin lorem ipsum, sin botones muertos; imágenes .webp; peso total < 300 KB; carga < 2 s en 4G.
- **R1.6** Cabeceras de seguridad con CSP `script-src 'self'`.
