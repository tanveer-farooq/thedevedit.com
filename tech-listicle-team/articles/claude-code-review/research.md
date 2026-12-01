# Research: Claude Code review
Date: 2026-11-15

## Inputs
| Field | Value |
|---|---|
| slug | claude-code-review (page-structures.md section 0: `/<tool>-review/`) |
| content_type / structure | review / page-structures.md section 2 |
| tools_covered | Claude Code (Anthropic; not on excluded-vendors.md) |
| test_data | not provided. Brief: docs-based only, drop every "our test" section |
| primary_keyword | claude code review (proposed: the exact review query; Ahrefs account is demo-only per MEMORY, not called) |
| secondary_keywords | claude code pricing; is claude code worth it; claude code vs cursor (proposed: natural review follow-ups) |
| target_audience | Engineering leads and developers deciding whether to roll out an agentic coding tool (proposed: B2B default) |
| search_intent | commercial investigation (proposed: "<tool> review" readers are evaluating before buying) |
| byline | TheDevEdit Editorial Team (queue.md standing rule 3; same About block as cypress-vs-playwright) |
| item_count | 1 |
| category | ai |

## Search intent and SERP notes
- Readers want: what Claude Code does, which plan includes it, real monthly cost, safety controls, IDE support, and how it compares with Cursor and GitHub Copilot.
- Gaps to fill: many reviews predate the desktop app, cloud sessions, the Ultra plan and current Team prices. Prices here checked Nov 15, 2026.
- SERP not fetched (speed rules; Ahrefs demo-only).

## Methodology
- Docs-based only: code.claude.com docs, claude.com/pricing, Anthropic's certifications page and the changelog. No hands-on testing; section 2.5 (Our test) removed per coordinator rule, noted in the header.
- Fresh sources: every URL below was fetched by source-check.mjs on 2026-11-15 (pages older than 2 hours refetched with `--max-age-h 2`). Sibling research rows and facts/claude.com.md used only as a source map.
- Excluded-vendor check: JetBrains is excluded, so the JetBrains plugin is not mentioned. "GitHub" appears only inside "GitHub Copilot" (the overview's CI sentence names another GitHub product, so it is not quoted). GitLab, Amazon, Google, Microsoft, Cursor and Kiro (AWS) are not excluded or are allowed exceptions.
- Alternatives: Cursor, GitHub Copilot, Kiro. Not scored. OpenAI Codex dropped: its docs URL redirects to a general ChatGPT docs hub with no quotable product sentence.

### Rubric (docs-based, literal; first review in the AI coding group, so these five criteria and weights become the group standard)
| Criterion | Weight | Rule |
|---|---|---|
| Agent capability | 30% | 10 = all seven, minus 1 each missing: (1) multi-file edits, (2) runs commands or tests, (3) git and PR workflow, (4) parallel or background agents, (5) MCP or equivalent tool protocol, (6) choice of model vendor (non-Anthropic models), (7) self-hosted or bring-your-own-model deployment |
| Oversight and safety | 20% | Start at 10, minus 1 per missing control: (a) permission modes with approval, (b) sandboxed commands, (c) undo/checkpoints (minus 0.5 if documented to miss some changes), (d) deterministic hooks, (e) organization can restrict modes |
| Surfaces and platforms | 15% | 2.5 points each: terminal, IDE extension, web or cloud sessions, all three OSes for the main surface. Item "editor coverage beyond VS Code family" dropped: the only one documented is from an excluded vendor |
| Pricing clarity and entry | 15% | Start at 10: minus 2 if no free plan includes the tool; minus 1 for usage billed on top of a seat price; minus 1 if usage limits are stated only as relative multiples |
| Admin and data controls | 20% | Start at 10, minus 1 per element not found on a business plan that includes the tool: SSO, SCIM, audit logs, no training by default, retention controls, compliance certification |

Neutral source of each item (revision 1, audit-1 R1): items are the jobs and surfaces common to the Cursor, GitHub Copilot and Kiro pricing and product pages and to buyer questions for any AI coding tool; written before applying them to Claude Code.

### Score sheet
| Criterion | Score | Evidence |
|---|---|---|
| Agent capability | 8 (1-5 yes; 6 no: Claude models only, also via Bedrock/Foundry/Google; 7 no: none documented) | CC1, CC2, CC5, CC7, CC8, CC18 |
| Oversight and safety | 9.5 (a yes, b yes, c partial -0.5, d yes, e yes) | CC9, CC10, CC11, CC12, CC13 |
| Surfaces and platforms | 10 (terminal, IDE, web, three OSes) | CC3, CC14, CC16 |
| Pricing clarity and entry | 6 (no free plan -2; Enterprise usage at API rates -1; "5x Pro usage" multiples -1) | P1, P2, P3 |
| Admin and data controls | 10 (SSO, no-training on Team; SCIM, audit logs, retention on Enterprise; ISO 27001 / SOC 2) | P3, P4, SEC1 |
| **Weighted total** | 2.4 + 1.9 + 1.5 + 0.9 + 2.0 = **8.7** | |

## Item dossier
- Claude Code: Anthropic's agentic coding tool; terminal, IDE, desktop and web surfaces; included from Claude Pro ($17/month annual) upward, not on Free.
- Extends through MCP, CLAUDE.md, hooks, subagents and the Agent SDK; runs on macOS, Windows and Linux.
- Limits: checkpoints skip Bash-only file changes; usage limits are relative; enterprise spend averages are vendor-reported.

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| CC1 | Definition: reads codebase, edits files, runs commands | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "Claude Code is an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools." |
| CC2 | Git work | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "It stages changes, writes commit messages, creates branches, and opens pull requests." |
| CC3 | Surfaces; most need subscription or Console account | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "Claude Code runs on several surfaces: the terminal, IDE extensions, a desktop app, and the web." / "Most surfaces require a Claude subscription or Anthropic Console account." |
| CC4 | Windows shell note | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "If Git for Windows is not installed, Claude Code uses PowerShell as the shell tool instead." |
| CC5 | MCP | https://code.claude.com/docs/en/mcp | 1 | 2026-11-15 | "Claude Code can connect to hundreds of external tools and data sources through the Model Context Protocol (MCP)" |
| CC6 | CLAUDE.md | https://code.claude.com/docs/en/memory | 1 | 2026-11-15 | "CLAUDE.md files are markdown files that give Claude persistent instructions for a project, your personal workflow, or your entire organization." |
| CC7 | Subagents own context | https://code.claude.com/docs/en/sub-agents | 1 | 2026-11-15 | "Each subagent runs in its own context window with a custom system prompt, specific tool access, and independent permissions." |
| CC8 | Cloud sessions, isolated VM | https://code.claude.com/docs/en/claude-code-on-the-web | 1 | 2026-11-15 | "A cloud session is a Claude Code session that runs on cloud infrastructure instead of on your machine." / "each session runs in an isolated, Anthropic-managed VM." |
| CC9 | Read-only by default; org can turn auto mode off | https://code.claude.com/docs/en/security | 1 | 2026-11-15 | "Claude Code starts with read-only permissions." / "your organization can turn auto mode off" |
| CC10 | Sandboxed Bash | https://code.claude.com/docs/en/security | 1 | 2026-11-15 | "Sandbox Bash commands with filesystem and network isolation." |
| CC11 | Checkpoints and their gap | https://code.claude.com/docs/en/checkpointing | 1 | 2026-11-15 | "To undo edits, run /rewind or its alias /undo in your session to open the rewind menu" / "A file that only Bash commands changed isn’t tracked and stays as it is." |
| CC12 | Hooks deterministic | https://code.claude.com/docs/en/hooks-guide | 1 | 2026-11-15 | "Hooks are user-defined shell commands." / "which gives you deterministic control" |
| CC13 | Agent hooks experimental | https://code.claude.com/docs/en/hooks-guide | 1 | 2026-11-15 | "Agent hooks are experimental and may change." |
| CC14 | System requirements | https://code.claude.com/docs/en/setup | 1 | 2026-11-15 | "Windows 10 1809+ or Windows Server 2019+" / "4 GB+ RAM, x64 or ARM64 processor" |
| CC15 | Desktop Linux in beta | https://code.claude.com/docs/en/desktop | 1 | 2026-11-15 | "Get Claude for Linux (beta)" |
| CC16 | VS Code extension; installs in Cursor | https://code.claude.com/docs/en/vs-code | 1 | 2026-11-15 | "The VS Code extension provides a native graphical interface for Claude Code, integrated directly into your IDE." / "Install for Cursor" |
| CC17 | Agent SDK | https://code.claude.com/docs/en/agent-sdk/overview | 1 | 2026-11-15 | "The Agent SDK gives you the same tools, agent loop , and context management that power Claude Code, programmable in Python and TypeScript." |
| CC18 | Cloud providers | https://code.claude.com/docs/en/third-party-integrations | 1 | 2026-11-15 | "route Amazon Bedrock, Microsoft Foundry, or Google Cloud’s Agent Platform through an LLM gateway" |
| CC19 | GitLab integration maintained by GitLab | https://code.claude.com/docs/en/gitlab-ci-cd | 1 | 2026-11-15 | "This integration is maintained by GitLab." |
| CC20 | Enterprise average cost (vendor-reported) | https://code.claude.com/docs/en/costs | 1 | 2026-11-15 | "the average cost is around $13 per developer per active day and $150-250 per developer per month" |
| CC21 | Training on consumer plans when setting is on | https://code.claude.com/docs/en/data-usage | 1 | 2026-11-15 | "We will train new models using data from Free, Pro, Max, and Ultra accounts when this setting is on (including when you use Claude Code from these accounts)." |
| CC22 | Local transcripts 30 days | https://code.claude.com/docs/en/data-usage | 1 | 2026-11-15 | "Claude Code clients store session transcripts locally in plaintext under ~/.claude/projects/ for 30 days by default" |
| CC23 | Latest release | https://code.claude.com/docs/en/changelog | 1 | 2026-11-15 | "2.1.325 November 13, 2026" |
| P1 | Pro price; Claude Code row No on Free, Yes on Pro | https://claude.com/pricing | 1 | 2026-11-15 | "$17 Per month with annual subscription discount ( $200 billed up front). $20 if billed monthly." / "Claude Code No Yes Yes Yes" |
| P2 | Max and Ultra | https://claude.com/pricing | 1 | 2026-11-15 | "5x Pro usage every 5 hours and every week" / "10x Pro usage every week" / "No 5-hour limit" |
| P3 | Team and Enterprise | https://claude.com/pricing | 1 | 2026-11-15 | "For teams of 2 to 150" / "$20 Per seat / month if billed annually. $25 if billed monthly." / "$100 Per seat / month if billed annually. $125 if billed monthly." / "Claude Code and Claude Cowork" / "No model training on your content by default" / "US$20/seat/month, billed annually, 20 seat minimum." |
| P4 | Enterprise admin elements | https://claude.com/pricing | 1 | 2026-11-15 | "System for Cross-domain Identity Management (SCIM)" / "Audit logs" / "Custom data retention controls" / "Single sign-on (SSO)" |
| SEC1 | Certifications | https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained | 1 | 2026-11-15 | "ISO 27001:2022" / "SOC 2 Type I & Type" |
| P5 | Training default by plan (R2) | https://claude.com/pricing | 1 | 2026-11-15 | "Opt-out" / "None by default" |
| SEC2 | Certifications scope (R5) | https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained | 1 | 2026-11-15 | "This article is about our commercial products such as Claude for Work and the Anthropic API." |
| A1 | GitHub Copilot Free and Pro | https://github.com/features/copilot/plans | 1 | 2026-11-15 | "For getting started with GitHub Copilot." / "For everyday coding with agents in GitHub Copilot." |
| A2 | Cursor plans list agents and cloud agents | https://cursor.com/pricing | 1 | 2026-11-15 | "Cloud agents & automations" |
| A3 | Kiro pricing | https://kiro.dev/pricing/ | 1 | 2026-11-15 | "Credit pooling for teams of 2 or more" / "500 trial credits to use within 12 months" |

## Gaps and open questions
- No hands-on test data (brief). Section 2.5 removed entirely; one STRUCTURE NOTE in the header.
- Screenshots (Fig 1 to 3) marked for the user.
- Claude Code is not ranked in any live TheDevEdit list (dropped when lists were cut to 7), so the hero rank and APPEARS IN carry structure notes.
- Alternatives are 3, not 4: Codex dropped (see Methodology). Cursor's pricing page shows unusual plan names; no Cursor price is quoted.
- Rubric is new for the AI coding review group; the lead may want to lock it for the Cursor and GitHub Copilot reviews.

## Internal link candidates
- /ai-tools/ (Top AI tools; mentions Claude Code in prose)
- /ai-agents/ (mentions Claude Code via Cowork)
- /claude-code-vs-cursor/ [LINK PENDING], /cursor-review/ [LINK PENDING], /github-copilot-review/ [LINK PENDING]
