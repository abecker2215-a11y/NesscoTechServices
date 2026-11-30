# Technical SEO & Search Visibility — Phase 2 Plan (nesscotech.com)

## Goal
Complete the Phase 2 technical SEO and search visibility investigation: verify crawlability, indexability, and technical rendering of important pages, and establish a search-visibility / lead-performance baseline using GSC, Bing Webmaster Tools, and GA4 data.

## Baseline (GSC export, last 3 months, web search — read-only, already captured)
Files: `tmp/nesscotech.com-Performance-on-Search-2026-11-28/{Pages,Queries,Countries,Devices,Chart,Filters,Search appearance}.csv`

| Metric | Value |
|---|---|
| Filter | Web search, last 3 months |
| Total clicks (visible) | ~54 (desktop 34 + mobile 12; tablet 0) |
| Total impressions (visible) | ~38k (US 29k; desktop 33k; mobile 4.6k) |
| Clicks by country | US 41, India 2, Canada 1, Belgium 1, Paraguay 1 |
| Clicks by device | Desktop 34, Mobile 12, Tablet 0 |
| Rich results | Search appearance: empty (no rich results) |

Clicks concentrate on homepage + consumer guides (modem vs router, laptop black screen fix). **All managed-IT / Tampa commercial pages get 0 clicks** despite high impressions.

Highest-impression money pages (0 clicks, deep positions):
- /services/managed-it-services: 2,267 imp, pos 89 — **REDIRECTED URL** (next.config.ts:201 → /it-support-tampa) still appearing in GSC
- /managed-it-services-tampa: 2,231 imp, pos 81, 0.04% CTR
- /services/category/managed-it-services: 1,368 imp, pos 81
- /services/it-support/server-network: 720 imp, pos 79
- /it-support-st-petersburg: 696 imp, pos 62
- /it-support-tampa: 602 imp, pos 82

Top commercial queries (all 0 clicks, positions 60-90): managed it services tampa (463 imp, pos 83), it services tampa (319, pos 81), it support tampa (289, pos 80), business it support tampa (286, pos 67), co-managed it services tampa (151, pos 73), tampa managed service provider (123, pos 83).

Canonical dilution confirmed: homepage appears as both www (450 imp) and non-www (308 imp).

Chart trend: impressions surged Oct→Nov (~300→2,500/day) but clicks flat (0-3/day), position ~50-60 late Nov — more pages indexed, not better rankings.

## Context — already verified in code (do not re-do)
These were remediated per prior plans; the pasted audit's conflicts are NOT present in current source:

| Area | Current state | File |
|---|---|---|
| Pricing | Single source of truth `businessPlans` ($89/$139/$189 per user/mo); $75/$125 hourly consistent everywhere. No $95/$145 or $499/$899/$1,399 Nessco prices remain. | `src/lib/plans.ts`, `src/lib/commercial-services.ts` |
| Phone | Single source of truth `(813) 702-3155`; contact page renders `siteConfig.phone`. No conflicting 813-900-2387. | `src/lib/config.ts`, `src/app/contact/page.tsx` |
| Trust claims | Stripped fabricated counts/badges; 3 curated placeholders only. | `src/lib/testimonials.ts` |
| Hostname | www → non-www 301 redirect declared; canonicals use https://nesscotech.com non-www. | `next.config.ts:96` — GSC shows both hostnames still appearing, verify redirect active |
| robots.txt | Allows /, disallows /api/ and /get-help/step-, references sitemap.xml + blog-sitemap.xml. | `public/robots.txt` |
| Sitemap | Excludes /apple-icon, /icon.svg, /opengraph-image; includes location pages from locations.ts. | `next-sitemap.config.js` |
| Structured data | Organization, LocalBusiness, FAQPage, BreadcrumbList, Service, cityBusinessSchema, definitionSchema; LocalBusiness offer prices derive from plans.ts. | `src/lib/schemas.ts` |
| GA4 | Confirmed valid — G-Q4XQPV4FH7, Stream ID 16191602430, data collection active past 48h (user-verified). Script loads only when NEXT_PUBLIC_GA_ID set. | `src/app/layout.tsx:74-116` |
| Locations | 56 locations (12 remoteFirst); 5 priority metros: Tampa, St. Petersburg, Clearwater, Brandon, Riverview. | `src/lib/locations.ts` |

## Investigation priorities
1. Crawlability — Googlebot/Bingbot access to important pages.
2. Indexability — right URLs eligible, correct canonicals; remove redirected URLs from sitemap.
3. Technical rendering — titles, descriptions, headings, links, structured data in rendered HTML (focus on deep-ranking money pages).
4. Search visibility — pages/queries producing impressions & clicks (baseline captured above; Bing pending).
5. Lead performance — managed-IT traffic & conversions (requires GA4).

## Ordered task list

### 2.1 Crawlability & indexability (code-verifiable)
1. Confirm `public/robots.txt` returns HTTP 200, valid syntax, references sitemap.xml + blog-sitemap.xml, does not block important content.
2. Confirm `sitemap.xml`/`sitemap-0.xml` + `blog-sitemap.xml` contain only intended canonical indexable pages: non-www https, no redirecting URLs (e.g. /services/managed-it-services), no 404/noindex URLs, no non-page assets, no duplicates.
3. Confirm www→non-www 301 redirect is active (GSC shows both hostnames — redirect may not be fully effective) and all canonicals/internal links use the single hostname.
4. Confirm no important page carries noindex or an X-Robots-Tag block; spot-check meta robots and headers (noindex only intended on /opengraph-image, /apple-icon).
5. Confirm no redirect chains/loops affect service, location, pricing, contact, about, or managed-IT pages (`next.config.ts redirects`).

### 2.2 Technical rendering (priority: deep-ranking money pages)
6. Sample homepage, /managed-it-services-tampa, /services/managed-it-services (redirect target), /pricing, /contact, /about, /industries, and priority city pages (Tampa, St. Petersburg, Clearwater, Brandon, Riverview): confirm `<title>`, meta description (150–160 chars), H1, canonical, breadcrumb + organization/localBusiness JSON-LD present in rendered HTML.
7. Confirm LocalBusiness phone/address in rendered schema match `siteConfig` (NAP consistency across homepage/footer/city pages/schema).
8. Confirm image assets referenced from homepage/location hero images return 200 (investigate prior image-transformation 404 flag).

### 2.3 GA4 verification (confirmed valid; implementation checks only)
9. Verify production loads the correct gtag (G-Q4XQPV4FH7) and Network tab shows successful GA4 collection requests; confirm no duplicate analytics installation and consent defaults don't block legitimate measurement.

### 2.4 Search visibility & lead baseline (GSC captured; Bing pending)
11. GSC baseline documented above (Pages/Queries/Countries/Devices/Chart). Reconfirm with fresh export if needed.
12. User exports Bing Webmaster Tools equivalent (indexed URLs, crawl issues, sitemap status).
13. Document baseline: top landing pages by impressions/clicks; /managed-it-services-tampa and /services/managed-it-services deep-position problem; priority city page performance; commercial queries ranking 60-90 with 0 clicks.
14. Confirm GA4 conversion events tracked (form submits, tel clicks, booking/Calendly clicks) — production loads G-Q4XQPV4FH7 and Network tab shows successful collection requests.

### 2.5 Validation
15. `npx tsc --noEmit` typecheck passes.
16. `npm run lint` (eslint) clean.
17. Production verification: compare https://nesscotech.com representative URLs against localhost (per AGENTS.md deployment-verification-command) — user-controlled deploy; agent does not run `next dev`/`next build`/`next start` (project constraint).
18. Search Console URL Inspection + sitemap acceptance in GSC and Bing — user-performed.

## Affected files (read-only inspection; no source changes expected)
- `public/robots.txt`, `next-sitemap.config.js`, `public/sitemap.xml`, `public/sitemap-0.xml`, `src/app/blog-sitemap.xml/`
- `next.config.ts` (redirects, headers)
- `src/app/layout.tsx` (GA4, metadata)
- `src/lib/config.ts`, `src/lib/plans.ts`, `src/lib/schemas.ts`, `src/lib/meta.ts`, `src/lib/locations.ts`
- `src/app/contact/page.tsx`, `src/app/managed-it-services/page.tsx`, `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/pricing/page.tsx`

## Open dependencies (require user action; agent cannot resolve)
1. **Bing exports** — User must export Bing Webmaster Tools indexed URLs / crawl issues / sitemap status (agent has no account access).
2. **GSC URL Inspection + sitemap submission** — user-performed in GSC/Bing accounts.

## Out of scope
- Pricing/phone/trust source-code changes (already remediated).
- Content rewrites, new landing pages, blog articles (Phase 3+).
- Backlink acquisition / citation building.
- Commits, pushes, tags, releases (user controls git).

## Acceptance criteria
- Crawlability/indexability verified for important pages (robots.txt, sitemap free of redirected/non-page URLs, canonicals, noindex, redirects).
- Rendered HTML confirmed for titles, descriptions, H1s, canonicals, JSON-LD on sampled pages (incl. deep-ranking money pages).
- GA4 validity confirmed or correctly disabled.
- Search-visibility baseline documented from GSC export (+ Bing when provided).
- `npx tsc --noEmit` and `npm run lint` clean; no regressions to sampled pages.