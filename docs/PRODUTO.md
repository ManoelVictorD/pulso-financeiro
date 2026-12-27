# Produto — Pulso Financeiro — sinta o risco da sua carteira

A carteira como campo 3D de partículas (tamanho = peso, cor = performance) + gráfico de precisão com candles e médias móveis 50/200 + simulador de crescimento de R$ 10 mil. Dados de exemplo.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## ESP-01 Produto: práticas vigentes (passada de 27/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros. As oito práticas desta passada: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star, Kano, CD3, pré-mortem, mapeamento de suposições, mapa de impacto e teste de porta falsa.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

| Toggle | Tipo | Dono | Remoção | Teste nos dois estados |
|---|---|---|---|---|
| importação da carteira por CSV validado, tudo local | liberação | mantenedor | remover se o formato de entrada mudar com migração provada | CSV válido entra e CSV inválido é recusado com erro claro |
| simulador de crescimento com taxa informada pela pessoa | ops | mantenedor | sem remoção, é projeção didática revisada a cada texto de aviso | projeção com aviso de que não é promessa, conferida |

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): carteiras importadas ou de exemplo em que a pessoa aponta o ativo grande e vermelho e a queda desde o pico, com a tabela acessível dizendo o mesmo que o campo 3D. Definição registrada sem telemetria coletada hoje; métrica como hipótese e instrumentação futura local, sem inventar dado.

Oportunidades a partir da dor real:
- extrato e planilha mostram número parado e o risco não é sentido
- posição concentrada só aparece quando já caiu
- gráfico bonito sem tabela exclui quem usa teclado ou leitor de tela
- dado de exemplo pode ser lido como preço real e virar decisão

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| campo 3D de partículas com tamanho igual a peso e cor igual a performance, mais gráfico de precisão e tabela | adotada | risco sentido no campo e conferido no número |
| planilha de pesos com semáforo | descartada | é o formato que já não faz sentir o risco |
| recomendação de compra e venda por ativo | descartada | produto não é consultoria e dado é de exemplo |

Hipótese e teste de suposição com limiar antes de construir: ver o aglomerado grande e vermelho faz a pessoa apontar a concentração antes de ler a tabela. Teste: carteira de exemplo com ativo concentrado em queda; limiar hipotético de apontar o ativo e a queda desde o pico. Sem amostra coletada.

### Kano (hipótese, sem amostra)

Classificação hipotética com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| dado de exemplo declarado como fictício em toda tela | obrigatória | exemplo lido como real vira decisão errada |
| tabela acessível com os mesmos dados do campo 3D | obrigatória | gráfico sem equivalente exclui quem não vê o campo |
| importação CSV local validada por schema | desempenho | quanto mais fácil trazer a carteira, mais pessoal o risco |
| métricas de risco em linguagem simples | desempenho | volatilidade sem tradução não muda decisão |
| queda desde o pico da carteira em destaque | atrativa | mostra o tombo que o extrato esconde |
| simulador com aporte e taxa informados | atrativa | projeção didática sem promessa de rentabilidade |
| tema visual do campo de partículas | indiferente | não decide concentração; justificativa registrada |
| contador decorativo de ativos | indiferente | ajuda pouco; mantido só com custo baixo |
| recomendar comprar ou vender ativo | reversa | consultoria sem base e com dado fictício; recusado |
| buscar preço real com a carteira enviada | reversa | carteira sairia do navegador; recusado |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto, unidade relativa própria deste repo, sem dado financeiro medido. Duração até resultado utilizável em semanas, também estimada. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão. Recalcular quando escopo ou prazo mudar.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas, estimativa) | CD3 |
|---|---:|---:|---:|
| aviso de concentração quando um ativo passa do peso declarado | 14 | 2 | 7 |
| guia de leitura do drawdown em linguagem simples | 6 | 1 | 6 |
| importação de CSV de corretora com colunas variadas | 11 | 3 | 3,67 |
| comparação da carteira com e sem o ativo concentrado | 9 | 2,5 | 3,6 |
| resumo imprimível do risco para conversar com o assessor | 4 | 1,5 | 2,67 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas escritas antes da discussão, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono da mitigação:

- Causa: dado fictício é usado como preço real. Resposta: mitigação: declaração de exemplo em tela e nenhum preço real buscado; dono: mantenedor.
- Causa: campo 3D impressiona e a tabela é ignorada. Resposta: mitigação: mesmo dado em texto operável por teclado; dono: mantenedor.
- Causa: CSV da pessoa vaza por algum caminho. Resposta: sinal precoce: tudo local e validado por schema; decisão: nenhum envio, com trava em teste; dono: mantenedor.
- Causa: simulador vira promessa de ganho. Resposta: mitigação: projeção didática com taxa informada e aviso explícito; dono: mantenedor.
- Causa: WebGPU falha e a tela fica vazia. Resposta: mitigação: fallback WebGL2 e tabela sempre presente; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro pelo teste mais barato registrado; opinião sem observação conta como ausência de evidência. Decisão de perseverar, pivotar ou encerrar registrada com o resultado do teste.

| Suposição | Tipo | Importância | Evidência | Teste mais barato do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| pequeno investidor sente a concentração no campo 3D | desejabilidade | alta | baixa | carteira de exemplo concentrada e pergunta onde dói | perseverar se apontar o ativo; reforçar a tabela se não apontar |
| linguagem simples de risco basta sem virar analista | desejabilidade | alta | baixa | explicar drawdown com as próprias palavras após a tela | perseverar; reescrever a explicação onde travar |
| CSV local é aceito sem medo de vazar a carteira | viabilidade | média | baixa | importar CSV de exemplo observando a reação ao aviso local | perseverar local; explicar melhor se houver desconfiança |
| campo 3D roda sem travar em máquina comum | viabilidade | média | média | orçamento de performance medido no CI | perseverar; reduzir partícula se reprovar |
| métrica calculada de dado fictício não vira recomendação | desejabilidade | média | baixa | perguntar o que a tela recomenda, sem induzir | perseverar no aviso; reforçar se for lida como ordem |
| manter o modelo de dados de exemplo cabe em passada curta | factibilidade | baixa | média | ajustar um ativo de exemplo e rodar a suíte | perseverar se o ciclo for curto |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: carteiras importadas ou de exemplo em que a pessoa aponta o ativo grande e vermelho e a queda desde o pico, com a tabela acessível dizendo o mesmo que o campo 3D.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| pequeno investidor | aponta a concentração antes da queda virar prejuízo | aviso de concentração por peso | o aglomerado grande e vermelho é percebido |
| quem usa teclado ou leitor de tela | lê o mesmo risco na tabela acessível | tabela com os dados do campo | o texto diz o mesmo que o gráfico |
| assessor ou familiar | conversa sobre risco com resumo em linguagem simples | resumo imprimível do risco | o resumo sustenta a conversa sem prometer |
| mantenedor | recusa preço real e recomendação no produto | declaração de dado fictício | o limite dito evita decisão errada |

### Teste de porta falsa

Candidata ainda sem demanda provada: entrada para alerta de concentração da carteira importada. Ponto de entrada real no lugar onde a necessidade aparece, sugerindo disponibilidade sem cobrar por algo inexistente. Fonte: Testing Business Ideas, seção 2.5 Fake Door.

- Hipótese declarada antes da exposição: quem importou a carteira quer ser avisado quando um ativo pesar demais.
- Limiar de decisão definido antes da exposição: limiar definido antes da exposição: construir só se os pedidos de aviso forem a maioria dos cliques na janela registrada, com expostos, cliques e pedidos anotados antes da decisão.
- Registro do resultado e retirada do artefato: registro: hipótese, limiar e contagens anotados nesta seção ao fim da janela; sem exposição feita até 27/12/2026, nenhum número é afirmado. Clique leva a aviso honesto de que ainda não existe, sem coletar carteira nenhuma. Retirada: a porta sai ao fim da janela, construído ou não o alerta.
