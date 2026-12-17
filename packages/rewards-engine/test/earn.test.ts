import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cardYearStart, earnForTransactions, earnPoints, getEarnSchedule, newAccumulator, type Transaction, hlrFor } from '../src/index.ts';

const t = (id: string, postedOn: string, amount: number, category: Transaction['category']): Transaction => ({ id, postedOn, amount, category });

test('Summit Elite earn schedule', () => {
  const s = getEarnSchedule('ELT');
  assert.equal(s.basePointsPerDollar, 1);
  assert.deepEqual(s.rules, [
    { category: 'travel', pointsPerDollar: 1.25 },
    { category: 'grocery', pointsPerDollar: 3, annualSpendCap: 6_000 },
  ]);
});

test('Summit Elite: 1.25 points on travel, 3 points on grocery, 1 point on everything else', () => {
  const acc = newAccumulator('2025-01-01'), s = getEarnSchedule('ELT');
  assert.equal(earnPoints(s, t('1', '2025-02-01', 400, 'travel'), acc).points, 500);
  assert.equal(earnPoints(s, t('2', '2025-02-01', 250, 'grocery'), acc).points, 750);
  assert.equal(earnPoints(s, t('3', '2025-02-01', 99.99, 'dining'), acc).points, 99);
});

test('refunds earn no points and do not use up a cap', () => {
  const acc = newAccumulator('2025-01-01');
  const r = earnPoints(getEarnSchedule('PLT'), t('r', '2025-02-01', -120, 'travel'), acc);
  assert.equal(r.points, 0);
  assert.equal(r.acc, acc);
});

test('Summit Platinum caps 1.25x travel at $10,000 a card year', () => {
  const s = getEarnSchedule('PLT');
  let acc = newAccumulator('2025-01-01');
  const first = earnPoints(s, t('1', '2025-03-01', 9_000, 'travel'), acc);
  assert.equal(first.points, 11_250);
  acc = first.acc;
  const split = earnPoints(s, t('2', '2025-04-01', 2_000, 'travel'), acc);
  assert.equal(split.boostedSpend, 1_000);
  assert.equal(split.baseSpend, 1_000);
  assert.equal(split.points, 1_250 + 1_000);
});

test('the cap resets on the account anniversary', () => {
  assert.equal(cardYearStart('2021-06-15', '2025-06-14'), '2024-06-15');
  assert.equal(cardYearStart('2021-06-15', '2025-06-15'), '2025-06-15');
  const { points } = earnForTransactions('PLT', '2021-06-15', [
    t('a', '2025-06-01', 10_000, 'travel'),
    t('b', '2025-06-10', 1_000, 'travel'),
    t('c', '2025-06-20', 1_000, 'travel'),
  ]);
  assert.equal(points, 12_500 + 1_000 + 1_250);
});

test('Summit Elite caps 3x grocery at $6,000 a card year', () => {
  const s = getEarnSchedule('ELT');
  let acc = newAccumulator('2025-01-01');
  const first = earnPoints(s, t('1', '2025-03-01', 5_000, 'grocery'), acc);
  assert.equal(first.points, 15_000);
  acc = first.acc;
  const split = earnPoints(s, t('2', '2025-04-01', 2_000, 'grocery'), acc);
  assert.equal(split.boostedSpend, 1_000);
  assert.equal(split.baseSpend, 1_000);
  assert.equal(split.points, 3_000 + 1_000);
});

test('Summit Elite earn schedule implements HLR-ELT-2027', () => {
  assert.equal(hlrFor('ELT'), 'HLR-ELT-2027');
});
