VERDICT: REVISE
CYCLE: 1 (group c: #6 Keeper, #7 Dashlane)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8) for the group's blocks; it can reach 8.5 once R1 is fixed
GEMINI LAYER: SKIPPED (quota 0, queue.md)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 37 (VERIFIED 36, NEEDS_SOURCE 1, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Scope: the Keeper and Dashlane review blocks, comparison-table rows #6 and #7, Keeper and Dashlane mentions in the FAQ, research.md score-sheet rows, K1-K9, D1-D8, and the two Absence checks rows. Evidence: cache pages fetched 2026-12-05 11:01-11:04 UTC, plus my own curl of the static HTML for Keeper, Dashlane and LastPass pricing, the GitHub API (licences), and a dashlane.com site search.

## Blocking issues

1. **Dashlane > STANDOUT FEATURES > "AI phishing detection: the [pricing page] lists 'Detect phishing risks in the browser.'"** The quote is real, but on https://www.dashlane.com/pricing it appears only on the **Omnix Credential Protection** card ($4/user/mo, "Contact Sales"). It is not on the Omnix Password Management card ($8). The pricing FAQ says the same: Credential Protection "features browser-native AI Phishing Detection". As written, a reader would assume the $8 entry plan includes phishing detection. Fix: R1.

## Revision instructions

R1 (blocking). Dashlane STANDOUT FEATURES. Merge the first two bullets so phishing detection is tied to the package that sells it. Replace:
`**Credential Protection:** a $4 per user package flags weak, reused or compromised passwords, even outside SSO.` and `**AI phishing detection:** the [pricing page](https://www.dashlane.com/pricing) lists "Detect phishing risks in the browser."`
with:
`**Credential Protection:** a separate $4 per user package, sold through sales, flags weak, reused or compromised passwords even outside SSO, and its [pricing card](https://www.dashlane.com/pricing) lists "Detect phishing risks in the browser."`
Then fill the freed slot with a verified feature, for example: `**Admin roles and API:** the [security page](https://www.dashlane.com/security) lists role-based access and an API and CLI alongside SSO and SCIM.` (source: dashlane.com/security, "SSO & SCIM ACTIVITY LOGS ROLE-BASED ACCESS API & CLI"). Also change WHO IT'S FOR to: `Security teams that want the vault plus, with the Credential Protection package, credential-risk alerts and phishing warnings in the browser.`

R2 (non-blocking, do it in the same pass). Keeper PRICING. The business pricing page shows "$6.00 user / month billed annually" for Enterprise, but its only buy button is "Request a Quote". research.md takes the −1 sales-only deduction on this basis, so the page should say so. Change to: `Business Starter costs $2 and Business $4 per user per month, billed annually; Enterprise lists $6 but is bought through a quote.` Source: https://www.keepersecurity.com/pricing/business-and-enterprise.html (rendered).

## Needs human input

1. **Rubric wording, "sales-only top tier" (password-managers, Pricing clarity).** Keeper Enterprise publishes $6.00 but is bought only through "Request a Quote". research.md's even-rule note defines the deduction as "any tier above the published plans that is bought only through sales", yet it applies the deduction to a tier that is itself published. Without the −1, Keeper scores 8.6 and passes LastPass (8.5) for #5. I accept the writer's reading (no self-serve purchase means sales-only), which matches the LastPass Business Max test ("price and a Subscribe now button"). Please confirm which reading is meant, and add one clause to rubrics.md.
2. **Rubric wording, "Open source code" (Security evidence).** Keeper publishes Keeper Commander, its admin and vault CLI/SDK, under MIT (github.com/Keeper-Security/Commander). The vault apps are closed. Dashlane's app code is public under CC BY-NC 4.0, which I confirmed and which is not an open source licence. The writer counts only open-licensed vault client or server code, so Keeper gets no point; I accept that. If Commander counted, Keeper would score 8.9 (#5). Please confirm in rubrics.md that the criterion means the password manager's own client or server code.
3. Screenshots for Keeper and Dashlane (`[NEEDS HUMAN INPUT]` markers). Per the brief, these do not block the audit.

## Claim table (non-VERIFIED and noteworthy rows only)

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| D2/draft | "AI phishing detection: the pricing page lists 'Detect phishing risks in the browser.'" | NEEDS_SOURCE (scope) | https://www.dashlane.com/pricing (Credential Protection card only) | n/a | R1 |
| K5 | "Enterprise $6 per user per month, billed annually" | VERIFIED (quote-only purchase not stated) | https://www.keepersecurity.com/pricing/business-and-enterprise.html | n/a | R2 |
| K6 | "Keeper Free is available", "Limited to 1 Mobile Device" and 10 records | VERIFIED | https://www.keepersecurity.com/free-trial-vs-free-version.html ("downgraded to the Keeper Free Version"; "Limited to 10 Records") | n/a | Writer's note confirmed |
| D6 | "Dashlane no longer offers or sells these plans: Dashlane Free" | VERIFIED | support.dashlane.com/.../360001166969 (also lists Advanced and Essentials as retired, so no sub-$4 personal plan remains) | n/a | Writer's note confirmed |
| D7 | Premium "$5.42/month, billed annually" | VERIFIED | https://www.dashlane.com/pricing-personal (rendered) | n/a | The page carries a "65% off personal plans" banner; $5.42 is the only price shown, so this is fine as an as-of figure |

Also verified: Keeper's FedRAMP High/GovRAMP and SOC 2 Type 2/SOC 3 quotes; on-device encryption; Docker on 64-bit Linux, air-gapped and separate tenants; SCIM, AD/LDAP and SAML 2.0 on Enterprise; Forcefield; SIEM requiring ARAM; delegated admin and a free Family plan on Business; Business Starter for 5 to 10 users; Unlimited at $3.58 ($42.99/yr); all eight integrations on the Keeper integrations page. For Dashlane: $8 annual with a 14-day trial; SSO and SCIM on Password Management; patented zero-knowledge architecture; Omnix Enterprise for 50+ users; Confidential SSO in AWS Nitro Enclaves (help article 32877451371154 and /security); exportable logs for ISO 27001 and SOC 2; annual SOC 2 Type II; Azure, Okta and Google Workspace (/sso); Yubico and Slack (pricing page); VPN; passwordless for new users only.

## Rubric application (group c)

- Keeper 8.4: Security 8 (zero-knowledge plus SOC 2/ISO, not open source), Admin 10, Deployment 8 (Self-Managed Keeper), Free and entry 10 (Keeper Free plus $2 Starter), Pricing clarity 6. For Pricing clarity I confirmed by curl that the static HTML has empty `priceMonthly` spans and no price anywhere (−2), and applied −1 for the quote-only Enterprise and −1 for the 5-user minimum. The math checks.
- Dashlane 8.1: Security 8, Admin 10, Deployment 6, Free and entry 6 (no free plan; cheapest is $5.42 personal or $8 business; Credential Protection at $4 is not under $4 and is not a vault plan), Pricing clarity 9. For Pricing clarity: the static HTML price cards show `--`, but the static FAQ text has "costs $8 per user per month", so the paid prices are in static page text and no −2 applies. Only the Omnix Enterprise −1 applies. LastPass's static HTML has no price text anywhere (my curl), so the −2 is applied evenly. **Group b:** please confirm that the LastPass static FAQ has no prices either.
- Ranking #6 and #7 follow from the scores. Both are subject to Needs human input items 1 and 2.

## Absence checks

- Dashlane has no self-hosted vault: **holds.** A site search of dashlane.com and support.dashlane.com finds only the retired self-hosted SSO/SCIM connector, which closed to new setups after Oct 2025, and an AI Advisor model "self-hosted" inside Dashlane's enclave. No vault deployment option exists.
- "Keeper has no free plan": the writer correctly recorded this as not holding, and the page names Keeper Free.

## Audit results (group c)

- 3 Sources ✓ All first-party. The K7 2023 blog row is backup only; the draft cites the current free-version page.
- 4 Product claims ⚠ Dashlane phishing package scope (R1).
- 5 Competitor claims ✓ Neither block makes unsupported comparisons.
- 6 Technical ✓ Nitro Enclaves, SCIM/SAML, Docker and ARAM SIEM are described correctly.
- 7 Outdated ✓ Dashlane Free retirement and Keeper Free both reflect the current pages.
- 8 E-E-A-T ✓ Docs-based and stated as such, with no test claims.
- 9 Intent ✓
- 10 SEO ✓ (lint)
- 11 AEO ✓ Both FAQ answers that mention these tools are accurate.
- 12 GEO ✓ Claims are dated and attributed.
- 13 Entities ✓ "Azure" is Dashlane's own wording for Entra ID; acceptable.
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ⚠ The two Credential Protection and phishing bullets overlap; R1 merges them.
- 18 Listicle and structure ✓ Fields are in order and the scores are internal only (lint).
- 19-21 n/a for the group, except the FAQ ✓.
- 22 Links ✓ (source-check: 0 broken).

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
