VERDICT: REVISE
CYCLE: 2 (group: integrations)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 7). Trust is down because the card now contradicts its own Integrations score. It goes back to 8 after R1.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro. Claims file: ../devops-security-tools/gemini-claims-2-integrations.txt)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 2 (VERIFIED 1, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Scope: the new Optro AI Governance `INTEGRATIONS` line. The source, https://optro.ai/integrations, was fetched 2026-12-01 and returned 200 with no redirect.

## Blocking issues
1. **Optro AI Governance, SCORE BREAKDOWN "Integrations 6"** conflicts with the new line.
   - The rubric in research.md reads: "10 = 4 or more named integrations from allowed vendors on official pages … 6 = none named". research.md line 68 says "Integrations 6: none named".
   - The card now names 8 allowed integrations from an official Optro page. By the rubric, the score is 10.
   - Required fix: R1.

## Revision instructions
- **R1, Optro score:**
  - Change SCORE BREAKDOWN "Integrations 6" to "Integrations 10".
  - Update research.md line 68 to "Integrations 10: Power BI, Tableau, Workday, Jira, ServiceNow, Azure DevOps, Microsoft Teams, Slack listed platform-wide on optro.ai/integrations (fetched 2026-12-01); none on the AI governance page".
  - Re-run lint for the total (weight 10%, so +0.4) and the rank. Update the badge, table, quick picks, `TOOLS` data and index.html if the order changes.
- **R2, Optro INTEGRATIONS wording (scope).** The integrations page covers the whole Optro platform. AI Governance appears there only as one product in the navigation, and nothing ties these integrations to it. Change the line to: "Integrations include Power BI, Tableau, Workday, Jira, ServiceNow, Azure DevOps, Microsoft Teams and Slack, listed platform-wide on [Optro's integrations page](https://optro.ai/integrations)." The anchor stays at 3 words.
- **R3, Optro CONS bullet 1.** "No integrations named on the product page" now reads as if it contradicts the line above it. Change it to "Integrations are listed platform-wide, not on the AI governance page." (11 words; source https://optro.ai/product/ai-governance plus /integrations.)
- Apply R2 and R3 to index.html too (the row with citation [11] and the Cons list).

## Needs human input
None. If the lead rules that the rubric counts only integrations named for the AI governance product, keep Integrations 6 and drop R1. R2 and R3 still apply.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| I6 | "Integrations include Power BI, Tableau, Workday, Jira, ServiceNow, Azure DevOps, Microsoft Teams and Slack" | VERIFIED (platform scope) | https://optro.ai/integrations ("BI tools like Power BI and Tableau"; "platforms like Oracle NetSuite, Workday"; "Jira, ServiceNow, and Azure DevOps"; "Microsoft Teams, Slack, Google Drive") | skipped | Pass on the names. Oracle NetSuite was left out correctly (Oracle is excluded). R2 sets the scope. |
| I6b | SCORE "Integrations 6" | CONTRADICTED by the rubric plus I6 | research.md rubric row "Integrations" | skipped | R1 |

## Audit results
- 3 Source quality ✓: an official Optro page, fetched today.
- 4 Product claims ⚠: the integrations are platform-wide, not specific to AI Governance (R2).
- 5 to 7 Competitor, technical, outdated ✓
- 8 E-E-A-T ⚠: Trust is 7 until R1.
- 9 to 12 Intent / SEO / AEO / GEO ✓
- 13 Entity ✓
- 14 to 16 Fluff, directness, human writing ✓
- 17 Repetition ⚠: the Con and the Integrations line clash (R3).
- 18 Listicle and page structure ✓ on format: 8 names, which is within 4 to 8, and an anchor of 3 words. The lint warning "INTEGRATIONS names 9 items" is a false count. I counted 8 by hand, so it is not blocking.
- 19 to 21: out of scope.
- 22 Links ✓: the index.html row matches final.md, and [11] resolves to https://optro.ai/integrations.

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
