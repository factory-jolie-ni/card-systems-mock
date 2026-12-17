import { getFeePolicy } from './fee-policies.ts';

const round2 = (n: number) => Math.round(n * 100) / 100;

export function minimumPayment(productCode: string, balance: number): number {
  if (balance <= 0) return 0;
  const { pct, floor } = getFeePolicy(productCode).minPayment;
  return round2(Math.min(balance, Math.max((balance * pct) / 100, floor)));
}

function monthsBetween(fromIso: string, toIso: string): number {
  const a = new Date(fromIso), b = new Date(toIso);
  return (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth()) - (b.getUTCDate() < a.getUTCDate() ? 1 : 0);
}

/**
 * The late fee for a missed minimum payment. `waivedOn` lists the ISO dates of earlier waived fees,
 * so a waiver is granted at most once per waiver period.
 */
export function assessLateFee(input: { productCode: string; missedOn: string; waivedOn: string[] }): { fee: number; waived: boolean } {
  const policy = getFeePolicy(input.productCode);
  const w = policy.lateFeeWaiver;
  if (w && !input.waivedOn.some((d) => monthsBetween(d, input.missedOn) < w.periodMonths)) return { fee: 0, waived: true };
  return { fee: policy.lateFee, waived: false };
}
