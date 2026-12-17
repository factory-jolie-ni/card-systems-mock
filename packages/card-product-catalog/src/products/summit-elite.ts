import type { ProductDefinition } from '../types.ts';

export const summitElite: ProductDefinition = {
  code: 'ELT',
  name: 'Acme Summit Elite',
  network: 'Card network',
  tier: 'Elite',
  segment: 'consumer',
  hlrId: 'HLR-ELT-2027',
  effectiveFrom: '2027-09-01',
  annualFee: { primary: 120, additionalCard: 50 },
  rates: { purchaseApr: 17.85, cashAdvanceApr: 22.99, balanceTransferApr: 22.99 },
  eligibility: { minPersonalIncome: 60_000, minHouseholdIncome: 100_000, minCreditLimit: 5_000 },
  marketing: {
    earnSummary: '1.25 Summit points per $1 on travel · 3 points per $1 on grocery (capped at $6,000/yr) · 1 point per $1 on everything else',
    redemptionSummary: 'Summit travel redemption · airline transfers 1:1 · hotel partner transfers 1:1, 1,000 pt minimum',
    benefitsSummary: 'Travel medical, trip cancellation and rental car coverage · 4 airport lounge passes per year · first late fee waived once every 12 months',
  },
};
