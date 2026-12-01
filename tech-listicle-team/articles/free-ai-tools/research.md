# Research: Free AI tools
Date: 2026-11-14 (all sources accessed 2026-11-14 unless a row says otherwise)
Revision 0. Item count changed from 10 to 7 mid-task (coordinator message relaying the user, 2026-11-14; brief.md now says `item_count: 7`). Ten candidates were scored; seven are ranked; the other three scored candidates are under Also considered with their scores.

**Revision 1 (2026-11-14, response to audit-1.md; lead decision on Needs human input 4: apply R1 as written).** Rubric (e) now credits only an AI command-line tool "in which you prompt the product's model or agent". Hugging Face's `hf` CLI is a Hub client, so HF (e) is withdrawn: features 9 → 8, total 8.70 → 8.40, and HF moves to Also considered. Cursor (8.45) takes the last pool place. New order: ChatGPT 9.5, n8n 9.3, Ollama 8.9, GitHub Copilot 8.7, Gemini 8.5, Cursor 8.5, Perplexity 8.3. Also in this revision: Copilot model evidence corrected (R2), the Copilot SSO/SCIM wording fixed (R3), Ollama system requirements added (R4), OpenAI rows moved to readable OpenAI pages (R5), the /ai-tools/ anchor updated (R6), and redirecting URLs replaced with their final URLs (R7). Changed or new rows are marked "(rev. 1)".

**Restyle (2026-11-15, lead task: page-structures.md section 1 as updated 2026-11-15).** Layout only: every review moved to the 1.6 fields (card lead, WHY WE PICKED IT, WHO IT'S FOR, STANDOUT FEATURES, INTEGRATIONS, FREE PLAN as the topic field, PRICING, PROS, CONS, SCORE BREAKDOWN); dek, short answer, card leads and FAQ answers cut to their caps. Scores, ranks, rubric, How we evaluated, Also considered and How to choose are unchanged. All facts reuse rows below; the only new facts are the integration names (R01 to R07, read from the shared page cache, fetched 2026-11-14, no new fetches) and the Gemini subscription check (R05). The WHY WE PICKED IT comparisons come from the score sheet (R08), and R09 adds the missing claim row for the existing Cursor X Subscription sentence. Per-change log: restyle-log.md.

## Inputs

| Field | Value |
|---|---|
| slug | free-ai-tools (URL `/free-ai-tools/`, approved by the user on 2026-11-14; not changed) |
| topic | Free AI tools |
| content_type | tools |
| structure | page-structures.md section 1, modified by the brief's Human input 2, 3 and 7: "How we evaluated" instead of "How we tested", no terminal block or test strip, editorial rubric scores, house byline, a BUSINESS PLAN WITH SSO table column, a per-tool SCORE BREAKDOWN line, and a per-tool FREE PLAN detail (the page's angle) |
| tools_covered | chosen by research, in rank order (rev. 1): ChatGPT, n8n, Ollama, GitHub Copilot, Gemini, Cursor, Perplexity |
| item_count | 7 (user, 2026-11-14: "in each article not more than 7 tools") |
| angle (brief) | AI tools you can use for free, ranked by what the free plan documents: limits, free vs paid features, card or trial rules, and what pushes you to pay. Every item has a free plan or free edition with no time limit. Several jobs, not only chatbots. Distinct from /ai-tools/ and /ai-tools-like-chatgpt/; scores specific to this list |
| test_data | not provided. Docs-based evaluation (brief Human input 2) |
| primary_keyword | free ai tools |
| secondary_keywords | best free ai tools, free ai tools for work, free ai apps (proposed in the brief; kept). Not confirmed with volume data: Ahrefs returned "API units limit reached" (see SERP notes). Result titles use "best free AI tools" and "free AI tools for work" (eWeek: "Best Free AI Tools for Work in 2026"), so the variants are in use |
| target_audience | (proposed) Professionals and technical teams at tech and B2B companies who want to do real work with AI before paying, or to pilot a tool for free, and need to know the free plan's limits and what it does with their data. Reason: content.md section 1 default audience; the brief's jobs (coding, automation, open models) are work jobs |
| search_intent | commercial investigation (proposed in the brief; kept). Reason: every result read is a ranked or grouped list of tools with free-tier notes |
| product / competitors | not provided. No client product, so no client disclosure line beyond the standard trust line |
| site | thedevedit.com. Live internal pages: https://thedevedit.com/ai-tools/ and https://thedevedit.com/ai-tools-like-chatgpt/ |
| live_url | not provided (crawler checks not applicable) |
| author | House byline (Human input 3): "TheDevEdit Editorial Team", role "Editorial team", bio quoted exactly from the brief |
| vendor review | No vendor saw, previewed or paid for this article (Human input 6). Affiliate links may exist |

## Search intent and SERP notes

- **Ahrefs**: `doc` read for `keywords-explorer-overview` and `serp-overview`, then each was called once on 2026-11-14 (US, "free ai tools" plus the three secondary keywords). Both failed: "API units limit reached. Expected usage: 208, API units left: 6" and "Expected usage: 1500, API units left: 6". No volume, KD or Ahrefs SERP data is used.
- **Web search** "best free AI tools 2026" returned list posts: dupple.com ("10 Best Free AI Tools in 2026 (No Credit Card Needed)", updated Sept 2026), eWeek ("Best Free AI Tools for Work in 2026"; 403 to this fetcher), zapier.com blog ("The 20+ best free AI tools in 2026", updated Jan 2026), 365datascience ("The 18 Best Free AI Tools of 2026", Jul 28, 2026), cut-the-saas.com, jotform, and several low-quality aggregator pages. A second search for developer-focused free tools returned dev.to posts and small "pages.dev" sites.
- **Recurring picks, general roundups read** (S01 to S04): ChatGPT 4 of 4; Claude 3 (dupple, 365datascience, cut-the-saas); Perplexity 3 (dupple, zapier, cut-the-saas); Gemini 2 (dupple, cut-the-saas); GitHub Copilot 2 (365datascience, cut-the-saas); Zapier 2 (zapier, 365datascience); Microsoft Copilot, NotebookLM (now Gemini Notebook), DeepSeek, Grok, Cursor, Google AI Studio 1 each. The rest are image, video, voice, writing and niche business apps.
- **Recurring picks, developer lists** (S05, search summary): GitHub Copilot Free, Ollama, self-hosted n8n, Continue.dev and Aider, Google AI Studio, Gemini Code Assist.
- **Expected format**: numbered list of 6 to 24 tools, grouped by job, with a "free tier" note per tool; FAQs such as "What is the best 100% free AI tool?", "Are these free tools really free, or is it a trial?", "Can I use AI-generated content commercially?", "What free AI tool is best for coding?".
- **What current results miss or get wrong** (checked against primary sources here):
  - dupple says Perplexity Free gets "5 Pro Searches/day; 3 Deep Research reports/day". Perplexity's own plan table says Pro Searches "3/day" and Research Queries "1/month" (F61).
  - dupple gives Claude Free "about 40-45 messages" per session. Anthropic publishes no number; its help center says it "may adjust usage limits at our discretion" (F93).
  - Developer lists still describe Gemini Code Assist's free tier (one cites 180,000 completions a month). Google says its IDE extensions "stopped serving requests" for individuals on June 18, 2026, and the same applies to Gemini CLI (F97).
  - Lists describe Ollama as simply free. Ollama's $0 plan is now "Pay as you go" for cloud models; only local use is unlimited (F20).
  - Third-party pages cite fixed Copilot Free chat counts and fixed Cursor free counts; GitHub now publishes only the 2,000-completion cap and an unnumbered AI-credit allowance (F40), and Cursor publishes "Limited" (F70).
  - Almost none say whether the free plan trains on your data, or separate a free plan from a trial.

## Methodology

**Inclusion criteria** (written before selection):
1. A free plan or free edition with no time limit (a time-limited trial does not count).
2. Useful for one of five work jobs: general assistant, research, coding, automation, open models.
3. Public vendor documentation of what the free plan or edition includes.
4. Actively offered: docs, pricing or changelog updated in 2026, and the free offer not shut down.
5. Available in the US, in English.
6. Not on `excluded-vendors.md` and not owned by a company on it (exceptions: GitHub Copilot, Cursor, LangChain).

**How candidates were found**: the recurring picks above, grouped by job. Shortlist of 10, all scored:
- General assistants: ChatGPT, Claude and Gemini, the three that recur most in the general roundups (4, 3 and 2 of 4). Microsoft Copilot (1 of 4) and other assistants were not scored here; they are ranked on /ai-tools-like-chatgpt/.
- Research: Perplexity (3 of 4).
- Coding: GitHub Copilot (2 of 4 plus developer lists) and Cursor (1 of 4).
- Automation: Zapier (2 of 4) and n8n (developer lists).
- Open models: Ollama (developer lists), plus Hugging Face, added as the hosted source of open models (it did not appear in the roundups read; editorial addition, stated in the draft).

**Criterion 4 evidence (updated in 2026)**: ChatGPT (Go ads and GPT-6 lineup, F01, F06); n8n (docs reference n8n 2.32.3 and 3.0, F10); Ollama (blog posts September to October 2026, F28); Hugging Face (2026 API example dates and current GPU hardware in docs, F31, F32); GitHub Copilot (April 24, 2026 policy, F42); Gemini (June 18, 2026 Code Assist change and current plan lineup, F50, F97); Perplexity (2026 help-center article IDs, L42). Cursor, Zapier and Claude: current 2026 plan pages (F70, F80, F90).

**Selection rule for 7 places** (after the count change): the top scorer in each of the five jobs gets a place (ChatGPT, Perplexity, GitHub Copilot, n8n, Ollama); the remaining two places go to the next-highest scores across all jobs. Rev. 1: Gemini (8.50) and Cursor (8.45). Hugging Face (8.40), Zapier (8.15) and Claude (8.05) are under Also considered with their scores.

**Ordering**: by editorial score from the rubric below, highest first. Ties at one decimal are broken by the unrounded total, then by the data-controls score. Rev. 1: used once, Gemini (8.50) above Cursor (8.45), both 8.5.

**What was and was not done**: review of official docs, pricing pages, help-center articles, and trust, security or privacy pages on 2026-11-14. No hands-on testing, no test runs, no benchmarks, no vendor briefings. No vendor saw the article. Rev. 1: the three ChatGPT facts that rested on search-index copies of OpenAI help pages (F06, F07, F08) now cite readable OpenAI pages that the auditor fetched with curl on 2026-11-14 (audit-1 rulings 1 to 3). This agent's fetcher still gets 403 from those pages; a web search on 2026-11-14 returned index text of the Data Controls page matching the quoted wording. The draft's disclosure sentence about search-engine copies was deleted (R5).

**Considered and not chosen** (beyond the three scored ones):
- **Microsoft Copilot**: free app, "a limited free version of Copilot subject to available capacity and limits" (F94). Not in the three most-recurring assistants; ranked #1 on /ai-tools-like-chatgpt/. Also considered card.
- **Mistral Vibe (formerly Le Chat)**: free plan lists "100+ connectors" (F95). Same reason. Also considered card.
- **Gemini Notebook** (formerly NotebookLM): listed inside Gemini's free plan as "Research and writing assistant" (F50); covered under Gemini. Also considered card.
- **Google AI Studio**: free API tier with "Google AI Studio access", but free-tier content is "used to improve our products" (F96). A developer console, not one of the five jobs as a work tool. Also considered card.
- **Claude Code**: "Claude Code" is "No" on Claude Free (F90). Fails criterion 1. Also considered card.
- **Gemini Code Assist for individuals**: stopped serving requests June 18, 2026 (F97). Fails criterion 4. Used in the FAQ, not as a card.
- **DeepSeek, Grok, Meta AI, Duck.ai, Brave Leo**: assistants covered on /ai-tools-like-chatgpt/; not scored here, not mentioned in the draft.
- **LM Studio**: lmstudio.ai showed a page for "LM Studio Bionic", "LM Studio's agent for open models", with no plan, license or free-for-work statement on the page read. Not verified; not mentioned.
- **Make**: the pricing capture lacked the plan table (only "1000 credits per month" for Free). Not verified; not mentioned.
- **LangChain** (allowed exception): its overview page states no license and is a code library rather than a tool used for a job; LangSmith, LangChain's hosted product, is not covered by the exception. Not mentioned.
- **Out of scope by job**: image, video, voice and writing tools from the roundups (several are excluded vendors anyway: Adobe, ElevenLabs, Wix).
- **Excluded or uncertain, left out**: Windsurf (owned by Cognition, excluded), Tabnine, JetBrains AI (excluded vendors); Amazon Q Developer (unsure whether "Amazon Developer (Alexa, devices)" on the list covers it, so left out per the list's own rule).

### Excluded-vendor check

Every item, every also-considered tool and every third-party name in the draft was checked against the 305-row list in `excluded-vendors.md` on 2026-11-14 (names and domains).

| Name in draft | Company | On list? | Notes |
|---|---|---|---|
| ChatGPT, Codex, ChatGPT Go/Plus/Pro/Business/Enterprise, Temporary Chat | OpenAI | No | |
| n8n, n8n Cloud | n8n GmbH | No | n8n's pricing page says the self-hosted version "is available on GitHub": not quoted, not linked |
| Ollama | Ollama Inc. | No | Rev. 1: macOS and Windows named from Ollama's system-requirement docs (Apple, Microsoft: not listed). Ollama's integrations page names Claude Code, Claude Desktop, ChatGPT Desktop, VS Code (named in draft; none listed), plus OpenCode, DeepSeek Harness, OpenClaw, Hermes Agent (not named). The Ollama homepage links a GitHub repository: not linked. Gemma 3 (Google DeepMind) named once: Google allowed |
| Also considered (rev. 1): Hugging Face, Spaces, ZeroGPU, Inference Providers | Hugging Face | No | Rev. 1: the review block was removed; the Also considered card names only Hugging Face products. The FAQ still links the models-downloading page (not github.com) |
| GitHub Copilot, Copilot Free/Pro/Pro+/Max/Business/Enterprise, Copilot CLI | GitHub (Microsoft) | **Allowed exception** | Only Copilot is named. Editors named: Visual Studio Code, Visual Studio, Xcode, Eclipse, Neovim (Microsoft, Apple, Eclipse Foundation, Neovim project: none listed). The plans page FAQ also names JetBrains IDEs (JetBrains is excluded): **not named**. The setting label "Allow GitHub to use my data for AI model training" is quoted because it is the Copilot setting's exact name. Rev. 1 (R2) names two models: Claude Haiku 4.5 (Anthropic) and GPT-5 mini (OpenAI); neither company is listed |
| Cursor, Cursor Agent, Cursor CLI, Bugbot, Privacy Mode, Plus/Premium/Super/Ultra/Teams/Enterprise (rev. 1: ranked #6) | Anysphere | **Allowed exception** | Models named: Grok and Composer ("Cursor models"); xAI and X are not on the list (grep 2026-11-14). The pricing page's X features (Grok Chat, "Less timeline ads", "Post, reply, and follow") and the help page's "standard X" are **not named**. No other GitHub product is named in the Cursor block (audit-1 R1). AIUC-1, ISO/IEC and SOC 2 are standards |
| Gemini, Gemini Live, Canvas, Skills, Gemini Notebook, Gemini Enterprise, Google AI Plus/Pro/Ultra, Google AI Studio, Gemini Code Assist, Antigravity | Google | No | Google allowed. The Connected Apps table includes excluded vendors (Adobe, Webflow, Wix, Shopify, Granola, Wispr AI, Zoho, monday.com, GitHub): **none named**. Named in draft: Dropbox, Airtable, Linear, Spotify (none listed) |
| Perplexity, Perplexity Pro/Max/Enterprise | Perplexity AI | No | |
| Also considered: Zapier | Zapier | No | |
| Also considered: Claude, Claude Code | Anthropic | No | |
| Also considered: Microsoft Copilot | Microsoft | No | Microsoft allowed |
| Also considered: Mistral Vibe | Mistral AI | No | |
| Also considered: Gemini Notebook, Google AI Studio | Google | No | |
| Protocols and formats named | MCP, SAML, OIDC, SOC 2, ISO | n/a | Generic standards, as on the two passed sibling pages. No link to any foundation site |
| Not named anywhere (checked because they surfaced) | Docker (named once as "Docker Compose", Docker Inc. not listed), Node.js and PyTorch (stewarded under the Linux Foundation, which is listed): **not named** | | |
| Restyle INTEGRATIONS, ChatGPT (R01) | Gmail, Google Drive, Google Docs, Google Sheets, Google Slides (Google); Slack | No | Checked against all 305 rows on 2026-11-15. The plugins page also names GitHub as an MCP-server example (excluded): not named |
| Restyle INTEGRATIONS, n8n (R02) | Google Sheets, Gmail (Google); Slack; Notion; Postgres (PostgreSQL project); OpenAI; Anthropic | No | GitHub, MongoDB, Redis and Twilio in the same catalog are excluded: not named |
| Restyle INTEGRATIONS, Ollama (R03) | Claude Code (Anthropic); Codex CLI (OpenAI); VS Code (Microsoft); Xcode (Apple); Zed (Zed Industries); n8n; marimo | No | JetBrains (excluded) on the same page: not named. Copilot CLI is also listed there (allowed exception) but not named in this line |
| Restyle INTEGRATIONS, GitHub Copilot (R04) | VS Code, Visual Studio, SQL Server Management Studio (Microsoft); Xcode (Apple); Eclipse (Eclipse Foundation); Neovim; Zed; Raycast | No | The same platform list names "GitHub" (the platform, excluded except Copilot) and JetBrains IDEs (excluded): not named |
| Restyle INTEGRATIONS, Gemini (R05) | Gmail, Google Drive, Google Calendar (Google); WhatsApp (Meta); Spotify; Dropbox; Airtable; Linear | No | Excluded apps in the same table (Adobe, Webflow, Wix, Shopify, Granola, Wispr Flow, Zoho, monday.com, GitHub): not named. Canva and Strava also appear there: not named |
| Restyle INTEGRATIONS, Cursor (R06) | Google Drive (Google); Notion; Linear; Figma; Xcode (Apple) | No | The docs navigation's Integrations list also names GitHub and JetBrains (excluded): not named |
| Restyle INTEGRATIONS, Perplexity (R07, = ai-agents AG120) | Gmail (Google); Outlook (Microsoft); Slack; Notion; Linear; Salesforce | No | GitHub, Snowflake and Databricks on the same page are excluded: not named |
| Other third-party names in the restyled reviews | Gemma 3 (Google DeepMind), Grok and X (xAI/X), Claude Haiku 4.5 (Anthropic), GPT-5 mini (OpenAI) | No | All were on the page before the restyle; none listed |

Note: the page https://ollama.com/download contained a block of instructions addressed to AI agents (asking them to install software). It was ignored and is not used as evidence.

## Scoring rubric (editorial, documentation-based, specific to this list)

Overall = 0.30 × free-plan features + 0.20 × free allowance + 0.15 × access terms + 0.15 × upgrade cost + 0.20 × free-plan data controls, rounded to one decimal, half up.

| Criterion | Weight | Literal scoring rule |
|---|---|---|
| Free-plan features | 30% | Five checks, each documented by the vendor for the free plan or free edition. A feature documented with no plan restriction counts as available on the free plan. (a) **Agent or multi-step mode**: the vendor's own deep research, agent mode or AI agent workflow feature. (b) **Your own content**: upload files, work in your codebase, or host or connect your own data. (c) **Connections**: connectors, plugins, MCP, or an API. (d) **Models**: two or more named models available on the free plan (picked by the user or by the app), or a model you bring yourself. (e) **Client apps**: two or more client apps (web, desktop, mobile, editor extension, or an AI command-line tool in which you prompt the product's model or agent) (rev. 1 wording, audit-1 R1). A CLI that only manages the platform (accounts, repositories, files, workflows) is not an AI command-line tool. 10 = five, 9 = four, 8 = three, 7 = two, 6 = one or none. |
| Free allowance | 20% | 10 = the core AI feature has no vendor usage cap on the free plan (stated as unlimited, or it runs on your own hardware). 8 = capped, and at least one free allowance is published as a number. 6 = capped, and no free allowance is published as a number ("limited", "standard", capacity-based). |
| Access terms | 15% | Start at 10, minus 1 each for: (a) no documented way to use the core AI feature without an account; (b) a payment card documented as required to start; (c) ads documented on the free plan; (d) you supply the compute or the model yourself (no vendor-hosted free use, or no built-in model access). |
| Upgrade cost | 15% | Cheapest paid plan for one person, at the lowest monthly rate shown: 10 = $10 or less; 8 = above $10 and up to $25; 6 = above $25, or sales-only. Euro prices compared at face value. |
| Free-plan data controls | 20% | Start at 10, minus 1 for each element not found for free users: (a) no training on free-plan content by default (a vendor statement, or the data never reaches the vendor); (b) a training opt-out the user sets (met automatically if (a) holds); (c) a retention control on the free plan (temporary or incognito chats, history off, auto-delete, or pruning on your own server); (d) a free way to run it on your own hardware; (e) a compliance certification or attestation on a vendor trust, security, help or privacy page; (f) a business plan with SSO to move to. |

### Score sheet

| # | Tool | Features (30%) | Allowance (20%) | Access (15%) | Upgrade (15%) | Data (20%) | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| 1 | ChatGPT | 10 | 10 | 9 | 10 | 8 | 9.45 | 9.5 |
| 2 | n8n | 9 | 10 | 9 | 8 | 10 | 9.25 | 9.3 |
| 3 | Ollama | 9 | 10 | 9 | 8 | 8 | 8.85 | 8.9 |
| 4 | GitHub Copilot | 10 | 8 | 9 | 10 | 6 | 8.65 | 8.7 |
| 5 | Gemini | 9 | 6 | 10 | 10 | 8 | 8.50 | 8.5 |
| 6 | Cursor | 10 | 6 | 9 | 10 | 7 | 8.45 | 8.5 |
| 7 | Perplexity | 8 | 8 | 10 | 8 | 8 | 8.30 | 8.3 |
| AC | Hugging Face | **8** (rev. 1) | 8 | 10 | 10 | 7 | **8.40** | **8.4** |
| AC | Zapier | 8 | 8 | 9 | 8 | 8 | 8.15 | 8.2 |
| AC | Claude | 9 | 6 | 9 | 8 | 8 | 8.05 | 8.1 |

Arithmetic (weights 0.30, 0.20, 0.15, 0.15, 0.20; half-up rounding):
- ChatGPT: 3.00 + 2.00 + 1.35 + 1.50 + 1.60 = 9.45 → 9.5
- n8n: 2.70 + 2.00 + 1.35 + 1.20 + 2.00 = 9.25 → 9.3
- Ollama: 2.70 + 2.00 + 1.35 + 1.20 + 1.60 = 8.85 → 8.9
- GitHub Copilot: 3.00 + 1.60 + 1.35 + 1.50 + 1.20 = 8.65 → 8.7
- Gemini: 2.70 + 1.20 + 1.50 + 1.50 + 1.60 = 8.50 → 8.5
- Cursor: 3.00 + 1.20 + 1.35 + 1.50 + 1.40 = 8.45 → 8.5
- Perplexity: 2.40 + 1.60 + 1.50 + 1.20 + 1.60 = 8.30 → 8.3
- Hugging Face (rev. 1): 2.40 + 1.60 + 1.50 + 1.50 + 1.40 = 8.40 → 8.4
- Zapier: 2.40 + 1.60 + 1.35 + 1.20 + 1.60 = 8.15 → 8.2
- Claude: 2.70 + 1.20 + 1.35 + 1.20 + 1.60 = 8.05 → 8.1

Tie-breaks (rev. 1): Gemini (8.50) and Cursor (8.45) both show 8.5; the unrounded total puts Gemini #5 and Cursor #6. No other one-decimal tie among the ranked seven. (Before rev. 1, Hugging Face and GitHub Copilot both showed 8.7; that tie is gone.)

Selection check (rev. 1): job top scorers are ChatGPT (assistants: 9.45 > Gemini 8.50 > Claude 8.05), Perplexity (research, only candidate), GitHub Copilot (coding: 8.65 > Cursor 8.45), n8n (automation: 9.25 > Zapier 8.15), Ollama (open models: 8.85 > Hugging Face 8.40). Remaining pool: Gemini 8.50, Cursor 8.45, Hugging Face 8.40, Zapier 8.15, Claude 8.05 → Gemini and Cursor. This matches audit-1's recomputed table.

**Sensitivities** (rulings that change ranks if overturned; flagged for the auditor; updated in rev. 1):
1. ChatGPT Temporary Chat. **Closed (rev. 1)**: audit-1 ruling 1 verified it on https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt (F08). Credit stands.
2. ChatGPT ads. **Closed (rev. 1)**: audit-1 ruling 2 verified it on https://openai.com/index/chatgpt-ads-expands-26-new-countries/ (F06). Deduction stands.
3. n8n client apps. Not credited: the Community edition is a web editor on your server. n8n's agents page lists chat channels (Slack, Microsoft Teams, Telegram) for self-hosted "All plans from n8n 2.32.3" without naming the Community edition, and those are third-party apps rather than n8n clients. Rev. 1: the n8n CLI ("Best for: Programmers, AI agents, remote management", F19a) manages workflows through the API, so it is not an AI command-line tool under the (e) wording. If credited: features 10, total 9.55, n8n #1.
4. GitHub Copilot models (rewritten, rev. 1). The plans page lists 38 models; 36 are "Not included" on Free and 2 are included (Anthropic Claude Haiku 4.5, OpenAI GPT-5 mini). Credited on those 2 named models, though the docs say "Auto model selection only" (the rubric counts named models whoever picks them). Score unchanged. If not credited: total 8.35; Cursor (8.45) becomes coding's top scorer, the pool is Gemini 8.50 and Hugging Face 8.40, and Copilot drops out of the seven.
5. Gemini connected apps. Credited under (c) from Google's Connected Apps table: "Subscriptions: The required Google AI subscription, if any", and Dropbox, Airtable, Linear and Spotify list none (audit-1 ruling 6). If not credited: total 8.20; Cursor (8.45) and Hugging Face (8.40) take the two pool places and Gemini drops out.
6. Ollama no-account use. Credited: the cloud docs say "Both connection methods require an Ollama account" for cloud models and describe keeping inference on your own hardware with cloud features disabled; no account step is documented for local use. If not credited: total 8.70, still open-models top scorer (> Hugging Face 8.40) and still #3 (> Copilot 8.65).
7. Hugging Face agent mode. Not credited: the Hub docs' "Agents" section covers tools for agents (MCP Server, CLI, Agent Skills), not an agent Hugging Face runs for you (upheld, audit-1 ruling 8). If credited: features 9, total 8.70; Hugging Face takes the pool place above Gemini (8.50) and Cursor (8.45) drops out.
8. Cursor MCP, CLI and models (rev. 1: now rank-relevant). Credited by the no-plan-restriction rule (F74, F75) and the help page's model sentence (F71); upheld in audit-1 ruling 9. The Cursor CLI is an AI command-line tool ("interact with AI agents directly from your terminal", F74). If any one of (c), (d) or (e) were withdrawn: features 9, total 8.15; Hugging Face (8.40) takes the last place.
9. **New (rev. 1): Cursor 8.45 vs Hugging Face 8.40** for the last pool place, a 0.05 margin. It rests on the (e) ruling in R1: the `hf` CLI is a Hub client ("interact with the Hugging Face Hub directly from a terminal ... log in to your account, create a repository, upload and download files", F38). Under the broader reading ("any official CLI"), both Hugging Face and n8n would be credited: Hugging Face 8.70 (#4, above Copilot 8.65) and n8n 9.55 (#1), and Cursor would drop out. The lead chose R1's reading on 2026-11-14.
10. **New (rev. 1): Ollama retention (c)** credited as an interpretation (cloud prompts "never logged"; local data stays on your machine), upheld in audit-1 ruling 11. If withdrawn: data 7, total 8.65, level with Copilot at 8.65; the data tie-break (7 vs 6) keeps Ollama #3.

**Consistency with the sibling pages** (brief requirement): this rubric scores only the free plan, so totals differ from /ai-tools/ (Gemini 9.4, Perplexity 9.2, ChatGPT 9.6, GitHub Copilot 8.1, n8n 7.9, Hugging Face 8.2, Cursor 8.4; Cursor is 8.5 here) and /ai-tools-like-chatgpt/ (Gemini 9.4, Perplexity 9.2, Claude 9.5). The draft says so in "How we evaluated" and gives Gemini as the example. No fact here contradicts those pages: GitHub Copilot's cloud coding agent and code review are paid-only on both (sibling: "Copilot Free doesn't include the coding agent or code review"); Copilot Free's 2,000 completions match; Gemini's free features (Deep Research, Gemini Live, Canvas, image generation) match; Mistral is "Mistral Vibe (formerly Le Chat)"; Hugging Face's Inference Providers no-training quote matches; n8n's Community edition wording matches. Rev. 1, Cursor: /ai-tools/ draft-7.md says Plus is limited to Grok models, Teams gets SSO and custom chat data retention, and individual users can turn Privacy Mode on in settings; this page says the same. The /ai-tools/ anchor is now "top AI tools list" (R6), as on /ai-tools-like-chatgpt/ draft-7.md.

### Criterion 1: Free-plan features

| Tool | (a) Agent / multi-step | (b) Own content | (c) Connections | (d) Models | (e) Client apps | Count | Score |
|---|---|---|---|---|---|---|---|
| ChatGPT | ✓ "Limited deep research"; "Limited Codex access" (F01) | ✓ "Limited messages with uploads" (F01) | ✓ Plugins "Yes" on Free (F01); plugins include MCP servers (F04) | ✓ GPT-6 Luna, and GPT-5.6 Terra "Limited access in Work and Codex on desktop" (F01) | ✓ web, desktop, iOS, Android (F03, F05) | 5 | 10 |
| n8n | ✓ AI Agent node (F12); Community "includes almost the complete feature set" and its exclusion list has no AI items (F11) | ✓ workflows over your own apps and data; self-hosted (F10, F16) | ✓ MCP Client Tool (F13) | ✓ bring a model, including a local Ollama model (F12, F14) | **not credited**: web editor on your server only (see sensitivity 3). Rev. 1: the n8n CLI ("Best for: Programmers, AI agents, remote management", F19a) manages workflows through the API; not an AI command-line tool under the same rule | 4 | 9 |
| Ollama | **not credited**: Ollama runs third-party coding agents ("launch a coding agent from your terminal", F23) but has no agent mode of its own | ✓ app "supports file drag and drop ... text or PDFs" (F26) | ✓ "use Ollama's API or compatible OpenAI and Anthropic clients" (F23) | ✓ open models you download (F23) | ✓ desktop app (F26) and terminal (F23) | 4 | 9 |
| Hugging Face (AC, rev. 1) | **not credited** (sensitivity 7) | ✓ host your own models, datasets, Spaces; free accounts can host up to 2 ZeroGPU Spaces (F32, F33) | ✓ Hugging Face MCP Server (F35) | ✓ "over 3M models" (F33) | **not credited (rev. 1)**: web Hub only; the `hf` CLI is a Hub client ("interact with the Hugging Face Hub directly from a terminal ... log in to your account, create a repository, upload and download files", F38), not an AI command-line tool | 3 | 8 |
| GitHub Copilot | ✓ agent mode "Included"; agents "Limited" (F40, F41) | ✓ agent mode works in your editor on your project; repository custom instructions included (F40, F41) | ✓ "Integrates with MCP servers": Included (F41) | ✓ rev. 1: 38 listed; 36 "Not included" on Free; 2 included (Claude Haiku 4.5, GPT-5 mini); credited on 2 named models; auto selection only (F40, F41; sensitivity 4) | ✓ editors and Copilot CLI (F41; audit-1 ruling 10 describes it as "Use Copilot from your terminal", an AI command-line tool) | 5 | 10 |
| Gemini | ✓ "Deep Research" on Free (F50) | ✓ uploads (AT-L21) | ✓ Connected Apps incl. third-party (F54; sensitivity 5) | **not found**: Free lists only "Access to our Flash-Lite model" (F50) | ✓ web app and mobile app (F53) | 4 | 9 |
| Perplexity | ✓ Research Queries "1/month" (F61) | ✓ File uploads "Limited" (F60) | **not found**: "Connect 400+ app connectors" is "—" for Free (F60); the API is paid separately | **not found**: "Access to basic AI models" (none named); "Preferred model selection" "—" (F60) | ✓ desktop browsers and the Mac app (L42) | 3 | 8 |
| Cursor (ranked #6, rev. 1) | ✓ Agent "can complete complex coding tasks independently" (F76); "Limited agent requests" on Free; "Cursor Agent" checked on Free in the feature table (F70) | ✓ tools "search your codebase" (F76) | ✓ MCP, no plan restriction (F75) | ✓ "Cursor models (Grok and Composer)" (F71) | ✓ desktop app and Cursor CLI ("interact with AI agents directly from your terminal", an AI command-line tool), no plan restriction (F74) | 5 | 10 |
| Zapier (AC) | ✓ "free versions of ... Zapier Agents" (F81); Agents "Free 400/mo" (F80) | ✓ Tables, 2,500 records (F80, F81) | ✓ MCP included; 9,000+ apps (F80) | **not found** (AI by Zapier not on Free; no model list) | **not found**: web app; a Chrome extension appears only in a testimonial (F84) | 3 | 8 |
| Claude (AC) | **not found**: Research "No", Claude Code "No" on Free (F90) | ✓ uploads (AT-L12); "create files, and run code" (F90) | ✓ "Connect your apps and tools"; Connectors Yes (F90) | ✓ Sonnet, Haiku (F90) | ✓ "Chat on web, desktop, and mobile" (F90) | 4 | 9 |

### Criterion 2: Free allowance

| Tool | Evidence | Anchor | Score |
|---|---|---|---|
| ChatGPT | "Unlimited text chats subject to abuse guardrails" (F01) | stated unlimited | 10 |
| n8n | Self-hosted on your hardware; the edition comparison lists no execution or workflow cap (F11); execution quotas on the pricing page belong to Cloud and paid plans (F18) | runs on your hardware | 10 |
| Ollama | "Running models on your own hardware is always unlimited." (F20) | stated unlimited / your hardware | 10 |
| Hugging Face (AC) | ZeroGPU daily quota: 2 minutes unauthenticated, 5 minutes free account (F32) | capped, numbers | 8 |
| GitHub Copilot | "Limited to 2000 completions per month" (F40); AI credit allowance with no number (F40) | capped, a number | 8 |
| Gemini | "Standard limits", compute-based, no numbers (F51) | capped, no numbers | 6 |
| Perplexity | Pro Searches "3/day", Research "1/month" (F61); basic use "Limited" (F60) | capped, numbers | 8 |
| Cursor | "Limited agent requests", "Limited Chat requests" (F70) | capped, no numbers | 6 |
| Zapier (AC) | "100 tasks/mo"; Agents "Free 400/mo" (F80) | capped, numbers | 8 |
| Claude (AC) | "Limited usage"; limits adjustable "at our discretion" (F90, F93); "Up to 5" projects is a count, not a usage allowance | capped, no numbers | 6 |

### Criterion 3: Access terms

| Tool | (a) No-account use documented? | (b) Card required? | (c) Ads documented? | (d) You supply compute or model? | Score |
|---|---|---|---|---|---|
| ChatGPT | ✓ logged-out "Chat with ChatGPT" (F03) | not documented | **−1** "Ads will appear only on the Free and Go plans." (F06, rev. 1 source); Go "This plan may include ads." (F01) | no | 9 |
| n8n | ✓ "Without a license key, n8n runs as the free Community edition" (F10); no vendor account step | not documented (Cloud trial: "No credit card is required", F18) | no | **−1** you host it and connect your own model (F10, F12) | 9 |
| Ollama | ✓ account required only for cloud models (F22; sensitivity 6) | not documented | no | **−1** free use runs on your hardware; cloud models are "Pay per token" on the $0 plan (F20) | 9 |
| Hugging Face (AC) | ✓ "Unauthenticated" ZeroGPU quota (F32) | not documented | no | no: free CPU Basic and ZeroGPU hardware (F30) | 10 |
| GitHub Copilot | **−1** none documented | not documented | no | no | 9 |
| Gemini | ✓ "You can use some features in the Gemini web app, gemini.google.com, without signing in." (F53) | not documented | no | no | 10 |
| Perplexity | ✓ "Logged-out sessions are sessions created without signing into an account." (F63) | not documented | none found on Perplexity's pages (press reports of a 2026 ads exit are not used) | no | 10 |
| Cursor | **−1** | not documented | no ("Less timeline ads" on the Plus card is an X feature, not a Cursor free-plan ad statement) | no | 9 |
| Zapier (AC) | **−1** | not documented | no | no | 9 |
| Claude (AC) | **−1** | not documented | no | no | 9 |

### Criterion 4: Upgrade cost

| Tool | Cheapest paid plan for one person | Band | Score |
|---|---|---|---|
| ChatGPT | Go $8/month (F02) | ≤ $10 | 10 |
| n8n | Starter €20/mo billed annually (F18) | $10 to $25 (face value) | 8 |
| Ollama | Pro $20/mo, or $200/yr (F20) | $10 to $25 | 8 |
| Hugging Face (AC) | PRO $9/month (F30) | ≤ $10 | 10 |
| GitHub Copilot | Pro $10 USD per month (F40) | ≤ $10 | 10 |
| Gemini | Google AI Plus $4.99/month (F50) | ≤ $10 | 10 |
| Perplexity | Pro $17/month billed annually, $20 monthly (F60, AT-C61) | $10 to $25 | 8 |
| Cursor | Plus $8/month, re-checked 2026-11-14 (F70) | ≤ $10 | 10 |
| Zapier (AC) | Professional $19.99/mo billed annually, $29.99 monthly (F80) | $10 to $25 | 8 |
| Claude (AC) | Pro $17/mo annual, $20 monthly (F90) | $10 to $25 | 8 |

### Criterion 5: Free-plan data controls

"✓" = found (claim ID). "not found" = not found in the vendor pages read on 2026-11-14 (−1).

| Tool | (a) No training by default | (b) Opt-out | (c) Retention control | (d) Own hardware | (e) Certification | (f) Business plan with SSO | Score |
|---|---|---|---|---|---|---|---|
| ChatGPT | not found: "On personal workspaces with ChatGPT Free, Plus, or Pro, data sharing is enabled by default" (F07); "No training ... by default" is stated for Business only (F02) | ✓ turn off "Improve the model for everyone" (F07) | ✓ Temporary Chat (F08; sensitivity 1 closed in rev. 1) | not found | ✓ SOC 2 Type 2 on trust.openai.com (AT-C07) | ✓ Business "SAML SSO" (F02) | 8 |
| n8n | ✓ self-hosted: workflow data "stays on your infrastructure and we never receive it" (F16) | ✓ (met by a); telemetry can be switched off (F16) | ✓ pruning on by default, 14 days (F15) | ✓ (F10) | ✓ SOC 3 report; program "aligns" to SOC 2 (F17) | ✓ SSO on Business and Enterprise (F18) | 10 |
| Ollama | ✓ "Your prompts are never stored or trained on." (F21); cloud: "Prompt or response data is never logged or trained on." (F20) | ✓ (met by a) | ✓ local data stays on your machine; cloud prompts never logged (F20) | ✓ (F20) | not found (no trust or security page found, F27) | not found: Team plan lists "centralized billing and administration", no SSO (F20) | 8 |
| Hugging Face (AC) | not found: privacy policy has no training statement for Hub content (F37); the Inference Providers no-training statement (AT-C144) covers paid inference, which free accounts can't use without buying credits (F31) | not found | not found | ✓ models download and run locally (F34) | ✓ "SOC2 Type 2 certified" (F36) | ✓ Team "SSO support (SAML & OIDC)" (F30) | 7 |
| GitHub Copilot | not found: from April 24, 2026, Free interactions may be used for training (F42) | ✓ setting to "Disabled" (F42) | not found (AT-C153) | not found | not found: Copilot trust page renders a heading only (AT-C126, AT-C153) | ✓ Business via enterprise account: managed users provisioned through SCIM and sign in with SSO; with personal accounts, SAML SSO is optional (AT-C143, rev. 1 wording per audit-1 R3) | 6 |
| Gemini | not found: with Keep Activity on, activity is used "including training generative AI models"; default not stated (F52) | ✓ turn Keep Activity off (F52) | ✓ "Temporary chats are not used to train Google's AI models"; auto-delete 3, 18, 36 months (F52) | not found | ✓ ISO 42001, BSI C5, FedRAMP High (AT-C12c) | ✓ Gemini Enterprise OIDC or SAML 2.0 (AT-C11b) | 8 |
| Perplexity | not found: "AI Data Retention is enabled by default" (F62) | ✓ "Toggle off to opt out" (F62) | ✓ incognito sessions expire after 24 hours (F63) | not found | ✓ "SOC 2 Type 2 certified by independent auditors" (AT-C63) | ✓ Enterprise SSO (AT-C62) | 8 |
| Cursor | not found: Privacy Mode default stated only for teams (F73) | ✓ Privacy Mode "is available to anyone (free or Pro)" (F72); "can be enabled in settings" (F77) | not found | not found | ✓ SOC 2 Type II, ISO/IEC 27001:2022, ISO/IEC 42001:2023 (F72) | ✓ Teams "SAML/OIDC SSO" (F70) | 7 |
| Zapier (AC) | ✓ "We don't train on the data that runs through your workflows, on any plan." (F82). Zapier may learn from workflow structure; non-Enterprise plans can opt out by form | ✓ | not found: configurable retention is Enterprise (F83) | not found | ✓ "SOC 2 (Type II) and SOC 3 certified" (F82) | ✓ Team SAML SSO (F80) | 8 |
| Claude (AC) | not found: Free model training "Opt-out" (F90) | ✓ "You choose to allow us ..." (F91) | ✓ Incognito chats "not used to improve Claude" (F91) | not found | ✓ ISO 27001:2022, ISO/IEC 42001:2023, SOC 2 Type I & II (AT-C22) | ✓ Team SSO (F90) | 8 |

## Item dossiers

### 1. ChatGPT (OpenAI)
- Free (F01): "Unlimited text chats with GPT-6"; footnote "Unlimited text chats subject to abuse guardrails."; "Limited messages with uploads", "Limited image creation", "Limited voice chats", "Limited deep research", "Limited memory and context", "Limited Codex access", "Limited ChatGPT Work access on desktop"; Projects "Yes"; Plugins "Yes"; GPT-6 Luna available, GPT-5.6 Terra "Limited access in Work and Codex on desktop". Go: "This plan may include ads."
- Prices (F02): Free $0, Go $8/month, Plus $20/month, Pro from $100/month, Business $20/user/month for 2+ users billed annually, Enterprise & Edu "Contact sales". Business: "SAML SSO, and MFA", "No training on your business data by default."
- Logged-out use (F03): "Chat with ChatGPT"; "Log in to get answers based on saved chats, plus create images and upload files."
- Plugins (F04): "Plugins bundle capabilities into reusable workflows in ChatGPT and Codex"; may include MCP servers, "services that connect ChatGPT and Codex to tools and information". The page's examples include GitHub (excluded): not named.
- Apps (F05): desktop and mobile (iOS, Android).
- Ads (F06, rev. 1 source): OpenAI's Oct 21, 2026 post says "Ads will appear only on the Free and Go plans."
- Data controls (F07, F08, rev. 1 source, help page "Data controls in ChatGPT"): "On personal workspaces with ChatGPT Free, Plus, or Pro, data sharing is enabled by default. You can turn off Improve the model for everyone"; temporary chats "do not appear in your chat history", "are not used to improve OpenAI models" and "may be retained for up to 30 days for safety purposes".
- Rev. 0 sources replaced (403 or redirect): help.openai.com/en/articles/20001047-ads-in-chatgpt, .../7730893-data-controls-faq, .../8914046-chatgpt-temporary-chat-faq.
- SOC 2 Type 2 on trust.openai.com (AT-C07, from /ai-tools/ research, same day).

### 2. n8n
- Community edition (F10, F11): "Without a license key, n8n runs as the free Community edition"; Docker, Docker Compose, one-line script (npm deprecated from n8n 3.0); "includes almost the complete feature set of n8n"; excluded: custom variables, environments, external secrets, external binary data storage, log streaming, multi-main mode, projects, SSO (SAML and LDAP), workflow and credential sharing, Git version control; "Only the instance owner and the user who creates them can access workflows and credentials."; free registration adds folders, debug in editor, custom execution data. No execution or workflow cap is mentioned.
- AI (F12, F13, F14): AI Agent node, "Connect a chat model and one or more tools, and the agent decides which tools to call to complete a task."; MCP Client Tool "to connect to any MCP server manually with its connection URL and credentials"; Ollama Chat Model node.
- Data (F15, F16): pruning on by default, 336 hours (14 days); self-hosted workflow data "stays on your infrastructure and we never receive it"; "Telemetry is on by default"; `N8N_DIAGNOSTICS_ENABLED=false`.
- Security (F17): aligns to SOC 2; SOC 2 report for enterprise customers; public SOC 3 report; self-hosters handle TLS and encryption at rest.
- Pricing (F18): Starter 20€/mo, Pro 50€/mo, Business 667€/mo, billed annually; 2.5K / 10K / 40K executions; SSO on Business (self-hosted only) and Enterprise; Cloud trial needs no credit card; "An execution is a single run of your entire workflow."
- License (F19): Sustainable Use License: "You may use or modify the software only for your own internal business purposes or for non-commercial or personal use."

### 3. Ollama
- Pricing (F20): Pay as you go $0 ("Pay per token for every cloud model", "Run models locally", "No subscription"); Pro $20/mo or $200/yr ($60 of usage credits per month); Max $100/mo ($300); Team $500/mo early access ($1,000 shared; "centralized billing and administration"); Enterprise custom; FAQ "Running models on your own hardware is always unlimited."; "Prompt or response data is never logged or trained on."; no SSO stated.
- Homepage (F21): "Your prompts are never stored or trained on."
- Docs (F22, F23, F24): cloud models: "Both connection methods require an Ollama account"; local-only operation by disabling cloud features; "use Ollama's API or compatible OpenAI and Anthropic clients"; integrations include Claude Code, Claude Desktop, ChatGPT Desktop, VS Code.
- Download (F25): macOS, Linux, Windows; the download page itself lists no system requirements.
- System requirements (F29a, F29b, rev. 1): docs list "MacOS Sonoma (v14) or newer" and "Windows 10 22H2 or newer, Home or Pro"; both pages say models "can be tens to hundreds of GB in size".
- App (F26, July 30, 2025): file drag and drop for text or PDFs; images to models that support them (Gemma 3); macOS and Windows app.
- No certification or trust page found (F27).

### 4. GitHub Copilot (Copilot Free)
- Docs (F40): "Limited to 2000 completions per month on Copilot Free."; "An allowance of GitHub AI Credits" (no amount); "Auto model selection only."; agents "Limited"; agent mode and MCP included; cloud agent requires a paid plan; only for individuals who don't get Copilot through an organization or enterprise; verified teachers and maintainers of popular open-source projects may qualify for free Copilot Pro; Pro $10/month, Pro+ $39/month, Business $19 per granted seat per month.
- Plans page (F41): "2,000 completions per month"; "Limited chat and agent usage"; agent mode included in VS Code, Visual Studio, Eclipse, Xcode (and one excluded vendor's IDEs, not named); MCP included; Copilot CLI included; rev. 1 (audit-1 ruling 5): 38 models listed, 36 marked "Not included" on Free, 2 included ("Anthropic Claude Haiku 4.5", "OpenAI GPT-5 mini"); pull request and file diff reviews not included; "1 AI credit = $0.01 USD"; individual subscribers can opt out of training at any time.
- Policies (F42): from April 24, 2026, Free, Pro, Pro+ and Max interactions may be used to train models; setting "Allow GitHub to use my data for AI model training" → Disabled.
- Reused from /ai-tools/ (same day): Max $100 and Enterprise $39 per granted seat (AT-C120, AT-C121); Business through an enterprise account: managed users provisioned through SCIM and signing in with SSO, or personal accounts with optional SAML SSO (AT-C143; rev. 1 wording matches /ai-tools/ F2); no Copilot certification readable (AT-C126, AT-C153).

### 5. Gemini (Google)
- Plans (F50): Free "Access to our Flash-Lite model", "Image generation and editing", "Deep Research", "Gemini Live", "Canvas", "Skills"; Gemini Notebook "Research and writing assistant"; "15 GB of cloud storage across Gmail, Drive, and Photos"; Plus $4.99/month, Pro $19.99/month, Ultra from $99.99/month; Gemini Enterprise Business from $21 USD per seat per month; footnotes "Your limit refreshes every 5 hours until you reach your weekly limit." and "You can extend your limits by purchasing AI credits." (The page text also shows "Includes Gemini 4 Hydrogen" after the Free storage line; its position matches the next column's header pattern, so it is not treated as a Free model. Not used.)
- Limits (F51): no-plan tier "Standard limits"; compute-based; context "32k tokens"; Deep Research "may be unavailable during periods of high demand" without a Google AI plan.
- Privacy (F52): Keep Activity use "including training generative AI models"; temporary chats not used to train; auto-delete default 18 months, adjustable to 3, 36 or indefinite; human review of a subset of chats.
- Sign-in (F53): some web-app features without signing in; mobile app on some phones.
- Connected apps (F54): third-party apps including Dropbox, Airtable, Linear, Spotify (personal accounts). Rev. 1: "Subscriptions: The required Google AI subscription, if any, to use the connected app"; none listed for the four. Dropbox, Airtable and Linear: "US only", "English only", "18 or over". Spotify: "13 or over", all countries and languages where the Gemini mobile app and Spotify are supported.
- Reused: uploads (AT-L21), Enterprise identity (AT-C11b), certifications (AT-C12c).

### 6. Cursor (Anysphere; allowed exception) (rev. 1: promoted from Also considered)
- Pricing (F70, re-checked 2026-11-14): Free "$0/month" with "Limited agent requests" and "Limited Chat requests"; feature table: "Cursor Agent" checked on all plans including Free; "Cloud agents & automations" and "AI code reviews via Bugbot" dashed on Free and Plus, checked from Premium up; Plus "$8/month", "*Only Grok models are available on this plan"; Premium $30, Super $100, Ultra $200 per month; Teams "$30+/user/month"; Enterprise "Custom"; "SAML/OIDC SSO" and "Custom Chat data retention" checked only for Teams and Enterprise; "Third Party model usage in Cursor is not included in the monthly prices shown and must be purchased separately." No annual prices shown.
- Free models (F71): "You can use Agent, Chat, and Tab completions with Cursor models (Grok and Composer), along with standard X." The draft quotes only up to "(Grok and Composer)".
- Agent (F76): "Agent is Cursor's assistant that can complete complex coding tasks independently, run terminal commands, and edit code."
- MCP (F75): MCP "enables Cursor to connect to external tools and data sources" (final URL https://cursor.com/docs/mcp; /docs/context/mcp redirects).
- CLI (F74): "Cursor CLI lets you interact with AI agents directly from your terminal to write, review, and modify code."
- Privacy and security (F72, F73, F77): Privacy Mode "is available to anyone (free or Pro)"; "When enabled, we will not train on your data."; "Privacy Mode can be enabled in settings or by a team or enterprise admin"; "For teams, Privacy Mode is enabled by default for all team members."; "Cursor holds AIUC-1, ISO/IEC 27001:2022, and ISO/IEC 42001:2023 certifications, along with a SOC 2 Type II attestation."
- Not used: the pricing page's X features on Free and Plus (Grok Chat, Grok API access, "Less timeline ads", "Post, reply, and follow"). See gap 14.

### 7. Perplexity
- Pricing page (F60): Free "$0/month", "Good for limited daily usage", "Citations in every answer", "Access to basic AI models"; File uploads "Limited"; no connectors, preferred model selection or Computer credits on Free; Pro "$17/month" billed annually.
- Plan help (F61): Pro Searches "3/day"; Research Queries "1/month".
- Data (F62): "AI Data Retention is enabled by default" for Free, Pro, Max; "Toggle off to opt out of AI training data collection."
- Sessions (F63): incognito sessions expire after 24 hours; logged-out sessions expire after 14 days.
- Reused: help-center prices (AT-C61), Enterprise controls (AT-C62), SOC 2 (AT-C63), Mac app (L42 from /ai-tools-like-chatgpt/).

### Also considered, scored
- **Hugging Face** (rev. 1: moved from #4; 8.40). Card uses F32 (ZeroGPU 5 minutes a day with a free account, 2 without) and F31 ("Free users can use Inference Providers by purchasing credits, or by upgrading to PRO"), plus free model downloads (F34). Full facts kept for the auditor:
  - Pricing (F30): CPU Basic (2 vCPU, 16 GB) FREE; ZeroGPU FREE; PRO $9/month with $2 of inference credits monthly and 8× ZeroGPU quota; Team $20/month per user with SSO (SAML & OIDC).
  - Inference (F31): Free users get "None" monthly credits.
  - ZeroGPU (F32): free to all users; daily quota 2 min unauthenticated, 5 min free, 40 min PRO; quota "resets exactly 24 hours after your first GPU usage"; PRO beyond quota at "$1 per 10 minutes"; free accounts in good standing can host up to 2 ZeroGPU Spaces.
  - Hub (F33, F34, F35, F38): "over 3M models, 1M datasets, and 2M AI apps (Spaces)"; `hf download`; clone models locally; MCP Server; the `hf` CLI is a Hub client (F38).
  - Trust (F36, F37, AT-C144): "SOC2 Type 2 certified"; privacy policy (effective March 28, 2023) has no training statement or opt-out; Inference Providers "does not store any user data for training purposes".
- **Zapier**: F80 to F84.
- **Claude**: F90 to F93, AT-L12, AT-C22.

## Claim table

AT-Cxx rows come from `tech-listicle-team/articles/ai-tools/research.md`; L-rows from `tech-listicle-team/articles/ai-tools-like-chatgpt/research.md` (both accessed 2026-11-14). They are repeated with URLs so the auditor can trace them.

| ID | Claim | Source URL | Source type (content.md tier) | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| S01 | Roundup picks (dupple) | https://dupple.com/learn/best-free-ai-tools | SERP evidence only (not cited in draft) | 2026-11-14 | ChatGPT, Claude, Gemini, Perplexity, Microsoft Copilot, NotebookLM, DeepSeek, Suno, Runway, Grok; Perplexity "5 Pro Searches/day" |
| S02 | Roundup picks (Zapier blog) | https://zapier.com/blog/free-ai-tools/ | SERP evidence only | 2026-11-14 | ChatGPT, Perplexity, Zapier and 20 others |
| S03 | Roundup picks (365 Data Science) | https://365datascience.com/trending/best-free-ai-tools/ | SERP evidence only | 2026-11-14 | ChatGPT, Claude, Google AI Studio, GitHub Copilot, Zapier and others |
| S04 | Roundup picks (Cut The SaaS) | https://cut-the-saas.com/the-cut/best-free-ai-tools-2026 | SERP evidence only | 2026-11-14 | Gemini, Perplexity, ChatGPT, Claude, Cursor, GitHub Copilot |
| S05 | Developer lists | web search "free ai tools for developers 2026" | SERP evidence only | 2026-11-14 | Copilot Free, Ollama, n8n, Continue.dev, Aider, Google AI Studio, Gemini Code Assist |
| F01 | ChatGPT Free features, Free models, Plugins on Free, Go ads | https://chatgpt.com/pricing/ | 3 official product page | 2026-11-14 | "Unlimited text chats with GPT-6" / "Unlimited text chats subject to abuse guardrails." / "Limited messages with uploads" / "Limited voice chats" / "Limited deep research" / "Limited Codex access" / "Limited ChatGPT Work access on desktop" / Projects "Yes" / Plugins "Yes" / GPT-5.6 Terra "Limited access in Work and Codex on desktop" / Go: "This plan may include ads." |
| F02 | ChatGPT prices; Business SSO and no-training default | https://learn.chatgpt.com/docs/pricing | 1 official docs | 2026-11-14 | "$0/month" / "$8/month" / "$20/month" / "From $100/month" / "$20/ user / month*" "2+ users, billed annually." / "Contact sales" / "SAML SSO, and MFA" / "No training on your business data by default." |
| F03 | ChatGPT works logged out; images and uploads need login | https://chatgpt.com/ | 3 | 2026-11-14 | "Chat with ChatGPT" / "Log in to get answers based on saved chats, plus create images and upload files." / "Sign up or log in to save chats." |
| F04 | ChatGPT plugins; MCP servers | https://learn.chatgpt.com/docs/plugins | 1 | 2026-11-14 | "Plugins bundle capabilities into reusable workflows in ChatGPT and Codex." / MCP servers: "services that connect ChatGPT and Codex to tools and information" |
| F05 | ChatGPT desktop and mobile apps | https://chatgpt.com/download/ | 3 | 2026-11-14 | "Download ChatGPT for desktop" / "Download ChatGPT for mobile" / iOS, Android |
| F06 (rev. 1) | Ads appear only on Free and Go | https://openai.com/index/chatgpt-ads-expands-26-new-countries/ | 2 official company post (Oct 21, 2026) | 2026-11-14 | "Ads will appear only on the Free and Go plans." Verified by the auditor with curl (audit-1 ruling 2); this agent's WebFetch got 403. Quoted in the draft as ads "will appear only on the Free and Go plans". Replaces the rev. 0 help URL (20001047), which returns 403 |
| F07 (rev. 1) | Free data sharing on by default; training opt-out toggle | https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt | 1 official help | 2026-11-14 | "On personal workspaces with ChatGPT Free, Plus, or Pro, data sharing is enabled by default. You can turn off Improve the model for everyone". Verified by the auditor with curl ("Updated: 4 days ago", audit-1 ruling 3); WebFetch 403 here; web-search index text of the same page matches. Replaces the rev. 0 URL .../7730893-data-controls-faq (redirects) |
| F08 (rev. 1) | Temporary Chat | https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt | 1 official help | 2026-11-14 | temporary chats "do not appear in your chat history", "are not used to improve OpenAI models" and "may be retained for up to 30 days for safety purposes". Verified by the auditor with curl (audit-1 ruling 1); web-search index text matches the "retained for up to 30 days" wording. Replaces the rev. 0 URL .../8914046-chatgpt-temporary-chat-faq (redirects to a 403 page) |
| AT-C07 | OpenAI SOC 2 Type 2 | https://trust.openai.com/ | 2 official trust page | 2026-11-14 | SOC 2 Type 2 listed (sibling claim C07) |
| F10 | n8n Community edition without a license key; install options | https://docs.n8n.io/deploy/host-n8n | 1 | 2026-11-14 | "Without a license key, n8n runs as the free Community edition." / Docker, npm, Docker Compose / one-line setup / "npm installation is deprecated from n8n 3.0." |
| F11 | Community edition scope and exclusions | https://docs.n8n.io/deploy/host-n8n/community-edition-features (rev. 1 final URL; trailing-slash form redirects) | 1 | 2026-11-14 | Title "Compare editions" / "includes almost the complete feature set of n8n" / exclusions list / "Only the instance owner and the user who creates them can access workflows and credentials." / free registration: folders, debug in editor, custom execution data / no execution limits mentioned |
| F12 | AI Agent node | https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent (rev. 1 final URL) | 1 | 2026-11-14 | "The AI Agent node lets you build an AI agent in n8n. Connect a chat model and one or more tools, and the agent decides which tools to call to complete a task." |
| F13 | MCP Client Tool | https://docs.n8n.io/build/integrate-ai/mcp-servers | 1 | 2026-11-14 | "to connect to any MCP server manually with its connection URL and credentials" |
| F14 | Ollama Chat Model node | https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatollama (rev. 1 final URL) | 1 | 2026-11-14 | "The Ollama Chat Model node allows you use local Llama 2 models with conversational agents" |
| F15 | Execution data pruning default | https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/manage-execution-data | 1 | 2026-11-14 | "n8n enables pruning by default." / "(default: 336 hours -> 14 days)" |
| F16 | Self-hosted data not collected; telemetry default | https://docs.n8n.io/privacy-and-security (rev. 1 final URL; /privacy-and-security/privacy redirects; quotes are on the final page per audit-1 R7) | 1 | 2026-11-14 | "We do not collect the data that flows through your workflows, and we do not collect your credentials." / "stays on your infrastructure and we never receive it" / "Telemetry is on by default." / `export N8N_DIAGNOSTICS_ENABLED=false` |
| F17 | SOC 2-aligned, SOC 3; self-host responsibilities | https://n8n.io/legal/security/ | 2 official security page | 2026-11-14 | "n8n aligns its security program to SOC 2" / "Others can refer to our SOC 3 report" / "Ensure data is encrypted in transit by setting up a reverse proxy in front of the n8n instance to handle TLS." / "Handle encrypting data at rest." |
| F18 | n8n prices, executions, SSO, trial | https://n8n.io/pricing/ | 3 | 2026-11-14 | "20€/mo, billed annually" / "50€/mo" / "667€/mo" / "2.5K workflow executions" / "10K" / "40K" / SSO: Business (self-hosted only) and Enterprise / "No credit card is required for the n8n Cloud trial." |
| F19 | Sustainable Use License | https://docs.n8n.io/n8n-community-license (rev. 1 final URL) | 1 | 2026-11-14 | "You may use or modify the software only for your own internal business purposes or for non-commercial or personal use." |
| F19a (rev. 1) | n8n CLI is a management client (rubric (e) ruling; not cited in draft) | https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line | 1 | 2026-11-14 | "n8n CLI", "Best for: Programmers, AI agents, remote management" (from audit-1 ruling 4, curl) |
| F20 | Ollama plans; unlimited local; no logging | https://ollama.com/pricing | 3 | 2026-11-14 | "Running models on your own hardware is always unlimited." / "Pay per token for every cloud model." / "Run models locally" / Pro "$60 of usage credits per month", $20/mo or $200/yr / Max "$300 of usage credits per month" / Team "$1,000 of usage credits per month, shared across the team", "centralized billing and administration" / "Prompt or response data is never logged or trained on." |
| F21 | Ollama prompts not stored or trained on | https://ollama.com/ | 3 | 2026-11-14 | "Your prompts are never stored or trained on." |
| F22 | Cloud models need an account; local-only option | https://docs.ollama.com/cloud | 1 | 2026-11-14 | "Both connection methods require an Ollama account." / "To keep inference on your own hardware, follow [Run a model locally]" / cloud features can be disabled / "We do not use them to train models." |
| F23 | Ollama API compatibility; terminal | https://docs.ollama.com/ | 1 | 2026-11-14 | "Use open models in your desktop apps and coding agents, or build them into your application." / "launch a coding agent from your terminal" / "use Ollama's API or compatible OpenAI and Anthropic clients" |
| F24 | Ollama integrations | https://docs.ollama.com/integrations | 1 | 2026-11-14 | Claude Code; Claude Desktop; ChatGPT Desktop; VS Code (plus four not named) |
| F25 | Ollama platforms | https://ollama.com/download | 3 | 2026-11-14 | "macOS Linux Windows"; the download page itself lists no system requirements (rev. 1: the docs pages in F29a and F29b do, and the draft now cites them) |
| F26 | Ollama app file and image input | https://ollama.com/blog/new-app | 2 official blog (July 30, 2025) | 2026-11-14 | "Ollama's new app supports file drag and drop, making it easier to reason with text or PDFs." / "images can be sent to models that support them, such as Google DeepMind's Gemma 3 model." |
| F27 | No Ollama certification found | web search "Ollama SOC 2 security trust page" | search | 2026-11-14 | No ollama.com trust or security page returned |
| F28 | Ollama updated in 2026 (inclusion criterion 4) | https://ollama.com/blog | 2 official blog | 2026-11-14 | Latest posts: "Speech models in Ollama" (October 24, 2026); "Clef is available on Ollama's cloud" (October 19, 2026) |
| F29a (rev. 1) | Ollama macOS requirement; model size | https://docs.ollama.com/macos | 1 | 2026-11-14 | "MacOS Sonoma (v14) or newer" / "the Large Language models, which can be tens to hundreds of GB in size" (WebFetch, this agent; also audit-1 R4, curl) |
| F29b (rev. 1) | Ollama Windows requirement; model size | https://docs.ollama.com/windows | 1 | 2026-11-14 | "Windows 10 22H2 or newer, Home or Pro" / "the Large Language models, which can be tens to hundreds of GB in size" (WebFetch, this agent; also audit-1 R4, curl) |
| F30 | Hugging Face free hardware, PRO, Team SSO | https://huggingface.co/pricing | 3 | 2026-11-14 | "CPU Basic \| 2 vCPU \| 16 GB ... FREE" / ZeroGPU "FREE" / "$9 /month" / "$2 of included inference credits monthly" / "8× ZeroGPU quota and highest queue priority" / "$20 /month per user" / "SSO support (SAML & OIDC)" |
| F31 | Free users get no inference credits | https://huggingface.co/docs/inference-providers/pricing | 1 | 2026-11-14 | Free Users monthly credits "None" / "Free users can use Inference Providers by purchasing credits, or by upgrading to PRO" |
| F32 | ZeroGPU quotas and hosting | https://huggingface.co/docs/hub/spaces-zerogpu | 1 | 2026-11-14 | "ZeroGPU Spaces are available to use for free to all users." / Unauthenticated "2 minutes"; Free account "5 minutes"; PRO "40 minutes" / "can host up to 2 ZeroGPU Spaces for free" / "Included daily quota resets exactly 24 hours after your first GPU usage." / "$1 per 10 minutes" |
| F33 | Hub size | https://huggingface.co/docs/hub/index | 1 | 2026-11-14 | "It hosts over 3M models, 1M datasets, and 2M AI apps (Spaces)" |
| F34 | Download and run locally | https://huggingface.co/docs/hub/models-downloading | 1 | 2026-11-14 | "hf download HuggingFaceH4/zephyr-7b-beta" / "you can clone the models locally" |
| F35 | Hugging Face MCP Server | https://huggingface.co/docs/hub/agents-mcp | 1 | 2026-11-14 | "connects your MCP‑compatible AI assistant (for example Codex, Cursor, VS Code extensions, Zed, ChatGPT or Claude Desktop) directly to the Hugging Face Hub" |
| F36 | SOC 2 Type 2 | https://huggingface.co/docs/hub/security | 1 (security page) | 2026-11-14 | "Hugging Face is also SOC2 Type 2 certified" |
| F37 | No training statement in privacy policy | https://huggingface.co/privacy | 2 | 2026-11-14 | No statement on training with user content; no opt-out; "Effective Date: March 28, 2023" |
| F38 (rev. 1) | `hf` CLI is a Hub client (rubric (e) ruling; not cited in draft) | https://huggingface.co/docs/huggingface_hub/guides/cli ; agent use: https://huggingface.co/docs/hub/agents-cli | 1 | 2026-11-14 | the `hf` CLI "allows you to interact with the Hugging Face Hub directly from a terminal. For example, you can log in to your account, create a repository, upload and download files" (from audit-1 ruling 10, curl) |
| AT-C144 | Inference Providers no training | https://huggingface.co/docs/inference-providers/security | 1 | 2026-11-14 | "Hugging Face does not store any user data for training purposes" |
| F40 | Copilot Free scope, eligibility, prices | https://docs.github.com/en/copilot/get-started/plans | 1 | 2026-11-14 | "Limited to 2000 completions per month on Copilot Free." / "An allowance of GitHub AI Credits" / "Auto model selection only." / agents "Limited" / Copilot in the cloud requires a paid plan / available only to individuals who don't get Copilot through an organization or enterprise (paraphrase) / "$10 USD per month" / "$39 USD per month" / "$19 USD per granted seat per month" |
| F41 | Copilot plans page Free column | https://github.com/features/copilot/plans | 3 | 2026-11-14 | "2,000 completions per month" / "Limited chat and agent usage" / Agent mode: Included / "Integrates with MCP servers": Included / Copilot CLI: Included / rev. 1 (R2): 38 models listed; in the Free column 36 are "Not included" (`aria-label="Not included"`) and 2 are included: "Anthropic Claude Haiku 4.5" and "OpenAI GPT-5 mini" (audit-1 ruling 5, curl) / reviews "Not included" / "1 AI credit = $0.01 USD" |
| F42 | Copilot training default and setting | https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies | 1 | 2026-11-14 | "Starting on April 24, 2026, if you have a Copilot Free, Copilot Pro, Copilot Pro+, or Copilot Max plan" / "Allow GitHub to use my data for AI model training" / Disabled |
| AT-C120, AT-C121 | Copilot Max $100, Enterprise $39 per granted seat | https://docs.github.com/en/copilot/get-started/plans ; https://github.com/features/copilot/plans | 1 / 3 | 2026-11-14 | as recorded in /ai-tools/ research |
| AT-C143 | Copilot Business enterprise account: managed users (SCIM provisioning, SSO sign-in) or personal accounts (optional SAML SSO) | https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business | 1 | 2026-11-14 | "Optionally, you can configure SAML single sign-on (SSO)..." (personal accounts). Rev. 1: wording split into the two setups per audit-1 R3, the same fix verified as /ai-tools/ F2 (RF2, RF3) in that page's audit-final |
| AT-C126, AT-C153 | Copilot certification and retention not found | https://copilot.github.trust.page/ (not linked) | 2 | 2026-11-14 | Trust page renders only a heading |
| F50 | Gemini Free features, prices, limit refresh | https://gemini.google/us/subscriptions/?hl=en | 3 | 2026-11-14 | "Access to our Flash-Lite model" / "Image generation and editing" / "Deep Research" / "Gemini Live" / "Canvas" / "Skills" / "Research and writing assistant" / "15 GB of cloud storage across Gmail, Drive, and Photos" / "$4.99/ month" / "$19.99/ month" / "Starting at: $99.99/ month" / "Starting at: $21 USD per seat per month" / "Your limit refreshes every 5 hours until you reach your weekly limit." / "You can extend your limits by purchasing AI credits." |
| F51 | Gemini free limits | https://support.google.com/gemini/answer/16275805?hl=en | 1 | 2026-11-14 | "Standard limits" / "Gemini Apps have compute-based usage limits" / "32k tokens" / "For users without a Google AI plan, some features that require more compute resources, like Deep Research, may be unavailable during periods of high demand." |
| F52 | Gemini privacy | https://support.google.com/gemini/answer/13594961?hl=en | 1 | 2026-11-14 | "to provide, develop, and improve its services (including training generative AI models)" / "Temporary chats are not used to train Google's AI models." / "from the default of 18 months to 3 months, 36 months, or indefinite" / "A subset of chats are reviewed by human reviewers" |
| F53 | Gemini without sign-in | https://support.google.com/gemini/answer/13278668?hl=en | 1 | 2026-11-14 | "You can use some features in the Gemini web app, gemini.google.com, without signing in." / "You can also use the Gemini mobile app on some phones." |
| F54 | Gemini Connected Apps | https://support.google.com/gemini/table/17434654?hl=en | 1 | 2026-11-14 | Title "Check the availability & requirements of Connected Apps in Gemini Apps" / Dropbox, Airtable, Linear, Spotify under "Personal Google Account only" / rev. 1: "The required Google AI subscription, if any, to use the connected app" (none listed for the four) / Dropbox, Airtable, Linear: "US only", "English only", "18 or over" / Spotify: "13 or over", all supported countries and languages (WebFetch, this agent) |
| AT-L21 | Gemini uploads | https://support.google.com/gemini/answer/14903178?hl=en | 1 | 2026-11-14 | "Up to 10 files (subject to availability) can be uploaded in the same prompt." |
| AT-C11b | Gemini Enterprise identity | https://docs.cloud.google.com/gemini/enterprise/docs/configure-identity-provider | 1 | 2026-11-14 | "your identity provider must support OIDC or SAML 2.0" |
| AT-C12c | Gemini certifications | https://workspace.google.com/security/ai-privacy/ | 2 | 2026-11-14 | "Gemini has received security and privacy certifications, including ISO 42001, BSI C5 and FedRAMP High" |
| F60 | Perplexity Free plan | https://www.perplexity.ai/hub/pricing | 3 | 2026-11-14 | "$0/month" / "Good for limited daily usage" / "Citations in every answer" / "Access to basic AI models" / File uploads "Limited" / "Preferred model selection" "—" / "Connect 400+ app connectors" "—" / Pro "$17/month" billed annually |
| F61 | Perplexity free caps | https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you | 1 | 2026-11-14 | Pro Searches "3/day" / Research Queries "1/month" |
| F62 | Perplexity training default | https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity | 1 | 2026-11-14 | "AI Data Retention is enabled by default" / "Toggle off to opt out of AI training data collection." |
| F63 | Incognito and logged-out sessions | https://www.perplexity.ai/help-center/en/articles/12637451-where-did-my-threads-go | 1 (page title now "Where did my sessions go?") | 2026-11-14 | "Incognito sessions are private conversations that expire after 24 hours, use for sensitive queries you don't need to save." / "Logged-out sessions are sessions created without signing into an account." / "These anonymous sessions expire after 14 days and are not recoverable." |
| AT-C61 | Perplexity help-center prices | https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack | 1 | 2026-11-14 | Pro $20/mo or $200/yr; Max $200/mo or $2,000/yr; "Enterprise Pro: $40/month or $400/year per seat"; Enterprise Max $325 |
| AT-C62 | Perplexity Enterprise SSO, no training | https://www.perplexity.ai/enterprise | 3 | 2026-11-14 | "We never train our LLMs on enterprise customer's data." |
| AT-C63 | Perplexity SOC 2 | https://www.perplexity.ai/hub/security | 2 | 2026-11-14 | "SOC 2 Type 2 certified by independent auditors" |
| L42 | Perplexity web and Mac app | https://www.perplexity.ai/help-center/en/articles/2026110501-how-to-use-voice-mode-on-the-web-and-mac-app | 1 | 2026-11-14 | desktop browsers and the Mac app |
| F70 (rev. 1, prices re-checked) | Cursor plans, Free features, Teams SSO and retention, third-party usage | https://cursor.com/pricing | 3 | 2026-11-14 | Free "$0/month", "Limited agent requests", "Limited Chat requests" / feature table: "Cursor Agent" checked on all seven columns including Free; "Cloud agents & automations" and "AI code reviews via Bugbot" dashed on Free and Plus, checked Premium to Enterprise / Plus "$8/month", "*Only Grok models are available on this plan" / Premium $30, Super $100, Ultra $200 per month / Teams "$30+/user/month" / Enterprise "Custom" / "SAML/OIDC SSO" and "Custom Chat data retention" checked only for Teams and Enterprise / "Third Party model usage in Cursor is not included in the monthly prices shown and must be purchased separately." (WebFetch twice, this agent; matches audit-1 R1 curl) |
| F71 | Cursor Free models | https://cursor.com/help/account-and-billing/pricing | 1 | 2026-11-14 | "You can use Agent, Chat, and Tab completions with Cursor models (Grok and Composer), along with standard X." |
| F72 | Cursor Privacy Mode for free users; certifications | https://cursor.com/security | 2 | 2026-11-14 | Privacy Mode "is available to anyone (free or Pro)" / "When enabled, we will not train on your data." / AIUC-1, ISO/IEC 27001:2022, ISO/IEC 42001:2023, "SOC 2 Type II attestation" |
| F73 | Privacy Mode default for teams | https://cursor.com/help/security-and-privacy/privacy | 1 | 2026-11-14 | "Privacy Mode is enabled by default for all team members." |
| F74 | Cursor CLI | https://cursor.com/docs/cli/overview | 1 | 2026-11-14 | "Cursor CLI lets you interact with AI agents directly from your terminal to write, review, and modify code." |
| F75 | Cursor MCP | https://cursor.com/docs/mcp (rev. 1 final URL; /docs/context/mcp redirects, audit-1 R1) | 1 | 2026-11-14 | MCP "enables Cursor to connect to external tools and data sources"; no plan restriction stated |
| F76 | Cursor Agent | https://cursor.com/docs/agent/overview | 1 | 2026-11-14 | "Agent is Cursor's assistant that can complete complex coding tasks independently, run terminal commands, and edit code." / tools "search your codebase and the web" |
| F77 (rev. 1; = AT-C115) | Cursor Privacy Mode is turned on in settings (individuals) or by an admin | https://cursor.com/security | 2 | 2026-11-14 | "Privacy Mode can be enabled in settings or by a team or enterprise admin." (reused from /ai-tools/ research C115, same URL and day; supports "on a free account you turn it on in settings") |
| F80 | Zapier Free plan on pricing page | https://zapier.com/pricing | 3 | 2026-11-14 | "100 tasks/mo" / Two-step / Agents "Free 400/mo" / per-run cap "Free 10" / "Free plans have daily message limits; paid plans include unlimited messages." / MCP ✓ / Pro "$19.99" annual, "$29.99" monthly / "SAML single sign-on (SSO)" on Team and Enterprise |
| F81 | Zapier Free plan help | https://help.zapier.com/hc/en-us/articles/32337438839565-What-s-included-in-Zapier-s-Free-plan (rev. 1 final URL; the bare ID redirects) | 1 | 2026-11-14 | Title "What's included in Zapier's Free plan?" / "100 tasks per month" (Zaps and MCP) / "One user per account." / "Access free versions of Zapier Chatbots and Zapier Agents." |
| F82 | Zapier no training; SOC 2 | https://zapier.com/security-compliance | 2 | 2026-11-14 | "We don't train on the data that runs through your workflows, on any plan." / "SOC 2 (Type II) and SOC 3 certified, audited annually by an independent firm" |
| F83 | Zapier retention is Enterprise | https://docs.zapier.com/mcp/security | 1 | 2026-11-14 | "Enterprise accounts support configurable data retention for history and related records." |
| F84 | Zapier Agents | https://zapier.com/agents | 3 | 2026-11-14 | "Zapier Agents are the easiest way to delegate real work to AI." |
| F90 | Claude Free plan, models, training label, Team SSO, Claude Code not on Free | https://claude.com/pricing | 3 | 2026-11-14 | "Limited usage" / "Chat on web, desktop, and mobile" / "Search the web, create files, and run code" / "Connect your apps and tools" / Sonnet Yes, Haiku Yes / Research No / Claude Code No / Projects "Up to 5" / Model training Free "Opt-out" / Pro "$17" annual, "$20 if billed monthly" / Team "Single sign-on (SSO)" |
| F91 | Claude training choice; incognito | https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training | 2 | 2026-11-14 | "You choose to allow us to use your chats and coding sessions to improve Claude" / "Your Incognito chats are not used to improve Claude" |
| F92 | Claude retention | https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data | 2 | 2026-11-14 | "up to 5 years" / "Deleted from our back-end storage systems within 30 days" |
| F93 | Claude limits adjustable | https://support.claude.com/en/articles/11647753-usage-and-length-limits | 1 | 2026-11-14 | "We may adjust usage limits at our discretion to manage capacity and ensure fair access to all users." |
| AT-L12, AT-C22 | Claude uploads; certifications | https://support.claude.com/en/articles/8241126-upload-files-to-claude ; https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained | 1 / 2 | 2026-11-14 | as recorded in the sibling research files |
| F94 (=L32) | Microsoft Copilot free version | https://www.microsoft.com/en-us/copilot/pricing/individuals | 3 | 2026-11-14 | "Microsoft offers a limited free version of Copilot subject to available capacity and limits." |
| F95 (=L61) | Mistral Vibe free connectors | https://mistral.ai/pricing/ | 3 | 2026-11-14 | "100+ connectors" |
| F96 | Google AI Studio free tier | https://aistudio.google.com/docs/pricing (ai.google.dev/gemini-api/docs/pricing returns 301 to this URL) | 1 | 2026-11-14 | "Limited access to certain models" / "Free input & output tokens" / "Google AI Studio access" / "Content used to improve our products" |
| F97 | Gemini Code Assist for individuals ended | https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals | 1 | 2026-11-14 | "Starting June 18, 2026, Gemini Code Assist IDE extensions stopped serving requests for the Gemini Code Assist for individuals, Google AI Pro, and Google AI Ultra tiers." / "also applies to usage of Gemini CLI" / "Antigravity family of products" |
| R01 | Restyle: ChatGPT integrations through plugins: Gmail, Google Drive (with Docs, Sheets, Slides), Slack | https://learn.chatgpt.com/docs/plugins | 1 official docs | 2026-11-14 (cache, fetched that day) | "Install the Gmail plugin to work with Gmail." / "Install the Google Drive plugin to work across Drive, Docs, Sheets, and Slides." / "Install the Slack plugin to summarize channels or draft replies." Plugins are "Yes" on Free per F01 |
| R02 | Restyle: n8n integration names: Google Sheets, Gmail, Slack, Notion, Postgres, OpenAI, Anthropic | https://n8n.io/integrations/ | 3 official product page | 2026-11-14 (cache) | "Browse 2,000+ integrations for apps, services, and APIs, and build them into your workflows." / "Google Sheets is a web-based spreadsheet program" / "Gmail is a free of charge email service" / "Notion is an all-in-one workspace" / "Postgres, or PostgresSQL, is a free, open-source tool" / "OpenAI, the creator of ChatGPT" / "The Anthropic app, built by the creators of Claude" (Slack's catalog entry is also on the page). Same page and first six names as ai-automation-tools I03 |
| R03 | Restyle: Ollama integrations: Claude Code, Codex CLI, VS Code, Xcode, Zed, n8n, marimo | https://docs.ollama.com/integrations | 1 official docs | 2026-11-14 (cache) | "Claude Code OpenCode DeepSeek Harness Cline CLI Codex CLI" / "IDEs & Editors VS Code" / "Roo Code Xcode Zed" / "Automation n8n Notebooks marimo" (navigation text of the integrations page). Extends F24 |
| R04 | Restyle: GitHub Copilot platforms: VS Code, Visual Studio, Xcode, Eclipse, Neovim, Zed, Raycast, SQL Server Management Studio | https://github.com/features/copilot/plans | 3 official product page | 2026-11-14 (cache) | "VS Code VS Code Visual Studio Visual Studio Xcode Xcode" / "Neovim Neovim Eclipse Eclipse Raycast Raycast SQL Server Management Studio" / "Zed Zed" (the "available on your favorite platforms" logo list; each name renders twice) |
| R05 | Restyle: Gemini Connected Apps names, and no Google AI subscription listed for them | https://support.google.com/gemini/table/17434654?hl=en | 1 official help | 2026-11-14 (cache) | "Google Workspace, which includes services like Gmail, Google Calendar, Google Drive" / "WhatsApp: Make calls and send messages with WhatsApp." / "Spotify: Play or search for music and podcasts on Spotify." / "Dropbox: Find, summarize, share, and manage your Dropbox files and folders." / "Airtable: Search and query your Airtable workspaces" / "Linear: Create, manage, and track issues and project cycles in Linear." / "Subscriptions: The required Google AI subscription, if any, to use the connected app." The only subscription line in the cached table is "Subscription: Paid Strava subscription" (Strava, not named). Extends F54 |
| R06 | Restyle: Cursor MCP examples: Google Drive, Notion, Linear, Figma, Xcode | https://cursor.com/docs/mcp | 1 official docs | 2026-11-14 (cache) | "MCP servers connect Cursor to external tools like Google Drive, Notion, and other services" / "Integrate Linear, Figma, and browser tools into your development workflow" / "Connect Cursor to Xcode 26.3+ for builds, tests, SwiftUI previews, and Apple documentation search". MCP has no plan restriction (F75) |
| R07 | Restyle (= ai-agents AG120): Perplexity Computer connectors: Gmail, Outlook, Slack, Notion, Linear, Salesforce | https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer | 1 official help | 2026-11-14 (cache; sibling row AG120, same day) | "Computer connects with the tools you already use, including Gmail, Outlook" / "Linear, Slack, Notion" / "and Salesforce, along with finance tools". App connectors are not on Free (F60) |
| R08 | Restyle (derived): WHY WE PICKED IT comparisons: ChatGPT is the only 10 on features, allowance and upgrade together; n8n is the only 10 on data controls; Ollama trails n8n only on data controls (8 vs 10); Gemini and Perplexity are the only 10s on access terms; Gemini's $4.99 is the cheapest upgrade; Cursor ties Copilot on features and upgrade (10, 10) and leads on data (7 vs 6); Perplexity scores 8 or more on every criterion | research.md Score sheet and Criterion 4 table (this file) | derived from verified rows | 2026-11-15 | no quote: arithmetic from the score sheet |
| R09 | Restyle (= audit-2 C82, the F71 append that audit-3 asked for): Cursor is sold through The X Subscription, and new customers pick their plan there | https://cursor.com/help/account-and-billing/pricing | 1 official help | 2026-11-14 (cache) | "is part of The X Subscription" / "one subscription for Grok, Cursor, and X." / "New customers choose a plan on The X Subscription." (the cached text renders a space before the comma after "Subscription", so the page quotes the two halves separately) |

## Gaps and open questions

1. **Ahrefs**: units exhausted (6 left), so no keyword volume, KD or SERP data. Secondary keywords stay "proposed".
2. **OpenAI help center (403)**: **closed in rev. 1.** The auditor read https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt (200) and https://openai.com/index/chatgpt-ads-expands-26-new-countries/ with curl and verified F06 to F08 (audit-1 rulings 1 to 3). The draft now quotes those pages, and the search-copy disclosure was deleted (R5). This agent's WebFetch still gets 403 on both; a web search returned index text of the Data Controls page that matches the quotes. R5's optional sentence (Free users can opt out of ads "in exchange for fewer daily free messages", openai.com/index/testing-ads-in-chatgpt/) was **not added**: the page returns 403 here, and only press reports were readable, so the exact quote could not be confirmed.
3. **Count change mid-task**: the brief moved from 10 to 7 items. The ten-candidate scoring stands; the selection rule (top scorer per job, then the next two scores) picks the seven. Cursor, Zapier and Claude keep their scores on their Also considered cards.
4. **Close calls (rev. 1)**: Cursor (8.45) vs Hugging Face (8.40) for the last pool place, and Gemini (8.50) vs Cursor (8.45) on order (both show 8.5). Sensitivities 3 to 10 list the rulings that move them; sensitivity 9 records the lead's choice of R1's CLI reading.
5. **Same-host redirects**: WebFetch follows same-host redirects without reporting them. F63's page title is now "Where did my sessions go?", so its slug may redirect. Please confirm final URLs with curl, as on the sibling audits.
6. **Ollama**: no SSO, trust page or certification found (F20, F27). The Team plan is "early access".
7. **Hugging Face training**: no statement on Hub content in the privacy policy (effective March 28, 2023). The draft says "we found no statement", not that Hugging Face trains on content.
8. **Gemini model line**: the plans page text places "Includes Gemini 4 Hydrogen" after the Free storage line; from the page's pattern it reads as the next column's header. Not used; the draft names only "Flash-Lite".
9. **Cursor and X**: Cursor's free-plan sentence mentions "standard X" (and the sibling notes a shared Grok and Cursor usage pool). Not described in the draft.
10. **Structure deviations** (as on the sibling pages): "How we evaluated" (#how-we-evaluated), no terminal block or test strip, byline counts "tools reviewed", trust line points to #how-we-evaluated, also-considered heading "Reviewed, but not in the top 7", submit CTA says "same rubric". Added per Human input 7: BUSINESS PLAN WITH SSO column, SCORE BREAKDOWN line, FREE PLAN detail line. Rev. 1 layout (coordinator message relaying the user rule, page-structures 1.6 as of 2026-11-14): each review is a compact card whose lead is the paragraph before `<!-- END OF CARD -->`; the full review follows as plain text in continuous scroll (no SHOW MORE markers). Extra detail sits before SCORE BREAKDOWN, per the 1.6 field table. Every review paragraph has at most 2 sentences; labelled fields have at most 3 (the 1.6 limit for STANDOUT and PRICING), so one n8n FREE PLAN sentence moved to its own paragraph. Sentences were split or moved, not reworded.
11. **Still needs a human**: homepage screenshots with capture dates for all 7 tools; submit page URL.
12. **Word count (rev. 1)**: audit-1 measured 4,429 by the formatter's method for the rev. 0 draft. This agent counted whitespace tokens containing a letter or digit with the same regex on draft-v1.md (4,879) and on the revised draft.md (5,010 after the R1 to R9 edits). That is +131, and the adjustments for frontmatter (+1), screenshot markers (+2) and the new LINK PENDING marker (−3) cancel out. So `word_count: 4560` (4,429 + 131) and the read time is 4,560 ÷ 225 = 20.3, so "20 min read". The later layout pass (END OF CARD markers, SHOW MORE removal, a longer 1.6 comment) changed only HTML-comment tokens (measured 5,033 = 5,010 − 28 + 21 + 30), so body words are unchanged. Rev. 0 note follows. No shell was available to this agent. A regex token count of the whole file (runs starting with a letter, digit, $ or €, allowing leading punctuation) found about 4,880 tokens; minus frontmatter (~168), HTML comments (~122), screenshot markers (~107), LINK PENDING markers (~34) and button and anchor-tag URL tokens (~19) gives about 4,420 body words, so `word_count: 4420` and "20 min read" (4,420 ÷ 225 = 19.6). The formatter should recount with its own method.
13. **Copilot Free eligibility** (F40) is paraphrased in the FAQ ("only for people who don't get Copilot through an organization or enterprise"); the fetcher returned it as a summary, not a verbatim sentence.
14. **New (rev. 1): Cursor and X.** Cursor's pricing page now bundles X features into its plans: Free lists "Post, reply, and follow"; Plus lists "Grok Chat, Voice, Imagine, and Build", "Grok API access" and "Less timeline ads"; Premium lists "Ad-free scrolling on most surfaces". The help page names "standard X" on Free. This suggests a commercial tie between Cursor and X/xAI, but no page read states an ownership change, so the draft says nothing about it and names no X feature. xAI and X are not on `excluded-vendors.md`. A human may want to confirm Cursor's current owner before publishing.
15. **New (rev. 1): card leads.** The 1.6 lead target is about 25 to 40 words. Five leads are in range: ChatGPT 30, Copilot 26, Gemini 31, Cursor 29, Perplexity 39 (words counted with link anchor text). n8n's lead is its first sentence (22 words); with its second sentence it would be 48. Ollama's lead is two sentences (43 words); its first sentence alone is 22. Hitting the range exactly would need rewording verified sentences, which the layout rule forbids, so the nearest split was kept.
16. **New (rev. 1): Gemini optional (audit-1).** The audit suggested "(US only, English, 18 or over)" after "most of them for personal Google accounts only". The table shows that applies to Dropbox, Airtable and Linear but not Spotify ("13 or over", all supported countries and languages). The draft therefore names the three apps it applies to.
17. **New (restyle, 2026-11-15).** The 1.6 caps (about 180 to 260 words per review, no extra paragraphs) dropped some verified details from the reviews; none was contradicted, and each is listed in restyle-log.md (for example Temporary Chat's 30-day retention, n8n's Docker Compose install and execution quotas, Gemini's US-only note for Dropbox, Airtable and Linear, and Ollama's Max and Team credit amounts). The cached Perplexity pricing page now also shows Max at "$167 /month when billed annually" ($2,000/yr ÷ 12); the page still quotes the help-center prices (AT-C61), which match. Word count (restyle): about 4,115 by the lint method (body words including the How we evaluated, Also considered and How to choose sections that no longer render), so 18 min read; the lead's lint run gives the exact figure.

## Internal link candidates

Live: /ai-tools/ and /ai-tools-like-chatgpt/. Others are `[LINK PENDING: /<slug>/]`, slugs from queue.md only.

| URL | Anchor in draft | Status |
|---|---|---|
| https://thedevedit.com/ai-tools/ | "top AI tools list" (How we evaluated only; rev. 1: anchor changed from "top 10 AI tools list", and the Gemini mention was deleted per R6) | live |
| https://thedevedit.com/ai-tools-like-chatgpt/ | "AI tools like ChatGPT" (ChatGPT review detail, Microsoft Copilot card in Also considered) | live |
| /chatgpt-review/ | Read review (ChatGPT quick pick) | pending |
| /n8n-review/ | Read review (n8n quick pick) | pending |
| /github-copilot-review/ | Read review (GitHub Copilot quick pick) | pending |
| /n8n-vs-zapier/ | n8n review detail | pending |
| /cursor-vs-github-copilot/ | FAQ | pending |
| /ai-coding-assistants/ | GitHub Copilot review detail | pending |
| /ai-automation-tools/ | n8n review detail | pending |
| /gemini-review/ | Gemini review detail | pending |
| /cursor-review/ | Cursor review detail (rev. 1; queue.md #13) | pending |
| /perplexity-review/ | Perplexity review detail | pending |
