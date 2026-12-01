VERDICT: REVISE

# Audit 1-b: devops-security-tools final.md, tools #4-#5 (GitGuardian, Infisical) - 2026-11-15

Lint: 0 FAIL, 3 WARN (meta 166 chars, "ultimate" x4, JFrog 168 words; none in scope).
Exclusions: GitGuardian, Infisical not listed; integrations named (GitLab, Bitbucket, Azure DevOps, Jira, ServiceNow, Slack, Teams, Okta, Entra ID, AWS/GCP KMS) not listed; Cursor is an allowed exception; no GitHub mention in scope.

## GitGuardian (#4) - PASS
Live https://www.gitguardian.com/pricing today confirms: "Up to 25 devs", "ggshield CLI + pre-commit hooks", "CI/CD, container registries, AI agent configs", AI IDE hooks (Claude Code, Cursor, VS Code, AWS Kiro listed), "Self-hosted deployment available", "SSO (SAML 2.0) + SCIM", custom RBAC + "12-month audit log retention" on Enterprise, Slack/Jira/ServiceNow/Teams, Contact sales on paid plans.
Math: 6*.3+9*.15+10*.1+8*.15+8*.1+8*.2 = 7.75 -> 7.8. OK.

## Infisical (#5) - REVISE
1. Live https://infisical.com/pricing states "SOC 2 Type II" (Advanced plan and Compliance & governance row). The con "no SOC 2 statement" is false. Admin goes 8 -> 9 (only policy enforcement missing). New score: 5*.3+8*.15+10*.1+10*.15+9*.1+9*.2 = 7.9. Infisical now outranks GitGuardian (7.8) and ties Doppler (7.9): lead must reorder #2-#5 (tie-break per house rule) and update rank badges, picks and table order.
2. "MIT licensed and free to self-host" text is not on the pricing page today (only schema license=MIT; the page also lists "Self-hosting or Dedicated" under Enterprise and says self-hosted pricing differs). "Free to self-host" is unsourced; soften everywhere.
3. Pricing page now says "Secret scanning is a paid add-on to Enterprise" (Free has up to 25 devs); "built-in" overstates. The docs-page `infisical scan`/pre-commit claims are verified live.
Verified OK: Free 5 identities, Pro $20 annual/$23 monthly per identity, Advanced $40, Enterprise custom, 10 secret syncs on Free, Pro 30-day audit, SAML SSO on Pro, Okta/Azure AD.

## Fixes (find -> replace, each find unique)
- `**7.7 /10**` -> `**7.9 /10**`
- `| 7.7 |` -> `| 7.9 |`
- `Pricing clarity 9 · Admin and compliance 8` -> `Pricing clarity 9 · Admin and compliance 9`
- `  - We found no SOC 2 statement on pages read.` -> `  - Secret scanning beyond 25 developers is a paid Enterprise add-on.`
- `with built-in secret scanning that you can self-host for free or run in its cloud` -> `with secret scanning that you can self-host or run in its cloud`
- `Its [core platform is MIT-licensed and free to self-host](https://infisical.com/pricing)` -> `It is [MIT-licensed open source with a self-hosted option](https://infisical.com/pricing)`
- `  - MIT-licensed core is free to self-host.` -> `  - MIT-licensed, with a self-hosted option.`
- `Infisical's MIT-licensed core is also free to self-host.` -> `Infisical is also MIT-licensed open source.`
- `MIT-licensed core, free to self-host, with secret scans.` -> `MIT-licensed, self-hostable, with secret scans.`
- `open-source secrets you can self-host` -> `open-source secrets with a self-hosted option`
- Lead: reorder ranking for Infisical 7.9 (badges `#5`, table rows, FAQ order if ranked).
