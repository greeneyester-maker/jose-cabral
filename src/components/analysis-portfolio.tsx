import { useState } from 'react';
import { ArrowUpRight, Download, FlaskConical, Info, ShieldCheck, RotateCcw, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, SegmentedList, SegmentedTrigger } from '@/components/dashboard/segmented';
import { DashboardToolbar, Widget } from '@/components/dashboard/widget-card';
import { KpiCard, KpiDelta, KpiGrid } from '@/components/dashboard/kpi-card';
import { FilterChip, FilterGroup, FilterLabel, FilterReset } from '@/components/dashboard/filter-bar';
import { Slider } from '@/components/ui/slider';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  executiveCases,
  sourceCsv,
  brl,
  number,
  percentage,
  commercialRows,
  commercialMonthMeasures,
  commercialGrowth,
  pricingBridge,
  type ExecutiveCase,
  type SourceTable,
} from '@/lib/executive-analysis';
import { powerQueryExamples } from '@/lib/power-query-examples';
import { BarGrouped, EffectBridge, type BarRow, type BarSeries } from '@/components/charts';

const definitions: Record<string, string> = {
  'Sell-in / sell-out': 'Sell-in é a venda para o canal. Sell-out é a venda do canal ao consumidor. Crescimento de um não garante crescimento do outro.',
  'Sell-through': 'Parcela do estoque disponível vendida no período. Neste case, inclui estoque inicial e entradas.',
  'Positivação': 'Clientes com ao menos um pedido divididos pela carteira elegível no mesmo período.',
  'Price variance': 'Mudança de preço líquido realizado. A ponte separa o efeito de preço dos efeitos de quantidade e composição dos produtos.',
  'Contribuição': 'Receita após produto e custos variáveis explicitados. Ainda não é lucro líquido, pois não deduz todos os custos fixos.',
  'Elasticidade': 'Sensibilidade da quantidade à mudança do preço. Aqui é uma hipótese de cenário, não uma estimativa comprovada.',
  'OTIF': 'Proporção de pedidos entregues no prazo e completos ao mesmo tempo.',
  'SLA': 'Prazo de atendimento acordado. Neste exercício, a premissa é 48 horas.',
  'Lead time': 'Tempo entre a entrada do pedido e a entrega.',
  'ROI de trade': 'Resultado incremental, após o investimento, dividido pelo investimento. Diferente de crescimento total de vendas.',
  'Suporte': 'Frequência da combinação A e B em todos os pedidos.',
  'Confiança': 'Frequência de B entre os pedidos que já contêm A.',
  'Lift': 'Confiança dividida pela frequência geral de B. Acima de 1 indica associação positiva, não causalidade.',
  'CAC': 'Custo total de aquisição dividido por novos clientes, no mesmo período e perímetro.',
  'LTV de contribuição': 'Contribuição projetada ao longo da relação com o cliente. Neste estudo depende de uma hipótese explícita de recompra.',
  'ROAS': 'Receita atribuída à publicidade dividida pelo gasto em mídia. Não representa lucro ou efeito incremental.',
};
function Kpi({ name }: { name: string }) {
  const definition = definitions[name];
  return <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">{name}{definition && <Popover><PopoverTrigger asChild><Button variant="ghost" size="icon" className="size-6" aria-label={`Entender ${name}`}><Info className="size-3.5" /></Button></PopoverTrigger><PopoverContent className="text-sm leading-relaxed"><p className="font-semibold mb-2">{name}</p>{definition}</PopoverContent></Popover>}</span>;
}
function download(source: SourceTable, id: string) {
  const url = URL.createObjectURL(new Blob([sourceCsv(source)], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a'); link.href = url; link.download = `jose-cabral-${id}-${source.name}-simulado.csv`; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const BASELINE_COLOR = 'var(--chart-2)';
const CURRENT_COLOR = 'var(--primary)';

const allRegions = [...new Set(commercialRows.map(row => row.region))];

function Scenario({ example }: { example: ExecutiveCase }) {
  const scenario = example.scenario;
  const [value, setValue] = useState(scenario.initial);
  return <section aria-label="Simulação de decisão" className="border-y border-border py-9 my-10">
    <div className="flex flex-wrap justify-between gap-4"><div><p className="eyebrow text-primary flex items-center gap-2"><FlaskConical className="size-4" />Cenário de decisão · Hipótese</p><h3 className="text-2xl font-semibold mt-3">E se mudarmos a decisão?</h3></div><Button variant="ghost" size="icon" onClick={() => setValue(scenario.initial)} aria-label="Restaurar cenário" title="Restaurar cenário"><RotateCcw /></Button></div>
    <div className="grid lg:grid-cols-[1fr_1.7fr] gap-9 mt-7">
      <div><div className="flex items-start justify-between gap-4 text-sm"><label id={`scenario-${example.id}`} className="max-w-64 leading-relaxed">{scenario.label}</label><output className="font-semibold text-primary tabular-nums whitespace-nowrap" aria-live="polite">{value}{example.id === 'digital' ? ' p.p.' : '%'}</output></div><Slider className="mt-6" aria-labelledby={`scenario-${example.id}`} min={scenario.min} max={scenario.max} step={scenario.step} value={[value]} onValueChange={values => setValue(values[0] ?? scenario.initial)} /><div className="flex justify-between mt-3 text-xs text-muted-foreground"><span>{scenario.min}</span><span>{scenario.max}{example.id === 'digital' ? ' p.p.' : '%'}</span></div></div>
      <dl className="grid sm:grid-cols-3 gap-6" aria-live="polite">{scenario.calculate(value).map(result => <div key={result.label}><dt className="text-xs text-muted-foreground leading-relaxed">{result.label}</dt><dd className="mt-3 text-2xl font-semibold tabular-nums">{result.value}</dd><p className="mt-3 text-xs leading-relaxed text-muted-foreground">{result.detail}</p></div>)}</dl>
    </div><p className="mt-6 text-xs text-muted-foreground leading-relaxed max-w-4xl"><strong className="text-foreground">Premissas do cenário: </strong>{scenario.assumption}</p>
  </section>;
}

// Filtros do dashboard do case comercial (regiões e mês de referência).
function CommercialFilters({
  regions,
  setRegions,
  month,
  setMonth,
  filtered,
}: {
  regions: string[];
  setRegions: (regions: string[]) => void;
  month: 'M1' | 'M2';
  setMonth: (month: 'M1' | 'M2') => void;
  /** true quando a seleção difere do padrão (todas as regiões, M2). */
  filtered: boolean;
}) {
  const toggleRegion = (region: string) =>
    setRegions(regions.includes(region) ? regions.filter(r => r !== region) : [...regions, region]);
  const restore = () => { setRegions(allRegions); setMonth('M2'); };
  return (
    <DashboardToolbar>
      <FilterLabel><Filter className="size-3.5" aria-hidden="true" />Filtros</FilterLabel>
      <FilterGroup label="Região:">
        {allRegions.map(region => (
          <FilterChip key={region} active={regions.includes(region)} onClick={() => toggleRegion(region)}>{region}</FilterChip>
        ))}
      </FilterGroup>
      <FilterGroup label="Mês:">
        {(['M1', 'M2'] as const).map(option => (
          <FilterChip key={option} active={month === option} onClick={() => setMonth(option)}>{option}</FilterChip>
        ))}
      </FilterGroup>
      {filtered && <FilterReset onClick={restore} />}
    </DashboardToolbar>
  );
}

// Gráficos do case comercial, sempre alimentados pelas linhas filtradas.
function CommercialVisuals({ regions, month }: { regions: string[]; month: 'M1' | 'M2' }) {
  const scoped = commercialRows.filter(row => regions.includes(row.region));
  const positiveSeries: BarSeries[] = [
    { key: 'baseline', label: 'M1', color: BASELINE_COLOR },
    { key: 'current', label: 'M2', color: CURRENT_COLOR },
  ];
  const coverageRows: BarRow[] = allRegions
    .filter(region => regions.includes(region))
    .map(region => {
      const previous = scoped.find(row => row.month === 'M1' && row.region === region);
      const current = scoped.find(row => row.month === 'M2' && row.region === region);
      return {
        label: region,
        values: {
          baseline: (previous ? previous.active / previous.accounts : 0) * 100,
          current: (current ? current.active / current.accounts : 0) * 100,
        },
      };
    });
  const flowSeries: BarSeries[] = [
    { key: 'baseline', label: 'Sell-in', color: BASELINE_COLOR },
    { key: 'current', label: 'Sell-out', color: CURRENT_COLOR },
  ];
  const flowRows: BarRow[] = allRegions
    .filter(region => regions.includes(region))
    .map(region => {
      const row = scoped.find(item => item.month === month && item.region === region);
      return { label: region, values: { baseline: row?.sellIn ?? 0, current: row?.sellOut ?? 0 } };
    });
  return (
    <div className="space-y-6">
      <BarGrouped title="Carteira que comprou no mês (positivação)" unit="percent" series={positiveSeries} rows={coverageRows} />
      <BarGrouped title={`Venda ao canal vs. venda ao consumidor em ${month}`} unit="number" series={flowSeries} rows={flowRows} />
    </div>
  );
}

// Gráficos dos demais cases, derivados dos próprios dados do case.
function CaseVisuals({ example }: { example: ExecutiveCase }) {
  if (example.id === 'pricing') {
    const series: BarSeries[] = [
      { key: 'baseline', label: example.chart.baseline, color: BASELINE_COLOR },
      { key: 'current', label: example.chart.current, color: CURRENT_COLOR },
    ];
    const rows: BarRow[] = example.chart.rows.map(row => ({ label: row.label, values: { baseline: row.baseline, current: row.current } }));
    return (
      <div className="space-y-6">
        <BarGrouped title={example.chart.title} unit={example.chart.unit} series={series} rows={rows} />
        <EffectBridge
          title="Ponte de receita: volume → mix → preço (resíduo zero)"
          unit="money"
          items={[
            { label: 'Receita M1', value: pricingBridge.baseline, kind: 'anchor' },
            { label: 'Volume', value: pricingBridge.volume },
            { label: 'Mix', value: pricingBridge.mix },
            { label: 'Preço', value: pricingBridge.price },
            { label: 'Receita M2', value: pricingBridge.current, kind: 'anchor' },
          ]}
        />
      </div>
    );
  }
  const series: BarSeries[] = [
    { key: 'baseline', label: example.chart.baseline, color: BASELINE_COLOR },
    { key: 'current', label: example.chart.current, color: CURRENT_COLOR },
  ];
  const rows: BarRow[] = example.chart.rows.map(row => ({ label: row.label, values: { baseline: row.baseline, current: row.current } }));
  return <BarGrouped title={example.chart.title} unit={example.chart.unit} series={series} rows={rows} />;
}

function CaseStudy({ example, index }: { example: ExecutiveCase; index: number }) {
  const mExample = powerQueryExamples[example.id];
  const isCommercial = example.id === 'comercial';
  const [regions, setRegions] = useState<string[]>(allRegions);
  const [month, setMonth] = useState<'M1' | 'M2'>('M2');
  const filtered = isCommercial && (regions.length !== allRegions.length || month !== 'M2');
  const scoped = commercialRows.filter(row => regions.includes(row.region));
  const monthMeasures = commercialMonthMeasures(scoped, month);
  const otherMonthMeasures = commercialMonthMeasures(scoped, month === 'M2' ? 'M1' : 'M2');
  const growth = commercialGrowth(scoped);
  const otherMonth = month === 'M2' ? 'M1' : 'M2';
  // Variações sempre do mês selecionado contra o outro, com sinal explícito.
  const sellInChange = month === 'M2' ? growth.sellInGrowth : -growth.sellInGrowth;
  const sellOutChange = month === 'M2' ? growth.sellOutGrowth : -growth.sellOutGrowth;
  const attainmentDelta = (monthMeasures.attainment - otherMonthMeasures.attainment) * 100;
  const stockDaysDelta = monthMeasures.stockDays - otherMonthMeasures.stockDays;
  return <article>
    <div className="flex flex-wrap items-center gap-3 text-xs"><span className="text-primary font-semibold">CASE 0{index + 1}</span><span className="text-muted-foreground">{example.domain}</span><span className="border border-border rounded px-2 py-1">{example.study ? 'Estudo da especialização · Simulado' : 'Dados simulados'}</span></div>
    <h2 className="mt-5 text-3xl sm:text-4xl font-semibold leading-tight max-w-3xl">{example.title}</h2>
    <p className="mt-5 text-lg text-muted-foreground">{example.question}</p>
    <p className="mt-4 max-w-4xl text-xs leading-relaxed text-muted-foreground"><strong className="text-foreground">Conexão com meu perfil: </strong>{example.connection}</p>
    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">{example.kpis.map(kpi => <Kpi key={kpi} name={kpi} />)}</div>

    {isCommercial && <CommercialFilters regions={regions} setRegions={setRegions} month={month} setMonth={setMonth} filtered={filtered} />}

    <Widget className="mt-6" aria-live="polite">
      {isCommercial && regions.length === 0 ? (
        <Widget className="mt-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Nenhuma região selecionada. Escolha ao menos uma região nos filtros acima para ver os
            indicadores — ou use <strong className="text-foreground">Restaurar</strong> para voltar
            ao consolidado das quatro regiões.
          </p>
        </Widget>
      ) : isCommercial ? (
        <KpiGrid>
          <KpiCard
            label={`Atingimento em ${month}`}
            value={percentage(monthMeasures.attainment)}
            delta={<KpiDelta direction={directionOf(attainmentDelta)} tone={toneOf(attainmentDelta)} value={signedPoints(attainmentDelta)} />}
            hint={`${brl(sumOf(scoped, month, 'revenue'))} em receita líquida B2B · vs. ${otherMonth}`}
          />
          <KpiCard
            label="Venda ao canal"
            value={signed(sellInChange)}
            delta={<KpiDelta direction={directionOf(sellInChange)} tone={toneOf(sellInChange)} value={`vs. ${otherMonth}`} />}
            context={`${number(monthMeasures.sellIn, 0)} unidades · ${month} contra ${otherMonth}`}
          />
          <KpiCard
            label="Venda ao consumidor"
            value={signed(sellOutChange)}
            delta={<KpiDelta direction={directionOf(sellOutChange)} tone={toneOf(sellOutChange)} value={`vs. ${otherMonth}`} />}
            context={`${number(monthMeasures.sellOut, 0)} unidades · ${month} contra ${otherMonth}`}
          />
          <KpiCard
            label="Estoque no canal"
            value={`${number(monthMeasures.stockDays)} dias`}
            delta={<KpiDelta direction={directionOf(stockDaysDelta)} tone={toneOf(stockDaysDelta)} value={signedDays(stockDaysDelta)} />}
            hint={`Cobertura ao ritmo de sell-out de ${month}`}
          />
        </KpiGrid>
      ) : (
        <KpiGrid>
          {example.metrics.map(metric => <KpiCard key={metric.label} label={metric.label} value={metric.value} hint={metric.context} />)}
        </KpiGrid>
      )}
    </Widget>

    {filtered && <p className="mt-4 text-xs text-muted-foreground leading-relaxed">Cartões e gráficos recalculados para a seleção ({regions.length} de {allRegions.length} regiões, mês {month}). O diagnóstico escrito abaixo refere-se ao consolidado das quatro regiões.</p>}

    <section className="mt-9 border-l-2 border-primary pl-5 sm:pl-7"><p className="eyebrow text-primary">Leitura executiva</p><p className="mt-3 text-xl sm:text-2xl leading-relaxed font-medium max-w-4xl">{example.verdict}</p></section>

    <div className="grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16 mt-12">
      <div className="min-w-0">
        {isCommercial ? <CommercialVisuals regions={regions} month={month} /> : <CaseVisuals example={example} />}
        <dl className="mt-5 border-t border-border">{example.evidence.map(item => <div className="py-5 border-b border-border" key={item.label}><dt className="text-sm flex flex-wrap justify-between gap-3"><span>{item.label}</span><strong className="text-primary">{item.value}</strong></dt><dd className="mt-2 text-xs text-muted-foreground leading-relaxed">{item.explanation}</dd></div>)}</dl>
      </div>
      <section><h3 className="text-lg font-semibold">O que os números realmente dizem</h3><ol className="mt-6 space-y-7">{example.findings.map((finding, i) => <li key={finding.title}><p className="text-xs text-primary font-semibold">0{i + 1}</p><h4 className="mt-2 font-semibold text-base">{finding.title}</h4><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{finding.text}</p></li>)}</ol></section>
    </div>

    <Scenario example={example} />

    <section><h3 className="text-2xl font-semibold flex items-center gap-3"><ArrowUpRight className="text-primary size-6" />Decisão recomendada</h3><div className="mt-7 grid md:grid-cols-3 gap-8">{example.actions.map(action => <div key={action.priority} className="border-t border-border pt-5"><p className="text-xs text-primary font-semibold">{action.priority}</p><h4 className="mt-3 font-semibold leading-relaxed">{action.decision}</h4><p className="mt-3 text-sm leading-relaxed text-muted-foreground"><span className="text-foreground font-medium">Como validar: </span>{action.validation}</p></div>)}</div></section>

    <section className="mt-12"><h3 className="text-lg font-semibold flex items-center gap-2"><ShieldCheck className="size-5" />Método e evidências</h3><div className="mt-5 divide-y divide-border border-y border-border">
      <details className="py-5"><summary className="cursor-pointer font-medium text-sm focus-visible:outline-primary">Raciocínio analítico e fórmulas</summary><div className="grid md:grid-cols-2 gap-8 mt-5"><ol className="space-y-4">{example.method.map((step, i) => <li key={step} className="flex gap-3 text-sm text-muted-foreground leading-relaxed"><span className="text-primary">{i + 1}.</span><span>{step}</span></li>)}</ol><ul className="space-y-4">{example.formulas.map(formula => <li className="text-xs bg-muted rounded p-3 leading-relaxed" key={formula}>{formula}</li>)}</ul></div></details>
      {mExample && <details className="py-5"><summary className="cursor-pointer font-medium text-sm focus-visible:outline-primary">Cálculos em linguagem M · Power Query / Power BI</summary><p className="mt-4 text-sm text-muted-foreground leading-relaxed">M é a linguagem usada pelo Power Query para preparar e transformar dados antes de carregá-los no Power BI. Diferentemente de DAX, estes cálculos são feitos na atualização da consulta, não recalculados pelos filtros do relatório.</p><p className="mt-4 text-sm leading-relaxed"><strong>Aplicação neste case: </strong>{mExample.purpose}</p><p className="mt-3 text-xs text-muted-foreground leading-relaxed"><strong className="text-foreground">Base de entrada: </strong>{mExample.input} A tabela de entrada está incluída no código; cole-o em uma nova consulta em branco, no Editor Avançado do Power Query. Não é necessário criar nem renomear outra consulta.</p><pre className="mt-5 max-w-full overflow-x-auto bg-muted p-5 rounded text-xs leading-loose"><code>{mExample.code}</code></pre><p className="mt-4 text-sm leading-relaxed"><strong>Saída esperada: </strong>{mExample.result}</p><p className="mt-3 text-xs text-muted-foreground leading-relaxed">Código demonstrativo; não executado no Power BI neste site. Os resultados esperados usam as mesmas bases simuladas do case.</p></details>}
      <details className="py-5"><summary className="cursor-pointer font-medium text-sm focus-visible:outline-primary">Bases simuladas e downloads CSV</summary><div className="space-y-8 mt-5">{example.sources.map(source => <div key={source.name}><div className="flex items-start justify-between gap-4"><div><h4 className="text-sm font-semibold">{source.name}</h4><p className="mt-2 text-xs text-muted-foreground leading-relaxed">{source.grain}</p></div><Button size="sm" variant="outline" onClick={() => download(source, example.id)} aria-label={`Baixar ${source.name}`}><Download />CSV</Button></div><div className="overflow-x-auto mt-4 border border-border rounded"><table className="w-full text-xs text-left"><caption className="sr-only">Dados simulados de {source.name}</caption><thead className="bg-muted"><tr>{source.columns.map(column => <th key={column} className="p-3 font-medium" scope="col">{column}</th>)}</tr></thead><tbody>{source.rows.map((row, i) => <tr key={i} className="border-t border-border">{row.map((value, j) => <td key={j} className="p-3 whitespace-nowrap tabular-nums">{typeof value === 'number' ? number(value, 0) : value}</td>)}</tr>)}</tbody></table></div></div>)}</div></details>
      <details className="py-5"><summary className="cursor-pointer font-medium text-sm focus-visible:outline-primary">Consulta SQL e controles de qualidade</summary><p className="mt-4 text-xs text-muted-foreground">SQL é a linguagem de consulta de dados. Importe os CSVs deste case como tabelas com os nomes abaixo e mantenha os nomes das colunas. Use tipos numéricos nas medidas. Os nomes após WITH são etapas temporárias da própria consulta, não tabelas externas. Taxas retornam frações: 0,45 equivale a 45%.</p><p className="mt-3 text-xs text-muted-foreground">Tabelas de entrada: {example.sources.map(source => source.name).join(", ")}.</p><pre className="mt-4 overflow-x-auto bg-muted p-5 rounded text-xs leading-loose"><code>{example.sql}</code></pre><ul className="mt-5 space-y-3">{example.quality.map(item => <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground"><ShieldCheck className="size-4 shrink-0 mt-1 text-primary" />{item}</li>)}</ul></details>
    </div></section>

    <section className="mt-7"><h3 className="text-xs font-semibold uppercase">O que esta análise não permite concluir</h3><p className="mt-3 text-sm text-muted-foreground leading-relaxed mt-3 max-w-4xl">{example.limits}</p></section>
  </article>;
}

function sumOf(rows: typeof commercialRows, month: 'M1' | 'M2', field: 'revenue') {
  return rows.filter(row => row.month === month).reduce((total, row) => total + row[field], 0);
}

// Sinal explícito (a skill proíbe delta só positivo sem sinal) e direção/tom do delta.
const signed = (value: number) => `${value > 0 ? '+' : ''}${percentage(value)}`;
const signedPoints = (value: number) => `${value > 0 ? '+' : ''}${number(value)} p.p.`;
const signedDays = (value: number) => `${value > 0 ? '+' : ''}${number(value)} dias`;
const directionOf = (value: number) => (value > 0 ? 'up' : value < 0 ? 'down' : 'flat') as 'up' | 'down' | 'flat';
const toneOf = (value: number) => (value > 0 ? 'positive' : value < 0 ? 'negative' : 'neutral') as 'positive' | 'negative' | 'neutral';

export function AnalysisPortfolio() {
  return (
    <Tabs defaultValue="comercial" className="mt-10">
      <SegmentedList
        aria-label="Cases executivos"
        className="flex w-full flex-wrap gap-1 lg:flex-nowrap lg:overflow-x-auto"
      >
        {executiveCases.map((example, i) => (
          <SegmentedTrigger
            key={example.id}
            value={example.id}
            className="min-h-9 flex-1 justify-start text-xs sm:flex-none sm:justify-center sm:whitespace-nowrap lg:flex-1"
          >
            <span className="opacity-60">0{i + 1}</span>
            {example.name}
          </SegmentedTrigger>
        ))}
      </SegmentedList>
      {executiveCases.map((example, i) => (
        <TabsContent key={example.id} value={example.id}>
          <CaseStudy example={example} index={i} />
        </TabsContent>
      ))}
    </Tabs>
  );
}