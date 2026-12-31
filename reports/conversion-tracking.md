# Conversion Tracking Implementation Report — Nessco Tech Services

**Campaign:** `seo/nessco-master-campaign`
**Prepared:** 2026-12-30

## Existing analytics stack (preserved, not duplicated)

- Google Analytics 4 via gtag in `src/app/layout.tsx`, gated on `NEXT_PUBLIC_GA_ID`. GA4 ID preserved; not reinstalled.
- Plausible (privacy-friendly, cookie-free) via `https://plausible.io/js/script.js`, `data-domain` from `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` or `nesscotech.com`.
- `window.dataLayer` pushed on every event (GTM/GA4 ready if a container is added later).
- `Contentsquare` and `WebVitals` components in root layout.
- All tracking is client-side, gated on `typeof window !== "undefined"`, wrapped in try/catch so analytics never breaks the user flow.
- No PII (email/phone/name) is sent to GA4 (`ga4SafeProps` strips PII keys and non-primitives).
- No duplicate tracking systems installed.

## Event taxonomy (implemented)

`src/lib/analytics.ts` `trackEvent(event, props)` sends to dataLayer + gtag + plausible. `FunnelEvent` union includes all Phase-9/10 events:

| Phase-9/10 event | Where it fires | Timing |
|---|---|---|
| `phone_click` | Global link listener in `src/app/layout.tsx` on any `tel:` anchor click | Once per click |
| `email_click` | Global link listener in `src/app/layout.tsx` on any `mailto:` anchor click | Once per click |
| `contact_form_start` | `src/app/contact/ContactFormClient.tsx` — first form field interaction | Once per form session |
| `contact_form_submit` | `ContactFormClient.tsx` — after successful `POST /api/contact` (`response.ok`) | On successful submission |
| `quote_request` | `src/components/quote/QuoteWizard.tsx` — after successful quote submission | On successful submission |
| `managed_it_assessment_request` | `src/app/free-consultation/ConsultationForm.tsx` — after successful assessment submission | On successful submission (not on button click) |
| `service_page_conversion` | `src/app/services/[...slug]/page.tsx` and `src/app/services/category/[category]/page.tsx` — "Get Help" CTA clicks | Once per click |

Event-name mapping: Phase-9 canonical names map to existing event names where semantics match (`contact_form_submit` = `contact_submit`, etc.). Distinct type members added: `contact_form_start`, `email_click`, `service_page_conversion`, `managed_it_assessment_request`, `quote_request`, `phone_click`.

## Existing analytics stack (preserved, not duplicated)

- Google Analytics 4 via gtag in `src/app/layout.tsx`, gated on `NEXT_PUBLIC_GA_ID` (`G-Q4XQPV4FH7`). GA4 ID preserved; not reinstalled. Single gtag installation (no duplication).
- Plausible (privacy-friendly, cookie-free) via `https://plausible.io/js/script.js`.
- `window.dataLayer` pushed on every event (GTM/GA4 ready).
- Contentsquare and WebVitals components in root layout.
- All tracking client-side, gated on `typeof window !== "undefined"`, wrapped in try/catch.
- No PII sent to GA4 (`ga4SafeProps` strips PII keys and non-primitives).
- No duplicate tracking systems installed.

GA4 property account-access verification remains pending (no Google Analytics login access available in this environment); the identifier is configured in `.env` and `.env.production`.

## Spam / privacy protection

- Contact form: honeypot field, minimum fill time (4000ms) server-side spam trap returning fake success, rate limiting (IP-based), zod validation, no PII to GA4.
- Submission actually delivered via `sendEmail` (nodemailer) to the configured inbox plus sender confirmation. Not a fake/submit-to-nothing implementation.

## Items requiring wiring (already implemented)

All Phase-9/10 events are now implemented and fire once per action:
1. `contact_form_start` — ContactFormClient first interaction. ✅
2. `email_click` — global listener on `mailto:` links. ✅
3. `service_page_conversion` — service/category-page "Get Help" CTAs. ✅
4. `phone_click` — global listener on `tel:` links (fires once; no double-firing since it's a single listener). ✅
5. `managed_it_assessment_request` — ConsultationForm after successful submission. ✅
6. `quote_request` — QuoteWizard after successful submission. ✅

