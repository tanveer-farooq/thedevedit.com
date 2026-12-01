# Research: Cloud security tools
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15)

## Inputs
- slug: cloud-security-tools · url: https://thedevedit.com/cloud-security-tools/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: cloud security tools
- secondary_keywords (proposed): best cloud security tools, CNAPP tools, cloud security posture management (CSPM) tools, multicloud security tools.
- target_audience (proposed): security and platform engineering teams choosing a CNAPP or CSPM tool for AWS, Azure and Google Cloud.
- search_intent: commercial investigation (kept). Searchers expect a ranked list, pricing, agentless vs agent notes and compliance coverage.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team (house byline).

## Search intent and SERP notes
Ahrefs not used (plan access needed). Ranking pages for this term lean on excluded vendors (Wiz, Aqua, Snyk, Aikido, Intruder, Astra and others) and rarely state prices. Most CNAPP vendors are quote-only, so pricing clarity is a real differentiator.

## Methodology
- Inclusion: a product whose main job is securing cloud infrastructure (CSPM, CNAPP, CWPP); public docs or product pages readable today; not on excluded-vendors.md (parents checked).
- Evaluation: official product, docs and pricing pages fetched 2026-11-15. No hands-on testing.
- Order: weighted score, highest first; ties at one decimal go to the unrounded total, then Admin and compliance, then alphabetical. Rounding: half up to one decimal.
- A missing element means we did not find it on the pages fetched today, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| Microsoft Defender for Cloud | Microsoft allowed | Ranked #1 (for DevOps connectors name only Azure DevOps and GitLab, never GitHub) |
| Prowler | Not listed | Ranked #2 (do not name its Cloudflare, GitHub, MongoDB Atlas or Oracle Cloud providers; no github.com links) |
| CrowdStrike Falcon Cloud Security | Not listed | Ranked #3 (do not name Oracle Cloud / OCI) |
| AWS Security Hub | AWS allowed | Ranked #4 |
| Google Security Command Center | Google allowed. Wiz is now a Google company and is excluded: never mention Wiz | Ranked #5 |
| Sysdig Secure | Not listed | Ranked #6 (do not name Falco, a CNCF project, CNCF listed; do not name IBM) |
| Upwind | Not listed | Ranked #7 (do not name Oracle Cloud) |
| Orca Security | Not listed | Missed: pricing page returned 404 today; platform page names agentless scanning but not CSPM, CIEM, Kubernetes or IaC, so it scored below #7 |
| Tenable Cloud Security | Not listed | Missed: quote only, no trial for this product (tenable.com/buy); capability evidence thinner than #7 |
| Palo Alto Networks Prisma Cloud / Cortex Cloud | Not listed | Missed: not fetched in scout budget; quote-only |
| SentinelOne Singularity Cloud, Check Point CloudGuard, Fortinet FortiCNAPP, Trend Micro | Not listed | Missed: not fetched in scout budget; quote-only |
| Wiz, Aqua Security, Snyk, Aikido Security, Intruder, Astra Security, Invicti, Semgrep, Endor Labs, Chainguard, Contrast Security, Sonar, XBOW, ZeroPath, Teleport, Cloudflare, Akamai, Elastic, Exabeam, Logpoint, Sumo Logic, Dynatrace, Red Hat (ACS), SUSE (NeuVector), Oracle, IBM, Tines | All listed | Excluded |

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Security coverage | 30% | CSPM, workload threat detection (CWPP or CDR), CIEM, container and Kubernetes security, IaC scanning, vulnerability scanning. 10 = all six, minus 1 each not found. |
| Deployment options | 15% | Agentless scanning, runtime agent or sensor, self-hosted option. 10 = all three, 8 = two, 6 = one or none found. |
| Free and entry access | 15% | 10 = free tier or free trial plus a published price. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: no published entry price, sales-only top tier or quote-only, usage rates not published. |
| Admin and compliance | 25% | From 10, minus 1 each not found: compliance framework mapping, AWS + Azure + Google Cloud coverage, SSO, API or SIEM export, governance or remediation workflow (floor 4). |

## Score sheet
| Tool | Coverage | Deploy | Free/entry | Clarity | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Microsoft Defender for Cloud | 9 | 8 | 8 | 8 | 9 | 8.55 | 8.6 |
| Prowler | 8 | 6 | 10 | 9 | 9 | 8.40 | 8.4 |
| CrowdStrike Falcon Cloud Security | 10 | 8 | 8 | 7 | 7 | 8.20 | 8.2 |
| AWS Security Hub | 8 | 6 | 10 | 10 | 6 | 7.80 | 7.8 |
| Google Security Command Center | 10 | 6 | 8 | 8 | 6 | 7.80 | 7.8 |
| Sysdig Secure | 10 | 8 | 6 | 7 | 5 | 7.40 | 7.4 |
| Upwind | 10 | 6 | 6 | 7 | 6 | 7.35 | 7.4 |

Ties: AWS and Google are equal on unrounded total and admin, so alphabetical order puts AWS first. Sysdig (7.40) beats Upwind (7.35) on the unrounded total.

Reasoning:
- **Defender for Cloud.** Coverage 9: CSPM, CWPP, containers, IaC via DevSecOps, agentless vulnerability scanning (D2); CIEM not found on the fetched page (-1). Deploy 8: agentless multicloud connectors and agent via Defender for Endpoint (D2); no self-host. Free/entry 8: Foundational CSPM free and 30 days free (D1); price fields showed "$-" placeholders. Clarity 8: no readable entry price (-1), usage rates not readable (-1). Admin 9: regulatory compliance and Microsoft cloud security benchmark, Azure + AWS + GCP, SIEM/SOAR export, governance rules (D2); SSO not found (-1).
- **Prowler.** Coverage 8: CSPM checks, Kubernetes, IaC, container image scanning (PR1, PR2); workload threat detection and CIEM not found (-2). Deploy 6: self-hosted (PR1); agentless and runtime agent not stated. Free/entry 10: open source free and 7-day trial, Prowler Cloud $99 per cloud account per month (PR1). Clarity 9: Private Cloud custom (-1). Admin 9: 70+ frameworks, AWS/Azure/Google Cloud, SAML SSO (PR1), API (PR2); governance workflow not found (-1).
- **CrowdStrike Falcon Cloud Security.** Coverage 10: CSPM, CWPP, CIEM, Kubernetes and containers, IaC, vulnerability management (CS2). Deploy 8: agent + agentless (CS2); no self-host. Free/entry 8: 15-day trial (CS2); no cloud price (CS1). Clarity 7: no entry price, sales/quote only, usage rates not published (-3). Admin 7: Cloud Compliance, AWS/Azure/Google Cloud (CS2); SSO, API/SIEM, governance not found (-3).
- **AWS Security Hub.** Coverage 8: CSPM, Inspector vulnerability findings, container images, Threat Analytics add-on (A1, A2); CIEM and IaC not found (-2). Deploy 6: none of the three stated. Free/entry 10: 30-day trial plus per-resource-unit pricing (A1). Clarity 10: pay-as-you-go with published rates. Admin 6: CIS Azure Foundations Benchmark (A2); AWS + Azure only (-1); SSO, API, governance not found on fetched pages (-3).
- **Google Security Command Center.** Coverage 10 (Premium): posture, Event Threat Detection, CIEM, GKE posture and Container Threat Detection, IaC validation, vulnerability assessment (G1). Deploy 6: none of the three stated. Free/entry 8: Standard at no additional charge (G1); pricing page did not render prices. Clarity 8: no readable price (-1), usage rates not readable (-1). Admin 6: NIST, HIPAA, PCI-DSS, CIS mapping (G1); AWS/Azure only on Enterprise, which shuts down May 21, 2027 (-1); SSO, API, governance not found (-3).
- **Sysdig Secure.** Coverage 10: CSPM, CIEM, CWPP, Kubernetes, IaC, agentless vulnerability scanning (SY1, SY2). Deploy 8: agent-based + agentless (SY1); no self-host stated. Free/entry 6: quote only, trial only for Sysdig AI Defense (SY1). Clarity 7 (-3). Admin 5: compliance, named clouds, SSO, API and governance not described on fetched pages (-5).
- **Upwind.** Coverage 10: CSPM, Cloud Detection and Response, CIEM, container and Kubernetes security, IaC, vulnerability management (U1). Deploy 6: eBPF sensor only. Free/entry 6: demo only. Clarity 7 (-3). Admin 6: AWS, Google Cloud, Azure partner pages (U1); other four not found (-4).

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| D1 | Defender: Foundational CSPM free; Defender CSPM billed by cloud size; Containers per vCore; 30 days free; prices shown as "$-" | https://azure.microsoft.com/en-us/pricing/details/defender-for-cloud/ | 1 | 2026-11-15 | "Microsoft Defender for Cloud is free for the first 30 days." ; "Pricing is performed based on vCores in your Kubernetes worker nodes supported by Defender for Containers." |
| D2 | Defender CNAPP: CSPM, DevSecOps, CWPP; AWS and GCP agentless; IaC; SIEM export; governance; agentless vulnerability scanning | https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction | 1 | 2026-11-15 | "It helps protect your environments across Azure, Amazon Web Services (AWS), Google Cloud Platform (GCP), and on-premises systems." ; "Connect to your multicloud environments by using agentless methods for CSPM insight and CWPP protection." ; "Infrastructure as Code (IaC) misconfigurations and exposed secrets" |
| PR1 | Prowler: Open Source free; Prowler Cloud $99 per cloud account/mo (annual saves 20%); 7-day trial; Private Cloud custom; SAML SSO; 70+ frameworks; self-hosted Local Server | https://prowler.com/pricing | 1 | 2026-11-15 | "free, forever" ; "70+ frameworks, including NATO D32" |
| PR2 | Prowler providers: IaC, Kubernetes; API | https://docs.prowler.com/ | 1 | 2026-11-15 | "Self-hosted web application and API" |
| CS1 | CrowdStrike pricing page lists endpoint bundles only; cloud pricing via sales | https://www.crowdstrike.com/en-us/pricing/ | 1 | 2026-11-15 | Falcon Go $7.99/mo per device (endpoint bundle, not cloud) |
| CS2 | Falcon Cloud Security: agentless CSPM, CWPP, CIEM, Kubernetes, IaC, agent + agentless, 15-day trial | https://www.crowdstrike.com/en-us/platform/cloud-security/ | 1 | 2026-11-15 | "Detect every cloud misconfiguration in real-time." ; "Falcon Cloud Security delivers the only real-time multicloud CDR across AWS, Azure, Google Cloud, and Kubernetes." |
| A1 | Security Hub: per-resource-unit pricing, 30-day trial, Threat Analytics $4.00 per million CloudTrail management events, AWS + Azure | https://aws.amazon.com/security-hub/pricing/ | 1 | 2026-11-15 | "Unified security operations with pay-as-you-go pricing. No upfront commitments." ; "multicloud coverage across AWS and Azure environments" |
| A2 | Security Hub features: Inspector and CSPM signals, Azure, CIS Azure | https://aws.amazon.com/security-hub/features/ | 1 | 2026-11-15 | "Extend Security Hub visibility to Microsoft Azure resources" ; "against CIS Azure Foundations Benchmark" |
| G1 | SCC tiers and features; Standard free; Enterprise multicloud shuts down | https://docs.cloud.google.com/security-command-center/docs/service-tiers | 1 | 2026-11-15 | "The Standard tier is offered at no additional charge" ; "The Security Command Center Enterprise service tier will shut down on May 21, 2027." |
| SY1 | Sysdig pricing: quote; host-based licensing; agent-based and agentless scanning | https://www.sysdig.com/pricing | 1 | 2026-11-15 | "Prices tailored to your needs" ; "Licensing is based on the number of hosts in a customer's environment." |
| SY2 | Sysdig Secure CSPM, CIEM, Kubernetes, agentless | https://www.sysdig.com/products/secure | 1 | 2026-11-15 | "Gain visibility into cloud identities and enforce least privilege." ; "Our agentless approach delivers comprehensive visibility into your cloud security posture." |
| U1 | Upwind modules, eBPF sensor, demo only | https://www.upwind.io/ | 1 | 2026-11-15 | "Upwind's efficient eBPF sensor is the only one that met our standards." |

Integrations: not sourced yet. Group writers fetch each vendor's integrations page and use allowed names only.

## Group c (refetched 2026-11-15)

| ID | Claim | URL | Tier | Date | Snippet |
|---|---|---|---|---|---|
| SY3 | Sysdig log detections cover AWS, GCP, Azure, Okta; monitoring covers EKS, GKE, AKS (GitHub also listed, omitted: excluded) | https://www.sysdig.com/pricing | 1 | 2026-11-15 | "Licensing is based on the number of hosts in a customer's environment (compute instances for CSPM)." ; "Agent-based and agentless scanning, in-use vulnerability prioritization." |
| SY4 | Sysdig runtime detection | https://www.sysdig.com/products/secure | 1 | 2026-11-15 | "Sysdig delivers real-time threat detection across workloads, identities, cloud services, and third-party apps" |
| U2 | Upwind modules incl. Attack Path Analysis, Containers Admission Controller; "Get a Demo"; cloud partners AWS, Google Cloud, Azure (Oracle Cloud omitted: excluded); Slack via RSS feed | https://www.upwind.io/ | 1 | 2026-11-15 | "Cloud Detection & Response (CDR)" ; "Demo the Upwind Platform" |

## Group b (refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| A1b | Security Hub pay as you go, 30-day trial, $3.75/resource unit in examples, Threat Analytics $4.00 per million events, Azure priced as AWS equivalents | https://aws.amazon.com/security-hub/pricing/ | 1 | 2026-11-15 | "Unified security operations with pay-as-you-go pricing." ; "Try AWS Security Hub at no cost with a 30-day free trial that includes Essentials plan capabilities." ; "$4.00 per one million events" ; "For Microsoft Azure, the same pricing applies to Azure equivalent resources." |
| A2b | Security Hub Azure, CIS Azure, Inspector SBOM, ticketing workflows (Jira Cloud, ServiceNow), partners | https://aws.amazon.com/security-hub/features/ | 1 | 2026-11-15 | "Extend Security Hub visibility to Microsoft Azure resources" ; "posture checks against CIS Azure Foundations Benchmark" ; "Security Hub extends its existing SBOM analysis from Amazon Inspector to identify AI frameworks." ; "automated workflows that seamlessly integrate with your existing ticketing systems" ; partners named: CrowdStrike, Okta, Palo Alto Networks, SailPoint, Splunk, Zscaler, Varonis (excluded Chainguard omitted) |
| G1b | SCC Standard free; Premium ETD, CTD, CIEM, IaC validation, compliance mapping; Google Cloud only; Enterprise shutdown | https://docs.cloud.google.com/security-command-center/docs/service-tiers | 1 | 2026-11-15 | "The Standard tier is offered at no additional charge" ; "Detects runtime attacks in Container-Optimized OS node images." ; "Validate against organization policies and Security Health Analytics detectors." ; "map to the controls of common security benchmarks like NIST, HIPAA, PCI-DSS, and CIS." ; "for Google Cloud only" ; "The Security Command Center Enterprise service tier will shut down on May 21, 2027." |

## Group a (writer, refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| D1a | Defender multicloud coverage, agentless connectors, IaC findings, governance rules, agentless vulnerability scanning | https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction | 1 | 2026-11-15 | "Connect to your multicloud environments by using agentless methods for CSPM insight and CWPP protection." ; "Infrastructure as Code (IaC) misconfigurations and exposed secrets" |
| D3 | Defender alert export: Microsoft Sentinel, Splunk, Power BI, ServiceNow, ArcSight, Palo Alto Networks (IBM QRadar, Dynatrace, SumoLogic, LogRhythm omitted as excluded) | https://learn.microsoft.com/en-us/azure/defender-for-cloud/export-to-siem | 1 | 2026-11-15 | "Microsoft Defender for Cloud can stream security alerts into various Security Information and Event Management (SIEM), Security Orchestration Automated Response (SOAR), and IT Service Management (ITSM) solutions." |
| PR1a | Prowler pricing: free forever, $99/cloud account/mo, annual 20% off, 7-day trial, Private Cloud custom, SAML SSO, 70+ frameworks | https://prowler.com/pricing | 1 | 2026-11-15 | "Prowler Open Source is free, forever." ; "70+ frameworks, including NATO D32" |
| PR3 | Prowler integrations: Jira, Slack, Power BI, AWS Security Hub, Okta, Entra ID (GitHub omitted as excluded) | https://prowler.com/pricing | 1 | 2026-11-15 | Integrations listed on pricing page |
| CS2a | Falcon Cloud Security: real-time CSPM, multicloud CDR, CIEM, IaC, agent + agentless, 15-day trial (OCI omitted) | https://www.crowdstrike.com/en-us/platform/cloud-security/ | 1 | 2026-11-15 | "Falcon Cloud Security delivers the only real-time multicloud CDR across AWS, Azure, Google Cloud, and Kubernetes." ; "Try CrowdStrike free for 15 days" |
