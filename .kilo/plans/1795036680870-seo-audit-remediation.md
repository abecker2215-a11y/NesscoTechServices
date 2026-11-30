# SEO Audit Remediation Plan — NesscoTech.com

**Source:** Fresh SEO audit (2026-11-18) + fresh codebase inspection. No prior chat history used.
**Goal:** Fix pricing/content inconsistencies, remove unverifiable trust claims, sharpen homepage commercial targeting, improve location-page uniqueness, and align structured data — before any further SEO investment.

---

## Decisions (from audit + code)

1. **Pricing single source of truth:** `src/lib/plans.ts` (`businessPlans`: Pay As You Go $75/hr; Essentials $89/mo up to 10 devices; Managed $139/mo up to 25; Complete $189/mo unlimited). Every pricing display, calculator, schema offer, and CTA must derive from this file only. No hardcoded alternate prices anywhere.
2. **Pricing model — per-user per month (confirmed):** Essentials $89/user/mo, Managed $139/user/mo, Complete $189/user/mo. Device limits (10 / 25 / unlimited) are a **separate maximum total-device cap per plan tier**, not per-user. A plan covers up to N total devices across all users; per-user price multiplies by headcount.
   - Calculator: `plan.price × numberOfUsers`; rename input from devices to users.
   - Cards keep `/user/mo` labels.
   - Nonprofit discount applied to per-user monthly total.
   - ServiceModelComparison shows `$89–$189/user/mo`.
   - Structured data represents prices as per-user offers (`UnitPriceSpecification` with unitCode `MON`).
   - `deviceLimit` remains as a documented allowance cap displayed alongside each plan.
3. **Trust claims:** Strip all unverifiable claims/counters (500+ clients, 5.0 Google stars, 98% satisfaction, 88,247 tickets, Florida license #EC13005, SOC 2 compliant, "Licensed & Insured" badge, hardcoded Google reviews widget). Keep: Google Business Profile link (already in `siteConfig`), the 3 curated testimonials (marked `source: "curated"` as placeholders), and real service-area/contact info. Per AGENTS.md, do not fabricate reviews, ratings, licenses, guarantees, or customer counts.
4. **Location pages:** Keep all 55 pages (do not delete). Prioritize Tampa, St. Petersburg, Clearwater, Brandon, Riverview for unique local content. Differentiate the rest via existing per-city `intro`/`highlights`/`responseNote` + rotated guides/fixes (already implemented). Add internal links to priority service pages. No new doorway-style city substitution.
5. **Homepage:** Reposition H1 to target managed IT + cybersecurity + Tampa Bay. Make primary CTA "Get a Managed IT Quote"; move hourly break-fix to secondary. Keep $75/$125 hourly rates (consistent across repo) but de-emphasize.
6. **About page:** Remove duplicated company-introduction paragraph. Keep ~25 years experience (already claimed). Add structure for founder profile/certifications/case studies but do not fabricate new claims; use placeholders where evidence is pending.
7. **Structured data:** `localBusinessSchema` `hasOfferCatalog` Managed IT price `$499` must match `plans.ts` ($89/$139/$189). Remove or align all hardcoded offer prices. Validate `LocalBusiness`, `Organization`, `Service`, `BreadcrumbList`.

---

## Affected files

| File | Role |
|------|------|
| `src/lib/plans.ts` | Single source of truth for business plans (prices, device limits) |
| `src/app/pricing/page.tsx` | Pricing page metadata + page copy; references $75/$125 hourly |
| `src/components/pricing/PricingCard.tsx` | Renders plan price + `/user/mo` label (keep `/user/mo`; verify price matches plans.ts) |
| `src/components/pricing/BusinessPlanCalculator.tsx` | `price * devices` → `price * users`; rename devices input to users; display total monthly cost based on user count |
| `src/components/pricing/ServiceModelComparison.tsx` | `$89–$189 /user/mo` + `$75/$125` break-fix (align with plans.ts) |
| `src/app/managed-it-services/page.tsx` | Hardcoded plans $89/$139/$189 (already consistent; keep in sync) |
| `src/lib/schemas.ts` | `localBusinessSchema` offer price `$499` (must match plans.ts) |
| `src/components/ui/TrustSignals.tsx` | Fabricated counters/badges + fake Google reviews widget |
| `src/lib/testimonials.ts` | `businessStats` counters (500 clients, etc.) + curated testimonials |
| `src/app/page.tsx` | Homepage H1, CTAs, hourly messaging prominence, trust bar |
| `src/app/[location]/page.tsx` | Location pages display trust bar + star rating |
| `src/app/about/page.tsx` | Duplicated company intro; E-E-A-T expansion placeholders |
| `src/app/layout.tsx` | Global metadata / structured data inclusion |
| `src/lib/config.ts` | `siteConfig` phone/email/address/businessListings (GBP link present) |
| `public/sitemap.xml`, `public/robots.txt` | Verify canonical non-www HTTPS URLs |

---

## Ordered task list

### P0 — Fix pricing contradictions (critical)

1. **Unify pricing labels.** In `PricingCard.tsx`, keep `/user/mo` for monthly plans (confirmed per-user model). Keep `/hr` for hourly. Ensure `Essentials $89/user/mo`, `Managed $139/user/mo`, `Complete $189/user/mo` match `plans.ts`. Show device-limit allowance (10/25/unlimited) as a separate cap per plan.
2. **Fix calculator math.** In `BusinessPlanCalculator.tsx`, replace `plan.price * devices` with `plan.price * users`. Rename the slider/input from "devices" to "users" (max 100). Display total monthly cost based on user count; apply nonprofit discount to the per-user total. Keep `deviceLimit` as a separate documented allowance cap (warn/select plan when total devices exceed the chosen tier's cap).
3. **Align ServiceModelComparison.** In `ServiceModelComparison.tsx`, ensure "Fully Managed" shows `$89–$189/user/mo` and "Break-Fix" shows `$75/$125/hr` — matching `plans.ts` and `PricingTabs`. No other price figures.
4. **Align managed-it-services page.** Verify `src/app/managed-it-services/page.tsx` hardcoded plans match `plans.ts` exactly ($89/$139/$189 per user/mo, device limits 10/25/unlimited). Keep single source; consider importing from `plans.ts` instead of hardcoding (optional refactor, not required).
5. **Fix schema offer price.** In `schemas.ts` `localBusinessSchema`, change Managed IT `hasOfferCatalog` Offer price from `499` to match `plans.ts` per-user prices ($89/$139/$189) with `UnitPriceSpecification` unitCode `MON` and per-user description. Remove `$499` reference. Represent all three plans as per-user offers.
6. **Audit metadata copy.** In `pricing/page.tsx` and any other page, ensure no stray prices ($499, $99, $299, $149, $349, $149–$599) appear. Only `$75/$125` hourly and `$89/$139/$189` monthly.

### P0 — Remove unverifiable trust claims (critical)

7. **Strip LiveStats counters.** In `TrustSignals.tsx` `LiveStats()`, remove or replace fabricated stats: "Clients Served 500+", "Tickets Resolved 88,247+", "Satisfaction Rate 98%", "Google rating 5 ★". Keep real, verifiable items only (e.g., remote-from rate, response time if substantiated). Replace with placeholders or remove.
8. **Strip TrustSignalBar badges.** Remove "Licensed & Insured — Florida State License #EC13005", "Satisfaction Guaranteed", "Data Protected — SOC 2 compliant practices", "Background Checked". Keep none unless substantiated.
9. **Disable fake Google reviews widget.** In `GoogleReviewsWidget`, remove the hardcoded 3 fake 5-star reviews and the timeout that injects them. Show "Google reviews unavailable" or link to GBP when no API key.
10. **Clean testimonials/stats.** In `testimonials.ts`, keep the 3 curated testimonials (marked `source: "curated"` as placeholders). Remove/replace `businessStats` entries that assert unverifiable counts (500+ clients). Keep "$75 remote starting rate" (matches published hourly) and "2 hrs response" only if substantiated — otherwise placeholder.
11. **Clean location-page trust bar.** In `[location]/page.tsx`, remove "5.0 ★ Google", "Licensed & Insured", "500+ Clients", "Top Rated Tampa Bay" from the trust-signal row. Keep OpenStatus + "$75 starting" + "Remote & On-Site" + "Tampa Bay Area" if substantiated.
12. **Add GBP link + review count guidance.** Keep the existing `siteConfig.googleReviewUrl` link; add a note that review count must come from live GBP data before display.

### P0 — Technical SEO foundations (critical)

13. **Verify canonical tags.** Confirm every page has self-referencing canonical non-www HTTPS (`alternates.canonical` already set on homepage/pricing/managed-it/location). Spot-check category and blog pages.
14. **Verify sitemap URLs.** Confirm `public/sitemap.xml` → `sitemap-0.xml` uses `https://nesscotech.com` non-www canonical. Ensure no redirected URLs included.
15. **Validate structured data.** Run JSON-LD through a validator for `Organization`, `LocalBusiness`, `Service`, `BreadcrumbList`, `FAQPage`. Fix the offer price (task 5).
16. **Check indexability.** Confirm important service/location pages are not blocked by `robots.txt` or `noindex`. `robots.txt` already disallows `/api/` and `/get-help/step-*` only.

### P1 — Homepage commercial targeting (high)

17. **Rewrite homepage H1.** Change `Nessco Tech Services — Tampa Bay IT Support` to `Managed IT Services & Cybersecurity for Tampa Bay Businesses` (or audit's suggested variant). Update `<title>`/`<h1>`/`og:title` consistently.
18. **Reposition primary CTA.** Make "Get a Managed IT Quote" (→ `/contact` or `/quote`) the primary button; make "Get Help" / hourly the secondary option. De-emphasize hourly break-fix visual prominence.
19. **Update homepage copy.** Shift supporting text to proactive managed IT, Microsoft 365, cybersecurity, network support, helpdesk for Tampa Bay businesses. Keep $75/$125 hourly as secondary mention.

### P1 — Service & location SEO (high)

20. **Optimize managed-it-services page.** Title/description target "Managed IT Services Tampa Bay"; ensure pricing matches `plans.ts`; internal-link to location pages.
21. **Optimize cybersecurity page.** Target "Cybersecurity Services Tampa"; align pricing/schema.
22. **Improve 5 priority location pages.** Tampa, St. Petersburg, Clearwater, Brandon, Riverview: add unique local content (already have `intro`/`highlights`/`responseNote`); ensure internal links to managed IT + cybersecurity pages; unique H1/title/meta per city.
23. **Differentiate remaining location pages.** Leverage existing per-city data + rotated guides/fixes; ensure no two pages are near-duplicate. No new city-substitution pages.

### P2 — About page & credibility (medium)

24. **Deduplicate About intro.** Remove the repeated company-description paragraph (lines ~179-182 and ~230-236 are substantially identical). Keep one strong introduction.
25. **Add E-E-A-T placeholders.** Founder profile, certifications, technologies supported, support/security processes, case studies — with placeholder text where evidence is pending (do not fabricate).
26. **Keep ~25 years experience** (already claimed); do not inflate.

### P2 — Blog & content (medium)

27. **Prioritize commercial-intent articles.** "How Much Do Managed IT Services Cost in Tampa?", "Managed IT vs. Break-Fix IT Support", "How to Choose an MSP in Tampa Bay", etc. Avoid thin duplicate backup articles.
28. **Review existing blog** for duplicate/thin content; consolidate or improve.

### P3 — Authority & measurement (ongoing)

29. **Local citations & backlinks.** GBP, BBB, local directories already listed in `config.ts` `businessListings`. Pursue legitimate industry backlinks.
30. **Search Console baseline.** Review GSC, track rankings and organic leads, establish monthly reporting.

---

## Validation steps

- Run `npm run lint` (ESLint) — must be clean.
- Run `npm test` (vitest) — existing `meta.test.ts` (150–160 char meta descriptions) must pass; add tests if new meta logic changes.
- Run `npm run build` (next build + postbuild sitemap) — must succeed.
- Confirm no hardcoded prices other than `$75/$125` (hourly) and `$89/$139/$189` (monthly) remain in source (grep for `499`, `99`, `299`, `149`, `349`, `599`).
- Confirm no "500", "88247", "98", "5.0" star claims, "EC13005", "SOC 2" license/badge strings remain in client-visible components.
- Confirm `localBusinessSchema` offer prices match `plans.ts`.
- Verify canonical URLs are non-www HTTPS on sampled pages.

---

## Out of scope (per AGENTS.md)

- No customer portal, authentication, billing, subscriptions, ticketing, RMM, PSA.
- No new dependencies.
- No fabrication of reviews, ratings, licenses, certifications, customer counts, guarantees, or years in business.
- No commits or pushes (user controls git).

---

## Decisions resolved in this session

- **Per-user pricing confirmed:** Essentials $89/user/mo, Managed $139/user/mo, Complete $189/user/mo. `/user/mo` labels stay.
- **Calculator:** `plan.price × numberOfUsers`; rename devices→users slider (max 100); display total monthly cost; nonprofit discount on per-user total.
- **Device limits:** Maximum total devices per plan tier (10 / 25 / unlimited) — a separate allowance cap alongside per-user pricing. The calculator should warn or auto-select a higher tier when total devices exceed the chosen tier's cap.
- **Structured data:** All three plans as per-user `Offer` with `UnitPriceSpecification` unitCode `MON`.

## Open questions

1. Trust claims: user has not supplied substantiation (review counts, license proof, client count). Plan strips all unverifiable claims; user can restore with evidence later.
