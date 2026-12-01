VERDICT: REVISE

# Audit 1-a: application-security-tools, tools #1-#3 (GitLab, DeepSource, Checkmarx One) + dek, short answer, quick picks, table, FAQ, E-E-A-T, intent, 2026-11-15

**Lint:** 0 FAIL, 3 WARN. "ultimate" x5 is GitLab's literal tier name (fine). Checkmarx 159-word and GitGuardian integrations WARNs are soft; GitGuardian is out of this scope.
**Source check:** 0 broken links; the only PARTIAL (SH2) is StackHawk, out of scope.
**Sources:** cache pages fetched 2026-11-15 for about.gitlab.com/pricing, deepsource.com/pricing, checkmarx.com/pricing. All quotes in scope found verbatim.
**Exclusions:** GitLab, DeepSource (page says "DeepSource has joined Harness"), Checkmarx: none of them or Harness are in excluded-vendors.md. Clean.
**Rubric math:** GitLab 8.55 -> 8.6 OK; DeepSource 8.15 -> 8.2 OK; Checkmarx 7.45 -> 7.5 as written, but see issue 1.
**Intent / E-E-A-T:** commercial investigation is met (table, quick picks, method, no-hands-on disclosure, house byline). Fine.

## Issues
1. Checkmarx remediation is scored 4 (the floor, meaning nothing found), but the pricing page lists "Remediation Assist: Generate fixes for your team to review," and the card's own pro says "Professional adds AI-assisted remediation." Automated fixes are present, so the score is 6. New total 7.65 -> 7.7. Ranking unchanged.
2. GitLab "Self-Managed option on all plans" / "available on all tiers" is stronger than the page, which never says that directly. Soften it to what the FAQ says.

## Fixes (find -> replace)
- `| Quote per package | No | Cloud + self-hosted | Not documented | 7.5 |` -> `| Quote per package | No | Cloud + self-hosted | Not documented | 7.7 |`
- `**Best enterprise scan coverage** · **7.5 /10**` -> `**Best enterprise scan coverage** · **7.7 /10**`
- `Admin and compliance 4 · Remediation workflow 4` -> `Admin and compliance 4 · Remediation workflow 6`
- `and offers a Self-Managed option on all plans.` -> `and offers a Self-Managed edition you run on your own infrastructure.`
- `  - Self-Managed is available on all tiers.` -> `  - Self-Managed runs on-prem or in your own cloud.`
