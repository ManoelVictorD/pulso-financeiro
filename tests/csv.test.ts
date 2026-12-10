// csv.test.ts — importação de CSV da carteira.
import { describe, expect, it } from "vitest";
import { CSV_TEMPLATE, parsePortfolioCsv } from "../src/lib/csv";

describe("parsePortfolioCsv", () => {
  it("aceita o modelo e soma o valor total", () => {
    const r = parsePortfolioCsv(CSV_TEMPLATE);
    expect(r.errors).toEqual([]);
    expect(r.rows).toHaveLength(3);
    expect(r.rows[0]).toEqual({ ticker: "PETR4", quantity: 100, avgPrice: 38.4 });
    expect(r.totalValue).toBeCloseTo(100 * 38.4 + 50 * 62.1 + 200 * 33.8, 6);
  });
  it("aceita vírgula como separador e ponto como decimal", () => {
    const r = parsePortfolioCsv("ticker,quantidade,preco_medio\nPETR4,100,38.40\n");
    expect(r.rows).toHaveLength(1);
    expect(r.rows[0].avgPrice).toBe(38.4);
  });
  it("aceita formato brasileiro 1.234,56", () => {
    const r = parsePortfolioCsv("ticker;quantidade;preco_medio\nVALE3;10;1.234,56\n");
    expect(r.rows).toHaveLength(1);
    expect(r.rows[0].avgPrice).toBe(1234.56);
  });
  it("rejeita arquivo vazio e cabeçalho desconhecido", () => {
    expect(parsePortfolioCsv("").errors.length).toBeGreaterThan(0);
    expect(parsePortfolioCsv("a;b;c\nPETR4;1;2\n").rows).toHaveLength(0);
  });
  it("ignora linha com quantidade inválida e segue com as válidas", () => {
    const r = parsePortfolioCsv("ticker;quantidade;preco_medio\nPETR4;abc;38,40\nVALE3;10;62,10\n");
    expect(r.rows).toHaveLength(1);
    expect(r.rows[0].ticker).toBe("VALE3");
    expect(r.errors.length).toBe(1);
  });
  it("ignora ticker repetido", () => {
    const r = parsePortfolioCsv("ticker;quantidade;preco_medio\nPETR4;10;38,40\nPETR4;20;38,40\n");
    expect(r.rows).toHaveLength(1);
    expect(r.errors.length).toBe(1);
  });
  it("rejeita ticker com caracteres inválidos e valores absurdos", () => {
    const r = parsePortfolioCsv("ticker;quantidade;preco_medio\nPETR4!;10;38,40\nVALE3;999999999999;62,10\n");
    expect(r.rows).toHaveLength(0);
    expect(r.errors.length).toBe(2);
  });
});
