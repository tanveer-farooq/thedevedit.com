# Research: Computer security software
Date: 2026-11-15 (scout stage; every source fetched 2026-11-15 with WebFetch)

## Inputs
- slug: computer-security-software · url: https://thedevedit.com/computer-security-software/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: computer security software
- secondary_keywords (proposed): best endpoint security software, endpoint protection for business, EDR software, antivirus for business
- target_audience (proposed): IT and security teams at small and mid-size companies choosing endpoint protection, EDR or managed detection for company computers and servers.
- search_intent: commercial investigation (kept). Expected format: ranked list, pricing, managed vs self-run, OS coverage.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team (house byline).

## Search intent and SERP notes
Ahrefs not used (plan access). Searchers expect a ranked list of endpoint protection and EDR products with prices and free trials. Gap: most lists mix consumer antivirus with business EDR and do not score admin controls or price transparency the same way for every tool.

## Methodology
- Inclusion: business security software that protects computers and servers (endpoint protection, EDR, XDR/SIEM or managed detection); official product and pricing pages readable today; not on excluded-vendors.md (parents checked).
- Evaluation: vendor product, pricing, compliance and docs pages fetched 2026-11-15. No installs, no hands-on tests.
- Order: weighted score, highest first; ties at one decimal go to the unrounded total, then admin and compliance, then alphabetical. Rounding: one decimal, half up.
- A missing element means we did not find it on the pages we fetched that day, not that the product lacks it. Group writers: if a same-day refetch finds a missing element, correct the score here and tell the lead.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| ESET PROTECT | ESET not listed | Ranked #1 |
| Wazuh | Not listed | Ranked #2 |
| Bitdefender GravityZone | Not listed | Ranked #3 |
| Huntress | Not listed | Ranked #4 |
| Sophos (Endpoint, EDR, XDR, MDR) | Not listed | Ranked #5 |
| CrowdStrike Falcon | Not listed | Ranked #6 |
| Microsoft Defender for Business / for Endpoint | Microsoft allowed (user rule) | Ranked #7 |
| SentinelOne Singularity | Not listed | Missed: sentinelone.com returned HTTP 429 on three URLs today; nothing could be read or cited |
| ThreatDown (Malwarebytes) | Not listed | Missed: pricing page shows "$ $ /year" placeholders; no free trial found |
| Trend Micro Vision One, Palo Alto Cortex XDR | Not listed | Not fetched (time); left for a later refresh |
| Elastic Security | Elastic listed | Excluded |
| ManageEngine Endpoint Central | ManageEngine / Zoho Corp listed | Excluded |
| NinjaOne, ConnectWise, Atera, SolarWinds, Pulseway, SuperOps | All listed | Excluded |
| Aikido, Snyk, Semgrep, Wiz, Aqua, Intruder, Invicti, Astra, Sumo Logic, Exabeam, Logpoint | All listed | Excluded |
| 1Password, NordPass, Proton, X-VPN, Cloudflare, Akamai, JumpCloud, Specops | All listed | Excluded |

Integration names: none sourced yet. Wazuh's SSO docs name "Jumpcloud" (listed): never repeat it. Also never name ConnectWise, NinjaOne, Atera, Elastic, Sumo Logic, Logpoint, Exabeam, Tines, PagerDuty, Cloudflare or GitHub.

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Protection coverage | 25% | Anti-malware or next-gen AV, EDR, XDR or SIEM across sources, 24/7 managed detection (MDR), Windows + macOS + Linux agents. 10 = all five, minus 1 each not found. |
| Independent test evidence | 15% | Named third-party tests cited on vendor pages (MITRE ATT&CK Evaluations, AV-TEST, AV-Comparatives, SE Labs). 10 = two or more, 8 = one, 6 = none. |
| Deployment options | 15% | Vendor-hosted cloud console, self-hosted or on-prem console. 10 = both, 7 = one. |
| Free and entry access | 15% | Free tier or free trial; published entry price. 10 = both, 8 = one, 6 = neither. |
| Pricing clarity | 10% | From 10, minus 1 each: no published entry price, sales-only or unpriced top tier, seat minimum or cap on the entry plan, MDR price unpublished (only if MDR is offered). |
| Admin and compliance | 20% | From 10, minus 1 each not found: SSO, RBAC, API, SOC 2 report, ISO 27001 (floor 5). |

## Score sheet
| Tool | Coverage | Tests | Deploy | Free/entry | Clarity | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| ESET PROTECT | 10 | 8 | 10 | 8 | 9 | 6 | 8.50 | 8.5 |
| Wazuh | 7 | 6 | 10 | 10 | 9 | 9 | 8.35 | 8.4 |
| Bitdefender GravityZone | 7 | 10 | 10 | 8 | 9 | 5 | 7.85 | 7.9 |
| Huntress | 9 | 6 | 7 | 10 | 9 | 6 | 7.80 | 7.8 |
| Sophos | 10 | 8 | 7 | 8 | 7 | 5 | 7.65 | 7.7 |
| CrowdStrike Falcon | 8 | 6 | 7 | 10 | 7 | 7 | 7.55 | 7.6 |
| Microsoft Defender | 8 | 8 | 7 | 10 | 8 | 5 | 7.55 | 7.6 |

CrowdStrike and Microsoft tie at 7.55; CrowdStrike ranks higher on admin and compliance (7 vs 5).

Reasoning:
- **ESET.** Coverage 10: Modern Endpoint Protection, XDR, 24/7 MDR (E1); ESET Inspect detection and response on Windows, macOS, Linux (E3). Tests 8: SE Labs AAA (E1); other test claims name no tester. Deploy 10: on-prem or cloud (E3). Free/entry 8: trial, no credit card (E1); Core price not shown, Premium "$216.00" with unclear unit (E2). Clarity 9: no clear entry price (-1). Admin 6: Public REST API (E3); SSO, RBAC, SOC 2, ISO not found (-4).
- **Wazuh.** Coverage 7: XDR and SIEM, agents on Windows, macOS, Linux (W1); next-gen AV, EDR label and MDR not found (-3). Tests 6: none. Deploy 10: self-install (W1) and Wazuh Cloud (W3). Free/entry 10: "available at no cost" (W2); Cloud Small $571/mo (W3). Clarity 9: Custom tier priced on request (-1). Admin 9: SSO with identity providers, RBAC, server API (W4), SOC 2 Type 2 for Cloud (W3); ISO not found (-1).
- **Bitdefender.** Coverage 7: endpoint protection on Windows, Linux, macOS (B1); EDR, XDR, MDR not described on the fetched page (-3). Tests 10: AV-TEST 2023, MITRE 2023, AV-Comparatives (B1). Deploy 10: cloud or on-premise management (B1). Free/entry 8: free trial; price shows a "{PRICE_DISCOUNTED}" placeholder (B1). Clarity 9: no entry price (-1). Admin 5: none found (floor).
- **Huntress.** Coverage 9: Managed EDR with 24/7 SOC, Managed SIEM (H1), Windows, macOS, Linux agents (H2); next-gen AV not found (-1). Tests 6: none (H2). Deploy 7: cloud only. Free/entry 10: full-featured trial, $8.99/endpoint/mo (H1). Clarity 9: 50-seat minimum for direct buyers (-1). Admin 6: API listed (H2); SSO, RBAC, SOC 2, ISO not found (-4).
- **Sophos.** Coverage 10: Endpoint, EDR, XDR, MDR; Windows, macOS, Linux with one agent (S1). Tests 8: SE Labs (S1). Deploy 7: cloud only found. Free/entry 8: 30-day trial; no prices (S1, S2). Clarity 7: no entry price, quote-only tiers, MDR unpriced (-3). Admin 5: none found (floor; trust pages not fetched).
- **CrowdStrike.** Coverage 8: Prevent and EDR in Go to Enterprise, MDR in Complete (C1); XDR not on pricing page, OS list not fetched (-2). Tests 6: none on fetched pages. Deploy 7: cloud. Free/entry 10: 15-day trial, Go $59.99/device/yr (C1). Clarity 7: Complete "Contact sales", Go capped at 100 devices, MDR unpriced (-3). Admin 7: SOC 2, ISO 27001:2022 (C2); SSO, RBAC, API not found (-3). FedRAMP High noted (C2), not a rubric item.
- **Microsoft Defender.** Coverage 8: EDR, XDR (suite), Windows, Linux, macOS, iOS, Android (M1, M2); MDR and AV not quoted on fetched pages (-2). Tests 8: MITRE 2024 (M1). Deploy 7: cloud. Free/entry 10: one-month trial, Defender for Business $3/user/mo (M2). Clarity 8: Defender for Endpoint P1/P2 unpriced on page (-1), 300-user cap (-1). Admin 5: none found (floor).

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| E1 | ESET trial, XDR, MDR, SE Labs | https://www.eset.com/us/business/ | 1 | 2026-11-15 | "No credit card required." ; "24/7 MDR by ESET security experts" ; "ESET received the AAA award from SE Labs, with a Protection Score of 100%" |
| E2 | ESET plans; Premium includes MDR onboarding | https://www.eset.com/us/business/subscription-plans/ | 1 | 2026-11-15 | "$216.00" (unit unclear) ; "fully activated security solution with MDR service" |
| E3 | ESET Inspect OS, on-prem, API | https://www.eset.com/us/business/solutions/xdr-extended-detection-and-response/ | 1 | 2026-11-15 | "ESET Inspect supports Windows, macOS, and Linux" ; "It can run via your own servers on-prem, or via a cloudbased installation." ; "Public REST API" |
| W1 | Wazuh XDR and SIEM, agents | https://wazuh.com/platform/overview/ | 1 | 2026-11-15 | "unifying XDR and SIEM in a single solution" ; agents: Windows, macOS, Linux, Solaris, HP UX, AIX |
| W2 | Wazuh free | https://wazuh.com/ | 1 | 2026-11-15 | "Wazuh is available at no cost and adopts an open-source approach to security" |
| W3 | Wazuh Cloud prices, trial, SOC 2 | https://wazuh.com/cloud/ | 1 | 2026-11-15 | "$571/month" (up to 100 agents) ; "$923/month" ; "$1467/month" ; "free 14-day trial" ; "Compliant with PCI DSS and SOC2." |
| W4 | Wazuh SSO, RBAC, API | https://documentation.wazuh.com/current/user-manual/user-administration/index.html | 1 | 2026-11-15 | "integrate Wazuh with different Identity Providers to implement Single Sign-On" ; roles mapped to the Wazuh server API |
| B1 | Bitdefender OS, console, trial, tests | https://www.bitdefender.com/en-us/business/products/gravityzone-business-security | 1 | 2026-11-15 | "the choice of cloud or on-premise management" ; "Best Protection and Best Performance" (AV-TEST 2023) ; "detected 100% of attack steps" (MITRE 2023) ; price "{PRICE_DISCOUNTED}" |
| H1 | Huntress prices, trial | https://www.huntress.com/pricing | 1 | 2026-11-15 | Managed EDR $8.99/month per endpoint ; Managed SIEM $4.00/month per data source ; 50-seat minimum for resellers and direct buyers ; "No confusing tiers, add-ons, or expensive bundles" |
| H2 | Huntress OS | https://www.huntress.com/platform/managed-edr | 1 | 2026-11-15 | "Native agents and native detections for Windows, macOS, and Linux" |
| S1 | Sophos tiers, trial, OS, SE Labs | https://www.sophos.com/en-us/products/endpoint-antivirus | 1 | 2026-11-15 | "free, no-obligation 30-day trial of Sophos Endpoint" ; "Sophos EDR is included in Sophos XDR" ; SE Labs link |
| S2 | Sophos pricing by quote | https://www.sophos.com/en-us/products/endpoint-antivirus/how-to-buy | 1 | 2026-11-15 | "Simple, per-user pricing with no hidden extras." ; "Request a free, no-obligation quote" |
| C1 | CrowdStrike Falcon prices, trial | https://www.crowdstrike.com/en-us/pricing/ | 1 | 2026-11-15 | Go $59.99, Pro $99.99, Enterprise $184.99 per device/yr ; Complete "Contact sales" ; "Try for 15 days" ; "No credit card required" ; Go limited to 100 devices |
| C2 | CrowdStrike compliance | https://www.crowdstrike.com/en-us/why-crowdstrike/crowdstrike-compliance-certification/ | 1 | 2026-11-15 | "provides Falcon platform customers with a SOC 2® report" ; "certified to the new ISO/IEC 27001:2022 standard" ; "FedRAMP® High authorization" |
| M1 | Defender for Endpoint OS, MITRE, suite price | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-endpoint | 1 | 2026-11-15 | "cross-platform coverage across Windows, Linux, macOS, iOS, Android, and IoT devices" ; "Microsoft delivered 100% protection in the 2024 MITRE ATT&CK evaluation." ; Defender Suite "$12.00 user/month, paid yearly" |
| M2 | Defender for Business price, trial, EDR | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-business | 1 | 2026-11-15 | "$3.00 per user/month, paid yearly" ; "Up to 300 users and up to five devices per user" ; one-month free trial ; "endpoint detection and response (EDR) with automatic attack disruption" |

## Failed fetches (do not cite)
sentinelone.com (3 URLs, HTTP 429); bitdefender business-security-buy and premium URLs (404); a Microsoft Defender for Endpoint pricing URL (404); threatdown.com/pricing (placeholder prices).

### Group b (refetched 2026-11-15)
| ID | Claim | URL | Date | Snippet |
|---|---|---|---|---|
| Hb1 | Trial = full paid product with SOC | https://www.huntress.com/pricing | 2026-11-15 | "Our free trials are the same fully featured version as our paid products, including 24/7 SOC support." |
| Hb2 | SOC included | https://www.huntress.com/pricing | 2026-11-15 | "24/7 SOC Management included at no additional cost." |
| Hb3 | SOC, Ransomware Canaries, Persistent Footholds | https://www.huntress.com/platform/managed-edr | 2026-11-15 | "A 24/7 AI-centric, human-led SOC monitors and actively protects your environment." ; canaries "monitors for early indication and detection of ransomware activity" ; footholds "identifies the abuse of legitimate applications and processes" |
| Sb1 | CryptoGuard, AAP, one agent, Endpoint in EDR | https://www.sophos.com/en-us/products/endpoint-antivirus | 2026-11-15 | "CryptoGuard monitors file contents for malicious encryption and blocks the offending process." ; "Sophos Endpoint is included in Sophos EDR." ; "protects Windows, macOS, and Linux endpoints and servers, all from one lightweight agent" |
| Sb2 | MDR | https://www.sophos.com/en-us/products/endpoint-antivirus | 2026-11-15 | "Sophos MDR provides 24/7 threat detection, expert-led threat hunting, and full-scale incident response." |
| Sb3 | Tiers by quote | https://www.sophos.com/en-us/products/endpoint-antivirus/how-to-buy | 2026-11-15 | "Simple, per-user pricing with no hidden extras." ; tiers Endpoint, EDR, XDR, MDR |
Note: INTEGRATIONS omitted for both; neither page names third-party integrations. No SSO/RBAC/SOC 2 found on refetch; scores unchanged.

## Group c (writer, refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| C3 | Falcon tier features, MDR, Go cap | https://www.crowdstrike.com/en-us/pricing/ | 1 | 2026-11-15 | Go lists "Endpoint Detection and Response (EDR)", Next-Gen Antivirus, Device Control ; Complete: "24/7 expert-led, AI-accelerated managed detection and response (MDR)" ; "Purchases of Falcon Go are limited to a maximum of 100 devices." |
| C4 | CrowdStrike compliance refetch | https://www.crowdstrike.com/en-us/why-crowdstrike/crowdstrike-compliance-certification/ | 1 | 2026-11-15 | "certified to the new ISO/IEC 27001:2022 standard" ; "The Falcon platform is authorized under the Federal Risk and Authorization Management Program" |
| M3 | Defender for Business features, bundles, integrations | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-business | 1 | 2026-11-15 | "AI-powered endpoint detection and response (EDR) with automatic attack disruption" ; "automated investigation and remediation capabilities" ; Business Premium "$22.00 user/month, paid yearly" includes Defender for Business plus Intune Plan 1 ; servers is an add-on ; Lighthouse view across customers |
| M4 | Defender for Endpoint ransomware disruption | https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-endpoint | 1 | 2026-11-15 | "Automatically disrupt ransomware cyberattacks by blocking lateral movement and remote encryption" |
Integrations: CrowdStrike omitted (none sourced). Microsoft: Intune, Microsoft 365 Business Premium, Lighthouse (Microsoft allowed). No score changes.

## Group a (writer refetch 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| Ea1 | ESET Inspect OS, on-prem/cloud, REST API (E3 reconfirmed); no named integrations | https://www.eset.com/us/business/solutions/xdr-extended-detection-and-response/ | 1 | 2026-11-15 | "ESET Inspect supports Windows, macOS, and Linux" ; "It can run via your own servers on-prem, or via a cloudbased installation" ; "tools such as SIEM, SOAR, ticketing tools" (INTEGRATIONS omitted) |
| Ea2 | ESET trial, MDR, SE Labs (E1 reconfirmed) | https://www.eset.com/us/business/ | 1 | 2026-11-15 | "No credit card required" ; "24/7 MDR by ESET security experts" ; "AAA award from SE Labs, with a Protection Score of 100%" |
| Ea3 | ESET Premium price (E2 reconfirmed) | https://www.eset.com/us/business/subscription-plans/ | 1 | 2026-11-15 | "$216.00" ; Core price not shown |
| Wa1 | Wazuh integrations | https://wazuh.com/platform/overview/ | 1 | 2026-11-15 | AWS, Microsoft Azure, GCP, Microsoft 365, Docker (GitHub also named: excluded, not used) |
| Wa2 | Wazuh Cloud tiers (W3 reconfirmed) | https://wazuh.com/cloud/ | 1 | 2026-11-15 | "Up to 100" "$571/month" ; 250 "$923/month" ; 500 "$1467/month" ; "free 14-day trial" ; "Compliant with PCI DSS and SOC2." |
| Wa3 | Wazuh SSO/RBAC (W4) and free (W2) reconfirmed | https://documentation.wazuh.com/current/user-manual/user-administration/index.html ; https://wazuh.com/ | 1 | 2026-11-15 | "integrate Wazuh with different Identity Providers to implement Single Sign-On" ; "Wazuh is available at no cost" |
| Ba1 | Bitdefender tests, console, integrations (B1 reconfirmed) | https://www.bitdefender.com/en-us/business/products/gravityzone-business-security | 1 | 2026-11-15 | "AV-TEST Award 2023 for Best Protection and Best Performance" ; "detected 100% of attack steps in the 2023 MITRE Engenuity ATT&CK Evaluations" ; "Most #1 Placements in AV-Comparatives Enterprise Tests" ; "Office365, Gmail, Exchange" ; Microsoft Hyper-V (VMware named: Broadcom excluded, not used) ; "{PRICE_DISCOUNTED}" |

No score changes: refetch found no new SSO, RBAC, API, SOC 2 or ISO for ESET or Bitdefender.
