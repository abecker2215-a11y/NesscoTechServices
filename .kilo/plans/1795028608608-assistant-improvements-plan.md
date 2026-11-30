# Plan: Improve the "Ask Nessco AI" assistant (Phase 1)

## Goal
Make Ask Nessco AI a capable 24/7 IT-consultant + lead-generation assistant: Azure OpenAI generative answers with rule-based fallback, deterministic lead-intent detection (support vs sales vs general), sales-specific CTAs, streaming reliability controls, rate limiting/input validation, and test coverage — without new DB tables, CRM integration, or multi-agent orchestration.

## Decisions (resolved)
1. **AI mode: Both.** Azure OpenAI first (generative), rule-based fallback, ultimate fallback. `AZURE_OPENAI_API_KEY` unset → current rule-only behavior; no crash.
2. **Remove dead `/api/chat` route.** Never called; only `/api/chat/stream` and `/api/chat/ticket` are used. Delete `src/app/api/chat/route.ts`.
3. **Dedupe shared logic.** Extract `buildSystemPrompt()`, `findRelevantEntry()` (word-boundary matching), `getDefaultLinks()`, lead-intent classifier into `src/lib/chat-server.ts`. Import from stream route + tests.
4. **Lead intent: deterministic rules.** Classify each visitor message as `support` / `sales` / `general` using keyword rules + conversation context (last few turns). Never let the AI invent classifications.
   - Support takes precedence over sales when both detected (e.g. "email is down and I want managed IT" → support).
   - Support: "email is down", "fix Outlook", "virus", "Wi-Fi slow" → existing ticket workflow.
   - Sales: "manage our IT", "managed IT cost", "M365 migration", "cybersecurity", "do you provide cybersecurity" → sales CTAs.
   - General informational: "What is Microsoft 365?", "What is ransomware?", "Do you provide cybersecurity?" (no buying context) → answer only, no CTA pressure.
   - General vs sales boundary: buying/intent phrases ("how much does it cost", "I need someone to manage our IT") → sales; purely definitional questions → general.
5. **Sales CTAs (contextual, not all five every time):** match CTA to detected service interest.
   - Managed IT inquiry → "Request managed IT pricing".
   - Cybersecurity inquiry → "Discuss cybersecurity".
   - Microsoft 365 migration inquiry → "Discuss Microsoft 365 migration".
   - Unspecified business inquiry → "Book a consultation".
   - All sales CTAs include a "Request a callback" option.
   - Once sales intent is established in a conversation, preserve the relevant CTA while the conversation continues (visitor need not repeat buying intent).
   - Sales CTAs kept separate from support-ticket workflow.
6. **Rate limiting:** keep in-memory (`src/lib/rate-limit.ts`) for the single-container deployment; document that multi-instance scaling should swap to Redis/Upstash behind the same `checkRateLimit` API. No new dependency added (AGENTS.md: simple, no unnecessary deps).
7. **Streaming reliability:** Azure fetch with explicit connection timeout; max response duration cap; honor client AbortController (disconnect handling); never send a duplicate fallback after partial AI output; proper stream termination + error handling on every path.
8. **Cost controls:** `max_tokens` 300 (configurable), deployment via `AZURE_OPENAI_DEPLOYMENT`, Azure fetch timeout. Usage/spending safeguards left to operator's Azure monitoring.
9. **Security:** API key and system prompt stay server-only (never sent to client). Failures logged server-side without storing full sensitive conversations.

## Affected files
- `src/lib/chat-server.ts` (new) — `buildSystemPrompt`, `findRelevantEntry` (word-boundary), `getDefaultLinks`, `classifyIntent` (deterministic), `getSalesCtas`.
- `src/lib/chat-knowledge.ts` — keep 16 entries; optionally add `intent` hints; export matching helper used by classifier.
- `src/app/api/chat/stream/route.ts` — import from `chat-server`; add rate limit by IP, input validation (message count/size), Azure fetch timeout, abort-signal handling, rule fallback on Azure failure/absence, lead-intent tag on reply metadata, no duplicate fallback after partial output.
- `src/app/api/chat/route.ts` — delete.
- `src/components/chat/ChatWidget.tsx` — render sales CTAs (consultation/pricing/cybersecurity/M365 migration/callback) for `sales` intent; keep support-ticket nudge for `support` intent; keep existing ticket form.
- `src/lib/chat.test.ts` (new) — vitest tests: intent classification, word-boundary matching, route fallback logic.

## Data flow
1. `ChatWidget` → `POST /api/chat/stream` with last-10 message context.
2. Stream route: rate-limit by IP → validate message count/size → build system prompt from KB → classify intent (deterministic) → Azure OpenAI (fetch w/ timeout, max_tokens 300, honor abort) → on success stream AI reply + relevant entry links + `source:"ai"` + intent tag; on Azure failure/absence/timeout → rule-based `findRelevantEntry` → stream answer + entry links + `source:"rule"`; no match → ultimate fallback + `source:"fallback"`.
3. Client: `support` intent → existing "File a ticket" nudge + ticket form; `sales` intent → sales CTAs (consultation, pricing, cybersecurity, M365 migration, callback); `general` → answer only.
4. Ticket submit (`/api/chat/ticket`) unchanged — validation + rate limit already present.

## Failure modes & handling
- Azure key unset → rule-only (current prod). 
- Azure request fails/times out → rule-based fallback.
- Client disconnects mid-stream → abort controller cleans up, no partial duplicate fallback.
- Rule match fails → ultimate fallback offering `/get-help` or phone.
- Rate limit exceeded → 429 with Retry-After.
- Input too large → 400.
- Ticket validation errors shown inline.

## Rollout / migration
- No DB changes. No user-facing migration.
- Removing `/api/chat` is safe (unreferenced). Confirm no external callers before deploy.
- Azure env vars additive; empty = current rule-only behavior.

## Validation plan
- `npm run lint` passes.
- `npm test` (vitest) passes incl. new `chat.test.ts`.
- `tsc --noEmit` passes.
- Manual: KB question → streaming + links; off-topic → fallback + `/get-help`; sales phrasing → sales CTAs (not support ticket); support phrasing → ticket nudge; Azure unset → rule path still works; rate-limit → 429.

## Open items for operator
- Set `AZURE_OPENAI_API_KEY` and `AZURE_OPENAI_ENDPOINT` in `.env`/`.env.production`/docker-compose to activate generative path (do not commit).
- If scaling beyond a single `app` container, add Redis and swap rate-limit backing (same `checkRateLimit` API).


## Final implementation requirements (Kilo Code)
Before making changes:
1. Inspect the existing ChatWidget, stream route, ticket route, knowledge base, rate limiter, environment configuration, and test setup.
2. Document existing behavior and identify reusable functionality.
3. Do not overwrite working functionality unnecessarily.
4. Follow existing project conventions and AGENTS.md.

Additional requirements:
- Support intent takes precedence over sales intent when both are detected.
- General informational questions must not trigger sales CTAs.
- Sales CTAs must be contextual to the detected service interest.
- Once a sales intent is established, preserve the relevant CTA during the active conversation.
- Never generate a second fallback response after partial AI output.
- Do not expose secrets, internal prompts, or sensitive conversation content.
- Preserve existing ticket submission functionality.
- Implement Phase 1 only (no CRM integration, no new DB tables, no multi-agent orchestration, no automated sales follow-ups, no analytics dashboards).

After implementation, run lint, tests, and TypeScript checks. Report:
- Files created, modified, and deleted.
- Features implemented.
- Tests executed and results.
- Any outstanding issues.
- Environment variables required.
- Confirmation that Azure-disabled rule-based operation still works.
Do not deploy or modify production configuration without explicit authorization.
