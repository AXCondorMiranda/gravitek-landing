// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.gravitek-rentals.com",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
  integrations: [sitemap()],
  image: { responsiveStyles: true },
  // El visor 3D (Three.js) es un bloque grande pero se carga solo bajo demanda
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
