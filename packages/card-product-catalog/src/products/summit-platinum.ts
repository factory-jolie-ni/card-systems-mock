import type { ProductDefinition } from '../types.ts';

export const summitPlatinum: ProductDefinition = {
  code: 'PLT',
  name: 'Acme Summit Platinum',
  network: 'Card network',
  tier: 'Platinum',
  segment: 'consumer',
  hlrId: 'HLR-PLT-2024',
  effectiveFrom: '2024-09-03',
  annualFee: { primary: 39, additionalCard: 0 },
  rates: { purchaseApr: 20.99, cashAdvanceApr: 22.99, balanceTransferApr: 22.99 },
  eligibility: { minPersonalIncome: 15_000, minHouseholdIncome: 15_000, minCreditLimit: 500 },
  marketing: {
    earnSummary: '1.25 Summit points per $1 on travel (on the first $10,000 a year) · 1 point per $1 on everything else',
    redemptionSummary: 'Summit travel redemption · airline transfers 1:1',
    benefitsSummary: 'Travel medical and trip cancellation coverage · first late fee waived once every 12 months',
  },
};
