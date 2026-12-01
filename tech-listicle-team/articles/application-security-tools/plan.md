# Plan: application-security-tools (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Scan coverage · Deployment options · Free and entry · Pricing clarity · Admin and compliance · Remediation workflow.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | gitlab | GitLab | GL | Best all-in-one DevSecOps platform | Scan coverage 9 · Deployment options 10 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 6 · Remediation workflow 6 (8.6) | G1 |
| 2 | deepsource | DeepSource | DS | Best code scanning with autofix | Scan coverage 6 · Deployment options 10 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 8 · Remediation workflow 8 (8.2) | D1 |
| 3 | checkmarx | Checkmarx One | Cx | Best enterprise scan coverage | Scan coverage 10 · Deployment options 10 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 4 · Remediation workflow 6 (7.7) | C1 |
| 4 | gitguardian | GitGuardian | GG | Best secrets detection | Scan coverage 4 · Deployment options 10 · Free and entry 8 · Pricing clarity 7 · Admin and compliance 10 · Remediation workflow 8 (7.3) | GG1 |
| 5 | mend | Mend.io | Me | Best per-developer SAST and SCA | Scan coverage 8 · Deployment options 7 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 4 · Remediation workflow 8 (7.3) | M1 |
| 6 | stackhawk | StackHawk | SH | Best testing inside coding agents | Scan coverage 5 · Deployment options 7 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 8 · Remediation workflow 10 (7.2) | SH1 |
| 7 | detectify | Detectify | De | Best external web and API scanning | Scan coverage 5 · Deployment options 7 · Free and entry 10 · Pricing clarity 8 · Admin and compliance 8 · Remediation workflow 6 (7.1) | DT1 |

## Group split
- **A (#1-#3):** GitLab, DeepSource, Checkmarx One -> reviews-a.md
- **B (#4-#5):** Detectify, Mend.io -> reviews-b.md
- **C (#6-#7):** GitGuardian, StackHawk -> reviews-c.md

## Notes for writers
- Refetch every source today before quoting. Integrations not sourced yet: fetch each integrations page; allowed names only.
- Never write "GitHub" except "GitHub Copilot"; StackHawk's "Copilot" is GitHub Copilot (allowed). Mend: name GitLab, Bitbucket, Azure only. PagerDuty, Sentry, Elastic, Cloudflare, Atlassian-alternatives check: PagerDuty, Sentry, Elastic, Cloudflare are excluded; Jira (Atlassian) and Slack are allowed.
- Missing rubric elements are "we found no ... on its pricing page", never "it can't".
- Detectify prices are in EUR; keep €.


## Revision 1 re-rank
Audit 1 rescored Checkmarx, Mend.io, GitGuardian, StackHawk. GitGuardian and Mend.io tie at 7.25; GitGuardian ranks #4 on admin and compliance (10 vs 4). Group split above is historical.
