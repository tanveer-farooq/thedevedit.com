# Plan: computer-security-software (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Protection coverage · Test evidence · Deployment options · Free and entry · Pricing clarity · Admin and compliance.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | eset | ESET PROTECT | ES | Best cloud or on-prem suite | Protection coverage 10 · Test evidence 8 · Deployment options 10 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 6 (8.5) | E1–E3 |
| 2 | wazuh | Wazuh | Wa | Best free open source XDR and SIEM | Protection coverage 7 · Test evidence 6 · Deployment options 10 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 9 (8.4) | W1–W4 |
| 3 | bitdefender | Bitdefender GravityZone | Bd | Best for independent test results | Protection coverage 7 · Test evidence 10 · Deployment options 10 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 5 (7.9) | B1 |
| 4 | huntress | Huntress | Hu | Best managed EDR at a flat price | Protection coverage 9 · Test evidence 6 · Deployment options 7 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 6 (7.8) | H1–H2 |
| 5 | sophos | Sophos | So | Best tiered path from EDR to MDR | Protection coverage 10 · Test evidence 8 · Deployment options 7 · Free and entry 8 · Pricing clarity 7 · Admin and compliance 5 (7.7) | S1–S2 |
| 6 | crowdstrike | CrowdStrike Falcon | Cs | Best published per-device plans | Protection coverage 8 · Test evidence 6 · Deployment options 7 · Free and entry 10 · Pricing clarity 7 · Admin and compliance 7 (7.6) | C1–C2 |
| 7 | microsoft-defender | Microsoft Defender | MD | Best for Microsoft 365 shops | Protection coverage 8 · Test evidence 8 · Deployment options 7 · Free and entry 10 · Pricing clarity 8 · Admin and compliance 5 (7.6) | M1–M2 |

## Group split
- **A (#1–#3):** ESET PROTECT, Wazuh, Bitdefender GravityZone → reviews-a.md
- **B (#4–#5):** Huntress, Sophos → reviews-b.md
- **C (#6–#7):** CrowdStrike Falcon, Microsoft Defender → reviews-c.md

## Notes for writers
- Refetch every source today before quoting (brief Human input 12). Admin and trust pages were not fetched for Sophos, Bitdefender and Microsoft; if a refetch finds SSO, RBAC, API, SOC 2 or ISO 27001, correct research.md and tell the lead, since ranks may shift.
- Integrations not sourced: fetch each vendor's integrations page; allowed names only. Never name JumpCloud (in Wazuh's SSO list), ConnectWise, NinjaOne, Atera, Elastic, Sumo Logic, Logpoint, Exabeam, Tines, PagerDuty, Cloudflare or GitHub.
- Missing rubric elements are "we found no … on its pages", never "it can't".
- Do not name SentinelOne or ThreatDown on the page.
