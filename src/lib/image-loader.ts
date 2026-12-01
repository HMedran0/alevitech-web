/**
 * Loader de next/image para el export estático: las variantes .webp se generan antes del build
 * (scripts/optimizar-imagenes.ts) en /_img/<ruta>-<ancho>.webp. SVG y rutas externas pasan igual.
 */
export const ANCHOS_IMAGEN = [256, 384, 640, 828, 1200, 1920] as const;

export default function cargarImagen({ src, width }: { src: string; width: number }): string {
  if (!src.startsWith("/images/") || !/\.(png|jpe?g)$/i.test(src)) return src;
  const ancho = ANCHOS_IMAGEN.find((a) => a >= width) ?? ANCHOS_IMAGEN[ANCHOS_IMAGEN.length - 1];
  return `/_img${src.replace(/\.(png|jpe?g)$/i, "")}-${ancho}.webp`;
}
