// Synthetic, browser-safe case studies. All observed measures come from the exported rows.
export const ratio = (part: number, total: number) => total === 0 ? 0 : part / total;
export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
export const number = (n: number, digits = 1) => n.toLocaleString('pt-BR', { maximumFractionDigits: digits });
export const percentage = (n: number) => `${number(n * 100)}%`;
const sum = <T,>(rows: T[], get: (row: T) => number) => rows.reduce((total, row) => total + get(row), 0);
export type SourceTable = { name: string; columns: string[]; rows: (string | number)[][]; grain: string };
export type ExecutiveCase = {
  id: string; name: string; domain: string; title: string; question: string; connection: string; study?: boolean;
  kpis: string[]; verdict: string; metrics: { label: string; value: string; context: string }[];
  chart: { title: string; unit: 'money' | 'percent' | 'number'; baseline: string; current: string; rows: { label: string; baseline: number; current: number }[] };
  findings: { title: string; text: string }[];
  evidence: { label: string; value: string; explanation: string }[];
  actions: { priority: string; decision: string; validation: string }[];
  sources: SourceTable[]; method: string[]; formulas: string[]; quality: string[]; limits: string; sql: string;
  scenario: { label: string; min: number; max: number; step: number; initial: number; assumption: string; calculate: (value: number) => { label: string; value: string; detail: string }[] };
};
export function sourceCsv(source: SourceTable) {
  return '\uFEFF' + [source.columns, ...source.rows].map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(';')).join('\r\n');
}

export const commercialRows = [
  { month: 'M1', region: 'Sudeste', sellIn: 4000, sellOut: 3800, opening: 3000, revenue: 800000, target: 800000, active: 400, accounts: 500, orders: 500 },
  { month: 'M1', region: 'Sul', sellIn: 2000, sellOut: 1900, opening: 1500, revenue: 400000, target: 400000, active: 220, accounts: 300, orders: 250 },
  { month: 'M1', region: 'Nordeste', sellIn: 2000, sellOut: 1800, opening: 1700, revenue: 400000, target: 450000, active: 240, accounts: 400, orders: 250 },
  { month: 'M1', region: 'Centro-Oeste', sellIn: 1000, sellOut: 800, opening: 900, revenue: 200000, target: 220000, active: 100, accounts: 200, orders: 125 },
  { month: 'M2', region: 'Sudeste', sellIn: 5000, sellOut: 3700, opening: 3200, revenue: 1000000, target: 950000, active: 380, accounts: 500, orders: 500 },
  { month: 'M2', region: 'Sul', sellIn: 2200, sellOut: 1800, opening: 1600, revenue: 440000, target: 430000, active: 200, accounts: 300, orders: 240 },
  { month: 'M2', region: 'Nordeste', sellIn: 2600, sellOut: 1700, opening: 1900, revenue: 520000, target: 500000, active: 200, accounts: 400, orders: 260 },
  { month: 'M2', region: 'Centro-Oeste', sellIn: 1200, sellOut: 700, opening: 1100, revenue: 240000, target: 250000, active: 90, accounts: 200, orders: 120 },
];
const previous = commercialRows.filter(r => r.month === 'M1');
const current = commercialRows.filter(r => r.month === 'M2');
const revenue = sum(current, r => r.revenue);
const accounts = sum(current, r => r.accounts);
const inactive = accounts - sum(current, r => r.active);
const avgOrder = revenue / sum(current, r => r.orders);
const closingStock = sum(current, r => r.opening + r.sellIn - r.sellOut);
export const commercialMeasures = {
  attainment: revenue / sum(current, r => r.target),
  sellInGrowth: sum(current, r => r.sellIn) / sum(previous, r => r.sellIn) - 1,
  sellOutGrowth: sum(current, r => r.sellOut) / sum(previous, r => r.sellOut) - 1,
  coverage: sum(current, r => r.active) / accounts,
  previousCoverage: sum(previous, r => r.active) / sum(previous, r => r.accounts),
  stockDays: closingStock / sum(current, r => r.sellOut) * 30,
};
// Medidas de um único mês para um subconjunto de regiões (usado pelos filtros do dashboard).
export function commercialMonthMeasures(rows: typeof commercialRows, month: 'M1' | 'M2') {
  const monthRows = rows.filter(r => r.month === month);
  const monthRevenue = sum(monthRows, r => r.revenue);
  const monthSellOut = sum(monthRows, r => r.sellOut);
  const monthSellIn = sum(monthRows, r => r.sellIn);
  const monthOpening = sum(monthRows, r => r.opening);
  const monthClosing = sum(monthRows, r => r.opening + r.sellIn - r.sellOut);
  const monthAccounts = sum(monthRows, r => r.accounts);
  const monthOrders = sum(monthRows, r => r.orders);
  return {
    attainment: monthRevenue / sum(monthRows, r => r.target),
    sellIn: monthSellIn,
    sellOut: monthSellOut,
    coverage: sum(monthRows, r => r.active) / monthAccounts,
    stockDays: monthClosing / monthSellOut * 30,
    closingStock: monthClosing,
    openingStock: monthOpening,
    sellThrough: monthSellOut / (monthOpening + monthSellIn),
    avgOrder: monthRevenue / monthOrders,
    inactive: monthAccounts - sum(monthRows, r => r.active),
  };
}
// Crescimentos entre M1 e M2 para o subconjunto informado (sempre comparando os dois meses).
export function commercialGrowth(rows: typeof commercialRows) {
  const month1 = commercialMonthMeasures(rows, 'M1');
  const month2 = commercialMonthMeasures(rows, 'M2');
  return {
    sellInGrowth: month2.sellIn / month1.sellIn - 1,
    sellOutGrowth: month2.sellOut / month1.sellOut - 1,
    coverageFrom: month1.coverage,
    coverageTo: month2.coverage,
    stockDaysFrom: month1.stockDays,
    stockDaysTo: month2.stockDays,
  };
}
// Referências do Nordeste em M2, derivadas das próprias linhas (sem valores cravados).
const nordeste = current.find(row => row.region === 'Nordeste');
const nordesteClosing = nordeste ? nordeste.opening + nordeste.sellIn - nordeste.sellOut : 0;
const nordesteSellOut = nordeste?.sellOut ?? 0;
const nordesteCoverage = nordeste ? ratio(nordeste.active, nordeste.accounts) : 0;
export function commercialScenario(rate: number) {
  const expectedAccounts = inactive * rate / 100;
  return { expectedAccounts, revenue: expectedAccounts * avgOrder, contribution: expectedAccounts * avgOrder * .25 - inactive * 30 };
}

export const pricingRows = [
  { sku: 'Linha A', q0: 1000, p0: 200, q1: 1400, p1: 180, cost: 130, freight: 8, commission: 5 },
  { sku: 'Linha B', q0: 800, p0: 350, q1: 700, p1: 330, cost: 230, freight: 10, commission: 10 },
  { sku: 'Linha C', q0: 600, p0: 500, q1: 400, p1: 480, cost: 320, freight: 15, commission: 15 },
];
const q0 = sum(pricingRows, r => r.q0), q1 = sum(pricingRows, r => r.q1);
const r0 = sum(pricingRows, r => r.q0 * r.p0), r1 = sum(pricingRows, r => r.q1 * r.p1);
export const pricingBridge = {
  baseline: r0, current: r1,
  volume: (q1 - q0) * r0 / q0,
  mix: sum(pricingRows, r => r.q1 * r.p0) - q1 * r0 / q0,
  price: sum(pricingRows, r => r.q1 * (r.p1 - r.p0)),
};
// Referências da Linha A, derivadas da própria linha (sem valores cravados).
const lineA = pricingRows[0];
const lineAVariableCost = lineA ? lineA.cost + lineA.freight + lineA.commission : 0;
const lineAGrossMargin = lineA ? lineA.p1 - lineA.cost : 0;
const lineAContribution = lineA ? lineA.p1 - lineAVariableCost : 0;
export function pricingScenario(increase: number) {
  const row = pricingRows[0];
  if (!row) return { quantity: 0, revenueDelta: 0, contributionDelta: 0, breakEvenLoss: 0 };
  const price = row.p1 * (1 + increase / 100);
  const quantity = row.q1 * Math.pow(1 + increase / 100, -1.5);
  const variableCost = row.cost + row.freight + row.commission;
  return { quantity, revenueDelta: quantity * price - row.q1 * row.p1, contributionDelta: quantity * (price - variableCost) - row.q1 * (row.p1 - variableCost), breakEvenLoss: 1 - (row.p1 - variableCost) / (price - variableCost) };
}

export const serviceRows = [
  { cycle: 'Frequente', delivery: 'No prazo', clients: 600, inactive: 60, completeOnTime: 570, leadDays: 2400, tickets: 90, withinSla: 81 },
  { cycle: 'Frequente', delivery: 'Com atraso', clients: 200, inactive: 60, completeOnTime: 0, leadDays: 2000, tickets: 120, withinSla: 60 },
  { cycle: 'Sazonal', delivery: 'No prazo', clients: 200, inactive: 80, completeOnTime: 180, leadDays: 1000, tickets: 40, withinSla: 36 },
  { cycle: 'Sazonal', delivery: 'Com atraso', clients: 100, inactive: 50, completeOnTime: 0, leadDays: 1200, tickets: 70, withinSla: 28 },
];
const serviceClients = sum(serviceRows, r => r.clients);
const delayed = serviceRows.filter(r => r.delivery === 'Com atraso');
const punctual = serviceRows.filter(r => r.delivery === 'No prazo');
// Pesos dos ciclos e totais do grupo com atraso, derivados das próprias linhas.
const frequentClients = sum(serviceRows.filter(r => r.cycle === 'Frequente'), r => r.clients);
const seasonalClients = serviceClients - frequentClients;
const delayedInactive = sum(delayed, r => r.inactive);
const delayedClients = sum(delayed, r => r.clients);
function standardized(delivery: string) {
  return ['Frequente', 'Sazonal'].reduce((total, cycle) => {
    const cohort = serviceRows.find(r => r.cycle === cycle && r.delivery === delivery);
    const weight = sum(serviceRows.filter(r => r.cycle === cycle), r => r.clients) / serviceClients;
    return total + (cohort ? cohort.inactive / cohort.clients * weight : 0);
  }, 0);
}
export const serviceMeasures = {
  crudeDelayed: sum(delayed, r => r.inactive) / sum(delayed, r => r.clients),
  crudePunctual: sum(punctual, r => r.inactive) / sum(punctual, r => r.clients),
  adjustedDelayed: standardized('Com atraso'), adjustedPunctual: standardized('No prazo'),
  otif: sum(serviceRows, r => r.completeOnTime) / serviceClients,
  sla: sum(serviceRows, r => r.withinSla) / sum(serviceRows, r => r.tickets),
};
export function serviceScenario(recovery: number) {
  const recovered = sum(delayed, r => r.inactive) * recovery / 100;
  const cost = sum(delayed, r => r.clients) * 25;
  return { recovered, cost, contribution: recovered * 1600 * .3 - cost, breakEven: cost / (sum(delayed, r => r.inactive) * 1600 * .3) };
}

export const tradeRows = [
  { group: 'Ação', period: 'Antes', units: 1000, revenue: 100000, productCost: 60000, campaign: 0 },
  { group: 'Ação', period: 'Depois', units: 1400, revenue: 126000, productCost: 84000, campaign: 5000 },
  { group: 'Controle', period: 'Antes', units: 900, revenue: 90000, productCost: 54000, campaign: 0 },
  { group: 'Controle', period: 'Depois', units: 1080, revenue: 108000, productCost: 64800, campaign: 0 },
];
export const basketRows = [
  { combination: 'A e B', orders: 180, hasA: 1, hasB: 1 },
  { combination: 'Somente A', orders: 220, hasA: 1, hasB: 0 },
  { combination: 'Somente B', orders: 120, hasA: 0, hasB: 1 },
  { combination: 'Sem A ou B', orders: 480, hasA: 0, hasB: 0 },
];
const tradeChange = (group: string, get: (r: typeof tradeRows[number]) => number) => sum(tradeRows.filter(r => r.group === group), r => (r.period === 'Depois' ? 1 : -1) * get(r));
const tradeSpend = sum(tradeRows, r => r.campaign);
const incrementalMargin = tradeChange('Ação', r => r.revenue - r.productCost) - tradeChange('Controle', r => r.revenue - r.productCost);
const basketTotal = sum(basketRows, r => r.orders);
const ordersA = sum(basketRows, r => r.orders * r.hasA), ordersB = sum(basketRows, r => r.orders * r.hasB), ordersAB = sum(basketRows, r => r.orders * r.hasA * r.hasB);
export const categoryMeasures = {
  incrementalUnits: tradeChange('Ação', r => r.units) - tradeChange('Controle', r => r.units),
  incrementalMargin, incrementalResult: incrementalMargin - tradeSpend, roi: (incrementalMargin - tradeSpend) / tradeSpend,
  support: ordersAB / basketTotal, confidence: ordersAB / ordersA, lift: (ordersAB / ordersA) / (ordersB / basketTotal),
};
// Variações de unidades e margem por grupo, derivadas das próprias linhas.
const actionUnitsDelta = tradeChange('Ação', r => r.units);
const controlUnitsDelta = tradeChange('Controle', r => r.units);
const actionUnitsBefore = tradeRows.find(r => r.group === 'Ação' && r.period === 'Antes');
const actionUnitsGrowth = actionUnitsBefore && actionUnitsBefore.units > 0 ? actionUnitsDelta / actionUnitsBefore.units : 0;
const actionMarginDelta = tradeChange('Ação', r => r.revenue - r.productCost);
const controlMarginDelta = tradeChange('Controle', r => r.revenue - r.productCost);
export function categoryScenario(adoption: number) {
  const eligible = sum(basketRows.filter(r => r.hasA === 1 && r.hasB === 0), r => r.orders);
  return { eligible, expectedOrders: eligible * adoption / 100, contribution: eligible * adoption / 100 * 80 - 500 };
}

export const digitalRows = [
  { channel: 'Busca', media: 20000, acquisitionOther: 5000, visits: 10000, carts: 1000, checkouts: 600, clients: 300, revenue: 90000, productCost: 54000, variableCost: 9000 },
  { channel: 'Social', media: 15000, acquisitionOther: 3000, visits: 15000, carts: 900, checkouts: 450, clients: 150, revenue: 45000, productCost: 27000, variableCost: 4500 },
  { channel: 'Aquisição premium', media: 12000, acquisitionOther: 3000, visits: 4000, carts: 600, checkouts: 400, clients: 100, revenue: 80000, productCost: 56000, variableCost: 8000 },
];
const digitalRevenue = sum(digitalRows, r => r.revenue), media = sum(digitalRows, r => r.media);
const acquisitionSpend = sum(digitalRows, r => r.media + r.acquisitionOther), digitalClients = sum(digitalRows, r => r.clients);
const digitalContribution = sum(digitalRows, r => r.revenue - r.productCost - r.variableCost);
export const digitalMeasures = { roas: digitalRevenue / media, cac: acquisitionSpend / digitalClients, contribution: digitalContribution - acquisitionSpend, modeledLtv: digitalContribution / digitalClients * 2.5 };
// Conversão checkout → compra por canal, derivada das próprias linhas.
const premiumChannel = digitalRows.find(row => row.channel === 'Aquisição premium');
const searchChannel = digitalRows.find(row => row.channel === 'Busca');
const checkoutConversion = (row?: (typeof digitalRows)[number]) => row ? ratio(row.clients, row.checkouts) : 0;
export function digitalScenario(uplift: number) {
  const additionalClients = sum(digitalRows, r => r.checkouts * Math.min(uplift / 100, 1 - r.clients / r.checkouts));
  const additionalContribution = sum(digitalRows, r => r.checkouts * Math.min(uplift / 100, 1 - r.clients / r.checkouts) * (r.revenue - r.productCost - r.variableCost) / r.clients);
  return { additionalClients, additionalContribution, totalContribution: digitalMeasures.contribution + additionalContribution, cac: acquisitionSpend / (digitalClients + additionalClients) };
}

export const executiveCases: ExecutiveCase[] = [
  {
    id: 'comercial', name: 'Saúde comercial', domain: 'Vendas B2B · Carteira · Estoque',
    title: 'Acima da meta. Abaixo da demanda.', question: 'O crescimento vem do consumidor ou do abastecimento do canal?',
    connection: 'Planejamento por categoria e KPIs executivos na Stanley Black & Decker; análises de sell-in e sell-out na Kimberly-Clark e na Newell Brands.',
    kpis: ['Sell-in / sell-out', 'Sell-through', 'Atingimento', 'Positivação', 'Ticket médio'],
    verdict: `O atingimento de ${percentage(commercialMeasures.attainment)} convive com queda de ${percentage(-commercialMeasures.sellOutGrowth)} no sell-out. Premiar somente o faturamento pode incentivar estoque no canal, não demanda sustentável.`,
    metrics: [
      { label: 'Atingimento em M2', value: percentage(commercialMeasures.attainment), context: `${brl(revenue)} em receita líquida B2B` },
      { label: 'Venda ao canal', value: `+${percentage(commercialMeasures.sellInGrowth)}`, context: 'Variação de unidades · M2 contra M1' },
      { label: 'Venda ao consumidor', value: percentage(commercialMeasures.sellOutGrowth), context: 'Mesmas regiões e unidades · M2 contra M1' },
      { label: 'Estoque no canal', value: `${number(commercialMeasures.stockDays)} dias`, context: 'Cobertura ao ritmo de sell-out de M2' },
    ],
    chart: { title: 'A carteira perde alcance em todas as regiões', unit: 'percent', baseline: 'M1', current: 'M2', rows: current.map(row => ({ label: row.region, baseline: ratio(previous.find(p => p.region === row.region)?.active ?? 0, row.accounts) * 100, current: row.active / row.accounts * 100 })) },
    findings: [
      { title: 'O consolidado mascara a qualidade da venda', text: `Sell-in cresce de ${number(sum(previous, r => r.sellIn), 0)} para ${number(sum(current, r => r.sellIn), 0)} unidades, enquanto o sell-out cai para ${number(sum(current, r => r.sellOut), 0)}. O estoque final alcança ${number(closingStock, 0)} unidades; o aumento não é uma venda adicional ao consumidor.` },
      { title: 'Mais receita com menos clientes compradores', text: `A positivação cai de ${percentage(commercialMeasures.previousCoverage)} para ${percentage(commercialMeasures.coverage)}. A meta batida não significa carteira saudável; há ${inactive} contas sem pedido em M2, mas a base agregada não permite classificá-las como churn.` },
      { title: 'O Nordeste exige ação combinada', text: `O estoque do Nordeste cobre ${number(nordesteClosing / nordesteSellOut * 30)} dias de venda e apenas ${percentage(nordesteCoverage)} da carteira comprou. Abrir novos pedidos sem verificar o estoque pode intensificar o desequilíbrio.` },
    ],
    evidence: [
      { label: 'Sell-through de M2', value: percentage(sum(current, r => r.sellOut) / sum(current, r => r.opening + r.sellIn)), explanation: 'Venda ao consumidor ÷ (estoque inicial + entradas). Inclui a disponibilidade inicial, não apenas o sell-in.' },
      { label: 'Ticket médio', value: brl(avgOrder), explanation: 'Receita líquida B2B ÷ pedidos B2B. Não é preço unitário nem ticket do consumidor.' },
    ],
    actions: [
      { priority: '01 · Imediato', decision: 'Revisar reposição do Nordeste e Centro-Oeste com vendas e abastecimento.', validation: 'Acompanhar sell-out e dias de estoque semanalmente, sem impor um limite universal.' },
      { priority: '02 · Piloto', decision: 'Ativar contas sem pedido, distinguindo sazonalidade e ruptura.', validation: 'Comparar recompra e contribuição com contas elegíveis sem contato.' },
      { priority: '03 · Gestão', decision: 'Balancear meta de receita com demanda e positivação.', validation: 'Monitorar crescimento sem deterioração de estoque, descontos ou carteira.' },
    ],
    sources: [{ name: 'vendas_canal', columns: ['mes', 'regiao', 'sell_in', 'sell_out', 'estoque_inicial', 'receita', 'meta', 'clientes_ativos', 'carteira', 'pedidos'], rows: commercialRows.map(r => [r.month, r.region, r.sellIn, r.sellOut, r.opening, r.revenue, r.target, r.active, r.accounts, r.orders]), grain: 'Uma região por mês; unidades equivalentes. Meses fictícios de 30 dias, carteira disjunta por região.' }],
    method: ['Conciliar estoque inicial + entradas − saídas = estoque final em cada região e mês.', 'Separar a receita B2B das unidades vendidas pelo canal ao consumidor. Comparar perímetros idênticos.', 'Calcular os totais pelos numeradores e denominadores originais; não tirar média simples dos percentuais.', 'Cruzar demanda, estoque e contas ativas antes de selecionar a intervenção comercial.'],
    formulas: ['Estoque final = estoque inicial + sell-in − sell-out', 'Dias de estoque = estoque final ÷ sell-out mensal × 30', 'Positivação = clientes com pedido ÷ carteira elegível', 'Sell-through = sell-out ÷ (estoque inicial + sell-in)'],
    quality: ['Estoque de abertura de M2 igual ao fechamento de M1.', 'Clientes ativos não excedem a carteira; pedidos não são confundidos com clientes.', 'Sem devoluções, transferências ou ajustes de inventário nesta simulação.'],
    limits: 'Dois meses não bastam para identificar tendência, prever demanda ou concluir que houve carregamento intencional do canal. Faltam histórico por SKU, estoques em trânsito e identificação de contas.',
    sql: `-- Base: vendas_canal (CSV deste case). Taxas em frações.
SELECT regiao,
  1.0 * SUM(receita) / NULLIF(SUM(meta), 0) AS atingimento,
  1.0 * SUM(clientes_ativos) / NULLIF(SUM(carteira), 0) AS positivacao,
  SUM(estoque_inicial + sell_in - sell_out) AS estoque_final,
  1.0 * SUM(sell_out) / NULLIF(SUM(estoque_inicial + sell_in), 0) AS sell_through,
  30.0 * SUM(estoque_inicial + sell_in - sell_out) / NULLIF(SUM(sell_out), 0) AS dias_estoque,
  1.0 * SUM(receita) / NULLIF(SUM(pedidos), 0) AS ticket_medio
FROM vendas_canal
WHERE mes = 'M2'
GROUP BY regiao;`,
    scenario: { label: 'Adesão das contas sem pedido', min: 0, max: 50, step: 5, initial: 20, assumption: `Hipótese, não previsão: contato com todas as ${inactive} contas a R$ 30 por conta; cada adesão gera um pedido ao ticket médio atual, com contribuição de 25%. Capacidade e estoque devem ser validados.`, calculate: value => { const s = commercialScenario(value); return [{ label: 'Contas esperadas com pedido', value: number(s.expectedAccounts), detail: 'Expectativa matemática; não clientes já recuperados' }, { label: 'Receita adicional hipotética', value: brl(s.revenue), detail: 'Um pedido por conta aderente' }, { label: 'Contribuição após contato', value: brl(s.contribution), detail: 'Receita × 25% − custo de contato da carteira elegível' }]; } },
  },
  {
    id: 'pricing', name: 'Preço e rentabilidade', domain: 'Pricing · Volume · Mix',
    title: 'Vender mais pode gerar menos valor.', question: 'Quanto da variação da receita vem de volume, mix e preço?',
    connection: 'Análises de preços na Newell Brands e modelagem comercial por categoria na Stanley Black & Decker.',
    kpis: ['Price variance', 'Mix de produtos', 'Margem bruta', 'Contribuição', 'Elasticidade'],
    verdict: `O volume cresce ${percentage(q1 / q0 - 1)}, mas a receita cai ${percentage(1 - r1 / r0)}. A migração para itens de menor preço e os descontos anulam o ganho de quantidade.`,
    metrics: [
      { label: 'Receita · M2 contra M1', value: brl(r1 - r0), context: `${brl(r0)} → ${brl(r1)}` },
      { label: 'Efeito volume', value: `+${brl(pricingBridge.volume)}`, context: 'Mix e preço de M1 constantes' },
      { label: 'Efeito mix', value: brl(pricingBridge.mix), context: 'Mais participação de itens de menor preço' },
      { label: 'Efeito preço', value: brl(pricingBridge.price), context: 'Preços de M2 aplicados às quantidades de M2' },
    ],
    chart: { title: 'Preço líquido realizado por linha', unit: 'money', baseline: 'M1', current: 'M2', rows: pricingRows.map(r => ({ label: r.sku, baseline: r.p0, current: r.p1 })) },
    findings: [
      { title: 'Uma ponte que fecha, sem resíduo', text: `${brl(r0)} + ${brl(pricingBridge.volume)} − ${brl(-pricingBridge.mix)} − ${brl(-pricingBridge.price)} = ${brl(r1)}. A ordem volume → mix → preço explicita onde as interações foram alocadas.` },
      { title: 'A Linha A cresce, mas com pouco espaço econômico', text: `Seu preço realizado de ${brl(lineA?.p1 ?? 0)} deixa ${brl(lineAGrossMargin)} de margem bruta por unidade. Após ${brl(lineA?.freight ?? 0)} de frete e ${brl(lineA?.commission ?? 0)} de comissão, restam ${brl(lineAContribution)} de contribuição, antes dos custos fixos. Crescer essa linha altera a qualidade do mix.` },
      { title: 'Elasticidade é hipótese a testar, não diagnóstico pronto', text: 'A comparação entre dois períodos não isola efeito de desconto. Na simulação, uma elasticidade assumida de −1,5 conecta reajuste e volume; o ganho de contribuição precisa sobreviver à perda de quantidade.' },
    ],
    evidence: [
      { label: 'Margem bruta em M2', value: brl(sum(pricingRows, r => r.q1 * (r.p1 - r.cost))), explanation: 'Receita líquida menos custo dos produtos; frete e comissão ainda não deduzidos.' },
      { label: 'Contribuição em M2', value: brl(sum(pricingRows, r => r.q1 * (r.p1 - r.cost - r.freight - r.commission))), explanation: 'Margem bruta menos frete e comissão variáveis. Não representa lucro líquido.' },
    ],
    actions: [
      { priority: '01 · Preço', decision: 'Auditar descontos da Linha A por cliente e condição comercial.', validation: 'Validar preço líquido, contribuição e exceções de contrato.' },
      { priority: '02 · Portfólio', decision: 'Revisar a perda de participação das Linhas B e C.', validation: 'Separar indisponibilidade, preferência, cobertura e competição.' },
      { priority: '03 · Experimento', decision: 'Testar reajuste em contas comparáveis antes de expandir.', validation: 'Medir quantidade, recompra e contribuição; não apenas receita.' },
    ],
    sources: [{ name: 'preco_mix', columns: ['sku', 'q0', 'p0', 'q1', 'p1', 'custo_unitario', 'frete_unitario', 'comissao_unitaria'], rows: pricingRows.map(r => [r.sku, r.q0, r.p0, r.q1, r.p1, r.cost, r.freight, r.commission]), grain: 'Uma linha de produtos; preços líquidos unitários e quantidades comparáveis de M1/M2. Custos variáveis de M2.' }],
    method: ['Fixar preços líquidos na mesma moeda e base tributária, sem mudanças de perímetro.', 'Decompor a receita em três efeitos aditivos: volume agregado, mudança de participação e preço realizado.', 'Conciliar a soma da ponte com a diferença de receita; calcular contribuição separadamente.', 'Simular a sensibilidade do volume ao preço e identificar o limite de perda de quantidade.'],
    formulas: ['Preço médio base = Σ(q0 × p0) ÷ Σq0', 'Volume = (Σq1 − Σq0) × preço médio base', 'Mix = Σ(q1 × p0) − Σq1 × preço médio base', 'Preço = Σ[q1 × (p1 − p0)]', 'Cenário: quantidade nova = q1 × (preço novo ÷ p1)^−1,5'],
    quality: ['Mesmas linhas nos dois períodos; não há entrada ou saída de SKUs.', 'Preços já líquidos de impostos, devoluções e descontos: não descontar novamente.', 'Custos por unidade separados de frete e comissão.'],
    limits: 'O efeito preço é descritivo, não uma estimativa causal de elasticidade. A ponte depende da ordem escolhida; custos de M1 não estão disponíveis para atribuir a variação da margem entre períodos.',
    sql: `-- Base: preco_mix. Ponte aditiva volume → mix → preço.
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
FROM ponte;`,
    scenario: { label: 'Reajuste do preço da Linha A', min: 0, max: 10, step: 1, initial: 5, assumption: 'Elasticidade constante assumida de −1,5; custos unitários fixos em R$ 143 (produto + frete + comissão). Sem novos custos fixos, restrições ou reação competitiva. Não é recomendação automática de reajuste.', calculate: value => { const s = pricingScenario(value); return [{ label: 'Quantidade esperada', value: number(s.quantity), detail: 'Resposta teórica ao reajuste; não previsão validada' }, { label: 'Variação da contribuição', value: brl(s.contributionDelta), detail: 'Comparação com a Linha A em M2, após custos variáveis' }, { label: 'Perda máxima de volume', value: percentage(s.breakEvenLoss), detail: 'Limite para manter a contribuição original no novo preço' }]; } },
  },
  {
    id: 'servico', name: 'Serviço e retenção', domain: 'OTIF · SLA · Coortes',
    title: 'Antes de chamar de churn, controle o ciclo.', question: 'O atraso ainda sinaliza inatividade quando comparamos ciclos de compra semelhantes?',
    connection: 'Cruzamento de faturamento, chamados e atendimento no projeto de recuperação de clientes B2B descrito no CV.',
    kpis: ['OTIF', 'Lead time', 'SLA', 'Inatividade em 90 dias', 'Reativação'],
    verdict: `Após padronizar o ciclo de compra, a diferença de inatividade ainda é ${number((serviceMeasures.adjustedDelayed - serviceMeasures.adjustedPunctual) * 100)} pontos percentuais. O atraso é um sinal de priorização, não prova de causa.`,
    metrics: [
      { label: 'Coorte observada', value: number(serviceClients, 0), context: 'Novos clientes · 90 dias completos' },
      { label: 'Entrega no prazo e completa', value: percentage(serviceMeasures.otif), context: 'OTIF do primeiro pedido' },
      { label: 'Chamados dentro do SLA', value: percentage(serviceMeasures.sla), context: 'Prazo assumido de 48 horas · chamados encerrados' },
      { label: 'Diferença padronizada', value: `${number((serviceMeasures.adjustedDelayed - serviceMeasures.adjustedPunctual) * 100)} p.p.`, context: 'Mesma composição de ciclos nos dois grupos' },
    ],
    chart: { title: 'Sem recompra em 90 dias, por ciclo de compra', unit: 'percent', baseline: 'No prazo', current: 'Com atraso', rows: ['Frequente', 'Sazonal'].map(cycle => ({ label: cycle, baseline: ratio(serviceRows.find(r => r.cycle === cycle && r.delivery === 'No prazo')?.inactive ?? 0, serviceRows.find(r => r.cycle === cycle && r.delivery === 'No prazo')?.clients ?? 0) * 100, current: ratio(serviceRows.find(r => r.cycle === cycle && r.delivery === 'Com atraso')?.inactive ?? 0, serviceRows.find(r => r.cycle === cycle && r.delivery === 'Com atraso')?.clients ?? 0) * 100 })) },
    findings: [
      { title: 'A comparação bruta mistura perfis diferentes', text: `A inatividade bruta é ${percentage(serviceMeasures.crudeDelayed)} com atraso e ${percentage(serviceMeasures.crudePunctual)} sem atraso. Clientes sazonais são naturalmente menos propensos a recomprar em 90 dias; seu peso precisa ser igual na comparação.` },
      { title: 'O ajuste preserva o sinal, sem prometer causalidade', text: `Com pesos da coorte total (${percentage(frequentClients / serviceClients)} frequentes e ${percentage(seasonalClients / serviceClients)} sazonais), as taxas são ${percentage(serviceMeasures.adjustedDelayed)} e ${percentage(serviceMeasures.adjustedPunctual)}. O ajuste controla apenas o ciclo, não região, categoria ou gravidade da falha.` },
      { title: 'O retorno depende do custo de atendimento', text: `Há ${delayedInactive} clientes atrasados sem recompra. A ação planejada contata todos os ${delayedClients} clientes atrasados. A recuperação precisa superar ${percentage(serviceScenario(0).breakEven)} dos inativos para pagar esse contato, sob as premissas do cenário.` },
    ],
    evidence: [
      { label: 'Lead time médio', value: `${number(sum(serviceRows, r => r.leadDays) / serviceClients)} dias`, explanation: 'Soma dos dias entre entrada e entrega ÷ pedidos. Um primeiro pedido por cliente na coorte.' },
      { label: 'Inatividade da coorte', value: percentage(sum(serviceRows, r => r.inactive) / serviceClients), explanation: 'Sem recompra em 90 dias. Inatividade operacional não equivale automaticamente a perda definitiva do cliente.' },
    ],
    actions: [
      { priority: '01 · Atendimento', decision: 'Resolver a falha do pedido antes de oferecer descontos.', validation: 'Acompanhar SLA, motivo e resolução; um chamado não é um cliente único.' },
      { priority: '02 · Priorização', decision: 'Separar contatos por ciclo de compra e valor de contribuição.', validation: 'Ajustar a janela de acompanhamento de categorias sazonais.' },
      { priority: '03 · Piloto', decision: 'Comparar acompanhamento ativo com controle elegível.', validation: 'Medir recompra incremental e custo por recuperação, com 90 dias completos.' },
    ],
    sources: [{ name: 'coortes_servico', columns: ['ciclo', 'entrega', 'clientes', 'inativos_90d', 'otif', 'soma_dias_entrega', 'chamados', 'chamados_sla'], rows: serviceRows.map(r => [r.cycle, r.delivery, r.clients, r.inactive, r.completeOnTime, r.leadDays, r.tickets, r.withinSla]), grain: 'Ciclo × condição do primeiro pedido. Clientes sem duplicidade, chamados podem ser múltiplos. Todos com 90 dias de acompanhamento.' }],
    method: ['Definir coorte pela primeira compra e excluir acompanhamento incompleto.', 'Separar clientes e chamados; agregar atendimento antes de unir ao faturamento para evitar multiplicação de linhas.', 'Comparar taxas por ciclo e padronizar usando os mesmos pesos da coorte total.', 'Tratar a diferença como associação e propor experimento para estimar recuperação incremental.'],
    formulas: ['Taxa do estrato = inativos ÷ clientes do estrato', 'Peso do ciclo = clientes do ciclo ÷ clientes da coorte', 'Taxa padronizada = Σ(taxa do ciclo × peso comum)', 'OTIF = primeiros pedidos no prazo E completos ÷ clientes da coorte (um primeiro pedido por cliente)'],
    quality: ['Inativos ≤ clientes e chamados no SLA ≤ chamados.', 'OTIF mede a interseção de prazo e completude, não a média de dois indicadores.', 'Janela de 90 dias completa; nenhum cliente aparece em dois estratos.'],
    limits: 'Dados agregados não permitem modelagem individual, tempo até recompra ou inferência causal. O ajuste por ciclo é limitado; a janela de 90 dias e o SLA de 48 horas são premissas fictícias, não regras universais.',
    sql: `-- Base: coortes_servico. Agregar antes de juntar os pesos.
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
GROUP BY g.entrega;`,
    scenario: { label: 'Recuperação dos inativos com atraso', min: 0, max: 50, step: 5, initial: 20, assumption: 'Um pedido incremental de R$ 1.600 por recuperado, com contribuição de 30%; contato com os 300 clientes atrasados a R$ 25 cada. Recuperação deve ser incremental frente ao controle, não recompra espontânea.', calculate: value => { const s = serviceScenario(value); return [{ label: 'Recuperações esperadas', value: number(s.recovered), detail: `Base de ${number(delayedInactive, 0)} clientes sem recompra e com atraso` }, { label: 'Custo do protocolo', value: brl(s.cost), detail: `Contato com todos os ${number(delayedClients, 0)} clientes atrasados` }, { label: 'Contribuição incremental', value: brl(s.contribution), detail: 'Contribuição dos pedidos − custo do protocolo' }]; } },
  },
  {
    id: 'categoria', name: 'Trade e cesta', domain: 'Incrementalidade · ROI · Associações',
    title: 'O crescimento da campanha não paga a campanha.', question: 'O que teria acontecido sem a ação — e qual alternativa protege a margem?',
    connection: 'Verbas de Trade Marketing e auditoria de sell-out na Newell Brands; ofertas complementares no projeto de retenção do CV.',
    kpis: ['ROI de trade', 'Mix e sortimento', 'Suporte', 'Confiança', 'Lift'],
    verdict: `A ação vende ${percentage(actionUnitsGrowth)} mais unidades, mas seu resultado incremental estimado é ${brl(categoryMeasures.incrementalResult)}. O grupo de comparação cresce sem promoção; receita não basta para aprovar a verba.`,
    metrics: [
      { label: 'Unidades incrementais', value: number(categoryMeasures.incrementalUnits, 0), context: 'Variação da ação menos variação do controle' },
      { label: 'Margem incremental estimada', value: brl(incrementalMargin), context: 'Antes da verba de R$ 5.000' },
      { label: 'ROI incremental', value: percentage(categoryMeasures.roi), context: '(Margem incremental − verba) ÷ verba' },
      { label: 'Lift da combinação A → B', value: `${number(categoryMeasures.lift)}×`, context: `Diagnóstico separado · ${number(basketTotal, 0)} pedidos fictícios` },
    ],
    chart: { title: 'Margem bruta: a comparação muda a conclusão', unit: 'money', baseline: 'Antes', current: 'Depois', rows: ['Ação', 'Controle'].map(group => ({ label: group, baseline: sum(tradeRows.filter(r => r.group === group && r.period === 'Antes'), r => r.revenue - r.productCost), current: sum(tradeRows.filter(r => r.group === group && r.period === 'Depois'), r => r.revenue - r.productCost) })) },
    findings: [
      { title: 'O controle evita atribuir tudo à promoção', text: `As unidades da ação sobem ${number(actionUnitsDelta, 0)}, mas as do controle sobem ${number(controlUnitsDelta, 0)}. A diferença das diferenças é ${categoryMeasures.incrementalUnits}. É uma estimativa sob hipótese de tendências paralelas, ainda não verificável com apenas um período anterior.` },
      { title: 'Desconto consome o ganho de volume', text: `A margem da ação melhora ${brl(actionMarginDelta)}, contra ${brl(controlMarginDelta)} no controle. A diferença é ${brl(incrementalMargin)}; após a verba, ${brl(categoryMeasures.incrementalResult)}. Um ROI abaixo de −100% é possível quando a margem incremental já é negativa.` },
      { title: 'Uma associação sugere alternativa, não garante vendas', text: `Na base separada de cesta, suporte é ${percentage(categoryMeasures.support)}, confiança A → B é ${percentage(categoryMeasures.confidence)} e lift é ${number(categoryMeasures.lift)}×. B é mais frequente com A, mas isso não prova efeito de uma recomendação ou desconto.` },
    ],
    evidence: [
      { label: 'Penetração de A', value: percentage(ordersA / basketTotal), explanation: 'Pedidos contendo A ÷ todos os pedidos; é penetração em pedidos, não na carteira de clientes.' },
      { label: 'B sem condição de A', value: percentage(ordersB / basketTotal), explanation: 'Frequência de B na base inteira; referência do lift. As quatro combinações são mutuamente exclusivas.' },
    ],
    actions: [
      { priority: '01 · Verba', decision: 'Não ampliar a promoção com base somente em volume.', validation: 'Validar incrementalidade, custo total e histórico de tendências paralelas.' },
      { priority: '02 · Categoria', decision: 'Testar recomendação de B sem desconto para compradores de A.', validation: 'Medir adesão e contribuição incremental contra grupo sem recomendação.' },
      { priority: '03 · Execução', decision: 'Checar disponibilidade e canibalização antes do teste.', validation: 'Usar pedidos únicos e medir margem da cesta inteira, não só do item recomendado.' },
    ],
    sources: [
      { name: 'trade_comparacao', columns: ['grupo', 'periodo', 'unidades', 'receita', 'custo_produtos', 'verba'], rows: tradeRows.map(r => [r.group, r.period, r.units, r.revenue, r.productCost, r.campaign]), grain: 'Grupo × período. Grupos comparáveis de 100 lojas cada, sem sobreposição; períodos de mesma duração.' },
      { name: 'cesta_pedidos', columns: ['combinacao', 'pedidos', 'tem_a', 'tem_b'], rows: basketRows.map(r => [r.combination, r.orders, r.hasA, r.hasB]), grain: 'Combinação exclusiva de presença de A/B em pedidos. Base independente da campanha; sem vínculo causal entre as duas.' },
    ],
    method: ['Definir unidades de comparação com mesmo tamanho e janela; testar tendências paralelas com mais períodos anteriores.', 'Subtrair a mudança do controle da mudança da ação, em unidades e margem bruta.', 'Deduzir a verba uma única vez, após calcular a margem incremental.', 'Contar presença por pedido na cesta e calcular suporte, confiança e lift; validar associação em outras janelas.'],
    formulas: ['Incremental = (ação depois − ação antes) − (controle depois − controle antes)', 'ROI = (margem incremental − verba) ÷ verba', 'Suporte = pedidos A e B ÷ todos; confiança = pedidos A e B ÷ pedidos A', 'Lift = confiança ÷ frequência de B em todos os pedidos'],
    quality: ['Grupos de mesmo tamanho, períodos comparáveis e verba deduzida uma única vez.', 'As combinações da cesta somam 1.000 pedidos e não se sobrepõem.', 'Campanha e cesta são dois recortes sintéticos independentes, sem cruzamento de clientes.'],
    limits: 'Um antes/depois não valida tendências paralelas. Seleção das lojas, concorrência e canibalização podem alterar a estimativa. Associação de cesta não demonstra causalidade nem receita incremental; custos de servir a campanha não foram incluídos.',
    sql: `-- Base 1: trade_comparacao. Verba deduzida uma única vez.
WITH totais AS (
  SELECT SUM(CASE
    WHEN grupo = 'Ação' AND periodo = 'Depois' THEN receita - custo_produtos
    WHEN grupo = 'Ação' AND periodo = 'Antes' THEN -(receita - custo_produtos)
    WHEN grupo = 'Controle' AND periodo = 'Depois' THEN -(receita - custo_produtos)
    WHEN grupo = 'Controle' AND periodo = 'Antes' THEN receita - custo_produtos
    ELSE NULL END) AS margem_incremental,
    SUM(verba) AS investimento
  FROM trade_comparacao
)
SELECT margem_incremental, investimento,
  margem_incremental - investimento AS resultado,
  1.0 * (margem_incremental - investimento) / NULLIF(investimento, 0) AS roi
FROM totais;

-- Base 2: cesta_pedidos. Independente da campanha; não fazer JOIN.
-- Linhas agregadas: ponderar pela quantidade de pedidos, não COUNT(*).
WITH cesta AS (
  SELECT SUM(pedidos) AS total, SUM(pedidos * tem_a) AS pedidos_a,
    SUM(pedidos * tem_b) AS pedidos_b,
    SUM(pedidos * tem_a * tem_b) AS pedidos_ab
  FROM cesta_pedidos
)
SELECT 1.0 * pedidos_ab / NULLIF(total, 0) AS suporte,
  1.0 * pedidos_ab / NULLIF(pedidos_a, 0) AS confianca,
  (1.0 * pedidos_ab / NULLIF(pedidos_a, 0)) /
    NULLIF(1.0 * pedidos_b / NULLIF(total, 0), 0) AS lift
FROM cesta;`,
    scenario: { label: 'Adesão incremental à recomendação de B', min: 0, max: 50, step: 5, initial: 20, assumption: 'Piloto futuro com 220 oportunidades equivalentes às cestas somente A; R$ 80 de contribuição por B adicional e R$ 500 de custo fixo do teste. Sem desconto ou canibalização. Adesão incremental precisa ser medida contra controle.', calculate: value => { const s = categoryScenario(value); return [{ label: 'Oportunidades do piloto', value: number(s.eligible, 0), detail: 'Mesmo tamanho do grupo somente A, em uma janela futura' }, { label: 'Pedidos adicionais esperados', value: number(s.expectedOrders), detail: `Adesão incremental, não a confiança histórica de ${percentage(categoryMeasures.confidence)}` }, { label: 'Contribuição após o teste', value: brl(s.contribution), detail: 'R$ 80 por item incremental − custo fixo de R$ 500' }]; } },
  },
  {
    id: 'digital', name: 'Aquisição digital', domain: 'Estudo · Funil · Unit economics', study: true,
    title: 'ROAS alto. Resultado imediato negativo.', question: 'A receita atribuída remunera a aquisição e os custos de cada pedido?',
    connection: 'Exercício ligado à especialização em Marketing Digital e E-commerce em Coimbra; não representa experiência comprovada em campanhas digitais.',
    kpis: ['CAC', 'LTV de contribuição', 'ROAS', 'Conversão do funil'],
    verdict: `O ROAS de ${number(digitalMeasures.roas)}× esconde ${brl(digitalMeasures.contribution)} de resultado após aquisição. Melhorar a conclusão do pedido pode ser mais eficiente que comprar mais visitas.`,
    metrics: [
      { label: 'ROAS consolidado', value: `${number(digitalMeasures.roas)}×`, context: 'Receita atribuída ÷ mídia; não mede lucro' },
      { label: 'CAC completo', value: brl(digitalMeasures.cac), context: 'Mídia + demais custos de aquisição ÷ novos clientes' },
      { label: 'Resultado após aquisição', value: brl(digitalMeasures.contribution), context: 'Após produto, custos variáveis e aquisição; antes de fixos' },
      { label: 'LTV projetado de contribuição', value: brl(digitalMeasures.modeledLtv), context: 'Hipótese de 2,5 pedidos totais por cliente' },
    ],
    chart: { title: 'Conversão por etapa: carrinho → checkout → compra', unit: 'percent', baseline: 'Carrinho → checkout', current: 'Checkout → compra', rows: digitalRows.map(r => ({ label: r.channel, baseline: r.checkouts / r.carts * 100, current: r.clients / r.checkouts * 100 })) },
    findings: [
      { title: 'O resultado precisa incluir custos além da mídia', text: `Os ${brl(digitalRevenue)} de receita deixam ${brl(digitalContribution)} após produtos e custos variáveis. A aquisição custa ${brl(acquisitionSpend)} incluindo mídia e outros gastos; a diferença é ${brl(digitalMeasures.contribution)}.` },
      { title: 'Aquisição premium perde três em quatro checkouts', text: `A conclusão de pedido é de ${percentage(checkoutConversion(premiumChannel))} nesse canal, contra ${percentage(checkoutConversion(searchChannel))} em busca. O ticket alto não identifica a causa: pagamento, frete, intenção e qualidade de tráfego exigem diagnóstico antes de realocar verba.` },
      { title: 'LTV pode justificar investimento, mas ainda é hipótese', text: `A razão LTV/CAC é ${number(digitalMeasures.modeledLtv / digitalMeasures.cac)}× com 2,5 pedidos totais esperados. Não há recompra observada, desconto a valor presente ou churn estimado; esse valor não pode ser apresentado como retorno realizado.` },
    ],
    evidence: [
      { label: 'Conversão visita → compra', value: percentage(digitalClients / sum(digitalRows, r => r.visits)), explanation: 'Novos clientes com primeiro pedido ÷ visitas de coortes disjuntas. Não somar visitantes identificados em canais sobrepostos.' },
      { label: 'Receita por primeiro pedido', value: brl(digitalRevenue / digitalClients), explanation: 'Uma primeira compra por cliente, líquida de impostos, descontos e devoluções; sem recompra nessa base.' },
    ],
    actions: [
      { priority: '01 · Funil', decision: 'Investigar perda de checkout na aquisição premium.', validation: 'Comparar dispositivo, frete, pagamento e erros com a mesma janela.' },
      { priority: '02 · Teste', decision: 'Testar melhoria de checkout mantendo o gasto em aquisição.', validation: 'Usar teste aleatório e monitorar contribuição por visitante, não só conversão.' },
      { priority: '03 · Coorte', decision: 'Substituir LTV hipotético por recompra observada.', validation: 'Acompanhar margem, reembolso, CAC e tempo de retorno por canal.' },
    ],
    sources: [{ name: 'aquisicao_funil', columns: ['canal', 'midia', 'outros_custos_aquisicao', 'visitas', 'carrinhos', 'checkouts', 'novos_clientes', 'receita', 'custo_produtos', 'custos_variaveis'], rows: digitalRows.map(r => [r.channel, r.media, r.acquisitionOther, r.visits, r.carts, r.checkouts, r.clients, r.revenue, r.productCost, r.variableCost]), grain: 'Um canal de aquisição, 30 dias, coortes disjuntas atribuídas pelo primeiro contato. Uma primeira compra por cliente; custos em reais.' }],
    method: ['Fixar atribuição pelo primeiro contato e janela de 30 dias; excluir sobreposição de clientes.', 'Calcular conversão usando a etapa anterior como denominador e validar a ordem do funil.', 'Separar ROAS de contribuição e incluir todos os custos de aquisição no CAC.', 'Projetar LTV com hipótese explícita e simular melhoria de checkout sem aumentar mídia.'],
    formulas: ['CAC = (mídia + outros custos de aquisição) ÷ novos clientes', 'Resultado = receita − produto − custos variáveis − aquisição', 'LTV hipotético = contribuição média por cliente × 2,5 pedidos totais', 'Pedidos extras = checkouts × melhoria em pontos percentuais'],
    quality: ['Compras ≤ checkouts ≤ carrinhos ≤ visitas; clientes atribuídos uma única vez.', 'Outros gastos são exclusivos de aquisição, separados dos custos variáveis por pedido.', 'As 2,5 compras do LTV incluem a primeira; não adicionar a primeira novamente.'],
    limits: 'Demonstração acadêmica com coortes sintéticas e atribuição simplificada. ROAS atribuído não prova incrementalidade. LTV não considera tempo, desconto, heterogeneidade de recompra ou novos custos de atendimento. A melhoria do funil pode alterar ticket e mix.',
    sql: `-- Base: aquisicao_funil. Uma primeira compra por novo cliente.
SELECT canal,
  1.0 * receita / NULLIF(midia, 0) AS roas,
  1.0 * (midia + outros_custos_aquisicao) / NULLIF(novos_clientes, 0) AS cac,
  receita - custo_produtos - custos_variaveis AS contribuicao_antes_aquisicao,
  receita - custo_produtos - custos_variaveis - midia - outros_custos_aquisicao AS resultado,
  1.0 * novos_clientes / NULLIF(checkouts, 0) AS conversao_final,
  2.5 * (receita - custo_produtos - custos_variaveis) / NULLIF(novos_clientes, 0) AS ltv_hipotetico
FROM aquisicao_funil;`,
    scenario: { label: 'Melhoria na conversão checkout → compra', min: 0, max: 10, step: 1, initial: 5, assumption: 'Aumento em pontos percentuais em cada canal, mantendo checkouts, mídia, ticket e custos unitários. Uma compra adicional por novo cliente; sem custo de implementação. O cenário não mede o efeito causal da melhoria.', calculate: value => { const s = digitalScenario(value); return [{ label: 'Novos clientes adicionais', value: number(s.additionalClients), detail: 'Expectativa matemática; não pedidos realizados' }, { label: 'Resultado após aquisição', value: brl(s.totalContribution), detail: 'Resultado inicial + contribuição dos pedidos adicionais' }, { label: 'CAC no cenário', value: brl(s.cac), detail: 'Mesmo custo de aquisição dividido pela base ampliada' }]; } },
  },
];