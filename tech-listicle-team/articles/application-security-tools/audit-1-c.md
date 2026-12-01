VERDICT: REVISE

# Audit 1, group C: tools #6 GitGuardian, #7 StackHawk (2026-11-15)

Lint: 0 FAIL, 3 WARN (one in scope: GitGuardian INTEGRATIONS has 11 names, aim 4 to 8). source-check: SH2 PARTIAL is a dash difference only. The cached page reads "Works inside Claude Code, Cursor, and Copilot — no context switch". The paraphrase is fine.
Sources: gitguardian.com/pricing and stackhawk.com/pricing/, both fetched 2026-11-15 (cache 153d3ef2eb9379b6.txt and 00e91b10ff841601.txt).
Excluded vendors: none in scope. GitLab, Bitbucket, Azure DevOps, Slack, Teams, Jira, ServiceNow, Claude Code, Codex and Antigravity are not on excluded-vendors.md. GitHub Copilot is an allowed exception.
All quotes match the page word for word. All prices match: GG Starter $0 for up to 25 devs with others by quote; SH Wingman $10/user/mo, 14-day trial, 50 scans/user/mo, Scale "Talk to us".

## Rubric errors (the sources support higher scores than the draft gives)

GitGuardian
- Remediation 4 -> 8. The page lists "AI IDE hooks (Claude Code, Cursor, GitHub Copilot CLI, VS Code...)" and "ggshield CLI + pre-commit hooks" (IDE feedback), plus Growth "Internal secrets monitoring: code, CI/CD, containers" (CI/CD). It has no automated fixes, so one item is missing.
- Pricing clarity 8 -> 7. Endpoint Protection and Premium Care are listed as "Add-on" with no price.
- New score: 1.2+1.5+1.2+1.05+1.5+0.8 = 7.25 -> 7.3

StackHawk
- Scan coverage 4 -> 5. DAST ("Modern DAST") and API ("API Security Testing") are both on the page: 2 of 7.
- Admin 6 -> 8. Scale lists "Teams, roles, SSO". Only audit logs are missing.
- Remediation 6 -> 10. It finds and fixes vulns, works inside the coding agent, and "tells CI whether the commit is clean".
- Pricing clarity 9 -> 8. The sales-only Scale tier costs 1. The "purchase additional scans" add-on is not priced, which costs 1.
- New score: 1.5+1.05+1.2+1.2+1.2+1.0 = 7.15 -> 7.2
- The table's "Not documented" for SSO is wrong. It should be "Yes (Scale)".

RE-RANK NEEDED (lead, beyond the find/replace caps): GitGuardian 7.3 and StackHawk 7.2 now beat Detectify 7.1 and Mend.io 7.1. The new order is #4 GitGuardian, #5 StackHawk, #6 Detectify, #7 Mend.io. Reorder the table rows and review sections, and update the `#n` tags. Also check whether any intro or FAQ text names the ranks.

## Fixes (find -> replace)

- `| Growth and Enterprise by quote | Yes (up to 25 devs) | Cloud + self-hosted | Yes (Growth) | 7.0 |` -> `| Growth and Enterprise by quote | Yes (up to 25 devs) | Cloud + self-hosted | Yes (Growth) | 7.3 |`
- `| Wingman $10/user/mo; Scale by quote | No (14-day trial) | Cloud | Not documented | 6.3 |` -> `| Wingman $10/user/mo; Scale by quote | No (14-day trial) | Cloud | Yes (Scale) | 7.2 |`
- `**Best secrets detection** · **7.0 /10**` -> `**Best secrets detection** · **7.3 /10**`
- `**Best testing inside coding agents** · **6.3 /10**` -> `**Best testing inside coding agents** · **7.2 /10**`
- `Scan coverage 4 · Deployment options 10 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 10 · Remediation workflow 4` -> `Scan coverage 4 · Deployment options 10 · Free and entry 8 · Pricing clarity 7 · Admin and compliance 10 · Remediation workflow 8`
- `Scan coverage 4 · Deployment options 7 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 6 · Remediation workflow 6` -> `Scan coverage 5 · Deployment options 7 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 8 · Remediation workflow 10`
- `Integrations include GitLab, Bitbucket, Azure DevOps, Slack, Microsoft Teams, Jira, ServiceNow, Claude Code, Cursor and GitHub Copilot CLI, per` -> `Integrations include GitLab, Bitbucket, Azure DevOps, Slack, Jira, Cursor and GitHub Copilot CLI, per`
- `[Wingman is $10/user/mo.](https://www.stackhawk.com/pricing/) with` -> `[Wingman is $10/user/mo](https://www.stackhawk.com/pricing/) with`
- `  - Wingman caps scans at 50 per user monthly.` -> `  - Wingman caps scans at 50 per user monthly; extra scans are unpriced.`
