# Plan: Align all pricing to per-user monthly rates ($89 / $139 / $189)

## Goal
Establish $89 Essentials / $139 Managed / $189 Complete **per user/month** as the single published pricing structure, sourced from `src/lib/plans.ts`, and align every conflicting reference across the site. Managed is the default recommended choice.

## Authoritative source — `src/lib/plans.ts` (`businessPlans`)
Change monthly plan `price` from flat to per-user/month:
- Essentials: 499 → 89, deviceLimit 10
- Managed: 899 → 139, deviceLimit 25, popular: true (recommended)
- Complete: 1399 → 189, deviceLimit null
- Pay As You Go: 75/hour unchanged
`period` stays `"month"`; display layer renders as `$X/user/mo`.

## Terminology (resolved)
- `user` = billing unit (per-user/month pricing). `deviceLimit` stays as the device cap in `plans.ts`; rule #1 makes 1 user ≡ 1 device, so calculator `users` count and plan `deviceLimit` are treated as 1:1 equivalents. Keep existing variable/prop names; relabel UI text only where confusing (`PricingCalculator` "Devices to cover" → "Users to cover").
- Rendered label: `$89/user/mo`, `$139/user/mo`, `$189/user/mo` (compact; user's spoken form "$X per user / month" is equivalent).

## Files to edit (ordered)
1. `src/lib/plans.ts` — prices 499→89, 899→139, 1399→189.
2. `src/components/pricing/PricingCard.tsx` — render `$X/user/mo` instead of `$X/month`.
3. `src/app/pricing/page.tsx` — lines 107, 114, 121: Essentials $149/mo→$89/user/mo; Managed $349/mo→$139/user/mo; reframe break-fix boxes (drop fixed "N months of Essentials" math; use per-user pricing).
4. `src/lib/chat-server.ts:41` — "$149/$349/$599/mo" → "$89/$139/$189 per user/mo".
5. `src/lib/chat-knowledge.ts:96,141` — same replacement as chat-server.
6. `src/app/switch/page.tsx:39` — "$149/$349/$599/mo" → per-user equivalents.
7. `src/lib/storm-drip.ts:53` — "Managed plan ($349/mo)" → "$139/user/mo".
8. `src/app/compare/big-box-tech-support/page.tsx:30` — "Published: $149/$349/$599" → "$89/$139/$189 per user/mo".
9. `src/components/pricing/ServiceModelComparison.tsx:31` — "$149–$599" → "$89–$189 per user/mo".
10. `src/components/ui/PricingCalculator.tsx` — replace managed entries ($99/$299) with per-user entries from `businessPlans` ($89/$139/$189); add missing Managed entry; relabel users.
11. `src/lib/guides-data/PROMPT.md:16` — "(Essentials $149/mo, Managed $349/mo)" → per-user prices.
12. `src/app/managed-it-services/page.tsx:30,39,49` — hardcoded "$499"/"$899"/"$1,399" → "$89/user/mo"/"$139/user/mo"/"$189/user/mo".
13. `src/app/it-support-for-small-business/page.tsx:114,115,116` — hardcoded "$499/mo"/"$899/mo"/"$1,399/mo" → per-user equivalents.

## Not touched
- Hourly rates $75/$125 (consistent everywhere).
- Competitor/Geek Squad pricing (`big-box-tech-support:62`) — not Nessco's.
- `PricingTabs` / `BusinessPlanCalculator` — source from `businessPlans`; auto-reflect new prices once `plans.ts` changes (only label needs "/user/mo").
- Plan feature text / descriptions — out of scope for inconsistency fix.
- Minimum monthly account charge (rule #7) — no amount given; out of scope, follow-up business rule.

## Validation
- `npm test` (vitest) — price strings not asserted in tests; expect no breakage.
- `npm run lint` (eslint) — clean.
- `npx tsc --noEmit` — typecheck passes.
- Grep `src/` for stale `$149`, `$349`, `$599`, `$99/mo`, `$299/mo`, `$149–$599` as Nessco plan prices → none should remain (hourly $75/$125 and competitor pricing excepted).
- Confirm `PricingTabs` business tab and `PricingCalculator` both render $89/$139/$189 per user/mo.

## Rollback
Localized string/number edits only; no migrations or data changes.
