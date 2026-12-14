import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { paginasPerfume } from "./herramientas/paginas-perfume";

// base "./": la página funciona igual en GitHub Pages (/catalogo-perfumes/) y en local
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), paginasPerfume()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
