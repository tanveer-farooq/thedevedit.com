VERDICT: REVISE

# Audit 1: claude-code-review/final.md (2026-11-15, speed mode)

Sources: cache fetched 2026-11-15 (claude.com/pricing -> eb3bbaf1174cb257.txt; code.claude.com/docs/en/overview -> 4d172810293234ce.txt). /ai-coding-assistants/ returns 200 today (source-check 404 is stale).

## Checks
- Claims: all overview quotes verbatim-found. "Same engine ... settings carry over" supported ("Each surface connects to the same underlying Claude Code engine, so your repo's CLAUDE.md files, settings, and MCP servers work across all of them"). GitLab CI/CD review, Slack to PR, Cursor install, skills: supported.
- Pricing: R16 was summary-only; re-verified verbatim from today's cache: Pro "$17 Per month with annual subscription discount", "$20 if billed monthly"; Team "$20 Per seat / month if billed annually. $25 if billed monthly"; premium "$100 Per seat / month if billed annually. $125 if billed monthly"; Enterprise "US$20/seat/month, billed annually, 20 seat minimum" + "usage at API rates"; Claude Code row "No Yes Yes Yes" (Free no); SSO Team yes; SCIM/audit logs No on Team, Yes Enterprise. One cell fails: Max is "$100 Per month", not "From $100" (a separate Ultra plan is $200).
- Excluded vendors: only Cursor and GitHub Copilot named. OK.
- Rubric: 2.85+1.8+1.35+1.275+0.7+0.8 = 8.775 -> 8.8. OK.
- Copy: no em dashes. Two paragraphs exceed 2 sentences (below).
- Links: /ai-coding-assistants/ live; /cursor-review/, /github-copilot-review/, submit page correctly [LINK PENDING].

## Fixes (exact, unique find -> replace)

1. [claim] `| Max | From $100/month | Claude Code with higher usage |` -> `| Max | $100/month | Claude Code with 5x Pro usage |`

2. [copy] `The same engine runs on every surface, so project settings carry over. It loses points for having no free plan.` -> `The same engine runs on every surface, so project settings carry over, though it loses points for having no free plan.`

3. [copy] `**Built a coding tool? Send it in.** We review every submission against the same rubric. Listing is free. Get your tool listed` -> `**Built a coding tool? Send it in.** We review every submission against the same rubric, and listing is free: get your tool listed`
