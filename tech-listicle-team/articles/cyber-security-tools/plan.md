# Plan: cyber-security-tools (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Core capability · Deployment options · Free and entry · Pricing clarity · Admin and compliance.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | wazuh | Wazuh | Wa | Best open source SIEM and XDR | Core capability 9 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 9 (8.7) | W1–W3 |
| 2 | bitwarden | Bitwarden | Bw | Best for team password management | Core capability 8 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 8 (8.5) | B1 |
| 3 | defender-business | Microsoft Defender for Business | MD | Best for Microsoft 365 shops | Core capability 10 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 5 (8.0) | D1–D2 |
| 4 | crowdstrike | CrowdStrike Falcon | CS | Best for endpoint protection | Core capability 8 · Deployment options 6 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 5 (7.1) | C1 |
| 5 | okta | Okta | Ok | Best for workforce SSO and MFA | Core capability 7 · Deployment options 6 · Free and entry 10 · Pricing clarity 7 · Admin and compliance 6 (7.1) | O1 |
| 6 | nessus | Tenable Nessus | Ne | Best for vulnerability scanning | Core capability 7 · Deployment options 6 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 6 (7.1) | N1–N3 |
| 7 | burp-suite | Burp Suite | Bu | Best for web app pentesting | Core capability 6 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 5 (6.4) | P1–P2 |

## Group split
- **A (#1–#3):** Microsoft Defender for Business, Bitwarden, Wazuh → reviews-a.md
- **B (#4–#5):** CrowdStrike Falcon, Okta → reviews-b.md
- **C (#6–#7):** Tenable Nessus, Burp Suite → reviews-c.md

## Notes for writers
- Refetch every source today before quoting. SentinelOne was rate-limited (HTTP 429) and is not on the page.
- Admin and compliance scores are low because the pages fetched did not show RBAC, audit logs or SOC 2 for most tools. If a trust page fetched today documents them, correct the score, recompute, and tell the lead (ranks may move).
- Integrations are not sourced yet. Allowed names only; never GitHub, Cloudflare, Elastic, Snyk, Wiz, Tines, PagerDuty, ConnectWise, NinjaOne, Atera, SuperOps, Pulseway, JumpCloud, 1Password, Zoho or ManageEngine, IBM, Red Hat, SolarWinds, Sumo Logic.
- Missing elements are "we found no … in its docs", never "it can't".


Revision 1 (2026-11-15): audit-1 rescored Wazuh 8.7 and Bitwarden 8.5; ranks now 1 Wazuh, 2 Bitwarden, 3 Defender. See revision-1.md.