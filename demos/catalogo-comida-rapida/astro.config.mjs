// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://demo-catalogo.alevitech.com",
  build: { inlineStylesheets: "always" },
  compressHTML: true,
});
