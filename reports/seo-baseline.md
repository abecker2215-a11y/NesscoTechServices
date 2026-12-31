# SEO Baseline Report — Nessco Tech Services

**Campaign:** nesscotech.com local IT / managed IT lead generation (Tampa Bay, FL)
**Branch:** `seo/nessco-master-campaign`
**Base commit:** `1309ea0` (main)
**Reporting period (GSC export):** approx. October 12 – December 29, 2026 (export dated 2026-12-30)
**Prepared:** 2026-12-30

## Data source

The Google Search Console export CSV files were not present in the repository, so this baseline is built from the supplied GSC findings (query-level and page-level metrics) plus inspection of the live codebase (`next.config.ts`, `src/app/**`, `src/lib/**`, `public/robots.txt`, `public/sitemap.xml`, `next-sitemap.config.js`).

Caveat: the top 1,000 exported queries do not represent every Google query; long-tail and zero-click impressions exist outside the export.

## Site-wide baseline

| Metric | Value |
|---|---|
| Clicks | 80 |
| Impressions | 86,400 |
| CTR | 0.1% |
| Average position | 49.9 |

Diagnosis: high impression volume with near-zero CTR and poor average position = the site appears for many relevant queries but ranks too far down (mostly position 50-80) to earn clicks. This is a ranking/position problem, not a query-volume problem. The fix is to move priority commercial pages from position ~60-80 into the top 10 for high-intent Tampa Bay terms.

## Highest opportunity queries

These queries show real local demand (hundreds of impressions), zero clicks, and poor position. Each maps to a commercial intent the site can serve.

| Query | Impressions | Position | Clicks | Commercial intent |
|---|---:|---:|---:|---|
| Managed IT Services Tampa | 1,382 | 76.20 | 0 | Managed IT / MSP |
| Business IT Support Tampa | 839 | 66.58 | 0 | Business IT support |
| IT Support Tampa | 622 | 77.94 | 0 | General IT support |
| IT Services Tampa | 605 | 80.49 | 0 | General IT services |
| Managed IT Tampa | 568 | 74.53 | 0 | Managed IT / MSP |
| Small Business IT Support Tampa | 489 | 58.80 | 0 | Small business IT |
| Network Support Tampa | 419 | 68.60 | 0 | Network/server support |

Pattern: every high-volume Tampa Bay query sits at position 58-80 with zero clicks. Moving any of these into the top 10 would convert existing impressions into clicks and leads.

## Highest opportunity pages

| Page | Impressions | Clicks | CTR | Avg position | Notes |
|---|---:|---:|---:|---:|---|
| /managed-it-services-tampa | 9,460 | 2 | 0.02% | 75.08 | Top priority. Massive impressions, almost no clicks. Canonical Tampa managed-IT page. |
| /services/category/managed-it-services | — | — | — | — | Category page; referenced in GSC page list |
| /it-support-tampa | — | — | — | — | Tampa IT support page |
| /services/managed-it-services | — | — | — | — | Consolidates to /managed-it-services-tampa via redirect |
| /services/it-support/server-network | — | — | — | — | Server/network support page |
| /services/it-support | — | — | — | — | IT support hub |
| /it-support-st-petersburg | — | — | — | — | Priority city page |
| /it-support-clearwater | — | — | — | — | Priority city page |

**Primary target:** `/managed-it-services-tampa` — 9,460 impressions, 2 clicks, 0.02% CTR, position 75.08. This single page holds the greatest immediate opportunity.

## Pages with overlapping search intent (cannibalization risk)

- `/managed-it-services-tampa` vs `/services/managed-it-services` — both target Tampa managed IT. `/services/managed-it-services` already redirects (permanent) to `/managed-it-services-tampa`. Correct; keep.
- `/managed-it-services` vs `/managed-it-services-cost-tampa` vs `/managed-it-vs-break-fix` vs `/how-to-choose-an-msp-tampa` — related but distinct intents (service page vs cost page vs comparison vs guide). Keep separate; ensure internal links point the commercial intent to `/managed-it-services-tampa`.
- `/it-support-tampa` vs `/services/it-support` vs `/remote-it-support` — overlapping "IT support Tampa" intent. `/it-support-tampa` is the geographic commercial page; `/services/it-support` is the service hub. Differentiate: geo page targets "IT support in Tampa"; service page targets the service definition. Internal links should not compete.
- Dozens of thin city pages (`/it-support-lakeland`, `/it-support-wesley-chapel`, etc.) previously redirected to `/it-support-tampa`. Per Phase 6, Wesley Chapel, Lutz, Land O' Lakes, and Lakeland are now priority markets and should serve their own location pages rather than redirect.

## Geographic opportunities

GSC confirms Tampa Bay demand. Priority markets (Phase 6): Wesley Chapel, New Tampa, Land O' Lakes, Lutz, Tampa, Clearwater, St. Petersburg, Brandon, Riverview, Lakeland.

Existing location coverage via `src/lib/locations.ts` includes all of these plus ~40 more. The `[location]` dynamic route generates pages for all of them with unique intros, highlights, response notes, and geo schema.

Actions:
- Remove redirects that send priority-city pages away from their own URLs (see Phase 3/6): `it-support-wesley-chapel`, `it-support-lutz`, `it-support-land-o-lakes`, `it-support-lakeland` currently redirect to `/it-support-tampa`.
- Keep thin non-priority city pages consolidated to the nearest priority city (existing redirects) — do not create hundreds of thin city pages.

## Existing ranking strengths

1. **Canonical consistency:** `metadataBase` is `https://nesscotech.com` (non-WWW); every page sets `alternates.canonical`. `next.config.ts` redirects `www.nesscotech.com` → `nesscotech.com` (permanent).
2. **HTTPS/HSTS:** Strict-Transport-Security header set; site served over HTTPS.
3. **Sitemap:** `next-sitemap` generates `sitemap.xml` → `sitemap-0.xml`; includes all location slugs plus `/business-listings`, `/security-checklist`, `/partner-referral`. `robots.txt` references both sitemaps.
4. **robots.txt:** `Allow: /`, disallows `/api/` and `/get-help/step-`, references sitemaps. No over-blocking.
5. **Structured data:** Organization, LocalBusiness (with geo, areaServed, openingHours, OfferCatalog), Service, FAQPage, BreadcrumbList all present in `src/lib/schemas.ts` and rendered via `JsonLd`.
6. **Metadata:** Every page has unique title/meta description via `pageTitle()` / `metaDescription()` (150-155 char clamp) and canonical alternates.
7. **Redirect map:** Large permanent-redirect table in `next.config.ts` recovers link equity from old service/blog/glossary URLs.
8. **Contact form:** Server-side validation (zod), rate limiting, spam trap (fill-time), honeypot, email delivery via nodemailer, confirmation email, success/error states, `contact_submit` analytics event.
9. **Analytics:** GA4 (gtag) + Plausible + dataLayer in `src/app/layout.tsx`; `trackEvent()` in `src/lib/analytics.ts` sends to all three providers; no PII sent to GA4.
10. **Phone links:** `tel:` links use `siteConfig.phone` ("(813) 702-3155") consistently via central config.

## Existing weaknesses

1. **Position/CTR:** All priority queries rank position 58-80 with ~0% CTR. The site is not earning clicks from existing impressions.
2. **WWW vs non-WWW indexing:** GSC shows both `www.nesscotech.com` and `nesscotech.com` homepage URLs. The redirect handles the traffic, but both appear in the export — confirm the non-WWW canonical is the indexed version and that the redirect returns 301 (not 302/soft 404).
3. **Pricing/business-info consistency across pages:** Hourly rates ($75 remote / $125 on-site) and monthly per-user plans ($89/$139/$189) appear on homepage, `/managed-it-services-tampa`, `/pricing`. The values are centralized in `src/lib/plans.ts` and `src/lib/commercial-services.ts`, but the `/managed-it-services-tampa` page hard-codes the per-user table, creating a maintenance risk. No owner-confirmed authoritative source yet (see Phase 5 / remaining-owner-decisions).
4. **"Free assessment" offered without owner confirmation:** Homepage and `/managed-it-services-tampa` advertise "Free IT Assessment" / "free managed IT assessment." Phase 8 requires owner confirmation before advertising a free offer. Flag for decision.
5. **City-page redirects vs. Phase 6 priority markets:** Wesley Chapel, Lutz, Land O' Lakes, Lakeland are priority markets but currently redirect to `/it-support-tampa`. Their own `[location]` pages exist and should be served.
6. **No `contact_form_start` / `email_click` / `service_page_conversion` event names:** `trackEvent` supports `contact_submit`, `call_click`, `quote_start`, `assessment_click`, `pricing_tab_select`, etc., but not all Phase-9 event names (e.g. `email_click`, `service_page_conversion`, `contact_form_start`). Add as aliases.

## Recommended keyword-to-page mapping

| Primary keyword | Preferred landing page | Notes |
|---|---|---|
| Managed IT Services Tampa / Managed IT Tampa | /managed-it-services-tampa | Top priority; 9,460 impressions |
| Tampa managed service provider | /managed-it-services-tampa | Same page |
| Small Business IT Support Tampa / Business IT Support Tampa | /it-support-tampa | Geographic support page; link to managed IT |
| IT Support Tampa | /it-support-tampa | Keep as geo page |
| IT Services Tampa | /services or /it-support-tampa | Service hub + geo page |
| Network Support Tampa | /services/it-support/server-network | Existing support page |
| Co-managed IT | /services/managed-it-services/co-managed | Distinct intent |
| IT Consulting / vCIO | /services/managed-it-services/consulting, /services/managed-it-services/vcio | Distinct intents |
| Microsoft 365 | /services/cloud-solutions/microsoft-365 | Existing page |
| Cybersecurity / Endpoint security / Email security | /services/it-security and sub-pages | Existing pages |
| Backup / Disaster recovery | /services/backup-disaster-recovery and sub-pages | Existing pages |
| Wesley Chapel / Lutz / Land O' Lakes / Lakeland IT support | /it-support-wesley-chapel, /it-support-lutz, /it-support-land-o-lakes, /it-support-lakeland | Serve location pages (remove redirects) |
| St. Petersburg / Clearwater / Brandon / Riverview | Existing /it-support-* pages | Already served |

Rule: do not create new pages solely because a keyword exists. Only create/improve where a real service intent and page already exist or where a priority market lacks a page.
