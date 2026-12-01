# Propuestas — Demos por industria (3.1) y micro-interacciones de IA (3.2)

Fecha: 2026-12-01 · Spec 009 · Decide: Director

Ya en línea: **Catálogo con pedidos por WhatsApp** (`demo-catalogo`) y **Panel de gestión para
pymes** (`demo-gestion`: cotizaciones, inventario, indicadores y asistente de consulta). Las
propuestas siguen el mismo esquema: Astro estático en Cloudflare, datos de ejemplo, sin registro,
banner de conversión y un subdominio `demo-<nombre>.alevitech.com` (cada uno es un Worker gratuito).

Las estimaciones son de trabajo con Claude Code, con datos simulados y sin integraciones reales.

## 3.1 Demos interactivas por industria

### A. Servicios y salud — Agenda de citas con recordatorios (`demo-agenda`)

- **Para quién:** consultorios, odontología, estética, fisioterapia, peluquerías, talleres con cita.
- **Qué prueba el visitante:** elige servicio → profesional → día y hora libres (franjas reales del
  día, sin choques) → deja nombre y teléfono → recibe la confirmación por WhatsApp. Una vista "del
  negocio" muestra la agenda del día y los recordatorios que saldrían 24 h y 2 h antes, con el texto
  exacto, más el botón de reagendar o cancelar.
- **Qué es simulado:** los recordatorios no se envían; se muestran tal como saldrían. En un proyecto
  real se envían con WhatsApp Business API o correo desde un Worker programado.
- **Por qué:** es el dolor más común de los negocios de servicios (inasistencias y agenda en papel o
  en WhatsApp).
- **Esfuerzo:** ~1 jornada.

### B. Construcción y manufactura — Cotizador por medidas (`demo-cotizador`)

- **Para quién:** vidrierías, carpintería de aluminio, metalmecánica, cortinas, pisos, techos.
- **Qué prueba el visitante:** elige el producto (ventana corrediza, puerta, división de baño),
  escribe ancho × alto, material y color; ve un dibujo a escala y el precio calculado por m² con
  accesorios e IVA; envía la cotización por WhatsApp o la descarga en PDF.
- **Qué es simulado:** la tabla de precios es de ejemplo. En un proyecto real se alimenta del
  inventario y los costos del cliente, y se conecta con el panel de gestión.
- **Por qué:** muestra el valor de "cotizar en minutos y sin errores" y encaja con el caso real de
  manufactura del portafolio.
- **Esfuerzo:** ~1,5 jornadas (por el dibujo a escala y el PDF).

### C. Servicio técnico — Rastreo de órdenes (`demo-rastreo`)

- **Para quién:** talleres de celulares y computadores, electrodomésticos, motos y servicio
  automotriz.
- **Qué prueba el visitante:** escribe un código de orden de ejemplo (sugerido en pantalla) y ve la
  línea de tiempo: recibido → diagnóstico → aprobación del presupuesto → reparación → listo para
  entregar, con fotos y notas. En la vista del taller cambia el estado y ve el mensaje de WhatsApp que
  le llegaría al cliente.
- **Qué es simulado:** las órdenes viven en el navegador. En un proyecto real van a una base de datos
  (D1 de Cloudflare, gratis para este volumen).
- **Por qué:** baja las llamadas de "¿ya está mi equipo?" y da una imagen profesional.
- **Esfuerzo:** ~1 jornada.

**Recomendación:** A, luego B. A abre un mercado nuevo (salud y servicios); B refuerza el caso real
de manufactura y sirve de puente para vender el panel de gestión.

## 3.2 Micro-interacciones de IA en alevitech.com

### 1. Diagnóstico en 30 segundos (sin backend)

Tres preguntas tocables en el inicio: sector, qué te quita más tiempo, qué tienes hoy (nada, Excel,
un sistema). Responde con la línea de servicio recomendada, una demo para probar y el botón de
WhatsApp con el diagnóstico ya escrito en el mensaje. Son reglas transparentes, no un modelo, y se
presentan como "recomendador". Es rápido y gratis, convierte bien y no expone datos.
**Esfuerzo:** ~0,5 jornada.

### 2. Pregúntale a ALEVITECH (asistente con IA real)

Un chat flotante que responde sobre servicios, proceso, tiempos y tecnologías usando **solo** el
contenido del sitio, y si no sabe, pasa a WhatsApp. Funciona con Cloudflare Workers AI (cuota diaria
gratuita), un Worker con límite de peticiones y Turnstile contra bots. No guarda conversaciones.
**Requiere:** ADR (primer backend), aviso de tratamiento de datos (H-019) y ajustar la CSP
(`connect-src` al propio dominio). **Esfuerzo:** ~1,5 jornadas.

### 3. "Convierte un mensaje de WhatsApp en pedido" (demo de IA en vivo)

El visitante pega o elige un mensaje desordenado de un cliente ("mándame 2 hamburguesas sin cebolla
y una coca a la calle 10, pago en efectivo") y la IA lo convierte en un pedido estructurado: productos,
cantidades, notas, dirección y forma de pago, sobre el catálogo de la demo. Muestra en 5 segundos el
valor de la IA aplicada a una pyme. Usa la misma infraestructura que la opción 2 (Workers AI + Worker

- Turnstile), con un límite de longitud y un aviso de que no se envíen datos personales.
  **Esfuerzo:** ~1 jornada (o 0,5 si se hace después de la 2).

**Recomendación:** 1 ya, porque no tiene costo ni riesgo. Después la 3 como "efecto wow" en
Innovación, y la 2 cuando esté el aviso de tratamiento de datos.

## Qué necesito del Director

1. Qué demos de 3.1 construir y en qué orden.
2. Qué micro-interacciones de 3.2 construir. Para la 2 y la 3: aprobar el primer backend (ADR) y
   definir el aviso de tratamiento de datos.
