# Research v2: CrowdStrike Falcon vs SentinelOne

Accessed 2026-11-15. Official vendor pages only, fetched today. Docs-based, nothing tested.

## Claim table

| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| C1 | Falcon Go costs $7.99 per device monthly | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "$7.99 per device, billed monthly" |
| C2 | Falcon Go annual price | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "$59.99 per device, billed annually" |
| C3 | Falcon Pro annual price | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "$99.99 per device, billed annually" |
| C4 | Falcon Enterprise annual price | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "$184.99 per device, billed annually" |
| C5 | Falcon Go capped at 100 devices | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Purchases of Falcon Go are limited to a maximum of 100 devices" |
| C6 | 15-day free trial scope | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Our 15-day free trial provides access to CrowdStrike Falcon® Prevent (next-gen antivirus)" |
| C7 | OS support | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "supports Windows, MacOS, and Linux operating systems" |
| C8 | 30-day refund | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "You can cancel within 30 days for a full refund" |
| C9 | Falcon Complete is contact sales | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Falcon Complete Monthly price" |
| C10 | Single sensor | https://www.crowdstrike.com/en-us/platform/endpoint-security/ | 2026-11-15 | "single lightweight sensor and unified platform" |
| C11 | Charlotte AI description | https://www.crowdstrike.com/en-us/platform/charlotte-ai/ | 2026-11-15 | "Charlotte AI reasons, decides, and acts at machine speed" |
| S1 | Singularity Complete price | https://www.sentinelone.com/pricing/ | 2026-11-15 | "$179.99/yr. per endpoint" |
| S2 | Singularity Commercial price | https://www.sentinelone.com/pricing/ | 2026-11-15 | "$229.99/yr. per endpoint" |
| S3 | Enterprise is contact sales | https://www.sentinelone.com/pricing/ | 2026-11-15 | "Contact Sales for Pricing" |
| S4 | Complete includes 14-day retention | https://www.sentinelone.com/pricing/ | 2026-11-15 | "14 days of Data Retention" |
| S5 | Commercial adds 90-day retention | https://www.sentinelone.com/pricing/ | 2026-11-15 | "90-Day Data Retention for extended data analysis" |
| S6 | Purchases via partner | https://www.sentinelone.com/pricing/ | 2026-11-15 | "All purchases will be made through an authorized third-party partner" |
| S7 | Price shown for 5-100 workstations | https://www.sentinelone.com/pricing/ | 2026-11-15 | "Price displayed for 5-100 workstations" |
| S8 | Deployment models | https://www.sentinelone.com/platform/endpoint-security/ | 2026-11-15 | "Across SaaS, on-premises, hybrid, and air-gapped environments" |
| S9 | Rollback | https://www.sentinelone.com/platform/endpoint-security/ | 2026-11-15 | "roll back changes to restore systems to a trusted state" |
| S10 | One agent | https://www.sentinelone.com/platform/endpoint-security/ | 2026-11-15 | "One lightweight agent covers endpoints and identities"  (in page script payload; confirmed by raw-HTML curl 2026-11-15) |
| S11 | Purple AI description | https://www.sentinelone.com/platform/purple/ | 2026-11-15 | "Purple AI is the agentic AI security analyst that automates triage, investigation, and threat hunting in your SOC"  (in page script payload; confirmed by raw-HTML curl 2026-11-15) |
| S12 | Works offline | https://www.sentinelone.com/faq/ | 2026-11-15 | "The SentinelOne agent is designed to work online or offline" |
| S13 | Rollback is Windows | https://www.sentinelone.com/faq/ | 2026-11-15 | "SentinelOne is able to rollback Windows devices in the event that files are encrypted" |

## Uncertain / not found
- SSO/SAML: not stated on any page checked for either vendor. Shown as "Not stated".
- SentinelOne free trial: none listed on pricing page (demo only).
- CrowdStrike data retention per bundle: not visible in fetched pricing text.

## Exclusions
- Neither vendor is on excluded-vendors.md. Microsoft Defender and other EDR rivals not named.

## Scores (docs rubric)
| Criterion | Weight | CrowdStrike | SentinelOne |
|---|---|---|---|
| Detection and response coverage | 25% | 9 | 9 |
| AI analyst | 15% | 9 | 9 |
| Deployment flexibility | 20% | 7 | 10 |
| Pricing transparency | 15% | 10 | 8 |
| Small-team buying | 15% | 10 | 6 |
| Data retention and recovery | 10% | 7 | 9 |
| Total | | 8.7 | 8.6 |
