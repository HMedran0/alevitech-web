/**
 * Genera /public/_img/<ruta>-<ancho>.webp para cada PNG/JPG de /public/images (export estático).
 * Uso: node scripts/optimizar-imagenes.ts  (se ejecuta solo en predev y prebuild).
 */
import { mkdirSync, readdirSync, statSync, existsSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import sharp from "sharp";
import { ANCHOS_IMAGEN } from "../src/lib/image-loader.ts";

const RAIZ = join(import.meta.dirname, "..");
const ORIGEN = join(RAIZ, "public", "images");
const DESTINO = join(RAIZ, "public", "_img", "images");

function* archivos(dir: string): Generator<string> {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* archivos(p);
    else if (/\.(png|jpe?g)$/i.test(n)) yield p;
  }
}

let creadas = 0;
for (const archivo of archivos(ORIGEN)) {
  const base = join(DESTINO, relative(ORIGEN, archivo)).replace(/\.(png|jpe?g)$/i, "");
  mkdirSync(dirname(base), { recursive: true });
  const meta = await sharp(archivo).metadata();
  for (const ancho of ANCHOS_IMAGEN) {
    const salida = `${base}-${ancho}.webp`;
    if (existsSync(salida) && statSync(salida).mtimeMs > statSync(archivo).mtimeMs) continue;
    await sharp(archivo)
      .resize({ width: Math.min(ancho, meta.width ?? ancho), withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(salida);
    creadas++;
  }
}
console.log(`Imágenes .webp: ${creadas} nuevas en public/_img/`);
