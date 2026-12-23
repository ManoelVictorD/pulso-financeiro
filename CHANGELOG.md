# Changelog — Pulso Financeiro

## [Não lançado]

### Adicionado
- Qualidade adaptativa por GPU medida (A169, 2026-12-23): tier define antialias, pixelRatio, particulas e uso de WebGPU, com benchmark de frame time, movimento reduzido estatico e fallback visivel sem WebGL.
- Elevações ESP-01–21 aplicadas (2026-12-18): molde universal de especialistas, catálogo de boas práticas por disciplina, release fechada com SBOM/atestação, acessibilidade de teclado e transversal de repositório.

## 1.0.0 — 2026-12-10

- Lançamento: campo 3D da carteira (Three.js, WebGPU com fallback WebGL2 real),
  gráfico de precisão com candles + MM50/MM200 (ECharts), métricas de risco
  (volatilidade, drawdown, beta, Sharpe), simulador de crescimento de R$ 10 mil,
  detalhe do ativo, tabela acessível e importação de CSV local.
- 47 testes passando; lint e typecheck verdes; build verde.
- Console do navegador totalmente silencioso (A39), verificado por leitura real.
- Baseline de segurança v2.6 aplicada desde o nascimento (CI, Gitleaks, Trivy,
  Semgrep + SARIF, Dependabot, actions.lock, zizmor, Scorecard, uptime).
