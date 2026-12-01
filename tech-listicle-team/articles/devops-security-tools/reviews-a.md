`#1` `Gl`

### GitLab

**Best all-in-one pipeline scanning** · **9.3 /10** (editorial score) · [Visit GitLab ↗](https://about.gitlab.com/pricing/)

GitLab is a DevSecOps platform that runs code, dependency, container and runtime scans inside its own CI/CD pipelines.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: GitLab homepage screenshot, caption "GitLab homepage, captured <date>", domain about.gitlab.com shown]

- **WHY WE PICKED IT:** GitLab is the only tool here that covers all six security checks in our rubric. Its [feature comparison](https://about.gitlab.com/pricing/feature-comparison/) lists software composition analysis, IaC checks and attack simulation against running apps, and it runs on GitLab.com or Self-Managed.
- **WHO IT'S FOR:** Teams that want scanning, merge requests and CI/CD in one platform instead of stitching tools together.
- **STANDOUT FEATURES:**
  - **Findings where developers work:** ["Security findings appear directly in merge requests and IDEs"](https://docs.gitlab.com/user/application_security/), before code is merged.
  - **Broad scan surface:** it ["scans your project's source code, dependencies, libraries, and container images."](https://docs.gitlab.com/user/application_security/)
  - **Runtime testing:** it runs ["simulated attacks and fuzz testing against your deployed application"](https://docs.gitlab.com/user/application_security/).
  - **Policy controls:** security policies ["Enforce organization-wide controls for security scans"](https://about.gitlab.com/pricing/feature-comparison/).
- **PRICING:** As of Nov 2026, Free is $0, [Premium is $29/user/month billed annually](https://about.gitlab.com/pricing/), and Ultimate is custom. Self-Managed uses the same tiers.
- **PROS:**
  - Covers all six security checks in our rubric.
  - Same tiers on GitLab.com and Self-Managed.
  - Free tier needs no credit card.
- **CONS:**
  - Enterprise-grade scanning is limited to the Ultimate tier.
  - Ultimate pricing is "Contact us" only.
  - We found no RBAC or SOC 2 details on its pricing pages.
- **SCORE BREAKDOWN:** Security coverage 10 · Pipeline fit 9 · Deployment options 10 · Free and entry 10 · Pricing clarity 8 · Admin and compliance 8

`#2` `Do`

### Doppler

**Best for syncing secrets to CI/CD** · **7.9 /10** (editorial score) · [Visit Doppler ↗](https://www.doppler.com/pricing)

Doppler is a secrets manager that syncs credentials to CI/CD and cloud platforms, with automated rotation and SOC 2 certification.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Doppler homepage screenshot, caption "Doppler homepage, captured <date>", domain doppler.com shown]

- **WHY WE PICKED IT:** Doppler pairs a free tier and a published Team price with strong admin controls. Its [pricing page](https://www.doppler.com/pricing) lists SAML SSO, role-based access and activity logs, and its [security page](https://www.doppler.com/security) states SOC 2 and ISO 27001.
- **WHO IT'S FOR:** Platform teams that want one source of truth for secrets across pipelines and environments.
- **STANDOUT FEATURES:**
  - **Pipeline sync:** ["Automatically sync your secrets and redeploy your infrastructure"](https://www.doppler.com/security) when values change.
  - **Rotation:** ["Automated rotation to mitigate leaks and respond to breaches"](https://www.doppler.com/security).
  - **Deployment choice:** Enterprise runs as ["Doppler On-prem or Cloud"](https://www.doppler.com/pricing).
  - **Activity logs:** Team keeps ["90 Days of activity logs"](https://www.doppler.com/pricing); Enterprise sets custom retention.
- **INTEGRATIONS:** Integrations include Vercel, Heroku and AWS Secrets Manager, per [Doppler's security page](https://www.doppler.com/security).
- **PRICING:** As of Nov 2026, Developer is [free for 3 users](https://www.doppler.com/pricing), then $8/month per extra user; Team is $21/user/month; Enterprise is custom.
- **PROS:**
  - Free for up to three users.
  - SAML SSO and RBAC on the Team plan.
  - States both SOC 2 and ISO 27001.
- **CONS:**
  - Manages secrets only; no code or image scanning.
  - We found no pull request or IDE feedback in its docs.
  - On-prem deployment needs the Enterprise plan.
- **SCORE BREAKDOWN:** Security coverage 5 · Pipeline fit 8 · Deployment options 10 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 9

`#3` `JF`

### JFrog

**Best for artifact and binary scanning** · **7.8 /10** (editorial score) · [Visit JFrog ↗](https://jfrog.com/pricing/)

JFrog is an artifact platform that scans binaries, containers and code for vulnerabilities, secrets and IaC issues.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: JFrog homepage screenshot, caption "JFrog homepage, captured <date>", domain jfrog.com shown]

- **WHY WE PICKED IT:** JFrog covers five of our six security checks from the place where builds are stored. Its [pricing page](https://jfrog.com/pricing/) lists code and binary SCA, container scanning, and Advanced Security for secrets, IaC and SAST.
- **WHO IT'S FOR:** Teams that already store packages and images in Artifactory and want scanning at the artifact layer.
- **STANDOUT FEATURES:**
  - **Binary SCA:** ["Code & Binary SCA"](https://jfrog.com/pricing/) is included from Enterprise X up.
  - **Container scanning:** ["Container Scanning"](https://jfrog.com/pricing/) ships with Enterprise X and above.
  - **Advanced Security:** adds ["Secrets Scanning"](https://jfrog.com/pricing/), IaC scanning and SAST code scanning.
  - **Identity management:** ["OOTB identity management integrations using SAML and SCIM"](https://jfrog.com/pricing/) on Enterprise X.
- **PRICING:** As of Nov 2026, [Enterprise X starts at $950/month](https://jfrog.com/pricing/) on SaaS or $51,000/year self-managed; Pro is $150/month; Enterprise+ is custom.
- **PROS:**
  - Scans binaries, not just source code.
  - SaaS and self-managed prices are both published.
  - SAML and SCIM come with Enterprise X.
- **CONS:**
  - We found no free tier on its pricing page.
  - Secrets, IaC and SAST need Advanced Security.
  - Enterprise+ pricing is "Let's Talk" only.
- **SCORE BREAKDOWN:** Security coverage 9 · Pipeline fit 6 · Deployment options 10 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 6
