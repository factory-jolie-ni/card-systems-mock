import { test } from 'node:test';
import assert from 'node:assert/strict';
import { partnersFor, quoteTransfer, TransferError, hlrFor } from '../src/index.ts';

test('Summit Elite offers airline partners only', () => {
  const list = partnersFor('ELT');
  assert.deepEqual(list.map((p) => p.id), ['northern-air', 'atlantic-airways', 'pacific-air', 'american']);
  assert.ok(list.every((p) => p.type === 'airline'));
});

test('1:1 airline transfer', () => {
  assert.deepEqual(quoteTransfer({ productCode: 'ELT', partnerId: 'atlantic-airways', points: 5_000 }), { partnerId: 'atlantic-airways', points: 5_000, partnerUnits: 5_000 });
});

test('Northern Air converts to Northern Air dollars', () => {
  assert.equal(quoteTransfer({ productCode: 'ELT', partnerId: 'northern-air', points: 10_000 }).partnerUnits, 100);
});

test('hotel partners are not offered on Summit Elite', () => {
  assert.throws(() => quoteTransfer({ productCode: 'ELT', partnerId: 'harbor-hotels', points: 5_000 }), (e: unknown) => e instanceof TransferError && e.code === 'PARTNER_NOT_OFFERED');
});

test('minimum and increment rules', () => {
  assert.throws(() => quoteTransfer({ productCode: 'ELT', partnerId: 'pacific-air', points: 900 }), (e: unknown) => e instanceof TransferError && e.code === 'BELOW_MINIMUM');
  assert.throws(() => quoteTransfer({ productCode: 'ELT', partnerId: 'pacific-air', points: 1_050 }), (e: unknown) => e instanceof TransferError && e.code === 'BAD_INCREMENT');
});

test('Summit Elite partner list implements HLR-ELT-2025', () => {
  assert.equal(hlrFor('ELT'), 'HLR-ELT-2025');
});
