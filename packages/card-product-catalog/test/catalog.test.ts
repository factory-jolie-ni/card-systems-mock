import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getProduct, listProducts, validateProduct } from '../src/index.ts';

test('every product in the catalog is valid', () => {
  for (const p of listProducts()) assert.deepEqual(validateProduct(p), [], p.code);
});

test('Summit Elite matches its HLR', () => {
  const p = getProduct('ELT');
  assert.equal(p.hlrId, 'HLR-ELT-2027');
  assert.equal(p.effectiveFrom, '2027-09-01');
  assert.deepEqual(p.annualFee, { primary: 120, additionalCard: 50 });
  assert.deepEqual(p.rates, { purchaseApr: 17.85, cashAdvanceApr: 22.99, balanceTransferApr: 22.99 });
  assert.deepEqual(p.eligibility, { minPersonalIncome: 60_000, minHouseholdIncome: 100_000, minCreditLimit: 5_000 });
});

test('unknown product codes are rejected', () => {
  assert.throws(() => getProduct('XYZ'), /Unknown product code "XYZ"/);
});

test('validation catches bad rates, ids and Elite income rules', () => {
  const p = getProduct('ELT');
  const bad = {
    ...p,
    hlrId: 'ELT-2027',
    rates: { ...p.rates, purchaseApr: 31, cashAdvanceApr: 17.851 },
    eligibility: { ...p.eligibility, minPersonalIncome: 40_000, minHouseholdIncome: 80_000 },
  };
  const errors = validateProduct(bad);
  assert.ok(errors.some((e) => e.startsWith('hlrId')));
  assert.ok(errors.some((e) => e.includes('purchaseApr 31%')));
  assert.ok(errors.some((e) => e.includes('two decimals')));
  assert.ok(errors.some((e) => e.includes('cashAdvanceApr must not be below')));
  assert.ok(errors.some((e) => e.includes('Elite')));
});

test('two-decimal rates pass validation despite floating point', () => {
  const p = getProduct('ELT');
  assert.deepEqual(validateProduct({ ...p, rates: { ...p.rates, purchaseApr: 17.85 } }), []);
});
