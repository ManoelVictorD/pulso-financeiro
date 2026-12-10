// GrowthPanel — simulador de crescimento de R$ 10 mil.
//
// Slider de prazo (1–120 meses) + aporte mensal + taxa anual informada
// pelo usuário. O gráfico é a projeção composta; o texto deixa claro que
// é PROJEÇÃO didática, não promessa de rentabilidade — rentabilidade
// passada não garante rentabilidade futura.

import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import { formatBRL, growthSeries } from "../lib/finance";
import { usePulseStore } from "../lib/store";

const INITIAL = 10_000;

export default function GrowthPanel() {
  const chartRef = useRef<HTMLDivElement>(null);
  const months = usePulseStore((s) => s.growthMonths);
  const monthly = usePulseStore((s) => s.growthMonthly);
  const rate = usePulseStore((s) => s.growthRate);
  const setMonths = usePulseStore((s) => s.setGrowthMonths);
  const setMonthly = usePulseStore((s) => s.setGrowthMonthly);
  const setRate = usePulseStore((s) => s.setGrowthRate);

  const series = growthSeries(INITIAL, monthly, rate, months);
  const finalValue = series.length > 0 ? series[series.length - 1].value : INITIAL;
  const invested = INITIAL + monthly * months;
  const gain = finalValue - invested;

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const chart = echarts.init(el, undefined, { renderer: "canvas" });
    chart.setOption({
      animation: false,
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        backgroundColor: "#221531",
        borderColor: "#3d2a55",
        textStyle: { color: "#f3eefa" },
        valueFormatter: (v: unknown) =>
          typeof v === "number" ? formatBRL(v) : String(v ?? "—"),
      },
      grid: { left: 8, right: 56, top: 12, bottom: 28, containLabel: true },
      xAxis: {
        type: "category",
        data: series.map((p) => `${p.month}m`),
        axisLine: { lineStyle: { color: "#3d2a55" } },
        axisLabel: { color: "#a89bb8" },
      },
      yAxis: {
        type: "value",
        splitLine: { lineStyle: { color: "#2a1d3d" } },
        axisLabel: { color: "#a89bb8", formatter: (v: number) => `R$ ${(v / 1000).toFixed(0)}k` },
      },
      series: [
        {
          name: "Patrimônio",
          type: "line",
          data: series.map((p) => Number(p.value.toFixed(2))),
          showSymbol: false,
          lineStyle: { color: "#f472b6", width: 3 },
          areaStyle: { color: "rgba(244,114,182,0.16)" },
        },
        {
          name: "Total investido",
          type: "line",
          data: series.map((p) => Number((INITIAL + monthly * p.month).toFixed(2))),
          showSymbol: false,
          lineStyle: { color: "#a78bfa", width: 2, type: "dashed" },
        },
      ],
    });
    const onResize = () => chart.resize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      chart.dispose();
    };
  }, [series, monthly]);

  return (
    <section className="card" aria-label="Simulador de crescimento">
      <div className="card-head">
        <div>
          <h2>Quanto R$ 10 mil viram?</h2>
          <p className="muted">Arraste o prazo e veja o crescimento com juros compostos</p>
        </div>
        <div className="growth-result" aria-live="polite">
          <span className="muted small">Em {months} meses</span>
          <strong>{formatBRL(finalValue)}</strong>
          <span className={gain >= 0 ? "gain" : "loss"}>
            {gain >= 0 ? "+" : ""}
            {formatBRL(gain)} de rendimento
          </span>
        </div>
      </div>

      <div className="sliders">
        <label>
          Prazo: <strong>{months} meses</strong> ({Math.floor(months / 12)} anos e {months % 12} meses)
          <input
            type="range"
            min={1}
            max={120}
            step={1}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            aria-label="Prazo em meses"
          />
        </label>
        <label>
          Aporte mensal: <strong>{formatBRL(monthly)}</strong>
          <input
            type="range"
            min={0}
            max={5000}
            step={50}
            value={monthly}
            onChange={(e) => setMonthly(Number(e.target.value))}
            aria-label="Aporte mensal em reais"
          />
        </label>
        <label>
          Taxa anual da projeção: <strong>{(rate * 100).toFixed(2).replace(".", ",")}% a.a.</strong>
          <input
            type="range"
            min={0}
            max={0.3}
            step={0.0025}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            aria-label="Taxa anual da projeção"
          />
        </label>
      </div>

      <div ref={chartRef} className="chart chart-short" role="img" aria-label="Gráfico de crescimento do investimento ao longo do tempo" />
      <p className="muted small">
        Projeção didática com taxa fixa de {(rate * 100).toFixed(2).replace(".", ",")}% a.a. — o padrão é o
        CDI (13,75% a.a., valor de exemplo). Investimento real oscila; rentabilidade passada não garante
        rentabilidade futura. Total investido no período: {formatBRL(invested)}.
      </p>
    </section>
  );
}
