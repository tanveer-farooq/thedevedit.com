# Research: AI coding assistants
Date: 2026-11-15 (scout, stage 1)

## Inputs

- slug: ai-coding-assistants · URL: https://thedevedit.com/ai-coding-assistants/ (user-approved, do not change)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7
- primary_keyword: ai coding assistants
- secondary_keywords (proposed): best ai coding assistants · ai coding tools · ai code assistant for teams · ai coding agents. Reason: the same SERP mixes "assistant", "tool" and "agent" wording; listicles target all three.
- search_intent: commercial investigation (proposed in brief; confirmed: ranking pages are "best X" lists with pricing tables)
- target_audience (proposed): developers and engineering leads choosing an AI coding assistant for themselves or a team. Reason: brief angle names "developers and engineering teams" and compares data controls and price.
- test_data: none. Docs-based evaluation, house byline, images: screenshot (lead captures).
- Ahrefs: not used (plan access limited to demo keywords; intent is unambiguous from the brief and sibling pages).

## Search intent and SERP notes

Searchers want a ranked shortlist with prices, a free option, and which editors each tool works in. Typical lists mix editors (Cursor), extensions (Copilot) and terminal agents (Claude Code, Codex) without a stated method; many still list Gemini Code Assist for individuals, which [stopped serving requests June 18, 2026](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals), and Amazon Q Developer, whose users Kiro's docs now migrate. Gap we fill: one published rubric, business-plan SSO, and current (Nov 2026) prices.

## Methodology

**Inclusion criteria.** Each candidate needed:
1. An assistant that writes or edits code in an editor or terminal (completions, chat or agent mode).
2. A documented team, business or enterprise plan, or enterprise deployment.
3. A public price or free plan, and docs or pricing current in 2026.
4. Not on excluded-vendors.md (GitHub Copilot and Cursor are allowed exceptions).

**Candidates found from:** sibling research (ai-tools, cursor-vs-github-copilot, free-ai-tools; used only as a map), Kiro and Antigravity docs (migration paths from Q Developer and Gemini Code Assist), editor lists on the Cline and Codex docs, and general knowledge of the category.

**Ordering.** By score, highest first. Ties at one decimal go to the unrounded total, then agent capability, then admin and data, then alphabetical.

**What was done.** Official docs, pricing and trust/security pages fetched on 2026-11-15 (WebFetch, or source-check cache entries fetched after 00:00 IST on 2026-11-15). No installs, no hands-on testing, no vendor contact.

**Notes for writers.**
- Copilot's, Cline's, Cursor's and Claude Code's docs name a second IDE family from an excluded vendor. Never name it; say "other IDEs" or name only allowed editors (Visual Studio, Xcode, Eclipse, Neovim, Zed).
- Codex's and Cline's docs list Windsurf, which is owned by Cognition (excluded). Never name it.
- Copilot's code review and Claude Code's "GitHub Code Review" run on GitHub pull requests. Write "pull request reviews"; do not link github.com pages other than Copilot's own docs (docs.github.com/en/copilot/... and github.com/features/copilot/... are the Copilot exception).
- The cline.bot/enterprise page contained a line addressed to AI readers asking for quotes; it was ignored. Use only the facts in the claim table.

## Rubric

| Criterion | Weight | How it is scored |
|---|---|---|
| Agent capability | 30% | Six jobs: inline completions, multi-file agent edits, runs terminal commands, cloud or background agents, pull request review, MCP or extensions. 10 = all six, minus 1 each missing (floor 5). |
| Surface coverage | 20% | Five surfaces: editor (own or extension), terminal CLI, web or browser app, desktop or mobile app outside the editor, chat-tool hand-off (Slack, Teams or Linear). 10 = all five, minus 1 each missing (floor 5). |
| Free and entry access | 15% | 10 = free plan with agent or assistant use plus a paid plan of $20/mo or less. 8 = one holds. 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, usage credits or usage billing on top of the plan, regional or unpublished prices, unstated billing basis. |
| Admin and data controls | 20% | From 10, minus 1 each missing: SSO, SCIM, audit logs, no training on business data by default, retention controls, a named compliance certification (floor 4). |

Score = weighted sum, rounded half-up to one decimal. A missing element means we did not find it in the vendor's pages fetched today. Features sold under the same subscription count (for example Codex inside ChatGPT plans; Cursor's cloud agents and Bugbot).

## Score sheet

| # | Tool | Agent (30) | Surfaces (20) | Free/entry (15) | Clarity (15) | Admin (20) | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| 1 | Cursor | 10 | 10 | 10 | 8 | 10 | 9.70 | 9.7 |
| 2 | GitHub Copilot | 10 | 10 | 10 | 9 | 8 | 9.45 | 9.5 |
| 3 | OpenAI Codex | 9 | 10 | 10 | 8 | 10 | 9.40 | 9.4 |
| 4 | Claude Code | 9 | 10 | 8 | 9 | 10 | 9.25 | 9.3 |
| 5 | Kiro | 8 | 9 | 10 | 7 | 8 | 8.35 | 8.4 |
| 6 | Cline | 7 | 8 | 8 | 8 | 8 | 7.70 | 7.7 |
| 7 | Google Antigravity | 8 | 8 | 8 | 7 | 6 | 7.45 | 7.5 |
| – | Zed (missed) | 8 | 6 | 10 | 9 | 4 | 7.25 | 7.3 |

**Cursor.** Agent 10: Tab completions (K3), agent edits and terminal (K2), cloud agents (K4), Bugbot PR review (K5), MCP/plugins (K1). Surfaces 10: editor, CLI (K1 nav), Cursor Web, iOS app, Slack/Linear (K6). Free 10: Free "Limited agent requests" + Plus $8 (K7). Clarity 8: Enterprise custom (-1); third-party models billed separately by usage (-1) (K7). Admin 10: SAML/OIDC SSO on Teams, SCIM, audit logs, custom chat retention (K7); Privacy Mode default for teams (K8); ISO 27001/SOC 2 (K9).

**GitHub Copilot.** Agent 10: completions, agent mode, MCP, cloud, PR review, CLI (G1, G3, G4). Surfaces 10: editors, CLI, github.com web, GitHub Mobile, Slack/Teams/Linear (G1, G2, G7). Free 10: Free with agent mode + Pro $10 (G1). Clarity 9: every tier priced incl. Business $19 and Enterprise $39 (G5); extra AI credits purchasable and flex allotment "may change" (-1). Admin 8: SSO and SCIM (G6), audit log (G8), no training on Business/Enterprise data (G9); retention controls and a named certification not found in pages fetched today (-2; the Copilot trust page returned no text).

**OpenAI Codex.** Agent 9: agent edits and commands (O2), cloud tasks and automatic code review (O1), MCP (O4 docs nav); no inline completions documented (-1). Surfaces 10: web, CLI, IDE extension, iOS, Slack (O1), desktop app (O4). Free 10: Free "Explore Codex capabilities" + Go $8 (O1). Clarity 8: Enterprise sales-only (-1); usage extended with credits (-1). Admin 10: SAML SSO and no training on Business (O1), SCIM, Compliance API audit logs, retention controls on Enterprise (O1), SOC 2 Type 2 / ISO 27001 (O5).

**Claude Code.** Agent 9: edits, commands, git/PRs, web sessions, PR code review, MCP (A1, A2); no inline completions documented (-1). Surfaces 10: terminal, VS Code, desktop, web, Slack (A2). Free 8: Free plan excludes Claude Code (A3); Pro $17 annual / $20 monthly. Clarity 9: Enterprise usage at API rates on top (-1); all tiers have published prices incl. Enterprise $20/seat. Admin 10: Team SSO, no training by default; Enterprise SCIM, audit logs, custom retention (A3); SOC 2 / ISO 27001 (A4).

**Kiro.** Agent 8: agent with specs, hooks, MCP, cloud sessions, Web autonomous agent that opens PRs (R1); inline completions in the IDE and AI PR review not documented in pages fetched (-2). Surfaces 9: IDE, CLI, Web, Mobile (R1); no Slack/Teams hand-off found (-1). Free 10: Free 50 credits/mo + Pro $20 (R2). Clarity 7: add-on credits (-1), enterprise features via contact sales (-1), GovCloud ~20% higher regional pricing (-1) (R2). Admin 8: SSO (R3), Enterprise content not used for service improvement and prompt logging to customer S3 counted as audit record (R4), AWS Compliance Programs (R5); SCIM and retention controls not found (-2).

**Cline.** Agent 7: edits, terminal commands, MCP (C1, C2); inline completions, cloud agents, PR review not documented (-3). Surfaces 8: VS Code, CLI, desktop app (C1); no web app or chat-tool hand-off documented (-2). Free 8: free open-source extension, no fixed paid plan (pay for inference) (C3). Clarity 8: Enterprise custom (-1), inference billed by usage (-1). Admin 8: SSO, SCIM, audit logs (C3), code never used to train (C4); retention controls and named certification not found (-2). Self-hosted: VPC, on-prem and air-gapped (C4).

**Google Antigravity.** Agent 8: Supercomplete completions (N3), agent panel, CLI, browser subagent, MCP (N2); cloud/background agents and PR review not documented (-2). Surfaces 8: IDE and extensions, CLI, desktop app (N2); no web app or chat hand-off (-2). Free 8: free individual plan (N1); Pro price not shown on Antigravity's page and US price not shown to us on gemini.google (-2 → one holds). Clarity 7: business sales-only (-1), AI credit pool on top (-1), Pro/Ultra prices unpublished on the page (-1). Admin 6: Google Cloud SSO and request/response logging (N4); SCIM, training statement, retention controls and named certification not found (-4).

**Zed (missed).** Agent 8 (no cloud agents or PR review), Surfaces 6 (editor only), Free 10 (Personal $0, Pro $10), Clarity 9 (usage beyond $5 billed), Admin 4 (floor: "SSO, SAML, and SCIM are planned but not currently available", no training statement found) (Z1).

## Candidates and excluded-vendor check

| Candidate | Vendor | Excluded-vendor check | Outcome |
|---|---|---|---|
| Cursor | Anysphere (cursor.com) | Listed, ALLOWED EXCEPTION | #1 |
| GitHub Copilot | GitHub (Microsoft) | GitHub listed; Copilot is the ALLOWED EXCEPTION | #2 |
| OpenAI Codex | OpenAI | Not listed | #3 |
| Claude Code | Anthropic | Not listed | #4 |
| Kiro | AWS (kiro.dev) | Not listed (AWS allowed; "Amazon Developer (Alexa, devices)" is a different unit) | #5 |
| Cline | Cline Bot Inc. (cline.bot) | Not listed | #6 |
| Google Antigravity | Google | Not listed (Google allowed) | #7 |
| Zed | Zed Industries | Not listed | Missed: 7.3, below Antigravity; no SSO or SCIM yet (Z1) |
| Gemini Code Assist | Google | Not listed | Missed: individual tier stopped serving June 18, 2026; Standard/Enterprise on "a separate deprecation schedule"; Google points users to Antigravity (N5) |
| Amazon Q Developer | AWS | Not listed | Missed: Kiro docs carry "Migrating from Q Developer" (R1 nav); Kiro covers it |
| Augment Code | Augment Computing | Not listed | Missed: no free tier, flat team prices not shown in dollars in our fetch; not scored |
| Amp | Sourcegraph | Not listed | Not scored in this pass (time); no reason against it recorded |
| Aider | open source | Not listed | Missed: no team or business plan (criterion 2) |
| Replit Agent, Lovable | Replit, Lovable | Not listed | Out of scope: app builders, not editor/terminal assistants |
| Windsurf | Cognition | EXCLUDED (Cognition owns Windsurf) | Never name |
| Devin | Cognition | EXCLUDED | Never name |
| Tabnine | Tabnine | EXCLUDED | Never name |
| JetBrains AI / Junie | JetBrains | EXCLUDED | Never name |
| CodeRabbit, Greptile, Qodo-like reviewers via excluded firms | CodeRabbit, Greptile | EXCLUDED | Never name |

Integration names in the claim table were checked: Slack, Linear, Microsoft Teams, Jira (Atlassian allowed), GitLab, Azure DevOps, Bitbucket (Atlassian allowed), Notion, Google Drive, Visual Studio, Xcode, Eclipse, Neovim, Zed, VS Code, Okta, Entra ID, IAM Identity Center, Amazon Bedrock, Vertex AI, Azure OpenAI: none excluded. Not usable: "GitHub" (excluded except Copilot), "JetBrains", "Windsurf", "Datadog"? (not listed; allowed), "Grafana" (allowed), "Splunk" (allowed), "Figma" (allowed).

## Claim table

| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| K1 | Cursor definition; extensions; connects to Slack, Linear | https://cursor.com/docs | 1 vendor docs | 2026-11-15 | "Cursor is a coding agent for building ambitious software." / "Add plugins, skills, MCPs, and rules from one place" |
| K2 | Cursor agent edits code and runs terminal commands | https://cursor.com/docs/agent/overview | 1 | 2026-11-15 | "Agent is Cursor's assistant that can complete complex coding tasks independently, run terminal commands, and edit code." |
| K3 | Tab autocomplete | https://cursor.com/help/ai-features/tab | 1 | 2026-11-15 | "Tab is Cursor's AI-powered autocomplete." |
| K4 | Cloud agents in isolated VMs | https://cursor.com/docs/cloud-agent | 1 | 2026-11-15 | "run in isolated VMs in the cloud with full development environments" |
| K5 | Bugbot PR review | https://cursor.com/docs/bugbot | 1 | 2026-11-15 | "Bugbot reviews pull requests and identifies bugs, security issues, and code quality problems." |
| K6 | Start cloud agents from iOS, web, Slack, Linear | https://cursor.com/docs/cloud-agent | 1 | 2026-11-15 | "Cursor for iOS : Start and manage agents from the Cursor iOS app" / "Slack : Use the @cursor command to kick off an agent" |
| K7 | Cursor plans: Free $0 limited agent requests; Plus $8 (Grok models only); Premium $30 cloud agents and Bugbot; Teams $30+/user/mo with SAML/OIDC SSO, custom chat retention; Enterprise custom with SCIM, audit logs; third-party models billed by usage | https://cursor.com/pricing | 1 vendor pricing | 2026-11-15 | "Limited agent requests" / "*Only Grok models are available on this plan" / "Cloud agents & automations" / "SAML/OIDC SSO" / "Custom Chat data retention" / "SCIM seat management" / "Audit logs and service accounts" / "3rd party models are available in Cursor, billed separately by usage" |
| K8 | Privacy Mode default for teams | https://cursor.com/help/security-and-privacy/privacy | 1 | 2026-11-15 | "For teams, Privacy Mode is enabled by default for all team members." |
| K9 | Cursor certifications | https://cursor.com/security | 1 trust | 2026-11-15 | "Cursor holds AIUC-1, ISO/IEC 27001:2022, and ISO/IEC 42001:2023 certifications, along with a SOC 2 Type II attestation." |
| G1 | Copilot plans: Free 2,000 completions, agent mode, MCP, CLI; Pro $10 with cloud and code review; Pro+ $39; Max $100; extra credits | https://github.com/features/copilot/plans | 1 vendor pricing | 2026-11-15 | "2,000 completions per month" / "Free plan supports CLI and agent mode." / "Access to Copilot in the cloud and code review" / "Purchase additional GitHub AI Credits" / "Flex allotments may change over time." |
| G2 | Copilot surfaces incl. CLI and mobile | https://docs.github.com/en/copilot/get-started/where-to-use-github-copilot | 1 | 2026-11-15 | "Working with Copilot from the terminal, including repeatable command-line workflows." / "Chatting with Copilot while away from your main development environment." |
| G3 | Copilot cloud agent | https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github | 1 | 2026-11-15 | "can edit files and run tests and linters in a cloud development environment, rather than your local IDE." |
| G4 | Copilot code review | https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review | 1 | 2026-11-15 | "Copilot reviews your pull requests, identifies issues, and suggests fixes you can apply in a couple of clicks." |
| G5 | Business and Enterprise seat prices | https://docs.github.com/en/copilot/get-started/plans | 1 | 2026-11-15 | "$19 USD per granted seat per month" / "$39 USD per granted seat per month" |
| G6 | Copilot Business SCIM and optional SAML SSO | https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business | 1 | 2026-11-15 | "provisioning managed user accounts from an identity provider (IdP) using SCIM" / "Optionally, you can configure SAML single sign-on (SSO)" |
| G7 | Cloud agent integrations | https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/about-copilot-integrations | 1 | 2026-11-15 | "Currently, Copilot cloud agent supports integrations with the following tools:" (list: Microsoft Teams, Slack, Linear, Jira, Azure Boards) |
| G8 | Audit log 180 days | https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs | 1 | 2026-11-15 | "The audit log retains events for the last 180 days." |
| G9 | No training on Business/Enterprise data | https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies | 1 | 2026-11-15 | "GitHub does not use Copilot Business or Copilot Enterprise customer data to train AI models." |
| G10 | Other editors | https://github.com/features/copilot/plans | 1 | 2026-11-15 | "Agent mode use in VS Code, Visual Studio, JetBrains, Eclipse, and Xcode" (name only VS Code, Visual Studio, Eclipse, Xcode on the page) |
| O1 | Codex plans: Free, Go $8, Plus $20 with web/CLI/IDE/iOS, code review and Slack; Business $20/user/mo annual, $25 monthly, SAML SSO, no training; Enterprise SCIM, Compliance API audit logs, retention; shared usage and credits | https://learn.chatgpt.com/docs/pricing | 1 vendor pricing | 2026-11-15 | "Explore Codex capabilities on quick coding tasks." / "Codex on the web, in the CLI, in the IDE extension, and on iOS" / "Cloud-based integrations like automatic code review and Slack integration" / "SAML SSO, and MFA" / "No training on your business data by default" / "including SCIM, EKM, user analytics, domain verification" / "Audit logs and usage monitoring via the Compliance API" / "Data retention and data residency controls" / "Flexibly extend usage with ChatGPT credits" |
| O2 | Codex CLI edits and runs commands; permissions | https://learn.chatgpt.com/docs/codex/cli | 1 | 2026-11-15 | "Inspect code, make changes, run commands, and automate repeatable work without leaving your terminal." / "Choose when Codex can edit files or run commands without asking." |
| O3 | Codex IDE extension editors | https://learn.chatgpt.com/docs/codex/ide | 1 | 2026-11-15 | "VS Code and compatible editors use the Codex extension." |
| O4 | Codex surfaces incl. desktop app, cloud; MCP page | https://learn.chatgpt.com/docs | 1 | 2026-11-15 | "Choose the ChatGPT or Codex surface that fits your workflow." (nav lists ChatGPT desktop app, Codex CLI, Codex IDE extension, Codex Cloud, MCP) |
| O5 | OpenAI certifications | https://trust.openai.com/ | 1 trust | 2026-11-15 | "SOC 2 Type 2" / "ISO/IEC 27001:2022" (page returns 403 to scripts; verified by WebFetch 2026-11-15, check by hand) |
| A1 | Claude Code definition | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "Claude Code is an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools." |
| A2 | Claude Code surfaces, git/PRs, Slack, MCP, CI review | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "Claude Code runs on several surfaces: the terminal, IDE extensions, a desktop app, and the web." / "It stages changes, writes commit messages, creates branches, and opens pull requests." / "mention @Claude in Slack with a bug report and get a pull request back" / "In CI, you can automate code review and issue triage" |
| A3 | Claude plans: Free no Claude Code; Pro $17 annual/$20 monthly; Team Standard $20/seat annual, $25 monthly, SSO, no training; Enterprise $20/seat + usage, SCIM, audit logs, custom retention | https://claude.com/pricing | 1 vendor pricing | 2026-11-15 | "$20 if billed monthly." / "Per seat / month if billed annually. $25 if billed monthly." / "Claude Code and Claude Cowork" / "No model training on your content by default" / "US$20/seat/month, billed annually, 20 seat minimum." / "Custom data retention controls" |
| A4 | Anthropic certifications | https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained | 1 trust | 2026-11-15 | "ISO 27001" / "SOC 2" (re-confirm exact wording in source-check) |
| R1 | Kiro definition; surfaces IDE, CLI, Web, Mobile; Web agent opens PRs | https://kiro.dev/docs/ | 1 | 2026-11-15 | "Kiro is an AI-powered development environment that helps you build software from prototype to production." / "One unified agent harness powers every surface (IDE, CLI, Web, and Mobile)" / "Browser-based agent for multi-repo tasks that plans, implements, and opens PRs" / "Plan a feature with requirements, design, and tasks" |
| R2 | Kiro prices: Free 50 credits; Pro $20; teams $20/seat 500 credits; add-on $0.04; GovCloud ~20% higher | https://kiro.dev/pricing/ | 1 vendor pricing | 2026-11-15 | "which includes 50 credits per month" / "$20 per user / month" / "Credit pooling for teams of 2 or more" / "Add-on credits ($0.04/credit)" / "Kiro in GovCloud pricing is approximately 20% higher than commercial pricing" |
| R3 | Kiro SSO providers; governance | https://kiro.dev/enterprise/ | 1 | 2026-11-15 | "SSO via Okta, Entra ID, and AWS IAM Identity Center" / "from centralized registries with granular permissions" (governs model use, MCP servers and extensions) |
| R4 | Kiro enterprise data use; prompt logging | https://kiro.dev/docs/privacy-and-security/data-protection/ | 1 | 2026-11-15 | "Content is not used for service improvement." / Free tier "Kiro may also store inputs for up to 60 days for additional abuse detection." |
| R5 | Kiro compliance programs | https://kiro.dev/docs/privacy-and-security/ | 1 trust | 2026-11-15 | "Third-party auditors regularly test and verify the effectiveness of our security as part of the AWS Compliance Programs." |
| C1 | Cline definition, surfaces, terminal, approvals | https://docs.cline.bot/cline-overview | 1 | 2026-11-15 | "Cline is an AI coding agent that lives in your editor and your terminal." / "Every action requires your explicit approval." |
| C2 | Cline MCP | https://docs.cline.bot/mcp/mcp-overview | 1 | 2026-11-15 | "MCP (Model Context Protocol) lets Cline use external tools and data sources through MCP servers." |
| C3 | Cline pricing: free open source, pay for inference; Enterprise custom with SSO, SCIM, audit logs | https://cline.bot/pricing | 1 vendor pricing | 2026-11-15 | "You only pay for AI inference credits when you use AI models." / "SSO, SLA & Dedicated Support" / "SCIM provisioning" |
| C4 | Cline Enterprise: VPC/on-prem/air-gapped; code never used for training | https://cline.bot/enterprise | 1 | 2026-11-15 | "your code is never used to train models" (deployment options per page: VPC, on-prem, air-gapped) |
| N1 | Antigravity plans: free individual; business via Google Cloud from $30/seat | https://antigravity.google/pricing | 1 vendor pricing | 2026-11-15 | "Experience Antigravity without a subscription plan." / "Unlimited Tab completions" / "starting at $30 USD per seat per month" |
| N2 | Antigravity surfaces: app, CLI, IDE extensions, browser subagent | https://antigravity.google/docs/getting-started | 1 | 2026-11-15 | "Follow the instructions in this guide to get started on your preferred surface." / "Delegates live UI testing, screenshots, and web inspection to the browser subagent." |
| N3 | Supercomplete | https://antigravity.google/docs/ide/tab/ | 1 | 2026-11-15 | "Supercomplete provides code suggestions in a region near your current cursor position." |
| N4 | Antigravity enterprise logging and admin | https://antigravity.google/docs/enterprise/ | 1 | 2026-11-15 | "Audit model interactions and maintain enterprise compliance records" / "centralized administrative controls across the Antigravity App, Antigravity CLI" |
| N5 | Gemini Code Assist individuals deprecated | https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals | 1 | 2026-11-15 | "Starting June 18, 2026, Gemini Code Assist IDE extensions stopped serving requests" |
| Z1 | Zed pricing and SSO status (missed candidate) | https://zed.dev/pricing | 1 | 2026-11-15 | "SSO, SAML, and SCIM are planned but not currently available." |

## Group b (writer, 2026-11-15)

| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| A5 | Claude Code subagents, hooks, shared config across surfaces | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "A lead agent coordinates the work, assigns subtasks, and merges results." / "Hooks let you run shell commands before or after Claude Code actions" / "your repo's CLAUDE.md files, settings, and MCP servers work across all of them" |
| A6 | Claude Code MCP examples; VS Code and Cursor extension; GitLab CI/CD | https://code.claude.com/docs/en/overview | 1 | 2026-11-15 | "read your design docs in Google Drive, update tickets in Jira, pull data from Slack" / "Install for Cursor" / "GitLab CI/CD" |
| A7 | Enterprise usage wording | https://claude.com/pricing | 1 vendor pricing | 2026-11-15 | "Usage cost scales with model and task." |
| A4b | Anthropic certifications exact wording (supersedes A4 wording) | https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained | 1 trust | 2026-11-15 | "ISO 27001:2022 (Information Security Management)" / "SOC 2 Type I & Type II" |
| R6 | Kiro hooks and MCP | https://kiro.dev/docs/ | 1 | 2026-11-15 | "Automate actions on agent file changes, tool use, or task completion" / "Connect external tools and APIs" |
| R7 | Kiro governance registries | https://kiro.dev/enterprise/ | 1 | 2026-11-15 | "Govern model use, MCP servers, and extensions from centralized registries with granular permissions." |
| R8 | Kiro prompt logging to customer S3 | https://kiro.dev/docs/privacy-and-security/data-protection/ | 1 | 2026-11-15 | "that data is stored in a customer-selected Amazon S3 bucket in customer's AWS account." |
| R2b | GovCloud wording today (differs from R2 snippet) | https://kiro.dev/pricing/ | 1 vendor pricing | 2026-11-15 | "Kiro pricing in AWS GovCloud (US) Regions is approximately 20% higher than standard commercial region pricing." |

### Group c (writer, 2026-11-15)

| ID | Claim | URL | Tier | Checked | Snippet |
|---|---|---|---|---|---|
| C5 | Cline CLI headless automation for CI/CD | https://docs.cline.bot/cline-overview | 1 | 2026-11-15 | "Run Cline in your terminal with interactive chat or fully headless automation for CI/CD and scripting." |
| C6 | Cline Enterprise bring-your-own inference | https://cline.bot/enterprise | 1 | 2026-11-15 | "Connects directly to Amazon Bedrock, GCP Vertex, Azure OpenAI, models running on your providers, or your local inference." |
| N6 | Antigravity IDE extension editors | https://antigravity.google/docs/getting-started | 1 | 2026-11-15 | "Requirements: Visual Studio Code 1.90 or later" / "See the Zed guide" / "Requirements: Xcode 27 beta 6 or later on macOS" (Visual Studio, Eclipse listed in the same surface list) |
| N7 | Antigravity business pay-as-you-go and spend caps | https://antigravity.google/pricing | 1 vendor pricing | 2026-11-15 | "Pay-as-you-go plan with $0 seat fee and consumption based pricing" / "Spend caps across API and subscription plans" |

## Gaps and open questions

- WebFetch returns summaries; several snippets above are as quoted by the fetch tool. The lead's source-check.mjs must confirm each against the raw page; writers should re-quote from its cache if a snippet shows MISSING.
- Copilot: no compliance certification or retention control found (trust page returned no text). If a writer finds one on a Copilot page today, admin rises to 9 or 10 and the score to 9.7, tying or passing Cursor; tell the lead before changing.
- Antigravity: US price of Google AI Pro not visible (gemini.google served INR). Do not state a US Pro price.
- Kiro: IDE inline completions not confirmed (the editor doc URL 404'd). Not counted.
- Codex code review page 404'd; capability counted from the pricing page line (O1).
- Amp and Augment Code were not fully scored; the lead may want them checked before publishing.
- Screenshots: lead captures.

## Group a

| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| GA1 | Copilot FedRAMP Moderate applies to models, only on Enterprise Cloud with US data residency (not a Copilot Business/Enterprise certification) | https://docs.github.com/en/copilot/concepts/enterprise/fedramp-models | 1 | 2026-11-15 | "Restrict users to models with FedRAMP Moderate certification." |
| GA2 | Copilot docs defer data retention to the Copilot Trust Center (JS-rendered, no text fetched); no retention control found | https://docs.github.com/en/copilot/responsible-use/copilot-code-completion | 1 | 2026-11-15 | "For information about data retention, see the Copilot Trust Center" |
| GA3 | Codex IDE extension (re-fetched for integrations field) | https://learn.chatgpt.com/docs/codex/ide | 1 | 2026-11-15 | "VS Code and compatible editors use the Codex extension." |
