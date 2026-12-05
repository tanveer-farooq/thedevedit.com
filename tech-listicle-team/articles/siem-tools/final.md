---
title: "The 7 best SIEM tools for 2026"
seo_title: "Best SIEM tools | TheDevEdit"
meta_description: "The 7 best SIEM tools for security teams in 2026, scored from vendor docs on detection, deployment, pricing and admin controls. Prices checked Nov 15, 2026."
slug: siem-tools
url: /siem-tools/
canonical: https://thedevedit.com/siem-tools/
robots: noindex (brief Human input 7, for now)
category: security
content_type: tools
structure: page-structures.md section 1 (layout of 2026-11-15; docs-based evaluation, house byline)
primary_keyword: siem tools
secondary_keywords:
  - best siem tools
  - siem software
  - open source siem
  - cloud siem
search_intent: "commercial investigation (proposed)"
target_audience: "(proposed) security engineers, SOC leads and IT leads at small to mid-size B2B and tech companies choosing or replacing a SIEM"
last_updated: 2026-11-15
item_count: 7
word_count: 2745
read_time: "13 min"
revision: 0
author: Zaid Bin Ashraf
research: research.md
jump_to_tool:
  - "Graylog"
  - "Blumira"
  - "Datadog Cloud SIEM"
  - "Microsoft Sentinel"
  - "Wazuh"
  - "FortiSIEM"
  - "Splunk Enterprise Security"
---

<!-- 1.1 HEADER -->

`// BEST-OF LIST` · `UPDATED NOV 15, 2026`

# The 7 best SIEM tools for 2026

These are the 7 best SIEM tools in 2026 for security and IT teams: open core, cloud-native and self-hosted options, each scored from vendor docs and pricing pages on detection, deployment, price and admin controls.

Zaid Bin Ashraf · 13 min read · 7 tools reviewed · prices checked Nov 15, 2026

We scored every tool with the same published rubric from documentation, and vendors cannot pay for a ranking. Some links earn us a commission. [How we evaluated](#how-we-evaluated)

<!-- 1.2 -->

`// THE SHORT ANSWER`

Graylog is the best SIEM tool on our rubric (8.2/10). Graylog Open is ["Always FREE"](https://graylog.org/pricing/), and its Enterprise and Security tiers show starting prices, with anomaly detection and automated workflows in Security.

Pick Blumira for per-user pricing, Microsoft Sentinel on Azure or Wazuh for free open source.

- **BEST OVERALL** · `Gr` **Graylog** · Free open edition plus a price on every paid tier. · [Visit site ↗](https://graylog.org/pricing/) · Read review (below)
- **BEST FOR SMALL TEAMS** · `Bl` **Blumira** · Per-employee prices with one year of log retention. · [Visit site ↗](https://www.blumira.com/pricing) · Read review (below)
- **BEST OPEN SOURCE** · `Wa` **Wazuh** · Free self-hosted SIEM and XDR, or hosted from $571/mo. · [Visit site ↗](https://wazuh.com/cloud/) · Read review (below)

<!-- 1.3 rubric table only; feeds the "How we score" note -->

<a id="how-we-evaluated"></a>

`// HOW WE EVALUATED`

## Seven SIEM tools, one published rubric.

On November 15, 2026 we reviewed each SIEM's official product pages, docs and pricing pages. We did not install, run or test any of them, and no vendor saw this article before publication.

Each candidate needed current official pages we could read that day. Google Security Operations, Rapid7 and CrowdStrike scored just below the cut, mostly because no SIEM price was published.

| Criterion | Weight | How it is scored |
|---|---|---|
| Detection and response | 30% | Built-in detection rules, behavior analytics (UEBA or anomaly detection), threat intelligence, SOAR or automated playbooks, AI assistant. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud (SaaS), self-hosted (on-prem or your own VMs), hybrid or hardware appliance. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free edition or free ingest allowance plus a published entry price. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: no published entry price, sales-only top tier, usage or ingest rates not published, entry plan sold only on annual or custom terms. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, retention controls, compliance reporting or framework mapping, SOC 2 or similar attestation (floor 4). |

<!-- 1.4 -->

`// COMPARISON TABLE`

## Best SIEM tools compared

Filters: Free tier · Self-hosted option · Business plan with SSO. Sort: Our ranking · Rating · Price low to high. Tick up to 3 tools to compare side by side.

| TOOL | BEST FOR | PRICING (as of Nov 2026) | FREE TIER | DEPLOYMENT | BUSINESS PLAN WITH SSO | SCORE | |
|---|---|---|---|---|---|---|---|
| #1 `Gr` Graylog | Open core with priced tiers | Enterprise from $15,000/yr; Security from $18,000/yr | Yes (Graylog Open) | Cloud + self-managed | Yes (Enterprise) | 8.2 | [Visit ↗](https://graylog.org/pricing/) |
| #2 `Bl` Blumira | Small teams, per-user pricing | Detect $12, Respond $16, Automate $21 per employee/mo | No (30-day trial) | Cloud | Yes (SAML listed) | 7.8 | [Visit ↗](https://www.blumira.com/pricing) |
| #3 `Dd` Datadog Cloud SIEM | Teams already on Datadog | Not published on the pricing page | No (14-day trial) | Cloud | Yes (SAML on Pro and Enterprise) | 7.6 | [Visit ↗](https://www.datadoghq.com/product/cloud-siem/) |
| #4 `Ms` Microsoft Sentinel | Microsoft and Azure shops | Pay as you go or commitment tiers from 100 GB/day | Yes (5 MB/user/day for key logs) | Cloud | Not documented | 7.5 | [Visit ↗](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/) |
| #5 `Wa` Wazuh | Free open source SIEM | Cloud from $571/mo (100 agents) | Yes (open source) | Cloud + self-hosted | Not documented | 7.4 | [Visit ↗](https://wazuh.com/cloud/) |
| #6 `Fo` FortiSIEM | Hybrid IT and OT estates | Contact sales | No (free demo) | SaaS + VM + appliance | Not documented | 7.3 | [Visit ↗](https://www.fortinet.com/products/siem/fortisiem) |
| #7 `Sp` Splunk Enterprise Security | Large SOCs on Splunk | Quote only (activity, workload or ingest) | No | Cloud + on-prem | Not documented | 7.2 | [Visit ↗](https://www.splunk.com/en_us/products/enterprise-security.html) |

Prices checked by hand on Nov 15, 2026 from vendor pricing pages, in USD, for the entry paid plans; most SIEMs also charge by data volume, assets or users.

How we score: detection and response 30% · deployment options 15% · free and entry access 15% · pricing clarity 15% · admin and compliance 25%. Editorial scores from official docs and pricing, not hands-on tests.

Vendors can't pay for a ranking. Some links earn us a commission.

<!-- Empty filter state (template text): "No tools match this filter." -->

<!-- 1.5 Sponsored slot: optional, omitted -->

`// THE REVIEWS`

## The 7 best SIEM tools, reviewed

`#1` `Gr`

### Graylog

**Best for open core with priced tiers** · **8.2 /10** (editorial score) · [Visit Graylog ↗](https://graylog.org/pricing/)

Graylog is an open core SIEM with a free self-managed edition and published prices for its Enterprise and Security tiers.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Graylog homepage screenshot, caption "Graylog homepage, captured <date>", domain graylog.org shown]

- **WHY WE PICKED IT:** Graylog is the only tool here with a free edition and a price on every paid tier. Graylog Open is ["Always FREE"](https://graylog.org/pricing/), and the Security tier adds anomaly detection, automated workflows and AI incident reports.
- **WHO IT'S FOR:** Teams that want to start on free, self-managed log search and grow into a priced SIEM.
- **STANDOUT FEATURES:**
  - **Free open edition:** Graylog Open is ["Source-available under SSPL. No volume restrictions."](https://graylog.org/pricing/)
  - **Anomaly detection:** the Security tier lists ["Machine-learning anomaly detection."](https://graylog.org/pricing/)
  - **Guided response:** Security includes ["Guided response and automated workflows."](https://graylog.org/pricing/)
  - **AI incident reports:** ["AI-generated incident reports with remediation recommendations"](https://graylog.org/pricing/) come with Security.
  - **Two deployment paths:** run it self-managed or on Graylog Cloud, also sold in the AWS Marketplace.
- **INTEGRATIONS:** Integrations include AWS CloudTrail, Azure Event Hubs, CrowdStrike, Google Workspace, Microsoft Defender for Endpoint, Okta, Palo Alto Networks and Sophos Central, per [Graylog's inputs docs](https://go2docs.graylog.org/current/getting_in_log_data/inputs.htm).
- **PRICING:** As of Nov 2026, Graylog Open is free, [Enterprise starts at $15,000/year](https://graylog.org/pricing/) and Security at $18,000/year, both from 10 GB/day.
- **PROS:**
  - Free edition has no volume restrictions.
  - Every paid tier shows a starting price.
  - SSO, LDAP roles and audit logs in Enterprise.
- **CONS:**
  - Paid tiers are priced per year only.
  - Anomaly detection and AI reports need the Security tier.
  - We found no SOC 2 report on its pricing page.
- **SCORE BREAKDOWN:** Detection and response 8 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 7

`#2` `Bl`

### Blumira

**Best for small teams, per-user pricing** · **7.8 /10** (editorial score) · [Visit Blumira ↗](https://www.blumira.com/pricing)

Blumira is a cloud SIEM for small teams, priced per employee, with managed detections and one year of log retention.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Blumira homepage screenshot, caption "Blumira homepage, captured <date>", domain blumira.com shown]

- **WHY WE PICKED IT:** Blumira takes full marks on pricing clarity: all three editions show a per-employee price on its [pricing page](https://www.blumira.com/pricing). It pairs that with pre-tuned detections, compliance reports and one year of retention.
- **WHO IT'S FOR:** Small IT and security teams that want a SIEM without staffing a full SOC.
- **STANDOUT FEATURES:**
  - **Pre-tuned detections:** it ships ["expert-built detections that filter out noisy alerts."](https://www.blumira.com/pricing)
  - **Automated response:** Automate can ["stop threats instantly using automated isolation and blocklisting."](https://www.blumira.com/pricing)
  - **Log retention:** every edition lists ["1-year unlimited log retention."](https://www.blumira.com/pricing)
  - **Compliance reporting:** Detect promises ["compliance-ready reporting without alert overload."](https://www.blumira.com/pricing)
- **INTEGRATIONS:** Integrations include Cisco Umbrella, Duo Security, Google Workspace, Infoblox, Microsoft 365, Microsoft Intune, Mimecast and Okta, per [Blumira's integrations page](https://www.blumira.com/integrations).
- **PRICING:** As of Nov 2026, [Detect is $12, Respond $16 and Automate $21](https://www.blumira.com/pricing) per employee per month; a 30-day trial covers Automate.
- **PROS:**
  - All three editions have a published price.
  - One year of log retention on every edition.
  - SAML is listed in additional functionality.
- **CONS:**
  - We found no free edition, only a 30-day trial.
  - Cloud only; we found no self-hosted option.
  - We found no UEBA or AI assistant on its pages.
- **SCORE BREAKDOWN:** Detection and response 8 · Deployment options 6 · Free and entry 8 · Pricing clarity 10 · Admin and compliance 7

`#3` `Dd`

### Datadog Cloud SIEM

**Best for teams already on Datadog** · **7.6 /10** (editorial score) · [Visit Datadog Cloud SIEM ↗](https://www.datadoghq.com/product/cloud-siem/)

Datadog Cloud SIEM is a SaaS SIEM inside the Datadog platform, with 800+ detection rules, SOAR workflows and Bits AI investigations.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Datadog Cloud SIEM product page screenshot, caption "Datadog Cloud SIEM page, captured <date>", domain datadoghq.com shown]

- **WHY WE PICKED IT:** Datadog has the strongest detection score in our top three. Its [product page](https://www.datadoghq.com/product/cloud-siem/) lists 800+ detection rules, risk scoring with entity analytics, 1,000+ workflow actions and Bits AI investigations.
- **WHO IT'S FOR:** Teams already sending logs and metrics to Datadog that want security detection on the same data.
- **STANDOUT FEATURES:**
  - **Built-in rules:** it cites ["800+ Detection Rules"](https://www.datadoghq.com/product/cloud-siem/) from Datadog's Security Research team.
  - **Entity analytics:** ["Prioritize threats using risk scoring and entity analytics"](https://www.datadoghq.com/product/cloud-siem/) with Cloud Security context.
  - **SOAR workflows:** teams can ["utilize over 1000 actions to orchestrate processes."](https://www.datadoghq.com/product/cloud-siem/)
  - **AI investigations:** ["Leverage Bits AI's autonomous investigations of SIEM signals."](https://www.datadoghq.com/product/cloud-siem/)
  - **Long lookback:** investigate ["across 15+ months of historical data."](https://www.datadoghq.com/product/cloud-siem/)
- **INTEGRATIONS:** Integrations include Okta, Auth0, Cisco Duo, OneLogin, PingFederate, Bitwarden and Keeper Security, per [Datadog's content packs](https://docs.datadoghq.com/security/cloud_siem/ingest_and_enrich/content_packs/).
- **PRICING:** As of Nov 2026, we found no Cloud SIEM price on Datadog's [pricing page](https://www.datadoghq.com/pricing/?product=cloud-siem); a 14-day trial covers the full suite.
- **PROS:**
  - Detections, SOAR and AI on one platform.
  - SAML SSO and SOC 2 listed by Datadog.
  - 15+ months of searchable history.
- **CONS:**
  - We found no published Cloud SIEM price.
  - SaaS only; we found no self-hosted option.
  - No free edition, only a 14-day trial.
- **SCORE BREAKDOWN:** Detection and response 9 · Deployment options 6 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 8

`#4` `Ms`

### Microsoft Sentinel

**Best for Microsoft and Azure shops** · **7.5 /10** (editorial score) · [Visit Microsoft Sentinel ↗](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/)

Microsoft Sentinel is a cloud-native SIEM and SOAR with built-in analytics rules, Logic Apps playbooks and free ingestion for key logs.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Microsoft Sentinel homepage screenshot, caption "Microsoft Sentinel homepage, captured <date>", domain microsoft.com shown]

- **WHY WE PICKED IT:** Sentinel scores 9 on detection and response. Its [overview docs](https://learn.microsoft.com/en-us/azure/sentinel/overview) cover analytics and anomaly rules, MITRE ATT&CK coverage, threat intelligence, automation rules and playbooks, and the [pricing page](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/) offers free ingestion for key logs.
- **WHO IT'S FOR:** Security teams already running Microsoft 365, Entra ID or Azure workloads.
- **STANDOUT FEATURES:**
  - **Analytics rules:** use ["out of the box analytic rules as-is, or as a starting point"](https://learn.microsoft.com/en-us/azure/sentinel/overview)
  - **Anomaly detection:** it provides ["rules to map your network behavior and then look for anomalies"](https://learn.microsoft.com/en-us/azure/sentinel/overview).
  - **Logic Apps playbooks:** ["Playbooks in Microsoft Sentinel are based on workflows built in Azure Logic Apps."](https://learn.microsoft.com/en-us/azure/sentinel/overview)
  - **Data lake tier:** ["Low-cost, long-term storage of security data"](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/) for investigations and compliance.
- **INTEGRATIONS:** Connectors include Microsoft Entra ID, Azure Activity and Azure Storage, plus Syslog and REST API; playbooks reach ServiceNow and Jira, per [Microsoft's docs](https://learn.microsoft.com/en-us/azure/sentinel/overview).
- **PRICING:** As of Nov 2026, [up to 5 MB/user/day of key logs is free](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/); commitment tiers save up to 52% over pay-as-you-go. No per-GB rate is shown.
- **PROS:**
  - Free ingestion for key security logs per user.
  - Out-of-the-box analytics and anomaly rules.
  - Commitment tiers cut costs up to 52%.
- **CONS:**
  - Cloud only; we found no self-hosted option.
  - The pricing page shows no per-GB rates.
  - Azure portal support ends March 31, 2027.
- **SCORE BREAKDOWN:** Detection and response 9 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 6

`#5` `Wa`

### Wazuh

**Best free open source SIEM** · **7.4 /10** (editorial score) · [Visit Wazuh ↗](https://wazuh.com/cloud/)

Wazuh is a free, open source SIEM and XDR platform you can self-install or run as Wazuh Cloud from $571 a month.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Wazuh homepage screenshot, caption "Wazuh homepage, captured <date>", domain wazuh.com shown]

- **WHY WE PICKED IT:** Wazuh scores full marks on free and entry access. Its [getting started docs](https://documentation.wazuh.com/current/getting-started/index.html) call it ["a free and open source security platform that unifies XDR and SIEM capabilities,"](https://documentation.wazuh.com/current/getting-started/index.html) and [Wazuh Cloud](https://wazuh.com/cloud/) lists public monthly prices.
- **WHO IT'S FOR:** Teams with the skills to run their own SIEM, or small teams wanting a cheap hosted one.
- **STANDOUT FEATURES:**
  - **Free self-hosted core:** the open source platform installs on your own servers at no license cost.
  - **Threat intelligence:** Wazuh ["integrates threat intelligence feeds"](https://wazuh.com/platform/siem/) when correlating events.
  - **Compliance mapping:** tracks [PCI DSS, NIST 800-53, GDPR, TSC SOC2, and HIPAA](https://wazuh.com/platform/siem/) requirements.
  - **Hosted option:** Wazuh Cloud is its [software as a service (SaaS) solution](https://documentation.wazuh.com/current/getting-started/index.html).
- **INTEGRATIONS:** Integrations include OpenSearch, Splunk, Amazon Security Lake, Slack, VirusTotal, Shuffle and Maltiverse, per [Wazuh's integration docs](https://documentation.wazuh.com/current/user-manual/manager/integration-with-external-apis.html).
- **PRICING:** As of Nov 2026, self-hosted is free; [Wazuh Cloud](https://wazuh.com/cloud/) starts at $571/month (Small), $923 (Medium), $1467 (Large), custom beyond; 14-day trial, no card.
- **PROS:**
  - Free and open source, with no license fee.
  - Cloud tiers show public monthly prices.
  - 14-day Cloud trial needs no credit card.
- **CONS:**
  - We found no active response details on its SIEM page.
  - We found no SSO or RBAC on fetched pages.
  - Self-hosting means you run and patch it.
- **SCORE BREAKDOWN:** Detection and response 6 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 6

`#6` `Fo`

### FortiSIEM

**Best for hybrid IT and OT estates** · **7.3 /10** (editorial score) · [Visit FortiSIEM ↗](https://www.fortinet.com/products/siem/fortisiem)

FortiSIEM is a SIEM with UEBA, 2,800+ IT/OT correlation rules and built-in FortiSOAR, sold as SaaS, VM or hardware appliance.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: FortiSIEM homepage screenshot, caption "FortiSIEM homepage, captured <date>", domain fortinet.com shown]

- **WHY WE PICKED IT:** FortiSIEM scores full marks on detection and deployment. Its [product page](https://www.fortinet.com/products/siem/fortisiem) lists UEBA, 2,800+ IT/OT correlation rules, built-in FortiSOAR and FortiAI-Assist, with SaaS, VM, appliance and hybrid deployment.
- **WHO IT'S FOR:** Teams monitoring mixed IT and OT networks that need on-prem or hybrid deployment.
- **STANDOUT FEATURES:**
  - **UEBA and rules:** it ["detects attacks using UEBA, over 2800 IT/OT correlation rules"](https://www.fortinet.com/products/siem/fortisiem).
  - **SOAR built in:** it ["unites the power of FortiSIEM and FortiSOAR into a single SIEM solution"](https://www.fortinet.com/products/siem/fortisiem).
  - **Global SaaS:** ["FortiSIEM Cloud is hosted in 19 locations throughout the world."](https://www.fortinet.com/products/siem/fortisiem)
  - **Hybrid deployment:** ["SaaS, cloud, and on-prem solutions can be combined to meet your needs."](https://www.fortinet.com/products/siem/fortisiem)
- **INTEGRATIONS:** Integrations include Amazon Web Services, Cisco, Citrix, Acronis, Armis, Bitdefender and Claroty, per [Fortinet's FortiSIEM page](https://www.fortinet.com/products/siem/fortisiem).
- **PRICING:** As of Nov 2026, [FortiSIEM lists no public prices](https://www.fortinet.com/products/siem/fortisiem); you request a demo or quote from Fortinet.
- **PROS:**
  - Runs as SaaS, VM, hardware appliance or hybrid.
  - Over 2,800 out-of-the-box IT/OT correlation rules.
  - SOAR playbooks included in the same product.
- **CONS:**
  - No public pricing; quote only.
  - We found no free tier or trial price.
  - Admin and compliance controls not on its product page.
- **SCORE BREAKDOWN:** Detection and response 10 · Deployment options 10 · Free and entry 6 · Pricing clarity 6 · Admin and compliance 4

`#7` `Sp`

### Splunk Enterprise Security

**Best for large SOCs on Splunk** · **7.2 /10** (editorial score) · [Visit Splunk Enterprise Security ↗](https://www.splunk.com/en_us/products/enterprise-security.html)

Splunk Enterprise Security is a quote-priced SIEM with Detection Studio, UEBA and SOAR, running in the cloud or on-prem.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Splunk Enterprise Security product page screenshot, caption "Splunk Enterprise Security page, captured <date>", domain splunk.com shown]

- **WHY WE PICKED IT:** Splunk ES scores full marks on detection and response. Its [product page](https://www.splunk.com/en_us/products/enterprise-security.html) covers Detection Studio, UEBA, threat intelligence, SOAR and an AI assistant, and Splunk sells it for cloud and on-prem deployments.
- **WHO IT'S FOR:** Large security operations teams already collecting their logs in Splunk.
- **STANDOUT FEATURES:**
  - **Detection Studio:** ["provides a complete detection lifecycle experience"](https://www.splunk.com/en_us/products/enterprise-security.html) for testing and rolling out detections.
  - **UEBA:** ["continuously learns and baselines normal user and entity behavior"](https://www.splunk.com/en_us/products/enterprise-security.html) on the Premier edition.
  - **SOAR:** ["automates security workflows, reducing manual effort, alert fatigue, and response times."](https://www.splunk.com/en_us/products/enterprise-security.html)
  - **AI assistant:** gives investigation guidance, query help, summaries and automated reports.
- **PRICING:** As of Nov 2026, [Splunk offers](https://www.splunk.com/en_us/products/pricing.html) activity-based, ingest, workload and entity pricing; Enterprise Security is quote only, in Essentials and Premier editions.
- **PROS:**
  - Full detection lifecycle tooling in one product.
  - Runs in the cloud, self-managed or on-prem.
  - Premier bundles UEBA and SOAR.
- **CONS:**
  - We found no public Enterprise Security prices.
  - UEBA and SOAR need the Premier edition.
  - We found no SSO or audit log details on fetched pages.
- **SCORE BREAKDOWN:** Detection and response 10 · Deployment options 8 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 4

`// FAQ`

## FAQs about SIEM tools

**What is a SIEM tool?**
A SIEM (security information and event management) tool collects logs from your systems, correlates them against detection rules and raises alerts. Most now add behavior analytics, threat intelligence and automated response playbooks.

**Is there a free SIEM tool?**
Yes. Wazuh is free and open source to self-host, and Graylog Open is free with no volume restrictions. Microsoft Sentinel also offers [up to 5 MB/user/day of key logs free](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/).

**How much does a SIEM cost?**
It varies widely. Blumira starts at $12 per employee per month, Wazuh Cloud at $571 a month and Graylog Enterprise at $15,000 a year. FortiSIEM and Splunk Enterprise Security are quote only.

**Should I choose a cloud or self-hosted SIEM?**
Choose cloud if you want no servers to run; Blumira, Datadog and Sentinel are cloud only. Choose self-hosted for data control or OT networks; Wazuh, Graylog, FortiSIEM and Splunk support it.

**Which SIEM is best for a Microsoft environment?**
Microsoft Sentinel. It ships connectors for Microsoft Entra ID and Azure Activity, builds playbooks on Azure Logic Apps and ingests key security logs free per user, per [Microsoft's docs](https://learn.microsoft.com/en-us/azure/sentinel/overview).

<!-- 1.10 -->

**About the author**

Zaid Bin Ashraf, Writer and reviewer, security. Application security leader and offensive security researcher. 11 years and 100+ penetration tests, now focused on AI and agentic security.

**Built a SIEM tool? Send it in.** We review every submission against the same rubric. Listing is free. Get your tool listed [LINK PENDING: submit page, URL not set]
