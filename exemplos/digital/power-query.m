let
    aquisicao_funil = #table(
        {"canal", "midia", "outros_custos_aquisicao", "visitas", "carrinhos", "checkouts", "novos_clientes", "receita", "custo_produtos", "custos_variaveis"},
        {
            {"Busca", 20000, 5000, 10000, 1000, 600, 300, 90000, 54000, 9000},
            {"Social", 15000, 3000, 15000, 900, 450, 150, 45000, 27000, 4500},
            {"Aquisição premium", 12000, 3000, 4000, 600, 400, 100, 80000, 56000, 8000}
        }
    ),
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
    LTV