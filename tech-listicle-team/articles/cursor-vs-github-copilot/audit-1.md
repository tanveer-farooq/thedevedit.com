VERDICT: REVISE

# Audit 1: cursor-vs-github-copilot/final.md (2026-11-15, speed mode)

Sources: research-v2.md, source-check.md, cache pages fetched 2026-11-15 (cursor.com/pricing, github.com/features/copilot/plans, docs.github.com/en/copilot/get-started/plans).

## Checks passed
- Prices verbatim in today's cache: Cursor Free $0, Plus $8, Premium $30, Super $100, Ultra $200, Teams $30+/user/month, Enterprise Custom; Copilot Free $0, Pro $10, Pro+ $39, Max $100, Business $19 and Enterprise $39 per granted seat.
- Bugbot from Premium up (pricing table: "AI code reviews via Bugbot — — ✓"), SAML/OIDC SSO on Teams, Grok-only Plus, third-party models billed separately: supported.
- Rubric math: Cursor 8.35 -> 8.4, Copilot 8.45 -> 8.5. Correct.
- Excluded vendors: only Cursor and GitHub Copilot named. No em dashes. Paragraphs within 2 sentences/45 words.
- Links: /ai-coding-assistants/, /ai-agents/, /open-source-llms/, /ai-productivity-tools/ all return 200 today.

## Fixes (exact find -> replace)

1. [claim] Copilot plans page shows PR code review only for Pro, Pro+ and Max ("Pull request reviews in GitHub Free plan Not included Pro plan Included Pro+ plan Included Max plan Included"). Business/Enterprise are not on that table, so "all/every paid plan" is stronger than the source.
- `| Code review | Bugbot (Premium and up) | All paid plans |` -> `| Code review | Bugbot (Premium and up) | Pro, Pro+ and Max |`
- `Winner: GitHub Copilot, since review comes with every paid plan.` -> `Winner: GitHub Copilot, since review comes with Pro, Pro+ and Max.`
- `- Code review on every paid plan` -> `- Code review on Pro, Pro+ and Max`
- `Yes. Cursor uses Bugbot on Premium and higher plans, and Copilot code review is available on all paid Copilot plans.` -> `Yes. Cursor uses Bugbot on Premium and higher plans, and Copilot lists pull request reviews on Pro, Pro+ and Max.`

2. [claim] Plans page shows SAML SSO "Not included" on Free, Pro, Pro+ and Max; no fetched source says SSO is on organization plans.
- `so SSO sits on organization plans.` -> `so SAML SSO is not part of any individual plan.`

3. [claim] "tied to enterprise accounts" is looser than the docs ("Designed for enterprises using GitHub Enterprise Cloud"). Keep the generic wording but match the source and avoid naming another GitHub product.
- `- Enterprise plan tied to enterprise accounts` -> `- Enterprise plan designed for enterprise customers`

4. [copy] Verdict line overstates price: Copilot is cheaper on Business vs Teams, but Pro+ ($39) costs more than Premium ($30).
- `and you want lower seat prices.` -> `and you want lower team seat prices.`

## Notes (no fix required)
- cursor.com/pricing today mixes Grok/X features into Cursor plans; article reports only Cursor-relevant cells. Recheck before publish.
