VERDICT: REVISE
CYCLE: 2 (group: integrations)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8). Unchanged from cycle 1. Docs-based, with no hands-on claims.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro, "retry in 13h28m". Claims file: gemini-claims-2-integrations.txt)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 4 (VERIFIED 3, CONTRADICTED 1 [policy: excluded vendor], NEEDS_SOURCE 0, OUTDATED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Scope: only the 4 new `INTEGRATIONS` lines in diff-2.txt (Graylog, Blumira, Datadog Cloud SIEM, Wazuh) and their rows in siem-tools/index.html. I fetched every source page myself during this session (2026-12-01 23:48 to 2026-12-02). source-check.md does not cover these URLs.

## Blocking issues
1. **Wazuh card, INTEGRATIONS:** "Integrations include OpenSearch, Splunk, …". OpenSearch fails the excluded-vendors check. The OpenSearch Software Foundation describes itself as "a project of The Linux Foundation" (https://opensearch.org/foundation/), and the Linux Foundation is on excluded-vendors.md. Earlier articles set the precedent: Falco/OPA (devops-security-tools), Milvus (vector-databases) and Node.js/PyTorch (free-ai-tools) were all left out as Linux Foundation projects. OpenSearch also appears on the cited page only in the left-hand "Integrations guide" navigation, not in the page body. Fix: see R1.

## Revision instructions
R1. final.md, Wazuh card (line 258), and the matching `<h4>Integrations</h4>` row in siem-tools/index.html. Replace the line with:
`- **INTEGRATIONS:** Integrations include Splunk, Amazon Security Lake, Slack, VirusTotal, Shuffle and Maltiverse, per [Wazuh's integration docs](https://documentation.wazuh.com/current/user-manual/manager/integration-with-external-apis.html).`
Source: the cited page's body has the H2 sections Slack, VirusTotal, Shuffle and Maltiverse. Splunk and Amazon Security Lake are listed on the same page under the "Integrations guide" navigation ("Splunk integration", "Amazon Security Lake integration"). That leaves 6 names. Do not add PagerDuty (excluded) or Elastic (excluded), even though both appear on the page.

R2 (lint, no article change). lint.md's "INTEGRATIONS names 9 items" warning for Graylog and Blumira is a false positive. Each line names 8 products. The counter at `scripts/lint-draft.mjs:205` splits the whole line on commas and "and" without first stripping the trailing ", per [source]" clause, so every line is overcounted by 1. Rule: no change needed. The script should strip `/,?\s*per\s.*$/` before counting.

## Needs human input
None.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| I1 Graylog | "Integrations include AWS CloudTrail, Azure Event Hubs, CrowdStrike, Google Workspace, Microsoft Defender for Endpoint, Okta, Palo Alto Networks and Sophos Central" | VERIFIED | https://go2docs.graylog.org/current/getting_in_log_data/inputs.htm (input table rows: "AWS CloudTrail", "Azure Event Hubs Input", "Palo Alto Networks TCP (PAN-OS v11+) Input", "Sophos Central Input", etc.) | skipped | 8 names, all excluded-vendor clean (1Password is on the page but not named). The page does not mark editions, and the line claims none. |
| I2 Blumira | "Integrations include Cisco Umbrella, Duo Security, Google Workspace, Infoblox, Microsoft 365, Microsoft Intune, Mimecast and Okta" | VERIFIED | https://www.blumira.com/integrations ("SIEM Integrations \| 100+ Cloud & Endpoint Connectors"; all 8 names are in the Cloud Services list) | skipped | 8 names, clean (1Password is on the page but not named). |
| I3 Datadog Cloud SIEM | "Integrations include Okta, Auth0, Cisco Duo, OneLogin, PingFederate, Bitwarden and Keeper Security" | VERIFIED | https://docs.datadoghq.com/security/cloud_siem/ingest_and_enrich/content_packs/ (content pack list: "Bitwarden, Cisco Duo, … Keeper Security, Keycloak, LastPass, Okta, OneLogin, PingFederate") | skipped | 7 names, all Cloud SIEM content packs, clean (JumpCloud is on the page but not named). |
| I4 Wazuh | "Integrations include OpenSearch, Splunk, Amazon Security Lake, Slack, VirusTotal, Shuffle and Maltiverse" | CONTRADICTED (OpenSearch: excluded vendor) | https://opensearch.org/foundation/ ; https://documentation.wazuh.com/current/user-manual/manager/integration-with-external-apis.html | skipped | R1 |

## Audit results
- 3 Source quality: ✓ All four are vendor docs or vendor pages, each fetched this session with HTTP 200 and no redirects.
- 4 Product claims: ⚠ Wazuh: OpenSearch, Splunk and Amazon Security Lake appear only in the page's navigation, not its body (R1 keeps the two allowed names).
- 5 Competitor claims: ✓ CrowdStrike, Defender and Sophos Central are presented as Graylog inputs, which is accurate. Nothing in these lines makes a claim about a competitor.
- 6 to 7 Technical accuracy and currency: ✓
- 8 E-E-A-T: ✓ No change.
- 9 to 13 Intent, SEO, AEO, GEO, entities: ✓ Entity names match the source pages ("Duo Security" is Blumira's label, "Cisco Duo" is Datadog's).
- 14 to 17 Fluff, directness, human writing, repetition: ✓ Each line is a single sentence in the required pattern.
- 18 Listicle/structure (1.4): ⚠ The format "Integrations include …" and the source anchors of 3 words or fewer are ✓. Name counts are 8/8/7/7, all within 4 to 8 (lint's 9 is wrong, R2). Excluded-vendor check ✗ on Wazuh (R1).
- Contradiction check: ✓ No line conflicts with its card's Cons, Why we picked it, or score rationale. Wazuh's "We found no SSO or RBAC" con is unrelated.
- HTML parity: ✓ All four index.html rows match final.md word for word. Graylog uses an inline link to the same URL. Blumira [3], Datadog [5] and Wazuh [12] resolve to src-3, src-5 and src-12, which are the same URLs. Rebuild after R1.
- 19 to 21 Intro, conclusion, FAQ: not in scope.
- 22 Links: ✓ All 4 return 200 with no redirects.

## Previous instructions check
Not applicable. These lines are new in cycle 2, and the other sections are unchanged.

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
