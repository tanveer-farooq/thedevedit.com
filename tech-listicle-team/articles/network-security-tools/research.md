# Research: Network security tools
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15)

## Inputs
- slug: network-security-tools · url: https://thedevedit.com/network-security-tools/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: network security tools
- secondary_keywords (proposed): best network security tools, zero trust network access tools, open source firewall, network vulnerability scanner
- target_audience (proposed): security and IT teams at startups and mid-size companies replacing a legacy VPN, choosing a firewall or adding network vulnerability scanning.
- search_intent: commercial investigation (kept). Author: TheDevEdit Editorial Team. test_data: none (docs-based).

## Search intent and SERP notes
Ahrefs not used (plan access needed). Expected format: ranked list mixing firewalls, ZTNA/VPN replacements and scanners; comparison table; FAQ ("what are network security tools", "firewall vs ZTNA", "free options"). Gap: few ranking pages state prices, and many lead with excluded vendors.

## Methodology
- Inclusion: a product whose main job is protecting, controlling access to or scanning a network; current official docs or pricing readable today; not on excluded-vendors.md (parents checked).
- Evaluation: official product, pricing and security pages fetched 2026-11-15. No hands-on testing.
- Order: weighted score, highest first; ties go to the unrounded total, then admin, then alphabetical. Rounding half up to one decimal.
- A missing element means we did not find it on the pages fetched today, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| NetBird | Not listed | Ranked #1 |
| Tailscale | Not listed (its security page names GitHub as an IdP: never repeat that name) | Ranked #2 |
| pfSense (Netgate) | Not listed | Ranked #3 |
| Twingate | Not listed | Ranked #4 |
| OPNsense (Deciso) | Not listed (ET rules come from Proofpoint, not listed) | Ranked #5 |
| Zscaler (ZPA) | Not listed | Ranked #6 |
| Tenable Nessus | Not listed | Ranked #7 |
| Cloudflare One | Cloudflare listed; brief says drop | Excluded |
| Akamai Guardicore | Akamai listed | Excluded |
| SolarWinds, ManageEngine (Zoho Corp), Site24x7 | Listed | Excluded |
| IBM QRadar, Broadcom/Symantec, Elastic Security, Teleport, Intruder, Aqua, Wiz, SafeLine WAF, Exabeam, Logpoint, Red Hat, Sumo Logic | Listed (or parent listed) | Excluded |
| NordLayer | Nord Security also owns NordPass (listed); left out per "when unsure" rule | Excluded (uncertain) |
| Palo Alto Networks, Fortinet FortiGate, Check Point, Cisco Secure Firewall | Not listed | Missed: no published prices; Zscaler kept as the one enterprise SSE pick |
| Wireshark, Zeek, Suricata, Nmap, Snort | Not listed (Snort is Cisco, not listed) | Missed: free analysis utilities with no plans or admin layer to score on the same rubric |
| Rapid7 InsightVM, Darktrace, Vectra AI, ExtraHop | Not listed | Missed: sales-only pricing; lower priority than scored picks |

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Network protection coverage | 30% | Access policy or filtering rules, encrypted remote access (VPN or ZTNA), threat detection or prevention (IDS/IPS, inline inspection, DNS filtering or vulnerability scanning), segmentation, device posture checks. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Vendor-managed cloud, self-hosted (bare metal, VM or own servers), hardware appliance or cloud marketplace image. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier plus a paid entry plan at $10 per user a month or less, or $200 a year per instance or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10: minus 2 if no paid price is published, minus 1 for a sales-only top tier, minus 1 for conflicting figures on the pricing page. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, IdP user provisioning (SCIM or group sync), admin audit logs, traffic or flow logs, SOC 2 or ISO 27001 stated (floor 5). |

## Score sheet
| Tool | Coverage | Deploy | Free/entry | Clarity | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| NetBird | 8 | 8 | 10 | 9 | 10 | 8.95 | 9.0 |
| Tailscale | 8 | 6 | 10 | 9 | 10 | 8.65 | 8.7 |
| pfSense | 8 | 10 | 10 | 10 | 5 | 8.15 | 8.2 |
| Twingate | 8 | 6 | 10 | 8 | 8 | 8.00 | 8.0 |
| OPNsense | 8 | 6 | 10 | 10 | 5 | 7.55 | 7.6 |
| Zscaler | 9 | 6 | 6 | 7 | 5 | 6.85 | 6.9 |
| Tenable Nessus | 6 | 6 | 6 | 9 | 5 | 6.20 | 6.2 |

Reasoning:
- **NetBird.** Coverage 8: granular access policies, WireGuard remote access, device posture checks (N1, N2); no threat detection or segmentation found. Deploy 8: cloud + self-hosted (N1, N2). Free/entry 10: Free plan, Team €6/user/mo (N1). Clarity 9: Enterprise "Contact us" (-1). Admin 10: enterprise IdP SSO, IdP group provisioning, audit events, traffic events (N1), ISO 27001 (N2).
- **Tailscale.** Coverage 8: ACLs (user-to-device rules count as policy and segmentation), encrypted access (TS2); no detection found, posture not on fetched pages. Deploy 6: Tailscale-run coordination server only (TS2). Free/entry 10: Personal $0, Standard $8 (TS1). Clarity 9: Enterprise custom (-1). Admin 10: SSO IdPs and SOC 2 Type II (TS2), SCIM on paid plans, configuration audit logs, network flow logs on Premium (TS1).
- **pfSense.** Coverage 8: firewall, VPN, attack prevention (PF1); no segmentation or posture found. Deploy 10: appliance, bare metal/VM, AWS/Azure marketplaces (PF1). Free/entry 10: CE no charge, TAC Lite $129/yr (PF1). Clarity 10. Admin 5 (floor): none of the five found on fetched pages.
- **Twingate.** Coverage 8: ZTNA remote access, posture checks, DNS filtering add-on (TW1); policy and segmentation wording not on the fetched page. Deploy 6: cloud service (connector self-hosting not verified; security page 404). Free/entry 10: Starter free, Teams $5 (TW1). Clarity 8: Enterprise sales-only, conflicting per-user figures in the comparison table (-2). Admin 8: SSO, IdP provisioning, admin audit logs (TW1); no flow logs, SOC 2 not verified.
- **OPNsense.** Coverage 8: stateful firewall, IPsec/OpenVPN, Suricata IPS (OP1). Deploy 6: self-installed, including an OVA image (OP1, OP2); no appliance or cloud listing on fetched pages. Free/entry 10: open source, Business €149/yr (OP2). Clarity 10. Admin 5 (floor).
- **Zscaler.** Coverage 9: access policies, ZPA private app access, full inline inspection, AI app segmentation (Z2); posture not on page. Deploy 6: cloud. Free/entry 6: no free tier, no price. Clarity 7: no prices (-2), demo-only top path (-1) (Z1). Admin 5 (floor): compliance resource linked but not named on fetched pages.
- **Tenable Nessus.** Coverage 6: vulnerability scanning only (NS2). Deploy 6: self-deployed scanner (NS1, NS2). Free/entry 6: trials only, Pro $4,790/yr (NS1). Clarity 9: conflicting Tenable VM figures, $3,700 vs $3,500 (-1). Admin 5 (floor).

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| N1 | NetBird plans, SSO, logs, posture | https://netbird.io/pricing | 1 | 2026-11-15 | Free €0 for up to 5 users and 100 machines; Team €6; Business €12; "SSO & MFA with enterprise IdP"; "Audit events logging"; "Connection traffic events logging"; "Device posture checks" |
| N2 | NetBird open source, WireGuard, ISO 27001 | https://netbird.io/ | 1 | 2026-11-15 | "distributed under a permissive BSD-3 license and can be self-hosted on your servers"; "peer-to-peer WireGuard®-based network"; lists GDPR, ISO 27001, DORA |
| TS1 | Tailscale plans and logs | https://tailscale.com/pricing | 1 | 2026-11-15 | Personal $0 "Free forever"; Standard $8 and Premium $18 "Per user, per month"; "All plans get access to Webhooks and Configuration audit logs!"; "Premium and higher plans can now access network flow logs" |
| TS2 | Tailscale SOC 2, SSO, ACLs | https://tailscale.com/security | 1 | 2026-11-15 | "Tailscale has completed a SOC 2 Type II certification."; "ACLs allow you to define which users can connect to which devices in your network." |
| PF1 | pfSense editions, prices, deployment | https://www.netgate.com/pfsense-plus-software/software-types | 1 | 2026-11-15 | CE "No Charge"; TAC Lite "$129/yr", TAC Pro "$399/yr", TAC Ent "$799/yr"; "Select from AWS/Azure Marketplace" |
| TW1 | Twingate plans and features | https://www.twingate.com/pricing | 1 | 2026-11-15 | Starter free up to 5 users; Teams "$5" per user; Business "$10"; "SSO via Okta, Entra ID, and more"; "Native device posture checks"; "DNS filtering*" add-on; "Admin audit logs" |
| OP1 | OPNsense open source, IPS, VPN | https://opnsense.org/ | 1 | 2026-11-15 | "an open source, feature rich firewall and routing platform"; Suricata IPS; "Integrated support for IPsec (including route based), OpenVPN" |
| OP2 | OPNsense Business Edition price | https://shop.opnsense.com/product/opnsense-business-edition/ | 1 | 2026-11-15 | "€149,00 / year"; license valid for one installation |
| Z1 | Zscaler pricing page lists no prices | https://www.zscaler.com/pricing-and-plans | 1 | 2026-11-15 | "Simple subscription pricing, set up in minutes"; call to action links to a demo request |
| Z2 | ZPA capabilities | https://www.zscaler.com/products-and-solutions/zscaler-private-access | 1 | 2026-11-15 | "Inspect all traffic and content from start to finish in a cloud native proxy architecture"; "AI-generated recommendations on app segments and policies" |
| NS1 | Nessus prices | https://www.tenable.com/buy | 1 | 2026-11-15 | Nessus Professional $4,790 for 1 year; Nessus Expert $6,790 |
| NS2 | Nessus coverage | https://www.tenable.com/products/nessus | 1 | 2026-11-15 | "117 K+" CVEs, "319 K+" plugins; "Configuration, compliance, and security audits" |

## Group c (writer, refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| Z1c | Zscaler pricing page has no prices | https://www.zscaler.com/pricing-and-plans | 1 | 2026-11-15 | "Simple subscription pricing, set up in minutes"; Essentials Platform and Zscaler Platform bundles, no figures; "Take the next step" |
| Z2c | ZPA VPN replacement, brokering, inspection, segmentation | https://www.zscaler.com/products-and-solutions/zscaler-private-access | 1 | 2026-11-15 | "ZPA can replace legacy tools like VPNs and VDI in just hours."; "ZPA brokers direct, one-to-one connections between authorized users and specific apps."; "Inspect all traffic and content from start to finish in a cloud native proxy architecture"; "user-to-app and app-to-app segmentation". No integrations named. |
| NS1c | Nessus prices and trials | https://www.tenable.com/buy | 1 | 2026-11-15 | Professional "1 year license / $4,790"; Expert "1 year license / $6,790"; "Unlimited vulnerability scanning"; Expert adds "Web app scanning" and "External attack surface discovery scanning"; free trial form; no free edition |
| NS2c | Nessus coverage and deployment | https://www.tenable.com/products/nessus | 1 | 2026-11-15 | "117 K+" CVEs; "319 K+" plugins; "100 +" new plugins weekly; "Configuration, compliance, and security audits"; "You can deploy Nessus on a variety of platforms, including Raspberry Pi." No third-party integrations named. |

## Group b (writer, refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| TW1b | Twingate plans, SSO, posture, provisioning, audit logs, DNS add-on | https://www.twingate.com/pricing | 1 | 2026-11-15 | Starter "Free" "Up to 5 users"; Teams "$5"; Business "$10"; Enterprise "Custom"; Teams "SSO via Google Workspace"; "Native device posture checks"; "User provisioning & management via IdP"; "Audit logs for changes to Admin Console."; "DNS filtering*" "Available as add-on"; no SOC 2 on page |
| TW2b | Twingate identity integrations | https://www.twingate.com/pricing | 1 | 2026-11-15 | Comparison table lists Okta, Microsoft Entra ID (SCIM) and Google Workspace (JumpCloud also listed; excluded, not named). /docs/integrations returned 404 |
| OP1b | OPNsense IPS, VPN, NetFlow | https://opnsense.org/ | 1 | 2026-11-15 | "an open source, feature rich firewall and routing platform"; "advanced inline intrusion prevention using Suricata"; "Integrated support for IPsec (including route based), OpenVPN"; "Your favorite NetFlow analyzer shows most active users, interfaces, ports, and applications." |
| OP2b | OPNsense Business Edition | https://shop.opnsense.com/product/opnsense-business-edition/ | 1 | 2026-11-15 | "€149,00 / year"; "This license is valid for only one installation."; adds OVA image, GeoIP, OPNcentral plugin |

## Group a (reviews-a.md, refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| A1 | NetBird Team SSO, SCIM, audit logs; Business posture and traffic logs | https://netbird.io/pricing | 1 | 2026-11-15 | "SSO & MFA with enterprise IdP IdP provisioning (SCIM) Audit events logging"; "Device posture checks Connection traffic events logging" |
| A2 | NetBird SIEM streaming, WireGuard, BSD-3 | https://netbird.io/ | 1 | 2026-11-15 | "Stream events to SIEM platforms in real-time"; "peer-to-peer WireGuard®-based network"; "permissive BSD-3 license" |
| A3 | NetBird IdP integrations | https://docs.netbird.io/selfhosted/identity-providers | 1 | 2026-11-15 | Okta, Microsoft Entra ID, Google Workspace, Keycloak, Authentik, Zitadel (JumpCloud listed but excluded, omitted) |
| A4 | Tailscale ACL scope | https://tailscale.com/security | 1 | 2026-11-15 | "ACLs allow you to define what users, groups, IP addresses, CIDRs, hosts, and tags can connect to each other" |
| A5 | Tailscale Personal up to 6 users | https://tailscale.com/pricing | 1 | 2026-11-15 | "$0 for up to 6 users"; "Free forever" |
| A6 | Tailscale integrations | https://tailscale.com/integrations | 1 | 2026-11-15 | Okta, Microsoft Entra ID, Google Workspace, CrowdStrike, Jamf, Intune, Kubernetes, Terraform, Datadog, Splunk (JumpCloud excluded; GitHub not named) |
| A7 | pfSense deployment forms and prices | https://www.netgate.com/pfsense-plus-software/software-types | 1 | 2026-11-15 | "Available as appliance, bare metal / virtual machine software, and cloud software"; "Select from AWS/Azure Marketplace"; "No Charge"; "$129/yr" |
