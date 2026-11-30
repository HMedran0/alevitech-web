# LCD en este repositorio

- Versión de LCD: 1.1.0
- Adoptado: 2026-11-30
- Director: Héctor Luis Medrano Sánchez

## Ajustes locales

- **Diseño visual primero.** Las pantallas se diseñan y aprueban en el canvas de Claude (Design) antes de la spec; el enlace y las capturas viven en `docs/diseno/`. Razón: el sitio es sobre todo presentación y el Director decide mirando.
- **Pruebas de UI.** La lógica (validaciones, filtros, utilidades) va con prueba primero. La UI se verifica con capturas en 390 px y 1440 px adjuntas al handoff; las pruebas de extremo a extremo llegan con H-016.
- **Datos pendientes.** Ningún dato de la empresa o de clientes se inventa: se deja `[entre corchetes]` y se registra en el BACKLOG.
