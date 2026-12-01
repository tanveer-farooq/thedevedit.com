# Research: Cursor vs GitHub Copilot
Date: 2026-11-15

## Inputs
| Field | Value |
|---|---|
| slug | cursor-vs-github-copilot (approved in queue.md #21) |
| content_type / structure | compare / page-structures.md section 3 |
| tools_covered | Cursor, GitHub Copilot (both ALLOWED EXCEPTIONS in excluded-vendors.md) |
| test_data | not provided. Brief: docs-based only, drop every "our test" section |
| primary_keyword | cursor vs github copilot (proposed: the exact head-to-head query; Ahrefs not called, this account's Ahrefs access is limited to demo keywords per MEMORY) |
| secondary_keywords | cursor vs copilot; github copilot vs cursor; cursor pricing vs copilot pricing (proposed: natural variants of the same query) |
| target_audience | engineering leads and developers choosing a paid AI coding tool for themselves or a team (proposed: B2B default in content.md) |
| search_intent | commercial investigation (proposed: "X vs Y" queries compare before buying) |
| byline | TheDevEdit Editorial Team (queue.md standing rule 3) |
| item_count | 2 |

## Search intent and SERP notes
- Readers want: price difference, which works in their current editor, agent features, team/admin controls, a verdict per use case.
- Gaps to fill: many comparisons predate Copilot's AI-credit plans and Cursor's 2026 plan ladder (Plus/Premium/Super/Ultra). This page uses prices checked Nov 15, 2026.

## Methodology
- Docs-based only: official docs, pricing pages, security pages. No hands-on testing. No "our test" section (brief).
- Scores: editorial rubric below, applied literally to documented facts. Weights sum to 100%.
- Alternatives: 3 coding tools from vendors not on excluded-vendors.md, each with an official docs definition. Not scored (no rubric run for them); structure note in draft.

### Rubric (docs-based, literal)
| Criterion | Weight | Rule |
|---|---|---|
| Agent features | 25% | 2 points each for documented: local agent, cloud agent, PR code review, MCP support, terminal CLI (max 10) |
| Editor reach | 20% | IDE families documented: 4+ = 10; 2 to 3 = 7; 1 = 4 |
| Price for full agent stack | 20% | Lowest individual monthly price that includes both cloud agent and PR code review: up to $10 = 10; up to $20 = 8; up to $30 = 6; above = 4 |
| Team admin and data | 20% | 2 points each for documented: SSO, SCIM, no training on team/business data by default, audit log, published third-party security certification (max 10) |
| Free plan | 15% | Free plan with agent access and a stated numeric allowance = 10; with agent access, no number = 8; no free plan = 0 |

### Score sheet
| Criterion | Cursor | Evidence | GitHub Copilot | Evidence |
|---|---|---|---|---|
| Agent features | 10 (local agent, cloud agents, Bugbot, MCP, CLI) | X3, X4, X5, X7, X6 | 10 (IDE agent, cloud agent, code review, MCP, CLI) | G2, G3, G4, G6, G2 |
| Editor reach | 7 (own editor + one third-party IDE family listed among integrations, an excluded vendor not named on the page) | X1, X11 | 10 (5 IDE families listed) | G2 |
| Price for full agent stack | 6 (Premium $30/month) | X8 | 10 (Pro $10/month) | G5 |
| Team admin and data | 10 (SSO, SCIM, Privacy Mode on by default for teams, certifications, Enterprise audit logs; rev. 1 per audit-1 blocker 1) | X8, X10, X9, X13 | 8 (SSO, SCIM, no training on Business/Enterprise data, 180-day audit log; trust page rendered only a heading, certification not credited) | G9, G7, G8, AT-C126 |
| Free plan | 8 ("Limited agent requests", no number) | X8 | 10 (agent mode, 2,000 completions/month) | G6 |

Math (weights 0.25, 0.20, 0.20, 0.20, 0.15):
- Cursor (rev. 1): 2.50 + 1.40 + 1.20 + 2.00 + 1.20 = 8.30 → 8.3
- GitHub Copilot: 2.50 + 2.00 + 2.00 + 1.60 + 1.50 = 9.60 → 9.6

## Item dossiers
- **Cursor** (cursor.com): standalone AI editor plus CLI, cloud agents, Bugbot PR review. Plans Free, Plus $8 (Grok only), Premium $30, Super $100, Ultra $200, Teams $30+/user, Enterprise custom.
- **GitHub Copilot** (GitHub, Microsoft): assistant inside existing IDEs, CLI, GitHub.com and Mobile. Plans Free, Pro $10, Pro+ $39, Max $100, Business $19/seat, Enterprise $39/seat; usage in AI credits.

## Excluded-vendor check
| Name on page | Company | Listed? | Note |
|---|---|---|---|
| Cursor | Anysphere | Yes, ALLOWED EXCEPTION | |
| GitHub Copilot | GitHub (Microsoft) | GitHub listed, Copilot ALLOWED EXCEPTION | "GitHub" appears only as part of Copilot's own surfaces (GitHub.com, GitHub Mobile) |
| Visual Studio Code, Visual Studio | Microsoft | No | |
| Eclipse | Eclipse Foundation | No | |
| Xcode | Apple | No | |
| GitLab, Bitbucket, Azure DevOps, Slack, Linear | various | No | Cursor integrations named on page |
| JetBrains | JetBrains | **Yes, excluded** | Appears in Cursor and Copilot docs; NOT named on page |
| Grok | xAI | No | |
| Claude Code | Anthropic | No | Alternative |
| Gemini Code Assist | Google | No | Alternative |
| Kiro | kiro.dev | No | Alternative |
| Windsurf, Tabnine, Devin | Cognition / Tabnine | Yes, excluded | Not used |

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| X1 | Cursor definition | https://cursor.com/docs | 1 | 2026-11-15 | "Cursor is a coding agent for building ambitious software." |
| X2 | Cursor Tab | https://cursor.com/docs/tab/overview | 1 | 2026-11-15 | "Tab is Cursor's AI-powered autocomplete." / "It suggests code as you type, based on your recent edits, surrounding code, and linter errors." |
| X3 | Cursor Agent (reuses F76) | https://cursor.com/docs/agent/overview | 1 | 2026-11-14 | "can complete complex coding tasks independently, run terminal commands, and edit code" |
| X4 | Cursor cloud agents | https://cursor.com/docs/cloud-agent | 1 | 2026-11-15 | "run in isolated VMs in the cloud with full development environments" |
| X5 | Bugbot and hosts | https://cursor.com/docs/bugbot | 1 | 2026-11-15 | "Bugbot reviews pull requests and identifies bugs, security issues, and code quality problems." / hosts incl. GitLab, Bitbucket, Azure DevOps Services |
| X6 | Cursor CLI (reuses F74) | https://cursor.com/docs/cli/overview | 1 | 2026-11-14 | "Cursor CLI lets you interact with AI agents directly from your terminal to write, review, and modify code." |
| X7 | Cursor MCP (reuses F75) | https://cursor.com/docs/mcp | 1 | 2026-11-14 | "enables Cursor to connect to external tools and data sources" |
| X8 | Cursor plans and prices (re-checked) | https://cursor.com/pricing | 3 | 2026-11-15 | Free "$0/month", "Limited agent requests" / Plus "$8/month", "*Only Grok models are available on this plan" / Premium $30 "Cloud agents & automations", "Code hosting & AI code reviews" / Super $100 / Ultra $200 / Teams "$30+" per user per month, "SAML/OIDC SSO" / Enterprise custom, "SCIM seat management" / "3rd party models are available in Cursor, billed separately by usage" |
| X9 | Cursor certifications | https://cursor.com/security | 2 | 2026-11-15 | "Cursor holds AIUC-1, ISO/IEC 27001:2022, and ISO/IEC 42001:2023 certifications, along with a SOC 2 Type II attestation." |
| X10 | Cursor Privacy Mode default for teams | https://cursor.com/help/security-and-privacy/privacy | 1 | 2026-11-15 | "For teams, Privacy Mode is enabled by default for all team members." / "With Privacy Mode enabled, your code is never used for training." |
| X11 | Cursor integrations | https://cursor.com/docs | 1 | 2026-11-15 | "GitHub, GitLab, Azure DevOps, Bitbucket, JetBrains, Slack, Linear, and more" (draft names only GitLab, Azure DevOps, Bitbucket, Slack, Linear) |
| G1 | Copilot definition (reuses C122) | https://docs.github.com/en/copilot/get-started/about-github-copilot | 1 | 2026-11-15 | "GitHub Copilot is an AI assistant that helps you write, understand, and ship software." |
| G2 | Copilot surfaces | https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot | 1 | 2026-11-15 | IDE row "Visual Studio Code, Visual Studio, JetBrains IDEs, Eclipse, and XCode" / CLI "Working with Copilot from the terminal, including repeatable command-line workflows." / GitHub Mobile "Chatting with Copilot while away from your main development environment." |
| G3 | Copilot cloud agent; cloud experience needs paid plan | https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent | 1 | 2026-11-15 | "can edit files and run tests and linters in a cloud development environment, rather than your local IDE." / "available to users with a paid Copilot plan" |
| G4 | Copilot code review | https://docs.github.com/en/copilot/concepts/agents/code-review | 1 | 2026-11-15 | "Copilot reviews your pull requests, identifies issues, and suggests fixes you can apply in a couple of clicks." |
| G5 | Copilot plan prices and credits (re-checked) | https://docs.github.com/en/copilot/get-started/plans | 1 | 2026-11-15 | "$10 USD per month" / "$39 USD per month." / "$100 USD per month" / "$19 USD per granted seat per month" / "$39 USD per granted seat per month" / "Limited to 2000 completions per month on Copilot Free." / "Auto model selection only." / Pro, Pro+, Max include "Copilot in the cloud" and code review (table) / Business "Total per user per month: 1,900." |
| G6 | Copilot Free: agent mode, MCP (reuses F41) | https://github.com/features/copilot/plans | 3 | 2026-11-14 | "2,000 completions per month" / Agent mode: Included / "Integrates with MCP servers": Included / "1 AI credit = $0.01 USD" |
| G7 | No training on Business/Enterprise data (reuses C123) | https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies | 1 | 2026-11-14 | "GitHub does not use Copilot Business or Copilot Enterprise customer data to train AI models." |
| G8 | Copilot audit log (reuses C124) | https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs | 1 | 2026-11-14 | "The audit log retains events for the last 180 days." |
| G9 | Copilot Business SCIM and optional SAML SSO (reuses C143) | https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business | 1 | 2026-11-14 | "provisioning managed user accounts from an identity provider (IdP) using SCIM" / "Optionally, you can configure SAML single sign-on (SSO)" |
| G10 | Individual training opt-out setting (reuses F42) | https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies | 1 | 2026-11-14 | "Allow GitHub to use my data for AI model training" |
| X12 | Cursor Privacy Mode enabled in settings or by admin (reuses C115/F77) | https://cursor.com/security | 2 | 2026-11-14 | "Privacy Mode can be enabled in settings or by a team or enterprise admin." |
| X13 (rev. 1) | Cursor Enterprise audit logs | https://cursor.com/pricing | 3 | 2026-11-15 | "Audit logs and service accounts" (Enterprise; audit-1 blocker 1) |
| X2b (rev. 1) | Tab final URL | https://cursor.com/help/ai-features/tab | 1 | 2026-11-15 | "Tab is Cursor's AI-powered autocomplete." / "It suggests code as you type, based on your recent edits, surrounding code, and linter errors." |
| G3b (rev. 1) | Cloud agent final URL | https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github | 1 | 2026-11-15 | "It can edit files and run tests and linters in a cloud development environment, rather than your local IDE." / "available to users with a paid Copilot plan" |
| G4b (rev. 1) | Code review final URL; Free excludes code review | https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review | 1 | 2026-11-15 | "Copilot reviews your pull requests, identifies issues, and suggests fixes you can apply in a couple of clicks." / "on the Copilot Free plan, which does not include Copilot code review" |
| G11 | Copilot code review languages | https://docs.github.com/en/copilot/concepts/agents/code-review | 1 | 2026-11-15 | "Copilot code review reviews code written in any language, and provides feedback." |
| G12 | Copilot Free review limited to selection in VS Code | https://docs.github.com/en/copilot/get-started/plans | 1 | 2026-11-15 | "Review selection" (Free column, VS Code only, per table) |
| A1 | Claude Code definition | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "Claude Code is an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools." |
| A2 | Gemini Code Assist definition, editions | https://developers.google.com/gemini-code-assist/docs/overview | 1 | 2026-11-15 | "Gemini Code Assist offers AI-powered assistance to help your development team build, deploy, and operate applications throughout the software development lifecycle." |
| A3 | Kiro definition, specs | https://kiro.dev/docs/ | 1 | 2026-11-15 | "Kiro is an AI-powered development environment that helps you build software from prototype to production." / "Plan a feature with requirements, design, and tasks." |

## Gaps and open questions
1. Copilot's trust page (copilot.github.trust.page) rendered only a heading (AT-C126); no certification credited to Copilot.
2. Cursor audit log not checked; not credited (rubric 8, not 10).
3. Copilot plans table was cut off for Business/Enterprise rows on cloud agent and code review; the draft claims those only for Pro, Pro+ and Max.
4. Copilot's IDE list and Cursor's integration list include JetBrains (excluded). The page omits that name; Cursor's editor-reach score credits it as "one third-party IDE family".
5. Alternatives are unscored: no rubric run for them. Human/lead decision whether to score them.
6. /cursor-review/, /github-copilot-review/, alternatives pages and /ai-coding-assistants/ are not built: links marked [LINK PENDING].
7. Screenshots: none; marked for the user.

## Internal link candidates
- /ai-coding-assistants/ "AI coding assistants" [LINK PENDING]
- /cursor-review/, /github-copilot-review/ [LINK PENDING]
- /claude-code-vs-cursor/ [LINK PENDING]
- /ai-tools/ "top AI tools" (live)
- /free-ai-tools/ "free AI tools" (live)
