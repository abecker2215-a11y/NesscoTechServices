# Nessco Homepage: Managed-IT-Primary Conversion + Credibility Cleanup

## Goal
Make recurring managed IT the dominant conversion path while keeping a clearly secondary hourly break-fix path. First remove fabricated/unsubstantiated proof so the funnel sends traffic to claims we can support.

## Decisions locked
- Primary objective: managed IT recurring contracts.
- Model: "A-primary with a secondary hourly path" (managed dominant; hourly demoted, not deleted).
- Step 1 is credibility cleanup (blocking; do first).

## Open decisions (need user confirmation before/within implementation)
1. Real license status: is "Licensed & Insured" + Florida License #EC13005 accurate? If not, remove.
2. Consultation length: standardize to 30 min (matches `/free-consultation`) or 15 min? Recommend 30.
3. Case studies: delete the 6 fabricated case studies, or relabel as clearly hypothetical "example scenarios"? Recommend relabel/remove metrics.
4. HubSpot: do you have an account? GA4 + Plausible + ~60 trackEvent calls already exist; HubSpot is optional.
5. Real Google reviews: is `GOOGLE_MAPS_API_KEY` / `GOOGLE_PLACE_ID` available? Until then no star/5.0/500+ claims.

---

## Step 1 — Credibility cleanup (BLOCKING)

### 1a. Homepage stat widgets — `src/components/ui/TrustSignals.tsx`
- `LiveStats` (lines 126-146): remove fabricated counters — `Clients Served 500+`, `Tickets Resolved 88,247+`, `Satisfaction 98%`, `Google rating 5★`, `Avg Response 47 min` (random), `56 cities`. Keep only truthful, sourced values (e.g. remote-from-$75). Prefer replacing `LiveStats` usage with the already-truthful `businessStats` in `src/lib/testimonials.ts:55-58`.
- `TrustSignalBar` (105-124): remove `Florida State License #EC13005` and `SOC 2 compliant practices` unless verified; keep only supportable badges.
- `GoogleReviewsWidget` (148-229): delete the fabricated fallback reviews (165-171). Render nothing/"unavailable" until real API wired.
- `ResponseTimeIndicator` (241-260) and `ViewersCounter` (262-279): remove random/fake "47 min" and "12 people viewing" widgets.
- Update `src/app/page.tsx:236-238` to drop `LiveStatsClient`/`TrustSignalBarClient` or replace with truthful content.

### 1b. Location + Tampa pages (57 pages) — remove unsubstantiated badges
- `src/app/[location]/page.tsx:167-185`: remove `5.0★ Google`, `500+ Clients`, `Top Rated Tampa Bay`, `Licensed & Insured`.
- `src/app/managed-it-services-tampa/page.tsx:100-118`: same four badges — remove.
- `src/components/ui/ExitIntentPopup.tsx:52`: change `"500+ Tampa Bay businesses..."` to a truthful line.

### 1c. Case studies — `src/app/case-studies/page.tsx` + `src/app/case-studies/[slug]/*`
- Remove invented metrics/results (`$50,000+ ransom`, `99.9%`, `MFA blocked 3 breaches`, `$2,400/yr`, `85%→99.9%`, etc.).
- Per decision #3: either delete these pages + nav entry, or relabel as "Example scenarios (illustrative)" and strip all numeric claims. Mirror the honest "pending client approval" pattern already used in `src/app/about/page.tsx:388-408`.

### 1d. Testimonials — `src/lib/testimonials.ts` + `src/components/home/SocialProof.tsx`
- Curated entries (Sarah M./David R./Lisa K., lines 20-48) are fabricated reviews. Remove the curated fallback; render nothing (or neutral "Reviews pending") until `/api/reviews` returns `source: "google"`. Keep `businessStats` (truthful).
- `src/app/reviews/page.tsx` / `ReviewsWall.tsx:61-62`: remove the `5.0/5` fallback.

---

## Step 2 — Homepage hero rework (managed-primary) — `src/app/page.tsx:158-234`
- Add a VISIBLE `<h1>` (currently `sr-only`, line 165) + subhead over the hero image. Recommended copy:
  - H1: `Your Complete IT Department. Without the Overhead.`
  - Sub: `Proactive IT management, cybersecurity, monitoring, backup, and responsive support for Tampa Bay businesses.`
- Primary CTA: `Get a Managed IT Assessment` → `/free-consultation` (or `/quote` if you prefer the quote wizard — decision).
- Secondary CTA: `Explore Managed IT Plans` → `/managed-it-services`.
- Demote hourly: keep the `Remote vs. On-Site` section (313-371) but move it BELOW managed content and remove the `Most Popular` badge from on-site (line 350-352); add a small text link `Need a quick fix? Remote from $75/hr` near the hero/footer instead of a co-equal CTA.
- Update hero/metadata H1 alignment (`page.tsx:15,24,39,165`) to the new headline.

## Step 3 — Consistency fixes
- Consultation length: `src/components/booking/BookingEmbed.tsx:32`, `services/page.tsx:164`, `services/category/[category]/page.tsx:202`, `get-help/SuccessStep.tsx:73`, `managed-it-services/page.tsx:217` (currently 15) vs `free-consultation/page.tsx:43,56,93` (30). Standardize to one value (decision #2).
- ROI mislabel: `src/app/roi/page.tsx:42` — "managed IT plans start at $75/hr" is wrong; plans are $89–$189/user/mo. Reword.
- Device framing: `src/app/managed-it-services/page.tsx:63` "plans start at 5 devices" vs Essentials 10-device limit — align to 10.
- Pricing drift: prices hardcoded in `src/app/managed-it-services/page.tsx:27-56`, `src/components/ui/PricingCalculator.tsx:41-69`, `src/components/pricing/PricingTabs.tsx:13-53` in addition to `src/lib/plans.ts`. Refactor these to import from `src/lib/plans.ts` (single source of truth).

## Step 4 — Measurement (optional / decision #4)
- Ensure the new primary CTA fires a `trackEvent` (e.g. `assessment_click`) via `src/lib/analytics.ts`; GA4 + Plausible already wired in `src/app/layout.tsx`.
- HubSpot only if account exists; otherwise defer.

---

## Validation
- `npx tsc --noEmit`, `npm run lint`, `npm test` (70 tests baseline).
- Do NOT run `next build`/`next dev`/prisma against the live DB (project constraint). Flag any build-dependent check for the user to run.
- Manual: confirm no fabricated numbers remain (grep `500\+`, `88,247`, `98%`, `5.0`, `EC13005`, `Top Rated`).

## Affected files (summary)
- src/app/page.tsx
- src/components/ui/TrustSignals.tsx, TrustSignalsClient.tsx, ExitIntentPopup.tsx
- src/app/[location]/page.tsx, src/app/managed-it-services-tampa/page.tsx
- src/app/case-studies/page.tsx (+ [slug] pages), src/lib/testimonials.ts, src/components/home/SocialProof.tsx, src/app/reviews/page.tsx, src/components/reviews/ReviewsWall.tsx
- src/app/roi/page.tsx, src/app/free-consultation/page.tsx, src/components/booking/BookingEmbed.tsx, src/app/managed-it-services/page.tsx, src/components/pricing/PricingTabs.tsx, src/components/ui/PricingCalculator.tsx
- (optional) src/lib/analytics.ts call sites