// ImportCsv — importação da carteira do usuário por CSV (tudo local).
//
// O arquivo é lido no navegador com FileReader e validado por parsePortfolioCsv
// (Zod, limites de tamanho/linhas). Nenhum byte sai do navegador. O resumo
// importado aparece na tabela de importação; a carteira de exemplo continua
// sendo a base dos gráficos 3D até a importação ser aplicada.

import { useRef, useState } from "react";
import { CSV_TEMPLATE, parsePortfolioCsv, type CsvImportResult } from "../lib/csv";
import { formatBRL } from "../lib/finance";
import { usePulseStore } from "../lib/store";

export default function ImportCsv() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<CsvImportResult | null>(null);
  const [fileName, setFileName] = useState("");
  const [lendo, setLendo] = useState(false);
  const imported = usePulseStore((s) => s.imported);
  const setImported = usePulseStore((s) => s.setImported);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name);
    if (file.size > 200 * 1024) {
      setResult({ rows: [], errors: ["O arquivo excede 200 KB."], totalValue: 0 });
      return;
    }
    setLendo(true);
    const reader = new FileReader();
    reader.onload = () => {
      setLendo(false);
      const text = typeof reader.result === "string" ? reader.result : "";
      setResult(parsePortfolioCsv(text));
    };
    reader.onerror = () => {
      setLendo(false);
      setResult({ rows: [], errors: ["Não foi possível ler o arquivo. Tente novamente."], totalValue: 0 });
    };
    reader.readAsText(file);
  };

  const downloadTemplate = () => {
    const blob = new Blob([CSV_TEMPLATE], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "modelo-carteira.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="card" aria-label="Importar a sua carteira">
      <div className="card-head">
        <div>
          <h2>Traga a sua carteira</h2>
          <p className="muted">
            Importe um CSV com <code>ticker;quantidade;preco_medio</code>. O arquivo é lido só no seu
            navegador — nada é enviado a servidor nenhum.
          </p>
        </div>
        <button type="button" className="btn-ghost" onClick={downloadTemplate}>
          Baixar modelo CSV
        </button>
      </div>

      <div className="import-row">
        <input
          ref={fileRef}
          type="file"
          accept=".csv,text/csv"
          aria-label="Arquivo CSV da carteira"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        {imported && (
          <button type="button" className="btn-ghost" onClick={() => { setImported(null); setResult(null); }}>
            Voltar à carteira de exemplo
          </button>
        )}
      </div>

      {fileName && <p className="muted small">Arquivo: {fileName}</p>}
      {lendo && (
        <p className="muted" data-estado="carregando" role="status" aria-busy="true">
          Lendo e validando o seu CSV…
        </p>
      )}
      {!result && !lendo && (
        <p className="muted" data-estado="vazio">
          Nenhuma carteira importada ainda — a de exemplo continua no resumo. Importe um CSV para
          ver os seus ativos aqui.
        </p>
      )}

      {result && (
        <div className="import-result" role="status">
          {result.rows.length > 0 ? (
            <>
              <p>
                <strong>{result.rows.length} ativos importados</strong> · valor total{" "}
                <strong>{formatBRL(result.totalValue)}</strong>
              </p>
              <ul className="import-list">
                {result.rows.map((r) => (
                  <li key={r.ticker}>
                    {r.ticker} — {r.quantity} × {formatBRL(r.avgPrice)} = {formatBRL(r.quantity * r.avgPrice)}
                  </li>
                ))}
              </ul>
              <button type="button" className="btn-primary" onClick={() => setImported(result.rows)}>
                Usar esta carteira no resumo
              </button>
            </>
          ) : (
            <p><strong>Nenhum ativo válido no arquivo.</strong></p>
          )}
          {result.errors.length > 0 && (
            <ul className="import-errors">
              {result.errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          )}
        </div>
      )}
      {imported && (
        <p className="muted small" role="status">
          Carteira importada ativa no resumo: {imported.length} ativos. Os gráficos 3D e de precisão
          continuam mostrando a carteira de exemplo (os dados importados alimentam o resumo acima).
        </p>
      )}
    </section>
  );
}
