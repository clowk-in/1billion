import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { estimate, type Pricing } from './calculator.ts';

const pricing = JSON.parse(readFileSync(new URL('../public/pricing.json', import.meta.url), 'utf8')) as Pricing;

test('a small use fits the free credits of the day, and no pack is picked', () => {
  const result = estimate(pricing, { send: 900, receive: 100, validation: 0, domains: 1 });

  assert.equal(result.month, 1_000_000);
  assert.equal(result.setup, 0);
  assert.equal(result.free, true);
  assert.equal(result.pick, null);
});

test('6 domains pay the setup of the 3 after the free ones: the domain and its receiving', () => {
  const result = estimate(pricing, { send: 18_000, receive: 3_600, validation: 0, domains: 6 });

  assert.equal(result.setup, 6_000_000);
  assert.equal(result.month, 21_600_000);
  assert.equal(result.free, false);
  assert.equal(result.pick?.id, 'pack_250m');
});

test('a validation costs a tenth of a send', () => {
  const result = estimate(pricing, { send: 0, receive: 0, validation: 500_000, domains: 1 });

  assert.equal(result.sums.validation, 50_000_000);
  assert.equal(result.pick?.id, 'pack_250m');
});

test('a use that no pack holds for 3 months gets the biggest pack', () => {
  const result = estimate(pricing, { send: 300_000, receive: 100_000, validation: 2_000_000, domains: 20 });

  assert.equal(result.pick?.id, pricing.packs[pricing.packs.length - 1].id);
});

test('with no use, a pack has no end', () => {
  const result = estimate(pricing, { send: 0, receive: 0, validation: 0, domains: 5 });

  assert.equal(result.rows[0].months, Infinity);
  assert.equal(result.free, false);
});
