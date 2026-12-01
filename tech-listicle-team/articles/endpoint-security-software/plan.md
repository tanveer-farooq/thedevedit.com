# Plan: endpoint-security-software (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Protection coverage · Platform coverage · Free and entry · Pricing clarity · Deployment and admin.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | crowdstrike | CrowdStrike Falcon | Cr | Best for full EDR at published prices | Protection coverage 10 · Platform coverage 8 · Free and entry 10 · Pricing clarity 9 · Deployment and admin 7 (8.8) | CS1 |
| 2 | huntress | Huntress | Hu | Best for managed EDR with a 24/7 SOC | Protection coverage 8 · Platform coverage 8 · Free and entry 10 · Pricing clarity 9 · Deployment and admin 8.5 (8.6) | H1 |
| 3 | sophos | Sophos | So | Best for ransomware rollback | Protection coverage 9 · Platform coverage 8 · Free and entry 8 · Pricing clarity 7 · Deployment and admin 8.5 (8.3) | SO1–SO2 |
| 4 | microsoft-defender | Microsoft Defender | Md | Best for Microsoft 365 shops | Protection coverage 7 · Platform coverage 10 · Free and entry 10 · Pricing clarity 9 · Deployment and admin 7 (8.2) | MS1–MS2 |
| 5 | eset | ESET PROTECT | Es | Best for encryption and device control | Protection coverage 9 · Platform coverage 6 · Free and entry 8 · Pricing clarity 8 · Deployment and admin 7 (7.8) | E1–E2 |
| 6 | wazuh | Wazuh | Wa | Best free open source option | Protection coverage 6 · Platform coverage 6 · Free and entry 10 · Pricing clarity 9 · Deployment and admin 8.5 (7.7) | WZ1–WZ3 |
| 7 | bitdefender | Bitdefender GravityZone | Bi | Best for an on-prem console | Protection coverage 6 · Platform coverage 8 · Free and entry 8 · Pricing clarity 8 · Deployment and admin 7 (7.2) | B1 |

## Group split
- **A (#1–#3):** CrowdStrike Falcon, Huntress, Sophos → reviews-a.md
- **B (#4–#5):** Microsoft Defender, ESET PROTECT → reviews-b.md
- **C (#6–#7):** Wazuh, Bitdefender GravityZone → reviews-c.md

## Notes for writers
- Refetch every source today before quoting (user rule 12).
- Never name Broadcom/Symantec/Carbon Black, Elastic, ManageEngine, NinjaOne, Atera, ConnectWise, JumpCloud, SolarWinds, PagerDuty, Tines, Sumo Logic, Cloudflare or GitHub (all excluded). Check every integration name against excluded-vendors.md.
- SSO was not found for any tool; the table shows "Not documented" unless a writer sources it today.
- Missing rubric elements are "we found no … on its pages", never "it cannot".
