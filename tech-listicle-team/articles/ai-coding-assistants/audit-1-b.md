VERDICT: PASS

# Audit 1, group B (#4 Claude Code, #5 Kiro) - 2026-11-15

Lint: 0 FAIL, 2 WARN (Codex and Kiro integrations counts); Kiro names 3+ items (SSO providers, MCP, S3), acceptable.

## Claims checked against today's cache (fetched 2026-11-15)
- Claude Code overview quotes (surfaces, git/PRs, Slack, lead agent, hooks, VS Code + Cursor install, GitLab CI/CD, Google Drive/Jira/Slack MCP): all found on code.claude.com/docs/en/overview.
- claude.com/pricing: Pro $17 annual / $20 monthly; Team Standard $20/seat annual ($25 monthly); no model training by default; Enterprise $20/seat + usage at API rates; SCIM, audit logs, custom retention on Enterprise: all found.
- kiro.dev/pricing: 50 credits/mo Free, $20/user/mo Pro, add-on $0.04, GovCloud ~20% higher: found (both wordings present; the source-check MISSING on R2b is a script-rendered FAQ, text is in cache).
- kiro.dev/enterprise: "Govern model use, MCP servers, and extensions from centralized registries with granular permissions" and SSO via Okta, Entra ID, AWS IAM Identity Center: found (R7 MISSING was a spacing artifact). No SCIM on page, so the con stands.
- kiro.dev data-protection: enterprise content not used for service improvement, 60-day input storage, customer S3 bucket: found.
- Nothing stronger than sources.

## Exclusions
No excluded vendors named in #4/#5. Cursor mention allowed. No GitHub product links or names beyond allowed.

## Rubric math
- Claude Code: .3x9 + .2x10 + .15x8 + .15x9 + .2x10 = 9.25 -> 9.3. Matches card and table.
- Kiro: .3x8 + .2x9 + .15x10 + .15x7 + .2x8 = 8.35 -> 8.4. Matches card and table.

## Optional (copy, not blocking)
- Claude Code INTEGRATIONS lists Slack twice ("Slack" and "Slack data"); fine to leave.
