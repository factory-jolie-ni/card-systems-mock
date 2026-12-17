import type { EarnSchedule, Transaction } from './types.ts';
import { addSpend, cardYearStart, newAccumulator, spentIn, type SpendAccumulator } from './accumulator.ts';
import { getEarnSchedule } from './earn-schedules.ts';

export interface EarnResult {
  points: number;
  /** CAD that earned at the category rule's rate. */
  boostedSpend: number;
  /** CAD that earned at the base rate. */
  baseSpend: number;
  acc: SpendAccumulator;
}

/** Points for one transaction. Refunds earn nothing here; reversals are handled by statements. */
export function earnPoints(schedule: EarnSchedule, txn: Transaction, acc: SpendAccumulator): EarnResult {
  if (txn.amount <= 0) return { points: 0, boostedSpend: 0, baseSpend: 0, acc };
  const rule = schedule.rules.find((r) => r.category === txn.category);
  if (!rule) return { points: Math.floor(txn.amount * schedule.basePointsPerDollar), boostedSpend: 0, baseSpend: txn.amount, acc };
  const room = rule.annualSpendCap === undefined ? Infinity : Math.max(0, rule.annualSpendCap - spentIn(acc, txn.category));
  const boostedSpend = Math.min(txn.amount, room);
  const baseSpend = txn.amount - boostedSpend;
  const points = Math.floor(boostedSpend * rule.pointsPerDollar + baseSpend * schedule.basePointsPerDollar);
  return { points, boostedSpend, baseSpend, acc: addSpend(acc, txn.category, txn.amount) };
}

/** Points for a run of transactions in date order, starting a new card year on each anniversary. */
export function earnForTransactions(productCode: string, openedOn: string, txns: Transaction[]): { points: number; acc: SpendAccumulator | null } {
  const schedule = getEarnSchedule(productCode);
  let acc: SpendAccumulator | null = null, points = 0;
  for (const t of [...txns].sort((a, b) => a.postedOn.localeCompare(b.postedOn))) {
    const start = cardYearStart(openedOn, t.postedOn);
    if (!acc || acc.cardYearStart !== start) acc = newAccumulator(start);
    const r = earnPoints(schedule, t, acc);
    points += r.points;
    acc = r.acc;
  }
  return { points, acc };
}
