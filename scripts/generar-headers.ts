/** Escribe out/_headers (Cloudflare) desde src/config/seguridad.ts. Se ejecuta en postbuild. */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { archivoHeaders } from "../src/config/seguridad.ts";

writeFileSync(join(import.meta.dirname, "..", "out", "_headers"), archivoHeaders());
console.log("out/_headers generado.");
