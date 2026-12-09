let
    preco_mix = #table(
        {"sku", "q0", "p0", "q1", "p1", "custo_unitario", "frete_unitario", "comissao_unitaria"},
        {
            {"Linha A", 1000, 200, 1400, 180, 130, 8, 5},
            {"Linha B", 800, 350, 700, 330, 230, 10, 10},
            {"Linha C", 600, 500, 400, 480, 320, 15, 15}
        }
    ),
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
    Resultado