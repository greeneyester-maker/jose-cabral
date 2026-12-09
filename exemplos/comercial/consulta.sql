-- Base: vendas_canal (CSV deste case). Taxas em frações.
SELECT regiao,
  1.0 * SUM(receita) / NULLIF(SUM(meta), 0) AS atingimento,
  1.0 * SUM(clientes_ativos) / NULLIF(SUM(carteira), 0) AS positivacao,
  SUM(estoque_inicial + sell_in - sell_out) AS estoque_final,
  1.0 * SUM(sell_out) / NULLIF(SUM(estoque_inicial + sell_in), 0) AS sell_through,
  30.0 * SUM(estoque_inicial + sell_in - sell_out) / NULLIF(SUM(sell_out), 0) AS dias_estoque,
  1.0 * SUM(receita) / NULLIF(SUM(pedidos), 0) AS ticket_medio
FROM vendas_canal
WHERE mes = 'M2'
GROUP BY regiao;