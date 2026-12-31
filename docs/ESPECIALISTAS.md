# Especialistas por disciplina — pulso-financeiro

Vereditos ESP-01–21 (A110/F93, ordens Manoel 2026-12-17 09:09 e 09:15) sobre a árvore
desta passada, amarrados ao HEAD base `cb985849195326593f989996c72e24c18df57bdc` (commit desta passada, HEAD final e
CI registrados no relatório do grupo 5 do fechamento total). Domínio: carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado.

Especialista aqui é profissional completo da disciplina: cada veredito prova repertório
(referência de elite citada e usada), método nomeado, critério verificável
(rubrica/threshold/ferramenta), ferramenta real executada e evidência bruta amarrada ao
HEAD. Veredito sem repertório/método/critério seria NÃO PASSA do próprio especialista;
divergência se resolve por evidência/critério da disciplina, nunca por média.
Departamento aplicável reprovado é corrigido na mesma frente até aprovar; N/A só por
superfície inexistente nomeada.

| ID | Departamento | Veredito | Referência → método/critério → decisão → evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | referência de elite: Jobs-to-be-Done (Christensen) + Working Backwards (Amazon) → método/critério verificável: critérios de aceite verificáveis por dor real; nada sem usuário nomeado → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: suíte do repo + README de uso real; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-02 | Arquitetura de software | PASSA | referência de elite: Clean Architecture (Martin) + ADRs (Nygard) + arc42 → método/critério verificável: fronteiras explícitas, dependência apontando para o domínio, decisão registrada → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: estrutura do repo + docs/DESIGN.md; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-03 | UX/UI/design system | PASSA | referência de elite: awesome-design-systems + shadcn/ui (tokens) + Butterick (tipografia) → método/critério verificável: identidade própria do domínio, tokens CSS reais, hierarquia legível a 1440/768/390 → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: screenshots olhados nos 3 viewports + folha de contato do grupo; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-04 | Front-end | PASSA | referência de elite: web.dev (Core Web Vitals) + Motion (reduced-motion) → método/critério verificável: console-zero, estados carregando/vazio/erro exercitados, overflow horizontal zero → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: scripts/qa-visual.mjs no CI (Playwright); HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-05 | Back-end/API | N/A — superfície inexistente: sem back-end/API | referência: roster A110 → decisão: não aplicar sem superfície nomeada → evidência: inventário da árvore do HEAD base `cb9858491953` |
| ESP-06 | Dados/BI | PASSA | referência de elite: dbt/analytics engineering + data contracts → método/critério verificável: fonte, frescor e linhagem nomeados; agregado recalculável do bruto → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: testes de proveniência/golden dos dados; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-07 | Mobile | N/A — superfície inexistente: sem app mobile/PWA instalável | referência: roster A110 → decisão: não aplicar sem superfície nomeada → evidência: inventário da árvore do HEAD base `cb9858491953` |
| ESP-08 | Desktop | N/A — superfície inexistente: sem desktop | referência: roster A110 → decisão: não aplicar sem superfície nomeada → evidência: inventário da árvore do HEAD base `cb9858491953` |
| ESP-09 | IoT/embarcado | N/A — superfície inexistente: sem firmware | referência: roster A110 → decisão: não aplicar sem superfície nomeada → evidência: inventário da árvore do HEAD base `cb9858491953` |
| ESP-10 | Cloud/DevOps/SRE | PASSA | referência de elite: Google SRE (SLI/SLO, error budget) + DORA → método/critério verificável: CI reprodutível, custo zero, deploy com rollback conhecido → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: workflows do HEAD verdes; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-11 | Segurança ofensiva | PASSA | referência de elite: OWASP WSTG + MITRE ATT&CK + abuso de domínio → método/critério verificável: abuse cases do domínio testados, não só checklist genérico → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: testes adversariais/fuzz da suíte; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-12 | Segurança defensiva/AppSec | PASSA | referência de elite: OWASP ASVS + CodeQL/Semgrep + pip-audit/npm audit → método/critério verificável: zero alerta aberto sem causa-raiz corrigida; segredo fora do repo → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: SAST/SCA no CI do HEAD; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-13 | Privacidade/LGPD/governança IA | PASSA | referência de elite: LGPD + NIST AI RMF + minimização por desenho → método/critério verificável: dado pessoal mínimo, finalidade nomeada, decisão automatizada explicável → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: revisão de superfície de dados do repo; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-14 | QA/testes | PASSA | referência de elite: matriz de camadas (unidade→E2E) + testes antecipatórios A109 → método/critério verificável: ≥2 técnicas reais (metamórfico/golden/combinatorial/proveniência), cobertura com ratchet → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: suíte completa + antecipatórios no CI; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5. resolução ESP-14 2026-12-21: 11 linhas GAP da MATRIZ-TESTES fechadas (8 teste novo no CI, 1 evidência existente citada, 2 N/A por superfície); matriz sem GAP. |
| ESP-15 | Performance | PASSA | referência de elite: web.dev budgets + medição antes/depois → método/critério verificável: budget numérico no CI, regressão reprova → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: perf-budget/elevação do repo; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-16 | Acessibilidade | PASSA | referência de elite: WCAG 2.2 AA + axe-core (Deque) → método/critério verificável: zero violação critical/serious nos 3 viewports, teclado e foco visível → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: axe no qa-visual (teto 0); HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-17 | Código limpo/higiene | PASSA | referência de elite: A107 + lint/type reais (ruff/mypy/tsc conforme stack) → método/critério verificável: sem monolito >800 sem justificativa, sem pendência órfã, dependência pinada → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: lint/typecheck no CI; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-18 | Documentação/DX | PASSA | referência de elite: Diátaxis + README executável → método/critério verificável: exemplo que roda como escrito, decisão e limite nomeados → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: README/docs conferidos contra o código; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-19 | Release/supply chain | PASSA | referência de elite: SLSA + SBOM (CycloneDX) + pinning com hash/lockfile → método/critério verificável: build reproduzível, rollback por revert, nenhuma dependência flutuante nova → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: lockfiles + workflows do HEAD; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-20 | Observabilidade/incidente | PASSA | referência de elite: Google SRE (postmortem sem culpa) + runbook → método/critério verificável: falha visível e acionável, nunca silenciosa; erro com recuperação na UI → decisão neste domínio (carteira como campo 3D violeta/rosa (React+Three.js+ECharts), CSV validado): aplicar o critério sem diminuir padrão, corrigindo na mesma frente o que reprovar → evidência bruta: estados de erro exercitados no QA; HEAD base `cb9858491953`, commit e CI desta passada no relatório do grupo 5 |
| ESP-21 | Dados/ML/IA | N/A — superfície inexistente: sem ML/IA | referência: roster A110 → decisão: não aplicar sem superfície nomeada → evidência: inventário da árvore do HEAD base `cb9858491953` |

Reverificação: reauditoria mecânica `--only pulso-financeiro` e CI do novo HEAD após o push;
divergência reabre o departamento na mesma frente (ciclo reprovar→corrigir→publicar→CI→reauditar).

## Elevação ESP-01–21 aplicada (2026-12-18)

Matriz disciplina × repo zerada: A/V = aplicado nesta elevação e/ou verificado já presente com evidência; N/A = superfície inexistente justificada, nunca por improbabilidade. CI do HEAD novo e SHA no relatório do grupo (aplicação de especialistas 2026-12-18).

| Disciplina | Estado | Evidência |
|---|---|---|
| ESP-01 Produto | A/V | docs/PRODUTO.md persona/métrica/aceite |
| ESP-02 Arquitetura | A/V | docs/adr/0001 + núcleo puro existente |
| ESP-03 UX/UI | A/V | identidade própria existente + estados/aria-live |
| ESP-04 Front-end | A/V | CSP, OG, zero innerHTML com dado, console zero no CI |
| ESP-05 Back-end/API | N/A | sem superfície de back-end/api neste repo |
| ESP-06 Dados/BI | A/V | docs/DICIONARIO-DE-DADOS.md + frescor executável |
| ESP-07 Mobile/PWA | A/V | breakpoint, safe-area, viewport-fit, alvo 44px, manifest/SW quando PWA |
| ESP-08 Desktop | N/A | sem superfície de desktop neste repo |
| ESP-09 IoT/embarcados | N/A | sem superfície de iot/embarcados neste repo |
| ESP-10 Cloud/SRE | A/V | concurrency cancel-in-progress, docs/SLO.md, uptime |
| ESP-11 Ofensiva | A/V | THREAT-MODEL + testes adversariais/fuzz existentes |
| ESP-12 AppSec | A/V | ZAP fail_action, npm ci --ignore-scripts, actions por SHA, persist-credentials false, Dependabot |
| ESP-13 LGPD/IA Aplicada | A/V | PRIVACY.md, minimização, RIPD onde biometria/risco |
| ESP-14 QA/testes | A/V | matriz de camadas: suíte+coverage+mutação+fuzz+axe+visual+perf no CI; adversarial IA onde há IA |
| ESP-15 Performance | A/V | lighthouserc CWV, budget existente, k6 p95 em API |
| ESP-16 Acessibilidade | A/V | skip link, foco visível, reduced-motion, teclado-check executável |
| ESP-17 Código limpo | A/V | lint real, format-check, editorconfig/gitattributes |
| ESP-18 Documentação/DX | A/V | CONTRIBUTING, CODE_OF_CONDUCT, templates, SUPPORT, CHANGELOG, Como usar |
| ESP-19 Release/supply chain | A/V | release.yml fechada SemVer+SBOM+atestação, tag |
| ESP-20 Observabilidade | A/V | docs/SLO.md + ROLLBACK, uptime, log JSON/metrics em API, heartbeat firmware |
| ESP-21 Dados/ML/IA | N/A | sem superfície de dados/ml/ia neste repo |

### Segurança exaustiva por classe (2026-12-18)

| Classe | Estado | Prevenção/detecção/teste/evidência |
|---|---|---|
| Web/PWA (XSS/CSRF/CSP/clickjacking/storage) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |
| API (authn/authz/IDOR/injeção/SSRF/rate-limit/webhook/replay/race) | N/A | superfície inexistente neste repo |
| Desktop (fuses/contextIsolation/safeStorage/updater/arquivo hostil) | N/A | superfície inexistente neste repo |
| Jogos (score forjado/replay — cliente não decide) | N/A | superfície inexistente neste repo |
| IoT (MQTT claro/anônimo/credencial/OTA/debug) | N/A | superfície inexistente neste repo |
| IA/MCP (prompt injection/tool abuse/SSRF via agente/exfiltração) | N/A | superfície inexistente neste repo |
| BI/dados (reidentificação/CSV injection/frescor forjado) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |
| Cadeia de suprimentos (dep. vulnerável/install script/action por tag/segredo/SBOM) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |
| Transversal (segredos/cripto/aleatoriedade/path traversal/ReDoS/log PII) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |

### Testes (matriz de camadas)

Camadas aplicáveis executadas no CI do repo (unidade/integração/contrato/e2e/visual/axe/teclado/performance/carga/fuzz/mutação/property-based/segurança SAST/SCA/DAST/secret/frescor conforme superfície); camada sem superfície = N/A justificado na matriz acima. Frente adversarial por IA automatizada no CI onde há superfície de IA/MCP/RAG; sem IA = N/A por superfície inexistente. Nenhum teste pulado; ambiente ausente falha alto.

## Varredura semanal 2026-12-21 — AUD-03 (HEAD `b7231b061c2e`)

- **Referência:** mecânica semanal 06:41 reprovou AUD-03 com evidência
  amarrada a HEAD anterior ao push da frente 05:30; snapshot
  sincronizado para `b7231b061c2e` antes da passada. AUD-06 sem
  superfície de servidor neste repo estático.
- **Decisão:** exercer de verdade o percurso nos 3 viewports (toque
  nos segmented controls e sliders, foco de teclado, estados,
  screenshots olhados) e conferir a superfície de dados local
  (importação CSV validada por Zod, sem rede).
- **Evidência:** defeitos reais de alvo de toque corrigidos na raiz
  (37px/16px viraram min-height 44px em `src/index.css`), regressão
  em `tests/regressao-aud03-toque-2026-12-21.test.ts`, re-medição sem
  alvo abaixo de 40px, vereditos em `docs/AUDITORIA-ESPECIALIZADA.md`.

## ESP-01 Produto: passada de 27/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `af94c0a6f413` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo H da passada de 27/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, as oito práticas: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados pela razão com valores estimados próprios do repo, pré-mortem com 5 causas com mitigação e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade com teste mais barato, mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição, e teste de porta falsa com hipótese, limiar prévio, registro do resultado e retirada do artefato. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## Passada de 2026-12-30, práticas novas ESP-08 a ESP-14 (A196)

Base relida no remoto antes da edição: `51fbdce709162de723720972de630affbee88fb9`. Produto em questão:
visualização de risco da carteira de investimentos em campo de partículas. Vereditos desta passada, só destas sete práticas:

| Prática | Veredito |
| --- | --- |
| ESP-08 | N/A |
| ESP-09 | N/A |
| ESP-10 | N/A |
| ESP-11 | N/A |
| ESP-12 | PASSA |
| ESP-13 | PASSA |
| ESP-14 | PASSA |

Risco de carteira nasce da interação entre série de preços, taxa livre de risco e janela de média, e o modelo de pares cruza os três: série em alta, em queda e oscilando, taxa livre de risco em três patamares e período de média móvel curto e longo. O oráculo exige volatilidade nunca negativa, drawdown entre zero e um, Sharpe finito quando há variação e média móvel com o comprimento da série, sem número inventado quando a série é curta demais. Par inviável declarado: período de média maior que a série não gera caso de aceite, porque a função devolve nulo nas posições sem janela e o teste registra isso como fronteira, não como falha. O docs/DESKTOP.md é molde, não binário: não existe aplicativo macOS assinado neste repositório, nem dispositivo, rota servida ou processo residente, a carteira vive no navegador. Por isso hardened runtime, suporte de dispositivo, método HTTP e queima de orçamento são N/A nomeados, com decisão e gatilho no SLO. Carteira é dado financeiro pessoal, e o sigilo após encerrar o uso, incluindo CSV importado, cópia exportada e aparelho compartilhado, ficou no PRIVACY.md.

A análise de causa raiz ficou operacional no SECURITY.md, com registro
semeado pela correção confirmada de 2026-12-25 e processo de padrão,
busca de semelhante da mesma classe e atualização do processo. O teste
novo desta passada roda na suíte do repositório e mede a cobertura de
pares em vez de apenas afirmar que ela existe. Fonte das práticas:
baseline A196, com Apple Developer Documentation, NCSC, Google SRE
Workbook capítulo 5, OWASP WSTG-CONF-06, NIST SP 800-218 prática RV.3,
LGPD artigo 47 e NIST SP 800-142.

## ESP-15 a ESP-21 (2026-12-31)

Quem sente o risco da carteira nesta tela pode decidir aporte pelo
que o gráfico mostra. Captura de QA que engole a falha em silêncio
aprova tela errada, e tela errada aqui vira dinheiro no lugar errado.
As sete práticas foram conferidas hoje contra esse caminho.

- ESP-15, N/A: a interface não usa imagem de conteúdo; o favicon é
  SVG e o único PNG é baseline visual, buscados em `index.html`,
  `src/` e `public/`.
- ESP-16, PASSA: página única com título descritivo próprio no
  `index.html`; a seleção de ativo na tabela não é vista separada e
  nenhum título carrega posição de carteira.
- ESP-17, PASSA: as cinco capturas silenciosas do QA visual, estilo
  de estabilização, fontes, espera de texto, espera de sumiço e
  navegação do estado de erro, viraram aviso nomeado em
  `scripts/qa-visual.mjs`; o conferidor de links justifica o arquivo
  ilegível.
- ESP-18, PASSA: `.env.example` criado com QA, fuzz e teste de
  elevação sem valor real; `.gitignore` já barrava `.env` e variantes
  com exceção do exemplo.
- ESP-19, PASSA: dependency review só em pull request, SHA completo e
  `fail-on-severity: high` no `ci.yml`.
- ESP-20, PASSA: `docs/SLO.md` chama pessoa só com leitura de risco
  invertida no ar e correção ou retirada ao alcance.
- ESP-21, N/A: concentração e risco são cálculo determinístico sobre
  o CSV importado; não há treino nem modelo servido em `src/lib/`.
