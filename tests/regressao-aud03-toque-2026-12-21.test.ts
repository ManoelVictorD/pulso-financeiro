/**
 * Regressão 2026-12-21 (AUD-03, varredura semanal): botões do
 * segmented control com 37px, select com 37px e sliders com 16px de
 * altura de toque nos 3 viewports. Alvo mínimo de 44px.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/index.css", "utf8");

describe("alvos de toque (AUD-03 21/12/2026)", () => {
  it("segmented control com min-height 44px", () => {
    expect(css).toMatch(/\.seg button \{[^}]*min-height: 44px/);
  });
  it("select e arquivo com min-height 44px", () => {
    expect(css).toMatch(/select, input\[type="file"\] \{[^}]*min-height: 44px/);
  });
  it("slider com min-height 44px", () => {
    expect(css).toMatch(/input\[type="range"\] \{[^}]*min-height: 44px/);
  });
});
