-- Base: preco_mix. Ponte aditiva volume → mix → preço.
WITH totais AS (
  SELECT SUM(q0) AS q0_total, SUM(q1) AS q1_total,
    SUM(q0 * p0) AS receita_base, SUM(q1 * p1) AS receita_atual,
    SUM(q1 * p0) AS receita_mix, SUM(q1 * (p1 - p0)) AS preco
  FROM preco_mix
), ponte AS (
  SELECT receita_base, receita_atual, preco,
    (q1_total - q0_total) * (1.0 * receita_base / NULLIF(q0_total, 0)) AS volume,
    receita_mix - q1_total * (1.0 * receita_base / NULLIF(q0_total, 0)) AS mix
  FROM totais
)
SELECT receita_base, volume, mix, preco, receita_atual,
  receita_atual - (receita_base + volume + mix + preco) AS residuo
FROM ponte;