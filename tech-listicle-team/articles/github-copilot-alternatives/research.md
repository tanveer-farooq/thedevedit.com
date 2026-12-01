# Research v2: GitHub Copilot alternatives (2026-11-15)

Type: alternatives. Subject: GitHub Copilot (reference row, allowed exception). Docs-based evaluation only. Rubric reused from /ai-coding-assistants/ for consistency.

## Excluded-vendor check
Checked against excluded-vendors.md: Cursor (allowed exception), OpenAI, Anthropic, AWS (Kiro), Cline, Zed, Google: not listed. Left out: Tabnine, JetBrains, Windsurf, Sonar, other GitHub products (listed).

## Score sheet (0.3A + 0.2S + 0.15F + 0.15P + 0.2D, round half up)
| Tool | A | S | F | P | D | Score |
|---|---|---|---|---|---|---|
| GitHub Copilot (reference) | 10 | 10 | 10 | 9 | 8 | 9.5 |
| Cursor | 10 | 10 | 10 | 8 | 10 | 9.7 |
| OpenAI Codex | 9 | 10 | 10 | 8 | 10 | 9.4 |
| Claude Code | 9 | 10 | 8 | 9 | 10 | 9.3 |
| Kiro | 8 | 9 | 10 | 7 | 8 | 8.4 |
| Cline | 8 | 9 | 8 | 8 | 8 | 8.2 |
| Zed | 8 | 6 | 10 | 9 | 6 | 7.7 |
| Google Antigravity | 8 | 8 | 8 | 7 | 6 | 7.5 |

Zed: A missing cloud agents, PR review. S editor only (no CLI, web, mobile, chat hand-off). P usage billing beyond $5. D missing SSO, SCIM, audit logs, certification.

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| C1 | Copilot credits used for features | https://github.com/features/copilot/plans | 1 | 2026-11-15 | "Credits used when interacting with Copilot features" |
| C2 | Copilot Free 2,000 completions | https://github.com/features/copilot/plans | 1 | 2026-11-15 | "2,000 completions per month" |
| C3 | Copilot audit log 180 days | https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs | 1 | 2026-11-15 | "retains events for the last 180 days" |
| C4 | Copilot Business price | https://docs.github.com/en/copilot/get-started/plans | 1 | 2026-11-15 | "$19 USD per granted seat per month" |
| Z1 | Zed Personal free | https://zed.dev/pricing | 1 | 2026-11-15 | "$0 forever" |
| Z2 | Zed SSO/SCIM not available | https://zed.dev/pricing | 1 | 2026-11-15 | "SSO, SAML, and SCIM are planned but not currently available." |
| Z3 | Zed lock data sharing | https://zed.dev/pricing | 1 | 2026-11-15 | "lock data sharing settings" |
| Z4 | Zed agent edits files | https://zed.dev/docs/ai/zed-agent | 1 | 2026-11-15 | "edit files" |
| Z5 | Zed edit prediction | https://zed.dev/docs/ai/overview | 1 | 2026-11-15 | "accept AI completions while you type" |
| Z6 | Zed parallel agents | https://zed.dev/docs/ai/overview | 1 | 2026-11-15 | "run multiple threads across projects and worktrees" |
| Z7 | Zed no retention by default | https://zed.dev/docs/ai/privacy-and-security | 1 | 2026-11-15 | "Zed does not retain your prompts or code context by default." |
| Z8 | Zed SOC2 in progress | https://zed.dev/docs/soc2 | 1 | 2026-11-15 | "working toward SOC2 Type 1 certification" |
| K1 | Cursor agent | https://cursor.com/docs/agent/overview | 1 | 2026-11-15 | "run terminal commands, and edit code" |
| K2 | Cursor Tab | https://cursor.com/help/ai-features/tab | 1 | 2026-11-15 | "Tab is Cursor's AI-powered autocomplete" |
| K3 | Cursor cloud agents | https://cursor.com/docs/cloud-agent | 1 | 2026-11-15 | "run in isolated VMs in the cloud" |
| K4 | Cursor Bugbot | https://cursor.com/docs/bugbot | 1 | 2026-11-15 | "Bugbot reviews pull requests" |
| K5 | Cursor Free | https://cursor.com/pricing | 1 | 2026-11-15 | "Limited agent requests" |
| K6 | Cursor Teams SSO | https://cursor.com/pricing | 1 | 2026-11-15 | "SAML/OIDC SSO" |
| K7 | Cursor privacy mode | https://cursor.com/help/security-and-privacy/privacy | 1 | 2026-11-15 | "Privacy Mode is enabled by default for all team members" |
| K8 | Cursor SOC 2 | https://cursor.com/security | 1 | 2026-11-15 | "SOC 2 Type II" |
| K9 | Cursor Plus models | https://cursor.com/pricing | 1 | 2026-11-15 | "Only Grok models are available on this plan" |
| K10 | Cursor usage billing | https://cursor.com/pricing | 1 | 2026-11-15 | "billed separately by usage" |
| O1 | Codex surfaces on Plus | https://learn.chatgpt.com/docs/pricing | 1 | 2026-11-15 | "Codex on the web, in the CLI, in the IDE extension, and on iOS" |
| O2 | Codex CLI | https://learn.chatgpt.com/docs/codex/cli | 1 | 2026-11-15 | "without leaving your terminal" |
| O3 | Codex approvals | https://learn.chatgpt.com/docs/codex/cli | 1 | 2026-11-15 | "Choose when Codex can edit files or run commands without asking" |
| O4 | Codex review + Slack | https://learn.chatgpt.com/docs/pricing | 1 | 2026-11-15 | "automatic code review and Slack integration" |
| O5 | Codex IDE | https://learn.chatgpt.com/docs/codex/ide | 1 | 2026-11-15 | "VS Code and compatible editors use the Codex extension" |
| O6 | Codex Free | https://learn.chatgpt.com/docs/pricing | 1 | 2026-11-15 | "Explore Codex capabilities on quick coding tasks" |
| O7 | Enterprise retention | https://learn.chatgpt.com/docs/pricing | 1 | 2026-11-15 | "Data retention and data residency controls" |
| A1 | Claude Code surfaces | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "runs on several surfaces: the terminal, IDE extensions, a desktop app, and the web" |
| A2 | Claude Code git | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "stages changes, writes commit messages, creates branches, and opens pull requests" |
| A3 | Slack hand-off | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "with a bug report and get a pull request back" |
| A4 | Parallel agents | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "coordinates the work, assigns subtasks, and merges results" |
| R1 | Kiro free credits | https://kiro.dev/pricing/ | 1 | 2026-11-15 | "includes 50 credits per month" |
| R2 | Kiro specs | https://kiro.dev/docs/ | 1 | 2026-11-15 | "Plan a feature with requirements, design, and tasks" |
| R3 | Kiro hooks | https://kiro.dev/docs/ | 1 | 2026-11-15 | "Automate actions on agent file changes, tool use, or task completion" |
| R4 | Kiro web agent | https://kiro.dev/docs/ | 1 | 2026-11-15 | "browser-based agent for multi-repo tasks that plans, implements, and opens PRs" |
| L1 | Cline inference | https://cline.bot/pricing | 1 | 2026-11-15 | "only pay for AI inference credits" |
| L2 | Cline approval | https://docs.cline.bot/cline-overview | 1 | 2026-11-15 | "every action requires your explicit approval." |
| L3 | Cline surfaces | https://docs.cline.bot/cline-overview | 1 | 2026-11-15 | "lives in your editor and your terminal" |
| L4 | Cline MCP | https://docs.cline.bot/mcp/mcp-overview | 1 | 2026-11-15 | "use external tools and data sources" |
| L5 | Cline no training | https://cline.bot/enterprise | 1 | 2026-11-15 | "your code is never used to train models" |
| G1 | Antigravity free | https://antigravity.google/pricing | 1 | 2026-11-15 | "without a subscription plan" |
| G2 | Supercomplete | https://antigravity.google/docs/ide/tab/ | 1 | 2026-11-15 | "provides code suggestions in a region near your current cursor position" |
| G3 | Browser subagent | https://antigravity.google/docs/getting-started | 1 | 2026-11-15 | "delegates live UI testing, screenshots, and web inspection to the browser subagent." |
| G4 | Enterprise logging | https://antigravity.google/docs/enterprise/ | 1 | 2026-11-15 | "audit model interactions and maintain enterprise compliance records" |

## Gaps
Unquoted linked claims (prices, SSO lists) are checked against the linked pages by source-check link fetch; auditor should spot-check Kiro, Cline and Antigravity pricing lines.
