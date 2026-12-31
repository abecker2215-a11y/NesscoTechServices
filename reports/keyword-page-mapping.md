# Keyword-to-Page Mapping — Nessco Tech Services

**Campaign:** `seo/nessco-master-campaign`
**Prepared:** 2026-12-30
**Source:** GSC baseline findings + existing route inventory

## Mapping principle

Every important search intent has exactly one preferred landing page. Competing pages targeting the same intent are either redirected (permanent) or clearly differentiated by intent (geo vs service vs guide). No new pages created solely because a keyword exists.

## Managed IT

| Keyword intent | Preferred page | Related/supporting pages | Notes |
|---|---|---|---|
| Managed IT Services Tampa | /managed-it-services-tampa | /pricing, /managed-it-services-cost-tampa | Top priority (9,460 impressions, 2 clicks) |
| Managed IT Tampa | /managed-it-services-tampa | — | Same page |
| Tampa managed service provider | /managed-it-services-tampa | — | Same page |
| Small business IT support Tampa | /it-support-tampa | /managed-it-services-tampa | Geo page; link upward to managed IT |
| Business IT support Tampa | /it-support-tampa | /managed-it-services-tampa | Same page |
| Outsourced IT support Tampa | /managed-it-services-tampa | /services/managed-it-services/outsourced | |
| Co-managed IT services Tampa | /services/managed-it-services/co-managed | /managed-it-services-tampa | Distinct intent; do not merge |
| IT consulting Tampa | /services/managed-it-services/consulting | /managed-it-services-tampa | Distinct intent |
| Virtual CIO / vCIO | /services/managed-it-services/vcio | /managed-it-services-tampa | Distinct intent |
| Managed services vs break-fix | /managed-it-vs-break-fix | /managed-it-services-tampa | Informational/comparison |
| How to choose an MSP Tampa | /how-to-choose-an-msp-tampa | /managed-it-services-tampa | Informational guide |

## IT Support

| Keyword intent | Preferred page | Related/supporting pages | Notes |
|---|---|---|---|
| IT Support Tampa | /it-support-tampa | /services/it-support | Geo page preferred for the geo query |
| Business IT support | /it-support-tampa | /services/it-support | |
| Remote help desk | /services/it-support/helpdesk | /services/it-support | |
| Computer support | /services/it-support/pc-mac | /services/it-support | |
| Server and network support | /services/it-support/server-network | /services/network-server | |
| IT support St. Petersburg | /it-support-st-petersburg | /managed-it-services-tampa | Priority city page |
| IT support Clearwater | /it-support-clearwater | /managed-it-services-tampa | Priority city page |
| IT support Brandon | /it-support-brandon | /managed-it-services-tampa | Priority city page |
| IT support Riverview | /it-support-riverview | /managed-it-services-tampa | Priority city page |
| IT support Lakeland | /it-support-lakeland | /managed-it-services-tampa | Priority city page (redirect removed) |
| IT support Wesley Chapel | /it-support-wesley-chapel | /managed-it-services-tampa | Priority city page (redirect removed) |
| IT support Lutz | /it-support-lutz | /managed-it-services-tampa | Priority city page (redirect removed) |
| IT support Land O' Lakes | /it-support-land-o-lakes | /managed-it-services-tampa | Priority city page (redirect removed) |
| IT support New Tampa | /it-support-tampa | /managed-it-services-tampa | No dedicated page; map to Tampa |

## IT Security

| Keyword intent | Preferred page | Related/supporting pages | Notes |
|---|---|---|---|
| Cybersecurity Tampa | /services/it-security | /services/it-security/endpoint-security | |
| Endpoint security | /services/it-security/endpoint-security | /services/it-security | |
| Email security | /services/it-security/email-security | /services/it-security | |
| Vulnerability assessments | /services/it-security/vulnerability-assessment | /services/it-security | |
| Security audits & compliance | /services/it-security/audit-compliance | /services/it-security | |
| Cybersecurity suite | /services/it-security/cybersecurity-suite | /services/it-security | |

## Cloud / Microsoft 365

| Keyword intent | Preferred page | Related/supporting pages | Notes |
|---|---|---|---|
| Microsoft 365 Tampa | /services/cloud-solutions/microsoft-365 | /services/applications/m365-management | |
| Microsoft Azure | /services/cloud-solutions/managed-cloud | /services/cloud-solutions | |
| Cloud infrastructure | /services/cloud-solutions/infrastructure-migration | /services/cloud-solutions | |
| Business email | /services/communications/business-email | /services/cloud-solutions/business-email | |

## Backup / Disaster Recovery

| Keyword intent | Preferred page | Related/supporting pages | Notes |
|---|---|---|---|
| Disaster recovery | /services/backup-disaster-recovery/dr-planning | /services/backup-disaster-recovery | |
| Business backup | /services/backup-disaster-recovery/backup | /services/backup-disaster-recovery | |
| Backup monitoring | /services/backup-disaster-recovery/backup | /managed-it-services-tampa | Listed as a managed-IT service too |

## Network

| Keyword intent | Preferred page | Related/supporting pages | Notes |
|---|---|---|---|
| Network support Tampa | /services/network-server | /services/it-support/server-network | |
| Network & server | /services/network-server | /services/network-server/infrastructure | |

## Canonicalization notes (redirects already in next.config.ts)

- `/services/managed-it-services` → `/managed-it-services-tampa` (permanent) — consolidates managed-IT intent to the canonical Tampa page.
- `/managed-it-services/` → `/managed-it-services-tampa` (permanent).
- `/blog/signs-you-need-managed-it` → `/services/managed-it-services` → then to `/managed-it-services-tampa` (chain; acceptable legacy redirect, destination is canonical).

## Pages intentionally kept separate (not cannibalizing)

- `/managed-it-services-cost-tampa` — cost/pricing intent, distinct from the commercial service page.
- `/managed-it-vs-break-fix` — comparison intent.
- `/how-to-choose-an-msp-tampa` — educational intent.
- `/it-support-tampa` vs `/services/it-support` — geographic vs service-definition intent; linked, not merged.
