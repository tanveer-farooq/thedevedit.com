// Generated from siem-tools/final.md by final-to-content.mjs. Edit final.md, not this file.
export default {
 "cat": "security",
 "crumb": "Best SIEM tools",
 "updated": "UPDATED NOV 15, 2026",
 "h1": "The 7 best SIEM tools",
 "h1Muted": "for 2026",
 "dek": "These are the 7 best SIEM tools in 2026 for security and IT teams: open core, cloud-native and self-hosted options, each scored from vendor docs and pricing pages on detection, deployment, price and admin controls.",
 "meta": "13 min read · 7 tools reviewed · prices checked Nov 15, 2026",
 "seo": {
  "title": "Best SIEM tools | TheDevEdit",
  "description": "The 7 best SIEM tools for security teams in 2026, scored from vendor docs on detection, deployment, pricing and admin controls. Prices checked Nov 15, 2026.",
  "canonical": "https://thedevedit.com/siem-tools/",
  "datePublished": "2026-11-15",
  "dateModified": "2026-11-15"
 },
 "author": {
  "name": "TheDevEdit Editorial Team",
  "role": "Editorial team",
  "bio": "TheDevEdit's editorial team researches developer and AI tools from vendor documentation, pricing pages and changelogs, and updates each page when prices or plans change."
 },
 "trust": "We scored every tool with the same published rubric from documentation, and vendors cannot pay for a ranking. Some links earn us a commission. [How we evaluated](#how-we-evaluated)",
 "shortAnswer": "Graylog is the best SIEM tool on our rubric (8.2/10). Graylog Open is [\"Always FREE\"](https://graylog.org/pricing/), and its Enterprise and Security tiers show starting prices, with anomaly detection and automated workflows in Security. Pick Blumira for per-user pricing, Microsoft Sentinel on Azure or Wazuh for free open source.",
 "toc": [
  {
   "href": "#summary",
   "label": "The short answer"
  },
  {
   "href": "#how-we-evaluated",
   "label": "How we evaluated"
  },
  {
   "href": "#compare",
   "label": "Comparison table"
  },
  {
   "href": "#reviews",
   "label": "The 7 best SIEM tools, reviewed"
  },
  {
   "href": "#choose",
   "label": "How to choose"
  },
  {
   "href": "#faq",
   "label": "FAQ"
  }
 ],
 "quickPicks": [
  {
   "id": "graylog",
   "label": "BEST OVERALL",
   "line": "Free open edition plus a price on every paid tier."
  },
  {
   "id": "blumira",
   "label": "BEST FOR SMALL TEAMS",
   "line": "Per-employee prices with one year of log retention."
  },
  {
   "id": "wazuh",
   "label": "BEST OPEN SOURCE",
   "line": "Free self-hosted SIEM and XDR, or hosted from $571/mo."
  }
 ],
 "method": {
  "h2": "Seven SIEM tools,",
  "h2Muted": "one published rubric.",
  "body": [
   "On November 15, 2026 we reviewed each SIEM's official product pages, docs and pricing pages. We did not install, run or test any of them, and no vendor saw this article before publication.",
   "Each candidate needed current official pages we could read that day. Google Security Operations, Rapid7 and CrowdStrike scored just below the cut, mostly because no SIEM price was published."
  ],
  "rubric": [
   {
    "k": "Detection and response",
    "w": "30%",
    "d": "Built-in detection rules, behavior analytics (UEBA or anomaly detection), threat intelligence, SOAR or automated playbooks, AI assistant. 10 = all five, minus 1 each missing."
   },
   {
    "k": "Deployment options",
    "w": "15%",
    "d": "Managed cloud (SaaS), self-hosted (on-prem or your own VMs), hybrid or hardware appliance. 10 = all three, 8 = two, 6 = one."
   },
   {
    "k": "Free and entry access",
    "w": "15%",
    "d": "10 = free edition or free ingest allowance plus a published entry price. 8 = one holds; 6 = neither. Trials don't count."
   },
   {
    "k": "Pricing clarity",
    "w": "15%",
    "d": "From 10, minus 1 each: no published entry price, sales-only top tier, usage or ingest rates not published, entry plan sold only on annual or custom terms."
   },
   {
    "k": "Admin and compliance",
    "w": "25%"
   }
  ],
  "after": [
   "|"
  ]
 },
 "table": {
  "h2": "Best SIEM tools compared",
  "note": "Prices checked by hand on Nov 15, 2026 from vendor pricing pages, in USD, for the entry paid plans; most SIEMs also charge by data volume, assets or users.\n\nHow we score: detection and response 30% · deployment options 15% · free and entry access 15% · pricing clarity 15% · admin and compliance 25%. Editorial scores from official docs and pricing, not hands-on tests.\n\nVendors can't pay for a ranking. Some links earn us a commission."
 },
 "filters": [
  {
   "key": "free",
   "label": "Free tier",
   "field": "freeTier"
  },
  {
   "key": "self",
   "label": "Self-hosted option",
   "field": "deployment",
   "match": "both|self"
  },
  {
   "key": "sso",
   "label": "Business plan with SSO",
   "field": "sso"
  }
 ],
 "reviewsH2": "The 7 best SIEM tools, reviewed",
 "tools": [
  {
   "id": "graylog",
   "name": "Graylog",
   "initial": "Gr",
   "bestFor": "Best for open core with priced tiers",
   "bestForShort": "Open core with priced tiers",
   "score": 8.2,
   "price": "Enterprise from $15,000/yr; Security from $18,000/yr",
   "priceSort": 15,
   "freeTier": true,
   "freeLabel": "Yes (Graylog Open)",
   "deployment": "Cloud + self-managed",
   "sso": true,
   "ssoLabel": "Yes (Enterprise)",
   "site": "https://graylog.org/pricing/",
   "scores": [
    [
     "Detection and response",
     8
    ],
    [
     "Deployment options",
     8
    ],
    [
     "Free and entry",
     10
    ],
    [
     "Pricing clarity",
     9
    ],
    [
     "Admin and compliance",
     7
    ]
   ],
   "summary": "Graylog is an open core SIEM with a free self-managed edition and published prices for its Enterprise and Security tiers.",
   "summaryRest": [],
   "whoFor": "Teams that want to start on free, self-managed log search and grow into a priced SIEM.",
   "pricingDetail": "As of Nov 2026, Graylog Open is free, [Enterprise starts at $15,000/year](https://graylog.org/pricing/) and Security at $18,000/year, both from 10 GB/day.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Graylog is the only tool here with a free edition and a price on every paid tier. Graylog Open is [\"Always FREE\"](https://graylog.org/pricing/), and the Security tier adds anomaly detection, automated workflows and AI incident reports."
    ],
    [
     "WHO IT'S FOR",
     "Teams that want to start on free, self-managed log search and grow into a priced SIEM."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Free open edition:** Graylog Open is [\"Source-available under SSPL. No volume restrictions.\"](https://graylog.org/pricing/)",
      "**Anomaly detection:** the Security tier lists [\"Machine-learning anomaly detection.\"](https://graylog.org/pricing/)",
      "**Guided response:** Security includes [\"Guided response and automated workflows.\"](https://graylog.org/pricing/)",
      "**AI incident reports:** [\"AI-generated incident reports with remediation recommendations\"](https://graylog.org/pricing/) come with Security.",
      "**Two deployment paths:** run it self-managed or on Graylog Cloud, also sold in the AWS Marketplace."
     ]
    ],
    [
     "PRICING",
     "As of Nov 2026, Graylog Open is free, [Enterprise starts at $15,000/year](https://graylog.org/pricing/) and Security at $18,000/year, both from 10 GB/day."
    ],
    [
     "PROS",
     [
      "Free edition has no volume restrictions.",
      "Every paid tier shows a starting price.",
      "SSO, LDAP roles and audit logs in Enterprise."
     ]
    ],
    [
     "CONS",
     [
      "Paid tiers are priced per year only.",
      "Anomaly detection and AI reports need the Security tier.",
      "We found no SOC 2 report on its pricing page."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "blumira",
   "name": "Blumira",
   "initial": "Bl",
   "bestFor": "Best for small teams, per-user pricing",
   "bestForShort": "Small teams, per-user pricing",
   "score": 7.8,
   "price": "Detect $12, Respond $16, Automate $21 per employee/mo",
   "priceSort": 12,
   "freeTier": false,
   "freeLabel": "No (30-day trial)",
   "deployment": "Cloud",
   "sso": true,
   "ssoLabel": "Yes (SAML listed)",
   "site": "https://www.blumira.com/pricing",
   "scores": [
    [
     "Detection and response",
     8
    ],
    [
     "Deployment options",
     6
    ],
    [
     "Free and entry",
     8
    ],
    [
     "Pricing clarity",
     10
    ],
    [
     "Admin and compliance",
     7
    ]
   ],
   "summary": "Blumira is a cloud SIEM for small teams, priced per employee, with managed detections and one year of log retention.",
   "summaryRest": [],
   "whoFor": "Small IT and security teams that want a SIEM without staffing a full SOC.",
   "pricingDetail": "As of Nov 2026, [Detect is $12, Respond $16 and Automate $21](https://www.blumira.com/pricing) per employee per month; a 30-day trial covers Automate.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Blumira takes full marks on pricing clarity: all three editions show a per-employee price on its [pricing page](https://www.blumira.com/pricing). It pairs that with pre-tuned detections, compliance reports and one year of retention."
    ],
    [
     "WHO IT'S FOR",
     "Small IT and security teams that want a SIEM without staffing a full SOC."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Pre-tuned detections:** it ships [\"expert-built detections that filter out noisy alerts.\"](https://www.blumira.com/pricing)",
      "**Automated response:** Automate can [\"stop threats instantly using automated isolation and blocklisting.\"](https://www.blumira.com/pricing)",
      "**Log retention:** every edition lists [\"1-year unlimited log retention.\"](https://www.blumira.com/pricing)",
      "**Compliance reporting:** Detect promises [\"compliance-ready reporting without alert overload.\"](https://www.blumira.com/pricing)"
     ]
    ],
    [
     "PRICING",
     "As of Nov 2026, [Detect is $12, Respond $16 and Automate $21](https://www.blumira.com/pricing) per employee per month; a 30-day trial covers Automate."
    ],
    [
     "PROS",
     [
      "All three editions have a published price.",
      "One year of log retention on every edition.",
      "SAML is listed in additional functionality."
     ]
    ],
    [
     "CONS",
     [
      "We found no free edition, only a 30-day trial.",
      "Cloud only; we found no self-hosted option.",
      "We found no UEBA or AI assistant on its pages."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "datadog-cloud-siem",
   "name": "Datadog Cloud SIEM",
   "initial": "Dd",
   "bestFor": "Best for teams already on Datadog",
   "bestForShort": "Teams already on Datadog",
   "score": 7.6,
   "price": "Not published on the pricing page",
   "priceSort": 999,
   "freeTier": false,
   "freeLabel": "No (14-day trial)",
   "deployment": "Cloud",
   "sso": true,
   "ssoLabel": "Yes (SAML on Pro and Enterprise)",
   "site": "https://www.datadoghq.com/product/cloud-siem/",
   "scores": [
    [
     "Detection and response",
     9
    ],
    [
     "Deployment options",
     6
    ],
    [
     "Free and entry",
     6
    ],
    [
     "Pricing clarity",
     7
    ],
    [
     "Admin and compliance",
     8
    ]
   ],
   "summary": "Datadog Cloud SIEM is a SaaS SIEM inside the Datadog platform, with 800+ detection rules, SOAR workflows and Bits AI investigations.",
   "summaryRest": [],
   "whoFor": "Teams already sending logs and metrics to Datadog that want security detection on the same data.",
   "pricingDetail": "As of Nov 2026, we found no Cloud SIEM price on Datadog's [pricing page](https://www.datadoghq.com/pricing/?product=cloud-siem); a 14-day trial covers the full suite.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Datadog has the strongest detection score in our top three. Its [product page](https://www.datadoghq.com/product/cloud-siem/) lists 800+ detection rules, risk scoring with entity analytics, 1,000+ workflow actions and Bits AI investigations."
    ],
    [
     "WHO IT'S FOR",
     "Teams already sending logs and metrics to Datadog that want security detection on the same data."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Built-in rules:** it cites [\"800+ Detection Rules\"](https://www.datadoghq.com/product/cloud-siem/) from Datadog's Security Research team.",
      "**Entity analytics:** [\"Prioritize threats using risk scoring and entity analytics\"](https://www.datadoghq.com/product/cloud-siem/) with Cloud Security context.",
      "**SOAR workflows:** teams can [\"utilize over 1000 actions to orchestrate processes.\"](https://www.datadoghq.com/product/cloud-siem/)",
      "**AI investigations:** [\"Leverage Bits AI's autonomous investigations of SIEM signals.\"](https://www.datadoghq.com/product/cloud-siem/)",
      "**Long lookback:** investigate [\"across 15+ months of historical data.\"](https://www.datadoghq.com/product/cloud-siem/)"
     ]
    ],
    [
     "PRICING",
     "As of Nov 2026, we found no Cloud SIEM price on Datadog's [pricing page](https://www.datadoghq.com/pricing/?product=cloud-siem); a 14-day trial covers the full suite."
    ],
    [
     "PROS",
     [
      "Detections, SOAR and AI on one platform.",
      "SAML SSO and SOC 2 listed by Datadog.",
      "15+ months of searchable history."
     ]
    ],
    [
     "CONS",
     [
      "We found no published Cloud SIEM price.",
      "SaaS only; we found no self-hosted option.",
      "No free edition, only a 14-day trial."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "microsoft-sentinel",
   "name": "Microsoft Sentinel",
   "initial": "Ms",
   "bestFor": "Best for Microsoft and Azure shops",
   "bestForShort": "Microsoft and Azure shops",
   "score": 7.5,
   "price": "Pay as you go or commitment tiers from 100 GB/day",
   "priceSort": 999,
   "freeTier": true,
   "freeLabel": "Yes (5 MB/user/day for key logs)",
   "deployment": "Cloud",
   "sso": false,
   "ssoLabel": "Not documented",
   "site": "https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/",
   "scores": [
    [
     "Detection and response",
     9
    ],
    [
     "Deployment options",
     6
    ],
    [
     "Free and entry",
     8
    ],
    [
     "Pricing clarity",
     8
    ],
    [
     "Admin and compliance",
     6
    ]
   ],
   "summary": "Microsoft Sentinel is a cloud-native SIEM and SOAR with built-in analytics rules, Logic Apps playbooks and free ingestion for key logs.",
   "summaryRest": [],
   "whoFor": "Security teams already running Microsoft 365, Entra ID or Azure workloads.",
   "pricingDetail": "As of Nov 2026, [up to 5 MB/user/day of key logs is free](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/); commitment tiers save up to 52% over pay-as-you-go. No per-GB rate is shown.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Sentinel scores 9 on detection and response. Its [overview docs](https://learn.microsoft.com/en-us/azure/sentinel/overview) cover analytics and anomaly rules, MITRE ATT&CK coverage, threat intelligence, automation rules and playbooks, and the [pricing page](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/) offers free ingestion for key logs."
    ],
    [
     "WHO IT'S FOR",
     "Security teams already running Microsoft 365, Entra ID or Azure workloads."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Analytics rules:** use [\"out of the box analytic rules as-is, or as a starting point\"](https://learn.microsoft.com/en-us/azure/sentinel/overview)",
      "**Anomaly detection:** it provides [\"rules to map your network behavior and then look for anomalies\"](https://learn.microsoft.com/en-us/azure/sentinel/overview).",
      "**Logic Apps playbooks:** [\"Playbooks in Microsoft Sentinel are based on workflows built in Azure Logic Apps.\"](https://learn.microsoft.com/en-us/azure/sentinel/overview)",
      "**Data lake tier:** [\"Low-cost, long-term storage of security data\"](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/) for investigations and compliance."
     ]
    ],
    [
     "INTEGRATIONS",
     "Connectors include Microsoft Entra ID, Azure Activity and Azure Storage, plus Syslog and REST API; playbooks reach ServiceNow and Jira, per [Microsoft's docs](https://learn.microsoft.com/en-us/azure/sentinel/overview)."
    ],
    [
     "PRICING",
     "As of Nov 2026, [up to 5 MB/user/day of key logs is free](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/); commitment tiers save up to 52% over pay-as-you-go. No per-GB rate is shown."
    ],
    [
     "PROS",
     [
      "Free ingestion for key security logs per user.",
      "Out-of-the-box analytics and anomaly rules.",
      "Commitment tiers cut costs up to 52%."
     ]
    ],
    [
     "CONS",
     [
      "Cloud only; we found no self-hosted option.",
      "The pricing page shows no per-GB rates.",
      "Azure portal support ends March 31, 2027."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "wazuh",
   "name": "Wazuh",
   "initial": "Wa",
   "bestFor": "Best free open source SIEM",
   "bestForShort": "Free open source SIEM",
   "score": 7.4,
   "price": "Cloud from $571/mo (100 agents)",
   "priceSort": 571,
   "freeTier": true,
   "freeLabel": "Yes (open source)",
   "deployment": "Cloud + self-hosted",
   "sso": false,
   "ssoLabel": "Not documented",
   "site": "https://wazuh.com/cloud/",
   "scores": [
    [
     "Detection and response",
     6
    ],
    [
     "Deployment options",
     8
    ],
    [
     "Free and entry",
     10
    ],
    [
     "Pricing clarity",
     9
    ],
    [
     "Admin and compliance",
     6
    ]
   ],
   "summary": "Wazuh is a free, open source SIEM and XDR platform you can self-install or run as Wazuh Cloud from $571 a month.",
   "summaryRest": [],
   "whoFor": "Teams with the skills to run their own SIEM, or small teams wanting a cheap hosted one.",
   "pricingDetail": "As of Nov 2026, self-hosted is free; [Wazuh Cloud](https://wazuh.com/cloud/) starts at $571/month (Small), $923 (Medium), $1467 (Large), custom beyond; 14-day trial, no card.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Wazuh scores full marks on free and entry access. Its [getting started docs](https://documentation.wazuh.com/current/getting-started/index.html) call it [\"a free and open source security platform that unifies XDR and SIEM capabilities,\"](https://documentation.wazuh.com/current/getting-started/index.html) and [Wazuh Cloud](https://wazuh.com/cloud/) lists public monthly prices."
    ],
    [
     "WHO IT'S FOR",
     "Teams with the skills to run their own SIEM, or small teams wanting a cheap hosted one."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Free self-hosted core:** the open source platform installs on your own servers at no license cost.",
      "**Threat intelligence:** Wazuh [\"integrates threat intelligence feeds\"](https://wazuh.com/platform/siem/) when correlating events.",
      "**Compliance mapping:** tracks [PCI DSS, NIST 800-53, GDPR, TSC SOC2, and HIPAA](https://wazuh.com/platform/siem/) requirements.",
      "**Hosted option:** Wazuh Cloud is its [software as a service (SaaS) solution](https://documentation.wazuh.com/current/getting-started/index.html)."
     ]
    ],
    [
     "PRICING",
     "As of Nov 2026, self-hosted is free; [Wazuh Cloud](https://wazuh.com/cloud/) starts at $571/month (Small), $923 (Medium), $1467 (Large), custom beyond; 14-day trial, no card."
    ],
    [
     "PROS",
     [
      "Free and open source, with no license fee.",
      "Cloud tiers show public monthly prices.",
      "14-day Cloud trial needs no credit card."
     ]
    ],
    [
     "CONS",
     [
      "We found no active response details on its SIEM page.",
      "We found no SSO or RBAC on fetched pages.",
      "Self-hosting means you run and patch it."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "fortisiem",
   "name": "FortiSIEM",
   "initial": "Fo",
   "bestFor": "Best for hybrid IT and OT estates",
   "bestForShort": "Hybrid IT and OT estates",
   "score": 7.3,
   "price": "Contact sales",
   "priceSort": 999,
   "freeTier": false,
   "freeLabel": "No (free demo)",
   "deployment": "SaaS + VM + appliance",
   "sso": false,
   "ssoLabel": "Not documented",
   "site": "https://www.fortinet.com/products/siem/fortisiem",
   "scores": [
    [
     "Detection and response",
     10
    ],
    [
     "Deployment options",
     10
    ],
    [
     "Free and entry",
     6
    ],
    [
     "Pricing clarity",
     6
    ],
    [
     "Admin and compliance",
     4
    ]
   ],
   "summary": "FortiSIEM is a SIEM with UEBA, 2,800+ IT/OT correlation rules and built-in FortiSOAR, sold as SaaS, VM or hardware appliance.",
   "summaryRest": [],
   "whoFor": "Teams monitoring mixed IT and OT networks that need on-prem or hybrid deployment.",
   "pricingDetail": "As of Nov 2026, [FortiSIEM lists no public prices](https://www.fortinet.com/products/siem/fortisiem); you request a demo or quote from Fortinet.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "FortiSIEM scores full marks on detection and deployment. Its [product page](https://www.fortinet.com/products/siem/fortisiem) lists UEBA, 2,800+ IT/OT correlation rules, built-in FortiSOAR and FortiAI-Assist, with SaaS, VM, appliance and hybrid deployment."
    ],
    [
     "WHO IT'S FOR",
     "Teams monitoring mixed IT and OT networks that need on-prem or hybrid deployment."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**UEBA and rules:** it [\"detects attacks using UEBA, over 2800 IT/OT correlation rules\"](https://www.fortinet.com/products/siem/fortisiem).",
      "**SOAR built in:** it [\"unites the power of FortiSIEM and FortiSOAR into a single SIEM solution\"](https://www.fortinet.com/products/siem/fortisiem).",
      "**Global SaaS:** [\"FortiSIEM Cloud is hosted in 19 locations throughout the world.\"](https://www.fortinet.com/products/siem/fortisiem)",
      "**Hybrid deployment:** [\"SaaS, cloud, and on-prem solutions can be combined to meet your needs.\"](https://www.fortinet.com/products/siem/fortisiem)"
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Amazon Web Services, Cisco, Citrix, Acronis, Armis, Bitdefender and Claroty, per [Fortinet's FortiSIEM page](https://www.fortinet.com/products/siem/fortisiem)."
    ],
    [
     "PRICING",
     "As of Nov 2026, [FortiSIEM lists no public prices](https://www.fortinet.com/products/siem/fortisiem); you request a demo or quote from Fortinet."
    ],
    [
     "PROS",
     [
      "Runs as SaaS, VM, hardware appliance or hybrid.",
      "Over 2,800 out-of-the-box IT/OT correlation rules.",
      "SOAR playbooks included in the same product."
     ]
    ],
    [
     "CONS",
     [
      "No public pricing; quote only.",
      "We found no free tier or trial price.",
      "Admin and compliance controls not on its product page."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "splunk-enterprise-security",
   "name": "Splunk Enterprise Security",
   "initial": "Sp",
   "bestFor": "Best for large SOCs on Splunk",
   "bestForShort": "Large SOCs on Splunk",
   "score": 7.2,
   "price": "Quote only (activity, workload or ingest)",
   "priceSort": 999,
   "freeTier": false,
   "freeLabel": "No",
   "deployment": "Cloud + on-prem",
   "sso": false,
   "ssoLabel": "Not documented",
   "site": "https://www.splunk.com/en_us/products/enterprise-security.html",
   "scores": [
    [
     "Detection and response",
     10
    ],
    [
     "Deployment options",
     8
    ],
    [
     "Free and entry",
     6
    ],
    [
     "Pricing clarity",
     7
    ],
    [
     "Admin and compliance",
     4
    ]
   ],
   "summary": "Splunk Enterprise Security is a quote-priced SIEM with Detection Studio, UEBA and SOAR, running in the cloud or on-prem.",
   "summaryRest": [],
   "whoFor": "Large security operations teams already collecting their logs in Splunk.",
   "pricingDetail": "As of Nov 2026, [Splunk offers](https://www.splunk.com/en_us/products/pricing.html) activity-based, ingest, workload and entity pricing; Enterprise Security is quote only, in Essentials and Premier editions.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Splunk ES scores full marks on detection and response. Its [product page](https://www.splunk.com/en_us/products/enterprise-security.html) covers Detection Studio, UEBA, threat intelligence, SOAR and an AI assistant, and Splunk sells it for cloud and on-prem deployments."
    ],
    [
     "WHO IT'S FOR",
     "Large security operations teams already collecting their logs in Splunk."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Detection Studio:** [\"provides a complete detection lifecycle experience\"](https://www.splunk.com/en_us/products/enterprise-security.html) for testing and rolling out detections.",
      "**UEBA:** [\"continuously learns and baselines normal user and entity behavior\"](https://www.splunk.com/en_us/products/enterprise-security.html) on the Premier edition.",
      "**SOAR:** [\"automates security workflows, reducing manual effort, alert fatigue, and response times.\"](https://www.splunk.com/en_us/products/enterprise-security.html)",
      "**AI assistant:** gives investigation guidance, query help, summaries and automated reports."
     ]
    ],
    [
     "PRICING",
     "As of Nov 2026, [Splunk offers](https://www.splunk.com/en_us/products/pricing.html) activity-based, ingest, workload and entity pricing; Enterprise Security is quote only, in Essentials and Premier editions."
    ],
    [
     "PROS",
     [
      "Full detection lifecycle tooling in one product.",
      "Runs in the cloud, self-managed or on-prem.",
      "Premier bundles UEBA and SOAR."
     ]
    ],
    [
     "CONS",
     [
      "We found no public Enterprise Security prices.",
      "UEBA and SOAR need the Premier edition.",
      "We found no SSO or audit log details on fetched pages."
     ]
    ]
   ],
   "more": []
  }
 ],
 "also": {
  "h2": "",
  "items": []
 },
 "choose": {
  "h2": "",
  "h2Muted": "",
  "steps": []
 },
 "faqs": [
  {
   "q": "What is a SIEM tool?",
   "a": "A SIEM (security information and event management) tool collects logs from your systems, correlates them against detection rules and raises alerts. Most now add behavior analytics, threat intelligence and automated response playbooks."
  },
  {
   "q": "Is there a free SIEM tool?",
   "a": "Yes. Wazuh is free and open source to self-host, and Graylog Open is free with no volume restrictions. Microsoft Sentinel also offers [up to 5 MB/user/day of key logs free](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/)."
  },
  {
   "q": "How much does a SIEM cost?",
   "a": "It varies widely. Blumira starts at $12 per employee per month, Wazuh Cloud at $571 a month and Graylog Enterprise at $15,000 a year. FortiSIEM and Splunk Enterprise Security are quote only."
  },
  {
   "q": "Should I choose a cloud or self-hosted SIEM?",
   "a": "Choose cloud if you want no servers to run; Blumira, Datadog and Sentinel are cloud only. Choose self-hosted for data control or OT networks; Wazuh, Graylog, FortiSIEM and Splunk support it."
  },
  {
   "q": "Which SIEM is best for a Microsoft environment?",
   "a": "Microsoft Sentinel. It ships connectors for Microsoft Entra ID and Azure Activity, builds playbooks on Azure Logic Apps and ingests key security logs free per user, per [Microsoft's docs](https://learn.microsoft.com/en-us/azure/sentinel/overview)."
  }
 ],
 "cta": {
  "title": "Built a SIEM tool?",
  "body": "Send it in. We review every submission against the same rubric. Listing is free.",
  "label": "Get your tool listed",
  "href": "#"
 }
};
