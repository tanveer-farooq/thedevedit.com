# Research: DAST tools
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15)

## Inputs
- slug: dast-tools · url: https://thedevedit.com/dast-tools/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: dast tools
- secondary_keywords (proposed): best dast tools, dynamic application security testing tools, dast scanner, api security testing tools. Reason: searchers compare scanners for running web apps and APIs.
- target_audience (proposed): AppSec engineers, security leads and DevSecOps teams choosing a scanner for running web apps and APIs.
- search_intent: commercial investigation (kept). Expected: ranked list, pricing, free and open source split, API and CI coverage, FAQ on DAST vs SAST.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team (house byline).

## Search intent and SERP notes
Ahrefs not used (plan access needed beyond demo keywords). Ranking pages for this term are dominated by excluded vendors (Invicti, Acunetix, Snyk, Intruder, Astra, Aikido), so a list scored only on vendors' own pages fills a real gap.

## Methodology
- Inclusion: a product whose main job is dynamic scanning of running web apps or APIs; public docs; a published price or free edition readable today; not on excluded-vendors.md (parents checked).
- Evaluation: official product and pricing pages fetched 2026-11-15. No hands-on testing.
- Order: weighted score, highest first; ties at one decimal go to the unrounded total, then admin and compliance, then alphabetical. Rounding: unrounded total to one decimal, half up.
- A missing element means we did not find it on the pages we fetched, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| Burp Suite (PortSwigger) | Not listed | Ranked #1 |
| Pentest-Tools.com | Not listed | Ranked #2 |
| Beagle Security | Not listed | Ranked #3 |
| Detectify | Not listed | Ranked #4 |
| ZAP (site branded "ZAP by Checkmarx") | ZAP and Checkmarx not listed. Do not link its GitHub repo (GitHub excluded) | Ranked #5 |
| Rapid7 InsightAppSec | Not listed | Ranked #6 |
| Tenable Web App Scanning | Not listed | Ranked #7 |
| Qualys WAS / TotalAppSec | Not listed | Missed: no price on page ("contact Qualys or request a quote") |
| Bright Security | Not listed | Missed: brightsec.com/pricing/ returned 404; homepage has no price, demo only |
| Escape | Not listed | Missed: "Talk to our team about scoping pricing to your environment" |
| StackHawk | Not listed | Missed: pricing page now sells "Wingman", an agent-loop product; DAST scope unclear today |
| HCL AppScan, Veracode DAST, Black Duck | Not listed | Not fetched; left off the page |
| Invicti, Acunetix (Invicti) | Listed | Excluded |
| Probely (acquired by Snyk) | Snyk listed | Excluded |
| Intruder, Astra Security, Aikido, Snyk, SmartBear, Contrast Security, Wiz, XBOW, ZeroPath, Akamai, Cloudflare, IBM | All listed | Excluded |

Integration names seen today. Allowed: Jenkins, GitLab CI, Azure DevOps, Bitbucket Pipelines, TeamCity, Bamboo, Okta, Ping Identity, OneLogin, Microsoft Entra ID, HashiCorp Vault, AWS Secrets Manager, Jira, Azure Boards, Slack, Microsoft Teams, Vanta, Postman, ServiceNow, Zapier. Not allowed (never name): GitHub / GitHub Actions, CircleCI, Oracle (Burp DB option).

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Scan coverage | 30% | Authenticated scanning, API spec import (OpenAPI or Postman), GraphQL testing, CI/CD integration, scheduled scans. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud, self-hosted, scanning of internal apps (on-prem engine, agent or VPN). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier or free edition plus a paid plan from $200/mo (or $2,400/yr) or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-ons not priced, ambiguous or conflicting figures. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit trail, two-factor login, data residency choice (floor 5). |

## Score sheet
| Tool | Coverage | Deploy | Free/entry | Clarity | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Burp Suite | 10 | 10 | 10 | 8 | 8 | 9.20 | 9.2 |
| Pentest-Tools.com | 10 | 8 | 10 | 9 | 8 | 9.05 | 9.1 |
| Beagle Security | 8 | 6 | 10 | 9 | 6 | 7.65 | 7.7 |
| Detectify | 8 | 8 | 8 | 9 | 6 | 7.65 | 7.7 |
| ZAP | 7 | 8 | 8 | 10 | 5 | 7.25 | 7.3 |
| Rapid7 InsightAppSec | 6 | 8 | 8 | 9 | 5 | 6.80 | 6.8 |
| Tenable Web App Scanning | 6 | 8 | 6 | 9 | 6 | 6.75 | 6.8 |

Ties: Beagle and Detectify are equal unrounded and on admin, so alphabetical puts Beagle first. Rapid7 beats Tenable on the unrounded total.

Reasoning:
- **Burp Suite.** Coverage 10: Postman, OpenAPI, SOAP WSDL, GraphQL; Basic, Bearer, API key and OAuth 2.0 auth; CI with merge gating; scheduled scans (B3). Deploy 10: managed cloud, self-hosted (installers, Helm), air-gapped (B3). Free/entry 10: Community free (B1), Pro $499 (B2). Clarity 8: DAST has no price on page (-1); the $499 term is not stated (-1). Admin 8: SAML SSO, RBAC, audit trails (B3); 2FA and residency not found.
- **Pentest-Tools.com.** Coverage 10: session auth, OpenAPI fuzzing, GraphQL endpoint discovery, CI/CD via REST API, scheduling (PT2). Deploy 8: cloud + VPN Agent (PT2); no self-host. Free/entry 10: Free Edition, AppScan from $140/mo (PT1). Clarity 9: custom pricing tier (-1). Admin 8: 2FA, user login history, US or EU hosting (PT1); SSO and RBAC not found.
- **Beagle Security.** Coverage 8: API testing, GraphQL, CI/CD, scheduling (BE1, BE2); authenticated scanning and spec import not confirmed. Deploy 6: cloud; Cosmog private tunnel not described. Free/entry 10: Free plan, Essential $99/mo (BE1). Clarity 9: Enterprise sales-only (-1). Admin 6: SSO (Enterprise) only.
- **Detectify.** Coverage 8: REST and GraphQL, internal CI/CD scanning via agents, continuous monitoring (D1); auth and spec import not found. Deploy 8: cloud + local network agents. Free/entry 8: Starter €0; Standard €2,500/yr is above the threshold. Clarity 9: API scanning "Additional cost per target", not priced (-1). Admin 6: SSO only; "advanced access controls" too vague to count as RBAC.
- **ZAP.** Coverage 7: OpenAPI import (Z3), CI via Docker packaged scans and automation framework (Z2); auth, GraphQL and scheduling not found on fetched pages. Deploy 8: self-hosted, runs inside your network. Free/entry 8: free, no paid plan. Clarity 10. Admin 5 (floor).
- **Rapid7 InsightAppSec.** Coverage 6: scheduling (R2); APIs only generic, CI not named. Deploy 8: cloud + on-prem scan engines (R1). Free/entry 8: no free trial on page; $175/mo per app billed annually. Clarity 9: packages by quote (-1). Admin 5 (floor).
- **Tenable WAS.** Coverage 6: recurring scans (T2). Deploy 8: SaaS or on-prem (T2). Free/entry 6: trial only; 5 FQDNs above threshold. Clarity 9: two conflicting figures (-1). Admin 6: RBAC (T2).

## Claim table (fetched 2026-11-15)
| ID | URL | Quote / fact |
|---|---|---|
| B1 | https://portswigger.net/burp | Community "Free, no license needed"; Professional "Free trial available"; Burp Suite DAST "Enterprise plans" |
| B2 | https://portswigger.net/burp/pro | "BUY NOW - $499"; "Try Burp Suite Professional for free"; BApp store "250+ authors"; Bambdas and BChecks |
| B3 | https://portswigger.net/burp/dast | Cloud or self-hosted (installers, Helm chart, air-gapped); "SAML SSO"; "Role-based access control"; "Audit trails on every scan and every issue change"; Postman, OpenAPI, SOAP WSDL, GraphQL; Jenkins, GitLab CI, Azure DevOps, Bitbucket Pipelines, TeamCity; "gate merges by severity"; Okta, Microsoft Entra ID |
| PT1 | https://pentest-tools.com/pricing | AppScan "from $140/month with 5 assets"; Free Edition light scans; 2FA and login history on all plans; US or Europe hosting for new customers from Aug 4, 2026; yearly "Save 25%" |
| PT2 | https://pentest-tools.com/website-vulnerability-scanning/website-scanner | "session-based authentication"; "Fuzz OpenAPI specification locations"; "Find GraphQL endpoints"; schedule daily to yearly; "VPN Agent"; Jira, Slack, Microsoft Teams, Vanta |
| BE1 | https://beaglesecurity.com/pricing | Essential $99/mo; Advanced $299/mo (API and GraphQL testing, DevSecOps integrations); Enterprise custom with SSO; Free plan "1 lite test/month" |
| BE2 | https://beaglesecurity.com/ | "web apps, APIs & GraphQL"; "Schedule automated tests weekly, bi-weekly, monthly"; Jira, Azure Boards, Slack, Postman, Zapier |
| D1 | https://detectify.com/pricing | Starter €0; Standard €2,500; Professional €5,000; Enterprise €15,000 (annual platform fee); SSO via Okta, Ping Identity, OneLogin, SAML 2.0; "REST & GraphQL"; local network agents; API scanning "Additional cost per target" |
| Z1 | https://www.zaproxy.org/ | "Free and open source"; "ZAP is an independent Open Source project" |
| Z2 | https://www.zaproxy.org/docs/automate/ | Docker Packaged Scans; Automation Framework; API and Daemon mode |
| Z3 | https://www.zaproxy.org/docs/desktop/addons/openapi-support/ | OpenAPI "versions 1.2, 2.0, 3.0, and 3.1" |
| R1 | https://www.rapid7.com/products/insightappsec/pricing/ | "Starting at $175/mo per app", "Billed annually"; "Cloud and On-Premises Scan Engines"; "95+ attack types" |
| R2 | https://www.rapid7.com/products/insightappsec/ | "Scan scheduling and blackouts"; Jira |
| T1 | https://www.tenable.com/buy | WAS 1 year, 5 FQDNs: $6,790 and $3,578 both shown; free trial offered |
| T2 | https://www.tenable.com/products/web-app-scanning | "Deploy as SaaS or on-prem"; "includes role-based access control (RBAC)"; "weekly or monthly automated testing" |

## Group b (refetched 2026-11-15)
| ID | Source | Snippet |
|---|---|---|
| D1 | https://detectify.com/pricing | Rechecked: Starter €0 (up to 5 users, 1 team); Standard €2,500; Professional €5,000 (unlimited users, 2 teams); Enterprise €15,000, all "annual platform fee"; "REST & GraphQL capabilities included"; "dedicated local network agents: Professional includes 1 internal agent"; SSO via Okta, Ping Identity, OneLogin, SAML 2.0. "Additional cost per target" not reconfirmed, not used |
| Z1 | https://www.zaproxy.org/ | Rechecked: "Free and open source"; "ZAP is an independent Open Source project" |
| Z2 | https://www.zaproxy.org/docs/automate/ | Rechecked: "Docker Packaged Scans - the easiest way to get started with ZAP automation"; "Automation Framework - a flexible option not tied to any container technology"; "API and Daemon mode - for full control over ZAP via a comprehensive API" |
| Z3 | https://www.zaproxy.org/docs/desktop/addons/openapi-support/ | Rechecked: "versions 1.2, 2.0, 3.0, and 3.1" |

## Group c (refetched 2026-11-15)
| ID | Source | Verified snippet |
|---|---|---|
| R1 | https://www.rapid7.com/products/insightappsec/pricing/ | "Starting at $175/mo per app"; "Billed annually"; "Cloud and On-Premises Scan Engines"; "95+ Attack Types"; no free trial on page; "Request quote" |
| R2 | https://www.rapid7.com/products/insightappsec/ | "Scan scheduling and blackouts"; Atlassian Jira named (Atlassian allowed); "Attack Replay feature lets developers validate vulns and test source code patches on their own."; no CI named |
| T1 | https://www.tenable.com/buy | WAS 1 year, 5 FQDNs: $6,790 (main) and $3,578 (buy modal), no explanation; "You're a step away from a free trial" |
| T2 | https://www.tenable.com/products/web-app-scanning | "Deploy as SaaS or on-prem"; "includes role-based access control (RBAC)"; "Configure weekly or monthly automated testing of all of your applications."; "automated DAST and API scanning"; "FedRAMP-authorized cloud security for scanning"; integrations: Tenable Security Center, Tenable VM (own products, not excluded) |

## Group a (writer, refetched 2026-11-15)
| ID | URL | Quote / fact |
|---|---|---|
| A-B1 | https://portswigger.net/burp | Community Edition offered (communitydownload link) |
| A-B2 | https://portswigger.net/burp/pro | "BUY NOW - $499"; term not stated |
| A-B3 | https://portswigger.net/burp/dast | "Postman Collections, OpenAPI, SOAP, and GraphQL"; Basic, Bearer Token, API Key, OAuth; "gate merges by severity"; "managed Cloud, or self-hosted"; Helm chart; "Air-gapped supported"; "Role-based access control"; "Audit trails on every scan and every issue change"; Jenkins, GitLab CI, Azure DevOps, Bitbucket Pipelines, Jira, ServiceNow, Azure Boards, Okta, Microsoft Entra ID, HashiCorp Vault. Omitted: GitHub Actions, GitHub Issues, Snyk, Qualys, Oracle; TeamCity omitted (JetBrains is excluded) |
| A-PT1 | https://pentest-tools.com/pricing | "AppScan from $140/month with 5 assets"; Free Edition; 2FA "Included in Free"; API scanning (REST, GraphQL) in AppScan; integrations AWS, Vanta, Jira, Microsoft Teams, Slack |
| A-PT2 | https://pentest-tools.com/website-vulnerability-scanning/website-scanner | "supports session-based authentication, including form-based login, headers, cookie"; "VPN Agent securely routes traffic from our cloud-based scanner"; GitHub Actions omitted (excluded) |
| A-BE1 | https://beaglesecurity.com/pricing | Essential "$99 per month Billed $1188 annually"; Advanced "$299 per month Billed $3588 annually"; API and GraphQL testing in Advanced; SSO in Enterprise; free plan after 14-day trial, "1 lite test/month" |
| A-BE2 | https://beaglesecurity.com/ | "web apps, APIs & GraphQL"; "Schedule automated tests weekly, bi-weekly, monthly"; Jira, Azure Boards, Slack, Postman, Zapier |
