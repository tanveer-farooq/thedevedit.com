# Lead instruction: trim /ai-tools/ to 7 tools (2026-11-14)

**Why:** the user's new rule, "in each article not more than 7 tools", and their decision to apply it to the live pages ("Trim both to 7").

**Input:** `final.md` (live version, audit-3 PASS + audit-final PASS, with the post-publish Mistral Vibe rename in build-notes.md). **Output:** `draft-7.md`, a publish-ready update of final.md in the same formatted layout (frontmatter, section markers, SHOW MORE markers), plus `revision-7.md` logging every change (location, old text, new text, reason).

## What changes
1. **Ranked list = the current top 7, same order and scores:** ChatGPT 9.6, Claude 9.5, Gemini 9.4, Perplexity 9.2, Microsoft 365 Copilot 8.7, Cursor 8.4, Hugging Face 8.2.
2. **GitHub Copilot (8.1), n8n (7.9) and Claude Code (7.5)** leave the ranking. Each becomes a short "Also considered" card (one or two sentences from its existing verified text, with its editorial score, the reason it's not in the top 7, and at least one official link that's already in final.md). Remove their full reviews, table rows, jump-list entries, JSON-ready lists and any quick pick that names them.
3. **Also considered:** keep it to at most 8 cards in total. Drop the weakest existing cards if needed, and log which.
4. **Every count and reference:** H1 "The 7 best AI tools for 2026", dek, byline "7 tools reviewed", "All 7 at a glance", "The 7 tools, reviewed", sidebar labels, "How tools were chosen", "Reviewed, but not in the top 7", "How we evaluated" sentences that name ranks or the dropped tools (for example "the three coding tools, n8n and Hugging Face each cover one job"), "How to choose" (for example the 10-seat cost list), FAQs, and the short answer. A sentence that names a dropped tool may stay only if it is still accurate and useful; otherwise rewrite it around the ranked 7.
5. **Frontmatter:** `item_count: 7`, recount `word_count`, `last_updated: 2026-11-14`, meta description and SEO title without "10" (the title can stay "Best AI tools | TheDevEdit"). Read time = words ÷ 225, rounded.
6. **Keep every other claim, price, quote, link and score exactly as in final.md.** No new research beyond what a rewrite needs; if a new sentence needs a fact, take it from final.md or research.md only.

## Rules that still apply
The brief's `## Human input`: excluded vendors (GitHub Copilot, Cursor and LangChain allowed), docs-based evaluation, house byline, links only to live pages. The live pages are https://thedevedit.com/ai-tools/ and https://thedevedit.com/ai-tools-like-chatgpt/ (that page is also being trimmed to 7, so don't state its count). Pending links keep `[LINK PENDING: /<slug>/]`.
