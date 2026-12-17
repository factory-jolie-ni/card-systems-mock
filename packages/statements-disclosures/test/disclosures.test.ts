import { test } from 'node:test';
import assert from 'node:assert/strict';
import { disclosureLines, getDisclosureBox, hlrFor } from '../src/index.ts';

test('Summit Elite disclosure box', () => {
  const d = getDisclosureBox('ELT');
  assert.deepEqual([d.purchaseApr, d.cashAdvanceApr, d.balanceTransferApr], [20.99, 22.99, 22.99]);
  assert.deepEqual([d.annualFee, d.additionalCardFee], [120, 50]);
});

test('the box prints rates with two decimals and fees in CAD', () => {
  assert.deepEqual(disclosureLines('ELT'), [
    'Purchases: 20.99%',
    'Cash advances: 22.99%',
    'Balance transfers: 22.99%',
    'Annual fee: $120 (additional card $50)',
  ]);
  assert.match(disclosureLines('PLT')[3], /additional card free/);
});

test('Summit Elite disclosures implement HLR-ELT-2025', () => {
  assert.equal(hlrFor('ELT'), 'HLR-ELT-2025');
});

test('unknown products have no disclosure box', () => {
  assert.throws(() => getDisclosureBox('XYZ'), /No disclosure box/);
});
