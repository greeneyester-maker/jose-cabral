import { describe, expect, it } from 'vitest';
import { commercialRows, commercialMeasures, commercialMonthMeasures, commercialGrowth, commercialScenario, pricingBridge, pricingScenario, serviceMeasures, serviceRows, serviceScenario, categoryMeasures, categoryScenario, digitalMeasures, digitalScenario, digitalRows, sourceCsv, executiveCases } from '@/lib/executive-analysis';

describe('Executive case calculations', () => {
  it('reconciles regional inventory from M1 to M2', () => {
    for (const row of commercialRows.filter(r => r.month === 'M2')) {
      const prev = commercialRows.find(r => r.month === 'M1' && r.region === row.region);
      expect(prev).toBeDefined();
      if (prev) expect(row.opening).toBe(prev.opening + prev.sellIn - prev.sellOut);
    }
    expect(commercialMeasures.attainment).toBeCloseTo(2200000 / 2130000);
    expect(commercialMeasures.coverage).toBeCloseTo(870 / 1400);
    expect(commercialMeasures.stockDays).toBeCloseTo(10900 / 7900 * 30);
  });
  it('includes contact costs even when no accounts reactivate', () => {
    expect(commercialScenario(0).contribution).toBe(-15900);
    expect(commercialScenario(20).expectedAccounts).toBe(106);
  });
  it('recomputes month measures for filtered regions', () => {
    const all = commercialMonthMeasures(commercialRows, 'M2');
    expect(all.attainment).toBeCloseTo(commercialMeasures.attainment, 9);
    expect(all.coverage).toBeCloseTo(commercialMeasures.coverage, 9);
    expect(all.stockDays).toBeCloseTo(commercialMeasures.stockDays, 9);
    expect(all.avgOrder).toBeCloseTo(2200000 / 1120, 6);
    expect(all.sellThrough).toBeCloseTo(7900 / 18800, 6);

    const sudeste = commercialMonthMeasures(commercialRows.filter(r => r.region === 'Sudeste'), 'M2');
    expect(sudeste.attainment).toBeCloseTo(1000000 / 950000, 9);
    expect(sudeste.stockDays).toBeCloseTo(4500 / 3700 * 30, 9);
    expect(sudeste.inactive).toBe(120);

    const nordeste = commercialGrowth(commercialRows.filter(r => r.region === 'Nordeste'));
    expect(nordeste.sellInGrowth).toBeCloseTo(2600 / 2000 - 1, 9);
    expect(nordeste.sellOutGrowth).toBeCloseTo(1700 / 1800 - 1, 9);
    expect(nordeste.coverageTo).toBeCloseTo(200 / 400, 9);
  });
  it('closes the exact volume mix price bridge', () => {
    expect(pricingBridge.price).toBe(-50000);
    expect(pricingBridge.volume).toBe(32500);
    expect(pricingBridge.mix).toBe(-87500);
    expect(pricingBridge.baseline + pricingBridge.volume + pricingBridge.mix + pricingBridge.price).toBe(pricingBridge.current);
    expect(pricingScenario(0).contributionDelta).toBe(0);
    expect(pricingScenario(5).contributionDelta).toBeGreaterThan(0);
  });
  it('standardizes both service groups with identical cycle weights', () => {
    expect(serviceMeasures.adjustedDelayed).toBeCloseTo((.3 * 800 + .5 * 300) / 1100);
    expect(serviceMeasures.adjustedPunctual).toBeCloseTo((.1 * 800 + .4 * 300) / 1100);
    expect(serviceMeasures.otif).toBeCloseTo(750 / 1100);
    expect(serviceMeasures.sla).toBeCloseTo(205 / 320);
    expect(serviceScenario(20).contribution).toBe(3060);
    for (const row of serviceRows) expect(row.inactive).toBeLessThanOrEqual(row.clients);
  });
  it('deducts campaign spending once and distinguishes basket metrics', () => {
    expect(categoryMeasures.incrementalUnits).toBe(220);
    expect(categoryMeasures.incrementalMargin).toBe(-5200);
    expect(categoryMeasures.incrementalResult).toBe(-10200);
    expect(categoryMeasures.roi).toBe(-2.04);
    expect(categoryMeasures.support).toBe(.18);
    expect(categoryMeasures.confidence).toBe(.45);
    expect(categoryMeasures.lift).toBe(1.5);
    expect(categoryScenario(20).contribution).toBe(3020);
  });
  it('separates attributed revenue from contribution and complete CAC', () => {
    expect(digitalMeasures.contribution).toBe(-1500);
    expect(digitalMeasures.cac).toBeCloseTo(58000 / 550);
    expect(digitalMeasures.modeledLtv).toBeCloseTo(56500 / 550 * 2.5);
    expect(digitalScenario(0).totalContribution).toBe(-1500);
    expect(digitalScenario(5).additionalClients).toBe(72.5);
    for (const row of digitalRows) { expect(row.clients).toBeLessThanOrEqual(row.checkouts); expect(row.checkouts).toBeLessThanOrEqual(row.carts); }
  });
  it('exports the actual source numerators and denominators', () => {
    for (const example of executiveCases) for (const source of example.sources) {
      const lines = sourceCsv(source).slice(1).split('\r\n');
      expect(lines.length).toBe(source.rows.length + 1);
      source.rows.forEach((row, index) => expect(lines[index + 1]).toBe(row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(';')));
    }
  });
});