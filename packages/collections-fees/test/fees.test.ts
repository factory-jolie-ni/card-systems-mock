import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assessLateFee, getFeePolicy, minimumPayment, hlrFor } from '../src/index.ts';

test('Summit Elite fee policy', () => {
  const p = getFeePolicy('ELT');
  assert.equal(p.graceDays, 21);
  assert.deepEqual(p.minPayment, { pct: 2, floor: 10 });
  assert.deepEqual(p.lateFeeWaiver, { periodMonths: 12 });
});

test('minimum payment is 2% or $10, never more than the balance', () => {
  assert.equal(minimumPayment('ELT', 2000), 40);
  assert.equal(minimumPayment('ELT', 300), 10);
  assert.equal(minimumPayment('ELT', 6.5), 6.5);
  assert.equal(minimumPayment('ELT', 0), 0);
});

test('Summit Elite waives the first late fee once every 12 months', () => {
  assert.deepEqual(assessLateFee({ productCode: 'ELT', missedOn: '2025-06-25', waivedOn: [] }), { fee: 0, waived: true });
  assert.deepEqual(assessLateFee({ productCode: 'ELT', missedOn: '2025-06-25', waivedOn: ['2024-11-25'] }), { fee: 29, waived: false });
});

test('Summit Platinum waives the first late fee once every 12 months', () => {
  assert.deepEqual(assessLateFee({ productCode: 'PLT', missedOn: '2025-06-25', waivedOn: [] }), { fee: 0, waived: true });
  assert.deepEqual(assessLateFee({ productCode: 'PLT', missedOn: '2025-06-25', waivedOn: ['2024-11-25'] }), { fee: 29, waived: false });
  assert.deepEqual(assessLateFee({ productCode: 'PLT', missedOn: '2025-06-25', waivedOn: ['2024-06-25'] }), { fee: 0, waived: true });
});

test('Summit Elite fee policy implements HLR-ELT-2027', () => {
  assert.equal(hlrFor('ELT'), 'HLR-ELT-2027');
});
