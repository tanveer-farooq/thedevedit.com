# Research: Endpoint security software
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15)

## Inputs
- slug: endpoint-security-software · url: https://thedevedit.com/endpoint-security-software/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: endpoint security software
- secondary_keywords (proposed): best endpoint security software, EDR software, endpoint protection for business, managed detection and response
- target_audience (proposed): IT and security leads at small and mid-size companies choosing endpoint protection (NGAV, EDR, MDR) for Windows, macOS and Linux fleets.
- search_intent: commercial investigation (kept). Searchers expect a ranked list with per-endpoint prices, EDR vs MDR, and OS coverage.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team (house byline).

## Search intent and SERP notes
Ahrefs not used (plan access needed). Expected format: ranked list, comparison table with per-device pricing, FAQ on EDR vs XDR vs MDR. Common gap: few pages say which vendors actually publish prices.

## Methodology
- Inclusion: a product whose main job is protecting endpoints (anti-malware, EDR or MDR); product and pricing pages readable today; not on excluded-vendors.md (parents checked).
- Evaluation: official product and pricing pages fetched 2026-11-15. No hands-on testing, no malware tests, no third-party lab results.
- Order: weighted score, highest first; ties go to the unrounded total, then Deployment and admin, then alphabetical. Rounding: one decimal, half up.
- A missing element means we did not find it on the vendor pages fetched that day, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| CrowdStrike Falcon | Not listed | Ranked #1 |
| Huntress Managed EDR | Not listed | Ranked #2 |
| Sophos Endpoint / EDR / XDR / MDR | Not listed | Ranked #3 |
| Microsoft Defender for Endpoint / Defender for Business | Microsoft allowed (user rule) | Ranked #4 |
| ESET PROTECT | Not listed | Ranked #5 |
| Wazuh | Not listed | Ranked #6 |
| Bitdefender GravityZone | Not listed | Ranked #7 |
| SentinelOne Singularity | Not listed | Missed: sentinelone.com/pricing/ and /platform-packages/ returned HTTP 429 today; nothing readable to score |
| ThreatDown (Malwarebytes) | Not listed | Missed: threatdown.com/pricing/ shows "$ $ /year" placeholders and per-tier marks did not load |
| Trend Micro, Palo Alto Networks Cortex XDR, Check Point Harmony, Trellix, Cisco Secure Endpoint, Fortinet FortiEDR, Kaspersky | Not listed | Not shortlisted: not fetched in today's speed pass; candidates for a refresh |
| Symantec Endpoint Security, Carbon Black | Owned by Broadcom (listed) | Excluded |
| Elastic Security (Elastic Defend) | Elastic listed | Excluded |
| ManageEngine Endpoint Central | ManageEngine / Zoho Corp listed | Excluded |
| NinjaOne, Atera, ConnectWise, SuperOps, Pulseway, JumpCloud, SolarWinds | All listed | Excluded |
| Aikido, Wiz, Aqua Security, Intruder, Astra Security | All listed | Excluded |

Integrations named so far: none. Group writers source them and check every name.

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Protection coverage | 30% | Next-gen antivirus, EDR, device control, host firewall management, threat hunting or MDR option. 10 = all five, minus 1 each missing. |
| Platform coverage | 15% | Windows, macOS, Linux, mobile (iOS or Android). 10 = all four, 8 = three, 6 = two or fewer or not listed. |
| Free and entry access | 15% | 10 = free tier or free trial plus a published entry price of $10 or less per endpoint or user per month. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10: minus 2 if no entry price is readable on the vendor page, minus 1 for a sales-only top tier, minus 1 for a seat minimum on direct purchase. |
| Deployment and admin | 25% | Cloud console, self-hosted or on-prem console, 24/7 managed (MDR) option, documented automated response. 10 = all four, minus 1.5 each missing. |

## Score sheet
| Tool | Protection | Platform | Free/entry | Clarity | Deploy/admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| CrowdStrike Falcon | 10 | 8 | 10 | 9 | 7 | 8.80 | 8.8 |
| Huntress | 8 | 8 | 10 | 9 | 8.5 | 8.575 | 8.6 |
| Sophos | 9 | 8 | 8 | 7 | 8.5 | 8.275 | 8.3 |
| Microsoft Defender | 7 | 10 | 10 | 9 | 7 | 8.20 | 8.2 |
| ESET PROTECT | 9 | 6 | 8 | 8 | 7 | 7.75 | 7.8 |
| Wazuh | 6 | 6 | 10 | 9 | 8.5 | 7.675 | 7.7 |
| Bitdefender GravityZone | 6 | 8 | 8 | 8 | 7 | 7.15 | 7.2 |

Reasoning:
- **CrowdStrike.** Protection 10: NGAV and device control on all plans, host firewall from Pro, EDR and threat hunting on Enterprise, MDR on Complete (CS1). Platform 8: Windows, macOS, Linux (CS1). Free/entry 10: 15-day trial, Go $7.99/device/mo (CS1). Clarity 9: Complete is contact sales (-1). Deploy 7: cloud yes; no on-prem console found (-1.5); MDR yes; automated response not described (-1.5).
- **Huntress.** Protection 8: managed antivirus, EDR, 24/7 SOC (H1); device control and firewall not found (-2). Platform 8: page links Managed EDR for macOS and Linux; Windows to be confirmed from docs (H1). Free/entry 10: full-featured trial, $8.99/endpoint/mo (H1). Clarity 9: 50-seat minimum direct (-1). Deploy 8.5: cloud, 24/7 SOC included, active remediation; no self-hosted (-1.5).
- **Sophos.** Protection 9: Endpoint, EDR, CryptoGuard rollback, device control, MDR with threat hunting (SO1); host firewall not found (-1). Platform 8: Windows, macOS, Linux (SO1). Free/entry 8: 30-day trial, no price (SO1, SO2). Clarity 7: no published price (-2), quote-only tiers (-1). Deploy 8.5: Sophos Fusion cloud, MDR, automated response tools; no on-prem (-1.5).
- **Microsoft Defender.** Protection 7: EDR and advanced hunting (MS1, MS2); NGAV, device control and firewall not on fetched pages (-3). Platform 10: Windows, Linux, macOS, iOS, Android (MS1). Free/entry 10: one-month trial, Defender for Business $3/user/mo (MS2). Clarity 9: P1/P2 prices not on page, only Suite $12 (-1). Deploy 7: cloud, automated investigation and response; no on-prem and no MDR option on the pages (-3).
- **ESET.** Protection 9: NGAV, firewall, device control, disk encryption, Premium 24/7 MDR oversight (E2); EDR not visible (-1). Platform 6: not stated on fetched pages. Free/entry 8: trial with no card (E1); entry price not readable. Clarity 8: entry price not readable (-2). Deploy 7: cloud console, MDR; on-prem and automated response not found (-3).
- **Wazuh.** Protection 6: XDR detection, FIM, vulnerability assessment, active response (WZ1); NGAV, device control, firewall, MDR not found (-4). Platform 6: OS not named. Free/entry 10: free and open source (WZ2); Cloud Small $571/mo for up to 100 agents, about $5.71/agent (WZ3). Clarity 9: Custom tier sales-only (-1). Deploy 8.5: Wazuh Cloud, on-prem (WZ2), active response; no MDR (-1.5).
- **Bitdefender.** Protection 6: anti-malware and Network Attack Defense (B1); EDR, device control, firewall, MDR not on page (-4). Platform 8: Windows, Linux, macOS (B1). Free/entry 8: free trial, price placeholder. Clarity 8: price shows "{PRICE_DISCOUNTED}" (-2). Deploy 7: cloud or on-prem virtual appliance (B1); MDR and automated response not found (-3).

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| CS1 | Falcon Go $7.99/mo ($59.99/yr, max 100 devices, NGAV, Device Control); Pro $14.99 (adds host firewall); Enterprise $19.99 (adds EDR, threat hunting); Complete contact sales (24/7 MDR, breach warranty); 15-day trial, no card; Windows, macOS, Linux | https://www.crowdstrike.com/en-us/pricing/ | 1 | 2026-11-15 | "Delivers simple, centralized host firewall management, making it easy to manage and control host firewall policies." ; "continuous, comprehensive endpoint visibility" |
| H1 | Huntress Managed EDR $8.99/endpoint/mo MSRP; 24/7 SOC included; trial fully featured; 12-month term; 50-seat minimum direct; macOS and Linux EDR pages linked | https://www.huntress.com/pricing | 1 | 2026-11-15 | "Our free trials are the same fully featured version as our paid products, including 24/7 SOC support." ; "24/7 SOC Management included at no additional cost." |
| SO1 | Sophos 30-day trial; EDR includes Endpoint, XDR includes EDR; MDR 24/7 and threat hunting; CryptoGuard rollback; device control; Windows, macOS, Linux; Sophos Fusion console | https://www.sophos.com/en-us/products/endpoint-antivirus | 1 | 2026-11-15 | "Sign up for a free, no-obligation 30-day trial of Sophos Endpoint." ; "Contain threats with accelerated and automated response tools" ; "automatically reverts encrypted files to their original state" |
| SO2 | Sophos tiers Endpoint, EDR, XDR, MDR; quote only | https://www.sophos.com/en-us/products/endpoint-antivirus/how-to-buy | 1 | 2026-11-15 | "Simple, per-user pricing with no hidden extras." ; "a free, no-obligation quote customized to your needs" |
| MS1 | Defender for Endpoint: EDR, mobile, advanced hunting; Windows, Linux, macOS, iOS, Android, IoT; Defender Suite $12/user/mo, needs Microsoft 365 E3 | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-endpoint | 1 | 2026-11-15 | "endpoint detection and response (EDR), mobile cyberthreat protection, and advanced hunting in a single platform" |
| MS2 | Defender for Business $3/user/mo paid yearly; up to 300 users, 5 devices each; EDR with automatic attack disruption; automated investigation and response; one-month trial, card required | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-business | 1 | 2026-11-15 | "Up to 300 users and up to five devices per user, with no minimum device requirement." ; "AI-powered endpoint detection and response (EDR) with automatic attack disruption" |
| E1 | ESET trial with no card; XDR and MDR named as modules/services | https://www.eset.com/us/business/ | 1 | 2026-11-15 | "No credit card required." |
| E2 | ESET PROTECT Core: NGAV, firewall and web/device control, full disk encryption, cloud console; Premium 24/7 expert oversight (MDR); $216.00 shown, unit unclear | https://www.eset.com/us/business/subscription-plans/ | 1 | 2026-11-15 | "Robust full disk encryption solution for system disks and partitions" ; "unified ESET PROTECT cloud console" ; "24/7 expert oversight" |
| WZ1 | Wazuh XDR: MITRE ATT&CK mapping, FIM, vulnerability assessment, active response | https://wazuh.com/platform/xdr/ | 1 | 2026-11-15 | "Wazuh maps detected events to the relevant adversary tactics and techniques." ; "Reduce the average response time to incidents with the Wazuh active response module." |
| WZ2 | Wazuh free and open source; on-prem | https://wazuh.com/ | 1 | 2026-11-15 | "Wazuh is available at no cost and adopts an open-source approach to security." ; "Protection is provided for public clouds, private clouds, and on-premises data centers." |
| WZ3 | Wazuh Cloud Small from $571/mo (100 agents), Medium $923 (250), Large $1467 (500), Custom; 14-day trial | https://wazuh.com/cloud/ | 1 | 2026-11-15 | "Enjoy a free 14-day trial" ; "Managed open source security platform" |
| B1 | GravityZone Business Security free trial; Windows, Linux, macOS; cloud or on-prem console (OVA, XVA, VHD); price placeholder | https://www.bitdefender.com/en-us/business/products/gravityzone-business-security | 1 | 2026-11-15 | "the choice of cloud or on-premise management" ; "checks incoming, outgoing and lateral traffic" |
| X1 | ThreatDown prices are placeholders | https://www.threatdown.com/pricing/ | 1 | 2026-11-15 | "$ $ /year" |
| X2 | SentinelOne pages rate-limited | https://www.sentinelone.com/pricing/ | 1 | 2026-11-15 | HTTP 429 |

## Gaps and open questions
- SSO and RBAC not found on any fetched page; BUSINESS PLAN WITH SSO is "Not documented" for all 7, so that filter is dropped (it does not split). Writers may fetch admin docs to fill it.
- Integrations not sourced; check every name against excluded-vendors.md.
- Wazuh OS list and Huntress Windows support: fetch docs before claiming.
- ESET entry price and Premium unit unclear; Bitdefender and Sophos prices not readable; refetch before writing.
- SentinelOne should be retried in a refresh; it may displace #7.
- Screenshots: [NEEDS HUMAN INPUT], lead captures.

## Group c
| ID | Claim | Source | Tier | Fetched | Quote |
|---|---|---|---|---|---|
| WZ1 | ATT&CK mapping, active response, syslog/API ingestion | https://wazuh.com/platform/xdr/ | 1 | 2026-11-15 | "Wazuh maps detected events to the relevant adversary tactics and techniques." ; "Reduce the average response time to incidents with the Wazuh active response module." ; "ingests telemetry via syslog or APIs" |
| WZ2 | Free open source; cloud and on-prem | https://wazuh.com/ | 1 | 2026-11-15 | "Wazuh is available at no cost and adopts an open-source approach to security" ; "Protection is provided for public clouds, private clouds, and on-premises data centers." |
| WZ3 | Cloud Small $571 (100), Medium $923 (250), Large $1467 (500), Custom; 14-day trial | https://wazuh.com/cloud/ | 1 | 2026-11-15 | "Enjoy a free 14-day trial" |
| B1 | Cloud or on-prem management; network attack defense; free trial; price placeholder; OS not named today (Platform score kept from plan) | https://www.bitdefender.com/en-us/business/products/gravityzone-business-security | 1 | 2026-11-15 | "with the choice of cloud or on-premise management." ; "Checks incoming, outgoing and lateral traffic" ; "you can get a FREE trial of GravityZone Business Security" |
Integrations: none named on either vendor's pages today; INTEGRATIONS omitted for both.

## Group b (writer, 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| MS3 | Defender for Business $3/user/mo paid yearly; Windows, macOS, iOS, Android; automated investigation; one-month trial auto-converts, card required; bundled with Intune Plan 1 in M365 Business Premium; Microsoft 365 Lighthouse for MSPs | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-business | 1 | 2026-11-15 | "It protects Windows, macOS, iOS, and Android™ devices." ; "automated investigation and remediation capabilities that examine and respond to alerts" ; "Microsoft 365 Business Premium includes Defender for Business plus Intune Plan 1" |
| E3 | ESET Core: firewall, web and device control, LiveGuard sandboxing, full disk encryption; Premium 24/7 expert oversight and guided onboarding; Plus add-on covers Microsoft 365 and Google Workspace, patching, MFA; $216.00 unit unclear; OS list not on page | https://www.eset.com/us/business/subscription-plans/ | 1 | 2026-11-15 | "Modern protection for businesses with 24/7 expert oversight." ; "Full disk encryption for system disks and partitions" |

## Group a (writer, refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| CS2 | Device control on all bundles; Windows, macOS, Linux; Go $7.99/$59.99, Pro $14.99, Enterprise $19.99, Complete contact sales; 15-day trial no card; no third-party integrations named | https://www.crowdstrike.com/en-us/pricing/ | 1 | 2026-11-15 | "Provides the visibility and precise control required to enable safe usage of removable media devices" ; "The CrowdStrike Falcon® platform supports Windows, MacOS, and Linux operating systems." |
| H2 | SOC stages remediations; active remediation; 50-seat minimum direct and reseller; no third-party integrations named | https://www.huntress.com/pricing | 1 | 2026-11-15 | "include our 24/7 human SOC to investigate threats and stage remediations" ; "Fast, active remediation" |
| SO3 | Automated rollback; device control; one agent for Windows, macOS, Linux; MDR 24/7 hunting; no third-party integrations named | https://www.sophos.com/en-us/products/endpoint-antivirus | 1 | 2026-11-15 | "Automated responses to threats including automatic file rollback after encryption by ransomware" ; "Peripheral (Device) Control enables you to monitor and block access to removable media, Bluetooth, and mobile devices" ; "Sophos MDR provides 24/7 threat detection, expert-led threat hunting, and full-scale incident response" |
