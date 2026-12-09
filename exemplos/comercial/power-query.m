let
    vendas_canal = #table(
        {"mes", "regiao", "sell_in", "sell_out", "estoque_inicial", "receita", "meta", "clientes_ativos", "carteira", "pedidos"},
        {
            {"M1", "Sudeste", 4000, 3800, 3000, 800000, 800000, 400, 500, 500},
            {"M1", "Sul", 2000, 1900, 1500, 400000, 400000, 220, 300, 250},
            {"M1", "Nordeste", 2000, 1800, 1700, 400000, 450000, 240, 400, 250},
            {"M1", "Centro-Oeste", 1000, 800, 900, 200000, 220000, 100, 200, 125},
            {"M2", "Sudeste", 5000, 3700, 3200, 1000000, 950000, 380, 500, 500},
            {"M2", "Sul", 2200, 1800, 1600, 440000, 430000, 200, 300, 240},
            {"M2", "Nordeste", 2600, 1700, 1900, 520000, 500000, 200, 400, 260},
            {"M2", "Centro-Oeste", 1200, 700, 1100, 240000, 250000, 90, 200, 120}
        }
    ),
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
    Dias