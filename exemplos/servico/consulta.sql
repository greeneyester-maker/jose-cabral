-- Base: coortes_servico. Agregar antes de juntar os pesos.
WITH grupos AS (
  SELECT ciclo, entrega, SUM(clientes) AS clientes,
    SUM(inativos_90d) AS inativos
  FROM coortes_servico GROUP BY ciclo, entrega
), pesos AS (
  SELECT ciclo, 1.0 * SUM(clientes) /
    NULLIF((SELECT SUM(clientes) FROM coortes_servico), 0) AS peso
  FROM coortes_servico GROUP BY ciclo
)
SELECT g.entrega,
  SUM(1.0 * g.inativos / NULLIF(g.clientes, 0) * p.peso) AS inatividade_padronizada,
  SUM(p.peso) AS soma_pesos
FROM grupos g JOIN pesos p ON g.ciclo = p.ciclo
GROUP BY g.entrega;