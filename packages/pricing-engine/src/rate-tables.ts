export interface RateTable {
  /** Annual percentage rates, in percent. */
  purchaseApr: number;
  cashAdvanceApr: number;
  balanceTransferApr: number;
  /** ISO date the rates apply from. */
  effectiveFrom: string;
  /** Days of written notice cardholders get before a rate increase (Canadian disclosure rules). */
  increaseNoticeDays: number;
}

export const rateTables: Record<string, RateTable> = {
  ELT: { purchaseApr: 20.99, cashAdvanceApr: 22.99, balanceTransferApr: 22.99, effectiveFrom: '2025-03-03', increaseNoticeDays: 30 },
  PLT: { purchaseApr: 20.99, cashAdvanceApr: 22.99, balanceTransferApr: 22.99, effectiveFrom: '2024-09-03', increaseNoticeDays: 30 },
};

export function getRateTable(productCode: string): RateTable {
  const t = rateTables[productCode];
  if (!t) throw new Error(`No rate table for product "${productCode}"`);
  return t;
}
