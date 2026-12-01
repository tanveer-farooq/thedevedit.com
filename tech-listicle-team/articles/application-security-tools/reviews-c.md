`#6` `GG`

### GitGuardian

**Best secrets detection** · **7.0 /10** (editorial score) · [Visit GitGuardian ↗](https://www.gitguardian.com/pricing)

GitGuardian is a secrets detection platform with real-time scanning, honeytokens and SAML SSO, free for teams of up to 25 developers.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** GitGuardian scores full marks on deployment and admin controls. Its [pricing page](https://www.gitguardian.com/pricing) lists "SSO (SAML 2.0) + SCIM", "12-month audit log retention" and "Self-hosted deployment + GitGuardian Bridge". Scan coverage scores low because it covers secrets only.
- **WHO IT'S FOR:** Security teams that need to find and stop leaked credentials across repos, CI and developer machines.
- **STANDOUT FEATURES:**
  - **Real-time scanning:** Starter includes ["Unlimited real-time scanning"](https://www.gitguardian.com/pricing) at $0.
  - **Pre-commit checks:** ["ggshield CLI + pre-commit hooks"](https://www.gitguardian.com/pricing) catch secrets before they are pushed.
  - **Honeytokens:** Enterprise lists ["NHI Governance (Honeytoken included)"](https://www.gitguardian.com/pricing).
  - **Custom detectors:** Enterprise adds ["Custom regex detectors"](https://www.gitguardian.com/pricing) for in-house secret formats.
- **INTEGRATIONS:** Integrations include GitLab, Bitbucket, Azure DevOps, Slack, Microsoft Teams, Jira, ServiceNow, Claude Code, Cursor and GitHub Copilot CLI, per [GitGuardian's pricing page](https://www.gitguardian.com/pricing).
- **PRICING:** As of Nov 2026, [Starter is $0](https://www.gitguardian.com/pricing) for up to 25 developers; Growth, Business and Enterprise are by quote ("Let's Talk").
- **PROS:**
  - Free Starter plan needs no credit card.
  - SAML SSO and SCIM on Growth and Enterprise.
  - Self-hosted deployment is available on Enterprise.
- **CONS:**
  - Covers secrets only, not code or dependency flaws.
  - We found no published paid price on its pricing page.
  - Starter historical scanning is capped at 500 detections.
- **SCORE BREAKDOWN:** Scan coverage 4 · Deployment options 10 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 10 · Remediation workflow 4

`#7` `SH`

### StackHawk

**Best testing inside coding agents** · **6.3 /10** (editorial score) · [Visit StackHawk ↗](https://www.stackhawk.com/pricing/)

StackHawk is an attacker-style app tester that runs inside Claude Code, Cursor and GitHub Copilot, then rescans to verify each fix.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** StackHawk puts security testing where AI-assisted code gets written. Its [pricing page](https://www.stackhawk.com/pricing/) says Wingman "Works inside Claude Code, Cursor, and Copilot, no context switch." It also publishes a clear $10 per user price.
- **WHO IT'S FOR:** Developers shipping code with coding agents who want running-app tests before merge.
- **STANDOUT FEATURES:**
  - **Agent-native testing:** it ["Auto-configures and boots your app, then tests it the way an attacker would."](https://www.stackhawk.com/pricing/)
  - **Fix and verify:** Wingman ["Finds and fixes vulns in the same session, then rescans to verify the fix held."](https://www.stackhawk.com/pricing/)
  - **Attestation:** it hands security teams a record that ["this commit was tested, these issues are closed."](https://www.stackhawk.com/pricing/)
  - **Attack surface discovery:** Scale finds ["the apps, APIs, and endpoints you didn't know you had."](https://www.stackhawk.com/pricing/)
- **INTEGRATIONS:** Integrations include Claude Code, Cursor, GitHub Copilot, Codex and Antigravity, per [StackHawk's pricing page](https://www.stackhawk.com/pricing/).
- **PRICING:** As of Nov 2026, [Wingman is $10/user/mo.](https://www.stackhawk.com/pricing/) with a 14-day free trial and 50 scans per user monthly; Scale is "Talk to us".
- **PROS:**
  - Published $10 per user monthly price.
  - Unlimited apps on both plans.
  - Rescans confirm each fix held.
- **CONS:**
  - No free tier, only a 14-day trial.
  - We found no self-hosted option on its pricing page.
  - Wingman caps scans at 50 per user monthly.
- **SCORE BREAKDOWN:** Scan coverage 4 · Deployment options 7 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 6 · Remediation workflow 6
