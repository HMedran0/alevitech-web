import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked, type Tokens } from "marked";

/** Carpeta de los artículos: un archivo Markdown por artículo (spec 002 · R3.1). */
export const BLOG_DIR = join(process.cwd(), "content", "blog");
export const PALABRAS_POR_MINUTO = 200;

export type Articulo = {
  slug: string;
  titulo: string;
  resumen: string;
  categoria: string;
  /** AAAA-MM-DD */
  fecha: string;
  autor: string;
  portada: string;
  portadaAlt: string;
  acento: "cian" | "chispa";
  estado: "publicado" | "borrador";
  cuerpo: string;
  minutos: number;
};

const OBLIGATORIOS = [
  "titulo",
  "resumen",
  "categoria",
  "fecha",
  "autor",
  "portada",
  "portadaAlt",
  "acento",
  "estado",
] as const;

/** Encabezado simple `clave: valor` entre líneas `---`. Sin YAML anidado a propósito: lo edita el Director. */
function separarEncabezado(
  slug: string,
  raw: string,
): { datos: Record<string, string>; cuerpo: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`content/blog/${slug}.md: falta el encabezado entre líneas "---"`);
  const datos: Record<string, string> = {};
  for (const linea of m[1].split(/\r?\n/)) {
    if (!linea.trim() || linea.trim().startsWith("#")) continue;
    const i = linea.indexOf(":");
    if (i === -1)
      throw new Error(`content/blog/${slug}.md: línea de encabezado sin ":" → "${linea}"`);
    datos[linea.slice(0, i).trim()] = linea
      .slice(i + 1)
      .trim()
      .replace(/^["'](.*)["']$/, "$1");
  }
  return { datos, cuerpo: m[2] };
}

function fechaValida(f: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f)) return false;
  const d = new Date(`${f}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === f;
}

export function tiempoLectura(texto: string): number {
  const palabras = texto.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(palabras / PALABRAS_POR_MINUTO));
}

/** Valida y convierte un archivo de artículo. Los errores nombran el archivo y el campo (R3.2). */
export function parseArticulo(slug: string, raw: string): Articulo {
  const { datos, cuerpo } = separarEncabezado(slug, raw);
  const err = (campo: string, detalle: string) =>
    new Error(`content/blog/${slug}.md: campo "${campo}" ${detalle}`);
  for (const k of OBLIGATORIOS) if (!datos[k]) throw err(k, "es obligatorio");
  if (!fechaValida(datos.fecha))
    throw err("fecha", `debe ser una fecha real AAAA-MM-DD (llegó "${datos.fecha}")`);
  if (datos.acento !== "cian" && datos.acento !== "chispa")
    throw err("acento", 'debe ser "cian" o "chispa"');
  if (datos.estado !== "publicado" && datos.estado !== "borrador")
    throw err("estado", 'debe ser "publicado" o "borrador"');
  if (!datos.portada.startsWith("/"))
    throw err("portada", 'debe empezar por "/" (ruta dentro de /public)');
  return {
    slug,
    titulo: datos.titulo,
    resumen: datos.resumen,
    categoria: datos.categoria,
    fecha: datos.fecha,
    autor: datos.autor,
    portada: datos.portada,
    portadaAlt: datos.portadaAlt,
    acento: datos.acento,
    estado: datos.estado,
    cuerpo,
    minutos: tiempoLectura(cuerpo),
  };
}

/** Artículos ordenados del más reciente al más antiguo. Por defecto solo los publicados. */
export function cargarArticulos({ incluirBorradores = false } = {}): Articulo[] {
  return readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => parseArticulo(f.replace(/\.md$/, ""), readFileSync(join(BLOG_DIR, f), "utf8")))
    .filter((a) => incluirBorradores || a.estado === "publicado")
    .sort((a, b) =>
      a.fecha === b.fecha ? a.titulo.localeCompare(b.titulo) : b.fecha.localeCompare(a.fecha),
    );
}

/** Artículo publicado por slug; undefined si no existe o es borrador (→ 404, R2.3). */
export function obtenerArticulo(slug: string): Articulo | undefined {
  return cargarArticulos().find((a) => a.slug === slug);
}

/** Hasta n artículos relacionados: primero la misma categoría, luego los más recientes (R2.2). */
export function relacionados(actual: Articulo, todos: readonly Articulo[], n = 2): Articulo[] {
  const otros = todos.filter((a) => a.slug !== actual.slug);
  const misma = otros.filter((a) => a.categoria === actual.categoria);
  const resto = otros
    .filter((a) => a.categoria !== actual.categoria)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
  return [...misma, ...resto].slice(0, n);
}

function slugTitulo(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const marked = new Marked({
  gfm: true,
  renderer: {
    heading({ tokens, depth }: Tokens.Heading) {
      const html = this.parser.parseInline(tokens);
      return `<h${depth} id="${slugTitulo(html)}">${html}</h${depth}>\n`;
    },
    link({ href, title, tokens }: Tokens.Link) {
      const html = this.parser.parseInline(tokens);
      const externo = /^https?:\/\//.test(href);
      const t = title ? ` title="${title}"` : "";
      const ext = externo ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${href}"${t}${ext}>${html}</a>`;
    },
  },
});

/** Markdown → HTML. El contenido es del repositorio (confiable), no de usuarios. */
export function markdownAHtml(md: string): string {
  return marked.parse(md, { async: false });
}

/** Fecha legible en español de Colombia, sin depender de la zona horaria del servidor. */
export function fechaLegible(fecha: string): string {
  return new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${fecha}T00:00:00Z`));
}
