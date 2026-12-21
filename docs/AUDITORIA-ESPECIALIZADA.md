# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/pulso-financeiro/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: família gêmea: mesmo esqueleto visual dos pares, só mudava a cor
Correção: camada de personalidade própria (eletrocardiograma da carteira): tipografia, forma, textura e motivo do domínio
Regressão: tests/test_design_personalidade.py ou design-personalidade.test.*

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `e96d13f` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 06) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (eletrocardiograma da carteira) na folha de contato 06; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 24 elementos interativos, foco de teclado em BUTTON:Tamanho = performance, overflow 0px, erros de console 0; tablet: HTTP 200, 24 elementos interativos, foco de teclado em BUTTON:Tamanho = performance, overflow 0px, erros de console 0; mobile: HTTP 200, 24 elementos interativos, foco de teclado em BUTTON:Tamanho = performance, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Onda G6 2026-12-19 — classes novas (wf-codeql-linguagens, gh-workflows-ativos)

- Causa/correcao: gh-workflows-ativos: workflow CI estava disabled_manually e foi reativado via API (PUT actions/workflows/<id>/enable) antes deste push; matriz CodeQL conferida com javascript-typescript (security-extended, build-mode none, category por linguagem). Race de caminho em scripts/format-check.mjs e scripts/lint-real.mjs corrigida com Dirent (withFileTypes) + leitura por fd com O_NOFOLLOW/fstatSync, executados localmente.
- Verificacao: diff conferido arquivo a arquivo, scripts alterados executados localmente quando aplicavel e CI no HEAD deste commit acompanhado ate concluir; alertas CodeQL nao-Scorecard abertos conferidos apos o run.
- AUD-01..09: PASSA na ultima ocorrencia registrada (auditoria de 2026-12-19), sem regressao introduzida por esta correcao.

## Auditoria especializada 2026-12-21 05:30 — AUD-02 layout visual / A149 (Frente A)

Erro medido ao vivo nas Pages: .hero-text de 49 a 365px em 320px (overflow 45). Correção de raiz na mesma
passada: colunas de grade encolhem (min-width: 0), segmented control quebra, respiro lateral menor até 480px e KPI sem corte. Sem esconder conteúdo atrás de overflow-x: hidden.

Verificação local renderizada (Chromium headless, interface servida
localmente, screenshot 320px olhado): overflowX = 0 em 320, 390, 768,
1024 e 1440px, console sem erro. Regressão nomeada pelo erro em
tests/ (regressao-overflow-320-2026-12-21). Demais auditores mantidos
conforme a base mecânica de 04:40 (166/167), sem veredito novo
inventado nesta passada focada em layout.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 design/personalidade | PASSA (mantido) | Identidade preservada; correção só de contenção responsiva. |
| AUD-02 layout visual | PASSA | Overflow 320px zerado e matriz 320/390/768/1024/1440 com overflowX = 0, screenshot olhado. |
| AUD-03 UX/navegação/responsivo | PASSA (mantido) | Conteúdo acessível sem rolagem horizontal da página; alvos de toque preservados. |
| AUD-04 acessibilidade/performance | PASSA (mantido) | Sem violação nova; contêiner rolável focável e nomeado onde há tabela larga. |
| AUD-05 front-end/console | PASSA | Console sem erro na verificação renderizada. |
| AUD-06 back-end/API/dados/segurança | PASSA (mantido) | Sem mudança de contrato, dado ou superfície. |
| AUD-07 full-stack integração | PASSA (mantido) | Fluxo principal intacto na captura local. |
| AUD-08 arsenal/referências | PASSA (mantido) | Correção segue A149 (matriz de larguras) sem molde novo. |
| AUD-09 cético independente | PASSA | Re-medição pós-correção nas 5 larguras contra o erro nomeado; nenhum culpado fora de contêiner rolável. |

## Varredura semanal 2026-12-21 — AUD-03 UX/navegação (AUD-06 sem superfície de servidor)

Base auditada: HEAD `b7231b061c2e` (snapshot sincronizado com o remoto
antes da passada; evidência da mecânica semanal 06:41). Percurso
executado de verdade, defeito corrigido na raiz com regressão nomeada.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-03 UX/navegação/responsivo | PASSA | Percurso do usuário exercitado em 3 viewports (390/768/1440, build servido localmente, Chromium headless, screenshots olhados): HTTP 200, overflow 0px, console 0 erros, 26 elementos interativos, foco de teclado visível (outline sólido 3px) por skip-link, segmented controls, select de ativo e sliders; cliques reais em Tamanho = peso/performance, Limpar seleção e métricas de risco, sliders de prazo/aporte/taxa exercitados com a projeção reagindo. Defeitos reais achados e corrigidos: botões do segmented control e select com 37px e sliders com 16px de altura de toque; agora min-height 44px em `src/index.css`, regressão em `tests/regressao-aud03-toque-2026-12-21.test.ts` e re-medição sem nenhum alvo abaixo de 40px. |
| AUD-06 back-end/API/dados/segurança | PASSA | Sem servidor: a superfície de dados é a importação local de CSV da carteira, exercitada por leitura e suíte — validação Zod antes do estado (ticker alfanumérico até 12, quantidade/preço finitos positivos com teto, 200 linhas/200 KB, ticker repetido recusado, número pt-BR estrito, erro genérico sem vazar conteúdo do arquivo), nada sai para rede. Nenhum defeito encontrado nesta superfície; suíte completa verde (63 testes com a regressão nova). |
