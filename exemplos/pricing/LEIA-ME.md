# Vender mais pode gerar menos valor.

Dados sintéticos.

O efeito preço é descritivo, não uma estimativa causal de elasticidade. A ponte depende da ordem escolhida; custos de M1 não estão disponíveis para atribuir a variação da margem entre períodos.

## Fontes
- preco_mix: Uma linha de produtos; preços líquidos unitários e quantidades comparáveis de M1/M2. Custos variáveis de M2.

## Fórmulas
- Preço médio base = Σ(q0 × p0) ÷ Σq0
- Volume = (Σq1 − Σq0) × preço médio base
- Mix = Σ(q1 × p0) − Σq1 × preço médio base
- Preço = Σ[q1 × (p1 − p0)]
- Cenário: quantidade nova = q1 × (preço novo ÷ p1)^−1,5

## Premissas
Elasticidade constante assumida de −1,5; custos unitários fixos em R$ 143 (produto + frete + comissão). Sem novos custos fixos, restrições ou reação competitiva. Não é recomendação automática de reajuste.

SQL: importar os CSVs com nomes e tipos corretos. M: consulta em branco no Editor Avançado; bases embutidas. SQL e M validados por execução automatizada em `npm test` (sql.js e parser M).
