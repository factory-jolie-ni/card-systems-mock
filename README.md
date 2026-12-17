# Acme card systems (mock)

A small mock of the Acme card platform used in the Card Launch Hub demo. Each package is one card system with its own team, config and tests. All data is sample data.

A card launch or refresh lands here as one product's config changing across several systems, one pull request per team ticket. The Card Product Catalog is the source of truth for what the cardholder agreement says; contract tests check that every other system agrees with it.

Each system records the HLR its config implements for each product in `src/hlr.ts`. A refresh ships system by system: contract tests compare a system with the catalog once both are on the same HLR, and show its checks as skipped until then. So each team's PR passes on its own, the PRs merge in any order, and main is fully checked once all of them are in.

## Packages

| Package | System | Owning team | What it holds |
| --- | --- | --- | --- |
| `packages/card-product-catalog` | Card Product Catalog | Card Product Catalog | Product definitions: fees, rates, eligibility, product copy, HLR id |
| `packages/pricing-engine` | Pricing & Interest Engine | Pricing & Interest Engine | Rate tables, interest charges, rate-change notice dates |
| `packages/rewards-engine` | Summit Rewards Engine | Summit Rewards Engine | Earn schedules, category tiers, annual spend caps (shared accumulator) |
| `packages/partner-transfer-gateway` | Partner Transfer Gateway | Partner Transfer Gateway | Airline and hotel partners, transfer ratios and minimums, per-product partner lists |
| `packages/benefits-fulfilment` | Benefits & Lounge Fulfilment | Benefits & Lounge Fulfilment | Insurance coverages, airport lounge passes |
| `packages/collections-fees` | Collections & Fees | Collections & Fees | Grace period, minimum payment, late fees and waivers |
| `packages/statements-disclosures` | Statements & Disclosures | Statements & Disclosures | The rate and fee disclosure box on statements and the cardholder agreement |

Products today:

| Code | Product | HLR | Effective |
| --- | --- | --- | --- |
| `ELT` | Acme Summit Elite | HLR-ELT-2027 | 2027-09-01 |
| `PLT` | Acme Summit Platinum | HLR-PLT-2024 | 2024-09-03 |

## Run the tests

Node 22.18 or later runs the TypeScript sources directly. There are no dependencies to install.

```bash
npm test
```

This runs every package's unit tests and the contract tests in `test/`. CI (`.github/workflows/ci.yml`) runs the same command on every push and pull request.

## Making a product change

1. Read the HLR. Each changed field maps to one or more systems above.
2. Change the product's config in each system (`src/products/*.ts`, `rate-tables.ts`, `earn-schedules.ts`, `partners.ts`, `benefit-packages.ts`, `fee-policies.ts`, `disclosures.ts`), and set the product's HLR in that system's `src/hlr.ts`.
3. Update the catalog definition: `hlrId`, `effectiveFrom`, rates, fees and product copy. Keep pricing's `effectiveFrom` the same as the catalog's.
4. Update that product's unit tests so they assert the new values, and add tests for any new behaviour.
5. Run `npm test`. Contract tests fail if a system and the catalog disagree.

Reuse existing mechanisms where they exist: annual spend caps use the shared accumulator (`annualSpendCap` on an earn rule), late-fee waivers use `lateFeeWaiver`, and hotel transfers use partners already in the gateway registry.

## Conventions

- One PR per team ticket, changing only that team's package (the catalog team also owns this README).
- Branches: `droid/<ticket>-<card>-<year>-…` or `<team>/<ticket>`.
- Commits and PR titles start with the Jira key, for example `DEMO-78: Summit Elite 2027 refresh – purchase rate 17.85%`.
- PR bodies list each change as `field: was → now (files)`, the files changed, the tests run and the Jira, HLR and solution links (see the PR template).
- Money is CAD in dollars; rates are percent with at most two decimals; dates are ISO `YYYY-MM-DD`.

## How these PRs were made

The open pull requests are examples made by [Factory Droid](https://factory.ai), for a made-up "Summit Elite 2027 refresh" with one Jira ticket per team (DEMO-101 to DEMO-107, under the epic DEMO-100). The tickets and the epic are fictional, so the PRs name them without links.

For each team ticket, a separate Droid session ran in parallel, in its own fresh clone of this repo:

1. Droid read the ticket's HLR change (each field's old and new value) and the README and AGENTS.md.
2. It edited only its team's package: the config holding the values, the package's `src/hlr.ts` (moved to HLR-ELT-2027), and the tests asserting them. The catalog team also updated the product record and this README's products table.
3. It ran `npm test`.
4. The runner checked the diff (files outside the team's package are reverted), re-ran the tests, then committed, pushed and opened the PR with the title and body in the format above.

Each PR passes CI on its own; the contract tests run fully once all seven are merged. They are left open as examples.
