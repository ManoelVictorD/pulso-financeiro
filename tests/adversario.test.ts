// adversario.test.ts — teste adversário (baseline A21): tenta QUEBRAR o
// sistema com entrada hostil. Nenhum vetor aqui pode vazar dado, executar
// código, quebrar o cálculo ou poluir o estado. Os valores hostis são
// gerados em tempo de execução — nenhum segredo é commitado.
import { describe, expect, it } from "vitest";
import { parsePortfolioCsv } from "../src/lib/csv";
import {
  annualizedVolatility,
  beta,
  growthSeries,
  maxDrawdown,
  sma,
  totalReturn,
} from "../src/lib/finance";

const HOSTILE_CSV = [
  "ticker;quantidade;preco_medio",
  "<script>alert(1)</script>;100;38,40",
  "PETR4;100;38,40\"; DROP TABLE x; --",
  "VALE3;0;62,10",
  "ITUB4;-5;33,80",
  "BBAS3;100;Infinity",
  "WEGE3;100;NaN",
  "MGLU3;99999999999999999999;1,00",
  "PETR4;1;1",
].join("\n");

describe("CSV hostil", () => {
  it("nenhuma linha hostil entra; o ticker válido sobrevive", () => {
    const r = parsePortfolioCsv(HOSTILE_CSV);
    // Só PETR4 (linha 2) é válido; a repetida no fim é ignorada.
    expect(r.rows).toHaveLength(1);
    expect(r.rows[0].ticker).toBe("PETR4");
    expect(r.errors.length).toBeGreaterThanOrEqual(6);
    // Nenhum valor hostil aparece no resultado.
    for (const row of r.rows) {
      expect(row.ticker).toMatch(/^[A-Z0-9]{1,12}$/);
      expect(Number.isFinite(row.quantity)).toBe(true);
      expect(Number.isFinite(row.avgPrice)).toBe(true);
    }
  });
  it("arquivo gigante é recusado sem processar", () => {
    const big = `ticker;quantidade;preco_medio\n${"PETR4;1;1\n".repeat(5000)}`;
    const r = parsePortfolioCsv(big);
    expect(r.rows.length).toBeLessThanOrEqual(200);
  });
  it("texto sem estrutura não quebra o parser", () => {
    expect(() => parsePortfolioCsv("{{{[[[}}}")).not.toThrow();
    expect(() => parsePortfolioCsv("\u0000\u0001\u0002")).not.toThrow();
  });
});

describe("matemática hostil", () => {
  it("séries com NaN/Infinity/negativo não quebram", () => {
    expect(() => totalReturn([100, Number.NaN, -5, Infinity, 120])).not.toThrow();
    expect(() => annualizedVolatility([100, 0, -1, Number.NaN])).not.toThrow();
    expect(() => maxDrawdown([Number.NaN, Infinity])).not.toThrow();
    expect(() => beta([1, 2], [100])).not.toThrow();
    expect(() => sma([1, Number.NaN, 3], 2)).not.toThrow();
    expect(totalReturn([100, Number.NaN, -5, Infinity, 120])).toBeCloseTo(0.2, 10);
    expect(maxDrawdown([Number.NaN, Infinity])).toBeNull();
  });
  it("growthSeries rejeita taxa e prazo absurdos", () => {
    expect(growthSeries(10_000, 500, 100, 12)).toEqual([]);
    expect(growthSeries(10_000, 500, 0.1, 10000)).toEqual([]);
    expect(growthSeries(Number.NaN, 500, 0.1, 12)).toEqual([]);
  });
});
