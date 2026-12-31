# SLO e recuperação — Pulso Financeiro — sinta o risco da sua carteira

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Alerta de queima multijanela, decisão de 2026-12-30

Prática N/A neste repositório por superfície inexistente, com decisão e
números em vez de alerta fingido. A carteira é calculada e desenhada no navegador, sem servidor do projeto: são 0 processos residentes e nenhum dado de carteira sai do aparelho para ser medido. A página publicada é estática. Se um dia houver cotação servida por API própria, o gatilho é orçamento de erro e alerta multijanela declarados antes de a interface depender dela. Quando o gatilho
acontecer, o desenho é o do Google SRE Workbook, capítulo 5: queima
acima do limiar na janela longa e na curta ao mesmo tempo, janela curta
perto de um doze avos da longa, chamado imediato só para queima rápida
e tarefa para queima lenta, com precisão, cobertura e tempos de
detecção e rearme medidos.

## Quando chamar uma pessoa (ESP-20, 2026-12-31)

O pulso chama uma pessoa quando o cálculo publicado estiver errado a
ponto de inverter a leitura de risco, por exemplo concentração
mostrando diversificação ou perda aparecendo como ganho, com a página
no ar para quem decide aporte. A ação é corrigir e republicar, ou
retirar até corrigir. CSV que o usuário importou torto, gráfico lento
com carteira grande e cotação de demonstração vencida não chamam
ninguém fora de hora: são limite conhecido da ferramenta, tratado em
horário normal sem fingir urgência que não existe.
