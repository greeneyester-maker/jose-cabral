-- Base 1: trade_comparacao. Verba deduzida uma única vez.
WITH totais AS (
  SELECT SUM(CASE
    WHEN grupo = 'Ação' AND periodo = 'Depois' THEN receita - custo_produtos
    WHEN grupo = 'Ação' AND periodo = 'Antes' THEN -(receita - custo_produtos)
    WHEN grupo = 'Controle' AND periodo = 'Depois' THEN -(receita - custo_produtos)
    WHEN grupo = 'Controle' AND periodo = 'Antes' THEN receita - custo_produtos
    ELSE NULL END) AS margem_incremental,
    SUM(verba) AS investimento
  FROM trade_comparacao
)
SELECT margem_incremental, investimento,
  margem_incremental - investimento AS resultado,
  1.0 * (margem_incremental - investimento) / NULLIF(investimento, 0) AS roi
FROM totais;

-- Base 2: cesta_pedidos. Independente da campanha; não fazer JOIN.
-- Linhas agregadas: ponderar pela quantidade de pedidos, não COUNT(*).
WITH cesta AS (
  SELECT SUM(pedidos) AS total, SUM(pedidos * tem_a) AS pedidos_a,
    SUM(pedidos * tem_b) AS pedidos_b,
    SUM(pedidos * tem_a * tem_b) AS pedidos_ab
  FROM cesta_pedidos
)
SELECT 1.0 * pedidos_ab / NULLIF(total, 0) AS suporte,
  1.0 * pedidos_ab / NULLIF(pedidos_a, 0) AS confianca,
  (1.0 * pedidos_ab / NULLIF(pedidos_a, 0)) /
    NULLIF(1.0 * pedidos_b / NULLIF(total, 0), 0) AS lift
FROM cesta;