# Revision 7 (response to update-7.md, lead instruction, 2026-11-14)

Input: `final.md` (live version, audit-3 PASS + audit-final PASS, Mistral Vibe rename included). Output: `draft-7.md`. No new research: every sentence in draft-7.md comes from final.md or research.md, and every link in draft-7.md already appears in final.md. `final.md` is untouched.

## Instruction checklist

| update-7 instruction | Action taken | Status | Evidence or reason |
|---|---|---|---|
| 1. Ranked list = top 7, same order and scores | Kept ChatGPT 9.6, Claude 9.5, Gemini 9.4, Perplexity 9.2, Microsoft 365 Copilot 8.7, Cursor 8.4, Hugging Face 8.2. Review blocks #1 to #7 are character-identical to final.md except one sentence in the Cursor summary (row C18 below) | done | Scores match research.md score sheet (revision 2) |
| 2. GitHub Copilot, n8n, Claude Code leave the ranking; short Also considered cards; remove reviews, table rows, jump-list entries, JSON-ready lists, quick picks naming them | Full reviews, table rows #8 to #10 and `jump_to_tool` entries removed. Each tool has a 2-sentence card with its score, the reason it is out, and an official link already in final.md. No quick pick named them (the 3 quick picks are ChatGPT, Microsoft 365 Copilot, Cursor) | done | Card links: docs.github.com/en/copilot/get-started/plans; docs.n8n.io/deploy/host-n8n and n8n.io/pricing/; code.claude.com/docs/en/overview and claude.com/pricing (all in final.md) |
| 3. Also considered: at most 8 cards; log any dropped | 8 + 3 = 11, so 3 dropped: Lovable, Gemini Notebook, OpenAI Codex (reasons in rows C27 to C29). Cards ordered by editorial score (8.1, 7.9, 7.7, 7.5, 7.3), then the unscored ones in their original order | done | See "Also considered" rows |
| 4. Every count and reference | H1, dek, byline, How we evaluated H2 and both affected paragraphs, table H2, reviews H2, sidebar label, Also considered H2, How to choose steps 2 and 4, FAQ 4, short answer, price note | done | Self-check below |
| 5. Frontmatter | `title`, `meta_description`, `item_count: 7`, `word_count: 3840`, sidebar and jump lists updated. `last_updated` was already 2026-11-14, so unchanged. `seo_title` already had no "10" ("Best AI tools \| TheDevEdit"), so unchanged. Read time 3,840 ÷ 225 = 17.07, so "17 min read" | done | Word-count method below |
| 6. Keep every other claim, price, quote, link and score | Only the rows below changed. 0 links added; 13 unique URLs left the page with the removed text | done | Link check below |
| Rules: excluded vendors, docs-based evaluation, house byline, live links only, `[LINK PENDING]` kept | No new vendor or product name added. Byline, trust line, author box and CTA unchanged. The 7 `[LINK PENDING]` markers that remain are unchanged. No link to /ai-tools-like-chatgpt/ was added, so its count is not stated anywhere | done | |

## Change log

Line numbers are final.md lines.

### Frontmatter

| # | Location | Old text | New text | Reason |
|---|---|---|---|---|
| C1 | `title` (l. 2) | "The 10 best AI tools for 2026" | "The 7 best AI tools for 2026" | update-7 item 4/5 |
| C2 | `meta_description` (l. 4) | "The top 10 AI tools for work in 2026, scored from official docs and pricing: ChatGPT, Claude, Gemini, Copilot, Cursor and more, prices checked Nov 14, 2026." | "The top 7 AI tools for work in 2026, scored from official docs and pricing: ChatGPT, Claude, Gemini, Copilot, Cursor and more, prices checked Nov 14, 2026." (155 characters) | Item 5: no "10". "Copilot" still fits: Microsoft 365 Copilot is ranked #5 |
| C3 | `item_count` (l. 16) | 10 | 7 | Item 5 |
| C4 | `word_count` (l. 17) | 4735 | 3840 | Item 5, recounted (method below) |
| C5 | `sidebar_on_this_page` (l. 25) | "The 10 tools, reviewed" | "The 7 tools, reviewed" | Item 4 |
| C6 | `jump_to_tool` (l. 36 to 38) | "GitHub Copilot", "n8n", "Claude Code" | removed (list ends at "Hugging Face") | Item 2 |

### Header and short answer

| # | Location | Old text | New text | Reason |
|---|---|---|---|---|
| C7 | H1 (l. 45) | "# The 10 best AI tools for 2026" | "# The 7 best AI tools for 2026" | Item 4 |
| C8 | Dek, sentence 1 (l. 47) | "These are our top 10 AI tools for work in 2026 (…)" | "These are our top 7 AI tools for work in 2026 (…)" | Item 4. The scope list (writing, research, coding, automation, model hosting) stays accurate: the 7 still cover all five (automation via the agents-and-automation job in research.md's breadth table) |
| C9 | Byline (l. 49) | "21 min read · 10 tools reviewed" | "17 min read · 7 tools reviewed" | Item 4/5 |
| C10 | Short answer, sentence 3 (l. 57) | "…it is the highest-scoring coding tool on this list." | "…it is the highest-scoring coding tool we reviewed." | With GitHub Copilot and Claude Code out of the ranking, "on this list" would be trivially true. "We reviewed" keeps the original comparison: Cursor 8.4 vs GitHub Copilot 8.1, Claude Code 7.5, Replit 7.3 (research.md score sheet) |

### How we evaluated

| # | Location | Old text | New text | Reason |
|---|---|---|---|---|
| C11 | H2 (l. 69) | "Ten tools, one rubric, every claim sourced." | "Seven tools, one rubric, every claim sourced." | Item 4 |
| C12 | "How tools were chosen" (l. 73) | "The 10 slots follow the tools named in TheDevEdit's AI keyword research for this topic, and each one passed the same checks: […]. Notion AI scored 7.7 but was not on that list, so it sits under Also considered with the other tools we checked, several of which recur in current "top AI tools" results." | "We started from the shortlist in TheDevEdit's AI keyword research for this topic, and each shortlisted tool passed the same checks: […]. The 7 with the highest editorial scores make this list. The other 3 shortlisted tools (GitHub Copilot, n8n and Claude Code) sit under Also considered with other tools we checked, several of which recur in current "top AI tools" results." | Item 4. Selection rule now: shortlist from keyword research (research.md Methodology, "Selection rule"), top 7 by score. The Notion AI sentence was dropped because its "but" implied Notion AI would have made the list on score; at 7.7 it is below #7 (8.2). Its card now says so (C19). "The other tools" became "other tools" because 3 checked tools no longer have cards |
| C13 | Paragraph after the rubric table, sentences 3 and 4 (l. 85) | "Breadth carries the most weight, which pulls single-job tools down: the three coding tools, n8n and Hugging Face each cover one job on our count and take places 6 to 10, and they would rank higher on a coding-only, automation-only or model-hosting list. Read the "who it's for" line, not only the number." | "Breadth carries the most weight, which pulls single-job tools down: Cursor and Hugging Face cover one job each on our count and take places 6 and 7, and GitHub Copilot, n8n and Claude Code, also one job each, fall below the top 7. All five would rank higher on a coding-only, automation-only or model-hosting list, so read the "who it's for" line, not only the number." | Item 4 (named in update-7). Breadth = 6 (one job) for all five tools per research.md breadth table. The "would rank higher" sentence is final.md's own opinion line, kept. Merged the last two sentences to keep the paragraph at 4 sentences (content.md section 1) |

### Comparison table

| # | Location | Old text | New text | Reason |
|---|---|---|---|---|
| C14 | H2 (l. 91) | "## All 10 at a glance" | "## All 7 at a glance" | Item 4 |
| C15 | Filters line (l. 93) | "Filters: Free tier · Self-hosted option · Business plan with SSO." | "Filters: Free tier · Business plan with SSO." | n8n was the only tool with a self-hosted deployment ("Both"). All 7 ranked tools are "Cloud", so this filter would always show the empty state. Layout call, flagged for the lead below |
| C16 | Rows #8, #9, #10 (l. 104 to 106) and price note (l. 108) | Rows for GitHub Copilot, n8n, Claude Code. Note: "…from each vendor's pricing page, in USD except n8n (EUR). Entry paid plan shown; annual billing where the vendor shows it (Cursor and GitHub Copilot show monthly prices only, and Google does not state Gemini Enterprise's billing basis)." | Rows removed. Note: "…from each vendor's pricing page, in USD. Entry paid plan shown; annual billing where the vendor shows it (Cursor shows monthly prices only, and Google does not state Gemini Enterprise's billing basis)." | Item 2. The note's EUR and GitHub Copilot clauses only applied to removed rows |

### Reviews

| # | Location | Old text | New text | Reason |
|---|---|---|---|---|
| C17 | H2 (l. 118) | "## The 10 tools, reviewed" | "## The 7 tools, reviewed" | Item 4 |
| C18 | Cursor summary, sentence 2 (l. 233) | "…and its $8 Plus plan is the cheapest paid plan among the three coding tools here (as of November 2026)." | "…and its $8 Plus plan is the cheapest paid plan among the coding tools we reviewed (as of November 2026)." | "Three coding tools here" is no longer true. Still accurate against the coding tools we reviewed: GitHub Copilot Pro $10 (final.md), Claude Code from Claude Pro $17 annual (final.md), Replit Core $18 annual / $20 (research.md C92) |
| C19a | `#8` GitHub Copilot review (l. 273 to 296) | Full block: rank label, H2, best-for line, summary, screenshot marker, 4 fields, Show more (3 paragraphs, 2 `[LINK PENDING]` markers) | removed | Item 2 |
| C19b | `#9` n8n review (l. 298 to 319) | Full block, Show more (2 paragraphs, 1 `[LINK PENDING]` marker) | removed | Item 2 |
| C19c | `#10` Claude Code review (l. 321 to 342) | Full block, Show more (2 paragraphs, 2 `[LINK PENDING]` markers) | removed | Item 2 |

### Also considered

| # | Location | Old text | New text | Reason |
|---|---|---|---|---|
| C20 | Builder comment above 1.7 (l. 344, does not render) | `Heading adapted from "Tested, but not in the top 10" (…)` | `Heading adapted from the template's "Tested, but not in the top <N>" (…)` | Keeps the comment true for any N; no "10" left |
| C21 | H2 (l. 348) | "## Reviewed, but not in the top 10" | "## Reviewed, but not in the top 7" | Item 4 |
| C22 | New card 1 | (none) | "`GC` **GitHub Copilot**: Coding assistant for teams that want AI inside the editors they already use; [Copilot Business is $19 per granted seat per month (as of November 2026)](docs.github.com/en/copilot/get-started/plans). Scored 8.1, 0.1 below Hugging Face at #7: we found no customer retention control in the Copilot pages we read, and the Copilot trust center did not load for review." | Item 2. Text from final.md l. 279, 283, 292. Reason it is out: admin-and-data 8 vs Hugging Face 9 (research.md admin table: retention and compliance not found, C126, C153); either element found would have given 8.3 |
| C23 | New card 2 | (none) | "`n8` **n8n**: Visual AI agent workflows you can self-host; [without a license key, n8n runs as the free Community edition](docs.n8n.io/deploy/host-n8n). Scored 7.9, below the top 7: it covers one job on our count, and [its paid plans start at €20/mo, billed annually (as of November 2026)](n8n.io/pricing/)." | Item 2. Text from final.md l. 304 and 310. Reason: breadth 6 and free/entry 8 (research.md score sheet) |
| C24 | Notion AI card | "…; scored 7.7 but wasn't on our keyword-research shortlist." | "…; scored 7.7, below the top 7, and wasn't on our keyword-research shortlist." | The old "but" implied it would have qualified on score. 7.7 < 8.2 |
| C25 | New card 3 | (none) | "`CC` **Claude Code**: Anthropic's [agentic coding tool for the terminal, VS Code, a desktop app and the browser](code.claude.com/docs/en/overview), included in [Claude plans from Pro ($17/mo billed annually, as of November 2026)](claude.com/pricing) and covered under Claude above. Scored 7.5 because our rubric weights breadth and free access, and Claude Code covers one job and has no free plan." | Item 2. Text from final.md l. 327, 333, 338 (the score reason is final.md's own sentence) |
| C26 | Zapier card | "…; n8n took the automation slot for its free self-hosted edition." | "…; for automation we scored n8n instead, for its free self-hosted edition." | n8n no longer holds a ranked slot. Same reason as before (research.md: Zapier overlaps n8n) |
| C27 | Lovable card (l. 354) | "`Lv` **Lovable**: AI app builder whose [pricing page](https://lovable.dev/pricing) showed no plan prices when we checked, so it couldn't be scored." | removed | Item 3 (8-card cap). Weakest card: no price and no score, so it gives the reader the least |
| C28 | Gemini Notebook card (l. 355) | "`GN` **Gemini Notebook**: Google's research notebook ([notebook.google](https://notebook.google/)), included in Gemini plans and covered under Gemini." | removed | Item 3. Duplicate: the Gemini review's Show more still covers Gemini Notebook with the same link |
| C29 | OpenAI Codex card (l. 356) | "`Cx` **OpenAI Codex**: OpenAI's coding agent, [included in ChatGPT plans from Free](https://chatgpt.com/pricing/) and covered under ChatGPT." | removed | Item 3. Duplicate: the ChatGPT review's standout feature covers Codex (Free, Plus, Business) |
| C30 | Card order | Notion AI, Replit, Mistral Vibe, Zapier, Lovable, Gemini Notebook, OpenAI Codex, Copilot Studio | GitHub Copilot 8.1, n8n 7.9, Notion AI 7.7, Claude Code 7.5, Replit 7.3, Mistral Vibe, Zapier, Microsoft Copilot Studio | Scored cards by score, highest first (matches the article's ordering rule), then unscored cards in their original order. n8n now sits above the Zapier card that mentions it. Replit, Mistral Vibe and Copilot Studio cards are unchanged |

### How to choose

| # | Location | Old text | New text | Reason |
|---|---|---|---|---|
| C31 | Step 2 (l. 366) | "…or pick Perplexity when every answer needs a citation; use n8n for automation and Hugging Face for hosting models. For software, pick Cursor for an agent-first coding app, GitHub Copilot to stay in your current editor, or Claude Code for the terminal and CI." | "…or pick Perplexity when every answer needs a citation; use Hugging Face for hosting models. For software, pick Cursor for an agent-first coding app, or start with the coding agent your ChatGPT or Claude plan already includes (Codex, or Claude Code from Pro)." | Item 4: rewritten around the ranked 7. Facts from final.md: ChatGPT Free includes limited Codex use (l. 131); Claude Pro includes Claude Code (l. 147, 333). Also cut from 3 sentences to 2 (page-structures 1.8: 1 to 2 sentences) |
| C32 | Step 4 (l. 368) | "…Claude Team Standard $200, GitHub Copilot Business $190, Gemini Enterprise Business $210…" | "…Claude Team Standard $200, Gemini Enterprise Business $210…" | Item 4 (named in update-7). "10 seats" is a seat count, not a tool count, so the question stays |

### FAQ

| # | Location | Old text | New text | Reason |
|---|---|---|---|---|
| C33 | "Can AI build and ship software without a developer?" (l. 386) | "The vendors describe agents that handle most of the loop: [Claude Code "plans the approach, writes the code across multiple files, and verifies it works,"](…/overview) and GitHub Copilot's coding agent edits files and prepares a pull request. Each stops for a person at some point: Copilot hands the pull request to you for review, and Cursor's Plan Mode waits for your approval before it writes code. Keep a developer reviewing changes before they reach production." | "The vendors describe agents that handle most of the loop: Claude Code, part of Claude plans from Pro, ["plans the approach, writes the code across multiple files, and verifies it works,"](…/overview) and [Cursor's Agent "can complete complex coding tasks independently, run terminal commands, and edit code."](cursor.com/docs/agent/overview) Cursor's Plan Mode still waits for your approval before it writes code. Keep a developer reviewing changes before they reach production." | Item 4: rewritten around the ranked 7. GitHub Copilot removed. Claude Code kept as part of Claude (#2). The Cursor Agent quote and link are final.md l. 233. "Each stops" was narrowed to Cursor, the only tool here with a cited approval step |

## Sentences that still name a dropped tool, kept on purpose

| Location | Tool | Why it stays |
|---|---|---|
| How tools were chosen; paragraph after the rubric | GitHub Copilot, n8n, Claude Code | Explain why they are not ranked |
| Claude review summary and standout feature; FAQ "ChatGPT or Claude?"; How to choose step 2; FAQ 4 | Claude Code | Claude Code is part of Claude's Pro, Max, Ultra, Team and Enterprise plans, so these describe Claude (#2) |
| FAQ "What is the best free AI tool?", last sentence (unchanged from final.md) | GitHub Copilot | Still accurate and still the most concrete free coding allowance on the page (2,000 inline completions a month). The ranked coding pick, Cursor, documents only "limited AI usage" on Free. Rewrite option if the lead prefers ranked tools only: "For coding, Cursor's Free plan is $0 with limited AI usage." |
| Zapier card | n8n | Gives Zapier's reason for not being scored |

## Word count and read time

- Method: the same raw-token regex (`[A-Za-z0-9$€]\S*`, runs starting with a letter, digit, $ or €) over final.md and draft-7.md, then a delta against final.md's audited 4,735.
- Raw tokens: final.md 5,212; draft-7.md 4,236. Difference 976.
- Removed tokens that the audited count excludes: frontmatter 5 (jump list), HTML comments 10 (12 `SHOW MORE` tokens out, 2 added to the 1.7 comment), screenshot markers 45 (3 markers), `[LINK PENDING]` markers 15 (5 markers), standalone URL tokens 6 (3 table "Visit ↗" links, 3 review "Visit ↗" links). Total 81.
- Visible words removed: 976 − 81 = 895. **word_count = 4,735 − 895 = 3,840.**
- Read time: 3,840 ÷ 225 = 17.07, so **17 min read**.

## Self-check

- "10" counts: grep for `\b10\b`, "ten", "top 10", "10 tools", "10 at a glance", "places N" leaves only scores (`/10`), rubric anchors, "10 seats", "10,000 monthly credits", "score 10 on our free-and-entry criterion", the `<!-- 1.10 -->` marker, "places 6 and 7", and `primary_keyword: top 10 ai tools` (see open items). No "ten".
- Dropped tools appear only in the cards and in the sentences listed above.
- Scores: 7 review scores and 7 table scores match final.md; card scores 8.1, 7.9, 7.7, 7.5, 7.3 match the research.md score sheet.
- Links: 88 external link occurrences, 49 unique URLs, all present in final.md. 13 unique URLs left with the removed text (6 GitHub Copilot docs pages, n8n.io/integrations/, n8n.io/legal/security/, docs.n8n.io/privacy-and-security, the n8n Code node page, claude.com/product/claude-code, code.claude.com/docs/en/mcp, lovable.dev/pricing). The `#how-we-evaluated` anchor and link are kept.
- Markers: 7 screenshot markers (one per ranked tool), 7 `[LINK PENDING]` markers, 14 `SHOW MORE` markers (7 pairs). 0 em or en dashes added. 1 H1.
- H1 number (7) = review blocks (7) = table rows (7) = `item_count` (7) = `jump_to_tool` entries (7).

## Open items for the lead (not changed by this revision)

1. **`primary_keyword: top 10 ai tools`** is unchanged, because it records the keyword research, not a count. The H1 can no longer contain it; "best AI tools" (a secondary keyword) is in the H1. Swapping the primary keyword is an SEO call for the user.
2. **Publish kit and page head are now stale:** the ItemList in publish-kit.md and page-head.html says `numberOfItems: 10` with 10 elements; the FAQPage text for "Can AI build and ship software without a developer?" must match the new answer (C33); Article `headline` and `description` must match C1 and C2; `og:image:alt` says "The 10 best AI tools for 2026".
3. **build-notes.md restore list:** the pending cross-links for GitHub Copilot (/cursor-vs-github-copilot/, /github-copilot-review/), n8n (/ai-automation-tools/) and Claude Code (/claude-code-review/, /ai-coding-assistants/) left with their reviews. If you want them back as internal links, the Also considered cards could carry them once those pages exist.
4. **Filter removed (C15):** confirm the template has no hard-coded "Self-hosted option" filter.
5. **`audit:` frontmatter** still points to audit-3.md, which passed the 10-tool version. No `revision` field was added because final.md's formatted frontmatter has none.
6. **content.js** placeholder review ratings for GitHub Copilot (8.1) and Claude Code (7.5) are still correct; they no longer appear as ranked items on /ai-tools/.
