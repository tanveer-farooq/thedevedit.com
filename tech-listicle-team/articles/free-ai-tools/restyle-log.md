# Restyle log: /free-ai-tools/ (2026-11-15)

Backup of the pre-restyle page: final-pre-restyle.md. Scores, ranks, rubric, How we evaluated, Also considered and How to choose are unchanged. No new fetches: integration names come from the shared cache (fetched 2026-11-14).

| Item | Change | Source row |
|---|---|---|
| Frontmatter | `structure` notes the 1.6 fields and this restyle; `word_count` 4598 to 4115 (lint method, counted by hand: no shell in this session) | research.md gap 17 |
| Dek | 75 words to 40 words / about 242 characters: jobs covered, then the ranking basis (the five rubric criteria), "not hands-on tests" kept | Rubric table; F01 to F97 scope |
| Byline | 20 min read to 18 min read (4,115 / 225) | brief Human input 8 |
| Short answer | 3 sentences / 67 words to 2 paragraphs / 44 words (about 261 characters). Dropped "limited deep research and Codex" and the license-key clause, both now in the reviews | F01, F03, F10, F41 |
| Quick picks | Unchanged: labels 12 to 19 characters, why lines 53, 57 and 48 characters | n/a |
| Table note | Dropped "Scores are editorial scores from documentation review (rubric above)." The rubric section no longer renders, and the build's "How we score" line says the same | page-structures 1.4 |
| 1.6 comment | Replaced with the 1.6 field order, FREE PLAN marked as the topic field | n/a |
| All 7 reviews | Tool name H2 to H3 (as on ai-agents/final.md). WHO IT'S FOR / STANDOUT FEATURE / FREE PLAN / PRICING / LIMITATIONS and the extra paragraphs replaced by WHY WE PICKED IT, WHO IT'S FOR, STANDOUT FEATURES, INTEGRATIONS, FREE PLAN, PRICING, PROS, CONS. SCORE BREAKDOWN lines kept word for word | Score sheet |
| ChatGPT: card lead | "ChatGPT is OpenAI's AI assistant..." (20 words, 115 characters), keeps the audited "only hosted one here that promises unlimited text chats" | F01 |
| ChatGPT: why, standout | Why from the score sheet; standout = plugins, Temporary Chat, logged-out start | R08, F01, F04, F08, F03 |
| ChatGPT: integrations | New: Gmail, Google Drive, Google Docs, Google Sheets, Google Slides, Slack | R01 |
| ChatGPT: free plan, pricing | Projects plus the "Limited" list; pricing line drops Enterprise (contact sales) | F01, F02 |
| ChatGPT: pros, cons | Business SSO and no-training default, SOC 2, apps / ads on Free and Go, training on by default, no published numbers | F02, AT-C07, F05, F06, F07, F01 |
| ChatGPT: dropped | Logged-out quote paragraph (fact kept as a standout bullet), Go "may include ads", the setting name, Temporary Chat 30-day retention, MFA, the AI tools like ChatGPT link | F01, F07, F08, F02 |
| n8n: card lead | Definition with the license-key fact (19 words, 109 characters) | F10 |
| n8n: why, standout | Only 10 on data controls, quoted data statement; standout = AI Agent node, Ollama Chat Model node, MCP Client Tool | R08, F16, F12, F14, F13 |
| n8n: integrations | New: Google Sheets, Gmail, Slack, Notion, Postgres, OpenAI, Anthropic | R02 |
| n8n: free plan, pricing | Three bullets (included, not included, free registration); pricing keeps the four plans, drops execution quotas | F11, F18 |
| n8n: pros, cons | Pruning, SOC 3 / SOC 2, SSO on Business and Enterprise / owner-only access, TLS and encryption at rest, telemetry default | F15, F17, F18, F11, F16 |
| n8n: dropped | Docker Compose / one-line install, the env-var name, execution quotas, the pending n8n vs Zapier and AI automation tools links (the Cloud trial stays in the FAQ) | F10, F16, F18 |
| Ollama: card lead | Definition plus "is always unlimited" (19 words, 108 characters) | F20 |
| Ollama: why, standout | Allowance 10 and four of five checks; below n8n only on data; standout = compatible API, file input, terminal launch | R08, F23, F26 |
| Ollama: integrations | Changed: Claude Code, Codex CLI, VS Code, Xcode, Zed, n8n, marimo (was Claude Code, Claude Desktop, ChatGPT Desktop, VS Code inside the standout) | R03 |
| Ollama: free plan, pricing | Local use and cloud-model bullets; pricing keeps Pro, Max and Team prices | F25, F22, F20 |
| Ollama: pros, cons | Prompts never stored, cloud data never logged, image input / no own agent mode, OS versions, Team in early access | F21, F20, F26, F29a, F29b |
| Ollama: dropped | Max and Team credit amounts, Enterprise (custom), model-size warning (kept in the FAQ), n8n pairing tip | F20, F29a |
| GitHub Copilot: card lead | Definition plus 2,000 completions (19 words, 115 characters); the editor list moved to INTEGRATIONS | F41 |
| GitHub Copilot: why, standout | Five feature checks, upgrade 10, numbered cap scores 8; standout = agent mode, MCP servers, Copilot CLI | R08, F40, F41 |
| GitHub Copilot: integrations | New: VS Code, Visual Studio, Xcode, Eclipse, Neovim, Zed, Raycast, SQL Server Management Studio | R04 |
| GitHub Copilot: free plan, pricing | AI-credit allowance and auto model selection; pricing unchanged except format | F40, AT-C120, AT-C121 |
| GitHub Copilot: pros, cons | Business SSO / SCIM, AI credit rate, two named models / training since April 24, 2026, no certification or retention setting, paid-only review and cloud agent | AT-C143, F41, F42, AT-C126, AT-C153, F40 |
| GitHub Copilot: dropped | The 2,000-completions docs quote (number kept in the card), the Cursor comparison paragraph, the training setting's exact name, the pending AI coding assistants link | F40, F42 |
| Gemini: card lead | Definition plus the free features (20 words, 128 characters); "Skills" dropped | F50 |
| Gemini: why, standout | Access 10 (no sign-in use), cheapest upgrade; standout = Connected Apps without a Google AI plan, Gemini Notebook, temporary chats | R08, F53, F50, R05, F52 |
| Gemini: integrations | New: Gmail, Google Drive, Google Calendar, WhatsApp, Spotify, Dropbox, Airtable, Linear | R05 |
| Gemini: free plan, pricing | Model and storage, limits, 32k context; pricing drops "extend your limits" and the Enterprise edition note | F50, F51 |
| Gemini: pros, cons | Enterprise OIDC / SAML, certifications, auto-delete / Deep Research at high demand, Keep Activity training, human review | AT-C11b, AT-C12c, F52, F51 |
| Gemini: dropped | US-only, English-only, 18+ note for Dropbox, Airtable and Linear; AI credits; Keep Activity off; "indefinite" auto-delete option; the pending Gemini review link | F54, F50, F52 |
| Cursor: card lead | Definition plus Cursor Agent on Free (20 words, 113 characters) | F70, F76 |
| Cursor: overview | The X Subscription sentence kept, quote split in two so it matches the cached page text | R09 (= audit-2 C82) |
| Cursor: why, standout | Ties Copilot on features and upgrade, leads on data, allowance 6; standout = codebase search, Cursor CLI, MCP | R08, F76, F74, F75 |
| Cursor: integrations | New: Google Drive, Notion, Linear, Figma, Xcode | R06 |
| Cursor: free plan, pricing | Request limits and Cursor models; pricing keeps all plans | F70, F71 |
| Cursor: pros, cons | Teams SSO and retention, certifications, Privacy Mode for free users / teams-only default, Plus Grok-only and third-party usage extra, cloud agents and Bugbot from $30 | F70, F72, F77, F73 |
| Cursor: dropped | The AIUC-1 certification, the full CLI and MCP quotes (shortened), the pending Cursor review link | F72, F74, F75 |
| Perplexity: card lead | Definition plus citations and logged-out search (21 words, 124 characters) | F60, F63 |
| Perplexity: why, standout | 8+ on every criterion, access 10, numbered caps; standout = incognito sessions, training opt-out, web and Mac app | R08, F61, F63, F62, L42 |
| Perplexity: integrations | New: Gmail, Outlook, Slack, Notion, Linear, Salesforce through Computer; app connectors not on Free | R07, F60 |
| Perplexity: free plan, pricing | Searches, models and files, web answers; pricing drops Max $2,000/yr | F61, F60, AT-C61 |
| Perplexity: pros, cons | Enterprise SSO and no training, SOC 2, published prices / training default, logged-out expiry, no model selection | AT-C62, AT-C63, AT-C61, F62, F63, F60 |
| Perplexity: dropped | "Good for limited daily usage", the pending Perplexity review link | F60 |
| FAQ: free or trial | 62 to 58 words: "on a free account" cut | n/a |
| FAQ: run models locally | 74 to 54 words: OS list and "start with a small model" cut; link added to the docs page that carries the size warning | F29a |
| FAQ: Gemini Code Assist | 61 to 56 words: "still" and "Gemini Code Assist" cut from the last clause | F97 |
| FAQ: Copilot or Cursor | 4 sentences / 68 words to 3 / 48: the price comparison sentence cut (prices are in both reviews) | F40, F70 |
| Excluded vendors | Every new integration name checked against excluded-vendors.md; GitHub, JetBrains, MongoDB, Redis, Twilio, Snowflake, Databricks and others on the same vendor pages left out | research.md Excluded-vendor check, restyle rows |
