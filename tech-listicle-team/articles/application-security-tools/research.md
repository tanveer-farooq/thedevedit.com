# Research: Application security tools
Date: 2026-11-15 (scout stage; all sources fetched 2026-11-15)

## Inputs
- slug: application-security-tools · url: https://thedevedit.com/application-security-tools/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: application security tools
- secondary_keywords (proposed): best application security tools, AppSec tools, SAST and DAST tools, application security testing tools. Reason: searchers compare scanner coverage and pricing across platforms and point tools.
- target_audience (proposed): security engineers, AppSec leads and engineering managers choosing scanners for code, dependencies, secrets and running apps.
- search_intent: commercial investigation (kept). Expected: ranked list, coverage by scan type (SAST, SCA, DAST, secrets), pricing, free tier, self-hosting.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team.

## Search intent and SERP notes
Ahrefs not used (plan access needed beyond demo keywords). Ranking pages lean on excluded vendors (Snyk, Semgrep, Sonar, GitHub, Aikido, Contrast, Invicti, Wiz, Aqua, Endor Labs); this list is built from the allowed set. Gap: few pages score pricing clarity and admin controls the same way for every tool.

## Methodology
- Inclusion: a product whose main job is finding vulnerabilities in application code, dependencies, secrets or running apps; a pricing or plans page readable today; not on excluded-vendors.md (parents checked).
- Evaluation: official pricing pages fetched 2026-11-15. No hands-on testing.
- Order: weighted score, highest first; ties at one decimal go to the unrounded total, then admin and compliance, then alphabetical. Rounding: one decimal, half up.
- A missing element means we did not find it on the vendor pages fetched today, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| GitLab (Ultimate) | Not listed (GitLab Inc. is independent) | Ranked #1 |
| DeepSource | Not listed | Ranked #2 |
| Checkmarx One | Not listed | Ranked #3 |
| Detectify | Not listed | Ranked #4 |
| Mend.io | Not listed | Ranked #5 |
| GitGuardian | Not listed | Ranked #6 |
| StackHawk | Not listed | Ranked #7 |
| Veracode | Not listed | Missed: veracode.com/pricing/ shows no plans, prices or free tier today ("Request a Demo") |
| Burp Suite (PortSwigger) | Not listed | Missed: /burp/pricing returned 404; /burp/pro shows "$499" with no billing period, no DAST pricing, SSO or deployment |
| Socket | Not listed | Missed: socket.dev/pricing returned 403 |
| Jit | Not listed | Missed: www.jit.io did not resolve (DNS error) today |
| Black Duck | Not listed (former Synopsys unit; Synopsys not listed) | Missed: blackduck.com/pricing.html returned 404 |
| HCL AppScan, OpenText Fortify | Not listed | Not fetched (sales-only pricing expected) |
| Snyk, Semgrep, SonarQube (Sonar), GitHub Advanced Security | Listed | Excluded |
| Aikido, Aqua, Contrast, Invicti (Acunetix, Netsparker), Endor Labs, Wiz, Chainguard, Astra, Intruder, XBOW, ZeroPath, FOSSA, SmartBear, Akamai, Cloudflare, IBM, Oracle, Red Hat, Elastic, JetBrains (Qodana), Dynatrace, Tricentis | Listed | Excluded |

Named integrations: StackHawk's page names Claude Code, Cursor and Copilot (Cursor and GitHub Copilot are allowed exceptions; never write plain "GitHub"). Mend's page names GitHub, GitLab, Bitbucket, Azure: name only GitLab, Bitbucket, Azure. Writers fetch each integrations page before writing INTEGRATIONS.

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Scan coverage | 30% | SAST, SCA, secrets, DAST, IaC, container, API scanning. 10 = all seven, minus 1 each missing (floor 4). |
| Deployment options | 15% | 10 = managed cloud plus self-hosted or on-prem; 7 = one. |
| Free and entry access | 15% | 10 = free tier plus a published paid price; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published paid price, "up to" or "from" ranges instead of list prices, add-ons not priced. |
| Admin and compliance | 15% | SSO, audit logs, roles or teams. 10 = all three, minus 2 each missing (floor 4). |
| Remediation workflow | 10% | Automated fixes, pull request or IDE feedback, CI/CD integration. 10 = all three, minus 2 each missing (floor 4). |

## Score sheet
| Tool | Coverage | Deploy | Free/entry | Clarity | Admin | Remediation | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| GitLab | 9 | 10 | 10 | 9 | 6 | 6 | 8.55 | 8.6 |
| DeepSource | 6 | 10 | 10 | 9 | 8 | 8 | 8.15 | 8.2 |
| Checkmarx One | 10 | 10 | 6 | 7 | 4 | 6 | 7.65 | 7.7 |
| GitGuardian | 4 | 10 | 8 | 7 | 10 | 8 | 7.25 | 7.3 |
| Mend.io | 8 | 7 | 8 | 8 | 4 | 8 | 7.25 | 7.3 |
| StackHawk | 5 | 7 | 8 | 8 | 8 | 10 | 7.15 | 7.2 |
| Detectify | 5 | 7 | 10 | 8 | 8 | 6 | 7.05 | 7.1 |

GitGuardian ranks above Mend.io: equal unrounded total, GitGuardian higher on admin and compliance (10 vs 4). (Revision 1: Checkmarx remediation 6, Mend remediation 8, GitGuardian clarity 7 / remediation 8, StackHawk coverage 5 / clarity 8 / admin 8 / remediation 10, per audit-1 a-c.)

Reasoning:
- **GitLab.** Coverage 9: SAST, secrets, container in all tiers (G1); DAST, dependency and IaC rows in the comparison table, Ultimate lists "Application Security Testing" and "Software Supply Chain Security" (G1); API scanning not confirmed (-1). Deploy 10: GitLab.com plus Self-Managed (G1). Free/entry 10: Free $0, Premium $29/user/mo (G1). Clarity 9: Ultimate "Get custom pricing" (-1). Admin 6: "Group & Project Audit Events" row (G1); SSO and roles not found on page (-4). Remediation 6: CI via compute minutes (G1); autofix and PR/IDE feedback not found (-4).
- **DeepSource.** Coverage 6: "Static Analysis, SAST, IaC" and OSS Dependency Scanning (D1); secrets, DAST, container, API not confirmed (-4). Deploy 10: cloud plus "Self-hosted deployment" on Enterprise (D1). Free/entry 10: Open Source free, Team $24/user/mo (D1). Clarity 9: Enterprise custom (-1). Admin 8: SSO (Enterprise), audit logs (Team) (D1); roles not found (-2). Remediation 8: Autofix and AI pull request review (D1); CI not stated (-2).
- **Checkmarx One.** Coverage 10: SAST, SCA, API Security, DAST, Container, IaC, Secrets across packages (C1). Deploy 10: SaaS plus "self-hosted and on-premises" (C1). Free/entry 6: no list price, "We don't offer a self-serve free trial" (C1). Clarity 7: sales-only top tier, no published price, add-ons unpriced (-3). Admin 4: SSO, audit, roles not found on page (floor). Remediation 4: none found on pricing page (floor; Codebashing is training).
- **Detectify.** Coverage 5: application scanning (DAST) and API Scanning (REST and GraphQL) (DT1); five others not covered (-5). Deploy 7: "completely cloud-based"; local network agents reach internal targets but are not a self-hosted platform (DT1). Free/entry 10: Starter from €0, Standard from €2,500/yr (DT1). Clarity 8: "from" prices (-1), add-ons per target unpriced (-1). Admin 8: SSO on Standard, users and teams per plan (DT1); audit logs not found (-2). Remediation 6: CI/CD integration on Professional (DT1); autofix, PR/IDE not found (-4).
- **Mend.io.** Coverage 8: SAST, SCA, containers, plus DAST and API Security add-ons (M1); secrets, IaC not found (-2). Deploy 7: SaaS login only; deployment not stated (M1). Free/entry 8: no free tier; published "Up to $1000 per dev/ per year" (M1). Clarity 8: "up to" prices (-1), add-ons unpriced (-1). Admin 4: SSO, audit, roles not found (floor). Remediation 6: repo integrations (GitLab, Bitbucket, Azure) (M1); autofix, IDE not found on pricing page (-4).
- **GitGuardian.** Coverage 4: secrets only (GG1) (floor). Deploy 10: cloud plus "Self-hosted deployment" on Enterprise (GG1). Free/entry 8: Starter $0 up to 25 devs; no paid price (GG1). Clarity 8: no published paid price (-1), top tier sales-only (-1). Admin 10: "SSO (SAML 2.0) + SCIM", "12-month audit log retention", teams (GG1). Remediation 4: no autofix, PR or CI found on pricing page (floor).
- **StackHawk.** Coverage 4: page describes attacker-style testing without naming scan types (SH1) (floor). Deploy 7: runs inside coding agents; no self-hosted found (SH1). Free/entry 8: 14-day trial only, no free tier; Wingman $10/user/mo (SH1). Clarity 9: Scale "Talk to us" (-1). Admin 6: "Teams, roles, and enterprise support" on Scale (SH1); SSO row present but not assigned to a plan, audit logs not found (-4). Remediation 6: feedback inside Claude Code, Cursor and GitHub Copilot (SH1); autofix and CI not found (-4).

## Claim table (fetched 2026-11-15)
| ID | URL | Quote / fact |
|---|---|---|
| G1 | https://about.gitlab.com/pricing/ | Free "$0 per user/month", "No credit card required"; Premium "$29 per user/month, billed annually"; Ultimate "Get custom pricing"; "You can run basic scans for SAST, Secret Detection, and Container Scanning in all tiers."; Self-Managed in all tiers; "Group & Project Audit Events" row |
| D1 | https://deepsource.com/pricing | Open Source free; Team "$24 per user/month" billed yearly, "14-day free trial"; Enterprise "Custom pricing"; "Static Analysis, SAST, IaC"; OSS Dependency Scanning "3 targets", "$8 per additional target/month"; "Single Sign-On (SSO)", "Audit logs", "Self-hosted deployment"; "AI Review and Autofix" |
| C1 | https://checkmarx.com/pricing/ | "priced per package and tailored to your environment, so there's no one-size-fits-all list price"; "We don't offer a self-serve free trial"; Essentials SAST, SCA, API Security, ASPM; Professional adds DAST, Container Security; Enterprise adds IaC Security, Secrets Detection; "cloud-based SaaS platform, and we support self-hosted and on-premises deployment" |
| DT1 | https://detectify.com/pricing | Starter "from €0", Standard "from €2,500", Professional "from €5,000", Enterprise "from €15,000" (annual platform fee); "Single sign-on (SSO) via Okta, Ping Identity, OneLogin, and SAML 2.0"; API Scanning REST & GraphQL; PCI ASV "€500 per year"; "completely cloud-based"; "dedicated local network agents" |
| M1 | https://www.mend.io/pricing/ | Mend AppSec "Up to $1000 per dev/ per year"; Mend AI "Up to $300 per dev/ per year"; Renovate Enterprise "Up to $250 per dev/ per year"; "Pricing is per contributing developer"; SAST, SCA, containers, AI; DAST and API Security add-ons |
| GG1 | https://www.gitguardian.com/pricing | Starter "$0", "No credit card required", up to 25 devs; Growth/Enterprise "Contact sales"; "SSO (SAML 2.0) + SCIM"; "12-month audit log retention"; "Self-hosted deployment + GitGuardian Bridge" |
| SH1 | https://www.stackhawk.com/pricing/ | Wingman "$10/user/mo.", "Free 14 day trial", "Unlimited apps and 50 scans/user/month"; "Works inside Claude Code, Cursor, and Copilot"; Scale "Talk to us", "Teams, roles, and enterprise support" |

## Group b (writer, fetched 2026-11-15)
| ID | URL | Quote / fact |
|---|---|---|
| DT1-b | https://detectify.com/pricing | Starter from €0 (5 users, 1 team), Standard from €2,500 (10 users, 1 team), Professional from €5,000 (unlimited users, 2 teams), Enterprise from €15,000 (unlimited teams); "Single sign-on (SSO) via Okta, Ping Identity, OneLogin, and SAML 2.0" (Standard); "API scanning: REST & GraphQL capabilities included" (Starter); "our platform is completely cloud-based"; agents for behind-firewall/internal CI/CD pipelines (Professional 1, Enterprise 3); PCI ASV "Additional fee €500 per year"; no Jira/Slack integrations named. Okta, Ping Identity, OneLogin not on excluded-vendors.md |
| M1-b | https://www.mend.io/pricing/ | Mend AppSec "Up to $1000 per dev/ per year"; Mend AI "Up to $300"; Renovate Enterprise "Up to $250"; "Pricing is per contributing developer"; "does not limit you with code size, number of scans, and number of applications"; SAST, SCA incl. container scanning, "AI-generated code security"; add-ons Mend AI Premium, DAST, API Security, EOL Support; "Native to GitHub, GitLab, Bitbucket and Azure" (GitHub omitted, excluded); no free tier or trial found |

## Group c (refetched 2026-11-15)

| ID | URL | Verbatim snippets |
|---|---|---|
| GG2 | https://www.gitguardian.com/pricing | Starter "$0", "Up to 25 devs", "No credit card required"; Business "Let's Talk", Enterprise "Custom"/"Let's Talk", Growth no price; "Unlimited real-time scanning"; "Up to 500 historical scan detection" (Starter); "ggshield CLI + pre-commit hooks"; "NHI Governance (Honeytoken included)"; "Custom regex detectors"; "SSO (SAML 2.0) + SCIM" (Growth, Enterprise); "12-month audit log retention"; "Self-hosted deployment + GitGuardian Bridge"; "Git repositories (GitHub, GitLab, Bitbucket, Azure DevOps)"; "notifiers (Slack, Teams, email, Jira, ServiceNow)"; "AI IDE hooks (Claude Code, Cursor, GitHub Copilot CLI, VS Code, Codex, Mistral Vibe, AWS Kiro)". Integrations checked vs excluded-vendors.md: plain GitHub dropped; rest allowed. Note: page now shows a Business tier too. |
| SH2 | https://www.stackhawk.com/pricing/ | Wingman "$10/user/mo.", "Free 14 day trial", "Unlimited apps and 50 scans/user/month"; "Works inside Claude Code, Cursor, and Copilot, no context switch."; "Auto-configures and boots your app, then tests it the way an attacker would."; "Finds and fixes vulns in the same session, then rescans to verify the fix held."; "this commit was tested, these issues are closed."; Scale "Talk to us", "Unlimited apps and unlimited agentic scans", "Teams, roles, and enterprise support", "Attack surface discovery — find the apps, APIs, and endpoints you didn't know you had."; FAQ adds Codex and Antigravity. Integrations checked vs excluded-vendors.md: all allowed. Note: page says Wingman "Finds and fixes" (autofix) — remediation score in plan may understate. |

## Group a (writer, refetched 2026-11-15)
| ID | URL | Quote / fact |
|---|---|---|
| G1a | https://about.gitlab.com/pricing/ | Free "$ 0" per user/month, "No credit card required"; Premium "$ 29" per user/month "billed annually"; Ultimate "Get custom pricing"; "You can run basic scans for SAST, Secret Detection, and Container Scanning in all tiers"; "enterprise-grade scanning and management features are only available in Ultimate"; Self-Managed "install, configure, and maintain on your own infrastructure"; rows "Dynamic Application Security Testing", "IaC Scanning", "Software Composition Analysis"; "require security approvals for merge requests that affect your security posture"; SSO not mentioned |
| G2 | https://docs.gitlab.com/integration/ | Integrations list includes Jira, Jenkins, Microsoft Teams notifications, Mattermost, Datadog, Asana (checked: none on excluded-vendors.md) |
| D1a | https://deepsource.com/pricing | Open Source free; Team "$24 per user/month" "Billed yearly"; "14-day free trial ... no credit card required"; Enterprise "Custom pricing"; "Static Analysis, SAST, IaC"; dependency scanning "3 targets included", "$8 per additional target/month"; AI Review "detects bugs, security issues, and anti-patterns in every pull request", "$8/10K processed LOC"; "Audit logs" (Team); "Single Sign-On (SSO)", "Self-hosted deployment" (Enterprise); "Slack integration", "Jira integration", "API and Webhooks"; FAQ names GitLab, Bitbucket (checked: allowed; plain GitHub dropped) |
| C1a | https://checkmarx.com/pricing/ | "priced per package and tailored to your environment, so there's no one-size-fits-all list price"; "We don't offer a self-serve free trial, but we do offer a personalized demo"; Essentials SAST, SCA, API Security, ASPM; Professional "AI-assisted remediation", adds Malicious Package Protection, Repository Health, DAST, Container Security; Enterprise adds IaC Security, Secrets Detection, Codebashing; SaaS plus self-hosted and on-premises. No integrations named; docs integrations URL 404, so INTEGRATIONS omitted. Note: "AI-assisted remediation" on Professional means remediation score 4 may understate. |
