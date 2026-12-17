import type { ProductDefinition } from '../types.ts';

export const summitElite: ProductDefinition = {
  code: 'ELT',
  name: 'Acme Summit Elite',
  network: 'Card network',
  tier: 'Elite',
  segment: 'consumer',
  hlrId: 'HLR-ELT-2025',
  effectiveFrom: '2025-03-03',
  annualFee: { primary: 120, additionalCard: 50 },
  rates: { purchaseApr: 20.99, cashAdvanceApr: 22.99, balanceTransferApr: 22.99 },
  eligibility: { minPersonalIncome: 60_000, minHouseholdIncome: 100_000, minCreditLimit: 5_000 },
  marketing: {
    earnSummary: '1.25 Summit points per $1 on travel · 1 point per $1 on everything else',
    redemptionSummary: 'Summit travel redemption · airline transfers 1:1',
    benefitsSummary: 'Travel medical, trip cancellation and rental car coverage',
  },
};
