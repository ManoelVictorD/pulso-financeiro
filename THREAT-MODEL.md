# Modelo de Ameaças — Pulso Financeiro

> Categoria do projeto (baseline §3): **site estático / dashboard sem dados
> de usuário**. Vale a seção 1 (A1–A40) + as adaptações da seção 3. A seção 2
> (back-end/dados de usuário) **não se aplica**: não há login, banco, dado
> pessoal, pagamento, upload para servidor ou API própria — ver a tabela de N/A no fim.
> O "upload" aqui é leitura de CSV **local** no navegador (FileReader), que nunca
> sai da máquina do usuário (ver ameaça 9).

Data da análise: 2026-12-10. Autor: Pôti (builder), para Manoel Victor Duarte.

## 1. Ativos e superfície de ataque

| Ativo | Valor | Superfície |
|---|---|---|
| Site estático no GitHub Pages | É o produto | HTML/JS/CSS servidos pelo Pages |
| Código-fonte e workflows no GitHub | Reputação + cadeia de suprimentos | CI, Actions, lockfiles |
| Dados de exemplo (fictícios) | Baixo — não são reais | `src/lib/data.ts` (curvas-tipo) |
| CSV da carteira do usuário | Alto para o usuário — só existe no navegador dele | FileReader + parser Zod (local) |
| Navegador do visitante | Integridade da sessão de navegação | CSP, frame-buster, dependências empacotadas |

**Não há:** conta, senha, token, dado pessoal coletado, pagamento, API,
banco, cookie, analytics ou telemetria. O pior caso de um defeito aqui é
um site que mente (dado errado) ou que quebra no navegador do visitante — e,
no caso do CSV, um arquivo hostil que tenta quebrar o parser (coberto pelos
testes adversários).

## 2. Ameaças e controles

| # | Ameaça (OWASP Top 10:2025) | Controle | Verificação |
|---|---|---|---|
| 1 | Segredo commitado (A03 — cadeia de suprimentos) | Gitleaks com `fetch-depth: 0` bloqueante no CI; secret scanning + push protection no repo; nenhum segredo existe no projeto | CI verde; `GET /repos/.../pulso-financeiro` → `security_and_analysis` |
| 2 | Dependência vulnerável (A03) | `npm audit --audit-level=high` + Trivy fs (CRITICAL/HIGH) bloqueantes; Dependabot alerts + security updates; lockfile versionado; `npm ci` no CI | CI verde; 0 alerts HIGH/CRITICAL abertos |
| 3 | Pacote malicioso (A36 — MAL-*) | Dependabot alerts cobrem ghsa-malware; lockfile conferido contra as versões comprometidas conhecidas (ChainDrop/Shai-Hulud: `flat-cache@6.1.24`, `file-entry-cache@11.1.6/11.1.7`, `keyv@6.0.0`, `cacheable-request@13.0.20`, `cacheable@2.5.1`, `cache-manager@7.2.10`; família `crypt-validater`, `regex-linter@12.0.0`, `connect-express-redis@1.0.1`, `yourtar-cli@2.2.1`); `npm ci` com lockfile, nunca `npm install` solto; nenhuma dependência por URL git/tarball | `grep` no lockfile retorna vazio para as versões listadas (verificado 10/12: `flat-cache@4.0.1`, `file-entry-cache@8.0.0` — limpos) |
| 4 | Defeito de código — XSS/injeção (A05) | Semgrep SAST (ERROR bloqueia) + SARIF no code scanning; o app nunca usa `innerHTML`, `eval` ou `dangerouslySetInnerHTML`; CSV validado por Zod; React escapa texto por padrão (o ticker hostil `<script>` vira texto, nunca nó) | CI verde; 0 alerts error abertos; `tests/adversario.test.ts` verde |
| 5 | Clickjacking / framing (A02 — misconfiguration) | O Pages não permite header, então `frame-ancestors` **não** vai para a meta CSP (na meta ele é ignorado e gera aviso no console — A39). Compensação real: frame-buster em JS (`src/main.tsx`, embutido — nunca inline, que violaria o CSP) | Leitura real do console (0 mensagens) |
| 6 | CSP fraca / recurso externo comprometido (A02) | CSP via `<meta>` restritiva (`default-src 'self'` etc.); **nenhuma** dependência externa no HTML — fontes, scripts e estilos são empacotados localmente; `assetsInlineLimit: 0` (nenhuma fonte vira data: URI, que o CSP bloquearia) | Ler `index.html`; 0 URLs externas; `grep data:font dist/assets/*.css` vazio |
| 7 | Workflow comprometido (A34) | Actions fixadas por SHA + `actions.lock` verificado no CI; zizmor auditando workflows; nenhum workflow processa texto não confiável (sem `pull_request_target`, sem interpolar `github.event` em shell); permissões mínimas por job; `persist-credentials: false` nos checkouts | CI verde; `grep pull_request_target` vazio |
| 8 | Dado inconsistente quebra o app (A10 — condições excepcionais) | Schema Zod estrito no CSV (fail-closed, limites de tamanho/linhas/valores); funções puras totais (entrada inválida vira null/[]/clamp, nunca exceção); fallback gracioso sem WebGL e sem WebGPU; testes adversários | `tests/adversario.test.ts` verde; 47 testes passando |
| 9 | CSV hostil (A09/A10/B11 — entrada externa) | Parser com limites (200 KB, 200 linhas, ticker alfanumérico ≤ 12, valores finitos e positivos com teto); linha inválida é ignorada com mensagem genérica, sem vazar conteúdo do arquivo nem stack; o arquivo nunca é executado nem enviado à rede | `tests/csv.test.ts` + `tests/adversario.test.ts` verdes |
| 10 | Dado de exemplo confundido com dado real / número enganoso | Rótulo "Dados de exemplo (fictícios)" no header, no footer e no README; metodologia documentada; disclaimer "não é recomendação de investimento"; betas medidos validados contra os betas declarados (modelo de um fator — sem ele, o beta medido seria ≈ 0 para todo ativo) | Revisão visual; `tests/data.test.ts` (betas) verde |
| 11 | Console com mensagem = integridade duvidosa (A39) | Verificação por leitura real do console com Playwright headless (job `console` no CI + `npm run console-check` local); 0 mensagens no carregamento e na interação; cena 3D montada e contexto WebGL conferidos pelo script | Job `console` verde; log local 10/12: 0 mensagens |
| 12 | WebGPU sem GPU real gera aviso no console (A39) | A tentativa de WebGPU só acontece quando há GPU de hardware: o probe de renderização detecta SwiftShader/llvmpipe e pula o `requestAdapter()` (que faria o navegador registrar "No available adapters."). Sem GPU real, o caminho é direto o fallback WebGL2 — testado no headless | Console-check local: 0 mensagens; badge "WebGL2 (fallback)" no headless |
| 13 | Runtime desatualizado (A32) | Node pinado em 24.24.0 (`engines` + CI `setup-node`); versão com o patch de segurança de 09/dez/2026 | `node --version` ≥ 24.24.0 no CI |
| 14 | SBOM/proveniência (A25, P2) | SBOM CycloneDX gerado no CI e publicado como artefato (retenção 90 dias) | Artefato `sbom-cyclonedx` no run |
| 15 | Monitoramento (A28, P2) | Workflow `uptime.yml` (check horário do Pages + issue de alerta) | Run horário verde |
| 16 | Teste adversário pré-release (A21) | `tests/adversario.test.ts`: CSV hostil (XSS, SQLi, Infinity, NaN, valores absurdos, arquivo gigante, bytes de controle), séries com NaN/Infinity/negativo, growthSeries com taxa/prazo absurdos — todos bloqueados/degradados sem crash | Teste verde (ver relatório de auditoria) |

## 3. Itens N/A da baseline (com motivo — seção 3)

| Item | Motivo |
|---|---|
| B1 (autenticação), B2 (autorização/RLS) | Não há login, conta ou banco. |
| B3 (TLS lado servidor), B4 (criptografia em repouso) | O site é servido por HTTPS pelo GitHub Pages; não há dado armazenado. O CSV vive só na memória do navegador. |
| B5 (segredos em env) | Não há segredo. O único token (GitHub Actions) vive em GitHub Secret. |
| B6 (audit logging), B7 (LGPD) | Não há ação de usuário para auditar nem dado pessoal coletado/enviado. O CSV do usuário nunca sai do navegador dele. |
| B8 (rate limiting), B9 (validação server-side) | Não há API própria; o host mitiga abuso. A validação de entrada do lado do cliente (A9) vale para o CSV e os sliders. |
| B10 (injeção server-side), B11 (upload para servidor), B12 (backup), B13 (pagamentos) | Sem back-end, sem upload para servidor, sem pagamento. O conteúdo é o próprio repositório Git (o backup é o histórico). B11 vale na forma local (validação do arquivo — ameaça 9). |
| A7 (headers, parte) | N/A no Pages (sem header customizado) — compensado por CSP via meta + frame-buster + zero dependência externa. |
| A18 (Scorecard, P2) | Workflow `scorecard.yml` presente; pontuação acompanhada na auditoria semanal. |
| A20 (timeout/limite de payload) | Sem servidor/API própria. O CSV tem teto de 200 KB / 200 linhas. |
| A24 (container) | Sem Docker. |
| A26 (plano de incidente) | Em `SECURITY.md` (quem, conter, prazo, comunicar, registrar). |
| A27 (domínio) | Sem domínio próprio neste projeto (GitHub Pages). |
| A29 (PWA/service worker) | Não é PWA — não há service worker. |
| A30 (mapa OWASP) | Esta tabela é o mapa: cada ameaça traz a categoria OWASP Top 10:2025. |
| A31 (Security Advisor), A37 (gate RLS), B14–B32 | Sem Supabase/banco — não se aplicam. |
| A33 (descompactação) | O projeto não extrai arquivos. |
| A35 (bots/GitHub Apps), A38 (acesso remoto) | Nenhum bot/App com escrita neste repo; nenhuma ferramenta de acesso remoto envolvida no projeto. |
| A40 (contas do operador) | Conta do operador (GitHub) — passkey é responsabilidade do operador, fora do código do repo; registrado aqui como dependência externa, não como item do projeto. |
| M1–M7 (MCP), D1–D5 (desktop) | Não é servidor MCP nem app desktop. |

## 4. Risco residual aceito (registrado, não é "exceção" que dispensa controle)

1. **Frame-buster em vez de header `frame-ancestors`:** o GitHub Pages não
   permite header customizado. O frame-buster impede o framing na prática,
   mas um navegador com JavaScript desligado não o executa. Risco aceito:
   a página não tem login nem ação que mude estado — o pior caso é
   exibição emoldurada. Gatilho de revisita: se o projeto ganhar domínio
   próprio com header, o `frame-ancestors 'none'` entra por header.
2. **Avisos de renderização por software no console-check local:** o
   Chromium headless sem GPU emite avisos de SwiftShader/GL Driver para
   qualquer página com WebGL. A exclusão no script é estreita (só texto de
   renderização por software) e listada no log — nunca escondida. Num
   navegador com GPU esses avisos nem existem.
3. **`npm audit` local bloqueado pelo proxy do ambiente:** o endpoint de
   auditoria do npm (`POST /-/npm/v1/security/audits/quick`) é bloqueado
   pela política do proxy desta VM (10/12/2026). O job `audit` do CI roda
   no runner do GitHub, fora do proxy, e é a verificação autoritativa
   (A2) — o primeiro run do CI após o push é conferido antes de declarar
   o projeto conforme. Localmente, o lockfile foi conferido à mão contra
   a lista de versões comprometidas conhecidas (A36) — limpo.
4. **WebGPU não testado com GPU real:** o caminho WebGPU só executa onde
   há GPU de hardware; neste ambiente (headless sem GPU) o caminho
   testado de verdade é o fallback WebGL2. O código do caminho WebGPU
   compila (chunk `three.webgpu` no build) e a detecção de software é
   testável por unidade, mas a renderização WebGPU em si só será provada
   num navegador com GPU. Gatilho de revisita: testar num navegador com
   GPU na primeira oportunidade e registrar o resultado.

## 5. Exceções

**Nenhuma.** Nenhum item obrigatório da baseline está em NÃO PASSA. Se um
item não puder ser aplicado, ele é corrigido — nunca registrado como
exceção sem autorização explícita do Manoel para aquele item específico.

## 6. Histórico de auditoria

| Data | O quê | Resultado |
| ---- | ----- | --------- |
| 2026-12-10 | Auditoria dupla pós-publicação (frente 1): SASTID #4 — o Scorecard só reconhece CodeQL como SAST; job `CodeQL (security-extended)` (javascript-typescript) adicionado ao CI e incluído nos contextos exigidos da branch protection | Alerta #4 fecha no próximo run do Scorecard (roda a cada push); CI re-verificado verde no novo HEAD |
| 2026-12-10 | Baseline v2.7 (A32): Node 24.22.3 → 24.24.0 (release de segurança de 09/dez/2026, 17 CVEs) — `engines`, CI (`setup-node`) e pages.yml | CI re-verificado verde no novo HEAD |

## Canary token (A49)

- **Status: PLANTADA 11/12/2026.** URL: https://canarytokens.com/traffic/feedback/about/8ivc08y96u9adne0cz58krj7d/index.html — alerta para victorduarterabelo@gmail.com (tipo URL, nunca credencial).
- **Como foi plantada:** token do tipo URL gerado em canarytokens.org em 11/12/2026, com o memo `pulso-financeiro-readme`; URL colada no README (seção Segurança) e registrada aqui.
- **Gatilho de revisita:** se o alerta não chegar num teste de disparo, revisar o token no canarytokens.org.
- **NUNCA plantar canary do tipo credencial** (chave falsa): ela tripularia o A1 (Gitleaks) e enfraqueceria a detecção de segredos reais.

## Cobertura por catálogo de ameaças (A57–A64) — 13/12/2026

Fechamento da auditoria integral: cobertura declarada **por catálogo e por
superfície**, nunca absoluta. Catálogos: OWASP Top10 2025/ASVS 5/API 2023/
LLM+Agentic 2026/MCP, MITRE ATT&CK/ATLAS, CWE Top25 2025, NIST CSF2/SSDF/
AI RMF, CIS v8.1, CISA KEV, STRIDE/LINDDUN, SLSA v1.2, LGPD/ANPD.
Superfície deste repo: web.
Nível ASVS (A58): L1 aplicável (estático/sem login). Achado mapeia ASVS+OWASP+CWE.
Evidência automatizada presente: Gitleaks+TruffleHog `--results=verified,unknown` (action injeta `--fail`; repetir a flag quebra o CLI — provado em log 13/12); SBOM CycloneDX em CI; ZAP baseline agendado; fuzz em CI; uptime horário Pages (A28); console silencioso A39 em CI.
KEV∩inventário (A60): catálogo CISA KEV 2026.12.11 (11/12/2026) × alertas
Dependabot abertos = **0 matches** em 13/12/2026 (alertas abertos: 0).
SLSA (A61): sem release pública binária: N/A registrado (A61); SBOM em CI cobre o inventário. LLM/agente (A59): sem LLM/agente/MCP neste repo: linhas 14–17/36–37 N/A por superfície (A59).
Humano (A63): callback em número conhecido + dupla aprovação para mudança
sensível; voz/vídeo/rosto não autenticam. Resposta (A64): plano em
`INCIDENT-RESPONSE.md`; tabletop simulado registrado em 13/12/2026,
próximo trimestral até 2027-03-13; restore drill onde houver dados
persistentes (ver exceções/gatilhos neste documento, se houver).
Toda vulnerabilidade, ainda que improvável, entra na matriz ou é N/A por
superfície inexistente — probabilidade baixa nunca exclui ameaça.

| # | Ameaça (catálogo) | Aplicação | Prevenção/detecção/teste/evidência ou motivo do N/A |
|---|---|---|---|
| 1 | Broken Access Control/IDOR/BOLA | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 2 | Misconfiguration/headers/CSP | aplicável | controles da baseline + evidência em CI (ver acima) |
| 3 | Supply chain/pacote malicioso | aplicável | controles da baseline + evidência em CI (ver acima) |
| 4 | Injection | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 5 | XSS | aplicável | controles da baseline + evidência em CI (ver acima) |
| 6 | SSRF | N/A | superfície inexistente neste repo (backend/mcp) — nunca por improbabilidade |
| 7 | Auth quebrada/credential stuffing | N/A | superfície inexistente neste repo (auth) — nunca por improbabilidade |
| 8 | Phishing/deepfake IA (humano) | aplicável | controles da baseline + evidência em CI (ver acima) |
| 9 | Segredo vazado | aplicável | controles da baseline + evidência em CI (ver acima) |
| 10 | Crypto fraca/JWT | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 11 | Desserialização/upload/path traversal | N/A | superfície inexistente neste repo (backend/desktop/mcp) — nunca por improbabilidade |
| 12 | XXE/zip-slip | N/A | superfície inexistente neste repo (backend/desktop) — nunca por improbabilidade |
| 13 | Rate limit/custo/DoS | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 14 | Prompt injection | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 15 | Excessive agency/tool misuse MCP | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 16 | Tool poisoning/memória/RAG | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 17 | Vazamento prompt/PII em LLM | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 18 | Modelo ML malicioso/pickle | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 19 | CI/CD poisoning/PPE | aplicável | controles da baseline + evidência em CI (ver acima) |
| 20 | Conta bot/GitHub roubada | aplicável | controles da baseline + evidência em CI (ver acima) |
| 21 | KEV sem patch | aplicável | controles da baseline + evidência em CI (ver acima) |
| 22 | Container/K8s privilegiado | N/A | superfície inexistente neste repo (docker/k8s) — nunca por improbabilidade |
| 23 | Cloud IAM/rede exposta | N/A | superfície inexistente neste repo (cloud/k8s) — nunca por improbabilidade |
| 24 | IoT credencial/OTA/debug | N/A | superfície inexistente neste repo (iot) — nunca por improbabilidade |
| 25 | Mobile storage/pinning | N/A | superfície inexistente neste repo (mobile) — nunca por improbabilidade |
| 26 | Desktop auto-update/segredo binário | N/A | superfície inexistente neste repo (desktop) — nunca por improbabilidade |
| 27 | Insider/offboarding | aplicável | controles da baseline + evidência em CI (ver acima) |
| 28 | Físico: tela/dispositivo | aplicável | controles da baseline + evidência em CI (ver acima) |
| 29 | Privacidade/LGPD/RIPD | N/A | superfície inexistente neste repo (auth/backend/dados) — nunca por improbabilidade |
| 30 | Webhook replay/pagamento | N/A | superfície inexistente neste repo (pagamento) — nunca por improbabilidade |
| 31 | Race/TOCTOU | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 32 | DNS takeover/email spoof | aplicável | controles da baseline + evidência em CI (ver acima) |
| 33 | Localhost/dev server exposto | aplicável | controles da baseline + evidência em CI (ver acima) |
| 34 | Extensão editor/navegador maliciosa | aplicável | controles da baseline + evidência em CI (ver acima) |
| 35 | Malware que chama LLM/agente atacante | aplicável | controles da baseline + evidência em CI (ver acima) |
| 36 | Data poisoning/backdoor | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 37 | Roubo de modelo/inferência | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 38 | Backup/ransomware/restore | N/A | superfície inexistente neste repo (backend/dados) — nunca por improbabilidade |
| 39 | Log forjado/ausente | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 40 | Licença/acessibilidade/performance | aplicável | controles da baseline + evidência em CI (ver acima) |
