---
title: "The 7 best network monitoring tools for 2026"
seo_title: "Best network monitoring tools | TheDevEdit"
meta_description: "The 7 best network monitoring tools for 2026, ranked from official docs on SNMP, flows, deployment, pricing and admin controls. Prices checked Dec 7, 2026."
slug: network-monitoring-tools
url: /network-monitoring-tools/
canonical: https://thedevedit.com/network-monitoring-tools/
robots: noindex (brief: ships noindex)
category: devops
content_type: tools
structure: page-structures.md section 1 (Cards layout of /ai-tools/; docs-based evaluation, no test sections, no reader-facing scores)
rubric: network-monitoring-tools
primary_keyword: network monitoring tools
secondary_keywords:
  - network monitoring software (proposed)
  - snmp monitoring tools (proposed)
  - free network monitoring tools (proposed)
search_intent: "commercial investigation (brief: commercial)"
target_audience: "(proposed) IT and network operations leads at mid-size companies and MSPs choosing a tool to watch routers, switches, firewalls and Wi-Fi"
last_updated: 2026-12-07
item_count: 7
word_count: 2983
read_time: "14 min"
revision: 1
author: Sameer Misger
research: research.md
jump_to_tool:
  - "Paessler PRTG"
  - "Datadog Network Device Monitoring"
  - "Checkmk"
  - "Zabbix"
  - "LogicMonitor"
  - "Domotz"
  - "Auvik"
---

<!-- 1.1 HEADER -->

`// BEST-OF LIST` · `UPDATED DEC 7, 2026`

# The 7 best network monitoring tools for 2026

These 7 network monitoring tools watch routers, switches, firewalls and Wi-Fi, from free self-hosted editions to cloud platforms. We ranked them on one rubric from vendor docs, pricing and trust pages; full APM suites are left out.

Sameer Misger · 14 min read · 7 tools ranked · prices checked Dec 7, 2026

<!-- 1.2 -->

`// THE SHORT ANSWER`

Paessler PRTG is the best network monitoring tool for most IT teams. It runs on your server or as a hosted service, reads SNMP and flow data, and has a free 100-sensor edition.

Pick Zabbix for free open-source monitoring, or Domotz for flat per-site pricing.

- **BEST OVERALL** · `Pr` **Paessler PRTG** · Self-hosted or hosted, with a free 100-sensor edition. · [Visit site ↗](https://www.paessler.com/prtg)
- **BEST OPEN SOURCE** · `Zb` **Zabbix** · Free AGPLv3 server, plus Zabbix Cloud from $50 a month. · [Visit site ↗](https://www.zabbix.com/)
- **BEST PER-SITE PRICE** · `Dz` **Domotz** · One price per site, with no per-device or per-user fees. · [Visit site ↗](https://www.domotz.com/)

<!-- 1.3 How we evaluated: not rendered on the page. It feeds the "How we rank" note. Rubric weights and every tool's scores stay in research.md (no weights or scores on the page). -->

<a id="how-we-evaluated"></a>

`// HOW WE EVALUATED`

## Seven tools, one rubric, every claim sourced.

On December 7, 2026 we read each tool's official docs, pricing page and trust or security page. We did not install or run any tool, and no vendor saw this article before publication.

Each tool had to monitor network devices over SNMP or vendor APIs, publish docs plus a pricing or licence page, and be actively maintained. Products from excluded vendors and end-of-sale products are left out.

One network monitoring rubric orders the list on five criteria:

- **Network monitoring:** discovery and topology maps, SNMP, flow analysis, alert thresholds, dashboards, config backup, and cloud or SD-WAN monitoring
- **Deployment options:** a vendor-hosted cloud edition, a self-hosted edition, and remote collectors or probes
- **Free and entry access:** a free tier or free edition, and a published entry price
- **Pricing clarity:** a priced top tier, published unit rates, and no forced annual terms
- **Admin and compliance:** SSO, role-based access, audit logs, retention controls, tenant or site separation, and SOC 2 or ISO 27001

<!-- 1.4 -->

`// COMPARISON TABLE`

## Best network monitoring tools compared

Filters: Free tier · Self-hosted option. Sort: Our ranking · Price, low to high. Tick up to 3 tools to compare side by side.

<!-- The SCORE (INTERNAL) column exists only because final-to-content.mjs matches it against each lead line. It is never rendered (scores show only on review pages, user 2026-12-05). -->

| TOOL | BEST FOR | PRICING (as of Dec 2026) | FREE TIER | DEPLOYMENT | BUSINESS PLAN WITH SSO | SCORE (INTERNAL) | |
|---|---|---|---|---|---|---|---|
| #1 `Pr` Paessler PRTG | Sensor-based monitoring | PRTG 500 $200/mo, paid annually | Yes (Freeware, 100 sensors) | Self-hosted or cloud (Hosted Monitor) | Yes (Entra ID, Okta) | 9.5 | [Visit ↗](https://www.paessler.com/prtg) |
| #2 `Dd` Datadog Network Device Monitoring | Teams already on Datadog | $7/device/mo billed annually; $8.50 monthly | No | Cloud (Agent on site) | Yes (SAML) | 9.4 | [Visit ↗](https://www.datadoghq.com/product/network-monitoring/) |
| #3 `Ck` Checkmk | Hybrid self-hosted setups | Pro from $275/mo, billed annually | Yes (Community, about 100 hosts) | Self-hosted or cloud (Checkmk Cloud) | Yes (SAML, paid editions) | 9.3 | [Visit ↗](https://checkmk.com/) |
| #4 `Zb` Zabbix | Open-source monitoring | Free; Zabbix Cloud from $50/mo | Yes (free AGPLv3 server) | Self-hosted or cloud (Zabbix Cloud) | Yes (SAML) | 9.2 | [Visit ↗](https://www.zabbix.com/) |
| #5 `Lm` LogicMonitor | Hybrid infrastructure | From $19 per Hybrid Unit/mo | No (14-day trial) | Cloud (Collectors on site) | Yes (SAML 2.0) | 9.0 | [Visit ↗](https://www.logicmonitor.com/) |
| #6 `Dz` Domotz | Per-site pricing | Per site; listed on pricing page | No (14-day trial) | Cloud (collector per site) | Yes (SSO/SAML) | 8.9 | [Visit ↗](https://www.domotz.com/) |
| #7 `Av` Auvik | Config backup and maps | Quote only, per device | No (14-day trial) | Cloud (collector on site) | Yes (SAML) | 8.4 | [Visit ↗](https://www.auvik.com/) |

Prices checked by hand on Dec 7, 2026 from each vendor's pricing page, in US dollars. Domotz showed us pounds only, so its amount is left off. PRTG and Checkmk Pro bill yearly.

LogicMonitor's prices are monthly list prices that assume minimum quantities and terms. Auvik gives prices only after a pricing form or call.

**How we rank:** we compare network monitoring, deployment options, free and entry access, pricing clarity, and admin and compliance from official docs and pricing, not hands-on tests. Vendors can't pay for a ranking. Some links earn us a commission.

<!-- Empty filter state (template text): "No tools match this filter." -->

<!-- 1.5 Sponsored slot: optional, omitted -->

<!-- 1.4 cards. The lead-line score and SCORE BREAKDOWN are internal (lint reads them); the page never shows them. -->

`// THE REVIEWS`

## The 7 best network monitoring tools, reviewed

`#1` `Pr`

### Paessler PRTG

**Best overall** · **9.5 /10** · [Visit Paessler PRTG ↗](https://www.paessler.com/prtg)

Paessler PRTG is a sensor-based network monitor you run on your own server or as PRTG Hosted Monitor, with a free 100-sensor edition.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Paessler PRTG product page screenshot, caption "Paessler PRTG product page on paessler.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #1 of 7 on our rubric. It covers all seven network checks, runs self-hosted or hosted with remote probes, and pairs a free edition with a published entry price. It gives up ground on pricing terms: subscriptions bill yearly and Enterprise Monitor is sold by quote.
- **WHO IT'S FOR:** IT teams that want SNMP, flow and cloud checks in one tool they can host themselves or let Paessler host.
- **STANDOUT FEATURES:**
  - **Auto-discovery:** it "searches for devices in your network" and adds recommended sensors, per the [auto-discovery docs](https://www.paessler.com/manuals/prtg/auto-discovery).
  - **Flow sensors:** the IPFIX sensor "receives traffic data from an Internet Protocol Flow Information Export (IPFIX) compatible device" ([IPFIX docs](https://www.paessler.com/manuals/prtg/ipfix_sensor)).
  - **Maps:** "you can create dashboards with monitoring information in a customizable layout" ([maps docs](https://www.paessler.com/manuals/prtg/maps)).
  - **Config backup:** the [UVexplorer extension](https://www.paessler.com/prtg/prtg-uvexplorer) "Automatically backs up device configurations and enables comparison across scheduled discoveries."
- **INTEGRATIONS:** Integrations include Microsoft Entra ID, Okta, Cisco Meraki and AWS, per the [PRTG manual](https://www.paessler.com/manuals/prtg/cisco_meraki_network_health_sensor).
- **PRICING:** As of Dec 2026, [PRTG pricing](https://www.paessler.com/pricing) lists a free Freeware Edition and PRTG 500 at $200 per month, paid annually, "Enough to monitor multiple aspects of 50 devices".
- **PROS:**
  - Freeware Edition covers up to 100 sensors, about 10 devices.
  - Remote probes send data from branch sites to one hub.
  - Paessler publishes SOC 2 Type II and ISO 27001 reports.
- **CONS:**
  - "PRTG only accepts one license key per server."
  - Topology and config backup come from the UVexplorer extension.
  - Over 1,000 devices moves you to Enterprise Monitor, by quote.
- **SCORE BREAKDOWN:** Network monitoring 10 · Deployment options 10 · Free and entry access 10 · Pricing clarity 8 · Admin and compliance 9

`#2` `Dd`

### Datadog Network Device Monitoring

**Best for teams already on Datadog** · **9.4 /10** · [Visit Datadog Network Device Monitoring ↗](https://www.datadoghq.com/product/network-monitoring/)

Datadog Network Device Monitoring is a Datadog SaaS product that polls devices over SNMP and reads NetFlow, sFlow and IPFIX data.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Datadog Network Device Monitoring product page screenshot, caption "Datadog Network Device Monitoring product page on datadoghq.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #2 of 7 on our rubric, with every network check and every admin control we look for. It sits below PRTG because it runs only as a cloud service and has no free tier for device monitoring.
- **WHO IT'S FOR:** Teams that already send metrics and logs to Datadog and want switches and firewalls on the same dashboards.
- **STANDOUT FEATURES:**
  - **Topology map:** links use "LLDP (Link Layer Discovery Protocol) or CDP" data, per the [topology docs](https://docs.datadoghq.com/network_monitoring/devices/topology/).
  - **Flows:** devices can send "NetFlow, jFlow, sFlow, or IPFIX traffic to the Agent NetFlow server" ([NetFlow docs](https://docs.datadoghq.com/network_monitoring/netflow/)).
  - **Config tracking:** Network Configuration Management adds "configuration awareness and change tracking" ([NCM docs](https://docs.datadoghq.com/network_monitoring/devices/config_management/)).
  - **SD-WAN:** an integration reads tunnel status and WAN link metrics from Cisco Catalyst SD-WAN.
- **INTEGRATIONS:** Integrations include Cisco SD-WAN, VeloCloud SD-WAN, Versa and Cisco Meraki, per the [NDM integrations](https://docs.datadoghq.com/network_monitoring/devices/integrations/) list.
- **PRICING:** As of Dec 2026, the [Datadog price list](https://www.datadoghq.com/pricing/list/) bills NDM "Per network device, per month": $7 billed annually, $8.50 month-to-month or $10.20 on-demand.
- **PROS:**
  - Monthly billing is available, not just annual.
  - Audit Trail retention can be set from 3 to 90 days.
  - Custom roles combine permissions for fine-grained access.
- **CONS:**
  - The NDM Summary Page is still in Preview.
  - Multi-organization accounts need Datadog support to switch on.
  - Device fees add to any other Datadog products you pay for.
- **SCORE BREAKDOWN:** Network monitoring 10 · Deployment options 8 · Free and entry access 8 · Pricing clarity 10 · Admin and compliance 10

`#3` `Ck`

### Checkmk

**Best for hybrid self-hosted setups** · **9.3 /10** · [Visit Checkmk ↗](https://checkmk.com/)

Checkmk is a monitoring platform with a free Community edition for about 100 hosts, paid self-hosted editions and a SaaS edition.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Checkmk homepage screenshot, caption "Checkmk homepage on checkmk.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #3 of 7 on our rubric. It offers every deployment model, a free edition and every admin control we look for. It gives up ground on network checks, since flow data comes through a separate ntop product, and on terms, since Pro bills yearly.
- **WHO IT'S FOR:** Teams that want one self-hosted tool for servers and network gear, with an MSP edition for client separation.
- **STANDOUT FEATURES:**
  - **Bandwidth alerts:** "Set thresholds for individual ports to receive alerts when bandwidth consumption is high" ([network page](https://checkmk.com/product/network-monitoring-software)).
  - **Topology view:** Werk 14223 added a view of "complex interconnected networks," per the [Checkmk werk](https://werks.checkmk.com/werk/14223).
  - **Distributed monitoring:** remote sites report to a central site, per the [distributed docs](https://docs.checkmk.com/latest/en/distributed_monitoring.html).
  - **Multi-tenancy:** Ultimate with Multi-Tenancy lets MSPs "operate isolated sites for multiple customers" ([MSP docs](https://docs.checkmk.com/latest/en/managed.html)).
- **INTEGRATIONS:** Integrations include Cisco, Palo Alto Networks, FortiGate, F5, AWS, Azure, Grafana and ntopng, per Checkmk's product and pricing pages.
- **PRICING:** As of Dec 2026, [Checkmk pricing](https://checkmk.com/pricing) lists Community free "Forever", and Pro from $3,300 a year ($275 a month), "billed annually".
- **PROS:**
  - Community edition scales to about 100 hosts at no cost.
  - Audit log records every configuration change.
  - Checkmk achieved ISO/IEC 27001 certification in July 2024.
- **CONS:**
  - Self-hosted and Cloud editions can't migrate between each other.
  - Built-in SAML needs a commercial edition.
  - Checkmk Cloud is capped at 50,000 services.
- **SCORE BREAKDOWN:** Network monitoring 8 · Deployment options 10 · Free and entry access 10 · Pricing clarity 9 · Admin and compliance 10

`#4` `Zb`

### Zabbix

**Best open source** · **9.2 /10** · [Visit Zabbix ↗](https://www.zabbix.com/)

Zabbix is free, open-source monitoring software you host yourself, with a paid Zabbix Cloud option that starts at $50 a month.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Zabbix homepage screenshot, caption "Zabbix homepage on zabbix.com, captured <date>"]

Zabbix 8.0.0 shipped on November 5, 2026, per the [release notes](https://www.zabbix.com/release_notes), under the AGPLv3 licence.

- **WHY WE PICKED IT:** It ranks #4 of 7 on our rubric. It pairs a free server with a priced SaaS edition and remote proxies, and every Zabbix Cloud tier shows a price. It gives up ground on network checks: we credit no flow analysis or config backup.
- **WHO IT'S FOR:** Teams with Linux admins who want full control of a free monitoring server across networks, servers and cloud.
- **STANDOUT FEATURES:**
  - **Network discovery:** Zabbix "offers automatic network discovery functionality" ([discovery docs](https://www.zabbix.com/documentation/current/en/manual/discovery/network_discovery)).
  - **Triggers:** "A trigger describes the problem condition, allowing Zabbix to react if the problem happens" ([trigger docs](https://www.zabbix.com/documentation/current/en/manual/config/triggers)).
  - **Network maps:** "All users can create network maps," per the [maps docs](https://www.zabbix.com/documentation/current/en/manual/config/visualization/maps).
  - **Proxies:** proxies collect data from remote sites, in self-hosted Zabbix or Zabbix Cloud.
- **INTEGRATIONS:** Integrations include AWS, Azure and Google Cloud, per the [Zabbix homepage](https://www.zabbix.com/), plus SAML identity providers for sign-in.
- **PRICING:** As of Dec 2026, Zabbix is free to self-host, and [Zabbix Cloud](https://www.zabbix.com/cloud) starts at $50 a month (Nano tier), with 10% off annual plans.
- **PROS:**
  - Seven Zabbix Cloud tiers, Nano to 2xLarge, all show prices.
  - Housekeeping removes outdated data on a schedule you set.
  - Zabbix holds ISO/IEC 27001 certification.
- **CONS:**
  - "SNMP checks are performed over the UDP protocol only."
  - Zabbix Cloud drops values above a tier's NVPS limit.
  - The Zabbix Cloud trial lasts only 5 days.
- **SCORE BREAKDOWN:** Network monitoring 8 · Deployment options 10 · Free and entry access 10 · Pricing clarity 10 · Admin and compliance 9

`#5` `Lm`

### LogicMonitor

**Best for hybrid infrastructure** · **9.0 /10** · [Visit LogicMonitor ↗](https://www.logicmonitor.com/)

LogicMonitor is a SaaS monitoring platform that reaches on-premises networks through Collectors and prices by Hybrid Unit from $19 a month.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: LogicMonitor homepage screenshot, caption "LogicMonitor homepage on logicmonitor.com, captured <date>"]

LogicMonitor bought Catchpoint in December 2025, and Catchpoint products now sit in its packages, per the [LogicMonitor pricing](https://www.logicmonitor.com/pricing) FAQ.

- **WHY WE PICKED IT:** It ranks #5 of 7 on our rubric. It covers all seven network checks and publishes a price for each package. It sits lower because it runs only as SaaS, has no free tier, and its list prices assume minimum quantities and terms.
- **WHO IT'S FOR:** IT teams that watch on-premises networks and cloud accounts together and want one bill per monitored resource.
- **STANDOUT FEATURES:**
  - **Discovery and topology:** it maps devices "using scheduled discovery and dynamic topology views" ([network page](https://www.logicmonitor.com/network-monitoring)).
  - **Flow monitoring:** NetFlow v5, v7 and v9, IPFIX, sFlow and JFlow, per the [flow docs](https://www.logicmonitor.com/support/network-traffic-flow-monitoring-new-ui).
  - **Config drift:** LogicMonitor tracks device configuration drift to cut failed changes.
  - **Collectors:** they "initiate only outbound communications to the LogicMonitor platform" ([security page](https://www.logicmonitor.com/security)).
- **INTEGRATIONS:** Integrations include AWS, Azure, Google Cloud and SAML 2.0 identity providers, per LogicMonitor's network page and [SSO docs](https://www.logicmonitor.com/support/single-sign-on).
- **PRICING:** As of Dec 2026, LogicMonitor lists $19, $37 and $50 per Hybrid Unit per month; one unit equals one on-premises resource.
- **PROS:**
  - All three packages show a starting price.
  - [Audit logs](https://www.logicmonitor.com/support/audit-logs) record logins and configuration changes.
  - LogicMonitor states SOC 2 Type 2 audits.
- **CONS:**
  - "Standard IPFIX sampling Information Elements are not currently recognized."
  - Prices assume minimum quantities and terms that aren't shown.
  - Free use is a 14-day trial.
- **SCORE BREAKDOWN:** Network monitoring 10 · Deployment options 8 · Free and entry access 8 · Pricing clarity 9 · Admin and compliance 9

`#6` `Dz`

### Domotz

**Best per-site price** · **8.9 /10** · [Visit Domotz ↗](https://www.domotz.com/)

Domotz is a cloud network monitoring and management service priced per site, with config backup and remote access in every plan.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Domotz homepage screenshot, caption "Domotz homepage on domotz.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #6 of 7 on our rubric. Its prices are published per site with monthly billing, and every plan includes every feature. It gives up ground because it is cloud-only, offers a trial instead of a free tier, and we credit no flow analysis.
- **WHO IT'S FOR:** MSPs and IT teams with many small sites that want a flat price per site, not per device.
- **STANDOUT FEATURES:**
  - **Topology:** Domotz can "Auto-plot the endpoints and topology of every network on an interactive map" ([features page](https://www.domotz.com/features.php)).
  - **SNMP:** monitor any SNMP v1, v2 or v3 OID and set alert thresholds.
  - **Config backup:** back up and restore configs for switches, firewalls and access points.
  - **Collectors:** one collector per site runs on 16 targets, including VMs, Docker, NAS and Raspberry Pi.
- **INTEGRATIONS:** Integrations include ServiceNow, Autotask, Zendesk, Freshdesk, Slack, Microsoft Teams, Zapier and Okta, per the [Domotz integrations](https://www.domotz.com/integrations.php) page.
- **PRICING:** As of Dec 2026, [Domotz pricing](https://www.domotz.com/pricing.php) charges per site per month, 10% off yearly; "You never pay per device or per user". It showed us pounds only.
- **PROS:**
  - Every plan includes every feature, with no add-on tiers.
  - SSO/SAML, team roles and audit logging are documented.
  - Domotz states SOC 2 Type II and ISO 27001 certification.
- **CONS:**
  - Per-device licensing for large estates goes through sales.
  - Free use is a 14-day trial.
  - Each site needs its own collector.
- **SCORE BREAKDOWN:** Network monitoring 9 · Deployment options 8 · Free and entry access 8 · Pricing clarity 10 · Admin and compliance 9

`#7` `Av`

### Auvik

**Best for config backup and maps** · **8.4 /10** · [Visit Auvik ↗](https://www.auvik.com/)

Auvik is a cloud network management platform that maps topology, backs up device configs and analyzes flows, with quote-based pricing.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Auvik homepage screenshot, caption "Auvik homepage on auvik.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #7 of 7 on our rubric. It covers all seven network checks and most admin controls. It ranks last on cost visibility: Auvik sells by quote after a pricing call, and free use is a 14-day trial.
- **WHO IT'S FOR:** MSPs and network teams that want maps, config history and flow data from one collector with little setup.
- **STANDOUT FEATURES:**
  - **Config backups:** "Auvik scans network devices for configuration changes every 60 minutes out of the box" ([config page](https://www.auvik.com/network-management-software/configuration-management-software/)).
  - **Flows:** "Analyze flows with NetFlow v5/v9, J-Flow, IPFIX, or sFlow" ([traffic page](https://www.auvik.com/network-management-software/network-traffic-analysis-software/)).
  - **Topology:** maps build from CDP, LLDP, ARP and forwarding tables.
  - **User audit log:** shows actions on sites, devices, credentials and alert settings, per the [audit log](https://support.auvik.com/hc/en-us/articles/360040421152-Can-I-see-a-history-of-user-activity) article.
- **INTEGRATIONS:** Integrations include Cisco Meraki, Fortinet, Ubiquiti UniFi, ServiceNow, Jira, Slack, Microsoft Teams and Okta, per the [Auvik integrations](https://www.auvik.com/auvik-integrations/) page.
- **PRICING:** As of Dec 2026, [Auvik pricing](https://www.auvik.com/pricing/) is quote-based and per device; access points, printers and UPS units "are free and do not count towards your licensing".
- **PROS:**
  - Unlimited users at no extra fee.
  - Custom roles add to preset roles for access control.
  - Auvik states SOC 2 Type II certification.
- **CONS:**
  - SAML SSO is off during trials ([SSO guide](https://support.auvik.com/hc/en-us/articles/360049894952-Configuring-Auvik-single-sign-on-with-Azure-AD)).
  - Data retention periods vary by licensing tier.
  - Free use is a 14-day trial.
- **SCORE BREAKDOWN:** Network monitoring 10 · Deployment options 8 · Free and entry access 6 · Pricing clarity 7 · Admin and compliance 9

<!-- 1.5 -->

`// FAQ`

## FAQs about network monitoring tools

**Which network monitoring tools are free?**
Zabbix is free to self-host under the AGPLv3 licence. Checkmk Community is free for about 100 hosts, and the PRTG Freeware Edition covers up to 100 sensors, about 10 devices. The other four offer 14-day trials or paid plans only.

**Which tools can you host on your own servers?**
PRTG, Zabbix and Checkmk ship self-hosted editions, and each also sells a hosted cloud edition. Datadog, LogicMonitor, Domotz and Auvik run as cloud services that reach your network through an agent or collector on site.

**How do network monitoring tools differ from network security tools?**
Network monitoring tools track device health, bandwidth and uptime. Security tools look for threats, so compare our [network security tools](/network-security-tools/) list, or our [SIEM tools](/siem-tools/) list for log-based threat detection.

**PRTG or Datadog?**
PRTG suits teams that want to self-host and pay by sensor count, from $200 a month billed yearly. Datadog Network Device Monitoring bills $7 per device per month on annual terms and fits teams already on Datadog; see our [Datadog alternatives](/datadog-alternatives/) for other options.

**Which tools analyze NetFlow or sFlow data?**
PRTG, Datadog, LogicMonitor and Auvik document their own flow collection for NetFlow, sFlow and IPFIX. Checkmk adds bandwidth detail by integrating the separate ntop product.

<!-- 1.6 -->

**About the author**

Sameer Misger, Writer and reviewer, AI and developer tools. Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first.

**Built a network monitoring tool? Send it in.** We review every submission against the same rubric. Listing is free. [Get your tool listed](/submit-a-tool/)
