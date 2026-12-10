// fuzz-csv.ts — A46 (fast-check): o parser de CSV da carteira
// (src/lib/csv.ts) recebe arquivo do usuário — entrada não confiável.
// Propriedades (do contrato documentado em csv.ts):
// - parsePortfolioCsv NUNCA lança exceção, qualquer que seja o texto;
// - toda linha aceita respeita o schema (ticker ^[A-Z0-9]{1,12}$,
//   quantidade e preço finitos, positivos, <= 1e9);
// - no máximo 200 linhas; tickers nunca se repetem;
// - totalValue é a soma quantidade x preço médio das linhas aceitas;
// - erros são sempre strings.
// Roda SÓ no job `fuzz` (fuzz/vitest.fuzz.config.ts): o `npm test`
// padrão não pega este arquivo (sem sufixo .test).
import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { MAX_CSV_ROWS, parsePortfolioCsv } from '../src/lib/csv';

const NUM_RUNS = Number(process.env.FUZZ_RUNS ?? 1000);

// Ticker no formato aceito: 1-12 caracteres alfanuméricos maiúsculos.
const tickerArb = fc
  .array(fc.constantFrom(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'), {
    minLength: 1,
    maxLength: 12,
  })
  .map((chars) => chars.join(''));

// Número formatado como o usuário digitaria: decimal com ponto ou
// vírgula, milhar com ponto, sinal opcional.
const numeroBrArb = fc
  .tuple(
    fc.double({ noNaN: true, min: -1_000_000, max: 1_000_000 }),
    fc.boolean(),
  )
  .map(([n, virgula]) => {
    const abs = Math.abs(n);
    const texto = abs.toFixed(2);
    if (virgula) return (n < 0 ? '-' : '') + texto.replace('.', ',');
    return String(n < 0 ? -abs : abs);
  });

const linhaCsvArb = fc
  .tuple(tickerArb, numeroBrArb, numeroBrArb, fc.constantFrom(';', ','))
  .map(([ticker, qtd, preco, sep]) => [ticker, qtd, preco].join(sep));

const csvEstruturadoArb = fc
  .tuple(
    fc.constantFrom(
      'ticker;quantidade;preco_medio',
      'ticker,quantidade,preco_medio',
      'ativo;qtd;preco',
    ),
    fc.array(linhaCsvArb, { minLength: 0, maxLength: 8 }),
  )
  .map(([cabecalho, linhas]) => [cabecalho, ...linhas].join('\n'));

function checkResult(text: string): void {
  // Invariante central: o parser nunca lança — qualquer problema vira
  // entrada em `errors` (degradação graciosa, documentada em csv.ts).
  const r = parsePortfolioCsv(text);
  expect(Array.isArray(r.rows)).toBe(true);
  expect(Array.isArray(r.errors)).toBe(true);
  expect(r.rows.length).toBeLessThanOrEqual(MAX_CSV_ROWS);
  expect(Number.isFinite(r.totalValue)).toBe(true);
  expect(r.totalValue).toBeGreaterThanOrEqual(0);
  const tickers = new Set<string>();
  let soma = 0;
  for (const row of r.rows) {
    expect(row.ticker).toMatch(/^[A-Z0-9]{1,12}$/);
    expect(Number.isFinite(row.quantity)).toBe(true);
    expect(row.quantity).toBeGreaterThan(0);
    expect(row.quantity).toBeLessThanOrEqual(1_000_000_000);
    expect(Number.isFinite(row.avgPrice)).toBe(true);
    expect(row.avgPrice).toBeGreaterThan(0);
    expect(row.avgPrice).toBeLessThanOrEqual(1_000_000_000);
    expect(tickers.has(row.ticker)).toBe(false);
    tickers.add(row.ticker);
    soma += row.quantity * row.avgPrice;
  }
  expect(Math.abs(r.totalValue - soma)).toBeLessThanOrEqual(
    Math.max(1e-6, Math.abs(soma) * 1e-9),
  );
  for (const erro of r.errors) {
    expect(typeof erro).toBe('string');
    expect(erro.length).toBeGreaterThan(0);
  }
}

describe('fuzz: parsePortfolioCsv', () => {
  it('nunca lança e respeita o contrato, para texto arbitrário', () => {
    fc.assert(
      fc.property(fc.string({ maxLength: 5000 }), (text) => {
        checkResult(text);
      }),
      { numRuns: NUM_RUNS },
    );
  });

  it('nunca lança e respeita o contrato, para CSV quase-válido', () => {
    fc.assert(
      fc.property(csvEstruturadoArb, (text) => {
        checkResult(text);
      }),
      { numRuns: NUM_RUNS },
    );
  });

  it('aceita o modelo e rejeita vazio (sanidade)', () => {
    const ok = parsePortfolioCsv(
      'ticker;quantidade;preco_medio\nPETR4;100;38,40\n',
    );
    expect(ok.rows).toHaveLength(1);
    expect(ok.errors).toEqual([]);
    expect(parsePortfolioCsv('').rows).toEqual([]);
    expect(parsePortfolioCsv('').errors.length).toBeGreaterThan(0);
  });
});
