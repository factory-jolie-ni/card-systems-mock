// Contract tests: each service's config for a product must agree with the Card Product Catalog,
// which is the source of truth for what the cardholder agreement and product pages say.
// A refresh ships one system at a time: a system is compared with the catalog once both are on the same
// HLR (each system's src/hlr.ts); until then its checks show as skipped.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listProducts } from '../packages/card-product-catalog/src/index.ts';
import { getRateTable, hlrFor as pricingHlr } from '../packages/pricing-engine/src/index.ts';
import { getEarnSchedule, hlrFor as rewardsHlr } from '../packages/rewards-engine/src/index.ts';
import { partnersFor, hlrFor as partnersHlr } from '../packages/partner-transfer-gateway/src/index.ts';
import { getBenefitPackage, hlrFor as benefitsHlr } from '../packages/benefits-fulfilment/src/index.ts';
import { getFeePolicy, hlrFor as feesHlr } from '../packages/collections-fees/src/index.ts';
import { getDisclosureBox, hlrFor as disclosuresHlr } from '../packages/statements-disclosures/src/index.ts';

const SYSTEMS = {
  pricing: pricingHlr, rewards: rewardsHlr, partners: partnersHlr, benefits: benefitsHlr, fees: feesHlr, disclosures: disclosuresHlr,
};

for (const p of listProducts()) {
  /** false when every named system is on the catalog's HLR, else the skip reason. */
  const onHlr = (...names: (keyof typeof SYSTEMS)[]) => {
    const behind = names.filter((n) => SYSTEMS[n](p.code) !== p.hlrId);
    return behind.length ? `${behind.map((n) => `${n} is on ${SYSTEMS[n](p.code)}`).join(', ')}; the catalog is on ${p.hlrId}` : false;
  };

  test(`${p.code}: pricing rate table matches the catalog`, { skip: onHlr('pricing') }, () => {
    const t = getRateTable(p.code);
    assert.deepEqual(
      { purchaseApr: t.purchaseApr, cashAdvanceApr: t.cashAdvanceApr, balanceTransferApr: t.balanceTransferApr },
      p.rates,
    );
    assert.equal(t.effectiveFrom, p.effectiveFrom);
  });

  test(`${p.code}: statement disclosures match the catalog`, { skip: onHlr('disclosures') }, () => {
    const d = getDisclosureBox(p.code);
    assert.deepEqual(
      { purchaseApr: d.purchaseApr, cashAdvanceApr: d.cashAdvanceApr, balanceTransferApr: d.balanceTransferApr },
      p.rates,
    );
    assert.deepEqual({ primary: d.annualFee, additionalCard: d.additionalCardFee }, p.annualFee);
  });

  test(`${p.code}: every service has config for the product`, () => {
    assert.ok(getEarnSchedule(p.code));
    assert.ok(partnersFor(p.code).length > 0);
    assert.ok(getBenefitPackage(p.code));
    assert.ok(getFeePolicy(p.code));
    assert.ok(getDisclosureBox(p.code));
  });

  test(`${p.code}: product copy matches the partner list`, { skip: onHlr('partners') }, () => {
    const hasHotels = partnersFor(p.code).some((x) => x.type === 'hotel');
    assert.equal(/hotel/i.test(p.marketing.redemptionSummary), hasHotels, 'redemptionSummary should mention hotel transfers exactly when a hotel partner is offered');
  });

  test(`${p.code}: product copy matches lounge passes and late-fee waiver`, { skip: onHlr('benefits', 'fees') }, () => {
    const passes = getBenefitPackage(p.code).loungePassesPerYear;
    assert.equal(/lounge/i.test(p.marketing.benefitsSummary), passes > 0, 'benefitsSummary should mention lounge passes exactly when the product has them');
    if (passes > 0) assert.match(p.marketing.benefitsSummary, new RegExp(`\\b${passes}\\b`));
    const waiver = getFeePolicy(p.code).lateFeeWaiver !== null;
    assert.equal(/late fee waived/i.test(p.marketing.benefitsSummary), waiver, 'benefitsSummary should mention the late-fee waiver exactly when the product has one');
  });

  test(`${p.code}: product copy lists every boosted earn category`, { skip: onHlr('rewards') }, () => {
    for (const r of getEarnSchedule(p.code).rules) {
      assert.match(p.marketing.earnSummary, new RegExp(r.category, 'i'), `earnSummary should mention ${r.category}`);
      assert.match(p.marketing.earnSummary, new RegExp(String(r.pointsPerDollar).replace('.', '\\.')), `earnSummary should give the ${r.category} rate`);
    }
  });
}
