// PrecisionChart — gráfico de precisão do ativo selecionado (ECharts).
//
// Candles diários + médias móveis simples de 50 e 200 períodos. O ECharts
// é empacotado via npm (nada de CDN — baseline A7: nenhuma dependência
// externa sem SRI; aqui não há dependência externa no HTML).

import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import { ASSETS, priceSeries, seriesStartDate } from "../lib/data";
import { candlesFromCloses, sma } from "../lib/finance";
import { usePulseStore } from "../lib/store";

export default function PrecisionChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const selectedTicker = usePulseStore((s) => s.selectedTicker);
  const selectAsset = usePulseStore((s) => s.selectAsset);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const chart = echarts.init(el, undefined, { renderer: "canvas" });
    const asset = ASSETS.find((a) => a.ticker === selectedTicker) ?? ASSETS[0];
    const closes = priceSeries(asset);
    const candles = candlesFromCloses(closes, seriesStartDate());
    const dates = candles.map((c) => c.date);
    const ohlc = candles.map((c) => [c.open, c.close, c.low, c.high]);
    const closesForMa = candles.map((c) => c.close);
    const ma50Series = sma(closesForMa, 50);
    const ma200Series = sma(closesForMa, 200);

    chart.setOption({
      animation: false,
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "cross" },
        backgroundColor: "#221531",
        borderColor: "#3d2a55",
        textStyle: { color: "#f3eefa" },
        valueFormatter: (v: unknown) =>
          typeof v === "number" ? `R$ ${v.toFixed(2)}` : String(v ?? "—"),
      },
      legend: {
        data: ["Candles", "MM50", "MM200"],
        textStyle: { color: "#a89bb8" },
        top: 0,
      },
      grid: { left: 8, right: 56, top: 36, bottom: 28, containLabel: true },
      xAxis: {
        type: "category",
        data: dates,
        axisLine: { lineStyle: { color: "#3d2a55" } },
        axisLabel: { color: "#a89bb8", formatter: (v: string) => v.slice(5) },
      },
      yAxis: {
        type: "value",
        scale: true,
        axisLine: { show: false },
        splitLine: { lineStyle: { color: "#2a1d3d" } },
        axisLabel: { color: "#a89bb8", formatter: (v: number) => `R$ ${v.toFixed(0)}` },
      },
      dataZoom: [
        { type: "inside", start: 60, end: 100 },
        { type: "slider", start: 60, end: 100, textStyle: { color: "#a89bb8" } },
      ],
      series: [
        {
          name: "Candles",
          type: "candlestick",
          data: ohlc,
          itemStyle: {
            color: "#34d399",
            color0: "#fb7185",
            borderColor: "#34d399",
            borderColor0: "#fb7185",
          },
        },
        {
          name: "MM50",
          type: "line",
          data: ma50Series,
          showSymbol: false,
          lineStyle: { color: "#a78bfa", width: 2 },
        },
        {
          name: "MM200",
          type: "line",
          data: ma200Series,
          showSymbol: false,
          lineStyle: { color: "#f472b6", width: 2 },
        },
      ],
    });
    const onResize = () => chart.resize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      chart.dispose();
    };
  }, [selectedTicker]);

  return (
    <section className="card" aria-label="Gráfico de precisão">
      <div className="card-head">
        <div>
          <h2>Gráfico de precisão</h2>
          <p className="muted">Candles diários + médias móveis de 50 e 200 períodos (dados de exemplo)</p>
        </div>
        <label className="field-inline">
          Ativo
          <select
            value={selectedTicker ?? ASSETS[0].ticker}
            onChange={(e) => selectAsset(e.target.value)}
            aria-label="Ativo do gráfico"
          >
            {ASSETS.map((a) => (
              <option key={a.ticker} value={a.ticker}>
                {a.ticker} — {a.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div ref={chartRef} className="chart" role="img" aria-label={`Candles de ${selectedTicker ?? ""} com MM50 e MM200`} />
      <p className="muted small">
        Leia o cruzamento: quando o preço cruza a MM50 para cima, a tendência de curto prazo ganha força;
        a MM200 é a tendência de fundo. Nada aqui é recomendação de investimento.
      </p>
    </section>
  );
}
