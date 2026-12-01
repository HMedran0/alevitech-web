/**
 * Lógica pura del Worker mínimo delante de los activos estáticos (ADR-008). Solo atiende los archivos de prefetch
 * de los artículos: Next exporta el segmento dinámico como `$d$slug` y el servidor de activos de
 * Cloudflare entra en un bucle de redirecciones con `$` en la ruta. En el build esos archivos se
 * renombran (`$` → `_S_`, scripts/renombrar-segmentos.ts) y aquí se reescribe la petición.
 */
export const MARCA_DOLAR = "_S_";

/** Devuelve la ruta del archivo renombrado, o null si la ruta no lleva `$`. */
export function reescribirRuta(pathname: string): string | null {
  let ruta: string;
  try {
    ruta = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  return ruta.includes("$") ? ruta.replaceAll("$", MARCA_DOLAR) : null;
}
