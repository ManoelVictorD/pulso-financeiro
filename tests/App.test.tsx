// App.test.tsx — smoke test: o dashboard monta e mostra as seções.
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../src/App";

describe("App", () => {
  it("renderiza título, campo 3D, gráfico, simulador e tabela", () => {
    render(<App />);
    expect(screen.getAllByText("Pulso Financeiro").length).toBeGreaterThan(0);
    expect(screen.getByText("Campo da carteira")).toBeTruthy();
    expect(screen.getByText("Gráfico de precisão")).toBeTruthy();
    expect(screen.getByText("Quanto R$ 10 mil viram?")).toBeTruthy();
    expect(screen.getByText("Carteira — ativo por ativo")).toBeTruthy();
    expect(screen.getByText("Traga a sua carteira")).toBeTruthy();
    expect(screen.getByText(/Risco —/)).toBeTruthy();
  });

  it("mostra o disclaimer de dados de exemplo", () => {
    const { container } = render(<App />);
    expect(screen.getAllByText(/dados de exemplo/i).length).toBeGreaterThan(0);
    // A frase é quebrada por um <code> no rodapé — conferir no texto total.
    expect(container.textContent).toMatch(/recomendação de investimento/i);
  });

  it("o slider de prazo começa em 60 meses", () => {
    render(<App />);
    const slider = screen.getByLabelText("Prazo em meses") as HTMLInputElement;
    expect(slider.value).toBe("60");
  });
});
