# Research: Mobile security software
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15 with WebFetch)

## Inputs
- slug: mobile-security-software · url: https://thedevedit.com/mobile-security-software/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: mobile security software
- secondary_keywords (proposed): mobile threat defense, best mobile threat defense, enterprise mobile security, mobile endpoint security. Reason: the angle is security teams buying MTD for company and BYOD phones.
- target_audience (proposed): security and IT teams protecting company-owned and BYOD iOS and Android devices.
- search_intent: commercial investigation (kept). Searchers expect a ranked list with platforms, MDM fit and pricing.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team (house byline).

## Search intent and SERP notes
Ahrefs not used (plan limits). Expected format: ranked list of enterprise mobile threat defense (MTD) tools, comparison table, FAQ on "what is MTD", "MTD vs MDM", "do iPhones need security software". Gap: few pages say which vendors publish prices, and few score the same admin controls for every tool.

## Methodology
- Inclusion: enterprise mobile threat defense or mobile endpoint protection for iOS and/or Android; product page readable today; not on excluded-vendors.md (parents checked).
- Evaluation: official product, docs and pricing pages fetched 2026-11-15. No hands-on testing.
- Order: weighted score, highest first; ties go to the unrounded total, then admin, then alphabetical. Rounding half up to one decimal.
- A missing element means we did not find it on the vendor pages we fetched, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| Microsoft Defender for Endpoint (mobile) | Microsoft allowed | Ranked #1 |
| Zimperium Mobile Threat Defense | Not listed | Ranked #2 |
| CrowdStrike Falcon for Mobile | Not listed | Ranked #3 |
| Jamf for Mobile (Jamf Protect) | Not listed (Jamf is independent) | Ranked #4 |
| Ivanti Mobile Threat Defense | Not listed | Ranked #5 |
| Sophos Mobile | Not listed | Ranked #6 |
| Check Point Harmony Mobile | Not listed | Ranked #7 |
| Lookout Mobile Endpoint Security | Not listed | Missed: lookout.com returned HTTP 403 on 2026-11-15, nothing citable |
| Symantec Endpoint Security mobile (SEP Mobile) | Broadcom listed | Excluded |
| IBM MaaS360 Mobile Threat Defense | IBM listed | Excluded |
| ManageEngine Mobile Device Manager Plus | ManageEngine / Zoho Corp listed | Excluded |
| Pradeo, Corrata, Bitdefender GravityZone, ESET | Not listed | Not fetched (speed mode; seven qualifying tools found) |

Integration names writers must not use: Sumo Logic (listed; on Jamf's SIEM list), IBM QRadar and MaaS360 (IBM), Workspace ONE (ownership history with VMware/Broadcom; leave out), ManageEngine, Elastic, GitHub.

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Threat coverage | 30% | Phishing, network (rogue Wi-Fi, MitM), device and OS (jailbreak/root), malicious or risky apps, vulnerability assessment. 10 = all five, minus 1 each missing. |
| Platform coverage | 15% | iOS, Android, ChromeOS or another OS. 10 = all three, 8 = iOS and Android, 6 = fewer or not stated. |
| Deployment and BYOD | 15% | Works with MDM/UEM, documented BYOD or personal-device support, an unmanaged (MAM) or on-prem option. 10 = all three, 8 = two, 6 = one or none. |
| Pricing clarity | 15% | Published price and a free trial. 10 = both, 8 = one, 6 = neither. |
| Admin and integration | 25% | From 10, minus 1 each missing: SIEM/XDR export, conditional or zero-trust access blocking, unified console with desktops, government or air-gapped option, compliance policy enforcement (floor 5). |

## Score sheet
| Tool | Threat | Platform | Deploy | Pricing | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Microsoft Defender for Endpoint | 10 | 8 | 10 | 10 | 9 | 9.45 | 9.5 |
| Zimperium | 10 | 10 | 10 | 6 | 8 | 8.90 | 8.9 |
| CrowdStrike Falcon for Mobile | 9 | 8 | 10 | 10 | 6 | 8.40 | 8.4 |
| Jamf for Mobile | 9 | 8 | 6 | 10 | 7 | 8.05 | 8.1 |
| Ivanti MTD | 9 | 8 | 8 | 6 | 7 | 7.75 | 7.8 |
| Sophos Mobile | 8 | 10 | 8 | 8 | 9 | 8.55 | 8.6 |
| Check Point Harmony Mobile | 10 | 6 | 6 | 8 | 6 | 7.50 | 7.5 |

Reasoning:
- **Microsoft.** Threat 10: anti-phishing, network protection, jailbreak/root detection, malware scan (Android-only), MDVM OS and app vulnerability assessment (M1). Platform 8: Android and iOS (M1). Deploy 10: Intune, MAM with non-Microsoft EMM, personally owned work profile (M1). Pricing 10: Defender for Business $3.00 user/month, one-month trial (M2). Admin 9: conditional access, unified Defender portal, GCC/GCC High/DoD clouds, compliance via conditional access (M1); SIEM export not on fetched pages (-1). Intune is licensed separately (M1).
- **Zimperium.** Threat 10, Platform 10 (Android, iOS, ChromeOS), Deploy 10 (MDM/EMM/UEM, BYOD, on-prem/air-gapped) (Z1). Pricing 6: no price, no trial on page. Admin 8: SIEM/SOAR/XDR, FedRAMP, access blocking on compromise (Z1/A3); unified console, compliance policies not found (-2). Revised per audit-1-a.
- **CrowdStrike.** Threat 9: suspicious links, network disruptions, jailbroken devices, mobile malware (C1); vulnerability assessment not found (-1). Platform 8. Deploy 10: UEM/MDM, BYOD with MAM, personal unmanaged devices (C1). Pricing 10: Falcon Go $59.99/device/yr includes Mobile Device Protection; 15-day trial (C2). Admin 6: Android Device Trust counted as access signal (C1); SIEM, unified console, government option, compliance policies not found (-4).
- **Jamf.** Threat 9: phishing, public Wi-Fi interception, jailbreak, app risk (J1); vulnerability assessment not found (-1). Platform 8: Jamf for Mobile covers iOS and Android (J2). Deploy 6: Jamf MDM only; BYOD and MAM/on-prem not found. Pricing 10: $5.75/device/month billed annually, 25-device minimum (J2); 14-day trial (J1). Admin 7: SIEM, ZTNA blocking (J1); unified console, government option, mobile compliance not found (-3; compliance alerts named for Macs only).
- **Ivanti.** Threat 9: phishing, device, network, app risk scoring (I1); vulnerability assessment not found. Platform 8: Android, iOS, iPadOS. Deploy 8: Ivanti MDM, corporate and employee-owned; on-prem explicitly not offered. Pricing 6: contact sales, no trial on page. Admin 7: compliance policies, cloud admin console (I1); SIEM, conditional access, government option not found (-3).
- **Sophos.** Threat 8: phishing, malicious apps, unsafe websites, risky networks (S1); jailbreak/device and vulnerability assessment not found (-2). Platform 10: iOS, iPadOS, Android, ChromeOS. Deploy 8: MDM, corporate and personally owned. Pricing 8: 30-day trial; price only via "Get pricing". Admin 5: none of the five found (floor).
- **Check Point.** Threat 9: phishing, MitM, jailbreak/root, malicious apps (K1); vulnerability assessment not found. Platform 6 and Deploy 6: not stated on fetched pages. Pricing 8: free trial, no price. Admin 5: none found (floor).

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| M1 | Defender for Endpoint MTD capabilities, enrollment scenarios, Intune separate licence, gov clouds | https://learn.microsoft.com/en-us/defender-endpoint/mtd | 1 | 2026-11-15 | "Anti-phishing, blocking unsafe network connections" ; "Malware Protection (Android-only)" ; "Includes OS and Apps vulnerabilities assessment for both Android and iOS" ; "Blocking risky devices from accessing corporate resources." ; "Intune is a separate product that isn't part of Microsoft Defender for Endpoint" ; "enrolled with non-Microsoft Enterprise Mobility Management" |
| M2 | Defender for Business $3.00 user/month, up to 300 users, iOS and Android, one-month trial | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-business | 1 | 2026-11-15 | "$3.00" ; "Up to 300 users and up to five devices per user" ; "Device protection across Windows, MacOS, iOS, and Android device" |
| M3 | Defender Suite $12.00 user/month; MDE covers iOS, Android | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-endpoint | 1 | 2026-11-15 | "$12.00" ; "cross-platform coverage across Windows, Linux, macOS, iOS, Android, and IoT devices" |
| Z1 | Zimperium MTD coverage, platforms, deployment, SIEM, FedRAMP | https://www.zimperium.com/mobile-threat-defense/ | 1 | 2026-11-15 | "Detect unsafe and rogue networks." ; "complete security coverage across Android, iOS, and ChromeOS" ; "Supports cloud, on-premises, air-gapped and FedRamp" |
| C1 | Falcon for Mobile coverage, BYOD, Device Trust, privacy | https://www.crowdstrike.com/en-us/platform/endpoint-security/falcon-for-mobile/ | 1 | 2026-11-15 | "detects suspicious activities and links in texts, emails, browsers, QR codes, and more" ; "integrates with Device Trust from Android Enterprise" ; "Falcon for Mobile never reads or scans personal data in texts, emails, or photos" |
| C2 | Falcon Go $59.99, Pro $99.99, Enterprise $184.99 per device/yr; Mobile Device Protection in all three; 15-day trial | https://www.crowdstrike.com/en-us/pricing/ | 1 | 2026-11-15 | "$59.99" ; "per device, billed annually" ; "No credit card required" |
| J1 | Jamf Protect mobile threat coverage, SIEM, 14-day trial | https://www.jamf.com/products/jamf-protect/ | 1 | 2026-11-15 | "Defends against phishing, ransomware, cryptojacking, malware domains and Command and Control server traffic." ; "Recognizes and prevents access to apps with dangerous permissions" ; "Send system and log data to a SIEM" |
| J2 | Jamf for Mobile $5.75/device/month, 25-device minimum; iOS and Android | https://www.jamf.com/pricing/ | 1 | 2026-11-15 | "per mobile device, per month, billed annually, 25-device minimum" ; "iOS, iPadOS, visionOS, watchOS, tvOS and Android" |
| I1 | Ivanti MTD coverage, platforms, cloud-only, compliance | https://www.ivanti.com/products/mobile-threat-defense | 1 | 2026-11-15 | "Protect mobile devices against device, network, application and phishing attacks." ; "managed Android, iOS and iPadOS devices" ; "No local servers or connectors to deploy and manage" |
| S1 | Sophos Mobile MTD + MDM, platforms, BYOD, 30-day trial | https://www.sophos.com/en-us/products/mobile-control | 1 | 2026-11-15 | "Sophos Mobile supports iOS, iPadOS, and Android mobile devices, as well as Windows, macOS, and ChromeOS computers." |
| K1 | Check Point Harmony Mobile coverage, free trial | https://www.checkpoint.com/harmony/mobile-security/ | 1 | 2026-11-15 | "Prevents Man-in-the-Middle attacks" ; "Recognizes and blocks advanced jailbreaking and rooting techniques." |
| X1 | Lookout pages blocked | https://www.lookout.com/ | 1 | 2026-11-15 | HTTP 403 |

### Group c
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| S2 | Sophos threats, single licence, BYOD, compliance automation, 30-day trial, no price | https://www.sophos.com/en-us/products/mobile-control | 1 | 2026-11-15 | "Protect users from phishing, malicious or unwanted apps, unsafe websites, and risky networks." ; "Sophos combines MDM and MTD in a single product experience and a single Sophos Mobile license." ; "Manage corporate-owned, personally enabled, and bring-your-own-device (BYOD) programs" ; "Automate policy-based action when devices fall out of compliance." ; "Start a free 30-day trial" |
| K2 | Check Point phishing, malicious app blocking, MitM, jailbreak; free trial; no platforms, price or named MDM on page | https://www.checkpoint.com/harmony/mobile-security/ | 1 | 2026-11-15 | "Protects against malware and phishing attempts by blocking malicious app and file downloads" ; "detecting and blocking the download of malicious apps in real-time" ; "Prevents Man-in-the-Middle attacks" ; "Recognizes and blocks advanced jailbreaking and rooting techniques." |
- Note for lead: Sophos page states compliance automation, which could lift Admin 5 to 6 (one of five criteria); score left at plan value. No integrations named on either page, so INTEGRATIONS omitted.

## Gaps and open questions
- Jamf threat claims come from the Jamf Protect page (names iOS); the pricing page names Android for Jamf for Mobile. Writers: confirm which threat features apply to Android.
- Admin-console SSO not found for any tool, so BUSINESS PLAN WITH SSO is "Not documented" for all seven and that filter does not split; no tool has a free tier. Filters line uses Self-hosted option only (Zimperium).
- Sophos and Check Point pages are thin; writers may fetch docs pages (score changes go back to the lead).
- Integrations not sourced yet.
- Screenshots: [NEEDS HUMAN INPUT], lead captures.

## Group b (writer refetch 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| J3 | Jamf Protect ZTNA, SIEM, integrations (Sumo Logic omitted, excluded) | https://www.jamf.com/products/jamf-protect/ | 1 | 2026-11-15 | "enforces ZTNA policies to prevent them from accessing sensitive work resources" ; "Send system and log data to a SIEM" ; Google SecOps, Splunk, Microsoft Sentinel named ; "Free, 14-day Jamf trial" ; page names macOS, iOS, visionOS, not Android |
| J4 | Jamf for Mobile includes MDM, MTD, ZTNA | https://www.jamf.com/pricing/ | 1 | 2026-11-15 | "Complete mobile device management" ; "Mobile threat defense" ; "Zero Trust Network Access for mobile devices" |
| I2 | Ivanti phishing blocking, zero-touch, compliance, scoring, no pricing | https://www.ivanti.com/products/mobile-threat-defense | 1 | 2026-11-15 | "Identify and block phishing and malicious web links in real-time" ; "No user action is required to deploy and activate" ; "prevent users from disabling Mobile Threat Defense" ; "threat assessment score, explanation of risks and implications" ; "Real-time zero-day threat protection for corporate and employee-owned devices" ; only "Contact Sales" |

## Group a (reviews #1-#3, all refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| A1 | MDE MTD: web protection, MDVM, conditional access, MAM with non-Microsoft EMM, Microsoft Tunnel, unified portal, GCC/GCC High/DoD, Intune separate, malware Android-only | https://learn.microsoft.com/en-us/defender-endpoint/mtd | 1 | 2026-11-15 | "Anti-phishing, blocking unsafe network connections" ; "OS and Apps vulnerabilities assessment for both Android and iOS" ; "Blocking risky devices from accessing corporate resources." ; "enrolled with non-Microsoft Enterprise Mobility Management" ; "Intune is a separate product that isn't part of Microsoft Defender for Endpoint" |
| A2 | Defender for Business $3.00 user/month paid yearly, up to 300 users, one-month trial | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-business | 1 | 2026-11-15 | "$3.00" ; "Up to 300 users and up to five devices per user" ; "After your one-month free trial ends" |
| A3 | Zimperium threats, platforms, deployment, integrations (no partners named), no price or trial | https://www.zimperium.com/mobile-threat-defense/ | 1 | 2026-11-15 | "Detects jailbreaks, rooting, and other compromises before granting access to corporate resources." ; "Assesses security, permissions, compliance, and malware risks for enterprise and personal apps." ; "Supports cloud, on-premises, air-gapped and FedRamp" ; "Integrates effortlessly with leading MDM, EMM, UEM, SIEM, SOAR, and XDR platforms" |
| A4 | Falcon for Mobile detection, existing UEM/MDM, Device Trust, privacy (no partners named) | https://www.crowdstrike.com/en-us/platform/endpoint-security/falcon-for-mobile/ | 1 | 2026-11-15 | "detects suspicious activities and links in texts, emails, browsers, QR codes, and more" ; "Use your existing unified endpoint management and mobile device management tools (MDMs)" ; "integrates with Device Trust from Android Enterprise" ; "never reads or scans personal data in texts, emails, or photos" |
| A5 | Falcon Go $59.99 / Pro $99.99 / Enterprise $184.99 per device annual; Mobile Device Protection in all; 15-day trial, no card | https://www.crowdstrike.com/en-us/pricing/ | 1 | 2026-11-15 | "$59.99" ; "per device, billed annually" ; "Try for 15 days" ; "No credit card required" |

Integrations excluded-vendor check (group a): Microsoft Intune, Microsoft Tunnel, Microsoft Defender portal: Microsoft allowed. Zimperium and CrowdStrike: no named partners on fetched pages, INTEGRATIONS omitted.
