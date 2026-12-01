# Research: DevOps security tools
Date: 2026-11-15 (scout stage; every source fetched 2026-11-15 with WebFetch)

## Inputs
- slug: devops-security-tools · url: https://thedevedit.com/devops-security-tools/ (approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7 · images: screenshot
- primary_keyword: devops security tools
- secondary_keywords (proposed): devsecops tools, ci/cd security tools, secrets management tools, container image scanning. Reason: the angle covers pipeline scanners, secrets tools and image scanning. Not volume-checked (Ahrefs plan access needed).
- target_audience (proposed): security engineers, platform and DevOps engineers, and engineering leads adding security checks to CI/CD, secrets handling and container builds.
- search_intent: commercial investigation (kept). Searchers expect a ranked list, pricing, free tiers and what each tool scans.
- test_data: none (docs-based). Author: TheDevEdit Editorial Team (house byline).

## Search intent and SERP notes
Typical "best DevSecOps tools" pages are dominated by vendors on excluded-vendors.md (Snyk, Sonar, Semgrep, Aqua, Wiz, Aikido, GitHub Advanced Security). Gap: few compare admin controls and price transparency on one rubric. FAQ candidates: what DevOps security tools do, SAST vs DAST, scanning for secrets vs managing secrets, free options.

## Methodology
- Inclusion: a product whose documented job is a security control in the delivery pipeline (code, dependency, IaC or container scanning, DAST, or secrets protection); public docs; a pricing page readable today; not on excluded-vendors.md (parents checked).
- Evaluation: official pricing pages and docs fetched 2026-11-15. No hands-on testing.
- Order: weighted score, highest first; ties at one decimal go to the unrounded total, then Admin and compliance, then alphabetical. Rounding: one decimal, half up.
- A missing element means we did not find it on the vendor pages fetched today, not that the product lacks it.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| GitLab (application security) | Not listed (GitHub is listed, GitLab is not) | Ranked #1 |
| Doppler | Not listed | Ranked #2 |
| JFrog (Xray / Advanced Security) | Not listed | Ranked #3 |
| GitGuardian | Not listed | Ranked #4 |
| Infisical | Not listed | Ranked #5 |
| Docker Scout | Docker not listed | Ranked #6 |
| Amazon Inspector | AWS allowed | Ranked #7 |
| StackHawk | Not listed | Missed: scored 6.9, below #7 |
| Socket | Not listed | Missed: socket.dev/pricing returned 403 today |
| Jit | Not listed | Missed: jit.io pricing failed to load (DNS and TLS errors) today |
| Microsoft Defender for Cloud (DevOps security) | Microsoft allowed | Missed: pricing page shows "$-" placeholders, no price citable |
| Checkmarx, Veracode, Black Duck, Mend.io, Orca, Sysdig, Cycode | Not listed | Not scored: sales-only pricing |
| HashiCorp Vault, Terraform | HashiCorp is owned by IBM (listed) | Excluded |
| Snyk, Sonar/SonarQube, Aqua/Trivy, Semgrep, Wiz, Aikido, Endor Labs, FOSSA, Chainguard, Contrast, Invicti, Intruder, Astra, Teleport, 1Password, Cloudflare, Elastic, ZeroPath, XBOW, Red Hat ACS, SUSE NeuVector | All listed | Excluded |
| GitHub Advanced Security, Dependabot | GitHub listed (only Copilot excepted) | Excluded |
| Falco, OPA, Sigstore, OpenSSF Scorecard | CNCF / Linux Foundation projects (listed) | Excluded |

Integration names for writers: never GitHub, Terraform, Snyk, Sonar, Cloudflare, Elastic, PagerDuty, CircleCI, Buildkite, Semaphore, Octopus Deploy. Allowed if sourced: Bitbucket, Jira (Atlassian), Azure DevOps/Azure Pipelines (Microsoft), AWS services, Slack, ServiceNow, Jenkins, Vercel, Heroku, VS Code.

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Security coverage | 30% | Six checks: SAST, dependency scanning (SCA), secrets (scanning or managed delivery), IaC scanning, container image scanning, DAST or API testing. 10 = all six, minus 1 each missing (floor 5). |
| Pipeline fit | 15% | Runs in CI/CD, findings in pull or merge requests, CLI or pre-commit hook, IDE feedback. 10 = all four, minus 1 each missing (floor 6). |
| Deployment options | 10% | 10 = SaaS and self-hosted; 7 = one. |
| Free and entry access | 15% | 10 = permanent free tier plus a published paid price; 8 = one holds; 6 = neither. |
| Pricing clarity | 10% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on or security-tier price not published. |
| Admin and compliance | 20% | From 10, minus 1 each missing: SSO, RBAC, audit logs, SOC 2 or ISO 27001 stated, security policy enforcement (floor 5). |

## Score sheet
| Tool | Coverage | Pipeline | Deploy | Free/entry | Clarity | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| GitLab | 10 | 9 | 10 | 10 | 8 | 8 | 9.25 | 9.3 |
| Doppler | 5 | 8 | 10 | 10 | 9 | 9 | 7.90 | 7.9 |
| JFrog | 9 | 6 | 10 | 8 | 8 | 6 | 7.80 | 7.8 |
| GitGuardian | 6 | 9 | 10 | 8 | 8 | 8 | 7.75 | 7.8 |
| Infisical | 5 | 8 | 10 | 10 | 9 | 8 | 7.70 | 7.7 |
| Docker Scout | 5 | 7 | 7 | 10 | 10 | 9 | 7.55 | 7.6 |
| Amazon Inspector | 8 | 7 | 7 | 8 | 10 | 6 | 7.55 | 7.6 |
| StackHawk (missed) | 5 | 8 | 7 | 8 | 9 | 7 | 6.90 | 6.9 |

Ties: JFrog over GitGuardian on unrounded total (7.80 vs 7.75); Docker Scout over Amazon Inspector on Admin (9 vs 6).

Reasoning:
- **GitLab.** Coverage 10: SAST, SCA, secret detection, IaC, container scanning, DAST all listed (G2). Pipeline 9: CI/CD, merge requests and IDEs (G3); CLI not found (-1). Deploy 10: GitLab.com plus Self-Managed (G1). Free/entry 10: Free plus Premium $29/user/mo (G1). Clarity 8: Ultimate custom (-1); Ultimate holds "enterprise-grade scanning" with no price (-1). Admin 8: SAML configuration, audit events, security policies (G2); RBAC and SOC 2 not on fetched pages (-2).
- **Doppler.** Coverage 5: secrets delivery only (floor). Pipeline 8: CI/CD sync and CLI (D1, D2); PR and IDE not found (-2). Deploy 10: "Doppler On-prem or Cloud" (D1). Free/entry 10: free for 3 users, Team $21/user/mo (D1). Clarity 9: Enterprise custom (-1). Admin 9: SAML SSO, RBAC, activity logs (D1), "SOC 2 certified" (D2); policy enforcement not found (-1).
- **JFrog.** Coverage 9: SCA, containers, secrets, IaC, SAST (J1); DAST not found (-1). Pipeline 6: no CI, PR, CLI or IDE evidence on pages read today (docs URL redirected and was not read); floor. Deploy 10: SaaS plus self-managed (J1). Free/entry 8: no free tier on pricing page; Enterprise X from $950/mo published (J1). Clarity 8: Enterprise+ "Let's Talk" (-1); add-on ($) scanner prices not published (-1). Admin 6: SSO on Enterprise X (J1); RBAC, audit logs, SOC 2, policies not found (-4).
- **GitGuardian.** Coverage 6: secrets and container registries (GG1); SAST, SCA, IaC, DAST not found (-4). Pipeline 9: CI/CD, ggshield CLI plus pre-commit, AI IDE hooks (GG1); PR comments not stated (-1). Deploy 10: SaaS plus self-hosted on Enterprise (GG1). Free/entry 8: Starter free, no paid price. Clarity 8: sales-only top tier (-1), no entry price (-1). Admin 8: SSO plus SCIM, custom RBAC, audit logs (GG1); SOC 2 report not stated on security page (GG2), policy enforcement not found (-2).
- **Infisical.** Coverage 5: secrets management and secret scanning (I1, I2). Pipeline 8: CLI scans in CI, pre-commit hook (I2); PR and IDE not found (-2). Deploy 10: MIT core self-host plus cloud (I1). Free/entry 10: Free plus Pro $20/identity/mo (I1). Clarity 9: Enterprise custom (-1). Admin 8: SAML SSO and RBAC from Pro, audit logs (I1); SOC 2 and policy enforcement not found (-2).
- **Docker Scout.** Coverage 5: container images via SBOM and vulnerability database (DS2). Pipeline 7: CLI (DS2); CI, PR, IDE not found (-3). Deploy 7: SaaS. Free/entry 10: Personal $0, Pro $9 annual / $11 monthly (DS1). Clarity 10: every plan priced. Admin 9: SSO (Business), RBAC and audit logs (Team and Business), Image and Registry Access Management counted as policy (DS1); SOC 2 not found (-1).
- **Amazon Inspector.** Coverage 8: SAST, SCA, IaC ($0.15 per scan type) and ECR images (A1); secrets and DAST not found (-2). Pipeline 7: AWS CLI (A2); CI, PR, IDE not found (-3). Deploy 7: AWS-managed only. Free/entry 8: 15-day trial only; usage rates published (A1). Clarity 10. Admin 6: Security Hub CSPM standards checks counted as policy (A2); SSO, RBAC, audit logs, SOC 2 not on the Inspector pages fetched (-4).
- **StackHawk (missed).** Coverage 5 (DAST/API, S2); Pipeline 8 (CI, CLI; S2); Deploy 7; Free/entry 8 (trial only, Wingman $10/user/mo, S1); Clarity 9 (Scale custom); Admin 7 (SSO page, roles; audit, SOC 2, policy not found).

## Claim table
| ID | Claim | Source URL | Accessed | Evidence snippet |
|---|---|---|---|---|
| G1 | GitLab Free $0, Premium $29/user/mo billed annually, Ultimate custom; Self-Managed has the same tiers | https://about.gitlab.com/pricing/ | 2026-11-15 | "Contact us for custom pricing"; "enterprise-grade scanning and management features are only available in Ultimate" |
| G2 | GitLab scanners and controls (tier checkmarks not readable in fetched text) | https://about.gitlab.com/pricing/feature-comparison/ | 2026-11-15 | "Software Composition Analysis"; "checking your infrastructure definition files for known vulnerabilities"; "Simulates real-world hacker attacks against your running web applications and APIs"; "Enforce organization-wide controls for security scans"; "Advanced LDAP/SAML Configuration"; "Group & Project Audit Events" |
| G3 | GitLab findings in MRs and IDEs | https://docs.gitlab.com/user/application_security/ | 2026-11-15 | "Security findings appear directly in merge requests and IDEs." |
| D1 | Doppler Developer free for 3 users then $8/mo per additional user; Team $21/mo per user with SAML SSO and RBAC; Enterprise on-prem or cloud | https://www.doppler.com/pricing | 2026-11-15 | "Free for 3 users"; "$21/mo per user"; "Doppler On-prem or Cloud" |
| D2 | Doppler SOC 2, ISO 27001, automated rotation, CI/CD sync | https://www.doppler.com/security | 2026-11-15 | "Doppler is SOC 2 certified"; "Automated rotation to mitigate leaks and respond to breaches"; "Automatically sync your secrets and redeploy your infrastructure" |
| J1 | JFrog Pro $150/mo list ($50 limited offer); Enterprise X from $950/mo SaaS, $51,000/yr self-managed; Advanced Security on Enterprise X and Enterprise+; SSO on Enterprise X | https://jfrog.com/pricing/ | 2026-11-15 | "Starting at: $950 / Month"; "Available for Enterprise X and Enterprise +"; "Enterprise Access Control (SSO)"; "Custom Pricing: Let's Talk" |
| GG1 | GitGuardian Starter free (up to 25 developers); paid tiers "Let's Talk"; SSO plus SCIM on Growth; self-hosted, custom RBAC, audit logs on Enterprise; ggshield CLI plus pre-commit; AI IDE hooks | https://www.gitguardian.com/pricing | 2026-11-15 | "No credit card required"; "SSO (SAML 2.0) + SCIM"; "ggshield CLI + pre-commit hooks"; "12-month audit log retention" |
| GG2 | GitGuardian security page does not state a SOC 2 report | https://www.gitguardian.com/security | 2026-11-15 | (absence) |
| I1 | Infisical Free (5 identities), Pro $20/identity/mo annual ($23 monthly), Advanced $40, Enterprise custom; MIT core free to self-host; SAML SSO and RBAC from Pro; audit retention 30/90 days | https://infisical.com/pricing | 2026-11-15 | "$20/identity/month" |
| I2 | Infisical secret scanning via CLI, in CI and as a pre-commit hook | https://infisical.com/docs/documentation/platform/secret-scanning/overview | 2026-11-15 | "helps you find credentials, such as API keys, database passwords, and tokens, that were committed to source code" |
| I3 | Infisical is open source (secrets, certificates, privileged access) | https://infisical.com/docs/documentation/getting-started/introduction | 2026-11-15 | "open source, all-in-one platform for secrets, certificates, privileged access, and AI agent access" |
| DS1 | Docker Personal $0, Pro $9 annual / $11 monthly, Team $15/$16, Business $24 per user/mo; Scout repos 1 / 2 / unlimited / unlimited; SSO on Business; audit logs and RBAC on Team and Business | https://www.docker.com/pricing/ | 2026-11-15 | "Unlimited Docker Scout-enabled repos"; "Image and Registry Access Management" |
| DS2 | Docker Scout builds an SBOM and checks a vulnerability database; usable from Docker CLI, Hub and Dashboard | https://docs.docker.com/scout/ | 2026-11-15 | "compiles an inventory of components, also known as a Software Bill of Materials (SBOM)" |
| A1 | Inspector ECR $0.09 initial scan, $0.01 rescan; Lambda $0.30 (+$0.60 code); code security $0.15 per scan type; 15-day free trial | https://aws.amazon.com/inspector/pricing/ | 2026-11-15 | "$0.15 for each scan type (SAST, IaC, SCA)"; "eligible for a 15-day free trial" |
| A2 | Inspector scans EC2, ECR, Lambda; Organizations delegated admin; publishes to Security Hub CSPM and EventBridge; AWS CLI | https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html | 2026-11-15 | "Amazon Inspector can be activated for your entire organization with a single click." |
| S1 | StackHawk Wingman $10/user/mo, 14-day trial, Scale custom | https://www.stackhawk.com/pricing/ | 2026-11-15 | "no credit card required to start" |
| S2 | HawkScan runs locally or in CI/CD; OpenAPI, GraphQL, gRPC | https://docs.stackhawk.com/ | 2026-11-15 | "Runs locally or in CI/CD." |

## Group c (writer, re-fetched 2026-11-15)

| ID | Claim | Source | Fetched | Snippet |
|---|---|---|---|---|
| DS1c | Docker Personal $0 (1 Scout repo), Pro $9 annual/$11 monthly (2), Team $15/$16 (unlimited, audit logs, Hub RBAC), Business $24 (SSO, Image and Registry Access Management) | https://www.docker.com/pricing/ | 2026-11-15 | "Unlimited Docker Scout-enabled repos"; "Single Sign-On (SSO)"; "Image and Registry Access Management"; "Docker Hub role-based access control" |
| DS2c | Scout SBOM, vulnerability DB, available via Hub, CLI, Dashboard; no integrations listed on page | https://docs.docker.com/scout/ | 2026-11-15 | "compiles an inventory of components, also known as a Software Bill of Materials (SBOM)"; "matched against a continuously updated vulnerability database" |
| A1c | ECR $0.09 initial / $0.01 rescan; Lambda $0.30 (+$0.60 code); code security $0.15 per scan type; 15-day trial | https://aws.amazon.com/inspector/pricing/ | 2026-11-15 | "$0.15 for each scan type (SAST, IaC, SCA)"; "eligible for a 15-day free trial" |
| A2c | Scans EC2/ECR/Lambda; auto rescans on package/CVE change; risk score; org single click; suppression rules, CSV/JSON reports; EventBridge and Security Hub CSPM; AWS CLI/SDKs | https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html | 2026-11-15 | "Amazon Inspector can be activated for your entire organization with a single click."; "publishes findings to Amazon EventBridge" |

## Group b (writer, refetched 2026-11-15)
| ID | Claim | Source URL | Accessed | Evidence snippet |
|---|---|---|---|---|
| GG3 | GitGuardian Starter $0 up to 25 devs; Growth adds CI/CD, container registries; integrations GitLab, Bitbucket, Azure DevOps, Jira, ServiceNow, Slack, Teams; AI IDE hooks | https://www.gitguardian.com/pricing | 2026-11-15 | "Up to 25 devs"; "CI/CD, container registries, AI agent configs"; "ggshield CLI + pre-commit hooks"; "Self-hosted deployment available"; "12-month audit log retention" |
| I4 | Infisical Free 5 identities, 10 secret syncs; Pro $20 annual/$23 monthly; Advanced $40/$46 adds dynamic secrets and full rotation; Pro audit 30 days; MIT core; SSO Okta, Entra ID, Google; AWS KMS, GCP KMS, CloudHSM | https://infisical.com/pricing | 2026-11-15 | "The core platform is MIT licensed and free to self-host."; "10 secret syncs"; "30-day audit retention" |
| I5 | Infisical CLI scan, CI, pre-commit hook | https://infisical.com/docs/documentation/platform/secret-scanning/overview | 2026-11-15 | "Scan a Git repository's history or a directory for leaked secrets with `infisical scan`."; "Prevent secrets from getting committed with a pre-commit hook that runs `infisical scan`." |

## Group a (writer, refetched 2026-11-15)
| ID | Claim | Source URL | Accessed | Evidence snippet |
|---|---|---|---|---|
| Ga1 | GitLab Free $0, Premium $29/user/mo billed annually, Ultimate custom; Self-Managed same prices | https://about.gitlab.com/pricing/ | 2026-11-15 | "Contact us for custom pricing"; "enterprise-grade scanning and management features are only available in Ultimate." |
| Ga2 | GitLab findings in MRs and IDEs; scans code, deps, images; runtime attack simulation | https://docs.gitlab.com/user/application_security/ | 2026-11-15 | "Security findings appear directly in merge requests and IDEs, notifying developers before code is merged."; "scans your project's source code, dependencies, libraries, and container images."; "simulated attacks and fuzz testing against your deployed application" |
| Ga3 | GitLab policy enforcement (reused from G2, not refetched by this writer) | https://about.gitlab.com/pricing/feature-comparison/ | 2026-11-15 | "Enforce organization-wide controls for security scans" |
| Da1 | Doppler Developer free 3 users, $8 per extra; Team $21/user; Enterprise custom; SAML SSO, RBAC; 90 days logs on Team; on-prem or cloud | https://www.doppler.com/pricing | 2026-11-15 | "Free for 3 users"; "$21/mo per user"; "90 Days of activity logs"; "Doppler On-prem or Cloud" |
| Da2 | Doppler SOC 2, ISO 27001, rotation, sync; integrations Vercel, Heroku, AWS Secrets Manager (GitHub Secrets omitted: excluded vendor) | https://www.doppler.com/security | 2026-11-15 | "Doppler is SOC 2 certified"; "Automated rotation to mitigate leaks and respond to breaches"; "Automatically sync your secrets and redeploy your infrastructure" |
| Ja1 | JFrog Pro $150/mo; Enterprise X $950/mo SaaS, $51,000/yr self-managed; Enterprise+ custom; SCA and container scanning from Enterprise X; secrets, IaC, SAST via Advanced Security; SAML and SCIM | https://jfrog.com/pricing/ | 2026-11-15 | "Starting at: $950 / Month"; "Code & Binary SCA"; "Secrets Scanning (Adv Security)"; "OOTB identity management integrations using SAML and SCIM" |
