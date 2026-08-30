import { defineConfig } from "vite";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 8080,
    open: true,
  },
  resolve: {
    alias: {
      // '@controller': path.resolve(__dirname, './src/controller'),
      "@controller": resolve(__dirname, "src/controller"),
      "@model": resolve(__dirname, "src/model"),
      "@view": resolve(__dirname, "src/view"),
      "@event": resolve(__dirname, "src/event"),
      "@utils": resolve(__dirname, "src/utils"),
      "@enum": resolve(__dirname, "src/enum"),
      "@dto": resolve(__dirname, "src/dto"),
      "@": resolve(__dirname, "src"),
    }
  }
});
