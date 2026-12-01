VERDICT: REVISE

# Audit 1: crowdstrike-alternatives (2026-11-15, speed mode)

Sources: research-v2.md, source-check.md, cache pages fetched 2026-11-15 (all vendor pages fresh today). Excluded vendors: none present (Elastic, NinjaOne correctly left out). No em dashes found. Paragraphs within 2 sentences/45 words. Rubric weighted math matches the score sheet for all 8 rows.

Links (curl today): /endpoint-security-software/ 200, /siem-tools/ 200, /microsoft-defender-review/ 404, /sophos-review/ 404, /sentinelone-review/ 404.

Spot checks verified in cache: Defender free trial ("Start free trial", "one-month free trial"), Wazuh syslog/APIs, Bitdefender laptops/servers and "Can I try", ThreatDown Patch Management / Host-based Firewall Management / DNS Filtering / Email Security, Sophos 24/7 MDR (how-to-buy) and "encrypted files", SentinelOne Identity and cloud workload modules.

## Fixes (exact find -> replace)

1. copy (dead link URLs still printed after LINK PENDING)
FIND: Read review [LINK PENDING: /microsoft-defender-review/] (https://thedevedit.com/microsoft-defender-review/)
REPLACE: Read review [LINK PENDING: /microsoft-defender-review/]

2. copy
FIND: Read review [LINK PENDING: /sophos-review/] (https://thedevedit.com/sophos-review/)
REPLACE: Read review [LINK PENDING: /sophos-review/]

3. copy
FIND: Read review [LINK PENDING: /sentinelone-review/] (https://thedevedit.com/sentinelone-review/)
REPLACE: Read review [LINK PENDING: /sentinelone-review/]

4. claim (table says SentinelOne has MDR, but its Deployment score of 7 does not credit MDR; the plan table only shows "Managed Threat Hunting Add On")
FIND: | No (demo) | Cloud | Yes (add-on) | 7.9 |
REPLACE: | No (demo) | Cloud | Threat hunting add-on | 7.9 |

5. claim (same inconsistency in FAQ)
FIND: Sophos, SentinelOne, ThreatDown and ESET all list a 24/7 MDR option.
REPLACE: Sophos, ThreatDown and ESET all list a 24/7 MDR option, and SentinelOne sells managed threat hunting as an add-on.

6. claim (inference stronger than source; the page states the 300-user cap only)
FIND: Capped at 300 users; larger firms move to Defender for Endpoint.
REPLACE: Capped at 300 users per the product page.

## Rubric note (writer to resolve, no score change made here)

- Sophos Deployment = 7 credits only two of four items, yet the page documents Sophos MDR and automatic response ("instantly switches to a more aggressive protection"), the same evidence that earns ThreatDown 8.5. Either add a one-line reason in research-v2.md (for example, cloud console not named on the fetched page) or rescore to 8.5 (weighted 8.425, shown 8.4, which moves Sophos to #1 and changes the short answer). Same check for SentinelOne if the writer credits the 24/7 MDR service in site nav.
