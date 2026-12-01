---
title: "Claude Code review"
seo_title: "Claude Code review | TheDevEdit"
meta_description: "Claude Code review from official docs: what it does, which Claude plan includes it, safety controls, real cost and alternatives. Score 8.7/10. Nov 2026."
slug: claude-code-review
url: /claude-code-review/
canonical: https://thedevedit.com/claude-code-review/
category: ai
content_type: review
structure: page-structures.md section 2 (docs-based per brief: section 2.5 Our test removed)
primary_keyword: claude code review (proposed)
secondary_keywords:
  - claude code pricing
  - is claude code worth it
  - claude code vs cursor
search_intent: commercial investigation (proposed)
target_audience: Engineering leads and developers deciding whether to roll out an agentic coding tool (proposed)
last_updated: 2026-11-15
item_count: 1
word_count: 1437
author: TheDevEdit Editorial Team
revision: 1
research: research.md
---

<!-- 2.1 HERO -->

`// TOOL REVIEW` · `UPDATED NOV 15, 2026`

[STRUCTURE NOTE: no rank label. Claude Code is not ranked in any live TheDevEdit list.]

[STRUCTURE NOTE: section 2.5 (Our test) was removed because this review is docs-only by user decision (brief, 2026-11-15). No test was run, so the page has no terminal block or stat tiles.]

# Claude Code review

Claude Code is Anthropic's agentic coding tool for the terminal, IDEs, desktop and web. We reviewed it from official docs, pricing and security pages only; nothing was tested hands-on.

**Score:** 8.7 /10 (docs-based)

Visit claude.com ↗ · Compare with others

By TheDevEdit Editorial Team · Docs-based review · Prices checked Nov 15, 2026

Vendors cannot pay for a score or a verdict. Some links may earn us a commission.

<!-- 2.2 TABS: Overview · Pricing · Alternatives -->

<!-- 2.3 OVERVIEW -->

`// OVERVIEW`

## What Claude Code does

[Anthropic's overview](https://code.claude.com/docs/en/overview) says "Claude Code is an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools." On git work, the same page says "It stages changes, writes commit messages, creates branches, and opens pull requests."

The [overview](https://code.claude.com/docs/en/overview) adds "Claude Code runs on several surfaces: the terminal, IDE extensions, a desktop app, and the web." It also notes "Most surfaces require a Claude subscription or Anthropic Console account."

**Screenshots**
- Fig 1: Homepage, first viewport [SCREENSHOT: for the user]
- Fig 2: Permission and sandbox docs [SCREENSHOT: for the user]
- Fig 3: Subagents docs [SCREENSHOT: for the user]

`// OUR VERDICT`

If your developers want an agent that edits, runs and commits code under clear permission rules, Claude Code is a strong pick. Its documented safety controls are broad, but it needs a paid Claude plan, and usage limits are stated only as multiples.

**WHAT WE LIKED**
- \+ Starts read-only, with sandboxed Bash and an undo menu
- \+ Subagents, MCP servers and hooks extend it
- \+ Same agent in the terminal, VS Code, Cursor, desktop and a cloud VM
- \+ Team plan adds SSO and no training on your content by default

**WHAT HELD IT BACK**
- – No free plan: Claude Code starts on Pro
- – Checkpoints skip files changed only by Bash commands
- – Usage limits are relative ("5x Pro usage"), not fixed quotas

## Key features

### Permissions and safety

[Anthropic's security page](https://code.claude.com/docs/en/security) says "Claude Code starts with read-only permissions." It also offers to "Sandbox Bash commands with filesystem and network isolation."

Admins keep a say: the [same page](https://code.claude.com/docs/en/security) notes "your organization can turn auto mode off" for its members.

### Undo with checkpoints

The [checkpointing docs](https://code.claude.com/docs/en/checkpointing) say "To undo edits, run /rewind or its alias /undo in your session to open the rewind menu." There is a gap: "A file that only Bash commands changed isn’t tracked and stays as it is."

### Project memory and hooks

The [memory docs](https://code.claude.com/docs/en/memory) say "CLAUDE.md files are markdown files that give Claude persistent instructions for a project, your personal workflow, or your entire organization."

The [hooks guide](https://code.claude.com/docs/en/hooks-guide) says "Hooks are user-defined shell commands." It also warns "Agent hooks are experimental and may change."

### Subagents and MCP

The [subagents docs](https://code.claude.com/docs/en/sub-agents) say "Each subagent runs in its own context window with a custom system prompt, specific tool access, and independent permissions."

Per the [MCP docs](https://code.claude.com/docs/en/mcp), "Claude Code can connect to hundreds of external tools and data sources through the Model Context Protocol (MCP)".

### Cloud sessions

The [cloud docs](https://code.claude.com/docs/en/claude-code-on-the-web) say "A cloud session is a Claude Code session that runs on cloud infrastructure instead of on your machine." Each one "runs in an isolated, Anthropic-managed VM."

### IDEs, SDK and cloud providers

The [VS Code docs](https://code.claude.com/docs/en/vs-code) say "The VS Code extension provides a native graphical interface for Claude Code, integrated directly into your IDE." The same page offers an "Install for Cursor" link.

The [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) says "The Agent SDK gives you the same tools, agent loop , and context management that power Claude Code, programmable in Python and TypeScript."

Teams on a cloud contract can [route Amazon Bedrock, Microsoft Foundry, or Google Cloud’s Agent Platform through an LLM gateway](https://code.claude.com/docs/en/third-party-integrations). For CI, the [GitLab docs page](https://code.claude.com/docs/en/gitlab-ci-cd) states "This integration is maintained by GitLab."

### Data handling

The [data usage page](https://code.claude.com/docs/en/data-usage) says "We will train new models using data from Free, Pro, Max, and Ultra accounts when this setting is on (including when you use Claude Code from these accounts)."

It also says "Claude Code clients store session transcripts locally in plaintext under ~/.claude/projects/ for 30 days by default" for session resumption.

`// SCORE BREAKDOWN`

## Score breakdown

Scores come from a documentation rubric, not hands-on tests. Each criterion has a literal rule, listed in our research notes with its sources.

| Criterion | Weight | Score |
|---|---|---|
| Agent capability | 30% | 8 |
| Oversight and safety | 20% | 9.5 |
| Surfaces and platforms | 15% | 10 |
| Pricing clarity and entry | 15% | 6 |
| Admin and data controls | 20% | 10 |
| **Total** | 100% | **8.7** |

- **Agent capability:** five of seven jobs documented; it runs Claude models only, and we found no self-hosted model option.
- **Oversight and safety:** half a point off because checkpoints don't track Bash-only file changes.
- **Surfaces and platforms:** terminal, IDE extension and web, with the CLI on macOS, Windows and Linux.
- **Pricing clarity and entry:** no free plan, Enterprise usage billed at API rates, and limits given as multiples.
- **Admin and data controls:** SSO, SCIM, audit logs, no training by default, retention controls, and ISO 27001 for its commercial products (Team, Enterprise, API).

<!-- 2.4 PRICING -->

`// PRICING`

## Pricing, checked Nov 15, 2026

| Plan | Price (as of Nov 2026) | What it includes |
|---|---|---|
| PRO | $17/month billed annually, $20 monthly | Cheapest plan with Claude Code; Free shows "Claude Code No" |
| MAX / ULTRA | $100 / $200 a month | Max: "5x Pro usage every 5 hours and every week"; Ultra: "10x Pro usage every week" with no 5-hour limit |
| TEAM / ENTERPRISE | Team $20 standard, $100 premium per seat (annual); Enterprise US$20/seat plus usage | Team lists "Claude Code and Claude Cowork" |

Source: [Claude pricing](https://claude.com/pricing), checked Nov 15, 2026. Team is "For teams of 2 to 150"; Enterprise is "US$20/seat/month, billed annually, 20 seat minimum." with usage at API rates.

**Real cost at scale:** Anthropic's [cost docs](https://code.claude.com/docs/en/costs) report "the average cost is around $13 per developer per active day and $150-250 per developer per month" across enterprise deployments. That is the vendor's figure, not ours.

<!-- 2.6 ALTERNATIVES -->

`// ALTERNATIVES`

## Claude Code alternatives

[STRUCTURE NOTE: 3 rows, not 4, and none scored. We did not run the rubric on them; OpenAI Codex was dropped because its docs URL redirects to a general hub.]

| Tool | Best for | Score | Review |
|---|---|---|---|
| Cu · Cursor | Teams that want an AI editor with cloud agents | not scored | [LINK PENDING: /cursor-review/] |
| GC · GitHub Copilot | Developers who want a free starting plan | not scored | [LINK PENDING: /github-copilot-review/] |
| Ki · Kiro | Teams that want pooled credits | not scored | [LINK PENDING] |

- [Cursor's pricing page](https://cursor.com/pricing) lists "Cloud agents & automations" on its higher plans.
- [GitHub Copilot's plans page](https://github.com/features/copilot/plans) has a Free plan "For getting started with GitHub Copilot."
- [Kiro's pricing page](https://kiro.dev/pricing/) offers "Credit pooling for teams of 2 or more".

<!-- 2.7 SIDEBAR -->

`// AT A GLANCE`

| Key | Value |
|---|---|
| Pricing | From $17/month on Claude Pro, billed annually (as of Nov 2026) |
| Free plan | None for Claude Code |
| Deployment | Local CLI, IDE extension, desktop app, cloud sessions |
| Operating systems | macOS 13.0+, "Windows 10 1809+ or Windows Server 2019+", Ubuntu 20.04+ |
| Extensions | MCP, hooks, subagents, Agent SDK (Python, TypeScript) |
| Maker | Anthropic |
| Latest release | 2.1.325, November 13, 2026 |

Requirements are from [the setup page](https://code.claude.com/docs/en/setup), which lists "4 GB+ RAM, x64 or ARM64 processor". The release is from the [changelog](https://code.claude.com/docs/en/changelog), whose top entry reads "2.1.325 November 13, 2026".

**APPEARS IN**

[STRUCTURE NOTE: Claude Code is not ranked in any live TheDevEdit list yet.]

<!-- FAQ -->

`// FAQ`

## FAQs about Claude Code

**Is Claude Code free?**
No. The Claude pricing table marks Claude Code "No" on Free and "Yes" from Pro, which costs $17 a month billed annually (as of Nov 2026).

**Is my code used for training?**
Yes, by default on consumer plans. [Claude's pricing table](https://claude.com/pricing) lists model training as "Opt-out" on Free, Pro, Max and Ultra, including Claude Code use from those accounts.

Team and Enterprise list "None by default".

**Does Claude Code work on Windows?**
Yes. Without Git for Windows, the [overview](https://code.claude.com/docs/en/overview) says "Claude Code uses PowerShell as the shell tool instead."

**Is Anthropic certified?**
Yes. [Anthropic's certifications page](https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained) lists "ISO 27001:2022" and SOC 2 Type I and Type II for its commercial products (Team, Enterprise, API).

## Bottom line

Pick Claude Code if your team already pays for Claude and wants a permission-first coding agent. Budget by usage, since limits are relative and enterprise spend averages $150-250 per developer a month by Anthropic's figures.

**Related:** [Claude Code vs Cursor] [LINK PENDING: /claude-code-vs-cursor/] · [Cursor review] [LINK PENDING: /cursor-review/] · [GitHub Copilot review] [LINK PENDING: /github-copilot-review/] · [AI coding assistants] [LINK PENDING: /ai-coding-assistants/]

Reviewed from docs by TheDevEdit Editorial Team. Updated Nov 15, 2026.

**About the author**

TheDevEdit Editorial Team. TheDevEdit's editorial team researches developer and AI tools from vendor documentation, pricing pages and changelogs, and updates each page when prices or plans change.
