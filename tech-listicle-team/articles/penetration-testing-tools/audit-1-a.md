VERDICT: REVISE

# Audit 1-A: penetration-testing-tools (2026-11-15), scope: dek, short answer, quick picks, how-we-evaluated, table, #1 Burp Suite, #2 ZAP, #3 ProjectDiscovery, FAQ, E-E-A-T, intent

Lint: 0 FAIL, 9 WARN (word counts/integration counts only). Source-check: 11 URLs OK, 25/25 + 21/21 quotes OK. Excluded vendors: none named (PortSwigger, ZAP/Checkmarx, ProjectDiscovery not listed; Snyk appears only on Burp's page, not in article). Rubric math checks for Burp 8.45->8.5 and ZAP 7.60->7.6. Burp and ZAP claims match cached pages (Bitbucket Pipelines, Okta, Entra ID, Vault, ServiceNow, RBAC, audit trails, SAML SSO, self-hosted, $499, BApp store; ZAP Docker/YAML/OpenAPI/GraphQL quotes). Dek, short answer, quick picks, FAQ, E-E-A-T block and intent are fine.

## Problems (all ProjectDiscovery, cached https://projectdiscovery.io/pricing)
1. Price error: page says Pay as you go "$200 per seat / month" monthly; annual is "$2,100 ... per seat per year" (save 12.5%). Draft says "$200 per seat/month billed yearly" - wrong.
2. Scores understated vs today's page: page lists "Autonomous app and API pentesting" and "Attack surface discovery" (coverage: web, API, discovery = 3 present -> 8, not 6); "Security data APIs" / "API access" (automation: one -> 6, not 4); "Every action an agent takes is logged: queryable, filterable, and exportable to your SIEM" (audit trail present -> team 8: SSO, on-prem, audit; no RBAC or compliance checks). New total 8*0.3+6*0.15+10*0.2+9*0.15+8*0.2 = 8.25 -> 8.3. ProjectDiscovery moves to #2, ZAP to #3. Con "no RBAC or audit trail" is contradicted.

## Fixes (exact find -> replace)
- `| #3 \`PD\` ProjectDiscovery | Template-based scanning | Pay as you go $200/seat/mo; Enterprise custom | Yes (limited one-time usage) | Cloud; Enterprise on-prem or VPC | Yes (Enterprise) | 7.2 |` -> `| #2 \`PD\` ProjectDiscovery | Template-based scanning | Pay as you go $200/seat/mo; Enterprise custom | Yes (limited one-time usage) | Cloud; Enterprise on-prem or VPC | Yes (Enterprise) | 8.3 |`
- `| #2 \`ZA\` ZAP |` -> `| #3 \`ZA\` ZAP |` (then swap the two rows so the table follows ranking)
- `**Best for template-based scanning** · **7.2 /10**` -> `**Best for template-based scanning** · **8.3 /10**`
- `[Pay as you go is $200 per seat/month billed yearly](https://projectdiscovery.io/pricing)` -> `[Pay as you go is $200 per seat/month, or $2,100 per seat/year billed annually](https://projectdiscovery.io/pricing)`
- `  - We found no RBAC or audit trail in its docs.` -> `  - We found no RBAC or compliance checks on its pricing page.`
- `- **SCORE BREAKDOWN:** Testing coverage 6 · Automation 4 · Free and entry 10 · Pricing clarity 9 · Team and admin 7` -> `- **SCORE BREAKDOWN:** Testing coverage 8 · Automation 6 · Free and entry 10 · Pricing clarity 9 · Team and admin 8`
- `  - **Shared memory:** Pay as you go adds shared memory for up to 5 seats.` -> `  - **Agent logs:** ["Every action an agent takes is logged"](https://projectdiscovery.io/pricing), exportable to your SIEM.`
- Lead action (structural, not find/replace): swap review blocks so ProjectDiscovery is `#2` and ZAP is `#3`; update jump_to_tool order; update research.md score sheet row to 8 · 6 · 10 · 9 · 8 · 8.25 · 8.3 and its per-criterion reasoning.
