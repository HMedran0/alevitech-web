# Guía de indexación — alevitech.com

Lo técnico ya está en el código (spec 006): títulos y descripciones por página, canonical, `hreflang`
es/en, Open Graph, JSON-LD (Organization, WebSite, BlogPosting), sitemap bilingüe y `robots.txt`.
Esta guía cubre los pasos que hace el Director una sola vez.

## 1. Activar la indexación en producción

En Cloudflare (Workers → alevitech-web → Settings → Build → Variables), `NEXT_PUBLIC_INDEXABLE=true` para la rama `main`. Las vistas previas quedan
con `noindex`. Comprobar: `https://alevitech.com/robots.txt` debe permitir el rastreo y enlazar el sitemap.

## 2. Google Search Console

1. Entra a search.google.com/search-console → **Agregar propiedad** → tipo **Dominio** → `alevitech.com`.
2. Google da un registro TXT. En Cloudflare → DNS → Agregar registro → TXT, nombre `@`, valor el que dio
   Google. Volver y **Verificar** (puede tardar unos minutos).
3. **Sitemaps** → enviar `https://alevitech.com/sitemap.xml`.
4. **Inspección de URL** → pedir indexación de `/`, `/servicios`, `/portafolio`, `/en`.
5. Revisar en 1–2 semanas: Páginas indexadas, Core Web Vitals y Experiencia en la página.

(Alternativa sin DNS: copia el código de la etiqueta HTML en `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.)

## 3. Bing Webmaster Tools

bing.com/webmasters → **Importar desde Google Search Console**. Bing alimenta también a otros buscadores
y asistentes de IA.

## 4. Perfil de Empresa en Google (SEO local)

Sin oficina física: crea el perfil como **empresa de servicios con zona de servicio** (Colombia o las
ciudades que atiendes) y **oculta la dirección**. Categoría principal: "Desarrollador de software";
secundarias: "Diseñador de sitios web", "Consultor de informática". Mismo nombre, teléfono y web que el
sitio (coherencia NAP). Pide reseñas a los primeros clientes.

## 5. Rutina mensual

- Publicar al menos un artículo en Innovación (es y en).
- Revisar consultas en Search Console y ajustar títulos de páginas con muchas impresiones y pocos clics.
- Agregar cada proyecto real al portafolio con su resultado medible.
