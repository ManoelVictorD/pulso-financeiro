# RUNBOOK de operação: Pulso Financeiro : sinta o risco da sua carteira

Procedimento operacional derivado do README, dos workflows,
do SLO, do plano de rollback e da resposta a incidentes deste
repositório (ESP-20, registrado em 2026-12-23). Nada aqui
substitui esses documentos; em conflito, eles vencem.

## O que é

O pequeno investidor não sente o risco da carteira olhando extrato e planilha. > O dado existe, mas não "fala". Aqui a carteira vira um campo que pulsa: cada ativo é um > aglomerado de partículas. Quanto maior, maior o peso. Quanto mais vermelho, pior a > performance. Se um ativo está grande e vermelho, o risco está concentrado onde dói.

## Subida e verificação local

Comandos documentados no README:

```bash
npm ci
npm run dev      # abre em http://localhost:5173
npm test         # 47 testes (vitest)
npm run lint     # ESLint
npm run build    # tsc + vite build → dist/
npm run console-check  # A39: console totalmente silencioso (Playwright headless)
```

Antes de publicar: suíte de testes verde, CI verde no HEAD
novo e página publicada conferida como visitante (título,
conteúdo e console sem erro).

## Saúde e monitoramento

Workflows que guardam a operação:
- `canary-trava.yml` (Trava do canário (A49)): push, pull request, manual
- `ci.yml` (CI): push, pull request
- `frescor-dados.yml` (Frescor de dados): agendado, manual
- `fuzz.yml` (fuzz): agendado, push, pull request
- `pages.yml` (Deploy GitHub Pages): push, manual
- `pre-commit.yml` (pre-commit): push, pull request
- `release.yml` (release): push
- `scorecard.yml` (Scorecard): agendado, push
- `secret-scan.yml` (Secret scan (TruffleHog --verify)): agendado, push, pull request, manual
- `socket.yml` (socket): agendado, push, pull request
- `uptime.yml` (Monitoramento (uptime)): agendado, manual
- `zap.yml` (ZAP DAST (baseline)): agendado, push, manual

Alvos do SLO (`docs/SLO.md`):
- de erro mensal de 1% das verificações de uptime (quando há uptime).

Sinal de problema: workflow vermelho no HEAD, página fora do
ar ou conteúdo divergente do publicado. A primeira ação é
confirmar o sintoma na página publicada e no último run do
workflow, sem republicar por cima no escuro.

## Incidente

- 2. Conter: retirar do ar a versão com problema e preservar o CSV
- 4. Comunicar: correção registrada no repositório.

Registrar o incidente com horário, sintoma, causa e correção;
a correção entra na mesma passada, com teste que reprova se o
problema voltar, e a página é conferida de novo ao vivo.

## Rollback

- 1. Identifique a última release/tag boa (GitHub Releases).
- 2. Restaure o artefato dela (Pages: redeploy do commit da tag;
- serviço: imagem/binário da release) sem tocar dado do usuário.
- 4. Registre causa e correção no CHANGELOG antes de nova release.
- Drill: exercitar este roteiro a cada release maior.

Caminho curto: voltar para a última release boa conhecida,
republicar pelo workflow normal, conferir a página ao vivo e
só então corrigir a causa com calma. Nunca forçar histórico
nem apagar release sem registro.

## Contatos

- Como reportar uma vulnerabilidade
- Não abra uma issue pública para vulnerabilidade de segurança.
- Reporte por e-mail para victorduarterabelo@gmail.com com o assunto
- [pulso-financeiro] vulnerabilidade, descrevendo:

Mantenedor: Manoel Victor Duarte (conta ManoelVictorD no
GitHub). Vulnerabilidade: seguir o `SECURITY.md` do repo.
A URL do canário de segurança nunca deve ser acessada.
