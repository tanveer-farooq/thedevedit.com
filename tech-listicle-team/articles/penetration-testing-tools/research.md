# Research: Penetration testing tools
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15 with WebFetch)

## Inputs
- slug: penetration-testing-tools · url: https://thedevedit.com/penetration-testing-tools/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: penetration testing tools
- secondary_keywords (proposed): best penetration testing tools, pentesting tools, web application penetration testing tools, open source penetration testing tools. Not volume-checked (Ahrefs plan limits).
- target_audience (proposed): security engineers, pentesters and AppSec leads at software companies choosing proxies, scanners and exploitation tools.
- search_intent: commercial investigation (kept). Searchers expect a ranked list mixing free/open source tools and paid editions, with prices.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team (house byline).

## Search intent and SERP notes
Typical ranking pages list Burp Suite, Metasploit, Nmap, ZAP, Nessus, Wireshark and Kali, plus vendor-written picks. Many name vendors on our exclusion list (Intruder, Invicti/Acunetix, Astra, Aikido, XBOW, Snyk). Few score team controls (SSO, RBAC, audit) or pricing clarity the same way for every tool.

## Methodology
- Inclusion: a tool whose main job is offensive security testing (proxy, scanner, exploitation, discovery); official product or docs page readable today; a free edition or a readable plan page; not on excluded-vendors.md (parents checked).
- Evaluation: official product, pricing and docs pages fetched 2026-11-15. No hands-on testing.
- Order: weighted score, highest first; ties go to the unrounded total, then team controls, then alphabetical. Rounding: unrounded to one decimal, half up.
- A missing element means we did not find it on the vendor pages fetched today, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Owner / parent | Excluded-vendor check | Result |
|---|---|---|---|
| Burp Suite | PortSwigger | Not listed | #1 |
| ZAP | ZAP Dev Team; site says "ZAP by Checkmarx" | Checkmarx not listed | #2 |
| ProjectDiscovery (Nuclei) | ProjectDiscovery | Not listed | #3 |
| Nmap | Nmap project | Not listed | #4 |
| Nessus | Tenable | Not listed | #5 |
| Caido | Caido | Not listed (Amazon Bedrock on its page: AWS allowed) | #6 |
| Metasploit | Rapid7 | Not listed | #7 |
| Pentera | Pentera | Not listed | Missed: no price or free edition on pentera.io; demo only |
| Horizon3.ai NodeZero | Horizon3.ai | Not listed | Missed: horizon3.ai/nodezero/ returned 403 |
| Cobalt | Cobalt | Not listed | Missed: pentest service, not a tool; tiers quote-only |
| Kali Linux | OffSec | Not listed | Missed: a distribution that bundles tools, not one tool |
| Wireshark | Wireshark Foundation | Not listed | Missed: packet analyzer, outside inclusion rule |
| Intruder, Invicti (Acunetix, Netsparker), Astra Security, Aikido, XBOW, Snyk, Semgrep, Contrast Security, Wiz, ZeroPath, Akamai, Cloudflare | - | Listed | Excluded |

Integration warning: Burp Suite DAST's CI list names GitHub Actions and CircleCI (both excluded). Name only Jenkins, GitLab CI, Azure DevOps, Bitbucket Pipelines, TeamCity, Jira, Okta, Microsoft Entra ID. ZAP images are also on GHCR: say Docker Hub only. Never link github.com.

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Testing coverage | 30% | Web app testing, API testing, network and host discovery, vulnerability scanning with known-CVE checks, exploitation. 10 = all five, minus 1 each missing. |
| Automation | 15% | Headless/CLI or container runs, CI/CD or file-based pipeline config, an API. 10 = all three, 8 = two, 6 = one, 4 = none found. |
| Free and entry access | 20% | 10 = free edition plus a paid plan published at $5,000/yr or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published price for the entry paid edition. A tool with no paid edition scores 10. |
| Team and admin controls | 20% | From 10, minus 1 each missing: SSO, RBAC, audit trail, self-hosted option, compliance checks or reporting (floor 4). |

## Score sheet
| Tool | Coverage | Automation | Free/entry | Clarity | Team | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Burp Suite | 7 | 8 | 10 | 9 | 9 | 8.45 | 8.5 |
| ZAP | 7 | 8 | 8 | 10 | 6 | 7.60 | 7.6 |
| ProjectDiscovery | 8 | 6 | 10 | 9 | 8 | 8.25 | 8.3 |
| Nmap | 6 | 6 | 8 | 10 | 6 | 7.00 | 7.0 |
| Nessus | 6 | 4 | 10 | 10 | 7 | 7.30 | 7.3 |
| Caido | 6 | 6 | 8 | 8 | 5 | 6.50 | 6.5 |
| Metasploit | 6 | 4 | 8 | 8 | 6 | 6.40 | 6.4 |

## Per-criterion reasoning
- **Burp Suite.** Coverage 7: web scanner (B2), API scanning of OpenAPI/Postman/SOAP/GraphQL (B4); no network discovery or exploitation framework found. Automation 8: CI step + GraphQL API (B4); no headless CLI on pages fetched. Free/entry 10: Community Edition (B1) + Pro "$499" (B1). Clarity 9: DAST sales-only (B3). Team 9: SAML SSO, RBAC, audit trails, self-hosted (B3); no compliance reporting found.
- **ZAP.** Coverage 7: web app scanner (Z1), API scan for OpenAPI/GraphQL (Z3); no CVE checks, discovery or exploitation found. Automation 8: Docker images + YAML Automation Framework (Z2, Z4); no API on pages fetched. Free/entry 8: free, no paid plan. Clarity 10: no paid edition. Team 6: self-hosted only.
- **ProjectDiscovery.** Coverage 6: Nuclei vulnerability scanning (PD3) only. Automation 4: none found on pages fetched. Free/entry 10: Free $0 + Pay as you go $200/seat/month, $2,100 to $8,400/seat/yr annual (PD1). Clarity 9: Enterprise "Custom". Team 7: SSO/SAML, on-prem (PD2); no RBAC, audit or compliance found.
- **Nmap.** Coverage 6: network discovery (N1). Automation 6: command-line tool (N2). Free/entry 8. Clarity 10. Team 6: self-hosted only.
- **Nessus.** Coverage 6: CVE checks, 117K+ CVEs (T1). Automation 4: none found. Free/entry 8: Essentials free but non-commercial, 5 IPs (T3); Professional $4,790/yr (T2). Clarity 10: Professional and Expert prices published. Team 7: self-hosted (T4), compliance audits (T1); no SSO, RBAC or audit trail found.
- **Caido.** Coverage 6: web proxy with HTTPQL filtering (C1). Automation 6: workflows (C1). Free/entry 8: Basic free, no paid price shown. Clarity 8: Individual/Team no price, Enterprise custom. Team 5: none of the five found.
- **Metasploit.** Coverage 6: exploitation, 4,000+ exploit modules (M2). Automation 4: none on pages fetched. Free/entry 8: Framework free (M1), Pro contact sales. Clarity 8: Pro sales-only with no price. Team 6: Framework download (self-hosted).

## Filters
- Free tier: all 7 have a free edition (Nessus Essentials non-commercial) → does not split; dropped.
- Self-hosted option: yes for 6, not documented for Caido → splits.
- Business plan with SSO: Burp Suite (DAST) and ProjectDiscovery (Enterprise) yes; others not documented → splits.

## Claim table (all fetched 2026-11-15)
| ID | URL | Quote |
|---|---|---|
| B1 | https://portswigger.net/burp/pro | "BUY - $499" (period not stated on that page); Community: "The best manual tools to start web security testing." |
| B2 | https://portswigger.net/burp/pro | "Burp Suite's web vulnerability scanner"; "Burp Suite's thriving BApp store"; Intruder named |
| B3 | https://portswigger.net/burp/enterprise | "runs as managed Cloud, or self-hosted on your own infrastructure"; "SAML SSO into your identity provider"; "Role-based access control"; audit trails; pricing via contact form |
| B4 | https://portswigger.net/burp/enterprise | "Plug Burp Suite DAST into your CI as a step"; "A comprehensive GraphQL API"; scans Postman Collections, OpenAPI, SOAP, GraphQL; Jenkins, GitLab CI, Azure DevOps, Bitbucket Pipelines, TeamCity; Jira; Okta, Microsoft Entra ID |
| Z1 | https://www.zaproxy.org/ | "ZAP by Checkmarx"; "an independent Open Source project"; "Free and open source"; "The world's most widely used web app scanner"; ZAP Marketplace |
| Z2 | https://www.zaproxy.org/docs/docker/about/ | "Docker image with Zed Attack Proxy preinstalled." |
| Z3 | https://www.zaproxy.org/docs/docker/about/ | API scan "performs an active scan against APIs defined by OpenAPI, or GraphQL" |
| Z4 | https://www.zaproxy.org/docs/docker/about/ | "The Automation Framework allows you to control ZAP via a single YAML file." |
| PD1 | https://projectdiscovery.io/pricing | Free "$0", "Free for everyone"; Pay as you go "$200" "per seat / month"; Enterprise "Custom" |
| PD2 | https://projectdiscovery.io/pricing | Enterprise: "SSO / SAML"; "On-prem or dedicated VPC deployment"; "Bring your own key (BYOK)" |
| PD3 | https://projectdiscovery.io/pricing | "Built by the team behind" nuclei (Open Source section) |
| N1 | https://nmap.org/ | "free and open source utility for network discovery and security auditing" |
| N2 | https://nmap.org/ | "Nmap runs on all major computer operating systems"; Zenmap "an advanced GUI and results viewer"; Nmap Scripting Engine named |
| T1 | https://www.tenable.com/products/nessus | "117 K+" CVEs; "319 K+" plugins; "100 +" new plugins weekly; "Configuration, compliance, and security audits" |
| T2 | https://www.tenable.com/products/nessus | Professional "1 Year $4,790"; Expert "1 Year $6,790" |
| T3 | https://www.tenable.com/products/nessus/nessus-essentials | "free for hobbyists, students, and other non-commercial users"; "you can scan up to 5 IPs" |
| T4 | https://www.tenable.com/products/nessus | "You can deploy Nessus on a variety of platforms, including Raspberry Pi." |
| C1 | https://caido.io/pricing | Basic "FREE", "Free forever", 2 projects, 7 workflows, HTTPQL; Team "per seat", "Shared instances"; Enterprise "Custom pricing", "Unlimited users"; Amazon Bedrock integration |
| M1 | https://www.rapid7.com/products/metasploit/download/ | Framework: "Free Penetration Testing Tool"; Pro: "Contact Sales" |
| M2 | https://www.rapid7.com/products/metasploit/ | "over 4,000 exploit modules"; "phishing and USB drop campaign wizards"; "post-exploitation modules"; "Integrate Metasploit with InsightVM" |

Not loaded today: portswigger.net/burp/pricing (404), horizon3.ai/nodezero/ (403). No claims from them.

## Group b (refetched 2026-11-15)
| ID | Source | Quote |
|---|---|---|
| N3 | https://nmap.org/ | "official binary packages are available for Linux, Windows, and Mac OS X"; Ncat, Nping, Ndiff ("a utility for comparing scan results"); Nmap Public Source License |
| T5 | https://www.tenable.com/products/nessus | refetched T1, T2, T4 today, unchanged; no integrations or API named |
| T6 | https://www.tenable.com/products/nessus/nessus-essentials | refetched T3 unchanged; Essentials Plus $199/yr, 20 IPs for verified students and instructors |

## Group c (writer, refetched 2026-11-15)
| ID | URL | Quote |
|---|---|---|
| C1 | https://caido.io/pricing | Basic "FREE" "Free forever" "2 projects and 7 workflows" "HTTPQL filtering" "All core HTTP tools"; "Install it on as many devices as you like" |
| C2 | https://caido.io/pricing | Individual "Unlimited projects Unlimited workflows Unlimited plugins AI Assistant Project backups"; Team "per seat" "Shared instances" "Reassignable licenses" "Custom AI providers" "Amazon Bedrock Integration"; Enterprise "Custom pricing" "Unlimited users" "Purchase orders" |
| M1 | https://www.rapid7.com/products/metasploit/download/ | "Free Penetration Testing Tool"; "Metasploit Pro ... Contact Sales"; "Metasploit Framework For developers and security researches" |
| M2 | https://www.rapid7.com/products/metasploit/ | "over 4,000 exp[loit modules]"; "phishing and USB drop campaign wizards"; "post-exploitation modules to dive further into a network after an initial breach"; "Integrate Metasploit with InsightVM"; "Automatically correlate the right exploits to the right vulnerabilities—just import your assets" |
Exclusion check: Caido, Rapid7, InsightVM, Amazon Bedrock (AWS allowed) not in excluded-vendors.md.

## Group a (writer, all re-fetched 2026-11-15 with WebFetch)
| ID | URL | Quote |
|---|---|---|
| A-B1 | https://portswigger.net/burp/pro | "BUY - $499" (no billing period stated); Community "The best manual tools to start web security testing."; "Burp Suite's web vulnerability scanner"; "thriving BApp store", "user-created extensions" |
| A-B2 | https://portswigger.net/burp/enterprise | "runs as managed Cloud, or self-hosted on your own infrastructure"; "SAML SSO into your identity provider."; "Role-based access control."; "Audit trails on every scan and every issue change."; "Plug Burp Suite DAST into your CI as a step."; "A comprehensive GraphQL API."; "Scan APIs defined by Postman Collections, OpenAPI, SOAP, and GraphQL." |
| A-B3 | https://portswigger.net/burp/enterprise | Integrations used: Jenkins, GitLab CI, Azure DevOps, Bitbucket Pipelines, Jira, ServiceNow, Okta, Microsoft Entra ID, HashiCorp Vault. Omitted as excluded: GitHub Actions, GitHub Issues, CircleCI, TeamCity (JetBrains) |
| A-Z1 | https://www.zaproxy.org/ | "ZAP by Checkmarx"; "Free and open source"; "The world's most widely used web app scanner"; "ZAP marketplace contains add-ons that have been contributed by the community." |
| A-Z2 | https://www.zaproxy.org/docs/docker/about/ | "Docker image with Zed Attack Proxy preinstalled."; "performs an active scan against APIs defined by OpenAPI, or GraphQL"; "allows you to control ZAP via a single YAML file."; Docker Hub named (GHCR not used) |
| A-PD1 | https://projectdiscovery.io/pricing | Free "$0", "Free for everyone", "Limited one-time usage"; Pay as you go "$200" "per seat / month", "Billed yearly", "Up to 5 seats", "Shared memory"; Enterprise "Custom", "SSO / SAML", "On-prem or dedicated VPC deployment", "Bring your own key (BYOK)"; "Built by the team behind" nuclei, subfinder, httpx, "20+ open-source tools"; "routes them to Jira and Slack" |
