# Arquitetura — Pulso Financeiro

## Visão geral

Site estático (React + Vite + Three.js + ECharts) publicado no GitHub Pages. Não há
back-end, banco, conta ou API: todo o dado é gerado localmente por curvas-tipo
documentadas (ou importado por CSV, também local) e todo o estado vive num store
Zustand no navegador.

```
┌─────────────────────────────────────────────────────────────────┐
│  index.html (CSP via meta, favicon próprio)                     │
│  src/main.tsx (frame-buster + React root)                       │
├─────────────────────────────────────────────────────────────────┤
│  src/App.tsx        — layout, KPIs da carteira, seções          │
│  src/components/                                                │
│    PulseScene.tsx   — Three.js: campo de partículas, WebGPU →   │
│                       WebGL2 → fallback gracioso, clique       │
│    PrecisionChart.tsx — ECharts: candles + MM50/MM200          │
│    RiskPanel.tsx    — volatilidade, drawdown, beta, Sharpe      │
│    GrowthPanel.tsx  — ECharts: crescimento de R$ 10 mil        │
│    AssetDetail.tsx  — detalhe do ativo ("o que o pulso diz")   │
│    AssetTable.tsx   — tabela acessível (mesmos dados do 3D)     │
│    ImportCsv.tsx    — FileReader + parser Zod (tudo local)      │
├─────────────────────────────────────────────────────────────────┤
│  src/lib/                                                       │
│    finance.ts — matemática pura: retorno, vol, drawdown, beta,  │
│                 SMA, CAGR, Sharpe, crescimento, candles        │
│    data.ts    — dados de exemplo: 12 curvas-tipo (modelo de    │
│                 um fator, semente fixa) + benchmark BOVA11     │
│    csv.ts     — parser de CSV com schema Zod e limites          │
│    store.ts   — Zustand: seleção, modo, métrica, simulador      │
└─────────────────────────────────────────────────────────────────┘
```

## Decisões (ADRs)

1. **Three.js puro, sem react-three-fiber.** Menos dependência, controle total do loop,
   do dispose e do fallback. Um `THREE.Points` por ativo (12 draw calls) em vez de um
   único buffer — o tamanho da partícula é por ativo (peso) e o pulso é por material.
2. **WebGPU tentado de verdade, com guarda de software.** O `WebGPURenderer` só é
   instanciado quando `navigator.gpu` existe E a renderização não é por software
   (SwiftShader/llvmpipe detectado via `WEBGL_debug_renderer_info`). Motivo: em
   ambiente sem GPU, `requestAdapter()` faz o navegador registrar "No available
   adapters." no console — e o console tem que ficar totalmente silencioso (A39).
   Sem GPU real, o caminho é direto o fallback WebGL2, que é o testado no headless.
3. **Modelo de um fator nas curvas-tipo.** Sem fator comum, séries independentes dariam
   beta ≈ 0 para todo ativo — um número enganoso no painel de risco. Com o fator, os
   betas medidos ficam próximos dos declarados (testado em `tests/data.test.ts`).
   O BOVA11 tem vol idiossincrática quase zero para não atenuar os betas medidos.
4. **ECharts empacotado via npm, nunca por CDN.** Baseline A7: nenhuma dependência
   externa no HTML (sem SRI para gerenciar). No jsdom o ECharts é mockado no setup de
   testes; o gráfico real é verificado no navegador (console-check).
5. **Fontes empacotadas, `assetsInlineLimit: 0`.** O Vite embutia subconjuntos pequenos
   de fonte como `data:` URI — e o CSP (`font-src 'self'`) bloqueava, gerando erro no
   console. Com limite 0, toda fonte sai como arquivo em `dist/assets/`.
6. **Frame-buster em JS embutido, nunca inline no HTML.** Script inline viola o CSP
   (`script-src 'self'`) e gera erro no console. A diretiva `frame-ancestors` não vai
   para a `<meta>` (só vale por header).
7. **CSV 100% local.** FileReader + Zod + limites (200 KB, 200 linhas). Nenhum byte sai
   do navegador; linha inválida é ignorada com mensagem genérica.

## Validação da dor (6 perguntas — conhecimento-engenharia §8)

1. Quem paga: pequeno investidor, pessoa física.
2. Qual dor: não sente o risco olhando extrato/planilha.
3. O que usa hoje: extrato da corretora e planilha (ou nada).
4. Quanto vale: evitar perda por concentração não percebida.
5. Como descobre: GitHub/portfólio/LinkedIn do autor.
6. Menor entregável que prova o valor: este dashboard — em 30 s o investidor vê o
   ativo grande-e-vermelho e o drawdown da carteira.

## Testes

- `tests/finance.test.ts` — matemática (retorno, vol, drawdown, beta, SMA, CAGR,
  Sharpe, crescimento, candles).
- `tests/data.test.ts` — determinismo, pesos somam 100, betas medidos ≈ declarados.
- `tests/csv.test.ts` — parser (separadores, formato brasileiro, duplicata, inválidos).
- `tests/adversario.test.ts` — A21: CSV hostil, séries hostis, crescimento absurdo.
- `tests/App.test.tsx` — smoke: seções, disclaimer, slider inicial.
- `scripts/console-check.mjs` — A39: console silencioso com cena 3D montada e interação.
