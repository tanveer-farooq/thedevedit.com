VERDICT: REVISE

# Audit 1, group a (tools #1-#3, dek, short answer, quick picks, table, FAQ, E-E-A-T, intent) - 2026-11-15

Lint: 0 FAIL, 4 WARN (Datadog 176 words, minor). source-check: 0 broken; PARTIALs on MD2/PR1 resolved by MD2a/PR1a refetch. Excluded vendors: none named in scope (GitHub/OCI correctly omitted). Defender and Datadog math correct as scored. Intent and E-E-A-T (docs-based disclosure, no hands-on claim, house byline, noindex) OK.

## Issues
1. Prowler Workflow and admin scored 7 ("no ticketing, SIEM export ... found"), but the cached prowler.com/pricing page names Jira ("a group of findings in a single ticket"), "AWS Security Lake (Parquet) and custom SIEM integration" and SAML SSO. Only automated remediation is missing -> 9. New total 2.7+2+1+1.5+0.9+1.35 = 9.45 -> 9.5.
2. Datadog Posture coverage 8 says Kubernetes posture not found, but the pricing page lists "Kubernetes Security Posture Management (KSPM)" (and the card's own pro says so). Only IaC missing -> 9. New total 2.7+1.6+0.6+1.2+0.8+0.9 = 7.8. Ranking unchanged (#3 above Security Hub 7.45).

## Fixes (find -> replace)
- `Prowler is the top scorer on our rubric (9.2/10).` -> `Prowler is the top scorer on our rubric (9.5/10).`
- `| Yes (Prowler Cloud) | 9.2 |` -> `| Yes (Prowler Cloud) | 9.5 |`
- `**Best open source CSPM** · **9.2 /10**` -> `**Best open source CSPM** · **9.5 /10**`
- `Pricing clarity 9 · Workflow and admin 7` -> `Pricing clarity 9 · Workflow and admin 9`
- `Prowler scores highest on our rubric at 9.2/10.` -> `Prowler scores highest on our rubric at 9.5/10.`
- `- **INTEGRATIONS:** Integrations include Jira, Slack, Power BI and email, with SAML SSO through Okta and Entra ID,` -> `- **INTEGRATIONS:** Integrations include Jira, Slack, Power BI, email and custom SIEM export, with SAML SSO through Okta and Entra ID,`
- `| Cloud | Not documented | 7.5 | [Visit ↗](https://www.datadoghq.com` -> `| Cloud | Not documented | 7.8 | [Visit ↗](https://www.datadoghq.com`
- `**Best for Datadog monitoring users** · **7.5 /10**` -> `**Best for Datadog monitoring users** · **7.8 /10**`
- `Posture coverage 8 · Cloud coverage 8 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Workflow and admin 6` -> `Posture coverage 9 · Cloud coverage 8 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Workflow and admin 6`

Also update research.md score rows (Prowler 9.45/9.5, Datadog 7.80/7.8) to match.
