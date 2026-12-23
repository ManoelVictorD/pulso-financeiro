# Matriz de camadas de testes — pulso-financeiro (baseline A65, regra 36)

Auditoria quíntupla 14/12/2026. Todas as camadas da matriz canônica
(`matriz-camadas-testes.md`) consideradas: evidência automatizada, ou N/A
justificado por superfície inexistente (nunca por improbabilidade), ou item
nomeado com dono e prazo. Camada com item aberto não é conformidade declarada.

| Camada | Estado | Evidência / motivo do N/A |
|---|---|---|
| Unidade | evidência | suíte em tests/App.test.tsx (+5 arquivos) rodando no CI |
| Componente | evidência | testes de componente/módulo na suíte do CI |
| Integração | evidência | testes de integração/fluxo na suíte do CI |
| Contrato/API | evidência | schema/validação de entrada testados na suíte |
| Sistema | evidência | fluxo completo exercitado pela suíte + demo publicada |
| E2E/UI | evidência | Jornada feliz completa em navegador real no job `qa-visual` do CI: o estado `sucesso` de `scripts/qa-visual.json` importa CSV válido (PETR4, VALE3, ITUB4) pelo input de arquivo e `scripts/qa-visual.mjs` reprova se `3 ativos importados` e o ticker não aparecerem na tela, com console zero; o estado erro com CSV inválido segue no mesmo job |
| Acessibilidade | evidência | axe-core 4.14.1 WCAG 2.1 AA desktop+mobile no CI (`npm run a11y-check`), falha em serious/critical |
| Visual/regressão | evidência | regressão pixel a pixel no CI: job `qa-visual` (QA visual (3 viewports, axe, console-zero, estados)) em `.github/workflows/ci.yml` roda `npm run test:qa-visual (scripts/qa-visual.mjs)`, que compara o screenshot com as baselines PNG versionadas `tests/visual/baseline-1440.png` (desktop; tablet e mobile com screenshot, axe, overflow e console zero, sem baseline pixel própria), contando pixels com diferença de canal maior que 16 e reprovando acima do teto de 4,5%; conferido no remoto em 2026-12-22, check do job com conclusão success no HEAD anterior a esta correção |
| Performance | evidência | orçamento de bytes da UI (`npm run perf-budget`, scripts/perf-budget.json) + load medido no a11y-check |
| Carga | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.ts rodando no CI: carga sustentada local com p95 e erro medidos sobre o artefato servido localmente |
| Estresse | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.ts rodando no CI: estresse além da carga esperada sem erro 5xx sobre o artefato servido localmente |
| Soak | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.ts rodando no CI: soak repetido com memória limitada sobre o artefato servido localmente |
| Spike | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.ts rodando no CI: pico súbito simultâneo e recuperação sobre o artefato servido localmente |
| Segurança SAST | evidência | CodeQL/Semgrep bloqueante no CI (A3/A19) |
| Segurança DAST | evidência | OWASP ZAP baseline no CI (A43) |
| Segurança IAST | N/A | sem runtime instrumentável em produção (sem servidor hospedado próprio) |
| SCA | evidência | SCA + Dependabot + SBOM no CI (A2/A25) |
| Secret scan | evidência | Gitleaks + TruffleHog bloqueantes (A1/A42/A51) |
| Fuzz | evidência | fuzz de parsers/entradas no CI (A46) |
| Pentest | evidência | suite adversarial executando no CI: tests/adversario.test.ts + ZAP DAST no CI |
| Mutação | evidência | mutação dirigida (`npm run mutation`): mutantes nomeados em cópia temporária, suíte alvo mata todos ou CI vermelho |
| Property-based | evidência | property-based na suíte |
| Snapshot | evidência | snapshot determinístico da saída do núcleo em tests/elevacao (vitest/node snapshot versionado) |
| Compatibilidade | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.ts rodando no CI: versão declarada (engines/requires-python) conferida contra a versão que o CI realmente executa |
| Dispositivo | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.ts rodando no CI: viewport, breakpoints/fluid no CSS e alvo de toque da página principal |
| Responsivo | evidência | overflow horizontal medido desktop (1280) + mobile (390) no `npm run a11y-check` |
| Offline/PWA | N/A | produto não é PWA instalável (sem manifest/service worker) e não promete uso offline; falha de rede tratada na camada de caos/resiliência quando há fetch |
| Migração/dados | N/A | sem banco, sem estado persistido e sem dataset versionado: nada a migrar; entrada é validada na borda a cada uso |
| Backup/restore | N/A | sem persistência (estado em memória, sem localStorage; superfície inexistente) |
| Caos/resiliência | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.ts rodando no CI: injeção de falha: servidor que trava/recusa, timeout do cliente e recuperação na chamada seguinte |
| Observabilidade | evidência | uptime/health/log sem PII (A11/A28) |
| Aceitação/UAT | evidência | critérios e demo no README; revisão do Manoel pós-publicação |
| Regressão | evidência | suíte completa a cada push/PR no CI |
| Smoke/sanidade | evidência | uptime/smoke pós-deploy (A28) |
| Exploratório | evidência | sessão exploratória da auditoria quíntupla 14/12/2026 (frentes 1–5, cético A54) |
| i18n | evidência | teste novo ESP-14 2026-12-21 em tests/esp14-qa.test.ts rodando no CI: locale pt-BR (moeda/data/fuso America/Sao_Paulo), lang e charset da página |
| Usabilidade | evidência | interface demo testável (regra 20) |
| Conformidade LGPD | evidência | THREAT-MODEL + minimização (B7/catálogo linha 29) |
| Firmware/HIL | N/A | sem firmware/hardware |

GAPs abertos nesta data: nenhum (resolução ESP-14 2026-12-23, frente A da resolução integral; evidência executável citada em cada linha e na seção de resolução ao fim desta matriz). A declaração anterior, de 2026-12-22, registrava 1 item aberto (E2E/UI), fechado nesta resolução.

| _secao | evidência |
## Elevação onda 2 — 16/12/2026

Coverage v8 threshold (medido 62,1/57,9/68,7/59,6; travado 60/55/66/57 — ratchet baixo porque componentes 3D/gráfico têm pouca cobertura unitária; subir é dívida nomeada, não escondida). Frescor: dados de exemplo fictícios com `EXAMPLE_DATA_REVIEWED_AT` + validade de revisão de 180 dias + workflow agendado. innerHTML: ausente (React). Monolito: maior componente 369 linhas — sem lacuna. Itens restantes naquela data: Pentest, i18n e cobertura de componentes, fechados depois com evidência nas linhas vigentes.
 |

## Elevação onda 2 — 16/12/2026

Coverage v8 threshold (medido 62,1/57,9/68,7/59,6; travado 60/55/66/57 — ratchet baixo porque componentes 3D/gráfico têm pouca cobertura unitária; subir é dívida nomeada, não escondida). Frescor: dados de exemplo fictícios com `EXAMPLE_DATA_REVIEWED_AT` + validade de revisão de 180 dias + workflow agendado. innerHTML: ausente (React). Monolito: maior componente 369 linhas — sem lacuna. Itens restantes naquela data: Pentest, i18n e cobertura de componentes, fechados depois com evidência nas linhas vigentes.

Pausa de design (16/12 10:26): axe/visual/responsivo com mudança de interface aguardando liberação — ferramenta instalada (`npm run a11y-check`), fora do CI bloqueante até a pausa cair; achados já medidos ficam registrados no relatório da onda 2.

## Resolução ESP-14 QA — 2026-12-21 (ordem do Manoel: tudo integral)

Linhas GAP fechadas nesta passada: 11 (8 com teste novo executando no CI, 1 com evidência real já existente citada na linha, 2 N/A justificado por superfície inexistente). Nenhuma linha virou evidência sem teste executando ou artefato/job citado.

## Conferência ESP-14 visual, 2026-12-22

Conferência no remoto nesta data: o job `qa-visual` existe em `.github/workflows/ci.yml`, executa `npm run test:qa-visual (scripts/qa-visual.mjs)` e compara screenshot com baseline PNG versionada (`tests/visual/baseline-1440.png` (desktop; tablet e mobile com screenshot, axe, overflow e console zero, sem baseline pixel própria)), com teto de diff de 4,5% e reprovação acima do teto. O check "QA visual (3 viewports, axe, console-zero, estados)" concluiu success no HEAD conferido antes desta correção da matriz. Menções antigas a lacuna visual em seções datadas anteriores são registro histórico superado por esta conferência; a linha Visual/regressão acima é o estado vigente.
## Correção pós-verificação cética, 2026-12-22

A verificação cética da passada ESP-08 a ESP-14 apontou contradição nesta matriz: a linha E2E/UI mantinha item nomeado com prazo vencido em 2026-12-21 enquanto a declaração logo abaixo da tabela dizia nenhum item aberto. Conferência no remoto nesta data: o job `qa-visual` de `.github/workflows/ci.yml` roda `npm run test:qa-visual` e o estado erro de `scripts/qa-visual.json` envia CSV inválido com assert do texto de erro na tela; o job `console` roda `scripts/console-check.mjs`, que interage com slider, botões de modo e risco e linha da tabela, mas só reprova por mensagem no console, sem assert do resultado da interação. Os dois checks concluíram success no HEAD conferido antes desta correção. Isso é evidência parcial de E2E, não a jornada feliz completa: importar CSV válido em navegador real e conferir carteira e análise na tela segue sem teste com assert. Naquela data o item de E2E/UI continuou aberto e nomeado, com dono Pôti e prazo 2026-12-29; foi fechado em 2026-12-23 com a jornada feliz no qa-visual citada na linha vigente. Nenhum item foi apagado sem prova.


## Resolução ESP-14, 2026-12-23 (frente A)

Linhas GAP fechadas nesta passada: 1 (E2E/UI, jornada feliz
completa), com o estado `sucesso` novo em `scripts/qa-visual.json` e
o suporte correspondente em `scripts/qa-visual.mjs`, executando no
job `qa-visual` do CI (`npm run test:qa-visual`): importar CSV
válido em navegador real e conferir carteira e análise na tela com
assert, que era exatamente a jornada nomeada.
