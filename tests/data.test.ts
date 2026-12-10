// data.test.ts — dados de exemplo: determinísticos, somam 100, sem dado real.
import { describe, expect, it } from "vitest";
import { ASSETS, mulberry32, particleSizeForWeight, performanceColor, priceSeries } from "../src/lib/data";
import { beta } from "../src/lib/finance";

describe("ASSETS", () => {
  it("12 ativos, pesos somam 100", () => {
    expect(ASSETS).toHaveLength(12);
    const sum = ASSETS.reduce((a, b) => a + b.weight, 0);
    expect(sum).toBe(100);
  });
  it("tickers únicos, sem dado pessoal", () => {
    const tickers = ASSETS.map((a) => a.ticker);
    expect(new Set(tickers).size).toBe(tickers.length);
    for (const a of ASSETS) {
      expect(a.startPrice).toBeGreaterThan(0);
      expect(a.vol).toBeGreaterThan(0);
    }
  });
});

describe("priceSeries", () => {
  it("determinística: mesma semente, mesma série", () => {
    const a = priceSeries(ASSETS[0]);
    const b = priceSeries(ASSETS[0]);
    expect(a).toEqual(b);
    expect(a).toHaveLength(252);
    expect(a.every((p) => Number.isFinite(p) && p > 0)).toBe(true);
  });
  it("ativos diferentes têm séries diferentes", () => {
    expect(priceSeries(ASSETS[0])).not.toEqual(priceSeries(ASSETS[1]));
  });
  it("betas medidos ficam próximos dos betas declarados (fator comum)", () => {
    const bench = priceSeries(ASSETS.find((a) => a.ticker === "BOVA11") as (typeof ASSETS)[number]);
    for (const a of ASSETS) {
      const b = beta(priceSeries(a), bench);
      expect(b).not.toBeNull();
      // Tolerância larga: 252 observações com ruído idiossincrático.
      expect(Math.abs((b as number) - a.beta)).toBeLessThan(0.6);
    }
  });
});

describe("mulberry32", () => {
  it("reproduzível e no intervalo [0,1)", () => {
    const r1 = mulberry32(42);
    const r2 = mulberry32(42);
    for (let i = 0; i < 20; i++) {
      const v = r1();
      expect(v).toBe(r2());
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});

describe("performanceColor", () => {
  it("ganho verde, perda coral, neutro rosa, null violeta", () => {
    expect(performanceColor(0.1)).toBe("#34d399");
    expect(performanceColor(-0.1)).toBe("#fb7185");
    expect(performanceColor(0)).toBe("#f472b6");
    expect(performanceColor(null)).toBe("#a78bfa");
  });
});

describe("particleSizeForWeight", () => {
  it("cresce com o peso e tem teto", () => {
    expect(particleSizeForWeight(2)).toBeLessThan(particleSizeForWeight(14));
    expect(particleSizeForWeight(100)).toBe(particleSizeForWeight(30));
  });
});
