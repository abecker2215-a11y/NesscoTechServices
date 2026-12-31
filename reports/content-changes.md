# Content and Pricing Changes — Nessco Tech Services

**Campaign:** `seo/nessco-master-campaign`
**Prepared:** 2026-12-30

## Approved changes implemented (owner-approved decisions)

### Monthly managed IT pricing — APPROVED
Replaced existing monthly per-user pricing with:

| Plan | Monthly price per user | Devices included |
|---|---:|---|
| Essentials | $80 | Up to 10 devices |
| Managed | $120 | Up to 25 devices |
| Complete | $180 | Unlimited devices |

Implementation:
- `src/lib/plans.ts` `monthlyPlans`: Essentials $80, Managed $120, Complete $180 (plan names, descriptions, features, device limits preserved).
- `/managed-it-services-tampa` pricing table refactored to render from centralized `monthlyPlans`; hard-coded per-user table removed.
- All pricing references updated to $80/$120/$180 across: homepage meta, `/managed-it-services-tampa` FAQ + meta, `/managed-it-services-cost-tampa` (FAQ, meta, intro, table), `/managed-it-vs-break-fix` (meta + body), `/it-support-for-small-business` (meta ×3), `/switch/page.tsx` FAQ, `/compare/big-box-tech-support` comparison table, `/pricing/page.tsx` downtime comparison (×3), `/roi/page.tsx`, `src/lib/chat-knowledge.ts` (×2), `src/lib/chat-server.ts`, `src/lib/storm-drip.ts`, `src/lib/guides-data/PROMPT.md`.
- LocalBusiness `OfferCatalog` in `src/lib/schemas.ts` reflects new prices (rendered dynamically from `monthlyPlans`).

### Hourly pricing — NOT yet confirmed
Existing remote ($75/hr) and on-site ($125/hr) pricing is preserved wherever displayed. No replacement prices were invented. Every page displaying hourly prices was identified; they remain consistent with `siteConfig`/`plans.ts`/`commercial-services.ts`. Hourly pricing remains the single unresolved item in `reports/remaining-owner-decisions.md`.

### Business hours — APPROVED
Official business hours: Monday–Friday 8:00 AM–5:00 PM; Saturday closed; Sunday closed.

Updated:
- `siteConfig.hours` → "Mon–Fri 8am–5pm" (footer renders this automatically).
- `LocalBusiness` `openingHoursSpecification` → Mon–Fri 08:00–17:00; Saturday hours removed.
- Contact page meta + hours block; OpenGraph image (`opengraph-image.tsx`).

### Response-time claims — SOFTER wording approved
All guaranteed numerical response-time claims ("within 2 business hours", "within 2 hours", "~2 hrs", "Typical response: within 2 business hours") replaced with softer language such as "we'll work to address your request as quickly as possible." No new numerical response-time guarantee introduced. Affected: homepage, contact page + API, Tampa page, location pages, services pages, free-consultation, QuoteWizard, SuccessStep, TimeSlotPicker, ExitIntentPopup, TrustSignals, Testimonials stat, CompareSections, big-box comparison, ChatWidget, chat-knowledge, chat-server, help-request API, chat/ticket API, funnel-recovery, resume-link, storm-ready lead, storm-drip, storm-pdf, roi-pdf, partner-referral, storm-ready token page, managed-it-vs-break-fix, remote-it-support.

### Spanish-language support — REMOVED
`organizationSchema()` `availableLanguage` → `["English"]`. Spanish claims removed from copy.

### Founding date — RETAINED
`foundingDate: "2015"` retained in `organizationSchema()`.

### Service territory — Florida-wide remote / Tampa Bay onsite
Remote support described as Florida statewide; onsite support limited to Tampa Bay area (where available). `commercial-services.ts` area FAQ: on-site Tampa Bay, remotely across Florida. No physical office implied in every city; no fake addresses; no hundreds of duplicate city pages; Tampa Bay remains primary local SEO focus.

