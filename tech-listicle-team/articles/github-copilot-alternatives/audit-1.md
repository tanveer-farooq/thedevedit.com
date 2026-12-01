VERDICT: REVISE

# Audit 1: github-copilot-alternatives (2026-11-15, speed mode)

Sources: research-v2.md, source-check.md, and the page cache fetched today (2026-11-15, index.json). Every price cell and plan line was checked against the cached vendor text.

## Checks passed
- Prices and plan tables: all cells verbatim-supported. Copilot Pro $10 and Business $19 (Business is on docs.github.com/en/copilot/get-started/plans: "$19 USD per granted seat per month"), Cursor Plus $8 and Teams $30+/user, Codex Go $8, Plus $20, Business $20/user annual and $25 monthly, Claude Pro $17 annual or $20 monthly and Team Standard $20 annual, Kiro Free 50 credits, Pro $20/user, pooled $20/seat and $0.04/credit, GovCloud about 20%, Zed $0, Pro $10 with $5 tokens and +10%, Business $30, Antigravity $0 and $30/seat or $0 seat fee pay-as-you-go.
- Admin claims: Cursor SCIM on Enterprise only, Claude SCIM, audit logs and retention on Enterprise only (Team = No), Cline SSO/SCIM/audit logs, Kiro SSO via Okta/Entra/IAM Identity Center, Cursor SOC 2 Type II and ISO/IEC 27001:2022. All confirmed.
- Excluded vendors: none beyond the GitHub Copilot reference and Cursor. JetBrains is in Antigravity's and Cursor's source lists but the draft leaves it out. Correct.
- Rubric math: all 8 scores recompute correctly (round half up). Sub-scores match the stated deductions.
- Em dashes: none. Links: /ai-coding-assistants/, /open-source-llms/ and /ai-tools/ are live; the other internal links are marked [LINK PENDING].

## Fixes (find -> replace)

1. claim. Cline docs say it can "use a browser", not that it runs in one. The card line overstates its surfaces.
find: Cline is an open-source coding agent for your editor, terminal, desktop and browser that asks for your approval before every action.
replace: Cline is an open-source coding agent for your editor, terminal and desktop app that asks for your approval before every action.

2. copy. The FAQ answer has 3 sentences (limit is 2).
find: Yes. Zed and Cline both let you bring keys from model providers, so spend goes to your provider. For model options, see our
replace: Yes, Zed and Cline both let you bring keys from model providers, so spend goes to your provider. For model options, see our

## Optional (not blocking)
- claim. The table's Copilot Visit link goes to github.com/features/copilot/plans, which does not show the $19 Business price. You could add a docs link or leave it, since C4 supports the cell.
