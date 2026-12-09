-- Base: aquisicao_funil. Uma primeira compra por novo cliente.
SELECT canal,
  1.0 * receita / NULLIF(midia, 0) AS roas,
  1.0 * (midia + outros_custos_aquisicao) / NULLIF(novos_clientes, 0) AS cac,
  receita - custo_produtos - custos_variaveis AS contribuicao_antes_aquisicao,
  receita - custo_produtos - custos_variaveis - midia - outros_custos_aquisicao AS resultado,
  1.0 * novos_clientes / NULLIF(checkouts, 0) AS conversao_final,
  2.5 * (receita - custo_produtos - custos_variaveis) / NULLIF(novos_clientes, 0) AS ltv_hipotetico
FROM aquisicao_funil;