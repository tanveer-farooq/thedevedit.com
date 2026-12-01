# Plan: devops-security-tools (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Security coverage · Pipeline fit · Deployment options · Free and entry · Pricing clarity · Admin and compliance.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | gitlab | GitLab | Gl | Best all-in-one pipeline scanning | Security coverage 10 · Pipeline fit 9 · Deployment options 10 · Free and entry 10 · Pricing clarity 8 · Admin and compliance 8 (9.3) | G1–G3 |
| 2 | jfrog | JFrog | JF | Best for artifact and binary scanning | Security coverage 9 · Pipeline fit 10 · Deployment options 10 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 9 (9.0) | J1 |
| 3 | doppler | Doppler | Do | Best for syncing secrets to CI/CD | Security coverage 5 · Pipeline fit 8 · Deployment options 10 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 9 (7.9) | D1–D2 |
| 4 | infisical | Infisical | In | Best open source secrets platform | Security coverage 5 · Pipeline fit 8 · Deployment options 10 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 9 (7.9) | I1–I3 |
| 5 | gitguardian | GitGuardian | GG | Best for secret leak detection | Security coverage 6 · Pipeline fit 9 · Deployment options 10 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 8 (7.8) | GG1–GG2 |
| 6 | docker-scout | Docker Scout | DS | Best for container image checks | Security coverage 5 · Pipeline fit 7 · Deployment options 7 · Free and entry 10 · Pricing clarity 10 · Admin and compliance 9 (7.6) | DS1–DS2 |
| 7 | amazon-inspector | Amazon Inspector | AI | Best for AWS workload scanning | Security coverage 8 · Pipeline fit 7 · Deployment options 7 · Free and entry 8 · Pricing clarity 10 · Admin and compliance 6 (7.6) | A1–A2 |

## Group split
- **A (#1–#3):** GitLab, Doppler, JFrog → reviews-a.md
- **B (#4–#5):** GitGuardian, Infisical → reviews-b.md
- **C (#6–#7):** Docker Scout, Amazon Inspector → reviews-c.md

## Notes for writers
- Refetch every source today before quoting (brief rule 12). JFrog docs URL redirects to https://docs-redirect.jfrog.com/...; follow it for integrations (Frogbot, IDE, CLI) if needed, but scores stay as scored unless the lead re-scores.
- Never name GitHub (incl. GitHub Actions, Dependabot), Terraform/HashiCorp, Snyk, Sonar, Aqua/Trivy, Semgrep, Wiz, Cloudflare, Elastic, PagerDuty, CircleCI, Buildkite. Don't link github.com.
- GitLab tier placement for each scanner was not readable today: don't state which tier has DAST/IaC/SCA; say Ultimate holds "enterprise-grade scanning".
- Missing rubric elements are "we found no … on its pages", never "it can't".


## Revision 1 (2026-11-15)
Re-ranked after audit 1: JFrog 9.0 (#2), Doppler 7.9 (#3), Infisical 7.9 (#4, tie broken on admin then name A-Z), GitGuardian 7.8 (#5). Group split above reflects the original drafting groups.