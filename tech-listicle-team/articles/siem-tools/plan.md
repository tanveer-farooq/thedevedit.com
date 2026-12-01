# Plan: siem-tools (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Detection and response · Deployment options · Free and entry · Pricing clarity · Admin and compliance.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | graylog | Graylog | Gr | Best for open core with priced tiers | Detection and response 8 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 7 (8.2) | G1 |
| 2 | blumira | Blumira | Bl | Best for small teams, per-user pricing | Detection and response 8 · Deployment options 6 · Free and entry 8 · Pricing clarity 10 · Admin and compliance 7 (7.8) | B1 |
| 3 | datadog-cloud-siem | Datadog Cloud SIEM | Dd | Best for teams already on Datadog | Detection and response 9 · Deployment options 6 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 8 (7.6) | D1–D2 |
| 4 | microsoft-sentinel | Microsoft Sentinel | Ms | Best for Microsoft and Azure shops | Detection and response 9 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 6 (7.5) | M1–M2 |
| 5 | wazuh | Wazuh | Wa | Best free open source SIEM | Detection and response 6 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 6 (7.4) | WZ1–WZ3 |
| 6 | fortisiem | FortiSIEM | Fo | Best for hybrid IT and OT estates | Detection and response 10 · Deployment options 10 · Free and entry 6 · Pricing clarity 6 · Admin and compliance 4 (7.3) | F1 |
| 7 | splunk-es | Splunk Enterprise Security | Sp | Best for large SOCs on Splunk | Detection and response 10 · Deployment options 8 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 4 (7.2) | S1–S2 |

## Group split
- **A (#1–#3):** Graylog, Blumira, Datadog Cloud SIEM → reviews-a.md
- **B (#4–#5):** Microsoft Sentinel, FortiSIEM → reviews-b.md
- **C (#6–#7):** Wazuh, Splunk Enterprise Security → reviews-c.md

## Notes for writers
- Refetch every source today before quoting. Missing rubric elements are "we found no … on its official pages", never "it can't".
- If a refetch finds a missing element (Wazuh rules/active response/RBAC, Datadog price, Splunk or FortiSIEM admin controls), report the score correction to the lead; ranks may move.
- Integrations not sourced yet: fetch each vendor's integrations page; allowed names only. Never name Elastic, IBM/QRadar, Sumo Logic, Exabeam, LogRhythm, Logpoint, Cloudflare, Snowflake, Databricks, 1Password, GitHub, PagerDuty, Dynatrace, New Relic, Oracle, Zoho/ManageEngine, SolarWinds, Akamai, Wiz, Tines, Twilio (Atlassian, Microsoft, Google, AWS are allowed). Check each name against excluded-vendors.md.
- Don't link github.com (Wazuh, Microsoft Learn source links). Blumira: no free edition claim. Sentinel: Azure portal support ends Mar 31, 2027 (M2).
