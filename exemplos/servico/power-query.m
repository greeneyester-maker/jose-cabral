let
    coortes_servico = #table(
        {"ciclo", "entrega", "clientes", "inativos_90d", "otif", "soma_dias_entrega", "chamados", "chamados_sla"},
        {
            {"Frequente", "No prazo", 600, 60, 570, 2400, 90, 81},
            {"Frequente", "Com atraso", 200, 60, 0, 2000, 120, 60},
            {"Sazonal", "No prazo", 200, 80, 180, 1000, 40, 36},
            {"Sazonal", "Com atraso", 100, 50, 0, 1200, 70, 28}
        }
    ),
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
    Resultado