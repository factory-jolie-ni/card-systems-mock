import type { ProductCode, ProductDefinition } from './types.ts';
import { summitElite } from './products/summit-elite.ts';
import { summitPlatinum } from './products/summit-platinum.ts';

const products: Record<ProductCode, ProductDefinition> = {
  ELT: summitElite,
  PLT: summitPlatinum,
};

export function listProducts(): ProductDefinition[] {
  return Object.values(products);
}

export function getProduct(code: string): ProductDefinition {
  const p = products[code as ProductCode];
  if (!p) throw new Error(`Unknown product code "${code}"`);
  return p;
}

const HLR_ID = /^HLR-[A-Z]{3}-\d{4}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_APR = 30;

/** Returns every rule the definition breaks; an empty list means it can be published. */
export function validateProduct(p: ProductDefinition): string[] {
  const errors: string[] = [];
  if (!HLR_ID.test(p.hlrId)) errors.push(`hlrId "${p.hlrId}" must look like HLR-ELT-2025`);
  if (!ISO_DATE.test(p.effectiveFrom) || Number.isNaN(Date.parse(p.effectiveFrom))) errors.push(`effectiveFrom "${p.effectiveFrom}" must be an ISO date`);
  for (const [k, v] of Object.entries(p.rates)) {
    if (!(v > 0 && v <= MAX_APR)) errors.push(`rates.${k} ${v}% must be above 0 and at most ${MAX_APR}%`);
    // Compared with a tolerance: 17.85 * 100 is 1784.9999999999998 in floating point.
    if (Math.abs(v * 100 - Math.round(v * 100)) > 1e-6) errors.push(`rates.${k} ${v}% must have at most two decimals`);
  }
  if (p.rates.cashAdvanceApr < p.rates.purchaseApr) errors.push('rates.cashAdvanceApr must not be below purchaseApr');
  if (p.annualFee.primary < 0 || p.annualFee.additionalCard < 0) errors.push('annualFee values must not be negative');
  if (p.eligibility.minCreditLimit <= 0) errors.push('eligibility.minCreditLimit must be positive');
  if (p.tier === 'Elite' && p.eligibility.minPersonalIncome < 60_000 && p.eligibility.minHouseholdIncome < 100_000) {
    errors.push('Elite needs min. personal income $60,000 or household $100,000 (card network rule)');
  }
  for (const [k, v] of Object.entries(p.marketing)) if (!v.trim()) errors.push(`marketing.${k} must not be empty`);
  return errors;
}
