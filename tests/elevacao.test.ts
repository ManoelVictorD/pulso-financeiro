// elevacao.test.ts — onda 2 (16/12/2026): frescor do exemplo,
// snapshot financeiro, performance das séries.
import { describe, expect, it } from "vitest";
import { ASSETS, EXAMPLE_DATA_REVIEWED_AT } from "../src/lib/data";
import { dailyReturns, maxDrawdown, totalReturn } from "../src/lib/finance";

describe("elevação onda 2", () => {
  it("frescor: exemplo fictício revisado há no máximo 180 dias; pesos somam 100", () => {
    const idade = (Date.now() - Date.parse(EXAMPLE_DATA_REVIEWED_AT)) / 86400000;
    expect(idade).toBeGreaterThanOrEqual(0);
    expect(idade).toBeLessThanOrEqual(180);
    expect(ASSETS.reduce((s, a) => s + a.weight, 0)).toBe(100);
  });
  it("snapshot determinístico financeiro", () => {
    const precos = [100, 110, 99, 121];
    expect({ total: totalReturn(precos), dd: maxDrawdown(precos),
      diarios: dailyReturns(precos).map((v) => Number(v.toFixed(6))) }).toMatchSnapshot();
  });
  it("performance: retornos de 252 pregões x1000 bem abaixo de 2s", () => {
    const precos = Array.from({ length: 252 }, (_, i) => 100 + Math.sin(i) * 5);
    const t0 = performance.now();
    for (let i = 0; i < 1000; i++) dailyReturns(precos);
    expect(performance.now() - t0).toBeLessThan(2000);
  });
});
