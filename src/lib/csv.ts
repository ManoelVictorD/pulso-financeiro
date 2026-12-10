// csv.ts — importação da carteira por CSV (arquivo do usuário, local).
//
// Formato aceito (cabeçalho obrigatório, ponto e vírgula ou vírgula):
//   ticker;quantidade;preco_medio
//   PETR4;100;38,40
//
// Segurança (baseline A9/A10/B11): tudo é validado por schema Zod ANTES
// de entrar no estado — tipo, formato, tamanho e faixa. O arquivo nunca
// é executado, nunca vai para rede (tudo local), e erro de validação
// devolve mensagem genérica + linha do problema, sem vazar conteúdo do
// arquivo nem stack trace (A8). Limites: 200 linhas, 200 KB, ticker com
// no máximo 12 caracteres alfanuméricos.

import { z } from "zod";

export const MAX_CSV_BYTES = 200 * 1024;
export const MAX_CSV_ROWS = 200;

const RowSchema = z.object({
  ticker: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{1,12}$/, "ticker inválido"),
  quantity: z.number().finite().positive().max(1_000_000_000),
  avgPrice: z.number().finite().positive().max(1_000_000_000),
});

export type CsvRow = z.infer<typeof RowSchema>;

export interface CsvImportResult {
  rows: CsvRow[];
  errors: string[];
  /** Valor total importado (quantidade × preço médio), em R$. */
  totalValue: number;
}

function parseNumber(raw: string): number | null {
  const trimmed = raw.trim();
  // Formato brasileiro: ponto = milhar, vírgula = decimal ("1.234,56").
  // Sem vírgula, aceita o ponto como decimal ("38.40").
  const s = trimmed.includes(",")
    ? trimmed.replace(/\./g, "").replace(",", ".")
    : trimmed;
  if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/**
 * Interpreta o texto do CSV. Nunca lança exceção: qualquer problema vira
 * entrada em `errors` e as linhas válidas seguem (degradação graciosa).
 */
export function parsePortfolioCsv(text: string): CsvImportResult {
  const errors: string[] = [];
  const rows: CsvRow[] = [];
  if (typeof text !== "string" || text.length === 0) {
    return { rows, errors: ["O arquivo está vazio."], totalValue: 0 };
  }
  if (text.length > MAX_CSV_BYTES) {
    return { rows, errors: ["O arquivo excede 200 KB."], totalValue: 0 };
  }
  const lines = text
    .split(/\r\n|\n|\r/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length < 2) {
    return { rows, errors: ["O arquivo precisa de cabeçalho + ao menos 1 linha."], totalValue: 0 };
  }
  // Separador: ponto e vírgula tem prioridade — a vírgula é decimal no
  // formato brasileiro ("38,40"), então NUNCA se divide por vírgula
  // quando o cabeçalho usa ponto e vírgula.
  const delimiter = lines[0].includes(";") ? ";" : ",";
  const splitLine = (line: string): string[] => line.split(delimiter).map((p) => p.trim());
  const header = splitLine(lines[0]).map((h) => h.toLowerCase());
  const hasTicker = header.some((h) => h === "ticker" || h === "ativo" || h === "codigo" || h === "código");
  const hasQty = header.some((h) => h === "quantidade" || h === "qtd" || h === "quant");
  const hasPrice = header.some((h) => h.includes("preco") || h.includes("preço") || h === "pm" || h === "valor");
  if (!hasTicker || !hasQty || !hasPrice) {
    return {
      rows,
      errors: ["Cabeçalho não reconhecido. Use: ticker;quantidade;preco_medio"],
      totalValue: 0,
    };
  }
  if (lines.length - 1 > MAX_CSV_ROWS) {
    errors.push(`O arquivo tem mais de ${MAX_CSV_ROWS} linhas — só as ${MAX_CSV_ROWS} primeiras foram lidas.`);
  }
  const seen = new Set<string>();
  for (const line of lines.slice(1, 1 + MAX_CSV_ROWS)) {
    const parts = splitLine(line);
    if (parts.length < 3) {
      errors.push("Linha ignorada: faltam colunas (ticker, quantidade, preço médio).");
      continue;
    }
    const qty = parseNumber(parts[1]);
    const price = parseNumber(parts[2]);
    if (qty === null || price === null) {
      errors.push(`Linha ignorada (${parts[0] || "?"}): quantidade ou preço inválido.`);
      continue;
    }
    const parsed = RowSchema.safeParse({ ticker: parts[0], quantity: qty, avgPrice: price });
    if (!parsed.success) {
      errors.push(`Linha ignorada (${parts[0] || "?"}): dados fora do formato esperado.`);
      continue;
    }
    if (seen.has(parsed.data.ticker)) {
      errors.push(`Linha ignorada (${parsed.data.ticker}): ticker repetido.`);
      continue;
    }
    seen.add(parsed.data.ticker);
    rows.push(parsed.data);
  }
  const totalValue = rows.reduce((acc, r) => acc + r.quantity * r.avgPrice, 0);
  return { rows, errors, totalValue };
}

/** Exemplo de CSV que o usuário pode baixar como modelo. */
export const CSV_TEMPLATE = [
  "ticker;quantidade;preco_medio",
  "PETR4;100;38,40",
  "VALE3;50;62,10",
  "ITUB4;200;33,80",
].join("\n");
