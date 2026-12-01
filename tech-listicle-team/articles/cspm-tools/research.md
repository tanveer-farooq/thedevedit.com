# Research: CSPM tools
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15 with WebFetch)

## Inputs
- slug: cspm-tools · url: https://thedevedit.com/cspm-tools/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: cspm tools
- secondary_keywords (proposed): best cspm tools, cloud security posture management tools, open source cspm, multicloud cspm
- target_audience (proposed): cloud security engineers, platform teams and security leads running AWS, Azure or Google Cloud who need continuous misconfiguration and compliance checks.
- search_intent: commercial investigation (kept). Searchers expect a ranked list with pricing, cloud coverage and open source vs SaaS.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team.

## Search intent and SERP notes
Ahrefs not used (plan limits). Expected format: ranked list, comparison table, FAQ on "what is CSPM", "CSPM vs CNAPP", "free CSPM tools". Many ranking pages lead with Wiz, Aqua and Snyk, which are excluded here. Few pages say which tools publish prices.

## Methodology
- Inclusion: documented CSPM (continuous cloud misconfiguration and compliance checks) as a first-class product; current public docs; not on excluded-vendors.md (parents checked).
- Evaluation: official docs and pricing pages fetched 2026-11-15. No hands-on testing.
- Order: weighted score; ties at one decimal go to the unrounded total, then Workflow and admin, then alphabetical. Rounding: one decimal, half up.
- A missing element means we did not find it on the vendor pages fetched today, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| Prowler | Not listed | Ranked #1 |
| Microsoft Defender for Cloud | Microsoft allowed | Ranked #2 |
| Datadog Cloud Security | Not listed | Ranked #3 |
| AWS Security Hub | AWS allowed | Ranked #4 |
| Sysdig Secure | Not listed | Ranked #5 |
| Google Security Command Center | Google allowed | Ranked #6 |
| Powerpipe / Turbot Pipes (Turbot) | Not listed | Ranked #7 |
| Tenable Cloud Security | Not listed | Missed: tenable.com/buy shows only "request a customized quote"; lower on fetched evidence |
| Orca Security | Not listed | Missed: orca.security/pricing/ returned 404 |
| Upwind | Not listed | Missed: upwind.io/pricing returned 404 |
| CloudQuery | Not listed | Missed: pricing page does not list CSPM or posture as a feature |
| Palo Alto Networks (Cortex Cloud), CrowdStrike Falcon Cloud Security, Fortinet (Lacework), Check Point CloudGuard | Not listed | Not researched today; candidates for a refresh |
| Wiz | Listed (also named in brief) | Excluded |
| Aqua Security, Snyk, Aikido Security, Elastic Security | All listed | Excluded |

Integration reminders: Prowler and Defender docs name GitHub, Cloudflare, MongoDB Atlas and Oracle Cloud (all listed). Never name them; say "other clouds".

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Posture coverage | 30% | Misconfiguration checks, compliance framework mapping, attack path analysis, vulnerability scanning, Kubernetes posture, IaC scanning. 10 = all six, minus 1 each missing. |
| Cloud coverage | 20% | AWS, Azure and Google Cloud documented, plus another environment (on-prem, other clouds, SaaS). 10 = three plus another; 8 = three; 6 = two; 4 = one or not stated. |
| Deployment options | 10% | SaaS, self-hosted, open source. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier or free plan plus a published paid price. 8 = one holds; 6 = neither. A time-limited trial is not a free tier. |
| Pricing clarity | 10% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, bundle or minimum required on the entry plan. |
| Workflow and admin | 15% | Ticketing integration, SIEM or data export, SSO, automated remediation or workflow automation. From 10, minus 1 each missing (floor 6). |

## Score sheet
| Tool | Posture | Cloud | Deploy | Free/entry | Clarity | Workflow | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| Prowler | 9 | 10 | 10 | 10 | 9 | 9 | 9.45 | 9.5 |
| Microsoft Defender for Cloud | 9 | 10 | 6 | 8 | 8 | 9 | 8.65 | 8.7 |
| Datadog Cloud Security | 9 | 8 | 6 | 8 | 8 | 6 | 7.80 | 7.8 |
| AWS Security Hub | 8 | 6 | 6 | 8 | 10 | 7 | 7.45 | 7.5 |
| Sysdig Secure | 10 | 4 | 6 | 6 | 7 | 8 | 7.20 | 7.2 |
| Google Security Command Center | 7 | 8 | 6 | 8 | 8 | 6 | 7.20 | 7.2 |
| Powerpipe (Turbot) | 6 | 10 | 10 | 10 | 10 | 8 | 8.50 | 8.5 |

Revision 1 order: Prowler 9.45, Defender 8.65, Powerpipe 8.50, Datadog 7.80, Security Hub 7.45, Sysdig 7.20, SCC 7.20 (Sysdig wins tie on Workflow and admin, 8 vs 6).

Reasoning:
- **Prowler.** Posture 9: compliance frameworks, "thousands of ready-to-use security checks", Attack Paths Queries, Kubernetes and Infra as Code providers (PR2); no vulnerability scanning found (-1). Cloud 10: AWS, Azure, Google Cloud plus other clouds, SaaS and Kubernetes (PR1). Deploy 10: Prowler Cloud, "Self-hosted web application and API", Apache-2.0 open source (PR1, PR2). Free/entry 10: open source "free, forever" plus Prowler Cloud $99 per cloud account per month (PR1). Clarity 9: Private Cloud custom (-1). Workflow 7: SAML SSO (PR1); no ticketing, SIEM export or auto-remediation found (-3).
- **Defender for Cloud.** Posture 9: recommendations, regulatory compliance assessments, attack path analysis, agentless VM vulnerability scanning, agentless Kubernetes discovery (MD2); no IaC scanning row (-1). Cloud 10: Azure, AWS, GCP plus on-prem via Azure Arc (MD2). Deploy 6: SaaS only. Free/entry 8: Foundational CSPM "Free" (MD1); Defender CSPM price shows a "$-" placeholder. Clarity 8: no readable entry price (-1), per-resource rate not readable (-1). Workflow 9: ServiceNow integration, data exporting, workflow automation (MD2); SSO not on fetched pages (-1).
- **Datadog Cloud Security.** Posture 8: compliance posture, attack-path findings via Security Graph, Agentless Scanning (DD2); Kubernetes posture and IaC not found (-2). Cloud 8: AWS, Azure, GCP (DD2). Deploy 6. Free/entry 8: DevSecOps Pro $22 per host per month annual, $27 on-demand (DD1); no free tier. Clarity 8: standalone Cloud Security price not readable (-1); entry price is an infrastructure bundle (-1). Workflow 6: none found on DD2 (floor).
- **AWS Security Hub.** Posture 8: Security Hub CSPM, attack path analysis, exposure findings, Inspector SBOM analysis, CIS benchmark checks (AH2); Kubernetes and IaC not found (-2). Cloud 6: AWS plus Azure (AH2). Deploy 6. Free/entry 8: $3.75 per resource unit; 30-day trial only (AH1). Clarity 10: Essentials and Extended rates published (AH1). Workflow 7: Jira Cloud and ServiceNow (AH2); export, SSO, remediation not found (-3).
- **Sysdig Secure.** Posture 10: misconfigurations, compliance violations, "Graph search and attack path analysis", agentless scanning, Container & Kubernetes Security, Infrastructure as Code Security (SY2). Cloud 4: supported clouds not stated on fetched pages. Deploy 6: SaaS (Falco is a separate open source project, not counted). Free/entry 6: "Request a quote", no free tier (SY1). Clarity 7: sales-only (-1), no entry price (-1), no usage rates (-1). Workflow 8: "automated remediation", tickets (SY2); SIEM export and SSO not found (-2).
- **Google SCC.** Posture 7: Security Health Analytics detectors mapped to NIST, HIPAA, PCI-DSS, CIS; attack path simulation (GS1); vulnerability, Kubernetes and IaC not found on the fetched page (-3). Cloud 8: Google Cloud, plus AWS and Azure in the Enterprise tier, which shuts down May 21, 2027 (GS1). Deploy 6. Free/entry 8: Standard "offered at no additional charge" (GS1); Premium prices not readable (pricing page returned only its title). Clarity 8: no readable entry price (-1), no readable usage rates (-1). Workflow 6: not found (floor).
- **Powerpipe (Turbot).** Posture 6: "5,000+ open-source controls from CIS, NIST, PCI, HIPAA, FedRamp and more" (TP1) covers misconfiguration and compliance; the other four not found (-4). Cloud 4: clouds not named on the fetched page. Deploy 10: Turbot Pipes SaaS, self-hosted, open source (TP1, TP2). Free/entry 10: Developer free; Team $49/month (TP2). Clarity 10: Enterprise $249/month published (TP2). Workflow 7: SSO (TP2); others not found (-3).

## Claim table (fetched 2026-11-15)
| ID | URL | Quote / fact |
|---|---|---|
| PR1 | https://prowler.com/pricing | "Prowler Open Source is free, forever."; Prowler Cloud $99 per cloud account per month, annual saves 20%; 7-day free trial; Private Cloud custom; "SAML SSO for multiple domains: Okta, Entra ID and more"; "Continuous compliance across 70+ frameworks"; AWS, Azure, Google Cloud, other clouds, Microsoft 365, Google Workspace, Kubernetes, IaC |
| PR2 | https://docs.prowler.com/ | "thousands of ready-to-use security checks"; compliance frameworks; "Attack Paths Queries"; Kubernetes and "Infra as Code" providers; "Self-hosted web application and API" |
| MD1 | https://azure.microsoft.com/en-us/pricing/details/defender-for-cloud/ | Foundational CSPM "Free"; Defender CSPM price shows "$-"; "Microsoft Defender for Cloud is free for the first 30 days." |
| MD2 | https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-cloud-security-posture-management | "Foundational CSPM (free): Available at no cost."; Defender CSPM "attack path analysis, and risk prioritization"; feature tables (regulatory compliance assessments, agentless VM vulnerability scanning, agentless discovery for Kubernetes, governance rules, data exporting, workflow automation); "Multi-cloud: Support for Azure, AWS, and GCP environments."; "Hybrid: On-premises resources connected through Azure Arc."; ServiceNow integration (preview) |
| DD1 | https://www.datadoghq.com/pricing/?product=cloud-security | DevSecOps Pro "Includes all features in Infrastructure Pro and Cloud Security Management (CSM) Pro"; $22 per host per month annual, $27 on-demand. Standalone Cloud Security section not readable |
| DD2 | https://docs.datadoghq.com/security/cloud_security_management/ | "Tracks the security hygiene and compliance posture of your production environment."; Security Graph "to investigate supported attack-path findings"; Agentless Scanning; "AWS IAM, Azure, and GCP risks" |
| AH1 | https://aws.amazon.com/security-hub/pricing/ | Essentials $3.75 per resource unit ("500 EC2 instances x $3.75/resource unit"); "Try AWS Security Hub at no cost with a 30-day free trial"; Lambda 1/12 unit, IAM users/roles 1/125 unit |
| AH2 | https://aws.amazon.com/security-hub/features/ | "Attack path analysis"; "Exposure findings"; "SBOM analysis from Amazon Inspector"; "Extend Security Hub visibility to Microsoft Azure resources"; "posture checks against CIS Azure Foundations Benchmark"; "ticketing systems, including Jira Cloud and ServiceNow" |
| SY1 | https://www.sysdig.com/pricing | "Prices tailored to your needs", "Request a quote"; CNAPP licensing "based on the number of hosts ... (compute instances for CSPM)" |
| SY2 | https://www.sysdig.com/solutions/cloud-security-posture-management-cspm | "uncovers hidden attack paths"; "Graph search and attack path analysis"; "Container & Kubernetes Security"; "Infrastructure as Code Security"; "automated remediation" |
| GS1 | https://docs.cloud.google.com/security-command-center/docs/service-tiers (redirect from cloud.google.com) | "The Standard tier is offered at no additional charge."; Enterprise supports "AWS, Azure" and shuts down May 21, 2027; detectors map to NIST, HIPAA, PCI-DSS, CIS; attack path simulation in Premium; Premium pay-as-you-go or subscription |
| TP1 | https://powerpipe.io/ | "5,000+ open-source controls from CIS, NIST, PCI, HIPAA, FedRamp and more."; "Cloud. Free for developers!" |
| TP2 | https://turbot.com/pipes/pricing | Developer "Free!"; SSO listed on Developer; Team $49/month; Enterprise $249/month with "SAML & directory sync" |

## Group c (refetched 2026-11-15)

| ID | URL | Claim |
|---|---|---|
| GS1-r | https://docs.cloud.google.com/security-command-center/docs/service-tiers | "The Standard tier is offered at no additional charge"; Enterprise "Best for helping to protect Google Cloud, AWS, and Azure."; "will shut down on May 21, 2027"; detectors "map to the controls of common security benchmarks like NIST, HIPAA, PCI-DSS, and CIS."; attack path simulation "helps you to identify and prioritize vulnerability and misconfiguration findings"; Premium pay-as-you-go or subscription; exports BigQuery, Pub/Sub, Cloud Logging; Google SecOps integration |
| TP1-r | https://powerpipe.io/ | "5,000+ open-source controls from CIS, NIST, PCI, HIPAA, FedRamp and more."; local web UI filter/group/pivot/snapshot; CLI benchmarks; integrations named include Slack, Microsoft Teams, Jira, ServiceNow, Zendesk, Opsgenie, Trello, Docker (GitHub, PagerDuty also listed: excluded, not quoted); none of the quoted names in excluded-vendors.md |
| TP2-r | https://turbot.com/pipes/pricing | Developer "Free!"; Team "$49 / month"; Enterprise "$249 / month" with "SAML & directory sync"; Developer SSO line names GitHub (not quoted) |

## Group b (refetched 2026-11-15)
| ID | URL | Quote / fact |
|---|---|---|
| AH1 | https://aws.amazon.com/security-hub/pricing/ | Refetched: "500 EC2 instances x $3.75/resource unit"; "Try AWS Security Hub at no cost with a 30-day free trial that includes Essentials plan capabilities."; Lambda "1/12 of a resource unit"; add-ons: Threat Analytics, Lambda Code Scanning, EC2 AMI Scanning; Extended Plan |
| AH2 | https://aws.amazon.com/security-hub/features/ | Refetched: "how an adversary could chain together vulnerabilities"; "Security Hub automatically generates exposure findings"; "posture checks against CIS Azure Foundations Benchmark"; "including Jira Cloud and ServiceNow"; partners CrowdStrike, SentinelOne, Okta, Zscaler, Proofpoint, Splunk (excluded-vendors checked) |
| SY1 | https://www.sysdig.com/pricing | Refetched: "Prices tailored to your needs"; "Request a quote"; "Licensing is based on the number of hosts in a customer's environment (compute instances for CSPM)."; no free trial shown |
| SY2 | https://www.sysdig.com/solutions/cloud-security-posture-management-cspm | Refetched: "Sysdig uncovers hidden attack paths"; "across containers and Kubernetes, identities, workloads, and cloud services."; "continuous assessments and automated remediation"; "Infrastructure as Code Security"; clouds not listed |
| SY3 | https://www.sysdig.com/integrations | AWS, Google Cloud, Microsoft Azure, Checkmarx shown (IBM, Oracle, Snyk, Semgrep excluded, not named) |


## Group a (writer, re-fetched 2026-11-15)
| ID | URL | Quote / fact |
|---|---|---|
| PR1a | https://prowler.com/pricing | "Prowler Open Source is free, forever."; Prowler Cloud $99 "per cloud account / month" (billed monthly today; annual discount not seen); Private Cloud custom, "tailored to your organization."; "SAML for multiple domains: Okta, Entra ID and more"; 70+ frameworks; integrations Jira, Power BI, email, Slack |
| PR2a | https://docs.prowler.com/ | "thousands of ready-to-use security checks"; Kubernetes and "Infra as Code" providers "Official"; Prowler Local Server "Self-hosted web application and API."; attack paths only as a link title "Attack Paths Queries" |
| MD2a | https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-cloud-security-posture-management | "Foundational CSPM (free): Available at no cost."; Defender CSPM "attack path analysis, and risk prioritization"; "Multi-cloud: Support for Azure, AWS, and GCP environments."; "Hybrid: On-premises resources connected through Azure Arc."; data exporting and workflow automation in both plans; agentless VM vulnerability scanning, agentless discovery for Kubernetes, regulatory compliance assessments (Defender CSPM only); "Defender CSPM billing is based on specific resources enabled"; DevOps: Azure DevOps, GitLab (GitHub also named: excluded, not used); Docker Hub, JFrog Artifactory; ServiceNow Integration (preview). MD1 pricing page not re-fetched; no price quoted from it |
| DD1a | https://www.datadoghq.com/pricing/?product=cloud-security | DevSecOps Pro from $22 per host per month, "Billed annually or $27 on-demand."; includes "all features in Infrastructure Pro and Cloud Security Management (CSM) Pro"; CSPM, KSPM, compliance framework mapping, vulnerability management for containers and hosts, CIEM. Standalone Cloud Security price not found. NOTE for lead: KSPM listed here could lift Datadog posture coverage to 9; scores left as plan.md |
| DD2a | https://docs.datadoghq.com/security/cloud_security_management/ | posture score "represents the percentage of your environment that satisfies all of your active" compliance rules; Security Graph "to investigate supported attack-path findings"; AWS, Azure, GCP; no named integrations (OCI only in further reading: excluded, not used). INTEGRATIONS field omitted |

Excluded-vendor check (group a integrations): Jira, Slack, Power BI, Okta, Entra ID, ServiceNow, Azure DevOps, GitLab, Docker Hub, JFrog Artifactory: none on excluded-vendors.md. GitHub and Oracle/OCI not named.
