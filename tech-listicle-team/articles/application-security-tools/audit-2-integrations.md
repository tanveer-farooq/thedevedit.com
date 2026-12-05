VERDICT: REVISE
CYCLE: 2 (group: integrations)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 7). Trust is down because of an excluded vendor and a score the new source contradicts. It goes back to 8 after R1 and R2.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro. Claims file: ../devops-security-tools/gemini-claims-2-integrations.txt)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 2 (VERIFIED 1, NEEDS_SOURCE 0, OUTDATED 1, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Scope: the new Checkmarx One `INTEGRATIONS` line. The source, https://checkmarx.com/integrations/, was fetched 2026-12-01 and returned 200 after 1 redirect to https://checkmarx.com/why-checkmarx/integrations/.

## Blocking issues
1. **Checkmarx One, INTEGRATIONS:** "…AWS CodeBuild, SonarQube, Jira and Slack". The problem is **SonarQube**, a product of Sonar (sonarsource.com), which is excluded. The brief and research.md also list SonarQube as a vendor to drop. Required fix: R1.
2. **Checkmarx One, SCORE BREAKDOWN "Remediation workflow 6".**
   - The rubric reads: "Automated fixes, pull request or IDE feedback, CI/CD integration. 10 = all three, minus 2 each missing".
   - Cycle 1 gave 6 because only automated fixes were found, on the pricing page.
   - The page now cited lists the other two:
     - CI/CD integrations: "Trigger customized automated scans as pipeline steps", including Jenkins, Azure DevOps and AWS CodeBuild.
     - PR and IDE feedback: "automate scans on every push or pull request. Block PRs based on severity" and "Bring security insights directly into your developers' IDE of choice".
   - By the rubric, the score is 10. Required fix: R2.

## Revision instructions
- **R1, Checkmarx INTEGRATIONS** (final.md and index.html, citation [4]). Change it to: "Integrations include Jenkins, Azure DevOps, Bitbucket, GitLab, AWS CodeBuild, Microsoft Teams, Jira and Slack, per [Checkmarx's integrations page](https://checkmarx.com/why-checkmarx/integrations/)."
  - Microsoft Teams is listed there under "Collaboration". The count stays at 8.
  - Point the URL in both final.md and the index.html Sources entry [4] to the final URL, so the source no longer redirects.
  - Do not use TeamCity, IntelliJ or JetBrains (JetBrains is excluded), Red Hat Quay, CircleCI, or any GitHub product.
- **R2, Checkmarx score:**
  - Change "Remediation workflow 6" to "Remediation workflow 10".
  - Update research.md line 69 to read: Remediation 10: Remediation Assist on the pricing page; CI/CD, pull request and IDE integrations on checkmarx.com/why-checkmarx/integrations/, fetched 2026-12-01.
  - Re-run lint for the total (weight 10%, so +0.4) and the rank. Update the badge, table, `TOOLS` data and index.html if the order changes.

## Needs human input
None.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| I7 | "Integrations include Jenkins, Azure DevOps, Bitbucket, GitLab, AWS CodeBuild, SonarQube, Jira and Slack" | VERIFIED on the page; **SonarQube fails the exclusion check** | https://checkmarx.com/why-checkmarx/integrations/ | skipped | R1 |
| I7b | SCORE "Remediation workflow 6" | OUTDATED (the new source shows CI/CD and PR/IDE) | same page | skipped | R2 |

## Audit results
- 3 Source quality ⚠: an official page, but the cited URL redirects (R1).
- 4 Product claims ✓: the names are presented as Checkmarx One integrations.
- 5 to 6 Competitor, technical ✓
- 7 Outdated ⚠: the remediation score (R2).
- 8 E-E-A-T ⚠: Trust is 7.
- 9 to 12 Intent / SEO / AEO / GEO ✓
- 13 Entity ✓
- 14 to 17 Fluff, directness, human writing, repetition ✓: no clash with the Cons (pricing, trial, SSO and audit logs).
- 18 Listicle and page structure:
  - Format ✓: 8 names and an anchor of 3 words. The lint warning "INTEGRATIONS names 9 items" is a false count. I counted 8 by hand, so it is not blocking.
  - Excluded-vendor check ✗: SonarQube.
- 19 to 21: out of scope.
- 22 Links ⚠: the index.html row matches final.md, and [4] resolves to the same URL, but that URL redirects (R1).

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
