# ALEVITECH — sitio web

Sitio corporativo de ALEVITECH: software a la medida, automatización con IA y motion graphics 3D.

- **Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Vitest
- **Pantallas:** Inicio, Servicios, Portafolio, Innovación y Contáctanos (responsive, con loader de marca para conexiones lentas)
- **Método de trabajo:** [Living Context Development](docs/LCD.md) con Claude (Arquitecto) y Claude Code (Implementador)

## Empezar

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # lint + tipos + pruebas + build
```

Copia `.env.example` a `.env.local` si necesitas cambiar la URL del sitio.

## Dónde está cada cosa

| Necesito…                                          | Archivo                              |
| -------------------------------------------------- | ------------------------------------ |
| Cambiar datos de contacto                          | `src/config/business.ts`             |
| Cambiar textos de servicios, proyectos o artículos | `src/content/`                       |
| Cambiar colores o tipografía                       | `src/app/globals.css` (`@theme`)     |
| Ver el estado del proyecto                         | `docs/STATUS.md` y `docs/ROADMAP.md` |
| Ver qué falta                                      | `docs/BACKLOG.md`                    |
| Logo y assets en alta definición                   | `assets/marca/`                      |

## Trabajar con Claude Code

Abre la carpeta en Claude Code y empieza con:

> Lee CLAUDE.md, docs/STATUS.md y el último handoff de docs/handoff/ y dime cuál es el siguiente paso.
