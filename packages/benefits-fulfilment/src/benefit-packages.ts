export type Coverage = 'travel-medical' | 'trip-cancellation' | 'trip-interruption' | 'rental-car' | 'mobile-device' | 'purchase-security';

export interface BenefitPackage {
  coverages: Coverage[];
  /** Complimentary airport lounge passes per card year, for the primary cardholder. 0 means none. */
  loungePassesPerYear: number;
  /** Lounge network the passes are issued in, when the product has passes. */
  loungeNetwork: 'DragonPass' | 'LOUNGE_NETWORK_TBD' | null;
}

export const benefitPackages: Record<string, BenefitPackage> = {
  ELT: { coverages: ['travel-medical', 'trip-cancellation', 'trip-interruption', 'rental-car'], loungePassesPerYear: 4, loungeNetwork: 'LOUNGE_NETWORK_TBD' },
  PLT: { coverages: ['travel-medical', 'trip-cancellation'], loungePassesPerYear: 0, loungeNetwork: null },
};

export function getBenefitPackage(productCode: string): BenefitPackage {
  const b = benefitPackages[productCode];
  if (!b) throw new Error(`No benefit package for product "${productCode}"`);
  return b;
}
