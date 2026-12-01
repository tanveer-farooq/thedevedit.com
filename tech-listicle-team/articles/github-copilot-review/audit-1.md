VERDICT: REVISE

# Audit 1: github-copilot-review (2026-11-15, speed mode)

Sources: cache fetched 2026-11-15 for https://github.com/features/copilot/plans (bde43c9934aba754.txt) and https://github.com/features/copilot (ec57d26d0bcbdb41.txt). /ai-coding-assistants/ returns 200 today, so the source-check 404 is stale.

Passed: Free $0 / 2,000 completions / Haiku 4.5 and GPT-5 mini; Pro $10 "per user / month", unlimited completion and next edit suggestions, 3rd party agents (Claude Code and Codex); Pro+ $39, premium models including Opus, "4x+ included usage than Pro"; Max $100, priority access; agent mode Included on all four individual plans (table cell); SAML SSO and IP indemnity Not included on Free/Pro/Pro+/Max; VS Code, Visual Studio, CLI, MCP, scheduled agent tasks, pre-PR checks, model selection. Rubric: 2.25+1.70+1.275+1.125+1.275+0.90 = 8.525, shown 8.5, OK. Excluded vendors: none (JetBrains left out; Anthropic, OpenAI, Microsoft not listed). No em dashes. Paragraphs within limits. Links: only /ai-coding-assistants/ (live), rest [LINK PENDING].

## Fixes (exact find -> replace)

1. [claim] Business row is inferred. The "Pooled usage ... shared org-wide" row sits in the individual-plan table with every cell "Not included"; no rendered text ties it to Business or Enterprise.
FIND: | Business and Enterprise | See vendor pricing page | AI credits shared org-wide, with admin spending controls |
REPLACE: | Business and Enterprise | See vendor pricing page | Admins set usage limits and decide whether extra paid usage is allowed |

2. [claim] The plans table says delegating to third-party agents (Preview) needs Pro+ or Max. "Cloud agent" is wrong: the Pro card includes "Access to Copilot in the cloud".
FIND: - Cloud agent delegation needs Pro+ or Max.
REPLACE: - Delegating tasks to third-party agents (Preview) needs Pro+ or Max.

3. [claim] This Pro is ambiguous: delegation is Pro+ and Max only. Pro gets "access" to the agents.
FIND: - Delegates tasks to Claude and Codex agents.
REPLACE: - Pro includes access to Claude Code and Codex agents.

4. [claim] The source never says that SAML SSO needs a business plan. It only marks SAML SSO "Not included" on the individual plans.
FIND: The plans page marks SAML SSO as not included on Free, Pro, Pro+ and Max, so teams need a business plan.
REPLACE: The plans page marks SAML SSO as not included on Free, Pro, Pro+ and Max. Check the business plans on the vendor pricing page.

5. [claim] Same overstatement in the verdict.
FIND: GitHub Copilot is a low-cost coding assistant whose paid tiers add wide model choice, though SAML SSO needs a business plan.
REPLACE: GitHub Copilot is a low-cost coding assistant whose paid tiers add wide model choice, though SAML SSO is not included on individual plans.
