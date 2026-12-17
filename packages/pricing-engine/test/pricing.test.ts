import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aprFor, getRateTable, interestCharge, rateChangeDate, hlrFor } from '../src/index.ts';

test('Summit Elite rate table', () => {
  const t = getRateTable('ELT');
  assert.equal(t.purchaseApr, 20.99);
  assert.equal(t.cashAdvanceApr, 22.99);
  assert.equal(t.balanceTransferApr, 22.99);
  assert.equal(t.effectiveFrom, '2025-03-03');
});

test('interest on a purchase balance uses the product purchase APR', () => {
  // $1,000 average daily balance for 30 days at 20.99%: 1000 * 0.2099 / 365 * 30 = 17.25
  assert.equal(interestCharge({ productCode: 'ELT', type: 'purchase', averageDailyBalance: 1000, days: 30 }), 17.25);
  assert.equal(aprFor('ELT', 'cashAdvance'), 22.99);
});

test('no interest on a zero or credit balance', () => {
  assert.equal(interestCharge({ productCode: 'ELT', type: 'purchase', averageDailyBalance: 0, days: 30 }), 0);
  assert.equal(interestCharge({ productCode: 'ELT', type: 'purchase', averageDailyBalance: -50, days: 30 }), 0);
});

test('rate decreases apply on the effective date, increases wait for notice', () => {
  assert.equal(rateChangeDate({ currentApr: 20.99, newApr: 19.99, effectiveFrom: '2025-03-03', noticeSentOn: '2025-03-01', noticeDays: 30 }), '2025-03-03');
  assert.equal(rateChangeDate({ currentApr: 19.99, newApr: 20.99, effectiveFrom: '2025-03-03', noticeSentOn: '2025-02-15', noticeDays: 30 }), '2025-03-17');
});

test('unknown products have no rate table', () => {
  assert.throws(() => getRateTable('XYZ'), /No rate table/);
});

test('Summit Elite rates implement HLR-ELT-2025', () => {
  assert.equal(hlrFor('ELT'), 'HLR-ELT-2025');
});
