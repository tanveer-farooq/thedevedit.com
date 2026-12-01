# Lead instruction: trim /ai-tools-like-chatgpt/ to 7 tools (2026-11-14)

**Why:** the user's new rule, "in each article not more than 7 tools", and their decision to apply it to the live pages ("Trim both to 7").

**Input:** `final.md` (live version, audit-2 PASS + audit-final PASS, read time already set to 22 min). **Output:** `draft-7.md`, a publish-ready update of final.md in the same formatted layout (frontmatter, section markers, SHOW MORE markers), plus `revision-7.md` logging every change (location, old text, new text, reason).

## What changes
1. **Ranked list = the current top 7, same order and scores:** Microsoft Copilot 9.5, Claude 9.5, Gemini 9.4, Perplexity 9.2, Grok 9.1, Mistral Vibe 8.5, Duck.ai 8.3.
2. **Meta AI (8.1), DeepSeek (7.8) and Brave Leo (7.6)** leave the ranking. Each becomes a short "Also considered" card (one or two sentences from its existing verified text, with its editorial score, the reason it's not in the top 7, and at least one official link that's already in final.md). Remove their full reviews, table rows, jump-list entries and JSON-ready lists.
3. **Also considered:** keep it to at most 8 cards in total. Drop the weakest existing cards if needed, and log which.
4. **Every count and reference:** H1 "The 7 best AI tools like ChatGPT for 2026", dek, byline "7 tools reviewed", "All 7 at a glance", "The 7 tools, reviewed", sidebar labels, "How we evaluated" (for example "Ten assistants, six ChatGPT jobs, one rubric." and "Duck.ai, Meta AI, DeepSeek and Brave Leo take places 7 to 10"), "Reviewed, but not in the top 7", "How to choose", FAQs and the short answer. A sentence that names a dropped tool (for example Meta AI in the free-tool FAQ, Brave in the search-engine FAQ) may stay only if it is still accurate; otherwise rewrite it around the ranked 7.
5. **Links to /ai-tools/:** that page is also being trimmed to 7, and n8n and Claude Code leave its ranking. Fix the two references:
   - "How tools were chosen": "Coding and automation tools are out of scope; they are ranked on our [top 10 AI tools list](https://thedevedit.com/ai-tools/)." → no "10", and don't say automation tools are ranked there (n8n is no longer ranked; Cursor still is).
   - Also considered, Claude Code card: "coding tools are ranked on our [top 10 AI tools list]" → no "10" (Cursor, a coding tool, stays ranked there).
   The "score the same on both pages" paragraph stays accurate (Claude, Gemini, Perplexity and Microsoft 365 Copilot all remain in /ai-tools/' top 7).
6. **Frontmatter:** `item_count: 7`, recount `word_count`, `last_updated: 2026-11-14`, meta description without "10". Read time = words ÷ 225, rounded.
7. **Keep every other claim, price, quote, link and score exactly as in final.md.** No new research beyond what a rewrite needs; if a new sentence needs a fact, take it from final.md or research.md only.

## Rules that still apply
The brief's `## Human input`: excluded vendors (GitHub Copilot, Cursor and LangChain allowed), docs-based evaluation, house byline, links only to live pages (https://thedevedit.com/ai-tools/ is live). Pending links keep `[LINK PENDING: /<slug>/]`.
