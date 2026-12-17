// AssetTable — a carteira em texto (mesmos dados do campo 3D).
//
// Acessibilidade (a11y): o campo 3D não é o único caminho — a tabela traz
// os mesmos dados em texto, com th scope + caption, operável por teclado.
// Clique numa linha seleciona o ativo (mesma ação do clique no 3D).

import { ASSETS, priceSeries } from "../lib/data";
import { formatBRL, formatPct, totalReturn } from "../lib/finance";
import { usePulseStore } from "../lib/store";

export default function AssetTable() {
  const selectedTicker = usePulseStore((s) => s.selectedTicker);
  const selectAsset = usePulseStore((s) => s.selectAsset);

  return (
    <section className="card" aria-label="Tabela da carteira">
      <div className="card-head">
        <div>
          <h2>Carteira — ativo por ativo</h2>
          <p className="muted">Os mesmos dados do campo 3D, em texto. Clique numa linha para ver o detalhe.</p>
        </div>
      </div>
      <div className="table-scroll" tabIndex={0} aria-label="Tabela da carteira (área rolável)">
        <table className="data">
          <caption>Carteira de exemplo: peso, preço atual, retorno no ano e setor de cada ativo</caption>
          <thead>
            <tr>
              <th scope="col">Ativo</th>
              <th scope="col">Nome</th>
              <th scope="col">Setor</th>
              <th scope="col">Peso</th>
              <th scope="col">Preço atual</th>
              <th scope="col">Retorno no ano</th>
            </tr>
          </thead>
          <tbody>
            {ASSETS.map((a) => {
              const series = priceSeries(a);
              const ret = totalReturn(series);
              const last = series[series.length - 1];
              const selected = a.ticker === selectedTicker;
              return (
                <tr
                  key={a.ticker}
                  className={selected ? "row-selected" : ""}
                  onClick={() => selectAsset(a.ticker)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") selectAsset(a.ticker);
                  }}
                  aria-selected={selected}
                >
                  <td><strong>{a.ticker}</strong></td>
                  <td>{a.name}</td>
                  <td>{a.sector}</td>
                  <td>{a.weight}%</td>
                  <td>{formatBRL(last)}</td>
                  <td className={ret !== null && ret >= 0 ? "gain" : "loss"}>{formatPct(ret)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="muted small">
        Dados de exemplo (curvas-tipo determinísticas, ver <code>src/lib/data.ts</code>). Para usar a sua
        carteira real, importe um CSV abaixo — nada sai do seu navegador.
      </p>
    </section>
  );
}
