# Research: Splunk alternatives (v2)

Accessed 2026-11-15. Docs-based evaluation only; nothing installed or tested. Byline: TheDevEdit Editorial Team. Robots: noindex.

## Inputs
- Subject: Splunk Enterprise Security (reference). Type: alternatives. Slug /splunk-alternatives/.
- Dropped by brief: Elastic Security, IBM QRadar, Sumo Logic (all on excluded-vendors.md).
- Other excluded-list hits avoided: Exabeam/LogRhythm, Dynatrace, New Relic, SolarWinds, OpenObserve.
- Considered, not ranked: Grafana Loki (product page returned 403), Panther, Securonix (not fetched; 7-tool cap).

## Rubric (weights in tens so every score lands on one decimal)
| Criterion | Weight | Scoring |
|---|---|---|
| Detection and response | 30% | SIEM detections, SOAR or automated response, UEBA, threat intel, AI assistant. 10 = all five, -1 each missing |
| Deployment options | 10% | Managed cloud, self-managed, air-gapped. 10/8/6 |
| Free and entry access | 20% | Free tier or open edition; published paid price. 10 both / 8 one / 6 neither |
| Pricing clarity | 10% | From 10, -1 each: no published entry price, sales-only top tier, billing unit not stated, no free trial found |
| Data controls | 30% | Low-cost long-term tier, pre-ingest filtering pipeline, federated search, 12+ months retention documented. 10/8/6/4/2 |

## Score sheet
| Tool | Det | Dep | Free | Price | Data | Total |
|---|---|---|---|---|---|---|
| Splunk ES (reference) | 10 | 10 | 6 | 8 | 8 (no 12-mo retention found) | 8.4 |
| Datadog Cloud SIEM | 9 (no SOAR on SIEM page) | 6 | 8 | 10 | 8 (Flex, pipelines, 12 mo; no federated) | 8.3 |
| Graylog | 8 (no SOAR, no AI) | 8 | 10 | 10 | 6 (hot/warm/archive tiers, pipelines and routing) | 8.0 |
| CrowdStrike NG-SIEM | 10 | 6 | 6 | 7 | 8 (Search Retention, Onum, federated; no 12 mo) | 7.9 |
| Google SecOps | 10 | 6 | 6 | 7 | 8 (1-yr retention, pipeline mgmt, BigQuery storage; no federated) | 7.9 |
| Microsoft Sentinel | 10 | 6 | 8 (5 MB/user/day free) | 9 (dollar rates not readable) | 6 (lake tier, 12 years) | 7.9 |
| Wazuh | 7 (no UEBA, no AI, TI not counted) | 8 | 10 | 9 | 6 (archive tier, 1-yr archive on Medium) | 7.6 |
| Rapid7 InsightIDR | 10 | 6 | 6 | 6 | 2 | 6.0 |

Ties at 7.9 ordered by data score, then alphabetically.

## Dossiers
- Datadog: SaaS SIEM on Datadog logs; list price per 1M analyzed events.
- Graylog: Open (SSPL) free; Enterprise and Security with public starting prices; self-managed or Cloud.
- CrowdStrike: Falcon NG-SIEM; agentic SOAR, Onum pipelines, federated search; quote only.
- Google SecOps: SIEM, SOAR and GTI; packages by ingestion; 1 year retention included.
- Sentinel: cloud-native SIEM; analytics and data lake tiers; Azure portal support ends Mar 31 2027.
- Wazuh: open-source SIEM and XDR; Cloud tiers from $571/mo.
- Rapid7: InsightIDR packages Essentials, Advanced, Ultimate; no public price.

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| SP1 | Splunk ES pricing models | https://www.splunk.com/en_us/products/pricing.html | 1 | 2026-11-15 | "Choose from activity-based, workload, or ingest pricing" |
| SP2 | ES editions are quote only | https://www.splunk.com/en_us/products/pricing.html | 1 | 2026-11-15 | "Essentials Edition Human-led, AI-accelerated defense. Get a quote" |
| SP3 | Premier edition | https://www.splunk.com/en_us/products/pricing.html | 1 | 2026-11-15 | "Premier Edition Adaptive, autonomous defense. Get a quote" |
| SP4 | Splunk Enterprise air-gapped | https://www.splunk.com/en_us/products/pricing.html | 1 | 2026-11-15 | "even in air-gapped environments" |
| SP5 | Pre-ingest filtering | https://www.splunk.com/en_us/products/pricing.html | 1 | 2026-11-15 | "filter noise before it impacts your budget" |
| SP6 | Federated Search | https://www.splunk.com/en_us/products/pricing.html | 1 | 2026-11-15 | "Federated Search Unify search across different sources" |
| SP7 | Free trial offered | https://www.splunk.com/en_us/products/pricing.html | 1 | 2026-11-15 | "Get a quote Free trial" |
| DD1 | Cloud SIEM list price unit | https://www.datadoghq.com/pricing/list/ | 1 | 2026-11-15 | "Cloud SIEM Per 1M analyzed events, per month" |
| DD2 | Billing columns | https://www.datadoghq.com/pricing/list/ | 1 | 2026-11-15 | "Billed Annually Billed Month-to-month Billed On-demand" |
| DD3 | Detection engine and TI | https://www.datadoghq.com/pricing/ | 1 | 2026-11-15 | "real-time detection engine and built-in threat intelligence" |
| DD4 | 12 months of security data | https://www.datadoghq.com/pricing/ | 1 | 2026-11-15 | "conduct investigations and threat hunts across 12-months of security data" |
| DD5 | Flex storage retention | https://www.datadoghq.com/pricing/ | 1 | 2026-11-15 | "Flexible long-term retention up to 15 months without the need to rehydrate" |
| DD6 | 800+ rules | https://www.datadoghq.com/product/cloud-siem/ | 1 | 2026-11-15 | "Defend against attacks with 800+ Detection Rules" |
| DD7 | Entity analytics | https://www.datadoghq.com/product/cloud-siem/ | 1 | 2026-11-15 | "detect suspicious user and entity activities and patterns" |
| DD8 | OCSF | https://www.datadoghq.com/product/cloud-siem/ | 1 | 2026-11-15 | "normalize logs from any source into OCSF" |
| DD9 | Integrations | https://www.datadoghq.com/product/cloud-siem/ | 1 | 2026-11-15 | "Utilize 1,000+ integrations" |
| DD10 | Pipelines route logs | https://www.datadoghq.com/product/cloud-siem/ | 1 | 2026-11-15 | "aggregate, process, and route all of your logs to Datadog through 1,000+ integrations" |
| DD11 | AI: Bits Security Analyst | https://www.datadoghq.com/product/cloud-siem/ | 1 | 2026-11-15 | "Bits Security Analyst" |
| GL1 | Open edition free | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Graylog Open Always FREE Source-available under SSPL." |
| GL2 | Enterprise price | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Graylog Enterprise Starting at $15,000 /year" |
| GL3 | Security price | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Graylog Security Starting at $18,000 /year" |
| GL4 | Licensing unit | https://graylog.org/pricing/ | 1 | 2026-11-15 | "From 10 GB/day on daily volume or 100 GCUs on annual consumption" |
| GL5 | ML anomaly detection | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Machine-learning anomaly detection" |
| GL6 | Threat context | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Risk multipliers using adversary campaign intelligence" |
| GL7 | Case creation | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Automatic case creation with investigation evidence collection" |
| GL8 | API and MCP | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Full back-end access through REST API and MCP server" |
| GL9 | Pipelines and routing | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Pipelines, streams and data routing" |
| GL10 | Cloud in AWS Marketplace | https://graylog.org/pricing/ | 1 | 2026-11-15 | "Graylog Cloud is also available in the AWS Marketplace." |
| GL11 | No volume restrictions on Open | https://graylog.org/pricing/ | 1 | 2026-11-15 | "No volume restrictions." |
| CS1 | NG-SIEM scope | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "unifies cross-domain security data, coordinated multi-agent investigations, and automated response" |
| CS2 | Agentic SOAR | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "Charlotte Agentic SOAR brings reasoning, automation, and human oversight together" |
| CS3 | Behavior baselines | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "learns normal behavior for each agent and its owner" |
| CS4 | Onum pipelines | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "route data in real time" |
| CS5 | Search speed (vendor claim) | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "150x faster search at petabyte scale" |
| CS6 | Federated search sources | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "data in S3, Snowflake, ExtraHop, and more" |
| CS7 | Third-party EDR edition | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "Extend AI-native operations to third-party EDR, starting with Microsoft Defender." |
| CS8 | Low-cost retention | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "Falcon Search Retention Stop adversaries and achieve compliance with scalable, cost-effective data storage." |
| CS9 | Free trial | https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | 1 | 2026-11-15 | "Start free trial" |
| GS1 | 1 year retention | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "Includes one year of security telemetry retention at no additional cost." |
| GS2 | Packages by ingestion | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "Google Security Operations is available in packages and based on ingestion." |
| GS3 | Parsers and SOAR integrations | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "full access to our 700+ parsers and 300+ SOAR integrations" |
| GS4 | UEBA | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "Use YARA-L to create rules for your own user and entity behavior analytics" |
| GS5 | Google Threat Intelligence | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "Full access to Google Threat Intelligence (which includes Mandiant, VirusTotal, and Google threat intel)" |
| GS6 | Gemini | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "Leverage Gemini to search your data" |
| GS7 | Sales pricing | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "Contact sales for pricing" |
| GS8 | Standard rule cap | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "supports up to 1,000 single-event and 75 multi-event rules" |
| GS9 | Pipeline management | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "Includes limited filtering and transformations." |
| GS10 | BigQuery storage | https://cloud.google.com/security/products/security-operations | 1 | 2026-11-15 | "Free storage for BigQuery exports for Google SecOps data up to your retention period" |
| MS1 | Cloud-native SIEM | https://learn.microsoft.com/en-us/azure/sentinel/overview | 1 | 2026-11-15 | "Microsoft Sentinel is a cloud-native SIEM solution" |
| MS2 | Playbooks | https://learn.microsoft.com/en-us/azure/sentinel/overview | 1 | 2026-11-15 | "playbooks, which are a collection of remediation actions" |
| MS3 | Connectors | https://learn.microsoft.com/en-us/azure/sentinel/overview | 1 | 2026-11-15 | "You can also use common event format, Syslog, or REST-API to connect your data sources" |
| MS4 | Azure portal retirement | https://learn.microsoft.com/en-us/azure/sentinel/overview | 1 | 2026-11-15 | "Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal." |
| MS5 | Data tiers | https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/ | 1 | 2026-11-15 | "can be ingested into either the analytics or data lake tier." |
| MS6 | Commitment range | https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/ | 1 | 2026-11-15 | "from 100 GB to 50,000 GB" |
| MS7 | Commitment savings | https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/ | 1 | 2026-11-15 | "savings up to 52% over Pay-As-You-Go rates" |
| MS8 | Free ingestion allowance | https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/ | 1 | 2026-11-15 | "Get up to 5 MB of free Microsoft Sentinel data ingestion daily per user for key security logs." |
| MS9 | UEBA, TI, SOAR | https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/ | 1 | 2026-11-15 | "Unify AI, security orchestration and response, behavior analytics, threat intelligence, and a cost-effective data lake with one solution" |
| MS10 | Data lake 12 years | https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-lake-overview | 1 | 2026-11-15 | "cost effective retention of large volumes of security data for up to 12 years" |
| MS11 | Free trial 10 GB/day | https://learn.microsoft.com/en-us/azure/sentinel/billing | 1 | 2026-11-15 | "waived during the 31-day trial period" |
| WZ1 | XDR and SIEM | https://wazuh.com/ | 1 | 2026-11-15 | "Unified XDR and SIEM protection for endpoints and cloud workloads." |
| WZ2 | No license cost | https://wazuh.com/ | 1 | 2026-11-15 | "no vendor lock-in, and no license cost" |
| WZ3 | Active response | https://wazuh.com/ | 1 | 2026-11-15 | "Its active responses are granular" |
| WZ4 | Event analysis | https://wazuh.com/platform/siem/ | 1 | 2026-11-15 | "aggregates, stores, and analyzes security event data" |
| WZ5 | Cloud price | https://wazuh.com/cloud/ | 1 | 2026-11-15 | "Small Up to 100 1 month 3 months Standard Starting at $571 /month" |
| WZ6 | Cloud trial | https://wazuh.com/cloud/ | 1 | 2026-11-15 | "Enjoy a free 14-day trial" |
| WZ7 | Cloud compliance | https://wazuh.com/cloud/ | 1 | 2026-11-15 | "Compliant with PCI DSS and SOC2." |
| R71 | Unified view | https://www.rapid7.com/products/siem/ | 1 | 2026-11-15 | "Combine logs, telemetry, and asset context from cloud, SaaS, endpoints, and your hybrid environment" |
| R72 | SOAR and AI | https://www.rapid7.com/products/siem/ | 1 | 2026-11-15 | "SOAR automation and guided AI response shrink dwell time" |
| R73 | Alert enrichment | https://www.rapid7.com/products/siem/ | 1 | 2026-11-15 | "exposure, vulnerability, threat intelligence, 3rd party, and asset risk data" |
| R74 | Ultimate XDR | https://www.rapid7.com/products/siem/ | 1 | 2026-11-15 | "full XDR capabilities & embedded DFIR in a single lightweight agent." |
| R75 | Feature list (UEBA, deception) | https://www.rapid7.com/products/siem/ | 1 | 2026-11-15 | "User & Entity Behavior Analytics" |

## Excluded-vendor check
All 7 alternatives and Splunk checked against excluded-vendors.md: none listed. Microsoft and Google are explicitly allowed. Datadog page navigation names Sumo Logic and New Relic; not reproduced on our page.

## Gaps
- Sentinel per-GB dollar rates load by script; not readable as text, so no dollar figure stated.
- Datadog SOAR (Workflow Automation) not documented on the Cloud SIEM page; scored as missing.
- Rapid7 data tiering and retention not on the fetched page; scored as none.
- Splunk ES feature split by edition is read from the checkmark table (SOAR, UEBA ticked only under Premier).
