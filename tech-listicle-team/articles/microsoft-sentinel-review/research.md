# Microsoft Sentinel review: research v2

Docs-based. Every page fetched 2026-11-15. The Azure pricing page renders its price table with scripts, so per-GB rates come from Microsoft's official Azure Retail Prices API (US East, Consumption).

| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| C1 | Cloud-native SIEM | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "Microsoft Sentinel is a cloud-native SIEM solution that delivers scalable, cost-efficient security across multicloud and multiplatform environments." |
| C2 | Connectors incl. CEF, Syslog, REST | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "You can also use common event format, Syslog, or REST-API to connect your data sources with Microsoft Sentinel." |
| C3 | Analytics group alerts into incidents | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "Microsoft Sentinel uses analytics to group alerts into incidents." |
| C4 | MITRE ATT&CK coverage view | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "tactics and techniques from the MITRE ATT&CK" |
| C5 | Jupyter notebooks | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "Microsoft Sentinel supports Jupyter notebooks in Azure Machine Learning workspaces" |
| C6 | ASIM normalization | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "Microsoft Sentinel uses both query time and ingestion time normalization to translate various sources into a uniform, normalized view." |
| C7 | Playbooks on Logic Apps | https://learn.microsoft.com/en-us/azure/sentinel/automation/automation | 2026-11-15 | "In Microsoft Sentinel, playbooks are based on workflows built in Azure Logic Apps" |
| C8 | Data lake up to 12 years | https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-lake-overview | 2026-11-15 | "It's designed for cost effective retention of large volumes of security data for up to 12 years." |
| C9 | Data lake fully managed | https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-lake-overview | 2026-11-15 | "The Microsoft Sentinel data lake is fully managed, so you don't need to deploy or maintain data infrastructure." |
| C10 | Free trial 10 GB/day for 31 days | https://learn.microsoft.com/en-us/azure/sentinel/billing | 2026-11-15 | "the first 10 GB/day ingested using the Analytics logs plan is free for 31 days" / "This free trial is subject to a 20 workspace limit per Azure tenant." |
| C11 | 90 days retention free | https://learn.microsoft.com/en-us/azure/sentinel/billing | 2026-11-15 | "Retain all data ingested into the workspace at no charge for the first 90 days." |
| C12 | Free data sources | https://learn.microsoft.com/en-us/azure/sentinel/billing | 2026-11-15 | "The following data sources are free with Microsoft Sentinel: Azure Activity Logs" / "Office 365 Audit Logs, including all SharePoint activity, Exchange admin activity, and Teams" |
| C13 | Commitment tiers from 100 GB/day | https://learn.microsoft.com/en-us/azure/sentinel/billing | 2026-11-15 | "Commitment tier pricing starts at 100 GB per day." / "Lowering the Commitment tier is only allowed every 31 days." |
| C14 | Up to 52% savings; 100 to 50,000 GB | https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/ | 2026-11-15 | "savings up to 52% over Pay-As-You-Go rates" / "from 100 GB to 50,000 GB" |
| C15 | 50 GB tier preview promo | https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/ | 2026-11-15 | "The 50 GB commitment tier is available in public preview, with promotional pricing starting October 1, 2025, until December 31, 2026." |
| C16 | PAYG analysis $4.30/GB; 100 GB tier $296/day; data lake storage $0.026/GB-month; ingestion $0.05/GB; query $0.005/GB (US East retail) | https://prices.azure.com/api/retail/prices?$filter=serviceName%20eq%20%27Sentinel%27%20and%20armRegionName%20eq%20%27eastus%27 | 2026-11-15 | "Pay-as-you-go Analysis" / "100 GB Commitment Tier Capacity Reservation" / "Data lake storage Data Stored" (values 4.3, 296.0, 0.026, 0.05, 0.005; read from API JSON) |
| C17 | Azure portal retires 31 Mar 2027 | https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal | 2026-11-15 | "Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal." |
| C18 | RBAC via Azure RBAC and Entra ID RBAC | https://learn.microsoft.com/en-us/azure/sentinel/roles | 2026-11-15 | "Microsoft Sentinel uses Azure role-based access control (Azure RBAC) to provide built-in and custom roles for Microsoft Sentinel SIEM" |
| C19 | SAP solution | https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/ | 2026-11-15 | "SAP systems hosted on Azure, GCP, AWS, or on-premises" |
| C20 | Azure Lighthouse for MSSPs | https://learn.microsoft.com/en-us/azure/sentinel/overview | 2026-11-15 | "This service supports Azure Lighthouse" |

Uncertain: C16 prices are list retail for US East; other regions and agreements differ. Pay-as-you-go Analysis meter assumed to be the simplified (combined) analytics-tier rate.
Exclusions checked: Elastic, Exabeam, Sumo Logic are on excluded-vendors.md and are not named.
