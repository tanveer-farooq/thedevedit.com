VERDICT: PASS

# Audit 1-a: dast-tools (2026-11-15), scope #1-#3, dek, short answer, quick picks, table, FAQ, E-E-A-T, intent

Lint: 0 FAIL, 8 WARN (none blocking). source-check: 15 URLs OK; B2 "250+ authors" is in cache as "250+ BApp authors" (not used in final.md).

## Verified against cache fetched 2026-11-15
- Burp Suite: Postman/OpenAPI/SOAP/GraphQL quote, Basic/Bearer/API key/OAuth, "gate merges by severity", Helm, "Air-gapped supported", SAML SSO, RBAC, audit-trail quote, all 10 named integrations (portswigger.net/burp/dast); $499 with no term (burp/pro); Community free. OK.
- Pentest-Tools.com: session-auth quote, VPN Agent quote, OpenAPI fuzzing, GraphQL endpoint discovery, scheduling (website-scanner); AppScan $140/mo 5 assets, REST+GraphQL, 2FA in Free, Jira/Slack/Teams/Vanta/AWS, US or EU hosting from Aug 4 2026 (pricing). OK.
- Beagle Security: $99 (billed $1188 annual), $299 (billed $3588 annually), "1 lite test/month", GraphQL on Advanced, SSO on Enterprise (pricing); scheduling quote, Jira/Azure Boards/Slack/Postman/Zapier (homepage). OK.
- Excluded vendors: none present. GitHub, CircleCI, TeamCity (JetBrains), Snyk, Qualys-as-integration omitted from Burp list; Qualys/Bright Security/Escape named only as non-qualifying candidates and are not on the list.
- Rubric math: Burp 9.2, Pentest-Tools 9.05 -> 9.1, Beagle 7.65 -> 7.7. Sub-scores match research.md rationale.
- Short answer, quick picks, table rows #1-#3, FAQ answers: consistent with sources and scores; nothing stronger than sources.
- E-E-A-T: method disclosed (docs-only, no hands-on, date), affiliate/ranking disclosure present, house byline. Intent (commercial investigation) served by table + picks.

## Optional fixes (within caps)
- `meta_description: "The 7 best DAST tools for web app and API security in 2026, scored from vendor docs on scan coverage, deployment, pricing and admin controls. Prices checked Nov 15, 2026."` -> `meta_description: "The 7 best DAST tools for web app and API security in 2026, scored from vendor docs on scan coverage, deployment, pricing and admin controls."`
- `Integrations include Jenkins, GitLab CI, Azure DevOps, Bitbucket Pipelines, Jira, ServiceNow, Azure Boards, Okta, Microsoft Entra ID and HashiCorp Vault, per` -> `Integrations include Jenkins, GitLab CI, Azure DevOps, Jira, ServiceNow, Okta and HashiCorp Vault, per`
