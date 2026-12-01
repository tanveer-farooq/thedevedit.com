VERDICT: REVISE

# Audit 1 (group c): tools #6-#7, final.md, 2026-11-15

Scope: CrowdStrike Falcon (#6), Microsoft Defender (#7). Lint: 0 FAIL, 2 WARN (meta_description 182 chars; Huntress 179 words, both out of scope). Sources checked against cache fetched 2026-11-15 (crowdstrike.com/en-us/pricing, compliance-certification; microsoft.com Defender for Business and Defender for Endpoint pages).

Exclusions: CrowdStrike and Microsoft not on the list (Microsoft explicitly allowed). PASS.
Rubric math: CrowdStrike 8*.25+6*.15+7*.15+10*.15+7*.10+7*.20 = 7.55 -> 7.6 OK. Defender 8*.25+8*.15+7*.15+10*.15+8*.10+5*.20 = 7.55 -> 7.6 OK.

Verified: Go $59.99 / Pro $99.99 / Enterprise $184.99 per device billed annually; Complete "Contact sales"; 15-day trial, "No credit card required"; Go capped at 100 devices; Pro adds host firewall management; Enterprise "Partners you with a team of elite cybersecurity experts to hunt continuously"; Complete MDR quote exact; ISO/IEC 27001:2022, SOC 2 report, FedRAMP. Defender for Business $3.00 user/month paid yearly; one-month free trial; EDR with automatic attack disruption quote exact; automated investigation and remediation; 300 users, five devices per user; servers add-on; Business Premium $22.00 includes Defender for Business; Lighthouse; MITRE ATT&CK 2024; lateral movement and remote encryption; Windows, Linux, macOS, iOS, Android, IoT.

## Issue
1. CrowdStrike: the pricing page lists Endpoint Detection and Response as NOT included in Falcon Go or Falcon Pro (heading only, no description); it is first included in Falcon Enterprise. "Falcon Go lists EDR" and "from Go antivirus and EDR" are stronger than the source.

## Fixes (exact find -> replace)
- FIND: from Go antivirus and EDR up to managed MDR
  REPLACE: from Go antivirus up to EDR in Enterprise and managed MDR in Complete
- FIND: **EDR from the entry plan:** [Falcon Go lists EDR](https://www.crowdstrike.com/en-us/pricing/) alongside next-gen antivirus and device control.
  REPLACE: **EDR in Enterprise:** [Falcon Enterprise adds EDR](https://www.crowdstrike.com/en-us/pricing/) on top of next-gen antivirus, device control and firewall management.
