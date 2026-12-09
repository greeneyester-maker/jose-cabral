# O crescimento da campanha não paga a campanha.

Dados sintéticos.

Um antes/depois não valida tendências paralelas. Seleção das lojas, concorrência e canibalização podem alterar a estimativa. Associação de cesta não demonstra causalidade nem receita incremental; custos de servir a campanha não foram incluídos.

## Fontes
- trade_comparacao: Grupo × período. Grupos comparáveis de 100 lojas cada, sem sobreposição; períodos de mesma duração.
- cesta_pedidos: Combinação exclusiva de presença de A/B em pedidos. Base independente da campanha; sem vínculo causal entre as duas.

## Fórmulas
- Incremental = (ação depois − ação antes) − (controle depois − controle antes)
- ROI = (margem incremental − verba) ÷ verba
- Suporte = pedidos A e B ÷ todos; confiança = pedidos A e B ÷ pedidos A
- Lift = confiança ÷ frequência de B em todos os pedidos

## Premissas
Piloto futuro com 220 oportunidades equivalentes às cestas somente A; R$ 80 de contribuição por B adicional e R$ 500 de custo fixo do teste. Sem desconto ou canibalização. Adesão incremental precisa ser medida contra controle.

SQL: importar os CSVs com nomes e tipos corretos. M: consulta em branco no Editor Avançado; bases embutidas. SQL e M validados por execução automatizada em `npm test` (sql.js e parser M).
