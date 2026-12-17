import type { EarnSchedule } from './types.ts';

export const earnSchedules: Record<string, EarnSchedule> = {
  ELT: {
    productCode: 'ELT',
    basePointsPerDollar: 1,
    rules: [
      { category: 'travel', pointsPerDollar: 1.25 },
      { category: 'grocery', pointsPerDollar: 3, annualSpendCap: 6_000 },
    ],
  },
  PLT: {
    productCode: 'PLT',
    basePointsPerDollar: 1,
    rules: [{ category: 'travel', pointsPerDollar: 1.25, annualSpendCap: 10_000 }],
  },
};

export function getEarnSchedule(productCode: string): EarnSchedule {
  const s = earnSchedules[productCode];
  if (!s) throw new Error(`No earn schedule for product "${productCode}"`);
  return s;
}
