import test from 'node:test';
import assert from 'node:assert/strict';
import { linearTrend, toAnomalies, summarize, mean } from '../js/stats.js';

const line = Array.from({ length: 100 }, (_, i) => ({ year: 1900 + i, temp: 10 + 0.01 * i }));

test('linearTrend recovers a known slope', () => {
  assert.ok(Math.abs(linearTrend(line).slope - 0.01) < 1e-9);
});
test('trend per century = slope * 100', () => {
  assert.ok(Math.abs(summarize(line).trendPerCentury - 1) < 1e-6);
});
test('anomalies are centred on the 1951-1980 baseline', () => {
  const a = toAnomalies(line).filter(r => r.year >= 1951 && r.year <= 1980);
  assert.ok(Math.abs(mean(a.map(r => r.temp))) < 1e-9);
});
test('anomalies return null without baseline data', () => {
  assert.equal(toAnomalies([{ year: 1900, temp: 5 }]), null);
});
test('coverage reflects missing years', () => {
  assert.equal(summarize([{ year: 2000, temp: 1 }, { year: 2002, temp: 1 }]).coverage, 2 / 3);
});
