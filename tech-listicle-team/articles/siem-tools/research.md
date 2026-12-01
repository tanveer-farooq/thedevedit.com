# Research: SIEM tools
Date: 2026-11-15 (scout stage; every source fetched 2026-11-15 with WebFetch)

## Inputs
- slug: siem-tools · url: https://thedevedit.com/siem-tools/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: siem tools
- secondary_keywords (proposed): best siem tools, siem software, open source siem, cloud siem. Reason: searchers split between managed cloud SIEM and self-hosted or open source options.
- target_audience (proposed): security engineers, SOC leads and IT leads at small to mid-size B2B and tech companies choosing or replacing a SIEM.
- search_intent: commercial investigation (kept). Expect a ranked list with pricing model, deployment and detection features.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team (house byline).

## Search intent and SERP notes
Ahrefs not used (plan access needed beyond demo keywords). Expected format: ranked list, comparison table, pricing model notes (per GB, per asset, per employee), open source vs cloud split, FAQ on "what is a SIEM", "SIEM vs SOAR/XDR", "open source SIEM". Gap: most ranking lists still feature excluded or acquired products (QRadar, LogRhythm, Exabeam, Elastic, Sumo Logic) and rarely show published prices.

## Methodology
- Inclusion: a product sold or documented as a SIEM (log collection, correlation detections, investigation); official product, docs or pricing pages readable today; not on excluded-vendors.md (parents checked).
- Evaluation: official product, docs and pricing pages fetched 2026-11-15. No hands-on testing.
- Order: weighted score, highest first; ties at one decimal go to the unrounded total, then admin and compliance, then alphabetical. Rounding: unrounded total to one decimal, half up.
- A missing element means we did not find it on the vendor pages we fetched, not that the product lacks it. Writers who refetch docs and find an element report a score correction here (as in vector-databases).
- Free trials do not count as a free tier; a free edition or a free ingest allowance does.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| Graylog | Not listed | Ranked #1 |
| Blumira | Not listed | Ranked #2 |
| Datadog Cloud SIEM | Datadog not listed | Ranked #3 |
| Microsoft Sentinel | Microsoft allowed | Ranked #4 |
| Fortinet FortiSIEM | Fortinet not listed | Ranked #5 |
| Wazuh | Not listed (do not link github.com) | Ranked #6 |
| Splunk Enterprise Security | Splunk and parent Cisco not listed | Ranked #7 |
| Google Security Operations | Google allowed | Missed: 6.75; no price, UEBA or AI found on fetched pages |
| Rapid7 Incident Command (InsightIDR) | Not listed | Missed: 6.45; no published price, cloud only |
| CrowdStrike Falcon Next-Gen SIEM | Not listed | Missed: 6.25; SIEM add-on unpriced, no admin controls found |
| Panther | Not listed, but its BYOC option names Databricks and Snowflake (both listed) | Missed: no pricing on panther.com/pricing |
| Cortex XSIAM (Palo Alto Networks) | Palo Alto not listed; it took over QRadar SaaS customers (IBM listed) | Left out (unsure, per the "when unsure" rule) |
| Elastic Security, Exabeam, LogRhythm, IBM QRadar, Sumo Logic | Listed | Excluded |
| Logpoint, ManageEngine Log360, SolarWinds SEM, Dynatrace, New Relic, Oracle, Snowflake, Cloudflare | All listed | Excluded |

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Detection and response | 30% | Built-in detection rules, behavior analytics (UEBA or anomaly detection), threat intelligence, SOAR or automated playbooks, AI assistant. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud (SaaS), self-hosted (on-prem or your own VMs), hybrid or hardware appliance. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free edition or free ingest allowance plus a published entry price. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: no published entry price, sales-only top tier, usage or ingest rates not published, entry plan sold only on annual or custom terms. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, retention controls, compliance reporting or framework mapping, SOC 2 or similar attestation (floor 4). |

## Score sheet
| Tool | Detect | Deploy | Free/entry | Clarity | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Graylog | 8 | 8 | 10 | 9 | 7 | 8.20 | 8.2 |
| Blumira | 8 | 6 | 8 | 10 | 7 | 7.75 | 7.8 |
| Datadog Cloud SIEM | 9 | 6 | 6 | 7 | 8 | 7.55 | 7.6 |
| Microsoft Sentinel | 9 | 6 | 8 | 8 | 6 | 7.50 | 7.5 |
| FortiSIEM | 10 | 10 | 6 | 7 | 4 | 7.45 | 7.5 |
| Wazuh | 6 | 8 | 10 | 9 | 6 | 7.35 | 7.4 |
| Splunk Enterprise Security | 10 | 8 | 6 | 7 | 4 | 7.15 | 7.2 |
| Google SecOps (missed) | 8 | 6 | 6 | 7 | 6 | 6.75 | 6.8 |
| Rapid7 (missed) | 7 | 6 | 6 | 7 | 6 | 6.45 | 6.5 |
| CrowdStrike NG-SIEM (missed) | 8 | 6 | 6 | 7 | 4 | 6.25 | 6.3 |

Tie: Sentinel and FortiSIEM both show 7.5; Sentinel ranks ahead on unrounded total (7.50 vs 7.45).

Reasoning:
- **Graylog.** Detect 8: ML anomaly detection, guided response and automated workflows, AI incident reports (G1); detection content and threat intel not on the fetched page (-2). Deploy 8: self-managed + Graylog Cloud (G1). Free/entry 10: Graylog Open "Always FREE", Enterprise from $15,000/yr (G1). Clarity 9: every tier priced; annual terms (-1). Admin 7: SSO, LDAP role-based access, user audit logs (G1); retention controls, compliance reporting, SOC 2 not found (-3).
- **Blumira.** Detect 8: managed and custom detections, threat feeds, automated isolation and blocklisting (B1); UEBA and AI assistant not found (-2). Deploy 6: cloud. Free/entry 8: Detect $12 per employee/mo published; no free edition on the pricing page (30-day trial only). Clarity 10: all three editions priced per employee. Admin 7: SAML, 1-year retention, compliance reports (B1); RBAC, audit logs, SOC 2 not found (-3).
- **Datadog Cloud SIEM.** Detect 9: built-in rules, risk scoring and entity analytics, SOAR workflows with 1000+ actions, Bits AI investigations (D1); threat intel feature not found (-1). Deploy 6: SaaS. Free/entry 6: 14-day trial only; no Cloud SIEM price in the fetched pricing text. Clarity 7: no entry price, no usage rate, top tier not found (-3). Admin 8: SAML SSO, Audit Trail, SOC 2 (D2), 15+ months of data (D1); RBAC and SIEM compliance reporting not found (-2).
- **Microsoft Sentinel.** Detect 9: out-of-box analytics and anomaly rules, threat intelligence, automation rules and Logic Apps playbooks (M2); AI assistant not on fetched pages (-1). Deploy 6: cloud-native only. Free/entry 8: 5 MB/user/day free ingestion for key logs (M1); no published entry price. Clarity 8: no per-GB price, commitment-tier rates not shown (-2). Admin 6: Azure RBAC roles (M2), data lake long-term retention (M1); SSO, audit logs, compliance reporting, SOC 2 not on fetched pages (-4).
- **FortiSIEM.** Detect 10: 2,800+ correlation rules, UEBA, FortiGuard threat intel, built-in FortiSOAR playbooks, FortiAI-Assist (F1). Deploy 10: SaaS in 19 locations, VM on-prem or cloud, hardware appliances, hybrid (F1). Free/entry 6: demo only, no price. Clarity 7 (-3). Admin 4: none of the six on the fetched page (floor).
- **Wazuh.** Detect 6: threat intelligence feeds (WZ2); rules, active response, UEBA, AI not on fetched pages (-4; writers should fetch the rules and active-response docs and report a correction). Deploy 8: self-installed + Wazuh Cloud SaaS (WZ1, WZ3). Free/entry 10: "free and open source", Cloud from $571/mo (WZ1, WZ3). Clarity 9: custom pricing beyond Large (-1). Admin 6: framework mapping for PCI DSS, NIST 800-53, GDPR, SOC 2, HIPAA (WZ2), SOC 2 Type 2 (WZ1); SSO, RBAC, audit logs, retention not found (-4).
- **Splunk ES.** Detect 10: Detection Studio, UEBA (Premier), threat intelligence, SOAR, AI assistant (S2). Deploy 8: cloud + self-managed or on-prem (S1). Free/entry 6: quote only, no ES trial. Clarity 7 (-3). Admin 4: none found on fetched pages (floor).
- **Google SecOps.** Detect 8: detections, threat intel, playbooks (X1); UEBA, AI not found. Deploy 6. Free 6. Clarity 7. Admin 6: predefined and custom roles, months of retention (X1).
- **Rapid7.** Detect 7: UBA, SOAR (X2). Deploy 6. Free 6. Clarity 7. Admin 6: log and audit retention (X2).
- **CrowdStrike.** Detect 8: detections, agentic SOAR and Fusion, Charlotte AI (X3). Deploy 6. Free 6 (bundle prices published, SIEM add-on unpriced, X4). Clarity 7. Admin 4.

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| G1 | Graylog plans: Open free (SSPL); Enterprise from $15,000/yr; Security from $18,000/yr; from 10 GB/day; SSO, LDAP roles, user audit logs (Enterprise); ML anomaly detection, guided response, AI incident reports (Security); self-managed or Graylog Cloud, AWS Marketplace | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Always FREE" ; "Source-available under SSPL. No volume restrictions." ; "$15,000" "/year" ; "SSO, teams and LDAP role-based access" ; "User audit logs" ; "Machine-learning anomaly detection" ; "Guided response and automated workflows" ; "AI-generated incident reports with remediation recommendations" |
| B1 | Blumira editions per employee/mo: Detect $12, Respond $16, Automate $21; 30-day trial; 1 year retention; compliance reports; SAML; automated isolation (Automate) | https://www.blumira.com/pricing | 1 | 2026-11-15 | "30-Day Trial" ; "1 year" ; "automated isolation and blocklisting through constantly-updated threat feeds" |
| D1 | Datadog Cloud SIEM: built-in rules, entity analytics, 1000+ workflow actions, Bits AI, 14-day trial, 15+ months of data | https://www.datadoghq.com/product/cloud-siem/ | 1 | 2026-11-15 | "Prioritize threats using risk scoring and entity analytics enriched with Cloud Security context." ; "utilize over 1000 actions to orchestrate processes" ; "Leverage Bits AI's autonomous investigations of SIEM signals." ; "Get started today with a 14-day free-trial of the entire Datadog product suite." ; "across 15+ months of historical data" |
| D2 | Datadog SAML SSO (Pro/Enterprise), Audit Trail, SOC 2; Cloud SIEM price not found in page text | https://www.datadoghq.com/pricing/?product=cloud-siem | 1 | 2026-11-15 | "Single Sign-On with SAML" ; "SOC 2 compliance" (the product page cites a 1Password story: never name it, 1Password excluded) |
| M1 | Sentinel pricing: 5 MB/user/day free for key logs; commitment tiers 100 to 50,000 GB/day, up to 52% savings; data lake tier; no per-GB rate shown | https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/ (final URL after 301 from azure.microsoft.com) | 1 | 2026-11-15 | "Get up to 5 MB of free Microsoft Sentinel data ingestion daily per user for key security logs." ; "Commitment tiers offer predictable costs and savings up to 52% over Pay-As-You-Go rates." ; "Low-cost, long-term storage of security data used for investigations, querying, and compliance." |
| M2 | Sentinel cloud-native SIEM and SOAR; analytics and anomaly rules, MITRE coverage, threat intel, automation rules, Logic Apps playbooks; Azure portal support ends Mar 31, 2027 | https://learn.microsoft.com/en-us/azure/sentinel/overview | 1 | 2026-11-15 | "Use the out of the box analytic rules as-is, or as a starting point to build your own rules." ; "rules to map your network behavior and then look for anomalies" ; "Playbooks in Microsoft Sentinel are based on workflows built in Azure Logic Apps." ; "After March 31, 2027, Microsoft Sentinel will no longer be supported in the Azure portal" |
| F1 | FortiSIEM: SaaS in 19 locations, VM, appliances, hybrid; UEBA, 2,800+ rules; FortiSOAR built in; FortiAI-Assist; FortiGuard TI; free demo; no price | https://www.fortinet.com/products/siem/fortisiem | 1 | 2026-11-15 | "FortiSIEM Cloud is hosted in 19 locations throughout the world." ; "uniquely detects attacks using UEBA" ; "unites the power of FortiSIEM and FortiSOAR into a single SIEM solution" ; "Guided, simplified, and automated security with FortiAI-Assist GenAI" |
| WZ1 | Wazuh Cloud from $571/mo (Small, up to 100 agents), $923 (Medium), $1467 (Large); custom; 14-day trial, no card; PCI DSS and SOC 2 Type 2 | https://wazuh.com/cloud/ | 1 | 2026-11-15 | "$571/month" ; "Enjoy a free 14-day trial" ; "in compliance with security standards and regulations as PCI DSS and SOC 2" |
| WZ2 | Wazuh threat intel feeds; compliance frameworks | https://wazuh.com/platform/siem/ | 1 | 2026-11-15 | "integrates threat intelligence feeds" ; "PCI DSS, NIST 800-53, GDPR, TSC SOC2, and HIPAA" |
| WZ3 | Wazuh free and open source; install guide; Cloud SaaS | https://documentation.wazuh.com/current/getting-started/index.html | 1 | 2026-11-15 | "Wazuh is a free and open source security platform that unifies XDR and SIEM capabilities." ; "is our software as a service (SaaS) solution" |
| S1 | Splunk pricing: activity, workload or ingest models; Essentials and Premier; quote only; cloud or self-managed/on-prem | https://www.splunk.com/en_us/products/pricing.html | 1 | 2026-11-15 | "Choose from activity-based, workload, or ingest pricing." ; "Available in the cloud and for self-managed or on-prem environments." |
| S2 | Splunk ES: Detection Studio, UEBA, TI, SOAR, AI assistant; Premier adds UEBA, SOAR | https://www.splunk.com/en_us/products/enterprise-security.html | 1 | 2026-11-15 | "provides a complete detection lifecycle experience" ; "continuously learns and baselines normal user and entity behavior" ; "Splunk SOAR automates security workflows, reducing manual effort, alert fatigue, and response times." |
| X1 | Google SecOps playbooks, roles, retention | https://docs.cloud.google.com/chronicle/docs/secops/secops-overview (final URL after 301) | 1 | 2026-11-15 | "Build playbooks by selecting predefined actions" ; "employ predefined roles and configure new roles to control access" |
| X2 | Rapid7 Incident Command tiers, asset-based, retention | https://www.rapid7.com/products/insightidr/pricing/ | 1 | 2026-11-15 | "All models are based on transparent, predictable asset-based pricing." ; "90 Days + Add-On" |
| X3 | CrowdStrike NG-SIEM: no ingest charge for licensed Falcon data; Fusion; Charlotte AI | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "Data from licensed Falcon modules is available in Falcon Next-Gen SIEM without additional ingestion charges." |
| X4 | CrowdStrike bundle prices; NG-SIEM add-on unpriced | https://www.crowdstrike.com/en-us/pricing/ | 1 | 2026-11-15 | "$59.99" (Falcon Go annual, per device) |
| X5 | Panther pricing page lists no plans | https://panther.com/pricing | 1 | 2026-11-15 | (no prices on page) |

## Gaps and open questions
- Datadog Cloud SIEM price not in the fetched pricing text (230K-char page). Writer: try the docs or pricing list; a found price raises Free/entry and Clarity and could move Datadog above Blumira. Tell the lead.
- Wazuh rules, active response and RBAC not yet sourced; fetching them may raise Detect and Admin. Report any correction.
- Splunk and FortiSIEM admin controls not on the fetched product pages; floor 4 applied. Same correction rule.
- Blumira: no free edition on the pricing page today; don't claim one.

## Group c (refetched 2026-11-15)

| ID | Claim | Source | Tier | Fetched | Snippet |
|---|---|---|---|---|---|
| WZ1 | Cloud $571/$923/$1467 per month; 14-day trial, no card; PCI DSS and SOC 2 | https://wazuh.com/cloud/ | 1 | 2026-11-15 | "$571/month" ; "Enjoy a free 14-day trial" ; "No credit card required!" ; "We operate in compliance with security standards and regulations as PCI DSS and SOC 2." |
| WZ2 | TI feeds; compliance frameworks; no active response or named integrations on page | https://wazuh.com/platform/siem/ | 1 | 2026-11-15 | "integrates threat intelligence feeds" ; "PCI DSS, NIST 800-53, GDPR, TSC SOC2, and HIPAA" |
| WZ3 | Free and open source; Cloud SaaS | https://documentation.wazuh.com/current/getting-started/index.html | 1 | 2026-11-15 | reused from scout row (same day) |
| S1 | Pricing models (wording changed: now four models); ES quote only | https://www.splunk.com/en_us/products/pricing.html | 1 | 2026-11-15 | "We offer Activity-based, ingest, workload, and entity pricing." ; "Get a quote" |
| S2 | Detection Studio, UEBA, SOAR, AI assistant; Premier adds UEBA/SOAR; cloud or on-prem; no third-party integrations named | https://www.splunk.com/en_us/products/enterprise-security.html | 1 | 2026-11-15 | "provides a complete detection lifecycle experience" ; "continuously learns and baselines normal user and entity behavior" ; "Splunk SOAR automates security workflows, reducing manual effort, alert fatigue, and response times." ; "Available in the cloud and for self-managed or on-prem environments." |

## Group b
| ID | Claim | Source | Tier | Fetched | Snippet |
|---|---|---|---|---|---|
| M3 | Sentinel connectors: Microsoft Entra ID, Azure Activity, Azure Storage, Syslog, REST API; Logic Apps connectors ServiceNow, Jira | https://learn.microsoft.com/en-us/azure/sentinel/overview | 1 | 2026-11-15 | "These connectors include Microsoft sources and Azure sources like Microsoft Entra ID, Azure Activity, Azure Storage, and more." ; "connectors for various services and systems like ServiceNow, Jira, and more" |
| F2 | FortiSIEM named integrations (Acronis, Amazon Web Services, Armis, Bitdefender, Cisco, Citrix, Claroty); VM and HW appliance; hybrid | https://www.fortinet.com/products/siem/fortisiem | 1 | 2026-11-15 | "FortiSIEM VM software is available for on-prem or cloud deployment." ; "SaaS, cloud, and on-prem solutions can be combined to meet your needs." |
| M1/M2/F1 | Refetched 2026-11-15; snippets unchanged (F1 AI wording now "FortiAI-Assist agentic AI") | as above | 1 | 2026-11-15 | "all powered by FortiAI-Assist agentic AI." |

## Group a
(writer refetch 2026-11-15, WebFetch; no third-party integrations named on any fetched page, so INTEGRATIONS lines omitted)

| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| GA1 | Graylog Open free, SSPL, no volume limit; Enterprise $15,000/yr, Security $18,000/yr from 10 GB/day; SSO/LDAP roles, audit logs; ML anomaly detection, guided response, AI reports; self-managed or Cloud, AWS Marketplace | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Always FREE" ; "Source-available under SSPL. No volume restrictions." ; "Machine-learning anomaly detection" ; "Guided response and automated workflows" ; "AI-generated incident reports with remediation recommendations" ; "Graylog Cloud is also available in the AWS Marketplace." |
| GA2 | Blumira Detect $12, Respond $16, Automate $21 per employee/mo; 30-day Automate trial; 1-year retention; compliance reporting; SAML; automated isolation | https://www.blumira.com/pricing | 1 | 2026-11-15 | "expert-built detections that filter out noisy alerts" ; "stop threats instantly using automated isolation and blocklisting" ; "1-year unlimited log retention" ; "compliance-ready reporting without alert overload" ; "a 30 day no-risk trial of Automate" |
| GA3 | Datadog Cloud SIEM 800+ rules, entity analytics, 1000+ actions, Bits AI, 15+ months, 14-day trial | https://www.datadoghq.com/product/cloud-siem/ | 1 | 2026-11-15 | "800+ Detection Rules" ; "Prioritize threats using risk scoring and entity analytics" ; "utilize over 1000 actions to orchestrate processes" ; "Leverage Bits AI's autonomous investigations of SIEM signals." ; "across 15+ months of historical data" ; "14-day free-trial of the entire Datadog product suite" |
| GA4 | Datadog SAML SSO, SOC 2; no Cloud SIEM price in first 100K chars of page text | https://www.datadoghq.com/pricing/?product=cloud-siem | 1 | 2026-11-15 | "Single Sign-On with SAML" ; "agent-level scrubbing and SOC 2 compliance" |

No score corrections: refetch confirms plan.md scores for Graylog, Blumira and Datadog.
