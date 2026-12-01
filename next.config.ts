import type { NextConfig } from "next";

/**
 * Export estático para Cloudflare (ADR-008). Las cabeceras de seguridad no van aquí (el export no
 * las aplica): salen de src/config/seguridad.ts a out/_headers. Las imágenes usan un loader propio
 * con variantes .webp generadas antes del build.
 */
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [256, 384],
  },
};

export default nextConfig;
