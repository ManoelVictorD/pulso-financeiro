// store.ts — estado global do Pulso Financeiro (Zustand, sem persistência).
//
// Nada aqui sai do navegador: não há conta, servidor ou rede. O estado
// guarda só a seleção do usuário e a carteira importada por CSV.

import { create } from "zustand";
import type { CsvRow } from "./csv";

export type SceneMode = "peso" | "performance";
export type RiskView = "volatilidade" | "drawdown" | "beta";

interface PulseState {
  selectedTicker: string | null;
  sceneMode: SceneMode;
  riskView: RiskView;
  /** Meses do simulador de crescimento (1–120). */
  growthMonths: number;
  /** Aporte mensal do simulador, em R$. */
  growthMonthly: number;
  /** Taxa anual usada na projeção (informada pelo usuário, padrão = CDI 13,75%). */
  growthRate: number;
  /** Carteira importada por CSV (null = carteira de exemplo). */
  imported: CsvRow[] | null;
  selectAsset: (ticker: string | null) => void;
  setSceneMode: (mode: SceneMode) => void;
  setRiskView: (view: RiskView) => void;
  setGrowthMonths: (months: number) => void;
  setGrowthMonthly: (value: number) => void;
  setGrowthRate: (rate: number) => void;
  setImported: (rows: CsvRow[] | null) => void;
}

export const usePulseStore = create<PulseState>()((set) => ({
  selectedTicker: "PETR4",
  sceneMode: "peso",
  riskView: "volatilidade",
  growthMonths: 60,
  growthMonthly: 500,
  growthRate: 0.1375,
  imported: null,
  selectAsset: (selectedTicker) => set({ selectedTicker }),
  setSceneMode: (sceneMode) => set({ sceneMode }),
  setRiskView: (riskView) => set({ riskView }),
  setGrowthMonths: (growthMonths) =>
    set({ growthMonths: Math.min(120, Math.max(1, Math.round(growthMonths) || 1)) }),
  setGrowthMonthly: (growthMonthly) =>
    set({ growthMonthly: Math.min(100000, Math.max(0, growthMonthly || 0)) }),
  setGrowthRate: (growthRate) =>
    set({ growthRate: Math.min(1, Math.max(-0.5, growthRate || 0)) }),
  setImported: (imported) => set({ imported }),
}));
