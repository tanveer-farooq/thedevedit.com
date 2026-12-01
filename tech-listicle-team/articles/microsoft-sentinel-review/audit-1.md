VERDICT: REVISE

# Audit 1: microsoft-sentinel-review (2026-11-15, speed mode)

Checks run today: Azure Retail Prices API (US East) fetched live; all plan-table prices match verbatim meters (Pay-as-you-go Analysis 4.3, 100 GB Commitment Tier 296.0, Data lake ingestion 0.05, Data lake storage 0.026, Data lake query 0.005). Quotes C1-C20 OK per today's source-check and cache; March 31, 2027 date confirmed in cached Defender portal page. Rubric math: 2.25+1.8+1.35+1.35+1.05+0.7 = 8.5, correct. Exclusions: Splunk, Google, CrowdStrike not on excluded list; no excluded vendor named. No em dashes. Links: /siem-tools/ 200; /splunk-review/, /google-security-operations-review/, /crowdstrike-falcon-review/ 404.

## Fixes (find -> replace)

1. [copy] links 404, raw URL leaks
FIND: [LINK PENDING: /splunk-review/] (https://thedevedit.com/splunk-review/)
REPLACE: [LINK PENDING]

2. [copy]
FIND: [LINK PENDING: /google-security-operations-review/] (https://thedevedit.com/google-security-operations-review/)
REPLACE: [LINK PENDING]

3. [copy]
FIND: [LINK PENDING: /crowdstrike-falcon-review/] (https://thedevedit.com/crowdstrike-falcon-review/)
REPLACE: [LINK PENDING]

4. [claim] ServiceNow not in any source
FIND: which opens ticketing tools such as ServiceNow.
REPLACE: which connects playbooks to other systems.

5. [claim] SSO not sourced; C18 supports RBAC only
FIND: | SSO | Microsoft Entra ID, with Azure RBAC roles |
REPLACE: | Access control | Azure RBAC built-in and custom roles |

6. [copy] paragraph is 3 sentences
FIND: It adds a managed data lake for long retention and playbooks on Azure Logic Apps. Free ingestion for core Microsoft logs lowers the bill for Microsoft-heavy teams.
REPLACE: It adds a managed data lake for long retention, playbooks on Azure Logic Apps and free ingestion for core Microsoft logs.

7. [copy] FAQ answer is 3 sentences
FIND: No, but it has a free trial. The [billing docs]
REPLACE: No, but it has a free trial: the [billing docs]

8. [copy] CTA paragraph is 4 sentences
FIND: We review every submission against the same rubric. Listing is free. Get your tool listed [LINK PENDING: submit page, URL not set]
REPLACE: We review every submission against the same rubric, and listing is free. Get your tool listed [LINK PENDING]
