VERDICT: REVISE
CYCLE: 2 (group: integrations)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 7 until R1 and R2 are applied, then 8). Docs-based, with no hands-on claims.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro. Claims file: ../siem-tools/gemini-claims-2-integrations.txt, claims I4 to I8)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 5 (VERIFIED 3, CONTRADICTED 2 [Wazuh: excluded vendor; Huntress: wrong product scope], NEEDS_SOURCE 0, OUTDATED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Scope: only the 5 new `INTEGRATIONS` lines in diff-2.txt (CrowdStrike Falcon, Huntress, Sophos, Wazuh, Bitdefender GravityZone) and their rows in endpoint-security-software/index.html. I fetched every source page myself during this session (2026-12-01 23:48 to 2026-12-02). huntress.com returns a Cloudflare 403 to curl, so I read it with WebFetch, twice.

## Blocking issues
1. **Wazuh card, INTEGRATIONS:** "Integrations include OpenSearch, …". OpenSearch fails the excluded-vendors check because the OpenSearch Software Foundation is "a project of The Linux Foundation" (https://opensearch.org/foundation/), and the Linux Foundation is excluded. This follows the precedent set for Falco/OPA, Milvus and Node.js/PyTorch. On the cited page, OpenSearch appears only in the navigation. Fix: R1.
2. **Huntress card, INTEGRATIONS:** "…Slack, Okta and Microsoft 365". These are the wrong product scope. https://www.huntress.com/integrations lists Slack, Okta, Google Workspace and Microsoft 365 under "SAT Directory Integrations": "Huntress integrates with the following technologies to enable easy onboarding and offboarding of learners." That is Managed Security Awareness Training, not the Managed EDR product the card reviews and prices. Fix: R2.

## Revision instructions
R1. final.md, Wazuh card (line 285), and the matching index.html row. Replace the line with:
`- **INTEGRATIONS:** Integrations include Splunk, Amazon Security Lake, Slack, VirusTotal, Shuffle and Maltiverse, per [Wazuh's integration docs](https://documentation.wazuh.com/current/user-manual/manager/integration-with-external-apis.html).`
Source: Slack, VirusTotal, Shuffle and Maltiverse are H2 sections of the page. Splunk and Amazon Security Lake are in its "Integrations guide" navigation. Keep this text identical to the siem-tools Wazuh line.

R2. final.md, Huntress card (line 161), and the matching index.html row. Replace the line with:
`- **INTEGRATIONS:** Integrations include HaloPSA, Autotask, Kaseya BMS, Kaseya VSA, Datto RMM, SyncroMSP, ServiceNow and Hudu, per [Huntress integrations page](https://www.huntress.com/integrations).`
Source: the same page's PSA section ("The Huntress Platform integrates with several PSA solutions for ticketing and billing"), RMM section ("Integrate your RMM solutions to support agent deployment, automated incident and notification alerts") and ITSM section. Do not use ConnectWise Manage, ConnectWise Automate or ninjaOne, all on the same page, because ConnectWise and NinjaOne are excluded. Leave out N-able.

R3 (lint, no article change). The "INTEGRATIONS names 9 items" warnings for CrowdStrike, Huntress and Sophos are false positives. Each line names 8 products. `scripts/lint-draft.mjs:205` counts the trailing ", per [source]" clause as a name. The "Microsoft Defender: 3 items" warning concerns a line that is not in this diff, so it is out of scope.

## Needs human input
None.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| I5 CrowdStrike Falcon | "Integrations include Zscaler, Abnormal AI, Rubrik, Netskope, NVIDIA, Okta, Proofpoint and ServiceNow" | VERIFIED | https://marketplace.crowdstrike.com/listings/ (listings such as "Zscaler Secure Internet Access (ZIA) Data Connector", "Abnormal AI Next-Gen SIEM Integration", "NVIDIA AI Enterprise") | skipped | 8 names, clean (Zenity, Setyl, 1Password and NinjaOne are on the page but not named). ⚠ Many listings name a specific Falcon module (Insight XDR, Next-Gen SIEM, Fusion SOAR). The line makes no tier claim, so this is acceptable. |
| I6 Huntress | "…Slack, Okta and Microsoft 365" | CONTRADICTED (product scope: Managed SAT, not EDR) | https://www.huntress.com/integrations | skipped | R2. HaloPSA, Autotask, Kaseya VSA, Datto RMM and ServiceNow are verified (PSA/RMM/ITSM). |
| I7 Sophos | "Integrations include Acronis, Armis, Auth0, Barracuda, Check Point Quantum Firewall, Cisco Duo, Cisco Umbrella and CrowdStrike Falcon" | VERIFIED | https://docs.sophos.com/central/Customer/help/en-us/ManageYourProducts/ThreatAnalysisCenter/Integrations/OverviewProducts/index.html ("This page shows all the product integrations available") | skipped | 8 names, clean (Broadcom Symantec and ManageEngine are on the page but not named). ⚠ The page frames these as integrations with "Sophos Fusion", and the Integration licenses page says integration license packs are needed (that text applies to MSP Flex customers). The line makes no tier claim, so this is acceptable. No change is required. |
| I8 Bitdefender GravityZone | "Integrations include Amazon AWS, Microsoft Active Directory, Splunk, Microsoft Sentinel, FortiSIEM and Veeam Backup & Replication" | VERIFIED | https://www.bitdefender.com/business/support/en/77209-1123675-integrations-hub.html | skipped | 6 names, clean (Elastic, Sumo Logic, LogRhythm, IBM QRadar and VMware are on the page but not named). ⚠ Active Directory, Veeam and Splunk are in the "Integrations catalog" body. Amazon AWS (EC2), Microsoft Sentinel ("Integrate GravityZone with Microsoft Sentinel") and FortiSIEM appear in the page's Integrations hub navigation under "Cloud platforms" and "SIEMs". These are platform-level GravityZone integrations, not ones specific to Business Security. The line makes no tier claim, so this is acceptable. |
| I4 Wazuh | "Integrations include OpenSearch, …" | CONTRADICTED (excluded vendor) | https://opensearch.org/foundation/ | skipped | R1 |

## Audit results
- 3 Source quality: ✓ All are vendor docs or marketplaces. Each returns 200 with no redirects, except huntress.com, which returns a Cloudflare 403 to curl but loads in WebFetch.
- 4 Product claims: ✗ Huntress scope (R2). ⚠ Tier scope on CrowdStrike, Sophos and Bitdefender (see table, non-blocking).
- 5 Competitor claims: ✓ CrowdStrike Falcon is named on the Sophos card as a Sophos data source, which the Sophos page supports. It does not conflict with the CrowdStrike card.
- 6 to 7 Technical accuracy and currency: ✓
- 8 E-E-A-T: ⚠ Trust is reduced until R1 and R2 are applied.
- 9 to 13 Intent, SEO, AEO, GEO, entities: ✓ "Abnormal AI" matches the current listing names, even though the "Built By" filter still says "Abnormal Security".
- 14 to 17 Fluff, directness, human writing, repetition: ✓
- 18 Listicle/structure (1.4): ⚠ The pattern and the anchors of 3 words or fewer are ✓. Counts are 8/8/8/7/6, all within range (lint's 9 is wrong, R3). Excluded-vendor check ✗ on Wazuh (R1).
- Contradiction check: ✓ No line conflicts with its card's Cons or Why we picked it. Bitdefender's "We found no EDR on this product page" is unaffected. Wazuh's "Third-party telemetry" feature is consistent with the line.
- HTML parity: ✓ All five rows match final.md word for word. Sophos uses an inline link to the same URL. CrowdStrike [2], Huntress [4], Wazuh [13] and Bitdefender [16] resolve to the same URLs. Rebuild after R1 and R2.
- 19 to 21 Intro, conclusion, FAQ: not in scope.
- 22 Links: ✓ (huntress.com blocks curl but the page exists).

## Previous instructions check
Not applicable. These lines are new in cycle 2.

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
