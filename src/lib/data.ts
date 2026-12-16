// data.ts — dados de EXEMPLO (fictícios) do Pulso Financeiro.
//
// Nenhum preço aqui é real: cada ativo tem uma curva-tipo determinística
// (PRNG com semente fixa por ticker) documentada abaixo, para o dashboard
// ser testável e reproduzível sem nenhuma API externa. O usuário pode
// importar a própria carteira por CSV (ver csv.ts) — os dados de exemplo
// são apenas o ponto de partida.
//
// Curvas-tipo (retorno diário médio / vol diária / tendência):
// - PETR4: petróleo, vol alta, tendência leve de alta
// - VALE3: mineração, vol alta, ciclo
// - ITUB4: banco, vol baixa, alta estável
// - BBAS3: banco estatal, vol média
// - WEGE3: indústria, vol média, alta estável
// - MGLU3: varejo, vol muito alta, tendência de queda (o "alerta" da carteira)
// - BOVA11: ETF Ibovespa, vol média (o benchmark de referência — vol
//   idiossincrática quase zero, para o beta medido dos outros ativos não
//   ser atenuado pelo ruído do próprio benchmark)
// - IVVB11: ETF S&P 500, vol média, alta estável
// - Tesouro Selic: renda fixa, vol quase zero, alta suave
// - BBDC4: banco, vol baixa
// - RENT3: energia, vol média
// - HGLG11: fundo imobiliário, vol baixa, dividendos estáveis

export interface Asset {
  ticker: string;
  name: string;
  sector: string;
  /** Peso na carteira de exemplo, em % (soma 100). */
  weight: number;
  /** Preço inicial fictício, em R$. */
  startPrice: number;
  /** Retorno diário médio da curva-tipo. */
  drift: number;
  /** Volatilidade diária idiossincrática da curva-tipo. */
  vol: number;
  /** Beta da curva-tipo contra o mercado (fator comum — ver priceSeries). */
  beta: number;
  /** Semente do gerador (fixa → série reproduzível). */
  seed: number;
}

export const DAYS = 252;
/** Revisão dos dados de EXEMPLO (fictícios) — frescor onda 2. */
export const EXAMPLE_DATA_REVIEWED_AT = "2026-12-16"; // um ano de pregões

export const ASSETS: Asset[] = [
  { ticker: "PETR4", name: "Petrobras PN", sector: "Energia", weight: 14, startPrice: 38.4, drift: 0.0009, vol: 0.021, beta: 1.1, seed: 11 },
  { ticker: "VALE3", name: "Vale ON", sector: "Mineração", weight: 12, startPrice: 62.1, drift: 0.0004, vol: 0.019, beta: 1.2, seed: 23 },
  { ticker: "ITUB4", name: "Itaú Unibanco PN", sector: "Bancos", weight: 11, startPrice: 33.8, drift: 0.0008, vol: 0.011, beta: 0.9, seed: 37 },
  { ticker: "BOVA11", name: "ETF Ibovespa", sector: "ETF Brasil", weight: 11, startPrice: 118.5, drift: 0.0006, vol: 0.002, beta: 1.0, seed: 41 },
  { ticker: "IVVB11", name: "ETF S&P 500", sector: "ETF Exterior", weight: 10, startPrice: 312.0, drift: 0.0007, vol: 0.012, beta: 0.4, seed: 53 },
  { ticker: "WEGE3", name: "WEG ON", sector: "Indústria", weight: 9, startPrice: 41.2, drift: 0.001, vol: 0.015, beta: 0.8, seed: 67 },
  { ticker: "BBAS3", name: "Banco do Brasil ON", sector: "Bancos", weight: 8, startPrice: 27.9, drift: 0.0005, vol: 0.016, beta: 1.0, seed: 71 },
  { ticker: "Tesouro Selic", name: "Tesouro Selic 2029", sector: "Renda fixa", weight: 8, startPrice: 100.0, drift: 0.0005, vol: 0.0008, beta: 0.0, seed: 83 },
  { ticker: "RENT3", name: "Localiza ON", sector: "Serviços", weight: 6, startPrice: 44.6, drift: 0.0003, vol: 0.017, beta: 1.1, seed: 97 },
  { ticker: "BBDC4", name: "Bradesco PN", sector: "Bancos", weight: 5, startPrice: 15.3, drift: 0.0002, vol: 0.014, beta: 0.9, seed: 101 },
  { ticker: "HGLG11", name: "FII HGLG11", sector: "Fundos imobiliários", weight: 4, startPrice: 168.0, drift: 0.0003, vol: 0.008, beta: 0.3, seed: 103 },
  { ticker: "MGLU3", name: "Magazine Luiza ON", sector: "Varejo", weight: 2, startPrice: 9.8, drift: -0.0012, vol: 0.034, beta: 1.6, seed: 107 },
];

export const BENCHMARK_TICKER = "BOVA11";

/** PRNG determinístico (mulberry32) — mesma semente, mesma série, sempre. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Gaussiana determinística (Box-Muller) a partir de um PRNG com semente. */
function makeGaussian(rand: () => number): () => number {
  let spare: number | null = null;
  return () => {
    if (spare !== null) {
      const v = spare;
      spare = null;
      return v;
    }
    let u = 0;
    while (u === 0) u = rand();
    const v = rand();
    const mag = Math.sqrt(-2 * Math.log(u));
    spare = mag * Math.sin(2 * Math.PI * v);
    return mag * Math.cos(2 * Math.PI * v);
  };
}

/** Choques diários do mercado (fator comum, semente fixa 7, vol 1,2%). */
function marketShocks(days: number): number[] {
  const gauss = makeGaussian(mulberry32(7));
  const out: number[] = [];
  for (let i = 0; i < days; i++) out.push(0.012 * gauss());
  return out;
}

/**
 * Série de fechamentos diários da curva-tipo de um ativo (252 pregões).
 *
 * Modelo de um fator: retorno = drift + beta × choque do mercado +
 * vol × choque idiossincrático. O fator comum faz os betas medidos
 * (finance.beta contra o BOVA11) ficarem próximos dos betas declarados —
 * sem ele, séries independentes dariam beta ≈ 0 para todo ativo, o que
 * seria um número enganoso no painel de risco.
 */
export function priceSeries(asset: Asset, days: number = DAYS): number[] {
  const rand = mulberry32(asset.seed);
  const gauss = makeGaussian(rand);
  const market = marketShocks(days);
  const out: number[] = [asset.startPrice];
  let price = asset.startPrice;
  for (let i = 1; i < days; i++) {
    const shock = asset.drift + asset.beta * market[i] + asset.vol * gauss();
    price = Math.max(0.5, price * (1 + shock));
    out.push(price);
  }
  return out;
}

/** Data do primeiro pregão da série: 252 pregões antes de 2026-12-10. */
export function seriesStartDate(): Date {
  const d = new Date(2026, 11, 10); // 10/dez/2026
  let count = 0;
  while (count < DAYS - 1) {
    d.setDate(d.getDate() - 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) count++;
  }
  return d;
}

/** Cor de performance: ganho = verde-menta, perda = coral, neutro = violeta. */
export function performanceColor(ret: number | null): string {
  if (ret === null || !Number.isFinite(ret)) return "#a78bfa";
  if (ret > 0.005) return "#34d399";
  if (ret < -0.005) return "#fb7185";
  return "#f472b6";
}

/** Tamanho da partícula no campo 3D: cresce com o peso na carteira. */
export function particleSizeForWeight(weightPct: number): number {
  const w = Math.min(30, Math.max(0.5, weightPct));
  return 6 + w * 1.6;
}
