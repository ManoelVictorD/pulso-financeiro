// finance.ts — matemática financeira pura do Pulso Financeiro.
//
// Tudo aqui é função pura, testável sem DOM e sem rede. Nenhum dado real:
// os preços vêm de curvas-tipo determinísticas em data.ts (dados de
// exemplo, documentados). Convenções:
// - retornos simples diários; volatilidade anualizada com sqrt(252);
// - drawdown sobre a curva de valor acumulado (não sobre preço);
// - beta contra o índice de referência da carteira (IBOV fictício);
// - médias móveis simples (SMA) sobre fechamento.
//
// Degradação graciosa (baseline A10): entrada ausente, vazia, nula,
// NaN ou fora de faixa NUNCA quebra — devolve null / [] / 0 documentado
// e quem chama exibe "sem dados" em vez de crash.

export interface Candle {
  date: string; // ISO yyyy-mm-dd
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

/** Retornos simples diários: (p[i] / p[i-1]) - 1. Preço <= 0 ou NaN é ignorado. */
export function dailyReturns(prices: readonly number[]): number[] {
  const out: number[] = [];
  for (let i = 1; i < prices.length; i++) {
    const prev = prices[i - 1];
    const cur = prices[i];
    if (!Number.isFinite(prev) || !Number.isFinite(cur) || prev <= 0 || cur <= 0) continue;
    out.push(cur / prev - 1);
  }
  return out;
}

export function mean(values: readonly number[]): number | null {
  const xs = values.filter((v) => Number.isFinite(v));
  if (xs.length === 0) return null;
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

export function stddev(values: readonly number[]): number | null {
  const m = mean(values);
  if (m === null || values.length < 2) return null;
  const xs = values.filter((v) => Number.isFinite(v));
  if (xs.length < 2) return null;
  const variance = xs.reduce((acc, v) => acc + (v - m) * (v - m), 0) / (xs.length - 1);
  return Math.sqrt(variance);
}

/** Retorno total do período: último / primeiro - 1. Null sem dados válidos. */
export function totalReturn(prices: readonly number[]): number | null {
  const xs = prices.filter((p) => Number.isFinite(p) && p > 0);
  if (xs.length < 2) return null;
  return xs[xs.length - 1] / xs[0] - 1;
}

/** Volatilidade anualizada (desvio-padrão dos retornos diários × sqrt(252)). */
export function annualizedVolatility(prices: readonly number[]): number | null {
  const sd = stddev(dailyReturns(prices));
  if (sd === null) return null;
  return sd * Math.sqrt(252);
}

/** Maior drawdown (queda do pico ao vale) como fração positiva. 0 = sem queda. */
export function maxDrawdown(prices: readonly number[]): number | null {
  const xs = prices.filter((p) => Number.isFinite(p) && p > 0);
  if (xs.length < 2) return null;
  let peak = xs[0];
  let worst = 0;
  for (const p of xs) {
    if (p > peak) peak = p;
    const dd = (peak - p) / peak;
    if (dd > worst) worst = dd;
  }
  return worst;
}

/** Beta do ativo contra o benchmark: cov(retAtivo, retBench) / var(retBench). */
export function beta(assetPrices: readonly number[], benchPrices: readonly number[]): number | null {
  const ra = dailyReturns(assetPrices);
  const rb = dailyReturns(benchPrices);
  const n = Math.min(ra.length, rb.length);
  if (n < 2) return null;
  const a = ra.slice(0, n);
  const b = rb.slice(0, n);
  const ma = mean(a);
  const mb = mean(b);
  if (ma === null || mb === null) return null;
  let cov = 0;
  let varB = 0;
  for (let i = 0; i < n; i++) {
    cov += (a[i] - ma) * (b[i] - mb);
    varB += (b[i] - mb) * (b[i] - mb);
  }
  if (varB === 0) return null;
  return cov / varB;
}

/** Média móvel simples sobre fechamento. Posições sem janela cheia = null. */
export function sma(values: readonly number[], period: number): (number | null)[] {
  if (!Number.isInteger(period) || period < 1) return values.map(() => null);
  const out: (number | null)[] = [];
  for (let i = 0; i < values.length; i++) {
    if (i + 1 < period) {
      out.push(null);
      continue;
    }
    const window = values.slice(i + 1 - period, i + 1);
    if (window.some((v) => !Number.isFinite(v))) {
      out.push(null);
      continue;
    }
    out.push(window.reduce((a, b) => a + b, 0) / period);
  }
  return out;
}

/** CAGR anualizado a partir do retorno total e do nº de dias corridos. */
export function cagr(totalRet: number, days: number): number | null {
  if (!Number.isFinite(totalRet) || !Number.isFinite(days) || days <= 0 || totalRet <= -1) return null;
  return Math.pow(1 + totalRet, 365 / days) - 1;
}

/** Índice de Sharpe anualizado com taxa livre de risco anual (padrão: CDI 13,75% a.a.). */
export function sharpe(prices: readonly number[], riskFreeAnnual = 0.1375): number | null {
  if (!Number.isFinite(riskFreeAnnual) || riskFreeAnnual <= -1) return null;
  const rets = dailyReturns(prices);
  const m = mean(rets);
  const sd = stddev(rets);
  if (m === null || sd === null || sd === 0) return null;
  const dailyRf = Math.pow(1 + riskFreeAnnual, 1 / 252) - 1;
  return ((m - dailyRf) / sd) * Math.sqrt(252);
}

export interface GrowthPoint {
  month: number;
  value: number;
}

/**
 * Simulação de crescimento: aporte inicial + aporte mensal, juro composto
 * mensal a partir de uma taxa anual. Entradas inválidas devolvem [].
 * O valor final NUNCA é promessa de rentabilidade — é projeção didática
 * a partir de uma taxa informada pelo usuário (ver GrowthPanel).
 */
export function growthSeries(
  initial: number,
  monthly: number,
  annualRate: number,
  months: number,
): GrowthPoint[] {
  if (
    !Number.isFinite(initial) || !Number.isFinite(monthly) ||
    !Number.isFinite(annualRate) || !Number.isInteger(months) ||
    initial < 0 || monthly < 0 || months < 1 || months > 600 ||
    initial > 1e12 || monthly > 1e12 ||
    annualRate < -0.9 || annualRate > 5
  ) {
    return [];
  }
  const monthlyRate = Math.pow(1 + annualRate, 1 / 12) - 1;
  const out: GrowthPoint[] = [{ month: 0, value: initial }];
  let value = initial;
  for (let m = 1; m <= months; m++) {
    value = value * (1 + monthlyRate) + monthly;
    if (!Number.isFinite(value)) return [];
    out.push({ month: m, value });
  }
  return out;
}

/** Formatação brasileira — nunca usa locale do navegador sem fallback. */
export function formatBRL(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatPct(value: number | null, digits = 1): string {
  if (value === null || !Number.isFinite(value)) return "—";
  return `${(value * 100).toLocaleString("pt-BR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`;
}

/** Gera candles OHLC determinísticos a partir de uma série de fechamentos. */
export function candlesFromCloses(closes: readonly number[], startDate: Date): Candle[] {
  if (!(startDate instanceof Date) || Number.isNaN(startDate.getTime())) return [];
  const out: Candle[] = [];
  const d = new Date(startDate.getTime());
  for (let i = 0; i < closes.length; i++) {
    const close = closes[i];
    if (!Number.isFinite(close) || close <= 0) continue;
    const prevRaw = i > 0 ? closes[i - 1] : close;
    const prev = Number.isFinite(prevRaw) && prevRaw > 0 ? prevRaw : close;
    const open = prev;
    const high = Math.max(open, close) * (1 + 0.002);
    const low = Math.min(open, close) * (1 - 0.002);
    const iso = d.toISOString().slice(0, 10);
    out.push({ date: iso, open, high, low, close, volume: 1_000_000 + i * 137 });
    d.setDate(d.getDate() + 1);
    // Pula fim de semana (série de pregão, não de dia corrido).
    while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
  }
  return out;
}
