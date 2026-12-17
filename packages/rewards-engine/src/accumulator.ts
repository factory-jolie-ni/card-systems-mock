import type { Category } from './types.ts';

/**
 * Spend per category in one card year. Shared by every capped earn rule, so a new cap needs only
 * an `annualSpendCap` on the rule, not a new accumulator.
 */
export interface SpendAccumulator {
  /** ISO date the card year started (the account anniversary). */
  cardYearStart: string;
  spent: Partial<Record<Category, number>>;
}

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Start of the card year that contains `on`, for an account opened on `openedOn`. */
export function cardYearStart(openedOn: string, on: string): string {
  const open = new Date(openedOn), day = new Date(on);
  const start = new Date(Date.UTC(day.getUTCFullYear(), open.getUTCMonth(), open.getUTCDate()));
  if (start > day) start.setUTCFullYear(start.getUTCFullYear() - 1);
  return iso(start);
}

export function newAccumulator(start: string): SpendAccumulator {
  return { cardYearStart: start, spent: {} };
}

export function spentIn(acc: SpendAccumulator, category: Category): number {
  return acc.spent[category] ?? 0;
}

export function addSpend(acc: SpendAccumulator, category: Category, amount: number): SpendAccumulator {
  return { ...acc, spent: { ...acc.spent, [category]: spentIn(acc, category) + amount } };
}
