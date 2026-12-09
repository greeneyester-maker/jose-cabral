# Antes de chamar de churn, controle o ciclo.

Dados sintéticos.

Dados agregados não permitem modelagem individual, tempo até recompra ou inferência causal. O ajuste por ciclo é limitado; a janela de 90 dias e o SLA de 48 horas são premissas fictícias, não regras universais.

## Fontes
- coortes_servico: Ciclo × condição do primeiro pedido. Clientes sem duplicidade, chamados podem ser múltiplos. Todos com 90 dias de acompanhamento.

## Fórmulas
- Taxa do estrato = inativos ÷ clientes do estrato
- Peso do ciclo = clientes do ciclo ÷ clientes da coorte
- Taxa padronizada = Σ(taxa do ciclo × peso comum)
- OTIF = primeiros pedidos no prazo E completos ÷ clientes da coorte (um primeiro pedido por cliente)

## Premissas
Um pedido incremental de R$ 1.600 por recuperado, com contribuição de 30%; contato com os 300 clientes atrasados a R$ 25 cada. Recuperação deve ser incremental frente ao controle, não recompra espontânea.

SQL: importar os CSVs com nomes e tipos corretos. M: consulta em branco no Editor Avançado; bases embutidas. SQL e M validados por execução automatizada em `npm test` (sql.js e parser M).
