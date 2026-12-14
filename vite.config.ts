import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import type { Plugin } from "vite";
import { paginasPerfume } from "./herramientas/paginas-perfume";

/** Precarga la letra Archivo (latín) para que los títulos aparezcan ya con su forma final */
function precargarLetra(): Plugin {
  return {
    name: "precargar-letra",
    apply: "build",
    transformIndexHtml(html, ctx) {
      const letra = Object.keys(ctx.bundle ?? {}).find((n) => /archivo-latin-wdth-normal.*\.woff2$/.test(n));
      if (!letra) return html;
      return [{ tag: "link", attrs: { rel: "preload", href: `./${letra}`, as: "font", type: "font/woff2", crossorigin: "" }, injectTo: "head-prepend" }];
    },
  };
}

// base "./": la página funciona igual en GitHub Pages (/catalogo-perfumes/) y en local
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), paginasPerfume(), precargarLetra()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
