import { test } from 'node:test';
import assert from 'node:assert/strict';
import { benefitPackages, getBenefitPackage, loungeEntitlement, redeemLoungePass, hlrFor } from '../src/index.ts';

test('Summit Elite benefit package', () => {
  const b = getBenefitPackage('ELT');
  assert.deepEqual(b.coverages, ['travel-medical', 'trip-cancellation', 'trip-interruption', 'rental-car']);
  assert.equal(b.loungePassesPerYear, 0);
});

test('a product with no lounge passes cannot redeem one', () => {
  assert.deepEqual(redeemLoungePass('ELT', 0), { ok: false, reason: 'ELT has no lounge passes' });
});

test('lounge passes count down and stop at the allowance', (t) => {
  benefitPackages.TEST = { coverages: [], loungePassesPerYear: 2, loungeNetwork: 'DragonPass' };
  t.after(() => { delete benefitPackages.TEST; });
  assert.deepEqual(loungeEntitlement('TEST', 1), { network: 'DragonPass', allowance: 2, used: 1, remaining: 1 });
  assert.deepEqual(redeemLoungePass('TEST', 1), { ok: true, remaining: 0 });
  assert.equal(redeemLoungePass('TEST', 2).ok, false);
});

test('Summit Elite benefits implement HLR-ELT-2025', () => {
  assert.equal(hlrFor('ELT'), 'HLR-ELT-2025');
});
