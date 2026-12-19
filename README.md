# Pulso Financeiro — sinta o risco da sua carteira

> **O pequeno investidor não sente o risco da carteira olhando extrato e planilha.**
> O dado existe, mas não "fala". Aqui a carteira vira um campo que pulsa: cada ativo é um
> aglomerado de partículas. **Quanto maior, maior o peso. Quanto mais vermelho, pior a
> performance.** Se um ativo está grande e vermelho, o risco está concentrado onde dói.

**Ao vivo:** https://manoelvictord.github.io/pulso-financeiro/

## Captura de tela

![Captura de tela da interface do projeto](tests/visual/baseline-1440.png)

## A dor (validada — 6 perguntas)

1. **Quem paga:** o pequeno investidor (pessoa física com carteira de ações, FIIs e ETFs) que
   quer entender o risco sem virar analista.
2. **Qual dor:** "eu olho o extrato e a planilha e não SINTO onde está o risco — só vejo
   números parados, e descubro o problema quando já perdi dinheiro".
3. **O que ele usa hoje:** extrato da corretora, planilha de controle, ou nada — o risco só
   aparece na fatura do prejuízo, no fim do mês.
4. **Quanto vale resolver:** uma posição concentrada num ativo que cai 40% custa milhares de
   reais; ver a concentração antes da queda vale o preço de não ter que recuperar o prejuízo.
5. **Como ele descobre o produto:** GitHub, portfólio e LinkedIn do autor.
6. **Menor entregável que prova o valor:** este dashboard — em 30 segundos o investidor vê
   qual ativo é grande demais, qual está sangrando e o quanto a carteira já caiu do pico.

## O que o projeto faz

- **Campo 3D da carteira (Three.js, WebGPU com fallback WebGL2):** 12 ativos de exemplo como
  aglomerados de partículas em órbita. Tamanho = peso na carteira, cor = performance no ano,
  pulso = intensidade da oscilação. Arraste para girar, role para zoom, clique num aglomerado
  para ver o detalhe do ativo.
- **Gráfico de precisão (ECharts):** candles diários do ativo selecionado + médias móveis de
  50 e 200 períodos, com zoom. O cruzamento preço × MM50 × MM200 mostra a tendência de curto
  e de fundo.
- **Métricas de risco:** volatilidade anualizada, maior drawdown, beta contra o BOVA11 e
  Sharpe — da carteira e do ativo selecionado, com explicação em linguagem simples do que
  cada número significa na prática.
- **Simulador de crescimento:** quanto R$ 10 mil viram? Slider de prazo (1–120 meses) +
  aporte mensal + taxa anual informada por você, com projeção composta e total investido.
  Projeção didática — nunca promessa de rentabilidade.
- **Detalhe do ativo ("o que o pulso diz"):** peso, preço, retorno, volatilidade, drawdown e
  uma leitura em linguagem simples do sinal daquele ativo na carteira.
- **Tabela acessível:** os mesmos dados do campo 3D em texto (WCAG — todo gráfico 3D precisa
  de equivalente legível), operável por teclado.
- **Importação da sua carteira por CSV:** `ticker;quantidade;preco_medio`, validado por schema
  Zod, tudo local — nada sai do seu navegador.

## Como usar

```bash
npm ci
npm run dev      # abre em http://localhost:5173
npm test         # 47 testes (vitest)
npm run lint     # ESLint
npm run build    # tsc + vite build → dist/
npm run console-check  # A39: console totalmente silencioso (Playwright headless)
```

## Dados

**Todos os preços são dados de exemplo (fictícios)**, gerados por curvas-tipo determinísticas
(modelo de um fator: retorno = drift + beta × choque do mercado + choque idiossincrático,
semente fixa por ativo — ver `src/lib/data.ts`). Nada aqui é preço real, nada é recomendação
de investimento e rentabilidade passada não garante rentabilidade futura. Para usar a sua
carteira real, importe um CSV — o arquivo é lido só no seu navegador.

## Identidade visual

Paleta própria "pulso / energia financeira": fundo ameixa profundo (`#0f0a18`), violeta
(`#a78bfa`) e rosa-pulso (`#f472b6`), verde-menta para ganho (`#34d399`) e coral para perda
(`#fb7185`). Tipografia: Sora (interface) + JetBrains Mono (números). Nunca as cores da
Armadaine e nunca paleta repetida de outro projeto do programa.

## Referências de padrão visual

Inspirações de padrão (estudadas como referência de qualidade visual, sem cópia de código
ou marca): **Aurum Singularity** e **FSELX Silicon Pulse**. Referências de engenharia:
three.js, Apache ECharts, WareTrack (padrão de dashboard 3D), OWASP CheatSheetSeries.

## Segurança

- Gitleaks (histórico completo) + secret scanning + push protection; `npm audit
  --audit-level=high` + Trivy + Semgrep (SAST com SARIF) bloqueantes no CI.
- Dependabot alerts + security updates; Actions fixadas por SHA + `actions.lock`.
- CSP via `<meta>` (sem diretiva válida só por header) + frame-buster em JS.
- Console do navegador totalmente silencioso (A39), verificado por leitura real.
- Ver `SECURITY.md` e `THREAT-MODEL.md`.
- **Canary token (A49):** tripwire de detecção — https://canarytokens.com/traffic/feedback/about/8ivc08y96u9adne0cz58krj7d/index.html — se alguém acessar essa URL, um alerta vai para o e-mail de monitoramento do mantenedor.
## Próximos passos / Roadmap

- Importação de CSV alimentando também o campo 3D e o gráfico de candles (hoje alimenta o resumo).
- Comparação da carteira com o CDI e com a inflação (IPCA) no simulador.
- Alerta de concentração: avisar quando um ativo passar de um teto de peso configurável.
- Exportação do relatório da carteira em PDF.

## Licença

MIT — ver `LICENSE`.


Matriz de camadas de testes (baseline A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).
