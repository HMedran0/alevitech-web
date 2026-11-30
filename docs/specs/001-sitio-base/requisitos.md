# Requisitos — 001 Sitio base

Carril: completo · Historias: H-001, H-002, H-003 · Aprobado por el Director: diseño aprobado en el canvas (2026-11-30); cierre pendiente

## Historias

- **R1.** Como visitante quiero entender en la página de inicio qué hace ALEVITECH y llegar a cada sección.
- **R2.** Como visitante quiero conocer cada uno de los 5 servicios con sus entregables.
- **R3.** Como visitante quiero ver el portafolio y filtrarlo por servicio.
- **R4.** Como visitante quiero conocer las áreas de innovación de ALEVITECH.
- **R5.** Como visitante quiero pedir una propuesta y ver los datos de contacto.
- **R6.** Como visitante quiero usar el sitio cómodamente en cualquier pantalla.
- **R7.** Como visitante con conexión lenta quiero ver un indicador de carga de la marca.

## Criterios de aceptación

- **R1.1** Dado que entro a `/`, entonces veo hero, 5 servicios, 3 proyectos destacados, proceso de 4 pasos, banda de innovación y llamada a la acción.
- **R1.2** Dado cualquier página, cuando uso el menú, entonces puedo ir a las 5 pantallas y la actual aparece marcada (`aria-current`).
- **R2.1** Dado que entro a `/servicios`, entonces veo los 5 servicios con número, título, descripción, entregables y tecnologías, y cada uno tiene un ancla (`#backend`, `#frontend`, `#ia`, `#medida`, `#motion`).
- **R3.1** Dado que entro a `/portafolio`, entonces veo 6 proyectos con imagen, categoría, descripción y tecnologías.
- **R3.2** Cuando elijo un filtro, entonces solo veo proyectos de esa categoría; "Todos" los muestra todos; el botón activo tiene `aria-pressed="true"`.
- **R4.1** Dado que entro a `/innovacion`, entonces veo 4 áreas de investigación, 3 artículos y la suscripción al boletín.
- **R5.1** Dado que entro a `/contacto`, entonces veo el formulario y los datos de contacto (correo, teléfono, ubicación, horario), el mapa y el botón de WhatsApp.
- **R5.2** Cuando envío el formulario incompleto, entonces veo un mensaje por cada campo con error (nombre, correo, servicios, mensaje, autorización) y el foco va al primero.
- **R5.3** Cuando envío el formulario válido, entonces puedo mandar el mensaje armado por WhatsApp o correo (hasta H-012).
- **R6.1** Dado un ancho de 360 a 1920 px, entonces no hay desplazamiento horizontal.
- **R6.2** Dado un ancho menor a 1024 px, entonces el menú es un botón hamburguesa accesible que se cierra con Escape y al navegar.
- **R6.3** Dado un celular en horizontal, entonces la cabecera no es fija y el hero cabe en pantalla.
- **R6.4** Dado que el sistema pide reducir movimiento, entonces las animaciones se desactivan.
- **R7.1** Dado que la primera carga tarda más de 350 ms (o la conexión es 2G / ahorro de datos), entonces aparece el loader animado con "CARGANDO…" y desaparece al terminar la carga.
- **R7.2** Dado que la carga es rápida, entonces el loader no aparece.

## Fuera de alcance

Envío real del formulario (H-012), datos reales (H-010, H-011), blog (H-014), boletín (H-015), modo claro (H-017), despliegue (H-013).

## Preguntas abiertas

- ¿Correo, teléfono, WhatsApp, dirección y redes definitivos? (H-010)
- ¿Qué proyectos reales se pueden mostrar y con qué nombre de cliente? (H-011)
- ¿Rangos de presupuesto del formulario?
