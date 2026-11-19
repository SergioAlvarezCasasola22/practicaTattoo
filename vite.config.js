import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  root: "./src", // La raíz del proyecto es la carpeta src
  base: "./", // Rutas relativas para que funcione en GitHub Pages
  build: {
    outDir: "../docs", // Salida en docs para GitHub Pages
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "./src/index.html"), // Landing
        formulario: resolve(__dirname, "./src/formulario.html"), // Formulario
      },
    },
  },
});
