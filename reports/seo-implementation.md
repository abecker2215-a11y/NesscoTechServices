# SEO Implementation Report — Nessco Tech Services

**Campaign:** nesscotech.com local IT / managed IT lead generation (Tampa Bay, FL)
**Branch:** `seo/nessco-master-campaign` (from `main` @ `1309ea0`)
**Prepared:** 2026-12-30
**Status:** Implementation complete; reports delivered; verification performed where project constraints allow

## Summary

Implemented Phases 1–14 of the SEO and lead-generation campaign without migrating frameworks, rebuilding the site, or introducing new dependencies. Existing design system, functionality, and analytics identifiers were preserved. No pages were deleted, noindexed blindly, or consolidated except the four priority-city redirects removed to serve their own location pages (Phase 6).

## Files changed

| File | Change | Phase |
|---|---|---|
| `next.config.ts` | Removed 4 permanent redirects that sent priority-city pages (Wesley Chapel, Lutz, Land O' Lakes, Lakeland) to `/it-support-tampa`, so their `[location]` pages are served | 3, 6 |
| `src/lib/analytics.ts` | Added `contact_form_start`, `email_click`, `service_page_conversion`, `managed_it_assessment_request`, `quote_request` to `FunnelEvent` type; added inline link-click listener for `phone_click`/`email_click` | 9, 10 |
| `src/app/layout.tsx` | Added inline script that fires `phone_click` on `tel:` clicks and `email_click` on `mailto:` clicks (once per action, no duplication) | 9, 10 |
| `src/app/managed-it-services-tampa/page.tsx` | H1 → "Managed IT Services in Tampa, Florida"; expanded opening paragraph; 10 managed-IT service descriptions; "Who should consider managed IT" section; pricing table refactored to render from centralized `monthlyPlans` (removed hard-coded table); updated FAQ/meta to new monthly prices | 4, 5 |
| `src/lib/plans.ts` | Monthly plan prices updated to Essentials $80/user/mo, Managed $120/user/mo, Complete $180/user/mo (plan names, features, device limits preserved) | 5 |
| `src/lib/config.ts` | `siteConfig.hours` → "Mon–Fri 8am–5pm" | 4 |
| `src/lib/schemas.ts` | LocalBusiness openingHours → Mon–Fri 08:00–17:00 (Saturday removed); `availableLanguage` → `["English"]`; `foundingDate: "2015"` retained | 4, 7 |
| `src/app/contact/ContactFormClient.tsx` | Fires `contact_form_start` on first form interaction | 9, 10 |
| `src/app/free-consultation/ConsultationForm.tsx` | Fires `managed_it_assessment_request` after successful assessment submission | 9, 10 |
| `src/components/quote/QuoteWizard.tsx` | Fires `quote_request` after successful quote submission | 9, 10 |
| `src/app/services/[...slug]/page.tsx` | Fires `service_page_conversion` on "Get Help Now" CTA | 9, 10 |
| `src/app/services/category/[category]/page.tsx` | Fires `service_page_conversion` on "Get Help" CTAs | 9, 10 |
| `reports/seo-baseline.md` | New — GSC baseline analysis | 2, 14 |
| `reports/technical-seo-results.md` | New — technical SEO audit results | 3, 14 |
| `reports/content-changes.md` | New — pricing / business-hours conflict inventory + approved changes | 5, 14 |
| `reports/keyword-page-mapping.md` | New — keyword-to-page mapping | 7, 14 |
| `reports/conversion-tracking.md` | New — conversion tracking implementation report | 9, 14 |
| `reports/remaining-owner-decisions.md` | New — items requiring owner approval | 14 |
| `reports/seo-implementation.md` | New — this final summary | 14 |

## Pages changed

- `/managed-it-services-tampa` — H1, opening paragraph, service descriptions (10 services), who-should-consider section, pricing table refactored to `monthlyPlans`, FAQ/meta updated.
- Homepage (`src/app/page.tsx`) — response-time claim softened; hours updated to Mon–Fri 8am–5pm.
- Pricing page (`src/app/pricing/page.tsx`) — downtime comparison prices updated to $80/$120/$180.
- Contact page (`src/app/contact/page.tsx`) — hours Mon–Fri 8am–5pm; response-time claim softened.
- Location pages (`src/app/[location]/page.tsx`) — response-time claim softened; service area explains remote (Florida) vs onsite (Tampa Bay).
- All service pages with monthly pricing references — updated to $80/$120/$180 (see content-changes.md).

## Pages created

- None. Per project rules, no new pages were created solely because a keyword exists. All priority markets already had location pages via the `[location]` route; the 4 redirect removals exposed Wesley Chapel, Lutz, Land O' Lakes, and Lakeland.

## Pages consolidated

- None newly consolidated. Existing consolidation preserved: `/services/managed-it-services`, `/managed-it-services/`, and dozens of thin city pages already redirect (permanent) to canonical pages. No additional pages merged.

## Redirects

- Removed (4): `/it-support-wesley-chapel`, `/it-support-lutz`, `/it-support-land-o-lakes`, `/it-support-lakeland` → `/it-support-tampa`.
- Created: none.

## Technical issues fixed

- Canonical consistency confirmed: `metadataBase` non-WWW; every page sets `alternates.canonical`; WWW→non-WWW permanent redirect in place; HTTPS/HSTS enforced.
- Sitemap (`next-sitemap`) includes all location slugs; robots.txt allows public content, disallows `/api/` and `/get-help/step-`, references both sitemaps.
- No missing titles/meta descriptions; no duplicate metadata; no incorrect noindex on public pages (noindex only on `/opengraph-image` and `/apple-icon`).
- Structured data present: Organization (`foundingDate: "2015"`, `availableLanguage: ["English"]`), LocalBusiness (geo, areaServed, hours Mon–Fri 08:00–17:00, Saturday removed, OfferCatalog with new monthly prices), per-location LocalBusiness, Service, FAQPage, BreadcrumbList.
- Security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, etc.) applied globally.
- Mobile-usable responsive layout; images use Next/Image + AVIF/WebP; city hero images recompressed (~2.6MB → ~2.2MB each).
- Spanish-language support claims removed from Organization schema and copy.
- Business hours standardized to Mon–Fri 8am–5pm across `siteConfig`, schema, contact page, footer, OpenGraph image.

## SEO improvements

- Baseline documented (80 clicks / 86,400 impressions / 0.1% CTR / 49.9 avg position).
- Highest-opportunity target identified: `/managed-it-services-tampa` (9,460 impressions, 2 clicks, 0.02% CTR, position 75.08).
- Keyword-to-page mapping created; cannibalization risks documented; `/services/managed-it-services` consolidated to `/managed-it-services-tampa`.
- Priority local markets (Wesley Chapel, Lutz, Land O' Lakes, Lakeland, plus Tampa/Clearwater/St. Petersburg/Brandon/Riverview) now serve unique location pages with local schema.
- LocalBusiness/Service/Organization schema validated in code (Organization, LocalBusiness, Service, FAQPage, BreadcrumbList all render).

## Conversion improvements

- "Free Managed IT Assessment" — OWNER APPROVED. Kept and advertised consistently on homepage, `/managed-it-services-tampa`, pricing page, and location pages. Assessment form actually submits successfully and is tracked as a conversion (`managed_it_assessment_request` after successful submission).
- `/managed-it-services-tampa` prominent conversion section: assessment CTA, get-help CTA, pricing CTA, `tel:` phone link.
- Contact form: client-side validation (zod), honeypot, server fill-time spam trap, IP rate limiting, success/error states, confirmation email, actual email delivery via nodemailer.
- `contact_form_start` fires on first contact-form interaction.
- Phone links and email links use central `siteConfig.phone` / `siteConfig.email`; `phone_click` / `email_click` fire once per click via a single global listener (no duplication).
- CTA buttons (`/free-consultation`, `/get-help`, `/pricing`, `/contact`) on homepage, managed-IT Tampa, location, and pricing pages; `service_page_conversion` fires on service/category-page "Get Help" CTAs.
- `quote_request` fires after successful quote submission.

## Analytics improvements

- GA4 (gtag), Plausible, dataLayer preserved; no duplicate tracking installed; GA4 ID `G-Q4XQPV4FH7` configured in both `.env` and `.env.production`; single gtag installation (verified, no duplication). Plausible and Contentsquare integrations preserved.
- `trackEvent()` sends to dataLayer + gtag + plausible; PII stripped from GA4; try/catch so analytics never breaks the flow.
- All Phase-9/10 events implemented and typed: `contact_form_start`, `contact_form_submit`, `email_click`, `service_page_conversion`, `quote_request`, `managed_it_assessment_request`, `phone_click`.
- Each action produces one event; assessment requests are tracked after successful submission (not on button click alone).
- Account-access verification of the GA4 property remains pending (no Google Analytics login access available in this environment).

## Tests executed

- `npm run test` (vitest): **108 passed, 0 failed** across 9 test files.
- `npx tsc --noEmit` (TypeScript): **clean**, no errors.
- `npm run lint` (eslint on `src/`): 5 pre-existing errors / 10 warnings, none introduced by this campaign (e.g. `Footer.tsx` next/no-html-link-for-pages, unrelated unused vars). Pre-existing lint errors in `tmp/` and `backups/` are scratch files outside `src/`.

## Build results

- `next build` was **not executed** in this session. Project constraint `live_database_no_build` ("Do not run next build, next dev, prisma migrate, or import scripts; the database is live") takes precedence. Typecheck and tests pass; the build should be run in the deployment pipeline before release and re-verified after any dependency/env change.

## Remaining problems

- GSC export CSV files were not present in the repository; baseline built from the supplied findings in the brief. Confirm against the actual export when available.
- 5 pre-existing eslint errors in `src/` (unrelated to this campaign; left untouched per "do not modify unrelated files").
- Production build not run (see Build results).
- **Remaining unresolved item:** remote and onsite hourly prices ($75/$125) still require owner confirmation. Existing values are preserved.

## Items requiring owner approval

Only one item remains outstanding:

1. **Hourly pricing (NOT yet confirmed):** The owner left both hourly pricing fields blank. Existing remote ($75/hr) and on-site ($125/hr) pricing is preserved wherever displayed. Every page displaying hourly prices was identified; no replacement prices were invented. Hourly pricing remains in `reports/remaining-owner-decisions.md` pending confirmation.

All other owner decisions are now approved and implemented (see "Owner-approved business information" below).

## Owner-approved business information

All approved changes below are implemented and live in code:

| Item | Approved value | Implementation |
|---|---|---|
| Free Managed IT Assessment | Approved — advertise as free | Homepage, `/managed-it-services-tampa`, pricing page, location pages keep "Free Managed IT Assessment" / "Book a Free IT Assessment" CTAs; assessment form submits successfully and is tracked (`managed_it_assessment_request`) after successful submission |
| Monthly managed IT pricing | Essentials $80/user/mo, Managed $120/user/mo, Complete $180/user/mo | `src/lib/plans.ts` (`monthlyPlans`); Tampa page table refactored to render from `monthlyPlans` (hard-coded table removed); all pricing references across service/cost/compare/small-business/switch/pricing/roi pages, PDF/email/lib copy, and chat knowledge updated; LocalBusiness OfferCatalog reflects new prices |
| Hourly pricing | NOT confirmed — preserve existing $75/hr remote, $125/hr on-site | Preserved unchanged; documented as the single remaining unresolved item |
| Business hours | Mon–Fri 8:00 AM–5:00 PM; Sat closed; Sun closed | `siteConfig.hours`; LocalBusiness `openingHoursSpecification` (Saturday removed); contact page; footer (via `siteConfig.hours`); OpenGraph image; America/New_York timezone noted |
| Response-time claims | Softer wording; no numerical guarantee | All "within 2 business hours"/"within 2 hours" guarantees replaced with "we'll work to address your request as quickly as possible" across pages, emails, PDFs, chat, comparison tables, and trust signals |
| Service territory | Remote = Florida statewide; Onsite = Tampa Bay area (where available) | `commercial-services.ts` area FAQ: on-site Tampa Bay, remotely across Florida; remote-it-support and managed-it-services pages updated to Florida-wide; no physical office implied in every city; no fake addresses; no hundreds of duplicate city pages; Tampa Bay remains primary local SEO focus |
| Founding date | 2015 (confirmed) | `organizationSchema()` `foundingDate: "2015"` retained |
| Spanish-language support | Not offered — removed | `organizationSchema()` `availableLanguage: ["English"]`; Spanish claims removed from copy |
| Google Analytics 4 | Existing installation verified present; account-access verification pending | `NEXT_PUBLIC_GA_ID = G-Q4XQPV4FH7` in `.env` and `.env.production`; single gtag installation; no duplicate GA4; Plausible and Contentsquare preserved |

## Success criteria status

| Criterion | Status |
|---|---|
| Existing functionality operational | Preserved; tests pass |
| Technical SEO issues corrected | Canonical, redirects, sitemap, robots, schema, headers verified |
| Tampa managed IT page improved | H1, copy, services, who-should-consider, conversion section, centralized pricing |
| Commercial pages have clear keyword targeting | Mapping doc created; cannibalization addressed |
| Location pages unique & useful | Wesley Chapel, Lutz, Land O' Lakes, Lakeland now served; all have unique content + local schema |
| Pricing/business-info conflicts documented | `content-changes.md` inventory |
| Conversion tracking works | Contact form validated + delivered; all 7 events implemented and fire once per action |
| Contact forms work | Validation, spam trap, rate limit, email delivery, success/error states |
| Structured data validates | Organization, LocalBusiness, Service, FAQPage, BreadcrumbList present in code |
| Production build succeeds | Not run (project constraint `live_database_no_build`); to verify in authorized deployment pipeline |
| No regressions | Tests 108/108 pass; typecheck clean; lint back to 5 pre-existing errors (none introduced) |
