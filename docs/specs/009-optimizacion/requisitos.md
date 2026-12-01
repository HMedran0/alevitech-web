# Requisitos — 009 Optimización, conversión y demos

Carril: completo · Origen: plan del Director (2026-12-01) · Decisiones del Director (2026-12-01):
caso real = "Empresa de manufactura (Colombia)"; las demás tarjetas sin cliente se presentan como
"Proyecto conceptual"; construir `demo-gestion` y entregar las propuestas 3.1 y 3.2.

## Criterios de aceptación

- **R1.1** Con una conexión normal no aparece la pantalla de carga: solo si el DOM no está listo a los 2,5 s; nunca espera a las imágenes.
- **R1.2** El H1 y los botones del hero vienen en el HTML; la imagen del hero se carga con prioridad y las demás de forma diferida.
- **R2.1** En producción no hay marcadores entre corchetes ni lorem ipsum; cada proyecto declara su tipo (caso real, demo o conceptual) y lo muestra.
- **R2.2** Las demos abren en una pestaña nueva, en `*.alevitech.com` y con UTM.
- **R3.1** `demo-gestion.alevitech.com`: cotizaciones con IVA, aprobación que descuenta inventario, alertas de stock, indicadores y asistente de consulta, con datos de ejemplo y sin registro.
- **R3.2** Todas las demos muestran el banner "Estás viendo una demo interactiva de ALEVITECH." con "Cotizar una solución similar" (WhatsApp con la demo en el mensaje).
- **R4.1** Los botones "Empieza ahora", "Cotiza tu proyecto", "Escríbenos por WhatsApp", los de cada servicio y los del portafolio llevan contexto al mensaje: "Hola ALEVITECH, me interesa cotizar un proyecto de <tema>. (ref. ORIGEN)".
- **R4.2** La versión en inglés está completa (prueba de paridad y revisión de textos en /en).
- **R5.1** Propuestas 3.1 y 3.2 entregadas (3 de cada una) en `docs/propuestas/`.
