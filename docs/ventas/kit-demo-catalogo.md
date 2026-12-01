# Kit de ventas — Demo de catálogo con pedido por WhatsApp

Demo: **Brasa Norte** (negocio ficticio de comidas rápidas) · Código: `demos/catalogo-comida-rapida/`
Los pedidos de la demo llegan al WhatsApp de ALEVITECH (+57 321 805 0211), así el prospecto ve el
mensaje real en tu teléfono.

## 1. Stack gratuito ideal

| Capa      | Para la demo                                                                          | Para un cliente real (escalar)                                                                                                                 |
| --------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Sitio     | Astro estático + TypeScript sin framework                                             | Igual: un catálogo de 20–200 productos no necesita servidor                                                                                    |
| Datos     | `src/data/negocio.ts` y `catalogo.ts`                                                 | Hoja de Google publicada como CSV o un CMS sin costo (Decap/Keystatic) para que el cliente edite precios; reconstrucción automática al guardar |
| Imágenes  | `.webp` generadas en el build (`astro:assets`)                                        | Fotos del cliente → `.webp` 480 px en el build                                                                                                 |
| Pedido    | Enlace `wa.me` con el mensaje armado                                                  | Igual; si crece: WhatsApp Business API o un panel de pedidos (Supabase gratis + Cloudflare Workers)                                            |
| Hosting   | **Cloudflare Pages / Workers estático** (gratis, uso comercial permitido, CDN global) | Igual, en la cuenta del cliente o en la de ALEVITECH con su subdominio o dominio                                                               |
| Dominio   | `demo-catalogo.alevitech.com`                                                         | Dominio del cliente (.com ~US$10/año, .com.co ~US$20/año)                                                                                      |
| Calidad   | Vitest (8 pruebas de la lógica), CI en GitHub                                         | Igual + Lighthouse en CI                                                                                                                       |
| Analítica | —                                                                                     | Cloudflare Web Analytics (gratis, sin cookies)                                                                                                 |

> Importante: el plan gratuito **Hobby de Vercel es solo para uso personal y no comercial**. Un sitio
> que promociona un negocio cuenta como comercial. Para clientes usa Cloudflare (gratis y comercial) o
> Vercel Pro.

**Costo para el cliente en el arranque:** solo el dominio. Lo que cobras es el diseño, la carga del
catálogo y el mantenimiento mensual (cambios de precios, fotos, promociones).

## 2. Guion de 2 minutos (presencial)

**0:00–0:15 · Gancho (sin mostrar nada todavía)**
"¿Cuántos pedidos le llegan por WhatsApp en un día bueno? … ¿Y cuánto tiempo se le va mandando la carta
en fotos, respondiendo precios y anotando direcciones?"

**0:15–0:30 · El problema en sus palabras**
"Eso es tiempo que no está cocinando, y cada mensaje mal anotado es un pedido equivocado o un cliente que
se va donde la competencia."

**0:30–1:20 · La demo (le pasas tu celular o escanea el QR)**

1. "Esto es lo que vería su cliente. En cinco segundos sabe qué vende y cómo pedir." (Muestra el
   encabezado y las categorías.)
2. "Toca Agregar… sube la cantidad… mire, el total se calcula solo." (Que lo haga él.)
3. "Ver pedido: nombre, dirección, barrio, cómo paga y si necesita cambio."
4. "Pedir por WhatsApp…" — tu teléfono suena — "Así le llega a usted: ordenado, con total, domicilio y
   con cuánto paga. Sin registro, sin app, sin comisiones por pedido."

**1:20–1:45 · Lo que gana**
"Su carta siempre actualizada en un enlace que pone en su Instagram, sus estados y un QR en la mesa o en
la bolsa del domicilio. Menos errores, respuestas más rápidas, y el cliente vuelve porque pedir es fácil."

**1:45–2:00 · Cierre**
"Lo dejamos con su nombre, sus productos y sus fotos en [días de entrega]. ¿Empezamos con su carta
actual? Si me la manda hoy por WhatsApp, el [día] le muestro la suya funcionando."

Objeciones rápidas:

- _"Ya tengo Rappi."_ → "Perfecto, esto es para los pedidos directos, sin comisión: los que ya le llegan
  por WhatsApp."
- _"No sé de tecnología."_ → "No tiene que tocar nada: usted me dice qué cambiar y lo cambiamos."
- _"¿Cuánto cuesta?"_ → precio de implementación + mensualidad [definir por el Director].

## 3. Lista de chequeo antes de mostrarla

- [ ] Abre en tu celular con datos móviles (no Wi-Fi) en menos de 2 s.
- [ ] Funciona sin registro: agregar, cambiar cantidades, abrir el pedido, enviar.
- [ ] Haz un pedido de prueba completo y confirma que llega a tu WhatsApp con el total correcto.
- [ ] QR guardado en la galería y como fondo de pantalla de bloqueo (o impreso en una tarjeta).
- [ ] La prueba de los 5 segundos: muéstrasela a alguien y pregúntale "¿qué vende y cómo pido?".
- [ ] Batería > 50 % y modo No molestar desactivado para que suene el pedido.
- [ ] Borra el carrito antes de entregar el celular (botón "Vaciar" o pedido ya enviado).
- [ ] Ten a mano 2–3 fotos de la carta real del prospecto para decir "así se vería la suya".

## 4. Estructura y datos de la primera demo, paso a paso

1. **Negocio** (`src/data/negocio.ts`): nombre, tipo, lema, WhatsApp (solo dígitos con 57), valor del
   domicilio, pedido mínimo, tiempo de entrega, horario (`abre`/`cierra` en hora de Bogotá, para el aviso
   "Abierto/Cerrado"), zona, medios de pago y colores de marca.
2. **Categorías** (`src/data/catalogo.ts → CATEGORIAS`): `{ id, nombre }`, en el orden en que se
   muestran como botones fijos arriba.
3. **Productos** (`PRODUCTOS`): `{ id, categoria, nombre, descripcion, precio (COP, entero), imagen,
etiqueta? }`. La etiqueta opcional ("Más pedido", "Nuevo", "Para compartir") destaca 2–3 productos.
4. **Imágenes** (`src/assets/productos/<imagen>.webp`): una por producto, 4:3; Astro genera 240 y 480 px.
5. **Carrito** (en el navegador, `localStorage`): `{ [idProducto]: cantidad }`, de 0 a 20 por producto.
6. **Pedido** (`src/lib/pedido.ts`, lógica pura con pruebas):
   `totales()` → unidades, subtotal, domicilio, total y cuánto falta para el mínimo;
   `validarPedido()` → errores por campo (líneas, nombre, dirección, barrio, mínimo, con cuánto paga);
   `mensajeWhatsApp()` → texto final; `urlWhatsApp()` → enlace `wa.me`.
7. **Mensaje que llega** (ejemplo real de la prueba):

   ```
   *Nuevo pedido — Brasa Norte* (demo)

   👤 *Nombre:* Ana Pérez
   🛵 *Domicilio:* Calle 10 # 5-20, barrio Centro

   2 × Hamburguesa clásica — $ 32.000
   1 × Gaseosa 400 ml — $ 4.000
   ...
   *Total: $ 41.000*
   💵 *Pago:* Efectivo · paga con $ 50.000 (cambio $ 9.000)
   📝 *Notas:* Sin cebolla
   ```

8. **Para un cliente nuevo:** copia la carpeta, cambia los dos archivos de `src/data/`, pon sus fotos,
   ajusta colores, `npm test && npm run build`, publica y genera su QR.
