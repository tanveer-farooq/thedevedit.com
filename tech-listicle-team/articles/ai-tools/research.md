# Research: Top 10 AI tools
Date: 2026-11-14 (revision 1 re-score and added claims: 2026-11-14; revision 2 full element re-check, re-score and added claims C130 to C153: 2026-11-14; restyle to the 2026-11-15 tools layout, claims C154 to C170 and the integrations check: 2026-11-15)

## Inputs

| Field | Value |
|---|---|
| slug | ai-tools (URL `/ai-tools/`, matches page-structures.md section 0: `/<topic>-tools/`) |
| topic | Top 10 AI tools |
| content_type | tools |
| structure | page-structures.md section 1, modified by the brief's Human input (docs-based evaluation, editorial scores, no test strip) |
| tools_covered | chosen by research (see Methodology), in rank order after the revision-2 re-score: ChatGPT, Claude, Gemini, Perplexity, Microsoft 365 Copilot, Cursor, Hugging Face, GitHub Copilot, n8n, Claude Code |
| Human input 4 (lead, 2026-11-14) | No /how-we-test/ link (trust line points to #how-we-evaluated). GitHub Copilot's own github.com and docs.github.com pages may be linked; no other github.com pages. content.js ratings will be updated to match this article. Unbuilt internal links are marked `[LINK PENDING: /<slug>/]`. **No vendor saw, previewed or paid for this article** (confirms the draft's "no vendor saw this article" line). Rubric weights confirmed: breadth 30, free/entry 20, pricing clarity 15, integrations 15, admin/data 20. Author and screenshots still pending. |
| brief note on Cursor and GitHub Copilot | The brief says both "were on it but are excluded". **Superseded on 2026-11-14**: the user allowed GitHub Copilot, Cursor and LangChain as exceptions (coordinator message; `excluded-vendors.md` "Allowed exceptions" section, re-read 2026-11-14). Both are back in the list. The rest of GitHub stays excluded. |
| test_data | not provided. Docs-based evaluation decided by the user on 2026-11-14 (brief, Human input 2) |
| primary_keyword | top 10 ai tools (brief: 2,000/mo US, KD 28, traffic potential 68K, from TheDevEdit keyword research. Not re-checked: Ahrefs API returned "API units limit reached" on 2026-11-14) |
| secondary_keywords | best ai tools, ai tools list, popular ai tools (proposed in brief, kept) |
| target_audience | (proposed) Engineering leads, IT and operations managers, and technical practitioners at B2B SaaS companies choosing AI tools for daily work and for team rollout. Reason: matches content.md section 1 default audience and TheDevEdit's reader base. |
| search_intent | (proposed) Commercial investigation: the searcher wants a short, current, ranked list with prices and a reason to pick each tool. Reason: the SERP is all list posts (see below), and "top 10" implies a ranked shortlist, not a definition. Scope (revision 1, audit R19): AI tools for work (writing, research, coding, automation, model hosting); image, video and voice tools are stated as out of scope in the dek. |
| item_count | 10 |
| product | not provided (no client product, no disclosure line needed beyond the standard trust line) |
| competitors | not provided |
| site | thedevedit.com |
| live_url | not provided (crawler checks not applicable) |
| author | House byline per brief Human input 5 (user, 2026-11-14): "TheDevEdit Editorial Team", role "Editorial team", bio quoted exactly from the brief. No invented person, credentials or "More from" link. Supersedes the `{{author}}` placeholders of Human input 3 and 4 |

## Search intent and SERP notes

- Ahrefs `keywords-explorer-overview` and `serp-overview` were both attempted on 2026-11-14 and failed with "API units limit reached. Expected usage: 50 / 1500, API units left: 6." Keyword figures above come from the brief only.
- Web search for "top 10 ai tools" (2026-11-14) returned list posts only: Animaker, Internshala, PW Skills, eWeek, DesignRush ("25 Best AI Tools for Businesses"), SourceForge's "Compare the Top AI Tools as of October 2026", and several blogspot/aggregator pages. Format expected: numbered list, 10 items, one paragraph per tool, often with a summary table.
- Recurring picks across results: ChatGPT (most common), Claude, Gemini, Perplexity, Midjourney, Grammarly, Copilot, Cursor, and ElevenLabs (excluded for TheDevEdit; Cursor is an allowed exception since 2026-11-14). The SERP mixes work tools with image, video and voice tools; this article covers work tools only and says so in the dek (no excluded vendor is named).
- What the top results miss or get wrong:
  - Many are dated 2023 to 2025 and carry stale prices and retired product names (for example OpenAI's help center states that GPT-4o, GPT-4.1, o4-mini and GPT-5 were retired from ChatGPT on February 13, 2026).
  - Almost none state a methodology or scoring rubric.
  - Few separate individual plans from business plans, which is what a B2B buyer needs (SSO, no-training defaults, per-seat price).
  - None we saw explain the 2026 renames: Microsoft 365 Copilot app is now "Microsoft Copilot", and notebooklm.google now redirects to notebook.google ("Gemini Notebook"). None mention that OpenAI is retiring custom GPTs in favour of plugins. (Revision 2: an earlier note here cited the September 2026 pause on new $200 ChatGPT Pro sign-ups as a gap. That point is stale: OpenAI reopened Pro 200 to new subscriptions on September 29, 2026 (C03a), so it is no longer something the SERP misses.)
- Questions searchers ask (from result subtopics and the page-structures FAQ pattern): best free AI tool, best for beginners, which one for coding, whether AI can do the job alone, ChatGPT vs Claude.

## Methodology

**Inclusion criteria** (written before selection):
1. Generally available product with public documentation and a public pricing page (or a published starting price).
2. Actively maintained: documentation or pricing updated in 2026.
3. Usable by a B2B team today, either through a business plan with admin controls or through a self-hosted option.
4. Distinct job in the list: no two items do the same primary job for the same buyer unless the category is one buyers compare head to head. Two categories qualify: general assistants (ChatGPT, Gemini, Claude, Perplexity, Microsoft 365 Copilot) and AI coding tools (Cursor, GitHub Copilot, Claude Code). The three coding tools work in different places: an AI code editor, an assistant inside existing IDEs that also reviews pull requests, and a terminal-first agent.
5. Not on `tech-listicle-team/excluded-vendors.md`, and not owned by a company on it, unless the product is listed under "Allowed exceptions" (GitHub Copilot, Cursor, LangChain, as of 2026-11-14).

**Selection rule (stated in the draft, audit R12)**: the 10 slots are the 10 tools named in the brief's keyword-research shortlist (ChatGPT, Claude, Gemini, Perplexity, Cursor, GitHub Copilot, Claude Code, Microsoft Copilot, n8n, Hugging Face). All 10 meet criteria 1 to 5. Tools found elsewhere (SERP recurring picks, content.js AI topics) were scored but go under Also considered. After the revision-2 re-score, Notion AI scores 7.7, below n8n (7.9) and above Claude Code (7.5); it is left out because it was not on the shortlist, and the draft says so. Replit scores 7.3, below all 10.

**How candidates were found**: the brief's shortlist from TheDevEdit keyword research, the recurring picks on the "top 10 ai tools" SERP, and the AI category topics already planned in `content.js` (AI coding assistants, AI automation tools, AI productivity tools, open source LLMs).

**Cursor and GitHub Copilot**: the first version of this research (2026-11-14) treated both as excluded and chose Replit and Notion AI as replacements. After the user allowed both products the same day, the list returned to the brief's original 10-tool shortlist. Replit and Notion AI moved to "Also considered". Their dossiers and claims (C80 to C93) stay below because the also-considered cards and score sheet still use them.
- Considered and not chosen: Replit and Notion AI (see above; 7.3 and 7.7 after the revision-2 re-score), Lovable (pricing page did not show plan prices when checked), Zapier (overlaps n8n), Mistral Le Chat (overlaps the five general assistants), Gemini Notebook (part of Google's Gemini plans), OpenAI Codex (part of ChatGPT plans), Microsoft Copilot Studio (a builder tool, billed separately). Midjourney was considered but its docs returned HTTP 403, so it could not be verified and is not mentioned in the draft.

**Excluded-vendor check** (every item and every mention checked against the 305-row list on 2026-11-14, re-checked after the "Allowed exceptions" update and again for every name added in revision 1):

| Item / mention | Company | On list? | Notes |
|---|---|---|---|
| Cursor | Anysphere (cursor.com) | Listed, **ALLOWED EXCEPTION** | Cursor's docs say it works with GitHub and JetBrains. The draft names neither; it says its docs "list GitLab, Azure DevOps, Bitbucket, Slack and Linear among the tools it works with" (partial list, worded as partial per audit R10) |
| GitHub Copilot | GitHub (Microsoft) | GitHub listed; **GitHub Copilot is an ALLOWED EXCEPTION** | The rest of GitHub stays excluded. "GitHub" appears only inside the product name "GitHub Copilot" and in the quoted Copilot data statement. Links go only to Copilot's own pages: github.com/features/copilot/plans and docs.github.com/en/copilot/... (lead confirmed allowed, brief Human input 4). github.com/trust-center (general GitHub page) was read for scoring only and is **not linked**. **Revision 2 (audit-2 R2a):** SSO and SCIM are now credited from a Copilot docs page, "About enterprise accounts for Copilot Business" (https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business, a `/en/copilot/` page, allowed under brief Human input 4; C143). The page says an enterprise account manages Copilot Business licenses without other GitHub licenses. The earlier reasoning ("org SSO is a GitHub Enterprise feature") no longer applies to scoring. The draft names no other GitHub product and links only `/en/copilot/` pages and github.com/features/copilot/plans. Custom agents page (C142) is also a `/en/copilot/` page |
| LangChain | LangChain | Listed, **ALLOWED EXCEPTION** | Not needed in the draft; still not mentioned |
| ChatGPT, Codex | OpenAI | No | |
| Claude, Claude Code | Anthropic | No | |
| Gemini, Gemini Enterprise, Gemini Notebook, Google Workspace | Google | No | Google allowed by user decision |
| Microsoft 365 Copilot, Copilot Chat, Copilot Studio, Microsoft Entra ID, Purview | Microsoft | No | Microsoft allowed |
| Perplexity, Perplexity Computer | Perplexity AI | No | Perplexity's security page says Cloudflare provides DDoS protection (Cloudflare excluded): not used. Third-party write-ups of Computer list integrations including GitHub, Snowflake and Databricks (all excluded): not used |
| n8n | n8n GmbH | No | n8n's README is hosted on github.com (GitHub excluded, the repo is not Copilot). Draft does not link to it; the Code node is now cited from docs.n8n.io (C77). n8n's security page says Cloudflare manages its SSL certificates; not used |
| Hugging Face, HuggingChat | Hugging Face | No | |
| Connectors named in draft (rev. 1) | Gemini Enterprise: Microsoft 365, HubSpot, Jira. Microsoft 365 Copilot connectors: Salesforce, ServiceNow, Jira. GitHub Copilot agent integrations: Microsoft Teams, Slack, Linear, Azure Boards, Jira | No | Microsoft's connector page also names Oracle (excluded) and others; the draft names only Salesforce, ServiceNow and Jira |
| Also considered: Notion AI | Notion Labs | No | Notion's pricing page lists "Slack, Github & more" for Enterprise Search; the draft names neither |
| Also considered: Replit | Replit | No | |
| Also considered: Mistral Le Chat, Zapier, Lovable | Mistral AI, Zapier, Lovable | No | |
| Claude Code integrations named in draft | GitLab, Slack, Google Drive, Jira, VS Code | No | Claude Code docs also list JetBrains IDEs (JetBrains excluded), GitHub Actions and GitHub Code Review (GitHub excluded, not Copilot). None appear in the draft |
| Names and links added in revision 2 | Anthropic Directory and Claude connectors directory (Anthropic); Cursor help center (allowed exception); Copilot custom agents and Copilot Business enterprise accounts (`/en/copilot/` pages, allowed); Hugging Face Inference Providers; n8n privacy docs; Perplexity custom remote connectors; Gemini Enterprise custom MCP server (Google) | No | Checked against all 305 rows on 2026-11-14. Notion's pricing page and Replit's MCP docs name excluded vendors; the draft does not. "GitHub Enterprise Cloud" appears in the source page C143 but not in the draft |
| Hugging Face Inference Endpoints on AWS | AWS | No | AWS allowed. "Amazon Developer (Alexa, devices)" is listed but is a different product line; AWS is explicitly allowed |

**Ordering**: by editorial score from the rubric below, highest first. Ties at one decimal are broken by the unrounded weighted total; if that also ties, by the higher admin-and-data score. After the revision-2 re-score no two of the 10 tools share a one-decimal score, so the tie-break is not used.

**What was and was not done**: review of official documentation, pricing pages, help-center articles and trust/security pages on 2026-11-14. No hands-on testing, no test runs, no benchmark, no vendor briefings, and no vendor saw the article (lead confirmation, Human input 4). Prices were read from vendor pages on 2026-11-14 in USD where the page served USD (Google Workspace served INR only, so no Workspace USD price is used). Some OpenAI pages (openai.com, help.openai.com) returned HTTP 403 to direct fetch; for those, the evidence snippet comes from the search engine's index of the official page and is marked "(via search index)". Trust portals that render only a heading to a fetcher (trust.anthropic.com, trust.perplexity.ai, copilot.github.trust.page) were recorded as "not readable"; another vendor-run trust, security or data-protection page was used where one existed.

### Scoring rubric (editorial, documentation-based; anchors made literal in revision 1)

Overall = 0.30 × breadth + 0.20 × free/entry + 0.15 × pricing clarity + 0.15 × integrations + 0.20 × admin/data, rounded to one decimal (half up).

| Criterion | Weight | Literal scoring rule |
|---|---|---|
| Capability breadth | 30% | Count the jobs, out of six, that the vendor's own docs or pricing page list as part of the reviewed product's plans: (1) writing and chat, (2) cited research (web research with sources or a deep-research feature), (3) file and data analysis (upload or connect files and analyze them, spreadsheet or data analysis), (4) coding (a coding feature or agent included in the plans), (5) agents and automation (agents that take multi-step actions, scheduled tasks or automated workflows), (6) model hosting. A separate app the product's plans do not include is not counted. 10 = five or more jobs, 9 = four, 8 = three, 7 = two, 6 = one. |
| Free and entry access | 20% | 10 = free plan usable for the core job and paid entry at or under $10/mo. 8 = free plan usable for the core job and paid entry around $20 (or €20)/mo. 6 = free access only as a limited trial, or only through another paid subscription. 4 = no free option, paid entry at or under $25/mo. |
| Pricing clarity | 15% | Start at 10 and subtract 1 for each that applies: (a) a sales-only top tier (no public price), (b) usage credits or metered charges billed on top of the plan price, (c) promotional, time-limited or region-only prices, (d) a plan whose billing basis is not stated. Relative usage allowances on a fixed price ("4x more usage") are not a deduction, because the bill does not change. |
| Integrations | 15% | 6, plus 1 for each documented: (a) named connectors to third-party business apps, (b) MCP support, (c) a developer extension point (plugins, SDK, API, custom agents or code steps), (d) a catalogue the vendor says holds 100+ integrations or connectors. **Revision 2 clarification of (d):** credited only when the vendor states the count (for example "over 100", "400+", "2,000+", "over 950"). We do not count a marketplace page ourselves, because listings overlap across sections and change daily, so our own count would not be reproducible. This rule matches every (d) credit given in revision 1. It is applied to Cursor's marketplace (C138), which states no total. |
| Admin and data controls | 20% | Start at 10 and subtract 1 for each of six elements not found on any plan the vendor sells to businesses for this product: SSO, SCIM (revision 2, audit-2 R7: "SCIM documented for syncing users or groups from an identity provider"; Gemini Enterprise keeps the credit for SCIM group fetch from Entra ID and user and group autocomplete from Okta, C11b; Microsoft 365 Copilot stays "not found"), audit logs, no training on business data by default, retention controls (an admin or customer setting, or a custom retention period), and a compliance certification or attestation stated on the vendor's trust, security or data-protection page. **N/A rule**: an element that cannot apply to a product (for example no-training for a product where the vendor never receives customer content on any plan) is marked N/A and not deducted. The rule was checked for every tool and applied to none: every tool here processes customer content in a vendor-run cloud service on at least one plan. Hugging Face's earlier no-training waiver is withdrawn. **Revision 2 scope note on "no training":** credited when the vendor states that customer data its AI service handles is not used for training, even if the statement covers one AI surface of the product. This is how Hugging Face (Inference Providers, C144) and n8n (AI Assistant, C140) earn the element. The scope is recorded in each row so the call can be checked. |

### Score sheet (revision 2)

Every element of every criterion was re-checked for all 10 tools and both scored also-considered tools on 2026-11-14 (pages and claim IDs in the element tables below). Breadth and free/entry inputs were re-read against the same pages and did not change.

| # | Tool | Breadth (30%) | Free/entry (20%) | Pricing clarity (15%) | Integrations (15%) | Admin/data (20%) | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| 1 | ChatGPT | 10 | 10 | 8 | 9 | 10 | 9.55 | 9.6 |
| 2 | Claude | 10 | 8 | 9 | 10 | 10 | 9.45 | 9.5 |
| 3 | Gemini | 10 | 10 | 7 | 9 | 10 | 9.40 | 9.4 |
| 4 | Perplexity | 9 | 8 | 9 | 10 | 10 | 9.15 | 9.2 |
| 5 | Microsoft 365 Copilot | 10 | 6 | 8 | 10 | 9 | 8.70 | 8.7 |
| 6 | Cursor | 6 | 10 | 8 | 9 | 10 | 8.35 | 8.4 |
| 7 | Hugging Face | 6 | 10 | 9 | 8 | 9 | 8.15 | 8.2 |
| 8 | GitHub Copilot | 6 | 10 | 9 | 9 | 8 | 8.10 | 8.1 |
| 9 | n8n | 6 | 8 | 8 | 10 | 9 | 7.90 | 7.9 |
| 10 | Claude Code | 6 | 4 | 9 | 10 | 10 | 7.45 | 7.5 |
| (also considered) | Notion AI | 7 | 6 | 7 | 9 | 10 | 7.70 | 7.7 |
| (also considered) | Replit | 6 | 8 | 7 | 8 | 8 | 7.25 | 7.3 |

Arithmetic checks (weights 0.30, 0.20, 0.15, 0.15, 0.20; half-up rounding to one decimal):
- ChatGPT: 3.00 + 2.00 + 1.20 + 1.35 + 2.00 = 9.55 → 9.6.
- Claude: 3.00 + 1.60 + 1.35 + 1.50 + 2.00 = 9.45 → 9.5.
- Gemini: 3.00 + 2.00 + 1.05 + 1.35 + 2.00 = 9.40 → 9.4.
- Perplexity: 2.70 + 1.60 + 1.35 + 1.50 + 2.00 = 9.15 → 9.2.
- Microsoft 365 Copilot: 3.00 + 1.20 + 1.20 + 1.50 + 1.80 = 8.70 → 8.7.
- Cursor: 1.80 + 2.00 + 1.20 + 1.35 + 2.00 = 8.35 → 8.4.
- Hugging Face: 1.80 + 2.00 + 1.35 + 1.20 + 1.80 = 8.15 → 8.2.
- GitHub Copilot: 1.80 + 2.00 + 1.35 + 1.35 + 1.60 = 8.10 → 8.1.
- n8n: 1.80 + 1.60 + 1.20 + 1.50 + 1.80 = 7.90 → 7.9.
- Claude Code: 1.80 + 0.80 + 1.35 + 1.50 + 2.00 = 7.45 → 7.5.
- Notion AI: 2.10 + 1.20 + 1.05 + 1.35 + 2.00 = 7.70 → 7.7.
- Replit: 1.80 + 1.60 + 1.05 + 1.20 + 1.60 = 7.25 → 7.3.

No two of the 10 share a one-decimal score, so the tie-break is not used.

**Rank changes from revision 1 (audit-2 R2):**
- Claude moves 3 → 2 (9.3 → 9.5): integrations (d) credited from Anthropic's "over 950 MCP servers" (C133).
- Gemini moves 2 → 3 (9.4 → 9.4): MCP credited (C132, +1) and AI credits deducted (C131, −1). The score is unchanged but Claude passes it.
- Perplexity stays 4 (9.0 → 9.2): MCP credited (C135).
- Cursor stays 6 (8.3 → 8.4): pricing (b) deducted for top-offs and third-party usage billing (C136, −1); no-training by default found for Teams and Enterprise (C137, +1 admin).
- Hugging Face stays 7 (8.0 → 8.2): no-training found in the Inference Providers security docs (C144, +1 admin).
- GitHub Copilot moves 9 → 8 (7.6 → 8.1): SSO and SCIM found (C143, +2 admin); custom agents credited as an extension point (C142, +1 integrations).
- n8n moves 8 → 9 (7.9 → 7.9): overage charges deducted (C139, −1 pricing); AI Assistant no-training found (C140, +1 admin).
- Claude Code stays 10 (7.3 → 7.5): integrations (d) credited, because Claude Code's MCP docs say any remote server in the Anthropic Directory can be added (C134, with C133).
- Notion AI 7.4 → 7.7 (Notion MCP C148, Enterprise custom data retention C147). Replit 6.9 → 7.3 (MCP C149, SOC 2 Type 2 on its Information Security docs page C150).

**Differences from audit-2's recomputation** (auditor: Cursor 8.2, GitHub Copilot 8.1 at #7, Hugging Face 8.0 at #8, n8n 7.7, Claude Code 7.3). Each difference comes from an element the auditor did not re-check:
- Cursor 8.4, not 8.2: Cursor's help center says "For teams, Privacy Mode is enabled by default for all team members" and "Privacy Mode is on by default for Enterprise teams" (C137). The no-training-by-default element is found, so admin goes 9 → 10.
- Hugging Face 8.2, not 8.0, and it ranks #7 ahead of GitHub Copilot (8.1): https://huggingface.co/docs/inference-providers/security says "Hugging Face does not store any user data for training purposes" (C144). Admin goes 8 → 9.
- n8n 7.9, not 7.7: https://docs.n8n.io/privacy-and-security/privacy/ says the workflow context sent to its AI Assistant "is not used to train the AI services' models" (C140). Admin goes 8 → 9.
- Claude Code 7.5, not 7.3: audit-2 R2(b) asked for this check. https://code.claude.com/docs/en/mcp says "Directory connectors use the same MCP infrastructure as Claude Code, so you can add any remote server listed there with `claude mcp add`" (C134). Integrations go 9 → 10.
- Everything else matches the auditor: ChatGPT 9.6, Claude 9.5, Gemini 9.4, Perplexity 9.2, Microsoft 365 Copilot 8.7, GitHub Copilot 8.1.

Sentences re-confirmed against this sheet: "Cursor ... is the highest-scoring coding tool on this list" (8.4 vs 8.1 and 7.5). "The three coding tools, n8n and Hugging Face ... take places 6 to 10" (ranks 6 to 10 are Cursor, Hugging Face, GitHub Copilot, n8n and Claude Code). "Claude Code scores lowest here" (7.5) "... on admin and data controls it matches Claude" (10 and 10). "ChatGPT and Gemini are the two that score 10 on our free-and-entry criterion" among the general assistants. The FAQ pair is "9.6 vs 9.5". ChatGPT and Gemini are the only tools with 10 on breadth, free/entry and admin, and pricing clarity separates them (8 vs 7); that is the R4 sentence. The Hugging Face sentence now reads "admin-and-data score is 9".

### Breadth: job checklist

| Tool | Writing/chat | Cited research | File/data analysis | Coding | Agents/automation | Model hosting | Jobs | Score |
|---|---|---|---|---|---|---|---|---|
| ChatGPT | ✓ C01 | ✓ deep research, C01a | ✓ data analysis "Yes" on Go and Plus, C01a | ✓ Codex, C01a, C04 | ✓ scheduled tasks on Go and Plus, C01a | not found | 5 | 10 |
| Gemini | ✓ chat, Canvas, Notebook "Research and writing assistant", C10b | ✓ Deep Research, C10 | ✓ "Upload up to 1,500 pages of your documents", C10b | ✓ Google Antigravity agent access on AI Pro and Ultra, C10b | ✓ Workflow Builder and prebuilt agents (Gemini Enterprise), C10b | not found | 5 | 10 |
| Claude | ✓ C20 | ✓ web search on Free, Research on Pro, C20a | ✓ "Create and edit files with code execution", C20a | ✓ Claude Code, C20 | ✓ "Hand off and schedule tasks", Claude in Chrome, C20a | not found | 5 | 10 |
| Perplexity | ✓ answers; "Create polished documents & apps" (Pro), C60a | ✓ citations, Deep Research, C60 | ✓ file uploads (Free limited), C60a | not found (no coding feature on the pricing page) | ✓ Computer, "an independent digital worker", paid plans, C64 | not found | 4 | 9 |
| Microsoft 365 Copilot | ✓ Word, Outlook, C51 | ✓ web search via Bing (C53); Copilot Search answers "with a citation" (C54) | ✓ Excel, C51 | ✓ Copilot Code (add-on plus usage billing, Frontier), C51 | ✓ agents, Cowork, Autopilot, C50, C51 | not found | 5 | 10 |
| Hugging Face | not counted: HuggingChat is a separate app that the pricing page's plans do not include (C41, C43) | not found | not found | not found | not found | ✓ Hub, Inference Endpoints, C40, C41 | 1 | 6 |
| Cursor | — | — | — | ✓ C111, C112 | Cursor's agent is a coding agent, counted under coding | — | 1 | 6 |
| GitHub Copilot | — | — | — | ✓ C122 | coding agent counted under coding | — | 1 | 6 |
| n8n | — | — | — | Code node is a workflow step, not an AI coding job | ✓ AI Agent node, workflows, C70 | — | 1 | 6 |
| Claude Code | — | — | — | ✓ C30 | scheduled tasks and CI are coding work, counted under coding | — | 1 | 6 |
| Notion AI | ✓ C81 | not found (Q&A across workspace; citations not verified) | not found | not found | ✓ Notion Agent multi-step tasks, Custom Agents, C80, C81 | — | 2 | 7 |
| Replit | — | — | — | ✓ C90 | Agent builds apps; counted under coding | — | 1 | 6 |

Custom GPTs (audit R5): no longer used as a breadth item for ChatGPT. OpenAI's guide says custom GPTs are being retired in favour of plugins (C09). ChatGPT's 5 jobs stand without them.

### Free and entry access

| Tool | Free option | Paid entry | Anchor | Score |
|---|---|---|---|---|
| ChatGPT | Free plan (C01) | Go $8 (C03) | ≤ $10 | 10 |
| Gemini | Free plan (C10) | AI Plus $4.99 (C10) | ≤ $10 | 10 |
| Claude | Free plan, limited (C20) | Pro $17 annual / $20 (C20) | ~$20 | 8 |
| Perplexity | Free plan (C60) | Pro $20 ($17 annual) (C60, C61) | ~$20 | 8 |
| Microsoft 365 Copilot | Copilot Chat only with an eligible paid Microsoft 365 plan (C50) | add-on | through another paid subscription | 6 |
| Cursor | Free plan, limited AI usage (C110) | Plus $8 (C110) | ≤ $10 | 10 |
| Hugging Face | Free account, free CPU Basic and ZeroGPU Spaces (C41) | PRO $9 (C41) | ≤ $10 | 10 |
| n8n | Free self-hosted Community edition (C71) | Starter €20 annual (C70) | ~€20 | 8 |
| GitHub Copilot | Free, up to 2,000 completions (C121) | Pro $10 (C120) | ≤ $10 | 10 |
| Claude Code | none (C30) | Claude Pro $17 / $20 (C20) | no free option, ≤ $25 | 4 |
| Notion AI | trial only on Free and Plus (C80) | Business $20 (C80) | trial only | 6 |
| Replit | Starter free (C91) | Core $20 / $18 annual (C92) | ~$20 | 8 |

### Pricing clarity: deductions

| Tool | (a) Sales-only top tier | (b) Credits / metered charges | (c) Promo or regional | (d) Billing basis missing | Score |
|---|---|---|---|---|---|
| ChatGPT | −1 Enterprise contact sales (C03) | −1 usage-billed Codex-only Business seat (C05) | none found (learn.chatgpt.com/docs/pricing, chatgpt.com/pricing re-read rev. 2) | none | 8 |
| Gemini | none (Gemini Enterprise editions priced, C10b) | **−1 (rev. 2)** "You can extend your limits by purchasing AI credits" (C131) | −1 Workspace prices vary by region; page served INR only (C12) | −1 Gemini Enterprise "per seat per month" with no billing term (C10b; audit R17) | **7** |
| Claude | none (Enterprise priced, C21) | −1 Enterprise usage billed at API rates (C21) | none | none | 9 |
| Perplexity | none (Enterprise Pro and Max priced, C61) | −1 credits ("10,000 monthly credits" on Max, C60a) | none | none | 9 |
| Microsoft 365 Copilot | none | −1 Copilot Credits for Cowork, Autopilot, Work IQ APIs (C50) | −1 $18 promotional rate (C50) | none | 8 |
| Cursor | −1 Enterprise custom (C110) | **−1 (rev. 2)** "you can keep going with top-offs"; "3rd party models are available in Cursor, billed separately by usage" (C136). Usage multiples on fixed prices are still not a deduction | none | none (monthly basis stated) | **8** |
| Hugging Face | none (Enterprise $50/user listed, even though the button is "Talk to sales", C41) | −1 Spaces hardware, storage and Endpoints billed hourly (C41) | none | none | 9 |
| n8n | −1 Enterprise contact sales (C70) | **−1 (rev. 2)** "Overage fees: Capped / Capped / Custom"; "overage charges may apply"; "You are able to purchase extra credits" (C139) | none | none (annual basis stated) | **8** |
| GitHub Copilot | none (Enterprise $39 per seat, C120) | −1 AI credits (C121) | none | none | 9 |
| Claude Code | none (bundled into priced Claude plans, C20) | −1 API-rate usage on Enterprise and Console accounts (C21, C30) | none | none | 9 |
| Notion AI | −1 Enterprise custom (C80) | −1 Notion credits for Custom Agents (C80) | none | −1 monthly vs yearly split not shown (C80, re-confirmed rev. 2) | 7 |
| Replit | −1 Enterprise custom (C92) | −1 credit-based plans (C92) | none | −1 per-user vs per-workspace basis not stated (C92, re-confirmed rev. 2) | 7 |

Revision 2: element (b) was re-checked on every tool's pricing page. The three new deductions above (Gemini, Cursor, n8n) are the ones audit-2 named. No other tool gained or lost a pricing element.

### Integrations: checklist

| Tool | (a) Named third-party connectors | (b) MCP | (c) Developer extension point | (d) 100+ catalogue | Score |
|---|---|---|---|---|---|
| ChatGPT | ✓ "Slack integration" (C04a) | ✓ MCP in the Business/Enterprise feature table (C04a); plugins "can include skills and MCP servers" (C146) | ✓ plugins (C06) | not found (rev. 2, audit-2 R2b): learn.chatgpt.com/docs/plugins and learn.chatgpt.com/docs/pricing state no directory count; help.openai.com returned 403 to this fetcher; only third-party counts exist, which the rubric does not use (C146) | 9 |
| Gemini | ✓ "Microsoft 365, Google Workspace, HubSpot, Jira" (C10b) | **✓ (rev. 2)** custom MCP server for Gemini Enterprise (C132) | ✓ Agent Development Kit, third-party agents (C10b) | not found (rev. 2): Gemini plans page says only "a library of connectors"; the connectors introduction page names 7 third-party connectors and states no count (C152). A third-party blog's "100+" figure is not used | **9** |
| Claude | ✓ Google Drive, Jira, Slack via MCP in Claude Code, which Claude plans include (C31, C20) | ✓ (C31) | ✓ hooks, skills, Agent SDK (C31) | **✓ (rev. 2)** "over 950 MCP servers in the connectors directory" (C133) | **10** |
| Perplexity | ✓ Slack (C61) | **✓ (rev. 2)** custom remote connectors via MCP (C135) | ✓ API platform, "five APIs" (C65) | ✓ "Connect 400+ app connectors" on the pricing page (C60a; plan column unclear, count is product-level) | **10** |
| Microsoft 365 Copilot | ✓ Salesforce, ServiceNow, Jira and others (C54) | ✓ federated connectors "use a Model Context Protocol (MCP) model" (C54) | ✓ custom connectors via Microsoft 365 Agents Toolkit or Graph connectors API (C54) | ✓ "over 100 prebuilt connectors" (C54) | 10 |
| Cursor | ✓ GitLab, Azure DevOps, Bitbucket, Slack, Linear (C111) | ✓ (C111) | ✓ plugins, skills, rules (C111) | not found (rev. 2): cursor.com/marketplace lists plugins by category but states no total, and the pricing page gives no count (C138). Not credited under the vendor-stated-count rule | 9 |
| Hugging Face | not found (rev. 2, audit-2 R2a): huggingface.co/pricing names AWS, Azure and GCP only as Inference Endpoints hosts, not business-app connectors; the Hub docs cover library integrations. Slack and other app connectors appear only on third-party automation sites, not on Hugging Face pages (C145) | ✓ MCP server docs (C40) | ✓ libraries incl. Transformers; Inference Providers API (C40, C41) | not found (no stated count on the pricing page or Hub docs index) | 8 |
| n8n | ✓ (C73) | ✓ MCP Server Trigger and Client (C70) | ✓ Code node, JavaScript or Python (C77) | ✓ "2,000+ integrations" (C73) | 10 |
| GitHub Copilot | ✓ Microsoft Teams, Slack, Linear, Azure Boards, Jira (C125) | ✓ (C120); custom agent profiles "can also configure MCP servers" (C142) | **✓ (rev. 2)** custom agents (C142) | not found (rev. 2): the custom-agents and integrations pages state no count | **9** |
| Claude Code | ✓ Google Drive, Jira, Slack, GitLab CI/CD (C31) | ✓ (C31) | ✓ hooks, skills, Agent SDK (C31) | **✓ (rev. 2, audit-2 R2b)** Claude Code's MCP docs: any remote server in the Anthropic Directory can be added with `claude mcp add` (C134); Anthropic states the directory lists over 950 MCP servers (C133) | **10** |
| Notion AI | ✓ Slack, Google Drive (C80, C81) | **✓ (rev. 2)** Notion MCP (C148) | ✓ Custom Agents (C80) | not found: pricing page gives no count (C80) | **9** |
| Replit | ✓ BigQuery, Slack (C90) | **✓ (rev. 2)** "Replit Agent can connect to hundreds of external tools and data sources through the Model Context Protocol (MCP)" (C149) | not found: the docs.replit.com/extensions pages now serve a general FAQ, and the pricing page lists no API or SDK (C151) | not found: "hundreds of external tools" describes what MCP can reach, not a catalogue Replit publishes with a count | **8** |

### Admin and data controls: six-element checklist

"✓" = found, with claim ID. "not found" = not found in the vendor pages read on 2026-11-14 (deduct 1). N/A applied to no tool.

| Tool | SSO | SCIM | Audit logs | No training by default (business) | Retention controls | Compliance on trust/security/data-protection page | Score |
|---|---|---|---|---|---|---|---|
| ChatGPT | ✓ Business SAML SSO (C04) | ✓ Enterprise "including SCIM" (C04a) | ✓ Enterprise Compliance API (C04) | ✓ Business (C04) | ✓ Enterprise "Data retention and data residency controls" (C04a) | ✓ trust.openai.com SOC 2 Type 2, ISO/IEC 27001:2022 (C07) | 10 |
| Gemini | ✓ Gemini Enterprise: identity provider "must support OIDC or SAML 2.0" via Workforce Identity Federation (C11b) | ✓ SCIM documented for Entra ID and Okta group and user lookup (C11b; narrow scope, noted) | ✓ Workspace "Gemini for Workspace log events" (C12a) | ✓ Gemini Enterprise (C11) and Workspace (C12c) | ✓ Workspace admin auto-deletion: 90 days, 540 days, 1,080 days or never (C12b) | ✓ Workspace AI security page: "ISO 42001, BSI C5 and FedRAMP High" (C12c) | 10 |
| Claude | ✓ Team (C20a) | ✓ Enterprise (C20a) | ✓ Enterprise (C20a) | ✓ Team "No model training on your content by default" (C20a) | ✓ Enterprise "Custom data retention controls" (C20a) | ✓ Anthropic Privacy Center: ISO 27001:2022, ISO/IEC 42001:2023, SOC 2 Type I & II (C22). trust.anthropic.com not readable | 10 |
| Perplexity | ✓ Enterprise SSO (C62) | ✓ Enterprise SCIM (C62) | ✓ Enterprise audit logs (C62) | ✓ "We never train our LLMs on enterprise customer's data" (C62) | ✓ "automatic file deletion up to 1 day" (C62) | ✓ security page "SOC 2 Type 2 certified by independent auditors" (C63). trust.perplexity.ai not readable | 10 |
| Microsoft 365 Copilot | ✓ Microsoft Entra ID work account required; Entra ID is the sign-in identity provider (C53) | not found (no SCIM step documented for Copilot; users are added or synced through the admin center) | ✓ EDP "supports audit" (C52) | ✓ EDP (C52) | ✓ retention policies (C52) | ✓ EDP page: GDPR, EU Data Boundary, ISO/IEC 27018 (C52) | 9 |
| Cursor | ✓ Teams SAML/OIDC (C110) | ✓ Enterprise (C110) | ✓ Enterprise (C110) | **✓ (rev. 2)** Cursor help center: "For teams, Privacy Mode is enabled by default for all team members"; "Privacy Mode is on by default for Enterprise teams"; "Privacy Mode ensures your code is never used for training by Cursor or other AI model providers" (C137). The security page's "can be enabled in settings or by a team or enterprise admin" (C115) describes individual accounts and admin enforcement | ✓ Teams custom Chat data retention (C110) | ✓ security page SOC 2 Type II, ISO/IEC 27001:2022, ISO/IEC 42001:2023 (C114) | **10** |
| Hugging Face | ✓ Team SAML & OIDC (C41) | ✓ Enterprise (C41) | ✓ Team (C41) | **✓ (rev. 2)** Inference Providers "Security & Compliance" docs: "Hugging Face does not store any user data for training purposes" (C144). Scope: inference traffic routed through Hugging Face; the pricing page and Hub security docs still make no statement on Hub content | not found (Storage Regions is location, not retention, C41; the 30-day debugging-log period in C144 is not a customer control; no retention setting found in the pages read) | ✓ security docs "SOC2 Type 2 certified" (C42) | **9** |
| n8n | ✓ Business and Enterprise (C70, C75) | not found (rev. 2): no SCIM on n8n.io/pricing or in n8n's docs; a web search found only a community feature request and third-party add-ons (C141) | ✓ Enterprise "Audit logging" (C75) | **✓ (rev. 2)** n8n privacy docs: data sent to AI services for the Assistant "is not used to train the AI services' models"; the Assistant is "on by default for n8n Cloud" (C140). Scope: n8n's own AI Assistant; LLM calls inside workflows use the customer's own model credentials | ✓ log retention 7 days / 30 days / unlimited by plan (C75); self-hosted pruning via EXECUTIONS_DATA_MAX_AGE (C76) | ✓ security page: public SOC 3 report, program "aligns" to SOC 2 (C74) | **9** |
| GitHub Copilot | **✓ (rev. 2)** "Optionally, you can configure SAML single sign-on (SSO)" for a Copilot Business enterprise account (C143) | **✓ (rev. 2)** "provisioning managed user accounts from an identity provider (IdP) using SCIM" (C143) | ✓ "The audit log retains events for the last 180 days" (C124) | ✓ Business/Enterprise (C123) | not found (the 180-day audit log period is not a customer retention control; no retention setting found in Copilot docs; rev. 2 web search found only third-party summaries of fixed retention periods, C153) | not found: copilot.github.trust.page still renders only a heading (re-checked rev. 2, C153); github.com/trust-center names no Copilot certification (C126) | **8** |
| Claude Code | ✓ via Claude Team/Enterprise, which include Claude Code (C20a) | ✓ (C20a) | ✓ (C20a) | ✓ (C20a) | ✓ (C20a) | ✓ (C22) | 10 |
| Notion AI | ✓ Business (C80) | ✓ Enterprise (C80) | ✓ Enterprise (C80) | ✓ "will not use your data to train our models unless you opt in" (C80) | **✓ (rev. 2)** Enterprise "Custom data retention settings" controlling "when pages are deleted from Trash, and how long they are retained afterward" (C147) | ✓ security page SOC 2, ISO 27001 (C82) | **10** |
| Replit | ✓ Enterprise (C92) | ✓ Enterprise (C92) | ✓ Enterprise (C92) | not found (pricing page, Information Security page) | not found (same pages) | **✓ (rev. 2)** docs Information Security page: "Replit has achieved SOC 2 Type 2 Attestation of Compliance" (C150) | **8** |

Revision 2 re-check of SSO and SCIM for every tool: Microsoft 365 Copilot SCIM stays not found. A web search returned only general Microsoft Entra SCIM pages (enabling the SCIM API in a tenant, provisioning to apps), and no Copilot page documents SCIM for syncing Copilot users (audit-2 R7). n8n SCIM is not found (C141). Every other tool's SSO and SCIM rows are unchanged and were re-read from the same sources.

Revision 2 changes to this table: Cursor 9 → 10, Hugging Face 8 → 9, n8n 8 → 9, GitHub Copilot 6 → 8, Notion AI 9 → 10, Replit 7 → 8 (claim IDs in the rows). The paragraph below records the revision-1 changes.

Change from revision 0, per audit B2: Hugging Face no longer gets the no-training waiver (10 → 8). Microsoft gets SSO credit only from the Microsoft Learn requirements page (C53) and loses 1 for SCIM (10 → 9). Gemini rises (8 → 10) because Google's own Gemini Enterprise and Workspace admin pages document all six elements; the earlier deduction reflected sources not yet read, not missing features. GitHub Copilot falls (7 → 6) and n8n rises (7 → 8) under the literal count. Claude and Claude Code rise to 10 because the Anthropic Privacy Center lists certifications.

## Item dossiers

### ChatGPT (OpenAI)
- Product: ChatGPT, by OpenAI. Plans: Free, Go, Plus, Pro, Business, Enterprise, Edu (C01, C03).
- Free: unlimited text chats "subject to abuse guardrails"; limited deep research, uploads, data analysis, Codex (C01, C01a).
- Go $8/mo ("This plan may include ads"), data analysis and scheduled tasks "Yes"; Plus $20/mo; Pro from $100/mo with $100, $200 or $500 tiers; Business $20/user/mo billed annually for 2+ users, $25 monthly; Enterprise & Edu contact sales (C01a, C03). Plus has no annual billing (C02, via search index).
- **Pro $200 status (corrected in revision 2)**: OpenAI paused new $200 sign-ups on September 10, 2026 and **reopened them on September 29, 2026**. The help article now says "Pro 200 is also available for new subscriptions again", and the monthly price "remains $200" (C03a). The draft no longer mentions the pause. It keeps "from $100/mo (Pro, with $100, $200 and $500 tiers)".
- Plus adds "Projects, scheduled tasks, and custom GPTs", expanded deep research and Codex (C01a).
- Business: "No training on your business data by default"; "a secure, dedicated workspace with essential admin controls, SAML SSO, and MFA"; plugins, connectors and MCP in the feature table. Enterprise/Edu: "including SCIM, EKM, user analytics, domain verification"; "Audit logs and usage monitoring via the Compliance API"; "Data retention and data residency controls" (C04, C04a).
- Business seats: Standard $25 monthly / $20 annual; Premium $125 / $100; 2-seat minimum; 200-seat cap from Aug 24, 2026 (C05, via search index).
- Extensions: plugins "Extend ChatGPT and Codex" (C06). Codex cloud integrations include "Slack integration" (C04a).
- Trust: SOC 2 Type 2; ISO/IEC 27001:2022 covering API, ChatGPT Enterprise and ChatGPT Edu (C07).
- Product status: GPT-4o, GPT-4.1, GPT-4.1 mini, o4-mini, GPT-5 retired from ChatGPT on Feb 13, 2026 (C02, via search index). **Custom GPTs are being retired**: "We're transitioning custom GPTs to plugins"; "At retirement, custom GPTs stop running and leave the GPT directory"; no date given (C09).

### Gemini (Google)
- Plans (US): Free $0; Google AI Plus $4.99/mo; Google AI Pro $19.99/mo; Google AI Ultra from $99.99/mo ($199.99 tier) (C10).
- Free includes Deep Research, Gemini Live, Canvas, image generation and editing, Gemini Notebook "Research and writing assistant" (C10, C10b). "Upload up to 1,500 pages of your documents" (C10b). AI Pro: "Entry rate limits to agent model in Google Antigravity, our agentic development platform"; Ultra: higher limits (C10b).
- Gemini Enterprise: Business edition "Starting at" "$21 USD per seat per month", up to 300 seats, no IT setup, Workflow Builder, prebuilt agents, "Securely connect to productivity tools like Microsoft 365, Google Workspace, HubSpot, Jira, and more"; Standard/Plus "$30 USD per seat per month", ADK/third-party agents, VPC-SC, CMEK; no billing term stated; "isn't used to train Google models" (C11, C10b). 30-day no-cost trial for Business edition (C11a, via search index).
- Identity: "your identity provider must support OIDC or SAML 2.0"; SCIM documented for fetching Entra ID groups and for Okta user and group autocomplete (C11b).
- Security overview: "Gemini Enterprise doesn't use your prompts, generated responses, or connected enterprise data ... to train Google's foundation models"; "deletes user-requested data within 60 days" (C11c).
- Google Workspace: Starter includes "Gemini AI assistant in Gmail"; Standard "Gemini AI assistant in Gmail, Docs, Meet, and more" (C12). Admins "can run searches and take action on Gemini for Workspace log events" (C12a). Conversation history auto-deletion settings: 90, 540 or 1,080 days, or never, on Business and Enterprise editions (C12b). AI security page: "Gemini has received security and privacy certifications, including ISO 42001, BSI C5 and FedRAMP High"; "Google does not use customers' Workspace data to train or improve the underlying generative AI" (C12c).
- Rename: notebooklm.google 301-redirects to notebook.google, titled "Gemini Notebook" (C13).
- Revision 2: "You can extend your limits by purchasing AI credits" (C131). Gemini Enterprise documents "how to connect your data sources using a custom Model Context Protocol (MCP) server" (C132). No connector count is stated on Google's pages (C152).

### Claude (Anthropic)
- Plans: Free $0; Pro $17/mo annual ($200 up front) or $20 monthly; Max $100/mo; Ultra $200/mo ("Everything in Max, plus:"); Team Standard $20/seat/mo annual or $25 monthly, Premium $100/$125, 2 to 150 seats; Enterprise $20/seat/mo billed annually, 20-seat minimum, usage billed at API rates (C20, C20a, C21).
- Free: "Search the web, create files, and run code," "Connect your apps and tools," "Create Artifacts". Pro: Research, "Hand off and schedule tasks," "Claude Code," "Claude in Chrome and Microsoft 365" (C20a).
- Team: "Single sign-on (SSO)", "Admin controls for remote and local connectors", "No model training on your content by default", Claude Code. Enterprise: SCIM, audit logs, "Compliance API for observability and monitoring", "Custom data retention controls", HIPAA-ready offering (C20a, C21).
- Free/Pro/Max/Ultra: model training "Opt-out" (C20; Ultra added in revision 2 per audit-2 R5, which read "Opt-out" for Ultra on claude.com/pricing).
- Connectors directory (revision 2): "Claude now lists over 950 MCP servers in the connectors directory" (Anthropic, July 28, 2026; C133).
- Certifications (Anthropic Privacy Center): "HIPAA-ready configuration (BAA available)", "ISO 27001:2022", "ISO/IEC 42001:2023", "SOC 2 Type I & Type II" (C22).

### Claude Code (Anthropic)
- "Claude Code is an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools. Available in your terminal, IDE, desktop app, and browser." (C30)
- Surfaces: terminal CLI (macOS, Linux, WSL, Windows), VS Code extension, desktop app, web, mobile (C30). JetBrains plugin also documented (excluded vendor: not used). No self-hosted deployment documented: the client runs locally against Anthropic's cloud models, so the table says "Cloud (local CLI, desktop, web)" (audit R8).
- Access: "Most surfaces require a Claude subscription or Anthropic Console account"; desktop app requires a paid subscription (C30). Included in Pro, Max, Ultra (via "Everything in Max"), Team and Enterprise (C20, C20a).
- Capabilities: git staging/commits/branches/PRs; GitLab CI/CD; MCP (Google Drive, Jira, Slack examples); CLAUDE.md; skills; hooks; subagents; Agent SDK; scheduled tasks; Slack @Claude to PR (C31).
- MCP directory (revision 2): "Browse reviewed connectors in the Anthropic Directory. Directory connectors use the same MCP infrastructure as Claude Code, so you can add any remote server listed there with `claude mcp add`" (C134).

### Hugging Face
- Hub: "over 3M models, 1M datasets, and 2M AI apps (Spaces)"; Inference Providers serverless API; over a dozen libraries incl. Transformers; MCP server and agent docs (C40).
- HuggingChat: separate app at huggingface.co/chat, "the chat app powered by open source AI models"; no plan requirement shown; the pricing page mentions it only in site navigation (C43, C41).
- Pricing: PRO $9/mo ("$2 of included inference credits monthly"); Team $20/user/mo with "SSO support (SAML & OIDC)", "Detailed action reviews with Audit Logs", "Data location control with Storage Regions"; Enterprise "$50 /month per user", "Automated user management with SCIM provisioning", button "Talk to sales"; Spaces CPU Basic free, ZeroGPU free, T4 small $0.40/hr ($288/month); Inference Endpoints from $0.033/hr, CPU $0.03/hr on AWS, T4 GPU $0.50/hr (C41).
- Security: "Hugging Face is GDPR compliant"; "SOC2 Type 2 certified"; BAA and GDPR DPA via Enterprise. No statement on training or retention controls found on the pricing page or Hub security docs (C41, C42).
- Inference Providers security docs (revision 2): "Hugging Face does not store any user data for training purposes. We do not store the request body or response when routing requests through Hugging Face. Logs are kept for debugging purposes for up to 30 days" (C144).
- Business-app connectors (revision 2): none named on Hugging Face's own pages (C145).

### Microsoft 365 Copilot (Microsoft)
- Pricing (US, per user/mo): Business Premium with Copilot $32 yearly / $38.40 monthly; Business Standard with Copilot $23.50 / $28.20; Copilot Business add-on $21 yearly ($18 promotional, first year, existing Business customers, July 1 to Dec 31, 2026) or $25.20 monthly; usage-based Copilot Credits for Cowork, Autopilot, Work IQ APIs; Copilot Chat "included at no additional cost with eligible Microsoft 365 plans" (C50; final URL https://www.microsoft.com/en-us/copilot/pricing/business per audit R13).
- Licenses and features: Premium grounds in Microsoft Graph and Work IQ; in-app features in Word, Excel, PowerPoint, Outlook, OneNote, Teams; Copilot Code needs the add-on plus usage-based billing, in Frontier (C51).
- Rename: "Microsoft 365 Copilot is now named Microsoft Copilot" (C51, C53).
- Identity: "Users must have a work or school account in Microsoft Entra ID"; AI Administrator role; web search "can retrieve information from the Bing search service" (C53).
- Connectors: "Microsoft offers over 100 prebuilt connectors", naming Box, Dropbox, Google Drive, Confluence, Salesforce, ServiceNow, Workday, Zendesk, Jira and others; federated connectors "use a Model Context Protocol (MCP) model"; custom connectors via Agents Toolkit or Graph connectors API; Copilot Search answers "with a citation" (C54).
- Data: prompts, responses and Graph data "aren't used to train foundation models"; sensitivity labels, retention, audit; GDPR, EU Data Boundary, ISO/IEC 27018; HIPAA for properly configured implementations (C52).

### Cursor (Anysphere) — allowed exception
- "Cursor is a coding agent for building ambitious software"; "Add plugins, skills, MCPs, and rules from one place"; works with GitLab, Azure DevOps, Bitbucket, Slack, Linear "and more" (also GitHub and JetBrains: not used) (C111).
- Agent: "can complete complex coding tasks independently, run terminal commands, and edit code" (C112).
- Platforms: macOS 12+, Windows 10+, Linux. Plan Mode "waits for approval before coding" (C113).
- Pricing (monthly): Free $0 ("Limited"); Plus $8 (Grok models only); Premium $30 (4x Plus); Super $100; Ultra $200; Teams $30+/user/month; Enterprise custom. No annual prices shown (C110).
- Teams: SAML/OIDC SSO, team-wide privacy settings, custom Chat data retention. Enterprise: SCIM, audit logs, repository/model/MCP access controls (C110).
- Security: "Cursor holds AIUC-1, ISO/IEC 27001:2022, and ISO/IEC 42001:2023 certifications, along with a SOC 2 Type II attestation"; "Privacy Mode can be enabled in settings or by a team or enterprise admin"; "When enabled, we will not train on your data" (C114, C115).
- Privacy Mode defaults (revision 2): "For teams, Privacy Mode is enabled by default for all team members"; "Privacy Mode is on by default for Enterprise teams"; admins can enforce it so members cannot disable it (C137).
- Usage billing (revision 2): "you can keep going with top-offs, or wait for your allowance to refresh"; "3rd party models are available in Cursor, billed separately by usage" (C136).
- Marketplace (revision 2): cursor.com/marketplace lists plugins by category and states no total (C138).

### GitHub Copilot (GitHub, Microsoft) — allowed exception
- "GitHub Copilot is an AI assistant that helps you write, understand, and ship software." (C122; final URL https://docs.github.com/en/copilot/get-started/about-github-copilot)
- Pricing per user/month: Free; Pro $10; Pro+ $39; Max $100; Business $19 per granted seat; Enterprise $39 per granted seat (C120). "1 AI credit = $0.01 USD"; Free up to 2,000 completions/month; coding agent and code review from Pro (C121).
- Data: "GitHub does not use Copilot Business or Copilot Enterprise customer data to train AI models"; individual plans from April 24, 2026 unless opted out (C123).
- Audit log: "The audit log retains events for the last 180 days"; covers plan changes, settings, policies, licenses (C124).
- Integrations: "Copilot cloud agent supports integrations with the following tools: Microsoft Teams, Slack, Linear, Azure Boards, Jira" (C125).
- Enterprise account for Copilot Business (revision 2): "You'll add users to the enterprise by provisioning managed user accounts from an identity provider (IdP) using SCIM"; "Optionally, you can configure SAML single sign-on (SSO)"; an enterprise account manages Copilot Business licenses without consuming other GitHub licenses (C143).
- Custom agents (revision 2): "Custom agents are specialized versions of the Copilot agent that you tailor to particular tasks and workflows"; a profile "can also configure MCP servers" (C142).
- Not verified: customer retention controls in Copilot's own pages; Copilot trust center still not readable (C126, C153).

### Perplexity
- Plans: Free; Pro $17/mo when billed annually; Max $167/mo annually (C60). Help center: Pro $20/mo or $200/yr; Max $200/mo or $2,000/yr; Enterprise Pro $40/mo or $400/yr per seat; Enterprise Max $325/mo or $3,250/yr per seat (C61).
- Pricing page: Free "Citations in every answer", file uploads "Limited"; Pro "Deep research", "Create polished documents & apps", "Expanded Computer access"; Max "10,000 monthly credits"; "Connect 400+ app connectors"; links to API docs and security page (C60, C60a).
- Computer: "an independent digital worker that completes tasks and workflows for you"; "runs tasks in the background"; "available on paid plans" (C64).
- API platform: "Real-time, web-wide research and Q&A capabilities for your products"; five APIs (C65).
- Slack connector available to Pro, Max, Enterprise Pro, Enterprise Max (C61).
- Enterprise: SSO and SCIM; audit logs; "automatic file deletion up to 1 day"; "We never train our LLMs on enterprise customer's data"; "SOC 2 Type II Certified" (C62). Security page: "SOC 2 Type 2 certified by independent auditors" (C63).
- Custom remote connectors (revision 2): "With the Model Context Protocol (MCP), you can connect Perplexity to any service that has a compatible MCP server running on a remote server"; in an organization an administrator must turn on "Allow members to add custom connectors" (C135).

### n8n
- Plans: Starter "20€/mo, billed annually" (2.5K executions, Cloud); Pro €50 (10K); Business €667 (40K, "currently only available for self-hosted n8n"); Enterprise contact sales; "Pricing is based on monthly workflow executions, regardless of complexity"; "No credit card is required for the n8n Cloud trial" (C70, C75).
- Admin by plan: SSO and LDAP on Business and Enterprise; Audit logging and log streaming on Enterprise; log retention 7 days (Starter), 30 days (Pro), unlimited (Enterprise) (C75). Self-hosted: "n8n enables pruning by default"; EXECUTIONS_DATA_MAX_AGE default 336 hours (C76).
- Community edition: "Without a license key, n8n runs as the free Community edition"; Docker, Docker Compose, one-line setup (C71; final URL https://docs.n8n.io/deploy/host-n8n).
- AI: AI Agent node, MCP Server Trigger and Client, human approval for tool calls (C70). Code node: "write custom JavaScript or Python and run it as a step in your workflow" (C77).
- Integrations: "Browse 2,000+ integrations for apps, services, and APIs" (C73).
- Security: aligns to SOC 2; annual independent audits; SOC 3 public; n8n Cloud on Microsoft Azure, data hosted in the EU (C74).
- Overages (revision 2): overage fees "Capped" on Starter and Pro, "Custom" on Enterprise; "overage charges may apply if you do not upgrade to the next usage tier"; "You are able to purchase extra credits" (C139).
- AI Assistant data (revision 2): "This data is not used to train the AI services' models"; data is sent only if the workspace has opted in to the Assistant, "which is on by default for n8n Cloud"; credentials and actual workflow output data are not sent (C140).
- SCIM: not found (C141).

### Notion AI (Notion) — Also considered
- Plans: Free $0; Plus $10; Business $20; Enterprise custom, per member per month; "Save up to 20% with yearly" (C80).
- AI: Free/Plus "Trial of Notion AI"; Business/Enterprise include Notion Agent, AI Meeting Notes, Enterprise Search; Custom Agents "$10 per 1,000 monthly Notion credits" (C80).
- Data and admin: Enterprise "zero data retention" with LLM providers; no training unless opt-in; SSO on Business; SCIM and audit log on Enterprise (C80). SOC 2, ISO 27001, BAA for Enterprise (C82).
- Revision 2: Enterprise "Custom data retention settings" (C147); Notion MCP "lets your AI assistant find answers in your workspace, turn notes into documents, and manage your projects in Notion" (C148). Notion's pricing page names an excluded vendor among its connections; the draft does not name it.

### Replit — Also considered
- Agent sets up projects, builds apps, checks its work; Plan mode; asks before paid actions (C90; final URL https://docs.replit.com/features/agent/overview).
- Starter (free): "The Starter plan gives you everything you need to start building on Replit"; one free published app that "will automatically go down after 30 days" (C91, re-confirmed 2026-11-14).
- Core $20/mo or $18/mo annual; Pro $100/mo; Enterprise custom with "SSO, SCIM & audit logs" (C92). Enterprise page: SOC 2 Type II badge, BYOC (C93).
- Revision 2: Agent "can connect to hundreds of external tools and data sources through the Model Context Protocol (MCP)" (C149). Docs Information Security page: "Replit has achieved SOC 2 Type 2 Attestation of Compliance" (C150). The Extensions docs no longer load (C151). Replit's MCP docs name excluded vendors among featured servers; the draft does not name them.

### Also considered (verified one-liners)
- Mistral (Le Chat): Free plan; Pro $14.99/mo; Free lists 100+ connectors (C100; final URL https://mistral.ai/pricing/).
- Zapier: Free $0 with 100 tasks/mo; Agents basic access and MCP on all plans (C101).
- Lovable: free plan "daily grant of 5 build credits (up to 30 a month)"; no Pro/Business prices shown (C102).
- Gemini Notebook: see C13, C10b.
- OpenAI Codex: included in ChatGPT plans from Free ("Limited Codex access") (C01a).
- Microsoft Copilot Studio: "a graphical, low-code studio for building and managing AI-powered agents and workflows" (C55).

## Claim table

| ID | Claim | Source URL | Source type (content.md tier) | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| C01 | ChatGPT Free and Plus features; Go may include ads | https://chatgpt.com/pricing/ | 3 official product page | 2026-11-14 | "Unlimited text chats 'subject to abuse guardrails'" / "This plan may include ads." |
| C01a | Per-plan features: deep research (Free limited, Plus expanded), data analysis (Free limited, Go and Plus Yes), scheduled tasks (Go, Plus), Codex (Free "Limited Codex access"), Plus "Projects, scheduled tasks, and custom GPTs" | https://chatgpt.com/pricing/ | 3 official product page | 2026-11-14 | "Limited deep research" / "Limited Codex access" / "Projects, scheduled tasks, and custom GPTs" |
| C02 | Plus no annual billing; models retired Feb 13, 2026 | https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus | 1 official docs (via search index; direct fetch 403) | 2026-11-14 | "we do not support annual billing or the option to pay for multiple months in advance" |
| C03 | ChatGPT prices: Free, Go $8, Plus $20, Pro $100/$200/$500, Business $20 annual / $25 monthly, Enterprise contact sales | https://learn.chatgpt.com/docs/pricing | 1 official docs | 2026-11-14 | "Plans at $100, $200, or $500 USD per month." |
| C03a | **Revision 2 (audit-2 R1): Pro 200 reopened to new subscriptions on September 29, 2026; monthly price remains $200.** The earlier pause (from Sept 10, 2026) is no longer current, and the draft no longer mentions it | https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers (final URL; the old `-about-chatgpt-pro-plans` slug redirects) | 1 official docs. The page was read directly with a browser user agent by the auditor on 2026-11-14 (audit-2, "Updated: 11 days ago"). This writer's WebFetch got HTTP 403 the same day; the search index returns the same text. Corroboration: C130 | 2026-11-14 | "Pro 200 is also available for new subscriptions again" / "Yes. New Pro 200 subscriptions are available from the pricing page... The monthly price remains $200." / "The reduction announced in our September 29 email is canceled." Pro tiers: "Choose from three monthly Pro plans" ($100, $200, $500) |
| C04 | Business: no training by default, SAML SSO, MFA; Enterprise: Compliance API audit logs | https://learn.chatgpt.com/docs/pricing | 1 official docs | 2026-11-14 | "No training on your business data by default." / "Audit logs and usage monitoring via the Compliance API." |
| C04a | Enterprise SCIM, retention controls; plugins, connectors, MCP in feature table; Plus Codex "Slack integration" | https://learn.chatgpt.com/docs/pricing | 1 official docs | 2026-11-14 | "including SCIM, EKM, user analytics, domain verification" / "Data retention and data residency controls" / "Cloud-based integrations like automatic code review and Slack integration" |
| C05 | Business seat types, usage-billed Codex seat, 200-seat cap | https://help.openai.com/en/articles/8792536-managing-billing-and-seats-in-chatgpt-business | 1 official docs (via search index) | 2026-11-14 | "Starting on Aug 24, 2026, the maximum is 200 paid Standard and Premium seats" |
| C06 | Plugins extend ChatGPT and Codex | https://learn.chatgpt.com/docs | 1 official docs | 2026-11-14 | "Plugins: 'Extend ChatGPT and Codex'" |
| C07 | SOC 2 Type 2; ISO/IEC 27001:2022 for API, ChatGPT Enterprise, Edu | https://trust.openai.com/ | 2 official trust page | 2026-11-14 | "covers 'OpenAI's API, ChatGPT Enterprise, and ChatGPT Edu services.'" |
| C09 | Custom GPTs moving to plugins; creation will stop; at retirement GPTs stop running; no date | https://learn.chatgpt.com/docs/migrate-custom-gpts (rev. 2: trailing slash removed, audit-2 R6) | 1 official docs | 2026-11-14 | "We're transitioning custom GPTs to plugins." / "even after new GPT creation stops" / "At retirement, custom GPTs stop running and leave the GPT directory." |
| C10 | Gemini US plans and free-tier features | https://gemini.google/us/subscriptions/?hl=en | 3 official product page | 2026-11-14 | "$4.99/ month" / "Starting at: $99.99/ month" |
| C10a | Free includes Gemini Notebook; AI Pro Antigravity (India locale) | https://gemini.google/subscriptions/ | 3 official product page | 2026-11-14 | "Includes Gemini Notebook, a research and writing assistant" |
| C10b | US page: document uploads; Antigravity on AI Pro/Ultra; Gemini Enterprise connectors, Workflow Builder, ADK; "$21 USD per seat per month" with no billing term | https://gemini.google/us/subscriptions/?hl=en | 3 official product page | 2026-11-14 | "Upload up to 1,500 pages of your documents" / "Securely connect to productivity tools like Microsoft 365, Google Workspace, HubSpot, Jira, and more" |
| C11 | Gemini Enterprise editions, seats, VPC-SC/CMEK, no training | https://gemini.google/us/subscriptions/?hl=en | 3 official product page | 2026-11-14 | "isn't used to train Google models or models for any other customer" |
| C11a | Business edition 30-day trial | https://cloud.google.com/gemini-enterprise/business | 3 (via search index) | 2026-11-14 | "no cost for 30 days" |
| C11b | Gemini Enterprise identity: OIDC or SAML 2.0 via Workforce Identity Federation; SCIM for Entra ID and Okta | https://docs.cloud.google.com/gemini/enterprise/docs/configure-identity-provider | 1 official docs | 2026-11-14 | "your identity provider must support OIDC or SAML 2.0" / "SCIM ... is necessary to fetch a large number of groups from Entra ID" |
| C11c | Gemini Enterprise no training; deletion within 60 days | https://docs.cloud.google.com/gemini/enterprise/docs/security-overview | 1 official docs | 2026-11-14 | "Gemini Enterprise deletes user-requested data within 60 days." |
| C12 | Workspace Starter/Standard Gemini features | https://workspace.google.com/pricing | 3 official product page | 2026-11-14 | "Gemini AI assistant in Gmail, Docs, Meet, and more" |
| C12a | Workspace Gemini audit log events | https://knowledge.workspace.google.com/admin/reports/gemini-for-workspace-log-events | 1 official docs | 2026-11-14 | "you can run searches and take action on Gemini for Workspace log events." |
| C12b | Workspace Gemini conversation auto-deletion settings | https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-gemini-in-workspace-conversation-history-settings | 1 official docs | 2026-11-14 | "Delete after 90 days (~3 months)" / "Delete after 540 days (~18 months)" / "Delete after 1080 days (~3 years)" |
| C12c | Gemini certifications; no training on Workspace data | https://workspace.google.com/security/ai-privacy/ | 2 official security/compliance page | 2026-11-14 | "Gemini has received security and privacy certifications, including ISO 42001, BSI C5 and FedRAMP High" |
| C13 | notebooklm.google redirects to Gemini Notebook | https://notebook.google/ | 3 | 2026-11-14 | title "Gemini Notebook \| AI Research Tool & Thinking Partner" |
| C20 | Claude Free/Pro/Max prices; Pro includes Claude Code; training opt-out | https://claude.com/pricing | 3 official product page | 2026-11-14 | "$17/month with annual billing" |
| C20a | Ultra "Everything in Max"; Free/Pro features; Team SSO, connectors, no training; Enterprise SCIM, audit logs, Compliance API, custom retention; Claude Code on Team and Enterprise | https://claude.com/pricing | 3 official product page | 2026-11-14 | "Everything in Max, plus:" / "Hand off and schedule tasks" / "Custom data retention controls" |
| C21 | Team and Enterprise prices; usage at API rates | https://claude.com/pricing | 3 | 2026-11-14 | "US$20/seat/month, billed annually, 20 seat minimum" |
| C22 | Anthropic certifications | https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained (rev. 2 final URL, audit-2 R6; re-read 2026-11-14, same four items) | 2 official data-protection page (Anthropic Privacy Center, "Compliance Controls & Certifications") | 2026-11-14 | "ISO 27001:2022 (Information Security Management)" / "ISO/IEC 42001:2023 (AI Management Systems)" / "SOC 2 Type I & Type II" |
| C30 | Claude Code definition, surfaces, access | https://code.claude.com/docs/en/overview | 1 | 2026-11-14 | "Most surfaces require a Claude subscription or Anthropic Console account." |
| C31 | Claude Code git, GitLab CI/CD, MCP, CLAUDE.md, hooks, Windows note | https://code.claude.com/docs/en/overview | 1 | 2026-11-14 | "It stages changes, writes commit messages, creates branches, and opens pull requests." |
| C40 | HF Hub counts, libraries, MCP | https://huggingface.co/docs/hub/index | 1 | 2026-11-14 | "It hosts over 3M models, 1M datasets, and 2M AI apps (Spaces)" |
| C41 | HF pricing and plan controls | https://huggingface.co/pricing | 3 | 2026-11-14 | "SSO support (SAML & OIDC)" / "Automated user management with SCIM provisioning" / "$288" |
| C42 | HF GDPR, SOC2 Type 2 | https://huggingface.co/docs/hub/security | 1 (security page) | 2026-11-14 | "Hugging Face is also SOC2 Type 2 certified" |
| C43 | HuggingChat exists as a separate chat app | https://huggingface.co/chat/ | 3 | 2026-11-14 | title "HuggingChat - Chat with AI models"; "the chat app powered by open source AI models" |
| C50 | Microsoft 365 Copilot prices, promo, Credits, Copilot Chat | https://www.microsoft.com/en-us/copilot/pricing/business | 3 | 2026-11-14 | "included at no additional cost with eligible Microsoft 365 plans" |
| C51 | Features, Graph grounding, renames, Copilot Code | https://learn.microsoft.com/en-us/copilot/plan/copilot-overview | 1 (updated 2026-11-10) | 2026-11-14 | "The Microsoft 365 Copilot app is now called Microsoft Copilot" |
| C52 | EDP: no training, labels, retention, audit, compliance | https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection | 1 (updated 2026-11-04) | 2026-11-14 | "aren't used to train foundation models" |
| C53 | Entra ID account required; web search via Bing | https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements | 1 official docs (ms.date 2026-11-04) | 2026-11-14 | "Users must have a work or school account in Microsoft Entra ID." / "Copilot can retrieve information from the Bing search service." |
| C54 | Copilot connectors: 100+ prebuilt, named services, MCP federated connectors, custom connectors, cited answers | https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview | 1 official docs (ms.date 2026-10-06) | 2026-11-14 | "Microsoft offers over 100 prebuilt connectors for popular services" / "Federated connectors: Use a Model Context Protocol (MCP) model" |
| C55 | Copilot Studio definition | https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio | 1 | 2026-11-14 | "a graphical, low-code studio for building and managing AI-powered agents and workflows" |
| C60 | Perplexity Free/Pro/Max; citations | https://www.perplexity.ai/hub/pricing | 3 | 2026-11-14 | "Citations in every answer" |
| C60a | Pricing page features: file uploads, documents & apps, Computer, credits, 400+ connectors | https://www.perplexity.ai/hub/pricing | 3 | 2026-11-14 | "Create polished documents & apps" / "Expanded Computer access" / "10,000 monthly credits" / "Connect 400+ app connectors" |
| C61 | Perplexity per-plan prices; Slack connector plans | https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack | 1 | 2026-11-14 | "Enterprise Pro: $40/month or $400/year per seat" |
| C62 | Perplexity Enterprise controls | https://www.perplexity.ai/enterprise | 3 | 2026-11-14 | "Track user activity with audit logs for compliance." / "automatic file deletion up to 1 day" / "We never train our LLMs on enterprise customer's data." |
| C63 | Perplexity SOC 2 Type 2 on security page | https://www.perplexity.ai/hub/security | 2 official security page | 2026-11-14 | "SOC 2 Type 2 certified by independent auditors" |
| C64 | Perplexity Computer definition and plans | https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer | 1 | 2026-11-14 | "an independent digital worker that completes tasks and workflows for you" / "Computer is available on paid plans." |
| C65 | Perplexity API platform | https://docs.perplexity.ai/ | 1 | 2026-11-14 | "Real-time, web-wide research and Q&A capabilities for your products." |
| C70 | n8n plans, pricing basis, trial, SSO, AI nodes | https://n8n.io/pricing/ | 3 | 2026-11-14 | "Pricing is based on monthly workflow executions, regardless of complexity." / "No credit card is required for the n8n Cloud trial." |
| C71 | Community edition free without license key | https://docs.n8n.io/deploy/host-n8n | 1 | 2026-11-14 | "Without a license key, n8n runs as the free Community edition" |
| C72 | JS, Python, npm in workflows (README) | n8n README on github.com | 2. NOT linked (GitHub excluded); superseded by C77 | 2026-11-14 | "Combine visual building with JavaScript, Python, and npm packages" |
| C73 | 2,000+ integrations | https://n8n.io/integrations/ | 3 | 2026-11-14 | "Browse 2,000+ integrations for apps, services, and APIs" |
| C74 | SOC 2-aligned, SOC 3 public, EU hosting on Azure, self-host encryption responsibility | https://n8n.io/legal/security/ | 2 official security page | 2026-11-14 | "aligns its security program to SOC 2" / "currently hosted in the European Union" |
| C75 | n8n audit logging, log streaming, log retention by plan; Business self-hosted only | https://n8n.io/pricing/ | 3 | 2026-11-14 | Audit logging "Included" (Enterprise); log retention "7 days" / "30 days" / "Unlimited"; "The Business plan is currently only available for self-hosted n8n." |
| C76 | Self-hosted execution pruning on by default | https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/manage-execution-data | 1 | 2026-11-14 | "n8n enables pruning by default." / "default: 336 hours -> 14 days" |
| C77 | Code node runs JavaScript or Python | https://docs.n8n.io/build/code-in-n8n/using-the-code-node (rev. 2 final URL, audit-2 R6; re-read 2026-11-14: "Use the Code node to write custom JavaScript or Python and run it as a step in your workflow.") | 1 | 2026-11-14 | "write custom JavaScript or Python and run it as a step in your workflow" |
| C80 | Notion plans, AI, credits, retention, training, admin | https://www.notion.com/pricing | 3 | 2026-11-14 | "Trial of Notion AI" |
| C81 | Notion Agent capabilities | https://www.notion.com/help/guides/notion-ai-for-docs | 1 | 2026-11-14 | "search connected tools such as Slack or Google Drive" |
| C82 | Notion SOC 2, ISO 27001, BAA | https://www.notion.com/security | 2 | 2026-11-14 | "SOC 2 Certified" |
| C90 | Replit Agent capabilities | https://docs.replit.com/features/agent/overview | 1 | 2026-11-14 | "Replit asks for confirmation before a paid action starts." |
| C91 | Replit Starter free plan | https://docs.replit.com/billing/plans/starter-plan (rev. 2 final URL, audit-2 R6; re-read 2026-11-14, both quotes present) | 1 | 2026-11-14 (re-confirmed in revision 1) | "The Starter plan gives you everything you need to start building on Replit." / "This published link will automatically go down after 30 days." |
| C92 | Replit Core/Pro/Enterprise | https://replit.com/pricing | 3 | 2026-11-14 | "SSO, SCIM & audit logs" |
| C93 | Replit Enterprise SOC 2 Type II badge | https://replit.com/enterprise | 3 | 2026-11-14 | SOC 2 Type II badge |
| C100 | Mistral plans | https://mistral.ai/pricing/ | 3 | 2026-11-14 | "$14.99/month" / "100+ connectors" |
| C101 | Zapier free tasks, Agents and MCP | https://zapier.com/pricing | 3 | 2026-11-14 | "All plans include basic access" |
| C102 | Lovable free credits; prices not shown | https://lovable.dev/pricing | 3 | 2026-11-14 | "daily grant of 5 build credits (up to 30 a month)" |
| C110 | Cursor plans and admin features | https://cursor.com/pricing | 3 | 2026-11-14 | Plus "Grok models only" / Enterprise "SCIM seat management" |
| C111 | Cursor definition, extensions, integrations | https://cursor.com/docs | 1 | 2026-11-14 | "Add plugins, skills, MCPs, and rules from one place" |
| C112 | Cursor Agent | https://cursor.com/docs/agent/overview | 1 | 2026-11-14 | "can complete complex coding tasks independently, run terminal commands, and edit code" |
| C113 | Cursor OS support; Plan Mode | https://cursor.com/docs/get-started/quickstart | 1 | 2026-11-14 | "waits for approval before coding" |
| C114 | Cursor certifications; no training when Privacy Mode on | https://cursor.com/security | 2 | 2026-11-14 | "When enabled, we will not train on your data." |
| C115 | Cursor Privacy Mode is opt-in, not a stated default | https://cursor.com/security | 2 | 2026-11-14 | "Privacy Mode can be enabled in settings or by a team or enterprise admin." |
| C120 | GitHub Copilot plan prices | https://docs.github.com/en/copilot/get-started/plans | 1 | 2026-11-14 | "Copilot Business: $19 per granted seat" |
| C121 | Copilot Free completions; agent from Pro; AI credits | https://github.com/features/copilot/plans | 3 | 2026-11-14 | "1 AI credit = $0.01 USD" |
| C122 | GitHub Copilot definition | https://docs.github.com/en/copilot/get-started/about-github-copilot | 1 | 2026-11-14 | "GitHub Copilot is an AI assistant that helps you write, understand, and ship software." |
| C123 | Copilot data use | https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies | 1 | 2026-11-14 | "GitHub does not use Copilot Business or Copilot Enterprise customer data to train AI models." |
| C124 | Copilot audit log | https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs (rev. 2 final URL, audit-2 R6; re-read 2026-11-14) | 1 | 2026-11-14 | "The audit log retains events for the last 180 days." |
| C125 | Copilot agent integrations | https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/about-copilot-integrations (rev. 2 final URL, audit-2 R6; re-read 2026-11-14) | 1 | 2026-11-14 | "Currently, Copilot cloud agent supports integrations with the following tools: Microsoft Teams, Slack, Linear, Azure Boards, Jira" |
| C126 | Copilot compliance not verifiable | https://copilot.github.trust.page/ ; https://github.com/trust-center (read only, not linked) | 2 official trust pages | 2026-11-14 | Trust page renders only the heading "github.com Trust Center"; github.com/trust-center states no Copilot-specific certification |
| C130 | Corroboration of C03a: OpenAI reopening the $200 Pro plan to new sign-ups (Sept 29, 2026) | https://the-decoder.com/openai-reopens-its-200-pro-plan-but-cuts-api-credits-in-half-as-it-nudges-users-toward-pay-per-use/ | 10 independent publication (corroboration only; not linked in draft) | 2026-11-14 | Dated "Sep 29, 2026": "OpenAI is reopening its $200-per-month Pro subscription to new sign-ups but cutting API credits per dollar in half." |
| C131 | Gemini: limits can be extended with purchased AI credits (pricing clarity b) | https://gemini.google/us/subscriptions/?hl=en | 3 official product page | 2026-11-14 | "You can extend your limits by purchasing AI credits." |
| C132 | Gemini Enterprise: custom MCP server for data sources (integrations b) | https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server | 1 official docs | 2026-11-14 | "This page explains how to connect your data sources using a custom Model Context Protocol (MCP) server" |
| C133 | Claude connectors directory: over 950 MCP servers (integrations d) | https://claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude | 2 official company page (dated July 28, 2026) | 2026-11-14 | "Claude now lists over 950 MCP servers in the connectors directory, used by millions of people every day." |
| C134 | Claude Code can add any remote server from the Anthropic Directory (Claude Code integrations d) | https://code.claude.com/docs/en/mcp | 1 official docs | 2026-11-14 | "Browse reviewed connectors in the Anthropic Directory." / "Directory connectors use the same MCP infrastructure as Claude Code, so you can add any remote server listed there with `claude mcp add`." |
| C135 | Perplexity custom remote connectors via MCP (integrations b) | https://www.perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors | 1 official docs | 2026-11-14 | "With the Model Context Protocol (MCP), you can connect Perplexity to any service that has a compatible MCP server running on a remote server." Admin must turn on "Allow members to add custom connectors" |
| C136 | Cursor top-offs and usage-billed third-party models (pricing clarity b) | https://cursor.com/pricing | 3 official product page | 2026-11-14 | "you can keep going with top-offs, or wait for your allowance to refresh." / "3rd party models are available in Cursor, billed separately by usage" |
| C137 | Cursor Privacy Mode on by default for teams and Enterprise; no training with Privacy Mode (admin: no training by default) | https://cursor.com/help/security-and-privacy/privacy ; https://cursor.com/docs/enterprise/privacy-and-data-governance | 1 official docs/help | 2026-11-14 | "For teams, Privacy Mode is enabled by default for all team members." / "Privacy Mode is on by default for Enterprise teams." / "Privacy Mode ensures your code is never used for training by Cursor or other AI model providers." |
| C138 | Cursor marketplace states no total count (integrations d not credited) | https://cursor.com/marketplace | 3 official product page | 2026-11-14 | Category sections (Infrastructure, Data & Analytics, Productivity, Payments and others) with "View N more" links; no total stated |
| C139 | n8n overage fees and extra credits (pricing clarity b) | https://n8n.io/pricing/ | 3 official product page | 2026-11-14 | "Overage fees: Capped / Capped / Custom" / "overage charges may apply if you do not upgrade to the next usage tier." / "You are able to purchase extra credits." |
| C140 | n8n AI Assistant data not used for training (admin: no training) | https://docs.n8n.io/privacy-and-security/privacy/ | 1 official docs | 2026-11-14 | "This data is not used to train the AI services' models." / "Data is only sent to AI services if your workspace has opted in to use the Assistant, which is on by default for n8n Cloud." |
| C141 | n8n SCIM not found | https://n8n.io/pricing/ ; web search of docs.n8n.io | 3 / search | 2026-11-14 | Pricing page lists SSO and LDAP, audit logging and log retention; no SCIM. Search found only a community feature request and third-party add-ons |
| C142 | GitHub Copilot custom agents (integrations c) | https://docs.github.com/en/copilot/concepts/customizations/custom-agents | 1 official docs | 2026-11-14 | "Custom agents are specialized versions of the Copilot agent that you tailor to particular tasks and workflows." / "a profile can also configure MCP servers for that agent." |
| C143 | Copilot Business enterprise account: SCIM provisioning and optional SAML SSO (admin SSO, SCIM) | https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business | 1 official docs | 2026-11-14 | "You'll add users to the enterprise by provisioning managed user accounts from an identity provider (IdP) using SCIM." / "Optionally, you can configure SAML single sign-on (SSO)..." / manages "only Copilot Business licenses" |
| C144 | Hugging Face Inference Providers: no user data stored for training (admin: no training) | https://huggingface.co/docs/inference-providers/security | 1 official docs ("Security & Compliance") | 2026-11-14 | "Hugging Face does not store any user data for training purposes. We do not store the request body or response when routing requests through Hugging Face." |
| C145 | Hugging Face names no business-app connectors on its own pages (integrations a not found) | https://huggingface.co/pricing ; https://huggingface.co/docs/hub/index | 3 / 1 | 2026-11-14 | Pricing page names AWS, Azure, GCP only as Inference Endpoints hosts; no Slack or similar connectors. App connectors appear only on third-party automation sites (not used) |
| C146 | ChatGPT plugin directory: no stated count; plugins can include MCP servers (integrations d not found) | https://learn.chatgpt.com/docs/plugins | 1 official docs | 2026-11-14 | Page title "Plugins \| ChatGPT Learn"; plugins "can include skills and MCP servers"; no count. Third-party counts (1,624; 330) not used |
| C147 | Notion Enterprise custom data retention settings (admin: retention) | https://www.notion.com/pricing | 3 official product page | 2026-11-14 | "Custom data retention settings", controlling "when pages are deleted from Trash, and how long they are retained afterward" |
| C148 | Notion MCP (integrations b) | https://developers.notion.com/docs/mcp | 1 official docs | 2026-11-14 | "Notion MCP lets your AI assistant find answers in your workspace, turn notes into documents, and manage your projects in Notion." |
| C149 | Replit Agent MCP (integrations b) | https://docs.replit.com/build/connect-via-mcp | 1 official docs | 2026-11-14 | Replit Agent "can connect to hundreds of external tools and data sources through the Model Context Protocol (MCP)" / "add any custom MCP server you trust" |
| C150 | Replit SOC 2 Type 2 on its Information Security page (admin: compliance) | https://docs.replit.com/teams/information-security/overview | 2 official security page | 2026-11-14 | "Replit has achieved SOC 2 Type 2 Attestation of Compliance." |
| C151 | Replit Extensions docs no longer available (integrations c not found) | https://docs.replit.com/extensions/key-concepts | 1 | 2026-11-14 | Page serves a general help FAQ, no Extensions content |
| C152 | Gemini Enterprise connectors: no stated count (integrations d not found) | https://docs.cloud.google.com/gemini/enterprise/docs/introduction-to-connectors-and-data-stores ; https://gemini.google/us/subscriptions/?hl=en | 1 / 3 | 2026-11-14 | Names Microsoft Entra ID, OneDrive, Outlook, SharePoint, Jira Cloud, Confluence Cloud, ServiceNow; refers to a full list elsewhere; no count. Plans page: "a library of connectors" |
| C153 | Copilot trust center still unreadable; no Copilot customer retention control found | https://copilot.github.trust.page/ ; web search | 2 / search | 2026-11-14 | Trust page shows only "github.com Trust Center". Search returned only third-party summaries of fixed retention periods (IDE prompts not retained; 28 days elsewhere); no admin retention setting |
| C154 | Restyle (INTEGRATIONS, ChatGPT): plugin library names Gmail, Google Drive, Slack, SharePoint, Outlook, Teams, Salesforce | https://learn.chatgpt.com/docs/get-started-with-work | 1 official docs | 2026-11-14 (shared cache), re-read 2026-11-15 | "Plugins connect ChatGPT Work to tools your team uses, like Slack, Google Drive, SharePoint, email, calendars, customer relationship management systems, and project trackers." Library tiles read "Google Drive", "Outlook Email", "Gmail", "Teams", "Slack", "SharePoint", "Salesforce MCP" (the same library also shows two excluded vendors; not named in the draft) |
| C155 | Restyle (INTEGRATIONS, Claude): connectors for Slack, Google Drive, Gmail, Google Calendar, Linear, Microsoft 365; connectors work across surfaces | https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities | 1 official help center | 2026-11-14 (shared cache), re-read 2026-11-15 | "For example, you can connect Claude to Linear to create issues, to Slack to send messages, or to Google Drive to search your files." / "Google Drive, Gmail, Google Calendar, Microsoft 365" / "Connectors work across Claude, Claude Desktop, Claude Code, and the API" (the same parenthetical list names one excluded vendor; not used) |
| C156 | Restyle (INTEGRATIONS, Gemini): Gemini Enterprise connectors for SharePoint, OneDrive, Confluence, ServiceNow; plans page names Microsoft 365, HubSpot, Jira (C10b) | https://docs.cloud.google.com/gemini/enterprise/docs/introduction-to-connectors-and-data-stores ; https://gemini.google/us/subscriptions/?hl=en | 1 / 3 | 2026-11-15 (fetched) | "Microsoft SharePoint" / "Microsoft OneDrive" / "Confluence Cloud" / "ServiceNow" / "For the complete list of supported third-party data sources, see Connect a third-party data source." Plans page: "Securely connect to productivity tools like Microsoft 365, Google Workspace, HubSpot, Jira, and more" |
| C157 | Restyle (INTEGRATIONS, Perplexity): Computer connects with Gmail, Outlook, Linear, Slack, Notion, Salesforce | https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer | 1 official help center | 2026-11-14 (shared cache), re-read 2026-11-15 | "Computer connects with the tools you already use, including Gmail, Outlook" / "Linear, Slack, Notion" / "and Salesforce, along with finance tools and premium data connectors" (the same sentence names three excluded vendors; omitted from the draft) |
| C158 | Restyle (INTEGRATIONS, WHY, STANDOUT, PROS, Microsoft 365 Copilot): prebuilt connector names and count; custom connectors; Copilot Search cites | https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview | 1 official docs (ms.date 2026-10-06) | 2026-11-15 (fetched) | "Microsoft offers over 100 prebuilt connectors for popular services" / "Box, Dropbox, Google Drive, Confluence" / "Salesforce, ServiceNow" / "Workday, Zendesk, Jira, and more" / "you can build a custom connector by using the Microsoft 365 Agents Toolkit or the Microsoft Graph connectors API" / "Copilot Search looks across Microsoft 365 and connected systems" / "generate a concise answer with a citation" / "Federated connectors: Use a Model Context Protocol (MCP) model" (the databases line names one excluded vendor; not used) |
| C159 | Restyle (INTEGRATIONS, STANDOUT, Cursor): docs list GitLab, Azure DevOps, Bitbucket, Slack, Linear; one place for extensions | https://cursor.com/docs | 1 official docs | 2026-11-15 (fetched) | "GitLab, Azure DevOps, Bitbucket" / "Slack, Linear, and more" / "Add plugins, skills, MCPs, and rules from one place" / "Cursor is a coding agent for building ambitious software." (the full "Work with ..." list also names two excluded vendors; not used) |
| C160 | Restyle (INTEGRATIONS, Hugging Face): Hub-supported libraries include spaCy, Keras, fastai, Flair | https://huggingface.co/docs/hub/models-libraries | 1 official docs | 2026-11-15 (fetched) | "The Hub has support for dozens of libraries in the Open Source ecosystem." Table rows: "spaCy", "Keras", "fastai", "Flair" |
| C161 | Restyle (INTEGRATIONS, Hugging Face): Inference Endpoints instances on AWS, Azure and Google Cloud | https://huggingface.co/pricing | 3 official product page | 2026-11-14 (shared cache), re-read 2026-11-15 | "Inference Endpoints Dedicated inference, starting at $0.033/hour." / "Intel Sapphire Rapids aws" / "Intel Xeon azure" / "Intel Sapphire Rapids gcp" / "NVIDIA T4 aws 1 14GB $0.50" |
| C162 | Restyle (STANDOUT, PROS, ChatGPT): Business includes ChatGPT and Codex; SAML SSO and MFA; no training by default | https://learn.chatgpt.com/docs/pricing | 1 official docs | 2026-11-14 (shared cache), re-read 2026-11-15 | "ChatGPT and Codex across desktop and mobile apps" / "SAML SSO, and MFA" / "No training on your business data by default" |
| C163 | Restyle (STANDOUT, CONS, Claude): pricing-page quotes | https://claude.com/pricing | 3 official product page | 2026-11-14 (shared cache), re-read 2026-11-15 | "Admin controls for remote and local connectors" / "Hand off and schedule tasks" / "Search the web, create files, and run code" / "Opt-out" / "per seat per month plus usage billed at API rates" / "US$20/seat/month, billed annually, 20 seat minimum" |
| C164 | Restyle (PROS, Claude): HIPAA-ready configuration | https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained | 2 official data-protection page | 2026-11-14 (shared cache), re-read 2026-11-15 | "HIPAA-ready configuration (BAA available)" |
| C165 | Restyle (STANDOUT, PROS, CONS, Gemini): plans-page quotes | https://gemini.google/us/subscriptions/?hl=en | 3 official product page | 2026-11-14 (shared cache), re-read 2026-11-15 | "No IT setup needed" / "Build custom agents with our no-code Workflow Builder" / "Up to 300 seats" / "VPC-SC and Customer-Managed Encryption Keys" / "used to train Google models" (page sentence: "isn’t used to train Google models or models for any other customer") |
| C166 | Restyle (STANDOUT, Perplexity): Slack connector summarizes messages and can post to a channel | https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack | 1 official help center | 2026-11-14 (shared cache), re-read 2026-11-15 | "The Connector for Slack allows you to summarize and extract insights from Slack messages." / "You can then combine these insights with web data" / "Create a Slack post in <channel 1> with a summary" |
| C167 | Restyle (PROS, CONS, Cursor): pricing-page quotes | https://cursor.com/pricing | 3 official product page | 2026-11-14 (shared cache), re-read 2026-11-15 | "Plus includes Grok models only." / "4x more usage compared to Plus" / "SAML/OIDC SSO" / "Custom Chat data retention" / "SCIM seat management" / "Audit logs and service accounts" / "billed separately by usage" |
| C168 | Restyle (STANDOUT, Hugging Face): Inference Providers serverless API; ZeroGPU | https://huggingface.co/docs/hub/index | 1 official docs | 2026-11-14 (shared cache), re-read 2026-11-15 | "a serverless API is provided by Inference Providers" / "it dynamically provides NVIDIA RTX Pro 6000 Blackwell GPUs, in real-time, only when needed" |
| C169 | Restyle (overview, CONS, Microsoft 365 Copilot): app rename; Copilot Chat without the add-on uses web data only | https://learn.microsoft.com/en-us/copilot/plan/copilot-overview | 1 official docs | 2026-11-14 (shared cache), re-read 2026-11-15 | "The Microsoft 365 Copilot app is now called Microsoft Copilot" / "Securely interact with Copilot Chat using web data only" / "Securely interact with Copilot using web data and work data" |
| C170 | Restyle (PROS, Microsoft 365 Copilot): Business Standard with Copilot bundle price | https://www.microsoft.com/en-us/copilot/pricing/business | 3 official product page | 2026-11-14 (shared cache), re-read 2026-11-15 | "Microsoft 365 Business Standard with Copilot $23.50 user/month, paid yearly" |

### Restyle 2026-11-15: integration names and excluded-vendor check

Each INTEGRATIONS name comes from the vendor's own integration or connector page. Every name was checked against the 305 rows of `tech-listicle-team/excluded-vendors.md` (read 2026-11-15). Allowed exceptions (GitHub Copilot, Cursor, the LangChain stack) were not needed for any integration name.

| Tool | Names in the draft | Source URL (claim) | On excluded list? | Names on the source page left out |
|---|---|---|---|---|
| ChatGPT | Gmail, Google Drive, Slack, SharePoint, Outlook, Microsoft Teams, Salesforce | https://learn.chatgpt.com/docs/get-started-with-work (C154) | No (Google, Microsoft and Salesforce products are not listed) | GitHub (excluded), Adobe Acrobat (Adobe excluded) |
| Claude | Slack, Google Drive, Gmail, Google Calendar, Linear, Microsoft 365 | https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities (C155) | No | GitHub (excluded) |
| Gemini | Microsoft 365, HubSpot, Jira, SharePoint, OneDrive, Confluence, ServiceNow | https://gemini.google/us/subscriptions/?hl=en (C10b); https://docs.cloud.google.com/gemini/enterprise/docs/introduction-to-connectors-and-data-stores (C156) | No (Jira and Confluence are Atlassian, allowed by the user 2026-11-14) | none |
| Perplexity | Gmail, Outlook, Slack, Notion, Linear, Salesforce | https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer (C157) | No | GitHub, Snowflake, Databricks (all excluded) |
| Microsoft 365 Copilot | Salesforce, ServiceNow, Jira, Confluence, Box, Dropbox, Google Drive, Workday | https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview (C158) | No | Oracle (excluded) |
| Cursor | GitLab, Azure DevOps, Bitbucket, Slack, Linear | https://cursor.com/docs (C159) | No (Bitbucket is Atlassian, allowed; Azure DevOps is Microsoft, allowed) | GitHub, JetBrains (both excluded) |
| Hugging Face | spaCy, Keras, fastai, Flair; AWS, Azure, Google Cloud | https://huggingface.co/docs/hub/models-libraries (C160); https://huggingface.co/pricing (C161) | No (AWS, Microsoft and Google allowed; "Amazon Developer (Alexa, devices)" is a different listing) | none used from the libraries table that belong to listed vendors; the Hub docs' Streamlit (Snowflake, excluded) is not named |

Scope notes for the auditor:
- Hugging Face names no business-app connectors on its own pages (C145), so its INTEGRATIONS line names Hub-supported libraries and the clouds its Inference Endpoints run on. This matches its integrations score of 8 (element (a) not found).
- The Perplexity names are the connectors Computer documents (Computer is part of Perplexity's paid plans, C64). The ChatGPT names are the plugin library shown in OpenAI's Work guide; OpenAI's plugins docs say plugins extend ChatGPT and Codex (C06).
- Scores and ranks are unchanged. Every SCORE BREAKDOWN line copies `tools[].scores` from `page-content.mjs` (the revision-2 score sheet above): weighted totals 9.55, 9.45, 9.40, 9.15, 8.70, 8.35, 8.15.

## Gaps and open questions

1. **Ahrefs data**: units exhausted, so keyword volume/KD and the SERP top 10 were not re-verified. Values come from the brief.
2. **CLOSED (revision 2).** The OpenAI Pro pause gap is resolved. The auditor read https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers directly with a browser user agent on 2026-11-14 and found that Pro 200 reopened to new subscriptions on September 29, 2026 (C03a, corroborated by C130). The pause sentence is deleted from the draft. help.openai.com still returns 403 to this writer's fetcher, so C02 and C05 rely on search-index text, and the auditor read C02 directly in audit-2.
3. **Trust portals that do not render to a fetcher**: trust.anthropic.com, trust.perplexity.ai and copilot.github.trust.page show only a heading. Anthropic and Perplexity certifications come from their Privacy Center (C22) and security page (C63) instead. No readable Copilot-specific certification page was found, so the draft makes no Copilot compliance claim and Copilot loses the compliance element.
4. **Google Workspace USD prices**: the pricing page served INR. The draft does not quote Workspace prices.
5. **Gemini scoring spans three offers**: SSO and SCIM evidence is from Gemini Enterprise docs; audit logs and retention controls are from Workspace admin docs (C11b, C12a, C12b). The rubric counts an element if it is documented on any business plan for the product; the draft's Gemini section says which offer each control belongs to. Gemini Enterprise's SCIM documentation covers group and user lookup for Entra ID and Okta, a narrower use than full provisioning.
6. **Microsoft SCIM**: no SCIM step is documented for Microsoft 365 Copilot; users sign in with Entra ID accounts that are added or synced through the admin center (C53). Scored as "not found" per the audit's instruction.
7. **Perplexity "400+ app connectors"**: the pricing page's flattened table does not show which plan column it belongs to (C60a). It is used only as a product-level count for the integrations criterion and is not quoted in the draft.
8. **Notion billing period**: monthly vs yearly split not shown; draft says "$20 per member Business plan" only.
9. **Replit billing basis**: per-user vs per-workspace not stated.
10. **Structure deviations** (flagged in draft): "How we tested" became "How we evaluated", no terminal block, no "our test" strip, byline counts "tools reviewed", trust line points to #how-we-evaluated, also-considered heading "Reviewed, but not in the top 10", submit CTA "same rubric". Screenshots are placeholders.
11. **Formatter items (audit-1 R20, audit-2 R9)**: remove `[STRUCTURE NOTE]` lines at build time; sidebar "ON THIS PAGE" must read "How we evaluated"; the paragraph after each review's LIMITATIONS goes in the "Show more" detail area; the `<a id="how-we-evaluated">` anchor must survive formatting; "JUMP TO TOOL" must follow the revision-2 order (ChatGPT, Claude, Gemini, Perplexity, Microsoft 365 Copilot, Cursor, Hugging Face, GitHub Copilot, n8n, Claude Code).
12. **Still needs a human**: homepage screenshots with capture dates; submit page URL. The house byline (Human input 5) fills the author slot; a named author with credentials may replace it later (optional per audit-2).
13. **Revision 2 scope calls for the auditor to check**: (a) "no training" credited for Hugging Face (Inference Providers, C144) and n8n (AI Assistant, C140) from statements that cover one AI surface of each product; (b) integrations (d) credited only on a vendor-stated count, so Cursor's marketplace (C138) is not credited; (c) Claude Code (d) credited through the Anthropic Directory (C133 + C134). Each call is in the rubric notes and the element tables.
14. **Redirect status of new URLs**: this writer has no shell or curl in this session. New links (cursor.com/help/security-and-privacy/privacy, huggingface.co/docs/inference-providers/security, docs.n8n.io/privacy-and-security/privacy/, code.claude.com/docs/en/mcp, the Copilot custom-agents and enterprise-accounts pages, the Perplexity custom-connectors article, the Gemini custom-MCP page, the Claude MCP article) all returned content through WebFetch on 2026-11-14, but their HTTP status codes and redirect chains were not checked.
15. **Resolved by the lead (Human input 4)**: /how-we-test/ link removed; GitHub Copilot links allowed; content.js ratings will follow this article; unbuilt internal links marked `[LINK PENDING]`; no vendor review; rubric weights confirmed.
16. **Restyle 2026-11-15 (lead to decide)**: (a) Read time stays "17 min read" because lint computes it from final.md (about 3,863 words), but How we evaluated, Also considered and How to choose no longer render, so the visible page is about 2,800 words (about 12 to 13 min). (b) Facts cut to fit the 1.6 caps (still verified, still in this file): ChatGPT Pro tier detail ($200, $500), Claude Ultra and Team Premium prices, Gemini free-plan feature list (kept in the FAQ), the $18 Copilot promotional rate and $32 Business Premium bundle (promo kept in How to choose), the EU Data Boundary web-search caveat (C52), Copilot Code preview note, Cursor Super and Ultra prices, the Cursor Agent quote (kept in the FAQ). See restyle-log.md. (c) The trust line under the byline is kept as text because the model page keeps it; the build no longer renders it.

## Internal link candidates

None of these pages are built yet. Per brief Human input 4 the draft keeps the anchor text and marks each `[LINK PENDING: /<slug>/]` with no live link.

| URL | Anchor in draft | Note |
|---|---|---|
| /chatgpt-review/ | Read review (ChatGPT card) | Slug per page-structures.md section 0 |
| /microsoft-365-copilot-review/ | Read review (Microsoft 365 Copilot card) | Slug proposed |
| /cursor-review/ | Read review; Cursor review | Planned in content.js |
| /github-copilot-review/ | GitHub Copilot review | Planned in content.js |
| /claude-code-review/ | Claude Code review | Planned in content.js |
| /cursor-vs-github-copilot/ | Cursor vs GitHub Copilot | Planned (alphabetical slug) |
| /chatgpt-vs-claude/ | Read the full comparison | Alphabetical slug |
| /ai-coding-assistants/ | AI coding assistants list | Planned list |
| /ai-automation-tools/ | AI automation tools list | Planned list |
| /open-source-llms/ | open source LLMs list | Planned list |
| /ai-productivity-tools/ | (no longer used; Notion card rewritten) | |
| /how-we-test/ | not linked (describes hands-on testing; brief Human input 4) | Trust line links #how-we-evaluated instead |
