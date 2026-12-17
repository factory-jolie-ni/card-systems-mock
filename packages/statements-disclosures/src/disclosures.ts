/** The disclosure box printed on each statement and in the cardholder agreement (Canadian disclosure rules). */
export interface DisclosureBox {
  /** Annual percentage rates, in percent. */
  purchaseApr: number;
  cashAdvanceApr: number;
  balanceTransferApr: number;
  /** CAD per year. */
  annualFee: number;
  additionalCardFee: number;
}

export const disclosureBoxes: Record<string, DisclosureBox> = {
  ELT: { purchaseApr: 17.85, cashAdvanceApr: 22.99, balanceTransferApr: 22.99, annualFee: 120, additionalCardFee: 50 },
  PLT: { purchaseApr: 20.99, cashAdvanceApr: 22.99, balanceTransferApr: 22.99, annualFee: 39, additionalCardFee: 0 },
};

export function getDisclosureBox(productCode: string): DisclosureBox {
  const d = disclosureBoxes[productCode];
  if (!d) throw new Error(`No disclosure box for product "${productCode}"`);
  return d;
}

const pct = (n: number) => `${n.toFixed(2)}%`;
const cad = (n: number) => `$${n.toLocaleString('en-CA')}`;

/** The box as printed, one line per row. */
export function disclosureLines(productCode: string): string[] {
  const d = getDisclosureBox(productCode);
  return [
    `Purchases: ${pct(d.purchaseApr)}`,
    `Cash advances: ${pct(d.cashAdvanceApr)}`,
    `Balance transfers: ${pct(d.balanceTransferApr)}`,
    `Annual fee: ${cad(d.annualFee)} (additional card ${d.additionalCardFee ? cad(d.additionalCardFee) : 'free'})`,
  ];
}
