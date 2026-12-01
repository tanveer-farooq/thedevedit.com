# Build notes: /ai-tools-like-chatgpt/

Built 2026-11-14 from final.md (audit-2 PASS, audit-final PASS) into one self-contained page, `ai-tools-like-chatgpt/index.html`, with `scripts/build-tools-page.mjs` from `page-content.mjs` + `page-head.html`. All 161 text fields were checked word for word against final.md.

## Presentation-only differences from final.md
- **Read time:** 22 min (5,045 words at the site pace of about 225 wpm, same as /ai-tools/). final.md updated to match.
- **Robots:** noindex (user: every page noindex for now).
- **Screenshots:** none supplied, so the 10 screenshot spots are left out.
- **Quick picks:** "Read review" links are pending, so each card links to its entry on the page ("Read the entry").
- **Submit CTA:** "Get your tool listed" has href `#` until a submit page exists.
- **Comparison table:** includes the BUSINESS PLAN WITH SSO column (also in the compare view).

## Sentences left out until their target page is live (restore with the link)
- Microsoft Copilot, show more: "Compare the two head to head in ChatGPT vs Microsoft Copilot." → /chatgpt-vs-microsoft-copilot/
- Claude, show more: "Full write-up in our Claude review." → /claude-review/
- Gemini, show more: "More in our Gemini review and ChatGPT vs Gemini." → /gemini-review/, /chatgpt-vs-gemini/
- Perplexity, show more: "Compare it in ChatGPT vs Perplexity or read our Perplexity review." → /chatgpt-vs-perplexity/, /perplexity-review/
- DeepSeek, show more: "Compare it directly in ChatGPT vs DeepSeek." → /chatgpt-vs-deepseek/
- How to choose, step 3: "If you are leaving ChatGPT altogether, our ChatGPT alternatives guide covers the switch." → /chatgpt-alternatives/
- FAQ 1: "Our free AI tools list goes wider." → /free-ai-tools/
- FAQ 5: "Read the full comparison." → /chatgpt-vs-claude/
- Quick picks "Read review": /microsoft-copilot-review/, /claude-review/, /perplexity-review/
When one of these sentences is restored, update the JSON-LD FAQ text in page-head.html too.

## Open (non-blocking)
- Grok Private Chat retention: check x.ai/legal/faq and x.ai/legal/privacy-policy in a browser. If xAI states 30-day deletion, Grok becomes 9.3 and #4 (research.md gap 13), then re-run the regression check.
- Screenshots, submit page URL, optional named author.

## 7-tool update, 2026-11-14
- User rule "in each article not more than 7 tools": Meta AI (8.1), DeepSeek (7.8) and Brave Leo (7.6) moved to Also considered (draft-7.md, revision-7.md, audit-7 R1 applied: H2 "Seven ranked assistants...", 20 min read). final.md is now the 7-tool version; the 10-tool one is final-10.md.
- Built with scripts/final-to-content.mjs + build-tools-page.mjs (head and JSON-LD generated: headline "The 7 best AI tools like ChatGPT for 2026", ItemList of 7). The /chatgpt-vs-deepseek/ pending sentence left with the DeepSeek review.
- 2026-11-14: FAQ "Our free AI tools list goes wider." restored with its link now that /free-ai-tools/ is live.
