# Política de Segurança — Pulso Financeiro

## Como reportar uma vulnerabilidade

**Não abra uma issue pública** para vulnerabilidade de segurança.

Reporte por e-mail para **victorduarterabelo@gmail.com** com o assunto
`[pulso-financeiro] vulnerabilidade`, descrevendo:

1. O que você encontrou e onde (arquivo/linha, versão);
2. Como reproduzir (passo a passo);
3. O impacto que você avalia.

**Prazo de resposta:** até 5 dias úteis para o primeiro retorno.
**Prazo de correção:** vulnerabilidade crítica (bloqueante) em até 24 h após a
confirmação; importante na próxima janela de trabalho. O reporte é
reconhecido no CHANGELOG (se você quiser) e nunca gera retaliação.

## O que este projeto faz com os seus dados

- **Nada sai do seu navegador.** O site é 100% estático: não tem conta, não
  tem servidor, não tem nuvem, não tem telemetria, não tem analytics e não
  envia erro para terceiros.
- **Não há dado pessoal.** Todos os valores exibidos são **dados de exemplo
  (fictícios)**, gerados por curvas-tipo documentadas em `src/lib/data.ts`.
  Não há dado real de nenhum prédio, empresa ou pessoa — nem nos arquivos,
  nem no código, nem nos testes.
- **Sem cookies, sem rastreador.** O site não define cookie e não carrega
  recurso de terceiros (fontes, scripts e estilos são empacotados via npm;
  nenhuma dependência externa no HTML).

## Controles de segurança aplicados

- Gitleaks (histórico completo) + secret scanning + push protection.
- `npm audit --audit-level=high`, Trivy (filesystem) e Semgrep (SAST com
  envio de SARIF) bloqueantes no CI.
- Dependabot alerts + security updates habilitados.
- Actions fixadas por SHA + `actions.lock` verificado no CI.
- CSP via `<meta>` sem diretiva válida só por header; frame-buster em JS
  como compensação anti-framing (ver `THREAT-MODEL.md`).
- Console do navegador totalmente silencioso (A39), verificado com
  Playwright headless.
- Validação de entrada por schema Zod (dados) e normalização de hora e
  busca; o app nunca usa `innerHTML` nem `eval`.

## Plano de resposta a incidente

1. **Quem age:** o mantenedor (Manoel Victor Duarte).
2. **Conter:** se um segredo vazar, ele é revogado e rotacionado
   imediatamente; se uma dependência virar vulnerável, o CI bloqueia o
   deploy e o fix entra na próxima janela (crítico em até 24 h).
3. **Prazo:** vulnerabilidade crítica em até 24 h; importante na próxima
   janela de trabalho.
4. **Comunicar:** quem reportou recebe o retorno por e-mail; correção
   pública registrada no CHANGELOG e no `THREAT-MODEL.md`.
5. **Registrar:** post-mortem curto no repositório (o que aconteceu, o
   que foi corrigido, o que mudou para não repetir).

## Análise de causa raiz de vulnerabilidade (SSDF RV.3), 2026-12-30

Registro vivo deste repositório. Toda vulnerabilidade confirmada entra
aqui com sintoma, causa raiz além do sintoma, correção, busca de
semelhante da mesma classe no restante do código e mudança de processo
quando a causa puder voltar. As causas são relidas em conjunto a cada
rotação de especialistas em busca de padrão, e padrão encontrado vira
trava mecânica ou item de checklist, nunca só recomendação.

Primeiro registro, confirmado em 2026-12-25 no commit
`ea5ca9c`: verificadores do repositório abriam URL sem restringir
o esquema, alerta dynamic-urllib. Causa raiz: o código de verificação
confiava na URL de entrada e não tinha lista de esquemas permitidos,
porque nasceu como ferramenta interna e a fronteira de confiança não foi
nomeada. Correção: abridor restrito a HTTP e HTTPS. Busca de semelhante
nesta passada: varredura de abridores de URL e chamadas de rede em
scripts e src, sem outro abridor irrestrito encontrado. Processo
atualizado: verificador novo que busca rede declara esquemas permitidos
antes da primeira requisição.
