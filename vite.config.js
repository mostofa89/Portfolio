import { readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Pages can serve either the uploaded docs artifact or the repository root.
// Keep one HTML source and point both entry pages at the same compiled files.
const pagesEntry = {
  name: "pages-entry",
  transformIndexHtml: {
    order: "pre",
    handler(_, ctx) {
      if (ctx.path === "/index.html") {
        return readFileSync("src/index.html", "utf8");
      }
    },
  },
  writeBundle() {
    const html = readFileSync("docs/index.html", "utf8");
    writeFileSync("index.html", html.replaceAll('"./assets/', '"./docs/assets/'));
  },
};

export default defineConfig(({ command }) => ({
  base: command === "build" ? "./" : "/Portfolio/",
  plugins: [react(), pagesEntry],
  server: { port: 3000 },
  build: { outDir: "docs" },
}));
