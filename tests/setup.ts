import "@testing-library/jest-dom";
import { vi } from "vitest";

// O ECharts (zrender) precisa de canvas 2D real — o jsdom devolve
// getContext("2d") = null e o setOption quebra. O gráfico de verdade é
// verificado no navegador (scripts/console-check.mjs, A39); aqui o mock
// só impede o crash do ambiente de teste, sem esconder lógica do app:
// setOption continua sendo chamado com a option completa (o teste de
// App verifica as seções; os dados do gráfico são testados em
// finance.test.ts / data.test.ts).
vi.mock("echarts", () => ({
  init: () => ({
    setOption: vi.fn(),
    resize: vi.fn(),
    dispose: vi.fn(),
  }),
}));
