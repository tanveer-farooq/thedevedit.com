# Research: Cyber security tools
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15)

## Inputs
- slug: cyber-security-tools · url: https://thedevedit.com/cyber-security-tools/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: cyber security tools
- secondary_keywords (proposed): best cyber security tools, cybersecurity software for small business, open source security tools, endpoint security tools
- target_audience (proposed): IT and security leads at small and mid-size teams building a security stack across endpoints, identity, secrets and vulnerability scanning.
- search_intent: commercial investigation (kept). Searchers expect a ranked cross-category list with prices, free options and who each tool suits.
- Author: TheDevEdit Editorial Team (house byline). Docs-based, no hands-on testing.

## Methodology
- Inclusion: a security product with a documented core security job, a published price or free edition readable today, and not on excluded-vendors.md (parents checked).
- Cross-category list (endpoint, SIEM/XDR, identity, password management, vulnerability scanning, web app testing), so core capability uses five generic elements.
- Order: weighted score, highest first; ties at one decimal go to the unrounded total, then admin and compliance, then alphabetical. Rounding: one decimal, half up.
- A missing element means we did not find it on the vendor pages fetched today, not that the product lacks it. Writers may refetch and correct a score; flag any change to the lead.

## Candidates and excluded-vendor check
| Candidate | Check | Result |
|---|---|---|
| Microsoft Defender for Business | Microsoft allowed | #1 |
| Bitwarden | Not listed | #2 |
| Wazuh | Not listed | #3 |
| CrowdStrike Falcon | Not listed | #4 |
| Okta Workforce Identity | Not listed | #5 |
| Tenable Nessus | Not listed | #6 |
| Burp Suite (PortSwigger) | Not listed | #7 |
| SentinelOne | Not listed | Missed: sentinelone.com/platform-packages/ returned HTTP 429 twice today; no price readable |
| Huntress | Not listed | Missed: 50-seat minimum per product for direct buyers and a managed-service model (H1); entry and clarity would place it below #7 |
| Wiz, Snyk, Semgrep, Aikido Security, Aqua Security, Contrast Security, Endor Labs, Chainguard, Sonar, Invicti, Intruder, Astra Security, XBOW, ZeroPath, Zenity | All listed | Excluded |
| Cloudflare, Akamai, Elastic Security, Sumo Logic, Exabeam (LogRhythm), Logpoint, Tines, SafeLine WAF | All listed | Excluded |
| 1Password, NordPass, Proton Pass, Specops, JumpCloud, Teleport, WorkOS, Descope, Clerk, Ory, PowerDMARC | All listed | Excluded |
| ManageEngine and Site24x7 (Zoho Corp), IBM QRadar (IBM), Red Hat, SolarWinds, Dynatrace, GitHub Advanced Security | Listed or owned by a listed parent | Excluded |

Integrations: none sourced yet; writers fetch each vendor's integration docs and check every name.

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Core capability | 30% | Five elements: protection or prevention, detection or scanning, automated response or remediation, reporting or compliance mapping, documented API. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud, self-hosted, multi-tenant or MSP management. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier or free edition plus a paid plan at $10 per user or device a month or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only tier, no published entry price, annual-only billing, contract or seat minimum. |
| Admin and compliance | 25% | 5 plus 1 each documented: SSO, role-based access, audit logs, compliance reports or benchmarks, SOC 2 or ISO 27001 attestation (max 10). |

## Score sheet
| Tool | Core | Deploy | Free/entry | Clarity | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Microsoft Defender for Business | 10 | 8 | 8 | 9 | 5 | 8.00 | 8.0 |
| Bitwarden | 7 | 8 | 10 | 9 | 7 | 7.90 | 7.9 |
| Wazuh | 7 | 8 | 8 | 9 | 6 | 7.35 | 7.4 |
| CrowdStrike Falcon | 8 | 6 | 8 | 9 | 5 | 7.10 | 7.1 |
| Okta Workforce Identity | 7 | 6 | 10 | 7 | 6 | 7.05 | 7.1 |
| Tenable Nessus | 7 | 6 | 8 | 9 | 6 | 7.05 | 7.1 |
| Burp Suite | 6 | 6 | 8 | 8 | 5 | 6.35 | 6.4 |

Ties: CrowdStrike (7.10) ranks above Okta and Tenable (7.05). Okta and Tenable tie on unrounded total and admin (6), so alphabetical.

## Per-tool reasoning
- **Defender for Business.** Core 10: next-generation protection, EDR, automated investigation and remediation, monthly security summary reporting, APIs (D2). Deploy 8: cloud service plus Defender multitenant management and Lighthouse for MSPs (D2). Entry 8: no free tier (one-month trial), $3 user/month (D1). Clarity 9: "paid yearly" only. Admin 5: no SSO, RBAC, audit log or SOC 2 statement on pages fetched.
- **Bitwarden.** Core 7: protection (vault) and reporting (event logs) found; no detection, response or API on the page fetched. Deploy 8: cloud plus self-host (Enterprise). Entry 10: always-free account; Teams $4 user/month. Clarity 9: billed annually. Admin 7: SSO (Enterprise) and audit/event logs (B1).
- **Wazuh.** Core 7: vulnerability detection and compliance reports (W1); no prevention, response or API on pages fetched. Deploy 8: Wazuh Cloud plus self-hosted single or multi-node (W1, W3). Entry 8: free and open source (W3); cloud from $571/month (W2). Clarity 9: Custom tier unpriced. Admin 6: PCI DSS, NIST, TSC, HIPAA reports (W1).
- **CrowdStrike Falcon.** Core 8: next-gen AV, EDR, threat hunting (C1); no reporting or API on the page fetched. Deploy 6: cloud. Entry 8: 15-day trial only; Falcon Go $7.99/device monthly. Clarity 9: Falcon Complete is contact sales. Admin 5.
- **Okta.** Core 7: SSO and MFA (protection), API Access Management add-on (O1); no detection, response or reporting on page. Deploy 6: cloud. Entry 10: Integrator Free Plan (10 users) plus Starter $6. Clarity 7: Professional and Enterprise inquire; annual billing; $1,500 annual minimum. Admin 6: SSO.
- **Tenable Nessus.** Core 7: scanning (336K+ CVEs), CIS compliance audits and reporting (N2); no prevention, response or API on page. Deploy 6: self-deployed. Entry 8: Essentials free for non-commercial use, 5 IPs (N3); Pro $4,790/yr. Clarity 9: 1-year licences only. Admin 6: CIS benchmark audits.
- **Burp Suite.** Core 6: web vulnerability scanning only found. Deploy 6: self-run. Entry 8: Community free (P2); Pro $499/yr, about $41.58/mo (P1). Clarity 8: DAST unpriced; annual licence. Admin 5.

## Claims (fetched 2026-11-15)
| ID | URL | Quote |
|---|---|---|
| D1 | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-business | "$3.00" "user/month, paid yearly"; Microsoft 365 Business Premium "$22.00"; one-month free trial, credit card required |
| D2 | https://learn.microsoft.com/en-us/defender-business/mdb-overview | "designed for small and medium sized business up to 300 users"; table: Automated investigation and remediation, EDR (optimized), Next-generation protection, Monthly security summary reporting, APIs, Vulnerability management (core capabilities), Microsoft Defender multitenant management |
| B1 | https://bitwarden.com/pricing/business/ | "Teams": "$4 per month / per user billed annually"; "Enterprise": "$6 per month / per user billed annually"; "Passwordless SSO integration"; "Self-host option" (Enterprise); "Audit activity with event logs"; free account "Always free." |
| W1 | https://wazuh.com/platform/overview/ | "the most widely adopted open-source cybersecurity platform, unifying XDR and SIEM in a single solution"; "Automated vulnerability detection"; "reports and dashboards for regulations such as PCI DSS, NIST, TSC, and HIPAA"; "single-node or multi-node cluster" |
| W2 | https://wazuh.com/cloud/ | Small "Starting at" "$571/month"; Medium "$923/month"; Large "$1467/month"; Custom |
| W3 | https://documentation.wazuh.com/current/quickstart.html | "Wazuh is free and open source."; 1 to 25 agents: 4 vCPU, 8 GiB RAM, 50 GB |
| C1 | https://www.crowdstrike.com/en-us/pricing/ | Falcon Go "$7.99" per device billed monthly / "$59.99" billed annually; Pro "$14.99"/"$99.99"; Enterprise "$19.99"/"$184.99"; Complete "Contact sales"; trial "Try for 15 days", "No credit card required"; Next-Gen Antivirus, Device Control, Firewall Management, EDR, Threat Intelligence & Hunting |
| O1 | https://www.okta.com/pricing/ | Starter "$6 per user/month*"; Essentials "$17 per user/month*"; Professional and Enterprise "Inquire for pricing*"; "$1,500 annual contract minimum required for Okta Workforce Identity."; Integrator Free Plan up to 10 active users; Starter: "Single Sign-On," "Multi-Factor Authentication (MFA)," "Universal Directory"; API Access Management add-on |
| N1 | https://www.tenable.com/buy | Nessus Expert $6,790 1-year; Nessus Professional $4,790 1-year; Tenable One VM $3,700 for 100 assets (a popup showed $3,500; recheck) |
| N2 | https://www.tenable.com/products/nessus/nessus-professional | "With 336K+ CVEs, the most in the industry"; "More than 450 pre-configured templates"; "Easily audit configuration compliance against CIS benchmarks and other best practices." |
| N3 | https://www.tenable.com/products/nessus/nessus-essentials | "Nessus Essentials is a free product from Tenable"; "scan up to 5 IPs" |
| P1 | https://portswigger.net/burp/pro | "BUY - $499" |
| P2 | https://portswigger.net/burp/communitydownload | "Start your web security testing journey for free" |
| H1 | https://www.huntress.com/pricing | Managed EDR $8.99/month per endpoint; 50-seat minimum per product for direct and reseller buyers |

## Group c (refetched 2026-11-15)

| ID | URL | Snippet |
|---|---|---|
| N1 | https://www.tenable.com/buy | Nessus Professional $4,790 1 year license; Nessus Expert $6,790 1 year; multi-year discounts |
| N2 | https://www.tenable.com/products/nessus/nessus-professional | "With 336K+ CVEs, the most in the industry"; "More than 450 pre-configured templates"; "Easily audit configuration compliance against CIS benchmarks and other best practices."; no named third-party integrations |
| N3 | https://www.tenable.com/products/nessus/nessus-essentials | "Nessus Essentials is a free product from Tenable"; "scan up to 5 IPs" |
| P1 | https://portswigger.net/burp/pro | "BUY - $499"; "Burp Suite's web vulnerability scanner"; BApp store 300+ extensions from 250+ authors; authenticated API scanning; no named integrations |
| P2 | https://portswigger.net/burp/communitydownload | "Start your web security testing journey for free"; "HTTP(s) / WebSockets proxy and history."; "Repeater, Decoder, Sequencer, and Comparer"; "Burp Intruder (demo)." |

## Group b (refetched 2026-11-15)

| ID | URL | Quote |
|---|---|---|
| C1 | https://www.crowdstrike.com/en-us/pricing/ | Go "$7.99"/mo or "$59.99"/yr; Pro "$14.99"; Enterprise "$19.99"; Complete "Contact sales"; "Falcon Go, Pro, and Enterprise are available with monthly billing."; "Purchases of Falcon Go are limited to a maximum of 100 devices."; "You can cancel within 30 days for a full refund."; 15-day trial, "No credit card required"; Go lists EDR, Next-Gen SIEM, Identity Protection; Complete "24/7 expert-led, AI-accelerated managed detection and response (MDR)"; "supports Windows, MacOS, and Linux operating systems." No third-party integrations named (INTEGRATIONS omitted). |
| O1 | https://www.okta.com/pricing/ | Starter "$6 per user/month*"; Essentials "$17 per user/month*"; Professional/Enterprise "Inquire for pricing*"; billed annually; "$1,500 annual contract minimum required for Okta Workforce Identity."; Integrator Free Plan "up to 10 active users", non-production, deactivates after 180 days inactivity; Starter "Single Sign-On," "Multi-Factor Authentication (MFA)," "Universal Directory," "5 Workflows."; add-ons Adaptive MFA, Device Access, API Access Management, Lifecycle Management. No named integrations (INTEGRATIONS omitted). |

## Group a (writer, refetched 2026-11-15)
| ID | URL | Quote |
|---|---|---|
| A1 | https://learn.microsoft.com/en-us/defender-business/mdb-overview | "up to 300 users"; table rows APIs, Automated investigation and remediation (not in Plan 1), Automatic attack disruption, EDR (optimized), Monthly security summary reporting, Next-generation protection, Microsoft Defender multitenant management, Microsoft 365 Lighthouse; "whether you are using Microsoft Intune"; "and with apps for Mac, iOS, and Android devices."; integrate with RMM tools and PSA software; servers require extra licenses |
| A2 | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-business | "$3.00" "user/month, paid yearly"; Business Premium "$22.00"; one-month free trial; "A credit card is required to sign up." |
| A3 | https://bitwarden.com/pricing/business/ | Teams $4 "per month / per user billed annually"; Enterprise "$6.00/User/Month"; "Always free."; "View detailed records of over 50 types of events with timestamps."; "Run the Bitwarden server application on your own network or server." (Enterprise); "Automate provisioning with SCIM"; Directory Connector; Duo; Yubico OTP |
| A4 | https://wazuh.com/platform/overview/ | "An open-source cybersecurity platform that brings together SIEM and XDR capabilities"; "identify known vulnerable software."; "reports and dashboards for regulations such as PCI DSS, NIST, TSC, and HIPAA."; "out-of-the-box active responses to perform various countermeasures against ongoing threats."; file "content, permissions, ownership, and attributes."; AWS, Microsoft Azure, GCP, Microsoft 365, Docker (GitHub also listed: excluded, not used) |
| A5 | https://wazuh.com/cloud/ | "$571/month", "$923/month", "$1467/month", Custom; "free 14-day trial"; "No credit card required!" |

Note for lead: A4 documents active response, so Wazuh core capability could be 8 (7.65, rounds to 7.7); rank unchanged. reviews-a.md keeps plan score 7 pending lead decision.
