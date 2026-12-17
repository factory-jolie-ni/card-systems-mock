import { getPartner, productPartners } from './partners.ts';

export type TransferErrorCode = 'PARTNER_NOT_OFFERED' | 'BELOW_MINIMUM' | 'BAD_INCREMENT';

export class TransferError extends Error {
  code: TransferErrorCode;
  constructor(code: TransferErrorCode, message: string) {
    super(message);
    this.code = code;
  }
}

export interface TransferQuote {
  partnerId: string;
  points: number;
  partnerUnits: number;
}

/** Checks a transfer request against the product's partner list and the partner's rules. */
export function quoteTransfer(input: { productCode: string; partnerId: string; points: number }): TransferQuote {
  const partner = getPartner(input.partnerId);
  if (!(productPartners[input.productCode] ?? []).includes(partner.id)) {
    throw new TransferError('PARTNER_NOT_OFFERED', `${partner.name} is not offered on ${input.productCode}`);
  }
  if (input.points < partner.minPoints) throw new TransferError('BELOW_MINIMUM', `Minimum transfer to ${partner.name} is ${partner.minPoints} points`);
  if (input.points % partner.increment !== 0) throw new TransferError('BAD_INCREMENT', `Transfers to ${partner.name} go in steps of ${partner.increment} points`);
  return { partnerId: partner.id, points: input.points, partnerUnits: Math.floor(input.points * partner.ratio * 100) / 100 };
}
