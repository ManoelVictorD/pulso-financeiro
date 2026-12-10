// App — Pulso Financeiro.
//
// Layout: cabeçalho (identidade + KPIs da carteira) → campo 3D + detalhe
// do ativo → gráfico de precisão → simulador de crescimento → tabela da
// carteira → importação por CSV → rodapé com honestidade sobre os dados.
//
// Dor que resolve (validação das 6 perguntas em docs/architecture.md):
// o pequeno investidor não SENTE o risco olhando extrato e planilha —
// aqui a carteira vira um campo que pulsa, e o risco vira tamanho, cor
// e movimento, não só número.

import { ASSETS, priceSeries } from "./lib/data";
import { formatBRL, formatPct, maxDrawdown, totalReturn } from "./lib/finance";
import { usePulseStore } from "./lib/store";
import AssetDetail from "./components/AssetDetail";
import AssetTable from "./components/AssetTable";
import GrowthPanel from "./components/GrowthPanel";
import ImportCsv from "./components/ImportCsv";
import PrecisionChart from "./components/PrecisionChart";
import PulseScene from "./components/PulseScene";
import RiskPanel from "./components/RiskPanel";

function portfolioSeries(): number[] {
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
}

export default function App() {
  const sceneMode = usePulseStore((s) => s.sceneMode);
  const setSceneMode = usePulseStore((s) => s.setSceneMode);
  const series = portfolioSeries();
  const pRet = totalReturn(series);
  const pDd = maxDrawdown(series);
  const last = series[series.length - 1];

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-text">
          <p className="eyebrow">BI &amp; Dashboards · dados de exemplo</p>
          <h1>
            Pulso Financeiro
            <span className="hero-sub">sinta o risco da sua carteira</span>
          </h1>
          <p className="hero-desc">
            Extrato e planilha não mostram o risco — mostram números parados. Aqui a carteira vira um
            campo vivo: cada ativo é um aglomerado de partículas. <strong>Quanto maior, maior o peso.
            Quanto mais vermelho, pior a performance.</strong> Se um ativo está grande e vermelho, o
            risco está concentrado onde dói.
          </p>
          <div className="seg" role="group" aria-label="O que o tamanho do aglomerado representa">
            <button
              type="button"
              className={sceneMode === "peso" ? "seg-active" : ""}
              aria-pressed={sceneMode === "peso"}
              onClick={() => setSceneMode("peso")}
            >
              Tamanho = peso
            </button>
            <button
              type="button"
              className={sceneMode === "performance" ? "seg-active" : ""}
              aria-pressed={sceneMode === "performance"}
              onClick={() => setSceneMode("performance")}
            >
              Tamanho = performance
            </button>
          </div>
        </div>
        <div className="hero-kpis" aria-label="Resumo da carteira de exemplo">
          <div className="kpi">
            <span className="kpi-label">Valor da carteira (exemplo)</span>
            <strong>{formatBRL(last * 1000)}</strong>
            <span className="muted small">índice 100 → {last.toFixed(1)}</span>
          </div>
          <div className="kpi">
            <span className="kpi-label">Retorno no ano</span>
            <strong className={pRet !== null && pRet >= 0 ? "gain" : "loss"}>{formatPct(pRet)}</strong>
            <span className="muted small">carteira ponderada</span>
          </div>
          <div className="kpi">
            <span className="kpi-label">Maior drawdown</span>
            <strong>{formatPct(pDd)}</strong>
            <span className="muted small">maior queda do pico</span>
          </div>
          <div className="kpi">
            <span className="kpi-label">Ativos</span>
            <strong>{ASSETS.length}</strong>
            <span className="muted small">12 curvas-tipo</span>
          </div>
        </div>
      </header>

      <main>
        <div className="grid-scene">
          <PulseScene />
          <AssetDetail />
        </div>
        <RiskPanel />
        <PrecisionChart />
        <GrowthPanel />
        <AssetTable />
        <ImportCsv />
      </main>

      <footer className="footer">
        <p>
          <strong>Pulso Financeiro</strong> — dashboard de exemplo, 100% local: nenhum dado sai do seu
          navegador, não há conta, servidor, cookie nem rastreador. Os preços são curvas-tipo
          determinísticas (dados fictícios, ver <code>src/lib/data.ts</code>); nada aqui é recomendação
          de investimento. Rentabilidade passada não garante rentabilidade futura.
        </p>
        <p className="muted small">
          Inspirado no padrão visual de dashboards 3D de mercado (Aurum Singularity, FSELX Silicon
          Pulse) — referência de padrão, sem cópia de código ou marca. Código aberto (MIT).
        </p>
      </footer>
    </div>
  );
}
