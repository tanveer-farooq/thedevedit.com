`#4` `GG`

### GitGuardian

**Best for secret leak detection** · **7.8 /10** (editorial score) · [Visit GitGuardian ↗](https://www.gitguardian.com/pricing)

GitGuardian is a secret leak detection platform that scans repositories, CI/CD and container registries, with a free tier for small teams.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** GitGuardian scores 9 on pipeline fit and 10 on deployment. Its pricing lists ["ggshield CLI + pre-commit hooks"](https://www.gitguardian.com/pricing), AI IDE hooks and a ["Self-hosted deployment available"](https://www.gitguardian.com/pricing) option on Enterprise.
- **WHO IT'S FOR:** Security and platform teams that need to catch leaked credentials before and after code ships.
- **STANDOUT FEATURES:**
  - **Pre-commit blocking:** the ggshield CLI runs as a pre-commit hook to stop secrets before they land.
  - **Wide scan surface:** Growth adds ["CI/CD, container registries, AI agent configs"](https://www.gitguardian.com/pricing) to repository scanning.
  - **AI IDE hooks:** hooks cover Claude Code, Cursor, VS Code and AWS Kiro, per its pricing page.
  - **Free Starter tier:** Starter is $0 for ["Up to 25 devs"](https://www.gitguardian.com/pricing).
- **INTEGRATIONS:** GitLab, Bitbucket, Azure DevOps, Jira, ServiceNow, Slack and Microsoft Teams, per [GitGuardian's pricing page](https://www.gitguardian.com/pricing).
- **PRICING:** As of Nov 2026, Starter is free for up to 25 developers; [Growth and Enterprise are by quote](https://www.gitguardian.com/pricing), with no published price.
- **PROS:**
  - Free Starter plan covers up to 25 developers.
  - SAML SSO plus SCIM on Growth.
  - Enterprise keeps a 12-month audit log.
- **CONS:**
  - No published price for any paid plan.
  - We found no SAST, SCA, IaC or DAST on its pages.
  - Self-hosting and custom RBAC need Enterprise.
- **SCORE BREAKDOWN:** Security coverage 6 · Pipeline fit 9 · Deployment options 10 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 8

`#5` `In`

### Infisical

**Best open source secrets platform** · **7.7 /10** (editorial score) · [Visit Infisical ↗](https://infisical.com/pricing)

Infisical is an open-source secrets platform with built-in secret scanning that you can self-host for free or run in its cloud.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Infisical takes full marks on deployment and entry access. ["The core platform is MIT licensed and free to self-host"](https://infisical.com/pricing), the cloud Free plan covers five identities, and Pro is $20 per identity a month.
- **WHO IT'S FOR:** DevOps teams that want open-source secrets management and leak scanning under one tool.
- **STANDOUT FEATURES:**
  - **Secret scanning:** [`infisical scan` checks a Git repository's history or a directory](https://infisical.com/docs/documentation/platform/secret-scanning/overview) for leaked secrets.
  - **Pre-commit hook:** a hook runs `infisical scan` to block secrets before commit, locally or in CI.
  - **Dynamic secrets and rotation:** Advanced adds dynamic secrets and full rotation, per its [pricing page](https://infisical.com/pricing).
  - **Secret syncs:** even Free includes ["10 secret syncs"](https://infisical.com/pricing) across unlimited projects.
- **INTEGRATIONS:** Okta, Entra ID, Google, AWS KMS, GCP KMS and AWS CloudHSM, per [Infisical's pricing page](https://infisical.com/pricing).
- **PRICING:** As of Nov 2026, Free is $0 for 5 identities, [Pro is $20/identity/mo](https://infisical.com/pricing) billed annually ($23 monthly), Advanced $40, Enterprise custom.
- **PROS:**
  - MIT-licensed core is free to self-host.
  - SAML SSO and RBAC start on Pro.
  - Every plan but Enterprise has a published price.
- **CONS:**
  - Pro keeps audit logs for only 30 days.
  - Free has no secret rotation or dynamic secrets.
  - We found no SOC 2 statement on pages read.
- **SCORE BREAKDOWN:** Security coverage 5 · Pipeline fit 8 · Deployment options 10 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 8
