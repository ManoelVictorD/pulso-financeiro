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
    coverage: {
      provider: 'v8',
      reporter: ['text-summary'],
      // Elevação onda 2 (16/12/2026): medido 62,1/57,9/68,7/59,6 — threshold
      // bloqueante logo abaixo do medido (ratchet, régua só sobe).
      thresholds: { statements: 60, branches: 55, functions: 66, lines: 57 },
    },

  },
});
