VERDICT: REVISE
CYCLE: 2 (group: integrations)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 7). Trust is down from 8 because of two excluded names and a Con that the new source contradicts. It goes back to 8 once R1 to R3 are applied.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro, retry in about 13h. Claims file: gemini-claims-2-integrations.txt)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 4 (VERIFIED 2, NEEDS_SOURCE 0, OUTDATED 1, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Scope: the 3 new `INTEGRATIONS` lines (GitLab, JFrog, Docker Scout) and the fields on the same cards that they touch. All sources were fetched 2026-12-01 and returned 200 with no redirects: docs.gitlab.com/integration/, jfrog.com/integrations/, docs.docker.com/scout/integrations/.

## Blocking issues
1. **JFrog, INTEGRATIONS:** "Docker, npm, Hugging Face…". The problem is **npm**. npm, Inc. and the npm registry belong to GitHub, which is excluded ("GitHub has completed its acquisition of npm", https://github.blog/news-insights/company-news/npm-has-joined-github/). excluded-vendors.md also excludes products a listed company owns. Required fix: R1.
2. **Docker Scout, INTEGRATIONS:** "…JFrog Artifactory, Harbor and Sonatype Nexus". The problem is **Harbor**. goharbor.io describes itself as "a Cloud Native Computing Foundation Graduated project", and CNCF is excluded. This article's research.md already excludes CNCF projects (Falco, OPA). Required fix: R2.
3. **Docker Scout, CONS:** "We found no CI, pull request or IDE integration on its pages." The new line cites docs.docker.com/scout/integrations/, and that page says "The following CI integrations are available: GitHub Actions GitLab Microsoft Azure DevOps Pipelines Circle CI Jenkins". The score is affected too. research.md gives Pipeline 7 with "CI, PR, IDE not found (-3)". Under the rubric ("minus 1 each missing"), Pipeline fit is now 8. Required fix: R3.

## Revision instructions
- **R1, JFrog INTEGRATIONS** (final.md and the index.html `<h4>Integrations</h4>` row). Replace `npm` with `Amazon SageMaker`. The new line reads: "Integrations include Docker, Amazon SageMaker, Hugging Face, NVIDIA, Visual Studio Code, ServiceNow and Google Artifact Registry, per [JFrog's integrations page](https://jfrog.com/integrations/)." Amazon SageMaker is an integration tile on jfrog.com/integrations/ (fetched today). The count stays at 7.
- **R2, Docker Scout INTEGRATIONS** (final.md and index.html). Change it to: "Integrations include Amazon ECR, Azure Container Registry, JFrog Artifactory, Sonatype Nexus, GitLab and Azure DevOps Pipelines, per [Docker Scout docs](https://docs.docker.com/scout/integrations/)." All six names are on that page: the first four under container registries, and GitLab and "Microsoft Azure DevOps Pipelines" under CI integrations. That makes 6 names. Do not add CircleCI or GitHub Actions, because both are excluded.
- **R3, Docker Scout CONS bullet 2 and score:**
  - Change the Con to "We found no pull request or IDE integration on fetched pages." (11 words).
  - Change SCORE BREAKDOWN "Pipeline fit 7" to "Pipeline fit 8".
  - Update the Docker Scout reasoning in research.md (Pipeline 8: CLI, plus CI per docs.docker.com/scout/integrations/; PR and IDE not found, -2).
  - Re-run lint for the total (pipeline weight 15%, so +0.15) and the rank order. Then update the badge, table, `TOOLS` data and index.html if the order changes.

## Needs human input
None.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| I1 | GitLab: "Integrations include Anchore, Prisma Cloud, Checkmarx, Fortify, Mend, Tenable and Veracode" | VERIFIED | https://docs.gitlab.com/integration/ ("integrate GitLab with the following security partners: Anchore Prisma Cloud Checkmarx … Veracode") | skipped | None of the names is excluded (Semgrep, also on that page, was left out correctly). Pass. |
| I2 | JFrog: "Docker, npm, Hugging Face, NVIDIA, Visual Studio Code, ServiceNow and Google Artifact Registry" | VERIFIED on the page; **npm fails the exclusion check** | https://jfrog.com/integrations/ | skipped | R1 |
| I3 | Docker Scout: "Amazon ECR, Azure Container Registry, JFrog Artifactory, Harbor and Sonatype Nexus" | VERIFIED on the page; **Harbor fails the exclusion check** (CNCF) | https://docs.docker.com/scout/integrations/ | skipped | R2 |
| I3b | Docker Scout CON: "We found no CI, pull request or IDE integration on its pages." and Pipeline fit 7 | CONTRADICTED / OUTDATED | https://docs.docker.com/scout/integrations/ (CI integrations listed) | skipped | R3 |

## Audit results
- 3 Source quality ✓: all three sources are official vendor docs, fetched today, with no redirects.
- 4 Product claims ⚠: every name is on its page as an integration of the reviewed product, but the Docker Scout Con and Pipeline score now conflict (R3).
- 5 Competitor claims ✓: no claims about competitors in scope.
- 6 Technical ✓
- 7 Outdated ⚠: the Docker Scout Pipeline score predates the CI listing (R3).
- 8 E-E-A-T ⚠: Trust is 7 until R1 to R3 are applied.
- 9 to 12 Intent / SEO / AEO / GEO ✓: the lines are short and the entities are named exactly.
- 13 Entity ✓: names match the vendor labels ("Visual Studio Code", "Sonatype Nexus").
- 14 to 17 Fluff, directness, human writing, repetition ✓
- 18 Listicle and page structure ⚠:
  - Format and anchors pass: "Integrations include …" with 7, 7 and 5 names (6 after R2). The anchors "GitLab's integrations docs", "JFrog's integrations page" and "Docker Scout docs" are 3 words each.
  - Excluded-vendor check fails for npm and Harbor.
- 19 to 21 Intro / conclusion / FAQ: out of scope.
- 22 Links ✓:
  - The index.html Integrations rows match final.md word for word.
  - Citations [3], [6] and [14] resolve to the same URLs as final.md.
  - Update the index.html rows to match R1 and R2.

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
