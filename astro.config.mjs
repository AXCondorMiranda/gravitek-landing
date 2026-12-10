// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.gravitek-rentals.com",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  image: { responsiveStyles: true },
});
