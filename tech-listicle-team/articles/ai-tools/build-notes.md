# Build notes: /ai-tools/ (built 2026-11-14)

Page: `ai-tools/index.html` (title, meta description, canonical, JSON-LD) + `ai-tools/data.js` (content), rendered by `Tools List.dc.html`.
Registered in `content.js` (AI lists, `LIVE` map). AI placeholder review ratings set to the article's scores: Claude Code 7.5, GitHub Copilot 8.1, Cursor 8.4.

## Differences from final.md (presentation only, no claim changed)
- Read time: "18 min read" → "21 min read" (4,735 words at ~225 wpm; the formatter flagged 18 as too low).
- Quick-pick "Read review" links point to the tool's own entry on this page (`#tool-<id>`) until the review pages exist.
- Cross-reference sentences whose target page isn't built yet were left out of the page. **Restore each one, with its link, when the page exists:**
  - Cursor (more): "Full write-up in our Cursor review." → /cursor-review/
  - Hugging Face (more): "For ranked model picks, see our open source LLMs list." → /open-source-llms/
  - GitHub Copilot (more): "To compare it with Cursor, see Cursor vs GitHub Copilot and our GitHub Copilot review." → /cursor-vs-github-copilot/, /github-copilot-review/
  - n8n (more): "More options in our AI automation tools list." → /ai-automation-tools/
  - Claude Code (more): "Full write-up in our Claude Code review, and more coding picks in our AI coding assistants list." → /claude-code-review/, /ai-coding-assistants/
  - FAQ "ChatGPT or Claude?": "Read the full comparison." → /chatgpt-vs-claude/
- Submit CTA links to `#` (no submit page yet).
- No screenshots (user hasn't supplied them); the template hides the figure when `shot` is empty.
- JSON-LD: canonical https://thedevedit.com/ai-tools/, datePublished 2026-11-14, publisher logo dropped (no logo file on the site yet). Parsed OK.

## Post-publish update, 2026-11-14
- Also considered: "Mistral Le Chat" renamed to "Mistral Vibe (formerly Le Chat)", initial MV. Source: https://mistral.ai/news/vibe-agent/ (May 28, 2026, "Le Chat is now Vibe"), verified in ai-tools-like-chatgpt/audit-1.md. Price and connector claims unchanged and re-confirmed on mistral.ai/pricing.

## 7-tool update, 2026-11-14
- User rule "in each article not more than 7 tools": GitHub Copilot (8.1), n8n (7.9) and Claude Code (7.5) moved to Also considered (draft-7.md, revision-7.md; audit-7 R1 to R4 applied: H2 "Seven ranked tools...", Cursor price comparison, Copilot compliance wording, n8n pointer in How to choose; 3,860 words, 17 min). final.md is now the 7-tool version; the 10-tool one is final-10.md.
- Built with scripts/final-to-content.mjs (score breakdowns and SSO flags from page-content-10.mjs) + build-tools-page.mjs (head and JSON-LD generated). Free tier filter now excludes Microsoft 365 Copilot (Copilot Chat needs a paid Microsoft 365 plan). Self-hosted filter removed (none of the 7 is self-hosted).
- Pending sentences still left out: Cursor review, open source LLMs list, ChatGPT vs Claude.
- Open SEO decision for the user: primary_keyword is still "top 10 ai tools", which the 7-tool H1 no longer matches.
