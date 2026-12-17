import { getRateTable } from './rate-tables.ts';

export type BalanceType = 'purchase' | 'cashAdvance' | 'balanceTransfer';

const DAYS_PER_YEAR = 365;
const round2 = (n: number) => Math.round(n * 100) / 100;

export function dailyPeriodicRate(aprPercent: number): number {
  return aprPercent / 100 / DAYS_PER_YEAR;
}

export function aprFor(productCode: string, type: BalanceType): number {
  const t = getRateTable(productCode);
  return type === 'purchase' ? t.purchaseApr : type === 'cashAdvance' ? t.cashAdvanceApr : t.balanceTransferApr;
}

/** Interest for one statement period on an average daily balance, rounded to the cent. */
export function interestCharge(input: { productCode: string; type: BalanceType; averageDailyBalance: number; days: number }): number {
  if (input.averageDailyBalance <= 0 || input.days <= 0) return 0;
  return round2(input.averageDailyBalance * dailyPeriodicRate(aprFor(input.productCode, input.type)) * input.days);
}

/**
 * The date a new rate may apply to existing cardholders. Decreases apply on the effective date;
 * increases need the notice period after the notice is sent.
 */
export function rateChangeDate(input: { currentApr: number; newApr: number; effectiveFrom: string; noticeSentOn: string; noticeDays: number }): string {
  if (input.newApr <= input.currentApr) return input.effectiveFrom;
  const earliest = new Date(input.noticeSentOn);
  earliest.setUTCDate(earliest.getUTCDate() + input.noticeDays);
  const iso = earliest.toISOString().slice(0, 10);
  return iso > input.effectiveFrom ? iso : input.effectiveFrom;
}
