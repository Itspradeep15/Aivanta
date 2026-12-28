import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://aivanta.itspradeep1506.workers.dev",
  output: "static",
  integrations: [sitemap({ filter: (page) => !page.includes("/saved-tools") })]
});
