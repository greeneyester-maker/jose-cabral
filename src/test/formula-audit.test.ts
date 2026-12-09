// @vitest-environment node
/**
 * Auditoria executável dos cinco cases:
 *  1. Sincronia: exemplos/<case>/{CSV,consulta.sql,power-query.m} espelham o código.
 *  2. SQL: a consulta de cada case é executada no sql.js sobre o próprio CSV exportado
 *     e os resultados são comparados com as medidas TypeScript.
 *  3. M: cada snippet é validado pelo parser oficial do Power Query (@microsoft/powerquery-parser).
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createRequire } from "node:module";
import initSqlJs from "sql.js";
import { DefaultSettings, TaskUtils } from "@microsoft/powerquery-parser";
import { beforeAll, describe, expect, it } from "vitest";

import {
  commercialRows,
  commercialMeasures,
  pricingBridge,
  pricingRows,
  serviceMeasures,
  categoryMeasures,
  digitalMeasures,
  digitalRows,
  executiveCases,
  sourceCsv,
} from "@/lib/executive-analysis";
import { powerQueryExamples } from "@/lib/power-query-examples";

const root = resolve(import.meta.dirname, "../..");
const caseIds = ["comercial", "pricing", "servico", "categoria", "digital"] as const;
type CaseId = (typeof caseIds)[number];

const readExample = (id: CaseId, file: string) =>
  readFileSync(resolve(root, "exemplos", id, file), "utf8");
// Normaliza quebras de linha e espaços laterais para comparar conteúdo.
const normalize = (text: string) => text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trim();

type SqlRow = (number | string | null | Uint8Array)[];

let SQL: initSqlJs.SqlJsStatic;

beforeAll(async () => {
  const require = createRequire(import.meta.url);
  // O entry point main do sql.js fica em dist/ junto do sql-wasm.wasm.
  const distDir = dirname(require.resolve("sql.js"));
  SQL = await initSqlJs({ locateFile: (file: string) => resolve(distDir, file) });
});

function parseCsv(text: string): { columns: string[]; rows: (string | number)[][] } {
  const lines = normalize(text).split("\n").filter(line => line.length > 0);
  const split = (line: string) =>
    line.split(";").map(field => /^"([\s\S]*)"$/.exec(field)?.[1] ?? field);
  return {
    columns: split(lines[0] ?? ""),
    rows: lines.slice(1).map(line =>
      split(line).map(value => (/^-?\d+(\.\d+)?$/.test(value) ? Number(value) : value)),
    ),
  };
}

function loadTable(name: string, text: string) {
  const { columns, rows } = parseCsv(text);
  const db = new SQL.Database();
  db.run(`CREATE TABLE ${name} (${columns.map(column => `"${column}"`).join(", ")})`);
  const placeholders = columns.map(() => "?").join(", ");
  for (const row of rows) db.run(`INSERT INTO ${name} VALUES (${placeholders})`, row as never);
  return db;
}

function runSql(db: initSqlJs.Database, sql: string) {
  const results = db.exec(sql);
  return results.map(result => ({
    columns: result.columns,
    rows: result.values as SqlRow[],
  }));
}

const cell = (row: SqlRow, column: string, columns: string[]) => {
  const index = columns.indexOf(column);
  const value = row[index];
  expect(typeof value, `coluna ${column} deveria ser numérica`).toBe("number");
  return value as number;
};

const findCase = (id: CaseId) => executiveCases.find(example => example.id === id);

describe("Exemplos exportados espelham o código", () => {
  it.each(caseIds)("%s: consulta.sql idêntico ao código", id => {
    expect(normalize(readExample(id, "consulta.sql"))).toBe(normalize(findCase(id)?.sql ?? ""));
  });
  it.each(caseIds)("%s: power-query.m idêntico ao snippet M", id => {
    expect(normalize(readExample(id, "power-query.m"))).toBe(normalize(powerQueryExamples[id]?.code ?? ""));
  });
  it.each(caseIds)("%s: CSVs idênticos às linhas exportadas", id => {
    for (const source of findCase(id)?.sources ?? []) {
      expect(normalize(readExample(id, `${source.name}.csv`))).toBe(normalize(sourceCsv(source)));
    }
  });
});

describe("Case 01 — Saúde comercial (SQL executado)", () => {
  it("reproduz as medidas por região em M2", () => {
    const db = loadTable("vendas_canal", readExample("comercial", "vendas_canal.csv"));
    const [result] = runSql(db, findCase("comercial")?.sql ?? "");
    expect(result).toBeDefined();
    if (!result) return;
    const expected = commercialRows
      .filter(row => row.month === "M2")
      .map(row => [
        row.region,
        row.revenue / row.target,
        row.active / row.accounts,
        row.opening + row.sellIn - row.sellOut,
        row.sellOut / (row.opening + row.sellIn),
        ((row.opening + row.sellIn - row.sellOut) / row.sellOut) * 30,
        row.revenue / row.orders,
      ]);
    expect(result.rows).toHaveLength(expected.length);
    // GROUP BY não garante ordem: indexa as linhas do SQL por região.
    const byRegion = new Map<string, { row: SqlRow; columns: string[] }>();
    for (const row of result.rows) byRegion.set(String(row[0]), { row, columns: result.columns });
    expected.forEach(values => {
      const found = byRegion.get(String(values[0]));
      expect(found, `regiao ${String(values[0])} deveria existir na saída SQL`).toBeDefined();
      if (!found) return;
      const { row, columns } = found;
      expect(cell(row, "atingimento", columns)).toBeCloseTo(values[1] as number, 6);
      expect(cell(row, "positivacao", columns)).toBeCloseTo(values[2] as number, 6);
      expect(cell(row, "estoque_final", columns)).toBeCloseTo(values[3] as number, 6);
      expect(cell(row, "sell_through", columns)).toBeCloseTo(values[4] as number, 6);
      expect(cell(row, "dias_estoque", columns)).toBeCloseTo(values[5] as number, 6);
      expect(cell(row, "ticket_medio", columns)).toBeCloseTo(values[6] as number, 6);
    });
    db.close();
  });
  it("as medidas consolidadas batem com o módulo TypeScript", () => {
    const db = loadTable("vendas_canal", readExample("comercial", "vendas_canal.csv"));
    const [result] = runSql(db, `
      SELECT
        1.0 * SUM(CASE WHEN mes = 'M2' THEN receita ELSE 0 END) / NULLIF(SUM(CASE WHEN mes = 'M2' THEN meta ELSE 0 END), 0) AS attainment,
        1.0 * SUM(CASE WHEN mes = 'M2' THEN sell_in ELSE 0 END) / NULLIF(SUM(CASE WHEN mes = 'M1' THEN sell_in ELSE 0 END), 0) - 1 AS sell_in_growth,
        1.0 * SUM(CASE WHEN mes = 'M2' THEN sell_out ELSE 0 END) / NULLIF(SUM(CASE WHEN mes = 'M1' THEN sell_out ELSE 0 END), 0) - 1 AS sell_out_growth,
        1.0 * SUM(CASE WHEN mes = 'M2' THEN clientes_ativos ELSE 0 END) / NULLIF(SUM(CASE WHEN mes = 'M2' THEN carteira ELSE 0 END), 0) AS coverage,
        1.0 * SUM(CASE WHEN mes = 'M1' THEN clientes_ativos ELSE 0 END) / NULLIF(SUM(CASE WHEN mes = 'M1' THEN carteira ELSE 0 END), 0) AS previous_coverage,
        30.0 * SUM(CASE WHEN mes = 'M2' THEN estoque_inicial + sell_in - sell_out ELSE 0 END) / NULLIF(SUM(CASE WHEN mes = 'M2' THEN sell_out ELSE 0 END), 0) AS stock_days,
        1.0 * SUM(CASE WHEN mes = 'M2' THEN sell_out ELSE 0 END) / NULLIF(SUM(CASE WHEN mes = 'M2' THEN estoque_inicial + sell_in ELSE 0 END), 0) AS sell_through
      FROM vendas_canal`);
    const row = result?.rows[0] ?? [];
    const columns = result?.columns ?? [];
    expect(cell(row, "attainment", columns)).toBeCloseTo(commercialMeasures.attainment, 6);
    expect(cell(row, "sell_in_growth", columns)).toBeCloseTo(commercialMeasures.sellInGrowth, 6);
    expect(cell(row, "sell_out_growth", columns)).toBeCloseTo(commercialMeasures.sellOutGrowth, 6);
    expect(cell(row, "coverage", columns)).toBeCloseTo(commercialMeasures.coverage, 6);
    expect(cell(row, "previous_coverage", columns)).toBeCloseTo(commercialMeasures.previousCoverage, 6);
    expect(cell(row, "stock_days", columns)).toBeCloseTo(commercialMeasures.stockDays, 6);
    expect(cell(row, "sell_through", columns)).toBeCloseTo(7900 / 18800, 6);
    db.close();
  });
});

describe("Case 02 — Preço e rentabilidade (SQL executado)", () => {
  it("a ponte volume → mix → preço fecha com resíduo zero", () => {
    const db = loadTable("preco_mix", readExample("pricing", "preco_mix.csv"));
    const [result] = runSql(db, findCase("pricing")?.sql ?? "");
    const row = result?.rows[0] ?? [];
    const columns = result?.columns ?? [];
    expect(cell(row, "receita_base", columns)).toBeCloseTo(pricingBridge.baseline, 6);
    expect(cell(row, "volume", columns)).toBeCloseTo(pricingBridge.volume, 6);
    expect(cell(row, "mix", columns)).toBeCloseTo(pricingBridge.mix, 6);
    expect(cell(row, "preco", columns)).toBeCloseTo(pricingBridge.price, 6);
    expect(cell(row, "receita_atual", columns)).toBeCloseTo(pricingBridge.current, 6);
    expect(cell(row, "residuo", columns)).toBeCloseTo(0, 9);
    db.close();
  });
  it("margem bruta e contribuição de M2 batem com as evidências", () => {
    const db = loadTable("preco_mix", readExample("pricing", "preco_mix.csv"));
    const [result] = runSql(db, `
      SELECT SUM(q1 * (p1 - custo_unitario)) AS margem_bruta,
        SUM(q1 * (p1 - custo_unitario - frete_unitario - comissao_unitaria)) AS contribuicao
      FROM preco_mix`);
    const row = result?.rows[0] ?? [];
    const columns = result?.columns ?? [];
    const expectedMargin = pricingRows.reduce((total, r) => total + r.q1 * (r.p1 - r.cost), 0);
    const expectedContribution = pricingRows.reduce((total, r) => total + r.q1 * (r.p1 - r.cost - r.freight - r.commission), 0);
    expect(cell(row, "margem_bruta", columns)).toBeCloseTo(expectedMargin, 6);
    expect(cell(row, "contribuicao", columns)).toBeCloseTo(expectedContribution, 6);
    db.close();
  });
});

describe("Case 03 — Serviço e retenção (SQL executado)", () => {
  it("as taxas padronizadas e a soma de pesos batem com o módulo", () => {
    const db = loadTable("coortes_servico", readExample("servico", "coortes_servico.csv"));
    const [result] = runSql(db, findCase("servico")?.sql ?? "");
    const byDelivery = new Map<string, { row: SqlRow; columns: string[] }>();
    for (const row of result?.rows ?? []) {
      const index = (result?.columns ?? []).indexOf("entrega");
      byDelivery.set(String(row[index]), { row, columns: result?.columns ?? [] });
    }
    const delayed = byDelivery.get("Com atraso");
    const punctual = byDelivery.get("No prazo");
    expect(delayed).toBeDefined();
    expect(punctual).toBeDefined();
    if (!delayed || !punctual) return;
    expect(cell(delayed.row, "inatividade_padronizada", delayed.columns)).toBeCloseTo(serviceMeasures.adjustedDelayed, 6);
    expect(cell(punctual.row, "inatividade_padronizada", punctual.columns)).toBeCloseTo(serviceMeasures.adjustedPunctual, 6);
    expect(cell(delayed.row, "soma_pesos", delayed.columns)).toBeCloseTo(1, 9);
    expect(cell(punctual.row, "soma_pesos", punctual.columns)).toBeCloseTo(1, 9);
    db.close();
  });
  it("OTIF e SLA batem com as evidências", () => {
    const db = loadTable("coortes_servico", readExample("servico", "coortes_servico.csv"));
    const [result] = runSql(db, `
      SELECT 1.0 * SUM(otif) / NULLIF(SUM(clientes), 0) AS otif,
        1.0 * SUM(chamados_sla) / NULLIF(SUM(chamados), 0) AS sla,
        1.0 * SUM(soma_dias_entrega) / NULLIF(SUM(clientes), 0) AS lead_time,
        1.0 * SUM(inativos_90d) / NULLIF(SUM(clientes), 0) AS inatividade
      FROM coortes_servico`);
    const row = result?.rows[0] ?? [];
    const columns = result?.columns ?? [];
    expect(cell(row, "otif", columns)).toBeCloseTo(serviceMeasures.otif, 6);
    expect(cell(row, "sla", columns)).toBeCloseTo(serviceMeasures.sla, 6);
    expect(cell(row, "lead_time", columns)).toBeCloseTo(6, 6);
    expect(cell(row, "inatividade", columns)).toBeCloseTo(250 / 1100, 6);
    db.close();
  });
});

describe("Case 04 — Trade e cesta (SQL executado)", () => {
  it("diferença das diferenças, ROI e métricas de cesta batem com o módulo", () => {
    // As duas bases são independentes, mas o SQL do case tem duas consultas:
    // carrega as duas tabelas no mesmo banco e executa o arquivo inteiro.
    const db = loadTable("trade_comparacao", readExample("categoria", "trade_comparacao.csv"));
    const basket = parseCsv(readExample("categoria", "cesta_pedidos.csv"));
    db.run(`CREATE TABLE cesta_pedidos (${basket.columns.map(c => `"${c}"`).join(", ")})`);
    const placeholders = basket.columns.map(() => "?").join(", ");
    for (const row of basket.rows) db.run(`INSERT INTO cesta_pedidos VALUES (${placeholders})`, row as never);

    const [tradeResult, basketResult] = runSql(db, readExample("categoria", "consulta.sql"));
    const row = tradeResult?.rows[0] ?? [];
    const columns = tradeResult?.columns ?? [];
    expect(cell(row, "margem_incremental", columns)).toBeCloseTo(categoryMeasures.incrementalMargin, 6);
    expect(cell(row, "investimento", columns)).toBeCloseTo(5000, 6);
    expect(cell(row, "resultado", columns)).toBeCloseTo(categoryMeasures.incrementalResult, 6);
    expect(cell(row, "roi", columns)).toBeCloseTo(categoryMeasures.roi, 6);

    const basketRow = basketResult?.rows[0] ?? [];
    const basketColumns = basketResult?.columns ?? [];
    expect(cell(basketRow, "suporte", basketColumns)).toBeCloseTo(categoryMeasures.support, 6);
    expect(cell(basketRow, "confianca", basketColumns)).toBeCloseTo(categoryMeasures.confidence, 6);
    expect(cell(basketRow, "lift", basketColumns)).toBeCloseTo(categoryMeasures.lift, 6);
    db.close();
  });
});

describe("Case 05 — Aquisição digital (SQL executado)", () => {
  it("os indicadores por canal batem com o módulo", () => {
    const db = loadTable("aquisicao_funil", readExample("digital", "aquisicao_funil.csv"));
    const [result] = runSql(db, findCase("digital")?.sql ?? "");
    const expected = digitalRows.map(row => [
      row.channel,
      row.revenue / row.media,
      (row.media + row.acquisitionOther) / row.clients,
      row.revenue - row.productCost - row.variableCost,
      row.revenue - row.productCost - row.variableCost - row.media - row.acquisitionOther,
      row.clients / row.checkouts,
      (2.5 * (row.revenue - row.productCost - row.variableCost)) / row.clients,
    ]);
    expected.forEach((values, index) => {
      const row = result?.rows[index];
      const columns = result?.columns ?? [];
      expect(row?.[0]).toBe(values[0]);
      expect(cell(row ?? [], "roas", columns)).toBeCloseTo(values[1] as number, 6);
      expect(cell(row ?? [], "cac", columns)).toBeCloseTo(values[2] as number, 6);
      expect(cell(row ?? [], "contribuicao_antes_aquisicao", columns)).toBeCloseTo(values[3] as number, 6);
      expect(cell(row ?? [], "resultado", columns)).toBeCloseTo(values[4] as number, 6);
      expect(cell(row ?? [], "conversao_final", columns)).toBeCloseTo(values[5] as number, 6);
      expect(cell(row ?? [], "ltv_hipotetico", columns)).toBeCloseTo(values[6] as number, 6);
    });
    db.close();
  });
  it("os indicadores consolidados batem com o módulo", () => {
    const db = loadTable("aquisicao_funil", readExample("digital", "aquisicao_funil.csv"));
    const [result] = runSql(db, `
      SELECT 1.0 * SUM(receita) / NULLIF(SUM(midia), 0) AS roas,
        1.0 * SUM(midia + outros_custos_aquisicao) / NULLIF(SUM(novos_clientes), 0) AS cac,
        SUM(receita - custo_produtos - custos_variaveis) - SUM(midia + outros_custos_aquisicao) AS resultado,
        2.5 * SUM(receita - custo_produtos - custos_variaveis) / NULLIF(SUM(novos_clientes), 0) AS ltv
      FROM aquisicao_funil`);
    const row = result?.rows[0] ?? [];
    const columns = result?.columns ?? [];
    expect(cell(row, "roas", columns)).toBeCloseTo(digitalMeasures.roas, 6);
    expect(cell(row, "cac", columns)).toBeCloseTo(digitalMeasures.cac, 6);
    expect(cell(row, "resultado", columns)).toBeCloseTo(digitalMeasures.contribution, 6);
    expect(cell(row, "ltv", columns)).toBeCloseTo(digitalMeasures.modeledLtv, 6);
    db.close();
  });
});

describe("Linguagem M validada pelo parser do Power Query", () => {
  it.each(caseIds)("%s: snippet M sem erros de sintaxe", async id => {
    const task = await TaskUtils.tryLexParse(DefaultSettings, powerQueryExamples[id]?.code ?? "");
    expect(TaskUtils.isOk(task), `M de ${id} deveria ser sintaticamente válido`).toBe(true);
  });
  it.each(caseIds)("%s: snippet M embeda a própria base (#table)", id => {
    const code = powerQueryExamples[id]?.code ?? "";
    expect(code).toContain("#table(");
    expect(code.trimStart().startsWith("let")).toBe(true);
    expect(code).toMatch(/\bin\s/);
  });
});