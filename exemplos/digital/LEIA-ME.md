# ROAS alto. Resultado imediato negativo.

Dados sintéticos.

Demonstração acadêmica com coortes sintéticas e atribuição simplificada. ROAS atribuído não prova incrementalidade. LTV não considera tempo, desconto, heterogeneidade de recompra ou novos custos de atendimento. A melhoria do funil pode alterar ticket e mix.

## Fontes
- aquisicao_funil: Um canal de aquisição, 30 dias, coortes disjuntas atribuídas pelo primeiro contato. Uma primeira compra por cliente; custos em reais.

## Fórmulas
- CAC = (mídia + outros custos de aquisição) ÷ novos clientes
- Resultado = receita − produto − custos variáveis − aquisição
- LTV hipotético = contribuição média por cliente × 2,5 pedidos totais
- Pedidos extras = checkouts × melhoria em pontos percentuais

## Premissas
Aumento em pontos percentuais em cada canal, mantendo checkouts, mídia, ticket e custos unitários. Uma compra adicional por novo cliente; sem custo de implementação. O cenário não mede o efeito causal da melhoria.

SQL: importar os CSVs com nomes e tipos corretos. M: consulta em branco no Editor Avançado; bases embutidas. SQL e M validados por execução automatizada em `npm test` (sql.js e parser M).
