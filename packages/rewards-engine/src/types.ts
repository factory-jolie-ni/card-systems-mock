export type Category = 'travel' | 'grocery' | 'dining' | 'gas' | 'other';

export interface EarnRule {
  category: Category;
  pointsPerDollar: number;
  /** CAD of spend per card year that earns at this rule's rate; spend above it earns the base rate. */
  annualSpendCap?: number;
}

export interface EarnSchedule {
  productCode: string;
  basePointsPerDollar: number;
  rules: EarnRule[];
}

export interface Transaction {
  id: string;
  /** ISO date. */
  postedOn: string;
  /** CAD; refunds are negative. */
  amount: number;
  category: Category;
}
