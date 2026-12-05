VERDICT: REVISE
CYCLE: 2 (group: integrations)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 7). Trust is down because the CrowdStrike line presents covered clouds as integrations, and a quote on the same card is stale. It goes back to 8 after R1 and R2.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro. Claims file: ../devops-security-tools/gemini-claims-2-integrations.txt)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 3 (VERIFIED 1, NEEDS_SOURCE 0, OUTDATED 1, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Scope: the 2 new `INTEGRATIONS` lines (Google SCC, CrowdStrike Falcon Cloud Security). Both sources were fetched 2026-12-01 and returned 200 with no redirects.

## Blocking issues
1. **CrowdStrike Falcon Cloud Security, INTEGRATIONS:** "Integrations include AWS, Azure, GCP and Kubernetes, per CrowdStrike's product page."
   - The product page fetched today never uses the word "integration".
   - It presents AWS, Azure and GCP as clouds it protects ("Build on AWS, secure with CrowdStrike"; "real-time multicloud CDR across AWS, Azure, GCP, and K8s"), not as integrations.
   - The line repeats the Multicloud CDR standout bullet, which breaks the "say it once" rule.
   - Kubernetes is a CNCF project. See the note to the lead.
   - Required fix: R1.
2. **Same card, STANDOUT FEATURES (unchanged line, found while checking this source):** "real-time multicloud CDR across AWS, Azure, Google Cloud, and Kubernetes." That quote is no longer on the page. Today the page reads "Falcon Cloud Security delivers the only real-time multicloud CDR across AWS, Azure, GCP, and K8s." Required fix: R2.

## Revision instructions
- **R1, CrowdStrike INTEGRATIONS** (final.md and the index.html row with citation [11]). Choose one option.
  - **Option A (preferred):** source at least 4 allowed integration names from an official CrowdStrike page fetched today that is specific to Falcon Cloud Security.
    - Lead to check: a web search snippet says the Falcon Cloud Security data sheet (https://www.crowdstrike.com/content/dam/crowdstrike/marketing/en-us/documents/pdfs/data-sheets/crowdstrike-falcon-cloud-security-data-sheet.pdf, 200 today) names "ServiceNow, Jira, Azure DevOps, and GitHub". I could not extract the PDF text, so this is unverified. GitHub is excluded, which would leave 3 names.
    - If you use Option A, apply the rubric afterwards. A ticketing or remediation integration meets the "governance or remediation workflow" item, so Admin goes from 7 to 8. Keep or replace the Con "We found no SIEM export details" depending on what the source shows. Then re-run lint for the total and rank.
  - **Option B (no rescoring):** "**INTEGRATIONS:** We found no named third-party integrations on [CrowdStrike's product page](https://www.crowdstrike.com/en-us/platform/cloud-security/); it covers AWS, Azure and GCP." This is accurate and matches the Cons and Admin 7. It breaks the 4 to 8 names rule, so add a `[STRUCTURE NOTE]`. The page already has a precedent: the Upwind row lists 3 cloud partners.
- **R2, CrowdStrike Multicloud CDR bullet:** change it to `- **Multicloud CDR:** ["real-time multicloud CDR across AWS, Azure, GCP, and K8s."](https://www.crowdstrike.com/en-us/platform/cloud-security/)`. The source is the same page, fetched 2026-12-01. Update index.html to match.

## Needs human input
None for this verdict. A policy question goes to the lead in the hand-back: whether CNCF and Linux Foundation projects such as Kubernetes are excluded.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| I4 | SCC: "Integrations include Cortex XSOAR, Jira, ServiceNow and Splunk" | VERIFIED | https://docs.cloud.google.com/security-command-center/docs/how-to-configure-scc-splunk (nav section "Integrate with other products: … Cortex XSOAR … Jira … ServiceNow … Splunk") | skipped | Pass. Elastic, QRadar (IBM) and Snyk, which are on that list, were left out correctly. The line matches Admin 8 (SIEM export and remediation workflow, per audit-1-b). |
| I5 | CrowdStrike: "Integrations include AWS, Azure, GCP and Kubernetes" | CONTRADICTED (these are clouds covered, not integrations) | https://www.crowdstrike.com/en-us/platform/cloud-security/ | skipped | R1 |
| I5b | CrowdStrike feature quote "across AWS, Azure, Google Cloud, and Kubernetes." | OUTDATED | same page, now "AWS, Azure, GCP, and K8s" | skipped | R2 |

## Audit results
- 3 Source quality ⚠: SCC is cited to the Splunk how-to page, and its body covers Splunk only. The other three names come from that page's "Integrate with other products" navigation. That is acceptable, though a hub page would be stronger.
- 4 Product claims ✗: the CrowdStrike line is wrong (R1).
- 5 Competitor claims ✓
- 6 Technical ✓
- 7 Outdated ✗: the stale quote (R2).
- 8 E-E-A-T ⚠: Trust is 7.
- 9 to 12 Intent / SEO / AEO / GEO ✓
- 13 Entity ⚠: the card says both "Google Cloud" and "GCP". R2 follows the page's current wording.
- 14 to 16 Fluff, directness, human writing ✓
- 17 Repetition ✗: the CrowdStrike line repeats the CDR bullet (R1).
- 18 Listicle and page structure:
  - SCC ✓: 4 names, anchor "SCC integration docs" (3 words).
  - CrowdStrike ✗: see R1.
- 19 to 21: out of scope.
- 22 Links ✓: the index.html rows match final.md. Citations [2] and [11] resolve to the same URLs.

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
