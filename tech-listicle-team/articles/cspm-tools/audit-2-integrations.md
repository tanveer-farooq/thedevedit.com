VERDICT: REVISE
CYCLE: 2 (group: integrations)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8). Unchanged from cycle 1.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro. Claims file: ../siem-tools/gemini-claims-2-integrations.txt, claim I9)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 1 (VERIFIED 0, NEEDS_SOURCE 1, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Scope: only the new Datadog Cloud Security `INTEGRATIONS` line in diff-2.txt and its row in cspm-tools/index.html. I fetched the source myself during this session (2026-12-01 23:48 to 2026-12-02).

## Blocking issues
1. **Datadog Cloud Security card, INTEGRATIONS:** "…per [Datadog's setup docs](https://docs.datadoghq.com/security/cloud_security_management/setup/csm_enterprise/)". The cited URL is a redirect stub. The page is 262 bytes, with `<meta name=robots content="noindex">`, a JS redirect plus a meta refresh, and a canonical pointing to https://docs.datadoghq.com/security/cloud_security_management/setup/. Fix: R1.
2. **Same line:** "…and AWS Fargate". On the setup page, Fargate appears only as a "Further reading" link titled "AWS Fargate Configuration Guide for Datadog Security". The page does not present Fargate as a Cloud Security integration. In Datadog's docs navigation, the Fargate setup sits under Workload Protection, which is outside the DevSecOps Pro and CSPM scope this card reviews. Fix: R1.

## Revision instructions
R1. final.md, Datadog card (line 224), the matching index.html row, **and** the Sources list entry `src-8` in cspm-tools/index.html. Replace the line with:
`- **INTEGRATIONS:** Integrations include AWS, Azure, Google Cloud and AWS CloudTrail, per [Datadog's setup docs](https://docs.datadoghq.com/security/cloud_security_management/setup/).`
Source (same page, body): "Agentless Scanning provides the broadest coverage across your AWS, Azure, and Google Cloud infrastructure" and "Maximize the benefits of Cloud Security Identity Risks with AWS CloudTrail Logs." That leaves 4 names, which meets the minimum. Do not add OCI, even though the page's "Deploy using cloud integrations" section names it, because Oracle is excluded.

R2 (note only). lint.md's "9 items" warnings for Powerpipe and AWS Security Hub are on lines outside this diff, so they are out of scope. The counter overcounts by 1 because it does not strip the ", per [source]" clause (`scripts/lint-draft.mjs:205`).

## Needs human input
None.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| I9 Datadog Cloud Security | "Integrations include AWS, Azure, Google Cloud, AWS CloudTrail and AWS Fargate" | NEEDS_SOURCE (Fargate not presented as an integration; cited URL is a redirect stub) | https://docs.datadoghq.com/security/cloud_security_management/setup/ | skipped | R1. AWS, Azure, Google Cloud and AWS CloudTrail are verified in the page body. All names are excluded-vendor clean. |

## Audit results
- 3 Source quality: ⚠ The source is official Datadog docs, but the cited URL redirects (R1).
- 4 Product claims: ✗ Fargate is out of scope (R1).
- 5 Competitor claims: not applicable.
- 6 to 7 Technical accuracy and currency: ⚠ The csm_enterprise setup page has been retired and now redirects to /setup/.
- 8 E-E-A-T: ✓
- 9 to 13 Intent, SEO, AEO, GEO, entities: ✓
- 14 to 17 Fluff, directness, human writing, repetition: ✓
- 18 Listicle/structure (1.4): ✓ The pattern is "Integrations include …", the line names 5 names now and 4 after R1, and the anchor is 3 words.
- Contradiction check: ✓ The Cons line "We found no named ticketing integrations in its docs" does not conflict with a line naming cloud integrations only.
- HTML parity: ✓ The row text matches final.md, and [8] resolves to src-8, which points to the same csm_enterprise URL. Both must change with R1.
- 19 to 21 Intro, conclusion, FAQ: not in scope.
- 22 Links: ✗ The link is a redirect stub (R1).

## Previous instructions check
Not applicable. This line is new in cycle 2.

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
