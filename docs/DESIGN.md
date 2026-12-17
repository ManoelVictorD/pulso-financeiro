# Design — pulso-financeiro

Personalidade registrada no fechamento das ondas de design (16/12/2026),
auditoria AUD-01/03/08 item a item sobre a folha de contato comparativa
nova das 86 interfaces (folha 06, desktop+mobile lado a lado,
arquivada no workspace do programa em
`hidden_files/design-2026-12-16/fechamento/folha-contato/`).

## Direção de arte

Motivo do domínio: **eletrocardiograma da carteira**. A identidade nasce do propósito do produto:
tipografia, textura, forma e cor próprias aplicadas sobre a estrutura da
tarefa — não é troca de cor/logo sobre molde genérico, não usa hero
centralizado com gradiente roxo/azul genérico como estrutura, nem emoji
como iconografia.

## Semelhança (AUD-01)

Vizinhos mais parecidos na folha de contato (distância de cor medida nos
screenshots desktop pós-correção): luz-caiu (distância de cor 0.055), rede-labirinto (distância de cor 0.058), clima-extremo (distância de cor 0.059). Diferenciação provada na
folha: motivo (eletrocardiograma da carteira), composição da primeira tela, cabeçalho e hierarquia
distintos dos vizinhos nomeados; o parentesco residual é o fundo claro de
leitura longa comum a ferramentas de documento, não o arquétipo.

## UX (AUD-03)

Roteiro executado nos 3 viewports (desktop 1440, tablet 768, mobile 390):
carga da tarefa principal, foco por teclado, rolagem até o fim e retorno ao
topo. Resultado: desktop: HTTP 200, 24 elementos interativos, foco de teclado em BUTTON:Tamanho = performance, overflow 0px, erros de console 0; tablet: HTTP 200, 24 elementos interativos, foco de teclado em BUTTON:Tamanho = performance, overflow 0px, erros de console 0; mobile: HTTP 200, 24 elementos interativos, foco de teclado em BUTTON:Tamanho = performance, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0.

## Arsenal aplicado (AUD-08) — referência → decisão → evidência

| Referência | Decisão | Evidência |
|---|---|---|
| Baseline A92–A106 / regra 52 (design, QA visual, auditores especializados) | Personalidade do domínio (eletrocardiograma da carteira) registrada aqui e travada por regressão de design no repo | Folha de contato 06 olhada; screenshot antes/depois nos 3 viewports arquivado |
| WCAG 2.2 AA (contraste, foco visível, alvo de toque) | Foco de teclado e responsivo de uso verificados no roteiro AUD-03 | Roteiro acima: foco alcançável, overflow zero nos 3 viewports |
| Material do domínio do produto (documento/objeto real que o usuário reconhece) | Metáfora visual tirada desse material, não de template de dashboard | Motivo visível na primeira tela da folha de contato |
| Referência genérica de dashboard SaaS (sidebar + KPI cards copiados) | Rejeitada como arquétipo | Composição própria registrada acima; vizinhos nomeados sem cópia de molde |

## Matriz de cobertura e estudo aplicado (A108, 2026-12-17)

Domínio: carteira como campo de partículas violeta/rosa, risco visível. Personalidade própria preservada e refinada nesta
passada — nada de template parametrizado só com cor trocada.

| Item | Contemplado antes | Inserido agora |
|---|---|---|
| Estados carregando/vazio/erro | parcial (ver histórico) | estados reais exercitados no navegador (qa-visual) + testes |
| QA visual 1440/768/390 | parcial | screenshot 3 viewports, overflow zero, baseline versionada |
| Axe + console-zero | parcial | axe critical/serious e console/pageerror reprovando no CI |
| Código limpo (A107) | lint/type existentes | pendência órfã e monolito tratados; higiene no CI |
| Testes antecipatórios (A109) | técnicas dispersas | metamórfico/golden/combinatorial nomeados na suíte |
| Especialistas (A110) | AUD-01–09 | vereditos ESP-01–21 em docs/ESPECIALISTAS.md |

Cadeia referência → decisão → evidência:
- Referência: three.js do arsenal (campo 3D) → decisão: skeleton violeta, vazio de importação, erro de CSV com motivos → evidência: scripts/qa-visual.mjs.
- Referência: awesome-design-systems (estados) → decisão: hex Armadaine fora do CSS (identidade já própria) → evidência: ImportCsv estados.
- Referência: WCAG AA → decisão: axe/console-zero → evidência: screenshots grupo 5.

## Arsenal 17/12 aplicado (29 referências, matriz A108)

Decisão por referência pertinente a este tipo de projeto; N/A só por superfície
inexistente nomeada. Watchlist sem licença (edge-ai-for-beginners, Qwen-SVG) não é
referência aprovada e não foi usada.

| Referência | Decisão neste repo | Evidência |
|---|---|---|
| mocasus/unprompted | arquétipo nomeado do domínio + filtro anti-slop: personalidade própria conferida na folha de contato do grupo, sem molde recolocado | screenshots 1440/768/390 olhados + comparação entre irmãos no relatório do grupo 5 |
| style-dictionary/style-dictionary + terrazzoapp/terrazzo | token como fonte única: custom properties CSS do repo são a fonte; sem etapa de build de token onde a UI é estática/pequena (custo sem ganho medido) | tokens no CSS servido + axe/contraste no qa-visual |
| ubuwaits/beautiful-web-type | tipografia com prova visual: hierarquia conferida em screenshot, não só declarada | screenshots olhados nos 3 viewports |
| fatihaydost/brand-identity-skill | identidade como sistema medido: paleta/tipo/motivo do domínio preservados e refinados, nunca paleta Armadaine | docs/DESIGN.md + folha de contato |
| darkroomengineering/satus | estudar estrutura imersiva, nunca copiar identidade | composição própria registrada neste DESIGN.md |
| frankxai/awesome-motion-design-agent-skills | motion só onde agrega, sempre com prefers-reduced-motion e QA visual | animações de estado com reduced-motion + qa-visual |
| workersio/breakscale | arquitetura por falha observável: erro explícito com recuperação, nunca falha silenciosa nem dado inventado | estado de erro exercitado no qa-visual |
| anchore/grype | N/A — superfície inexistente: sem container/artefato empacotado neste repo; SCA atual do CI mantido | inventário do repo (sem Dockerfile/artefato) |
| kyverno/kyverno | N/A — superfície inexistente: sem Kubernetes/IaC de cluster | inventário do repo |
| authelia/authelia | N/A — superfície inexistente: sem login/SSO nem vários serviços autenticados | inventário do repo |
| alchaincyf/huashu-motion | N/A neste repo — filme de lançamento é frente de vídeo, não código do projeto | escopo do repo |
| 14islands/r3f-scroll-rig | não adotar scroll-rig em dashboard financeiro operacional; imersão vem do campo de partículas da carteira | screenshot desktop |
| gokayfem/glsl-studies + gokayfem/shader-skills + patriciogonzalezvivo/glslViewer | N/A — superfície inexistente: sem shader GLSL próprio | inventário src/ sem .glsl |
| williamngan/pts | campo de partículas já usa vocabulário geométrico próprio do domínio (risco como dispersão) | screenshot desktop |
| Orillusion/orillusion | não trocar motor sem medição; three.js atual preservado | CI + qa-visual |
| tradingview/lightweight-charts | série densa em canvas é candidata; ECharts atual mantido por já estar medido no budget — troca só com medição antes/depois | perf-budget do repo |
| pyeventsourcing/eventsourcing | N/A — superfície inexistente: sem estado persistido de carteira no servidor (CSV local validado) | inventário do repo |
| excalidraw/excalidraw | N/A — superfície inexistente: sem edição livre | inventário do repo |
