// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://demo-gestion.alevitech.com",
  build: { inlineStylesheets: "always" },
  compressHTML: true,
});
