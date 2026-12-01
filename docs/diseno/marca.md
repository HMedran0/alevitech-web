# Marca ALEVITECH

## Logo (v2, 2026-11-30)

Isotipo v2, a partir de la referencia aprobada por el Director: una **A facetada** en dos tonos de
azul prisma, un **barrido cian** que cruza la A como travesaño y sale en punta hacia arriba a la
derecha (crecimiento, impulso) y la **pata derecha inferior en cobre** (la chispa naranja de la
marca). Los circuitos solo aparecen en tamaños grandes (vertical, hero, Open Graph); en cabecera,
favicon y loader el isotipo va limpio para que se lea a 16 px. Todo sale de `scripts/generar-marca.py`.

| Versión                  | Archivo publicado                                                 | Original HD                                                       |
| ------------------------ | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| Horizontal, fondo oscuro | `public/images/marca/alevitech-logo-horizontal-oscuro.svg`        | `assets/marca/png/alevitech-logo-horizontal-oscuro.png` (3200 px) |
| Horizontal, fondo claro  | `public/images/marca/alevitech-logo-horizontal-claro.svg`         | `assets/marca/png/alevitech-logo-horizontal-claro.png`            |
| Vertical                 | `public/images/marca/alevitech-logo-vertical.svg`                 | `assets/marca/png/alevitech-logo-vertical.png`                    |
| Isotipo                  | `public/images/marca/alevitech-isotipo.svg`                       | `assets/marca/png/alevitech-isotipo.png` (2048 px)                |
| Isotipo con circuitos    | —                                                                 | `assets/marca/png/alevitech-isotipo-circuitos.png` (2048 px)      |
| Hero 3D del inicio       | `public/images/hero/hero-a-3d.png`                                | `assets/marca/png/hero-a-3d.png` (3200 px)                        |
| Open Graph               | `src/app/opengraph-image.png`                                     | se genera con el hero                                             |
| Ícono de app / favicon   | `src/app/icon.svg`, `src/app/apple-icon.png`, `public/icon-*.png` | `assets/marca/svg/alevitech-app-icon.svg`                         |

Área de respeto: el grosor del barrido cian alrededor del logo. No deformar, no cambiar colores, no poner sobre fotos con poco contraste.

## Paleta

| Nombre      | Hex       | Uso                                      |
| ----------- | --------- | ---------------------------------------- |
| Noche       | `#060A13` | Fondo                                    |
| Superficie  | `#0B1220` | Tarjetas                                 |
| Línea       | `#1E2A44` | Bordes                                   |
| Cian ALEVI  | `#22D3EE` | Acción principal, enlaces, acentos       |
| Azul prisma | `#3B82F6` | Gradiente del isotipo, gráficos          |
| Chispa      | `#FB923C` | Acento secundario (motion 3D, etiquetas) |
| Texto       | `#E6EDF7` | Texto principal                          |

## Tipografía

- Títulos: **Space Grotesk** 600–700
- Texto: **Inter** 400–600

## Loader

`assets/marca/loader/`: `alevitech-loader.svg` (animado), `alevitech-loader.gif` (vista previa del isotipo v1, pendiente de regenerar) y `alevitech-preloader-snippet.html` (independiente, para cualquier sitio). En este proyecto: `src/components/marca/`.
