import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  base: "./",
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    // A39: nenhum asset vira data: URI — fonte embutida como data: seria
    // bloqueada pelo CSP (font-src 'self') e geraria erro no console.
    // Com limite 0, toda fonte sai como arquivo em dist/assets/.
    assetsInlineLimit: 0,
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
