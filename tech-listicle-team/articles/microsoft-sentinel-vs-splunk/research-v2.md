# Research v2: Microsoft Sentinel vs Splunk
Date: 2026-11-15. Docs-based only, every source fetched 2026-11-15. Splunk is not on excluded-vendors.md; Microsoft is allowed (line 7 of excluded-vendors.md). splunk.com/en_us/products/pricing.html returned 403, so no Splunk list price is stated.

## Claim table
| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| C1 | Sentinel definition | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "Microsoft Sentinel is a cloud-native SIEM solution that delivers scalable, cost-efficient security across multicloud and multiplatform environments." |
| C2 | Sentinel in Defender portal without E5 | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "Microsoft Sentinel is generally available in the Microsoft Defender portal , including for customers without Microsoft Defender XDR or an E5 license." |
| C3 | Sentinel free trial | https://learn.microsoft.com/en-us/azure/sentinel/billing | 2026-11-15 | "the first 10 GB/day ingested using the Analytics logs plan is free for 31 days" |
| C4 | Sentinel billing models | https://learn.microsoft.com/en-us/azure/sentinel/billing | 2026-11-15 | "There are two ways to pay for the analytics tier: pay-as-you-go and commitment tiers ." |
| C5 | Commitment tier savings and range | https://azure.microsoft.com/en-us/pricing/details/microsoft-sentinel/ | 2026-11-15 | "savings up to 52% over Pay-As-You-Go rates by allowing customers to reserve daily data ingestion capacity for the analytics tier, from 100 GB to 50,000 GB" |
| C6 | Data lake tier | https://azure.microsoft.com/en-us/pricing/details/microsoft-sentinel/ | 2026-11-15 | "Low-cost, long-term storage of security data used for investigations, querying, and compliance." |
| C7 | Free per-user ingestion | https://azure.microsoft.com/en-us/pricing/details/microsoft-sentinel/ | 2026-11-15 | "Get up to 5 MB of free Microsoft Sentinel data ingestion daily per user for key security logs." |
| C8 | Connectors | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "You can also use common event format, Syslog, or REST-API to connect your data sources with Microsoft Sentinel." |
| C9 | Sentinel automation | https://learn.microsoft.com/en-us/azure/sentinel/automation/automation | 2026-11-15 | "Automatically tag, assign, or close incidents without a playbook" |
| C10 | Sentinel RBAC | https://learn.microsoft.com/en-us/azure/sentinel/roles | 2026-11-15 | "Microsoft Sentinel uses Azure role-based access control (Azure RBAC) to provide built-in and custom roles" |
| C11 | Splunk ES definition | https://www.splunk.com/en_us/products/enterprise-security.html | 2026-11-15 | "Enterprise Security (ES) is a unified TDIR platform" |
| C12 | SOAR native in ES | https://www.splunk.com/en_us/products/splunk-security-orchestration-and-automation.html | 2026-11-15 | "Splunk SOAR is now a native capability within Splunk Enterprise Security" |
| C13 | SOAR integrations | https://www.splunk.com/en_us/products/splunk-security-orchestration-and-automation.html | 2026-11-15 | "connecting with 300+ third-party tools and supporting 2,800+ automated actions" |
| C14 | Splunk Enterprise deployment | https://www.splunk.com/en_us/products/splunk-enterprise.html | 2026-11-15 | "Data platform deployed on-prem, in a private cloud, or hybrid" |
| C15 | Splunk Enterprise trial | https://www.splunk.com/en_us/products/splunk-enterprise.html | 2026-11-15 | "Try it free for 60 days" |
| C16 | Splunk Cloud trial | https://www.splunk.com/en_us/products/splunk-cloud-platform.html | 2026-11-15 | "Try it free for 14 days" |
| C17 | Splunk SAML SSO | https://docs.splunk.com/Documentation/Splunk/latest/Security/HowSAMLSSOworks | 2026-11-15 | "Use SAML as an authentication scheme for single sign-on" |
| C18 | ES capability list | https://www.splunk.com/en_us/products/enterprise-security.html | 2026-11-15 | "Capabilities SIEM SOAR UEBA Detection Studio Exposure Analytics" |
| C19 | Splunk free ML apps | https://www.splunk.com/en_us/products/splunk-enterprise.html | 2026-11-15 | "free machine learning apps" |
| C20 | Sentinel playbook change date | https://learn.microsoft.com/en-us/azure/sentinel/automation/automation | 2026-11-15 | "After March 31, 2027 , Microsoft Sentinel will" |

## Rubric (docs-based)
| Criterion | Weight | Sentinel | Splunk |
|---|---|---|---|
| Detection and analytics | 25% | 9 | 9 |
| Automation and response | 20% | 8 | 9 |
| Pricing transparency | 20% | 9 | 5 |
| Deployment options | 15% | 6 | 10 |
| Data onboarding | 10% | 9 | 8 |
| Access control and SSO | 10% | 9 | 9 |
| Total | 100% | 8.4 | 8.3 |

## Uncertain
- Splunk pricing page 403; no Splunk price stated.
- C20 sentence is truncated in the fetched text; not used in the article.
