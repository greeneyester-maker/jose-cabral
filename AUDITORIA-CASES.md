# Auditoria dos cases — resultado

**Escopo:** os cinco cases executivos da página `/analises` (`src/lib/executive-analysis.ts`,
`src/lib/power-query-examples.ts`, arquivos em `exemplos/`) e os textos exibidos.
**Data:** dezembro de 2026. **Resultado: aprovado** — nenhum erro de cálculo; correções de
rigidez aplicadas e validação passou a ser automatizada.

## Como a auditoria foi feita

Cada número exibido foi recalculado a partir das linhas-fonte; os SQL e M foram conferidos
contra essas mesmas linhas; os arquivos `exemplos/` foram comparados com o código. A validação
ficou permanente na suíte de testes (`src/test/formula-audit.test.ts`):

1. **SQL executado de verdade**: o CSV de cada case é carregado no `sql.js` e a consulta do case
   é executada; os resultados são comparados com as medidas TypeScript (tolerância 1e-6).
2. **M validado por parser oficial**: os cinco snippets passam pelo
   `@microsoft/powerquery-parser` sem erros de sintaxe.
3. **Sincronia**: `exemplos/<id>/{consulta.sql,power-query.m,*.csv}` são idênticos ao código
   (verificado byte a byte, módulo quebras de linha).

Resultado da execução: **34 testes de auditoria, todos verdes**, dentro de uma suíte de 54 testes.

## Case 01 — Saúde comercial (`vendas_canal`)

| Item | Tela | Recomputado | Status |
|---|---|---|---|
| Atingimento M2 | 103,3% | 2.200.000 / 2.130.000 = 103,29% | ✅ |
| Sell-in M2×M1 | +22,2% | 11.000 / 9.000 − 1 = 22,22% | ✅ |
| Sell-out M2×M1 | −4,8% | 7.900 / 8.300 − 1 = −4,82% | ✅ |
| Estoque (dias) | 41,4 | 10.900 / 7.900 × 30 = 41,39 | ✅ |
| Positivação | 68,6% → 62,1% | 960/1.400 → 870/1.400 | ✅ |
| Sell-through | 42% | 7.900 / 18.800 = 42,02% | ✅ |
| Ticket médio | R$ 1.964 | 2.200.000 / 1.120 | ✅ |
| Nordeste | 49,4 dias / 50% | 2.800/1.700×30 = 49,41; 200/400 | ✅ |
| Cenário 20% | 106 / R$ 208.214 / R$ 36.154 | 530×20%; ×R$ 1.964,29; ×25% − 530×R$30 | ✅ |
| Continuidade de estoque M1→M2 | — | 3.200/1.600/1.900/1.100 conferem | ✅ |
| SQL por região (atingimento, positivação, estoque, sell-through, dias, ticket) | — | execução sql.js idêntica | ✅ |

## Case 02 — Preço e rentabilidade (`preco_mix`)

| Item | Conferido | Status |
|---|---|---|
| Ponte | 780.000 + 32.500 − 87.500 − 50.000 = 675.000, **resíduo zero** | ✅ |
| Volume / receita | +4,2% e −13,5% | ✅ |
| Margem bruta M2 | R$ 204.000 | ✅ |
| Contribuição M2 | R$ 159.800 | ✅ |
| Cenário 5% | 1.301 un.; Δcontrib +R$ 8.055; perda máxima 19,6% | ✅ |
| SQL da ponte (resíduo = 0) | execução sql.js idêntica | ✅ |

## Case 03 — Serviço e retenção (`coortes_servico`)

| Item | Conferido | Status |
|---|---|---|
| Padronização | 35,45% (com atraso) vs 18,18% (no prazo); diferença 17,3 p.p. | ✅ |
| Taxas brutas | 36,7% vs 17,5% | ✅ |
| OTIF | 750 / 1.100 = 68,18% | ✅ |
| SLA | 205 / 320 = 64,06% | ✅ |
| Lead time | 6 dias | ✅ |
| Inatividade da coorte | 250 / 1.100 = 22,73% | ✅ |
| Cenário 20% | 22 recuperações; R$ 7.500; R$ 3.060; breakeven 14,2% | ✅ |
| Pesos | 72,73% + 27,27% = 100% nos dois grupos (soma_pesos = 1) | ✅ |
| SQL de padronização | execução sql.js idêntica | ✅ |

## Case 04 — Trade e cesta (`trade_comparacao`, `cesta_pedidos`)

| Item | Conferido | Status |
|---|---|---|
| Diferença das diferenças | 400 − 180 = 220 unidades | ✅ |
| Margem incremental | 2.000 − 7.200 = −R$ 5.200 | ✅ |
| Resultado após verba | −R$ 10.200 | ✅ |
| ROI incremental | −204% | ✅ |
| Suporte / confiança / lift | 18% / 45% / 1,5× | ✅ |
| Penetração A / B | 40% / 30% | ✅ |
| Cenário 20% | 220 oportunidades; 44 pedidos; R$ 3.020 | ✅ |
| SQL das duas bases | execução sql.js idêntica | ✅ |

## Case 05 — Aquisição digital (`aquisicao_funil`)

| Item | Conferido | Status |
|---|---|---|
| ROAS consolidado | 215.000 / 47.000 = 4,6× | ✅ |
| CAC completo | 58.000 / 550 = R$ 105,45 | ✅ |
| Resultado após aquisição | −R$ 1.500 | ✅ |
| LTV hipotético | R$ 257; LTV/CAC 2,4× | ✅ |
| Conversão visita → compra | 550 / 29.000 = 1,9% | ✅ |
| Receita por primeiro pedido | R$ 391 | ✅ |
| Checkout → compra | Busca 50%, Social 33,3%, Premium 25% | ✅ |
| Cenário 5 p.p. | 72,5 clientes; resultado R$ 6.425; CAC R$ 93 | ✅ |
| SQL por canal e consolidado | execução sql.js idêntica | ✅ |

## Achados da varredura textual

Todas as afirmações de "controles de qualidade" foram verificadas contra os dados: ativos ≤
carteira, inativos ≤ clientes, chamados_sla ≤ chamados, combinações da cesta somando 1.000
pedidos, funil (compras ≤ checkouts ≤ carrinhos ≤ visitas), estoque de abertura de M2 igual ao
fechamento de M1 — **todas verdadeiras**.

## Correções aplicadas

1. **Números "cravados" em textos viraram cálculo derivado** (risco de divergência futura):
   - Case 01: dias de estoque e cobertura do Nordeste (`2800/1700*30`, `200/400`).
   - Case 02: preço, margem, frete, comissão e contribuição da Linha A (antes literais).
   - Case 03: pesos dos ciclos (`800/1100`, `300/1100`) e totais 110/300 do cenário.
   - Case 04: crescimento de 40% da ação; unidades 400/180; margens R$ 2.000/R$ 7.200;
     45% de confiança; 1.000 pedidos fictícios.
   - Case 05: conversões 25%/50% do checkout.
2. **Formulações precisas**: OTIF passa a declarar o denominador (clientes, um primeiro pedido
   por cliente); LTV hipotético passa a dizer "contribuição média por cliente".
3. **Etapa M renomeada** no case comercial (`Carteira` → `Positivacao`) para o nome da etapa
   corresponder à coluna produzida; `exemplos/comercial/power-query.m` sincronizado.
4. **Estado de validação** atualizado nos cinco `exemplos/*/LEIA-ME.md` e no `roadmap.md`
   (item "Corrigir SQL e M dos cinco cases" concluído).

## O que a auditoria não cobre

- Execução dos snippets **dentro do Power BI Desktop** (validação de sintaxe pelo parser não
  substitui a execução real com os mecanismos do Power Query).
- Inferência estatística/causal: os cases são descritivos por decisão metodológica; as premissas
  de cada cenário estão declaradas nas próprias páginas.
- Auditoria formal de acessibilidade (WCAG) e desempenho em campo.

## Reproduzir

```bash
npm install
npm test            # inclui src/test/formula-audit.test.ts (34 verificações)
```