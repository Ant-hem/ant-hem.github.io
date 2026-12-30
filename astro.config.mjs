import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ahemery.dev",
  trailingSlash: "always",
  markdown: { shikiConfig: { theme: "github-dark" } },
});
