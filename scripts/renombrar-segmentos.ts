/** Renombra en out/ los archivos con `$` (segmentos dinámicos de Next) a `_S_`. Ver worker/ruta.ts. */
import { readdirSync, renameSync, statSync } from "node:fs";
import { join } from "node:path";
import { MARCA_DOLAR } from "../worker/ruta.ts";

let n = 0;
function recorrer(dir: string) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    if (nombre.includes("$")) {
      renameSync(ruta, join(dir, nombre.replaceAll("$", MARCA_DOLAR)));
      n++;
    }
  }
}
recorrer(join(import.meta.dirname, "..", "out"));
console.log(`Segmentos renombrados: ${n}`);
