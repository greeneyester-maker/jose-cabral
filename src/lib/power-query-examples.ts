import { executiveCases, type SourceTable } from './executive-analysis';

export type PowerQueryExample = { purpose: string; input: string; result: string; code: string };

// Embed the exact exported rows so snippets run without other queries or file paths.
const mLiteral = (value: string | number) => typeof value === 'number'
  ? String(value) : `"${value.replaceAll('"', '""')}"`;
export function sourceM(source: SourceTable) {
  return `${source.name} = #table(
        {${source.columns.map(mLiteral).join(', ')}},
        {
${source.rows.map(row => `            {${row.map(mLiteral).join(', ')}}`).join(',\n')}
        }
    ),`;
}
function embeddedSource(caseId: string) {
  const source = executiveCases.find(example => example.id === caseId)?.sources[0];
  if (!source) throw new Error(`Missing source for M case: ${caseId}`);
  return sourceM(source);
}
export const powerQueryExamples: Record<string, PowerQueryExample> = {
  comercial: {
    purpose: 'Consolidar o desempenho por região com denominadores ponderados e calcular o estoque de fechamento.',
    input: 'Tabela vendas_canal incluída no próprio código, com as mesmas colunas e linhas do CSV disponível neste case.',
    result: 'Uma linha por região em M2, com atingimento, positivação, sell-through e dias de estoque. Taxas retornam frações: 1,033 corresponde a 103,3%.',
    code: `let
    ${embeddedSource("comercial")}
    Fonte = vendas_canal,
    Tipos = Table.TransformColumnTypes(Fonte, {
        {"mes", type text}, {"regiao", type text},
        {"sell_in", Int64.Type}, {"sell_out", Int64.Type},
        {"estoque_inicial", Int64.Type}, {"receita", type number},
        {"meta", type number}, {"clientes_ativos", Int64.Type},
        {"carteira", Int64.Type}
    }, "en-US"),
    Dividir = (n as number, d as number) as nullable number =>
        if d = 0 then null else n / d,
    Mes = Table.SelectRows(Tipos, each [mes] = "M2"),
    // Somar valores antes de calcular taxas; não usar média simples.
    Regioes = Table.Group(Mes, {"regiao"}, {
        {"Receita", each List.Sum([receita]), type number},
        {"Meta", each List.Sum([meta]), type number},
        {"Ativos", each List.Sum([clientes_ativos]), Int64.Type},
        {"Carteira", each List.Sum([carteira]), Int64.Type},
        {"Abertura", each List.Sum([estoque_inicial]), Int64.Type},
        {"Entradas", each List.Sum([sell_in]), Int64.Type},
        {"Saidas", each List.Sum([sell_out]), Int64.Type}
    }),
    Estoque = Table.AddColumn(Regioes, "EstoqueFinal",
        each [Abertura] + [Entradas] - [Saidas], type number),
    Atingimento = Table.AddColumn(Estoque, "Atingimento",
        each Dividir([Receita], [Meta]), type nullable number),
    Positivacao = Table.AddColumn(Atingimento, "Positivacao",
        each Dividir([Ativos], [Carteira]), type nullable number),
    Giro = Table.AddColumn(Positivacao, "SellThrough",
        each Dividir([Saidas], [Abertura] + [Entradas]), type nullable number),
    Dias = Table.AddColumn(Giro, "DiasEstoque",
        each Dividir([EstoqueFinal] * 30, [Saidas]), type nullable number)
in
    Dias`
  },
  pricing: {
    purpose: 'Construir a ponte aditiva de receita: volume → mix → preço, com conciliação explícita.',
    input: 'Tabela preco_mix incluída no próprio código e idêntica ao CSV deste case. q0/p0 representam M1 e q1/p1 representam M2.',
    result: 'Receita base de R$ 780.000; volume +R$ 32.500; mix −R$ 87.500; preço −R$ 50.000; receita atual de R$ 675.000. Resíduo de conciliação igual a zero.',
    code: `let
    ${embeddedSource("pricing")}
    Fonte = Table.TransformColumnTypes(preco_mix, {
        {"q0", type number}, {"p0", type number},
        {"q1", type number}, {"p1", type number}
    }, "en-US"),
    Q0 = List.Sum(Fonte[q0]),
    Q1 = List.Sum(Fonte[q1]),
    R0 = List.Sum(List.Transform(Table.ToRecords(Fonte), each [q0] * [p0])),
    R1 = List.Sum(List.Transform(Table.ToRecords(Fonte), each [q1] * [p1])),
    PrecoBase = if Q0 = 0 then error "Quantidade base igual a zero" else R0 / Q0,
    Volume = (Q1 - Q0) * PrecoBase,
    ReceitaMix = List.Sum(List.Transform(Table.ToRecords(Fonte), each [q1] * [p0])),
    Mix = ReceitaMix - Q1 * PrecoBase,
    Preco = List.Sum(List.Transform(Table.ToRecords(Fonte), each [q1] * ([p1] - [p0]))),
    Residuo = R1 - (R0 + Volume + Mix + Preco),
    // A ordem da ponte define a alocação das interações.
    Resultado = #table(type table [Etapa = text, Valor = number], {
        {"Receita M1", R0}, {"Volume", Volume}, {"Mix", Mix},
        {"Preco", Preco}, {"Receita M2", R1}, {"Residuo", Residuo}
    })
in
    Resultado`
  },
  servico: {
    purpose: 'Padronizar as taxas de inatividade usando o mesmo peso de cada ciclo de compra nos dois grupos de entrega.',
    input: 'Tabela coortes_servico incluída no próprio código, igual ao CSV deste case; acompanhamento completo de 90 dias.',
    result: 'Taxa padronizada de 35,45% com atraso e 18,18% no prazo. A junção por ciclo utiliza um único peso por ciclo, evitando multiplicar as linhas.',
    code: `let
    ${embeddedSource("servico")}
    Fonte = Table.TransformColumnTypes(coortes_servico, {
        {"ciclo", type text}, {"entrega", type text},
        {"clientes", Int64.Type}, {"inativos_90d", Int64.Type}
    }, "en-US"),
    Total = List.Sum(Fonte[clientes]),
    Ciclos = Table.Group(Fonte, {"ciclo"}, {
        {"ClientesCiclo", each List.Sum([clientes]), Int64.Type}
    }),
    Pesos = Table.AddColumn(Ciclos, "Peso",
        each if Total = 0 then error "Coorte vazia" else [ClientesCiclo] / Total,
        type number),
    Grupos = Table.Group(Fonte, {"ciclo", "entrega"}, {
        {"Clientes", each List.Sum([clientes]), Int64.Type},
        {"Inativos", each List.Sum([inativos_90d]), Int64.Type}
    }),
    Juncao = Table.NestedJoin(Grupos, {"ciclo"}, Pesos, {"ciclo"},
        "Pesos", JoinKind.LeftOuter),
    Expandir = Table.ExpandTableColumn(Juncao, "Pesos", {"Peso"}),
    Ponderar = Table.AddColumn(Expandir, "Parcela",
        each if [Clientes] = 0 then error "Estrato sem clientes"
        else [Inativos] / [Clientes] * [Peso], type number),
    // Os mesmos pesos somam 1 em cada grupo de entrega.
    Resultado = Table.Group(Ponderar, {"entrega"}, {
        {"TaxaPadronizada", each List.Sum([Parcela]), type number},
        {"SomaPesos", each List.Sum([Peso]), type number}
    })
in
    Resultado`
  },
  categoria: {
    purpose: 'Calcular a diferença das diferenças em margem e o ROI incremental, deduzindo a verba apenas uma vez.',
    input: 'Tabela trade_comparacao incluída no próprio código, igual ao CSV deste case. Ação e controle têm 100 lojas cada. A base cesta_pedidos é independente e não é cruzada com a campanha.',
    result: 'Margem incremental estimada de −R$ 5.200; resultado após verba de −R$ 10.200; ROI de −204%. O cálculo depende da hipótese de tendências paralelas.',
    code: `let
    ${embeddedSource("categoria")}
    Fonte = Table.TransformColumnTypes(trade_comparacao, {
        {"grupo", type text}, {"periodo", type text},
        {"receita", type number}, {"custo_produtos", type number},
        {"verba", type number}
    }, "en-US"),
    Margem = Table.AddColumn(Fonte, "MargemBruta",
        each [receita] - [custo_produtos], type number),
    Delta = Table.AddColumn(Margem, "MargemAssinada",
        each (if [periodo] = "Depois" then 1
              else if [periodo] = "Antes" then -1
              else error "Periodo inesperado") * [MargemBruta], type number),
    // O crescimento do controle é subtraído do crescimento da ação.
    Comparacao = Table.AddColumn(Delta, "ParcelaIncremental",
        each (if [grupo] = "Ação" then 1
              else if [grupo] = "Controle" then -1
              else error "Grupo inesperado") * [MargemAssinada], type number),
    Incremental = List.Sum(Comparacao[ParcelaIncremental]),
    Investimento = List.Sum(Fonte[verba]),
    Resultado = Incremental - Investimento,
    ROI = if Investimento = 0 then null else Resultado / Investimento,
    Saida = #table(
        type table [MargemIncremental = number, Verba = number,
                    Resultado = number, ROI = nullable number],
        {{Incremental, Investimento, Resultado, ROI}}
    )
in
    Saida`
  },
  digital: {
    purpose: 'Separar receita atribuída, CAC completo, resultado após aquisição e conversão final do funil.',
    input: 'Tabela aquisicao_funil incluída no próprio código, igual ao CSV deste case; uma primeira compra por novo cliente. Exercício da especialização, não campanha realizada.',
    result: 'Indicadores por canal. ROAS e conversão usam seus próprios denominadores; resultado deduz produto, custos variáveis e todos os custos de aquisição.',
    code: `let
    ${embeddedSource("digital")}
    Fonte = Table.TransformColumnTypes(aquisicao_funil, {
        {"midia", type number}, {"outros_custos_aquisicao", type number},
        {"checkouts", Int64.Type}, {"novos_clientes", Int64.Type},
        {"receita", type number}, {"custo_produtos", type number},
        {"custos_variaveis", type number}
    }, "en-US"),
    Dividir = (n as number, d as number) as nullable number =>
        if d = 0 then null else n / d,
    Aquisicao = Table.AddColumn(Fonte, "CustoAquisicao",
        each [midia] + [outros_custos_aquisicao], type number),
    ROAS = Table.AddColumn(Aquisicao, "ROAS",
        each Dividir([receita], [midia]), type nullable number),
    CAC = Table.AddColumn(ROAS, "CAC",
        each Dividir([CustoAquisicao], [novos_clientes]), type nullable number),
    Contribuicao = Table.AddColumn(CAC, "ContribuicaoAntesAquisicao",
        each [receita] - [custo_produtos] - [custos_variaveis], type number),
    Resultado = Table.AddColumn(Contribuicao, "ResultadoAposAquisicao",
        each [ContribuicaoAntesAquisicao] - [CustoAquisicao], type number),
    Conversao = Table.AddColumn(Resultado, "ConversaoCheckout",
        each Dividir([novos_clientes], [checkouts]), type nullable number),
    // Hipótese explícita: 2,5 pedidos totais, incluindo a primeira compra.
    LTV = Table.AddColumn(Conversao, "LTVHipotetico",
        each Dividir([ContribuicaoAntesAquisicao] * 2.5, [novos_clientes]),
        type nullable number)
in
    LTV`
  }
};