/** The HLR each product's config in this system implements. Bump it in the same PR as the system's change for that HLR. */
export const productHlr: Record<string, string> = {
  ELT: 'HLR-ELT-2025',
  PLT: 'HLR-PLT-2024',
};

export function hlrFor(productCode: string): string {
  const h = productHlr[productCode];
  if (!h) throw new Error(`No HLR recorded for product "${productCode}"`);
  return h;
}
