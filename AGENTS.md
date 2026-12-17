# Notes for agents

- Run `npm test` from the repo root. It needs no install and finishes in under a second.
- Product config lives in one file per system (see README, "Making a product change"). Change config and tests; avoid new modules unless the HLR needs behaviour that does not exist.
- Reuse existing mechanisms: `annualSpendCap` for spend caps, `lateFeeWaiver` for waivers, existing partners in `partners.ts` for transfers.
- Keep the catalog, pricing and product copy consistent; `test/product-contract.test.ts` checks it once each system is on the catalog's HLR.
- Each system records the HLR it implements per product in `src/hlr.ts`; set it to the new HLR in the same change as that system's config.
- Do not add dependencies. Code must stay erasable TypeScript (no enums, namespaces or parameter properties) so Node can run it directly.
- Change only the values the ticket lists, in the places that hold them (config, the tests asserting them, docs that state them). No refactors, renames or new abstractions, and do not fix unrelated code; report it instead.
- PR titles start with the Jira key, for example `DEMO-78: Summit Elite 2027 refresh – purchase rate 17.85%`.
