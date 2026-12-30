import { describe, expect, it } from "vitest";
import {
  annualizedVolatility, maxDrawdown, sharpe, sma,
} from "../src/lib/finance";


type CasoDePares<T extends Record<string, readonly unknown[]>> = {
  [K in keyof T]: T[K][number];
};

function casosDePares<T extends Record<string, readonly unknown[]>>(
  modelo: T,
  inviaveis: Set<string> = new Set(),
): { casos: CasoDePares<T>[]; cobertura: number; pares: number; produto: number } {
  const nomes = Object.keys(modelo) as (keyof T & string)[];
  let combinacoes: Record<string, unknown>[] = modelo[nomes[0]].map(
    (v) => ({ [nomes[0]]: v }),
  );
  for (const nome of nomes.slice(1)) {
    combinacoes = combinacoes.flatMap((c) =>
      modelo[nome].map((v) => ({ ...c, [nome]: v })),
    );
  }
  const chave = (a: string, va: unknown, b: string, vb: unknown) =>
    `${a}=${String(va)}|${b}=${String(vb)}`;
  const pares = new Set<string>();
  for (let i = 0; i < nomes.length; i += 1) {
    for (let j = i + 1; j < nomes.length; j += 1) {
      for (const va of modelo[nomes[i]]) {
        for (const vb of modelo[nomes[j]]) {
          const k = chave(nomes[i], va, nomes[j], vb);
          if (!inviaveis.has(k)) pares.add(k);
        }
      }
    }
  }
  const cobertos = new Set<string>();
  const casos: Record<string, unknown>[] = [];
  const paresDoCaso = (c: Record<string, unknown>): string[] => {
    const lista: string[] = [];
    for (let i = 0; i < nomes.length; i += 1) {
      for (let j = i + 1; j < nomes.length; j += 1) {
        lista.push(chave(nomes[i], c[nomes[i]], nomes[j], c[nomes[j]]));
      }
    }
    return lista;
  };
  while (cobertos.size < pares.size) {
    let melhor: Record<string, unknown> | null = null;
    let ganho = -1;
    for (const c of combinacoes) {
      const g = paresDoCaso(c).filter((k) => pares.has(k) && !cobertos.has(k)).length;
      if (g > ganho) { ganho = g; melhor = c; }
    }
    if (!melhor || ganho <= 0) break;
    casos.push(melhor);
    for (const k of paresDoCaso(melhor)) if (pares.has(k)) cobertos.add(k);
  }
  return {
    casos: casos as CasoDePares<T>[],
    cobertura: cobertos.size / pares.size,
    pares: pares.size,
    produto: combinacoes.length,
  };
}

describe("ESP-14 pares de série, taxa livre de risco e janela", () => {
  it("todos os pares viáveis com métricas dentro das fronteiras", () => {
    const modelo = {
      serie: ["alta", "queda", "oscila"],
      taxa: [0, 0.05, 0.1375],
      janela: [2, 5, 10],
    };
    const { casos, cobertura, produto } = casosDePares(modelo);
    expect(cobertura).toBe(1);
    expect(casos.length).toBeLessThan(produto);
    const series: Record<string, number[]> = {
      alta: [100, 102, 105, 109, 114, 120, 127, 135, 144, 154, 165, 177],
      queda: [177, 165, 154, 144, 135, 127, 120, 114, 109, 105, 102, 100],
      oscila: [100, 112, 98, 115, 101, 118, 104, 121, 107, 124, 110, 127],
    };
    for (const c of casos) {
      const precos = series[c.serie];
      const vol = annualizedVolatility(precos);
      expect(vol).not.toBeNull();
      expect(vol as number).toBeGreaterThanOrEqual(0);
      const quedaMaxima = maxDrawdown(precos);
      expect(quedaMaxima).not.toBeNull();
      expect(quedaMaxima as number).toBeGreaterThanOrEqual(0);
      expect(quedaMaxima as number).toBeLessThanOrEqual(1);
      const indice = sharpe(precos, c.taxa);
      expect(indice).not.toBeNull();
      expect(Number.isFinite(indice as number)).toBe(true);
      const media = sma(precos, c.janela);
      expect(media).toHaveLength(precos.length);
      expect(media[c.janela - 2]).toBeNull();
      expect(media[c.janela - 1]).not.toBeNull();
    }
  });
});
