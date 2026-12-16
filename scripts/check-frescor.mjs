// check-frescor.mjs — elevação onda 2: dados de EXEMPLO fictícios.
// Frescor = declaração + revisão periódica: se EXAMPLE_DATA_REVIEWED_AT
// passar de 180 dias ou a declaração de fictício sumir, falha.
import { readFileSync } from "node:fs";
const data = readFileSync(new URL("../src/lib/data.ts", import.meta.url), "utf8");
const m = data.match(/EXAMPLE_DATA_REVIEWED_AT = "(\d{4}-\d{2}-\d{2})"/);
if (!m || !/fict/i.test(data)) { console.error("FRESCOR: declaração de exemplo/revisão ausente."); process.exit(1); }
const idade = (Date.now() - Date.parse(m[1])) / 86400000;
console.log(`dados de exemplo revisados em ${m[1]}, idade=${idade.toFixed(0)}d (limite 180d)`);
if (!(idade >= 0 && idade <= 180)) { console.error("FRESCOR VENCIDO: revisar dados de exemplo."); process.exit(1); }
console.log("OK: exemplo declarado e revisado.");
