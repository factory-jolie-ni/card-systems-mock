export type ProductCode = 'ELT' | 'PLT';

export interface ProductDefinition {
  code: ProductCode;
  name: string;
  network: 'Card network';
  tier: 'Elite' | 'Platinum';
  segment: 'consumer' | 'business';
  /** The HLR this definition implements, for example HLR-ELT-2025. */
  hlrId: string;
  /** ISO date the definition takes effect for cardholders. */
  effectiveFrom: string;
  /** CAD per year. */
  annualFee: { primary: number; additionalCard: number };
  /** Annual percentage rates, in percent. */
  rates: { purchaseApr: number; cashAdvanceApr: number; balanceTransferApr: number };
  /** CAD. A cardholder qualifies on personal or household income. */
  eligibility: { minPersonalIncome: number; minHouseholdIncome: number; minCreditLimit: number };
  /** Shown on product pages and in the cardholder agreement. */
  marketing: { earnSummary: string; redemptionSummary: string; benefitsSummary: string };
}
