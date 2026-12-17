export type PartnerType = 'airline' | 'hotel';

export interface Partner {
  id: string;
  name: string;
  type: PartnerType;
  /** Partner units per Summit point. */
  ratio: number;
  /** Smallest transfer, in Summit points. */
  minPoints: number;
  /** Transfers must be a multiple of this many Summit points. */
  increment: number;
}

/** Every partner the gateway has an integration with. Products choose which ones they offer. */
export const partners: Partner[] = [
  { id: 'northern-air', name: 'Northern Air Rewards', type: 'airline', ratio: 0.01, minPoints: 1_000, increment: 100 },
  { id: 'atlantic-airways', name: 'Atlantic Airways Club', type: 'airline', ratio: 1, minPoints: 1_000, increment: 100 },
  { id: 'pacific-air', name: 'Pacific Air (Sky Miles)', type: 'airline', ratio: 1, minPoints: 1_000, increment: 100 },
  { id: 'american', name: 'Prairie Airlines AAdvantage', type: 'airline', ratio: 0.7, minPoints: 1_000, increment: 100 },
  { id: 'harbor-hotels', name: 'Harbor Hotels Rewards', type: 'hotel', ratio: 1, minPoints: 1_000, increment: 100 },
  { id: 'grand-stay', name: 'Grand Stay Rewards', type: 'hotel', ratio: 1, minPoints: 1_000, increment: 100 },
  { id: 'hotel-partner-tbd', name: 'HOTEL_PARTNER_TBD', type: 'hotel', ratio: 1, minPoints: 1_000, increment: 100 },
];

/** Partners each product offers. Northern Air converts to dollars, so its ratio is not 1:1. */
export const productPartners: Record<string, string[]> = {
  ELT: ['northern-air', 'atlantic-airways', 'pacific-air', 'american', 'hotel-partner-tbd'],
  PLT: ['northern-air', 'atlantic-airways', 'pacific-air', 'american'],
};

export function getPartner(id: string): Partner {
  const p = partners.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown partner "${id}"`);
  return p;
}

export function partnersFor(productCode: string): Partner[] {
  const ids = productPartners[productCode];
  if (!ids) throw new Error(`No partner list for product "${productCode}"`);
  return ids.map(getPartner);
}
