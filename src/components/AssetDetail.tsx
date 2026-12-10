// AssetDetail — detalhe do ativo selecionado (clique no 3D ou na tabela).
//
// Mostra o que o aglomerado do campo 3D significa em números: peso,
// preço, retorno, volatilidade e o "sinal de pulso" — uma leitura em
// linguagem simples do que o risco daquele ativo significa na carteira.

import { ASSETS, priceSeries } from "../lib/data";
import { annualizedVolatility, formatBRL, formatPct, maxDrawdown, totalReturn } from "../lib/finance";
import { usePulseStore } from "../lib/store";

export default function AssetDetail() {
  const selectedTicker = usePulseStore((s) => s.selectedTicker);
  const selectAsset = usePulseStore((s) => s.selectAsset);
  const asset = ASSETS.find((a) => a.ticker === selectedTicker);

  if (!asset) {
    return (
      <aside className="card detail" aria-label="Detalhe do ativo">
        <h2>Detalhe do ativo</h2>
        <p className="muted">Clique num aglomerado do campo 3D ou numa linha da tabela.</p>
      </aside>
    );
  }

  const series = priceSeries(asset);
  const ret = totalReturn(series);
  const vol = annualizedVolatility(series);
  const dd = maxDrawdown(series);
  const last = series[series.length - 1];
  const first = series[0];

  const pulseSignal =
    ret !== null && ret < -0.05
      ? "Pulso fraco: este ativo puxou a carteira para baixo no ano. Verifique se o peso dele combina com o risco que você aceita."
      : vol !== null && vol > 0.35
        ? "Pulso acelerado: oscila muito — o preço se move forte nos dois sentidos. Peso pequeno aqui é prudência, não medo."
        : ret !== null && ret > 0.1
          ? "Pulso forte: puxou a carteira para cima no ano. Confira se a alta veio de fundamento ou só de um bom momento do setor."
          : "Pulso estável: oscila pouco e anda perto do lugar. É o tipo de ativo que segura a carteira quando os outros balançam.";

  return (
    <aside className="card detail" aria-label={`Detalhe de ${asset.ticker}`}>
      <div className="card-head">
        <div>
          <h2>{asset.ticker}</h2>
          <p className="muted">{asset.name} · {asset.sector}</p>
        </div>
        <button type="button" className="btn-ghost" onClick={() => selectAsset(null)}>
          Limpar seleção
        </button>
      </div>
      <dl className="detail-grid">
        <div><dt>Peso na carteira</dt><dd>{asset.weight}%</dd></div>
        <div><dt>Preço inicial (exemplo)</dt><dd>{formatBRL(first)}</dd></div>
        <div><dt>Preço atual (exemplo)</dt><dd>{formatBRL(last)}</dd></div>
        <div><dt>Retorno no ano</dt><dd className={ret !== null && ret >= 0 ? "gain" : "loss"}>{formatPct(ret)}</dd></div>
        <div><dt>Volatilidade (a.a.)</dt><dd>{formatPct(vol)}</dd></div>
        <div><dt>Maior drawdown</dt><dd>{formatPct(dd)}</dd></div>
      </dl>
      <p className="pulse-signal">
        <strong>O que o pulso diz:</strong> {pulseSignal}
      </p>
      <p className="muted small">
        Valores de exemplo (curva-tipo). Nada aqui é recomendação de compra ou venda.
      </p>
    </aside>
  );
}
