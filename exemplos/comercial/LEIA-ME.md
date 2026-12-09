# Acima da meta. Abaixo da demanda.

Dados sintéticos.

Dois meses não bastam para identificar tendência, prever demanda ou concluir que houve carregamento intencional do canal. Faltam histórico por SKU, estoques em trânsito e identificação de contas.

## Fontes
- vendas_canal: Uma região por mês; unidades equivalentes. Meses fictícios de 30 dias, carteira disjunta por região.

## Fórmulas
- Estoque final = estoque inicial + sell-in − sell-out
- Dias de estoque = estoque final ÷ sell-out mensal × 30
- Positivação = clientes com pedido ÷ carteira elegível
- Sell-through = sell-out ÷ (estoque inicial + sell-in)

## Premissas
Hipótese, não previsão: contato com todas as 530 contas a R$ 30 por conta; cada adesão gera um pedido ao ticket médio atual, com contribuição de 25%. Capacidade e estoque devem ser validados.

SQL: importar os CSVs com nomes e tipos corretos. M: consulta em branco no Editor Avançado; bases embutidas. SQL e M validados por execução automatizada em `npm test` (sql.js e parser M).
