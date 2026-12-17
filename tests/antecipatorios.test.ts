// Testes antecipatórios (A109): metamórfico + golden + combinatorial.
import { describe, expect, it } from "vitest";
import { maxDrawdown, totalReturn } from "../src/lib/finance";

describe("antecipatórios pulso", () => {
  it("metamórfico: escalar a série não muda o retorno total", () => {
    const serie = [100, 110, 99, 121];
    expect(totalReturn(serie.map((v) => v * 3))).toBeCloseTo(totalReturn(serie) ?? 0, 10);
  });
  it("golden: retorno e drawdown de série conhecida", () => {
    expect(totalReturn([100, 125])).toBeCloseTo(0.25, 10);
    expect(maxDrawdown([100, 120, 60, 90])).toBeCloseTo(0.5, 10);
  });
  it("combinatorial: séries geradas nunca geram drawdown negativo", () => {
    for (const passo of [0.9, 1, 1.1]) {
      const serie = Array.from({ length: 24 }, (_, i) => 100 * passo ** i);
      expect(maxDrawdown(serie) ?? 0).toBeGreaterThanOrEqual(0);
    }
  });
});
