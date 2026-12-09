let
    trade_comparacao = #table(
        {"grupo", "periodo", "unidades", "receita", "custo_produtos", "verba"},
        {
            {"Ação", "Antes", 1000, 100000, 60000, 0},
            {"Ação", "Depois", 1400, 126000, 84000, 5000},
            {"Controle", "Antes", 900, 90000, 54000, 0},
            {"Controle", "Depois", 1080, 108000, 64800, 0}
        }
    ),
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
    Saida