import { defineConfig } from "astro/config";

export default defineConfig({
  outDir: "./docs",
  site: "https://ahemery.dev",
  trailingSlash: "always",
  markdown: { shikiConfig: { theme: "github-dark" } },
});
