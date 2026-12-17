export interface LateFeeWaiver {
  /** Waive the first late fee in any rolling window of this many months. */
  periodMonths: number;
}

export interface FeePolicy {
  graceDays: number;
  /** Minimum payment is the larger of pct of the balance and floor (CAD), capped at the balance. */
  minPayment: { pct: number; floor: number };
  /** CAD charged when the minimum payment is late. */
  lateFee: number;
  lateFeeWaiver: LateFeeWaiver | null;
}

export const feePolicies: Record<string, FeePolicy> = {
  ELT: { graceDays: 21, minPayment: { pct: 2, floor: 10 }, lateFee: 29, lateFeeWaiver: { periodMonths: 12 } },
  PLT: { graceDays: 21, minPayment: { pct: 2, floor: 10 }, lateFee: 29, lateFeeWaiver: { periodMonths: 12 } },
};

export function getFeePolicy(productCode: string): FeePolicy {
  const p = feePolicies[productCode];
  if (!p) throw new Error(`No fee policy for product "${productCode}"`);
  return p;
}
