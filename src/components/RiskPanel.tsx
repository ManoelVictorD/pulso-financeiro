// RiskPanel — métricas de risco da carteira e do ativo selecionado.
//
// Volatilidade anualizada, maior drawdown, beta contra o BOVA11 e Sharpe.
// Tudo calculado sobre as curvas-tipo de exemplo (data.ts) — o painel
// mostra o MÉTODO, não uma recomendação. Números nulos viram "—".

import { ASSETS, BENCHMARK_TICKER, priceSeries } from "../lib/data";
import {
  annualizedVolatility,
  beta,
  formatPct,
  maxDrawdown,
  sharpe,
  totalReturn,
} from "../lib/finance";
import { usePulseStore } from "../lib/store";

function Metric({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="metric">
      <span className="metric-label">{label}</span>
      <strong className="metric-value">{value}</strong>
      <span className="metric-hint">{hint}</span>
    </div>
  );
}

export default function RiskPanel() {
  const selectedTicker = usePulseStore((s) => s.selectedTicker);
  const riskView = usePulseStore((s) => s.riskView);
  const setRiskView = usePulseStore((s) => s.setRiskView);
  const asset = ASSETS.find((a) => a.ticker === selectedTicker) ?? ASSETS[0];
  const bench = ASSETS.find((a) => a.ticker === BENCHMARK_TICKER) ?? ASSETS[0];
  const series = priceSeries(asset);
  const benchSeries = priceSeries(bench);

  // Carteira: série ponderada pelos pesos (rebalanceada diariamente).
  const portfolioSeries = (() => {
    const all = ASSETS.map((a) => priceSeries(a));
    const out: number[] = [];
    for (let i = 0; i < all[0].length; i++) {
      let v = 0;
      for (let j = 0; j < ASSETS.length; j++) {
        v += (ASSETS[j].weight / 100) * (all[j][i] / all[j][0]);
      }
      out.push(v * 100);
    }
    return out;
  })();

  const vol = annualizedVolatility(series);
  const dd = maxDrawdown(series);
  const b = beta(series, benchSeries);
  const sh = sharpe(series);
  const ret = totalReturn(series);
  const pVol = annualizedVolatility(portfolioSeries);
  const pDd = maxDrawdown(portfolioSeries);
  const pRet = totalReturn(portfolioSeries);
  const pBeta = beta(portfolioSeries, benchSeries);

  const highlight = riskView === "volatilidade" ? pVol : riskView === "drawdown" ? pDd : pBeta;

  return (
    <section className="card" aria-label="Métricas de risco">
      <div className="card-head">
        <div>
          <h2>Risco — {asset.ticker}</h2>
          <p className="muted">
            {asset.name} · {asset.sector} · peso {asset.weight}% na carteira de exemplo
          </p>
        </div>
        <div className="seg" role="group" aria-label="Métrica em destaque na carteira">
          {(["volatilidade", "drawdown", "beta"] as const).map((v) => (
            <button
              key={v}
              type="button"
              className={riskView === v ? "seg-active" : ""}
              aria-pressed={riskView === v}
              onClick={() => setRiskView(v)}
            >
              {v === "volatilidade" ? "Volatilidade" : v === "drawdown" ? "Drawdown" : "Beta"}
            </button>
          ))}
        </div>
      </div>

      <div className="metrics">
        <Metric label="Retorno no ano" value={formatPct(ret)} hint="último / primeiro preço − 1" />
        <Metric label="Volatilidade (a.a.)" value={formatPct(vol)} hint="desvio-padrão diário × √252" />
        <Metric label="Maior drawdown" value={formatPct(dd)} hint="maior queda do pico ao vale" />
        <Metric label="Beta vs BOVA11" value={b === null ? "—" : b.toFixed(2)} hint="1,00 = anda com o índice" />
        <Metric label="Sharpe (a.a.)" value={sh === null ? "—" : sh.toFixed(2)} hint="retorno por unidade de risco" />
      </div>

      <div className="portfolio-strip">
        <span>
          Carteira de exemplo — retorno no ano <strong>{formatPct(pRet)}</strong>
        </span>
        <span>
          volatilidade <strong>{formatPct(pVol)}</strong>
        </span>
        <span>
          drawdown <strong>{formatPct(pDd)}</strong>
        </span>
        <span>
          beta <strong>{pBeta === null ? "—" : pBeta.toFixed(2)}</strong>
        </span>
        <span className="muted">
          Destaque: {riskView} ={" "}
          <strong>{riskView === "beta" ? (highlight === null ? "—" : (highlight as number).toFixed(2)) : formatPct(highlight as number | null)}</strong>
        </span>
      </div>
      <p className="muted small">
        Volatilidade alta não é "ruim" sozinha — é o preço da oscilação. Drawdown é o que dói: quanto a
        carteira já caiu do pico. Beta acima de 1 amplifica o índice, para cima e para baixo.
      </p>
    </section>
  );
}
