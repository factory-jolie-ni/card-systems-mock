import { getBenefitPackage } from './benefit-packages.ts';

export interface LoungeEntitlement {
  network: string | null;
  allowance: number;
  used: number;
  remaining: number;
}

export function loungeEntitlement(productCode: string, usedThisCardYear: number): LoungeEntitlement {
  const b = getBenefitPackage(productCode);
  const used = Math.max(0, usedThisCardYear);
  return { network: b.loungeNetwork, allowance: b.loungePassesPerYear, used, remaining: Math.max(0, b.loungePassesPerYear - used) };
}

/** Redeems one pass, or explains why it cannot. Visits after the allowance are charged by the network. */
export function redeemLoungePass(productCode: string, usedThisCardYear: number): { ok: true; remaining: number } | { ok: false; reason: string } {
  const e = loungeEntitlement(productCode, usedThisCardYear);
  if (e.allowance === 0) return { ok: false, reason: `${productCode} has no lounge passes` };
  if (e.remaining === 0) return { ok: false, reason: `All ${e.allowance} lounge passes used this card year` };
  return { ok: true, remaining: e.remaining - 1 };
}
