// finance.test.ts — testes da matemática financeira (vitest).
import { describe, expect, it } from "vitest";
import {
  annualizedVolatility,
  beta,
  cagr,
  candlesFromCloses,
  dailyReturns,
  growthSeries,
  maxDrawdown,
  sharpe,
  sma,
  totalReturn,
} from "../src/lib/finance";

describe("dailyReturns", () => {
  it("calcula retornos simples", () => {
    const rets = dailyReturns([100, 110, 99]);
    expect(rets).toHaveLength(2);
    expect(rets[0]).toBeCloseTo(0.1, 10);
    expect(rets[1]).toBeCloseTo(-0.1, 10);
  });
  it("ignora preço inválido sem quebrar", () => {
    expect(dailyReturns([100, 0, 110])).toEqual([]);
    expect(dailyReturns([])).toEqual([]);
    expect(dailyReturns([100, Number.NaN])).toEqual([]);
  });
});

describe("totalReturn", () => {
  it("retorno total do período", () => {
    expect(totalReturn([100, 125])).toBeCloseTo(0.25, 10);
  });
  it("null sem dados suficientes", () => {
    expect(totalReturn([])).toBeNull();
    expect(totalReturn([100])).toBeNull();
  });
});

describe("annualizedVolatility", () => {
  it("vol zero para série plana", () => {
    expect(annualizedVolatility([100, 100, 100, 100])).toBeCloseTo(0, 10);
  });
  it("vol positiva para série oscilante", () => {
    const v = annualizedVolatility([100, 110, 90, 110, 90]);
    expect(v).not.toBeNull();
    expect(v as number).toBeGreaterThan(0.5);
  });
  it("null sem dados", () => {
    expect(annualizedVolatility([])).toBeNull();
  });
});

describe("maxDrawdown", () => {
  it("mede a maior queda do pico", () => {
    expect(maxDrawdown([100, 120, 90, 110])).toBeCloseTo(0.25, 10);
  });
  it("0 sem queda", () => {
    expect(maxDrawdown([100, 110, 120])).toBe(0);
  });
  it("null sem dados", () => {
    expect(maxDrawdown([100])).toBeNull();
  });
});

describe("beta", () => {
  it("beta 1 contra si mesmo", () => {
    const p = [100, 102, 101, 105, 103];
    expect(beta(p, p)).toBeCloseTo(1, 10);
  });
  it("beta 0 para série plana contra benchmark oscilante", () => {
    expect(beta([100, 100, 100, 100], [100, 110, 90, 105])).toBeCloseTo(0, 10);
  });
  it("null com benchmark constante", () => {
    expect(beta([100, 110, 90], [100, 100, 100])).toBeNull();
  });
});

describe("sma", () => {
  it("média móvel com nulls antes da janela", () => {
    expect(sma([1, 2, 3, 4], 2)).toEqual([null, 1.5, 2.5, 3.5]);
  });
  it("período inválido devolve só nulls", () => {
    expect(sma([1, 2, 3], 0)).toEqual([null, null, null]);
  });
});

describe("cagr", () => {
  it("CAGR de 25% em 365 dias", () => {
    expect(cagr(0.25, 365)).toBeCloseTo(0.25, 10);
  });
  it("null para entrada inválida", () => {
    expect(cagr(0.1, 0)).toBeNull();
    expect(cagr(-1.5, 365)).toBeNull();
  });
});

describe("sharpe", () => {
  it("Sharpe positivo para série de alta estável", () => {
    const s = sharpe([100, 101, 102, 103, 104, 105]);
    expect(s).not.toBeNull();
    expect(s as number).toBeGreaterThan(0);
  });
  it("null para série plana", () => {
    expect(sharpe([100, 100, 100, 100])).toBeNull();
  });
});

describe("growthSeries", () => {
  it("R$ 10 mil a 10% a.a. por 12 meses, sem aporte", () => {
    const s = growthSeries(10_000, 0, 0.1, 12);
    expect(s).toHaveLength(13);
    expect(s[12].value).toBeCloseTo(11_000, 0);
    expect(s[0].value).toBe(10_000);
  });
  it("aporte mensal soma ao final", () => {
    const s = growthSeries(10_000, 500, 0, 12);
    expect(s[12].value).toBeCloseTo(16_000, 6);
  });
  it("entrada inválida devolve []", () => {
    expect(growthSeries(-1, 0, 0.1, 12)).toEqual([]);
    expect(growthSeries(10_000, 0, 0.1, 0)).toEqual([]);
    expect(growthSeries(10_000, 0, 0.1, 601)).toEqual([]);
    expect(growthSeries(10_000, 0, 99, 12)).toEqual([]);
  });
});

describe("candlesFromCloses", () => {
  it("gera um candle por fechamento, sem fim de semana", () => {
    const start = new Date(2026, 0, 5); // segunda-feira
    const candles = candlesFromCloses([100, 101, 102, 103, 104, 105, 106], start);
    expect(candles).toHaveLength(7);
    expect(candles[0].date).toBe("2026-01-05");
    expect(candles[4].date).toBe("2026-01-09"); // sexta
    expect(candles[5].date).toBe("2026-01-12"); // pula o fim de semana
    for (const c of candles) {
      expect(c.high).toBeGreaterThanOrEqual(c.close);
      expect(c.low).toBeLessThanOrEqual(c.close);
    }
  });
  it("ignora fechamento inválido", () => {
    expect(candlesFromCloses([100, Number.NaN, 102], new Date(2026, 0, 5))).toHaveLength(2);
  });
});
