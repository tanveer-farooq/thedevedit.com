# Format log

Source: `draft.md` (revision 1). Audit: `audit-2.md` (VERDICT: PASS, cycle 2). Output: `final.md`. Date: 2026-11-14.

## Changes by type

**Audit formatter items**
- **F1 (required, metadata):** applied. The byline "20 min read" is now "19 min read". `word_count` is the counted figure for final.md, 5,045. That is audit-2's 5,030 for draft.md plus the 15 words that F2, F3, F4 and the unit fix add (see Word count below). This is not a claim, so it is not in the table below.
- **F2 (required, claim-bearing):** applied with the audit's exact text. Logged below.
- **F3 and F4 (optional, claim-bearing):** both applied with the audit's exact text, as the lead directed. Each fits its sentence without other wording changes. Logged below.
- **Audit-2 formatter flags:** all kept.
  - the 32 HTML builder comments, including the `<!-- SHOW MORE -->` / `<!-- /SHOW MORE -->` pairs (the publish kit says to remove them or keep them non-rendering at build)
  - the `<a id="how-we-evaluated"></a>` anchor and the sidebar label "How we evaluated"
  - `jump_to_tool` in rank order
  - every `[LINK PENDING: ...]` and screenshot marker

**Structure:** page-structures.md section 1 order is unchanged:
- header, short answer and 3 quick picks
- How we evaluated with the rubric
- the comparison table with the BUSINESS PLAN WITH SSO column
- 10 reviews with WHO IT'S FOR, STANDOUT FEATURE, PRICING, LIMITATIONS, SCORE BREAKDOWN and Show more
- also considered, How to choose, FAQ, author box and submit CTA

The brief's Human input 2, 3 and 7 changes stay in place.

**Paragraph splits:** wording and sentence order are unchanged. Splits fall only at topic boundaries, or where a paragraph went over the 4-sentence limit in content.md section 1 ("One topic per paragraph").

| Location (final.md line of the new paragraph) | Before | After |
|---|---|---|
| How we evaluated, paragraph after the rubric table (line 89) | 1 paragraph, 5 sentences | 2 paragraphs: 2 sentences (what the scores mean) and 3 (match with /ai-tools/) |
| Microsoft Copilot, Show more (line 146) | 1 paragraph, 3 sentences | 2 and 1 (the add-on; the app renames) |
| Claude, Show more (line 172) | 1 paragraph, 3 sentences | 2 and 1 (plan and upload limits; certifications and MCP directory) |
| Gemini, Show more (line 198) | 1 paragraph, 3 sentences | 1 and 2 (uploads; team offers and retention) |
| Perplexity, Show more (line 224) | 1 paragraph, 3 sentences | 2 and 1 (uploads and plans; Enterprise controls) |
| Grok, Show more (line 250) | 1 paragraph, 4 sentences | 2 and 2 (compliance and Enterprise; what we couldn't confirm and the developer name) |
| Mistral Vibe, Show more, first paragraph (line 274) | 1 paragraph, 3 sentences | 1 and 2 (files and data; connectors). The Enterprise paragraph is unchanged |
| Duck.ai, Show more (line 300) | 1 paragraph, 4 sentences | 3 and 1 (where chats and audio are stored; subscription regions) |
| DeepSeek, Show more (line 346) | 1 paragraph, 3 sentences | 2 and 1 (jobs and admin gaps; model version) |

Meta AI and Brave Leo (2 sentences each) and every summary, bullet, step and FAQ answer are unchanged.

**Headings:** no changes.
- There is one H1, there are 16 H2s and there is no H3.
- The H2 wording follows page-structures.md section 1, and tool names stay H2 as section 1.6 requires. FAQ questions stay bold for the accordion.
- The primary keyword is in the H1 and the dek's first sentence. No H2 carries it, because the template fixes the H2 wording.
- F2 adds the secondary keyword "AI chatbots like ChatGPT" to the body.

**Tables:** none added. I considered turning How to choose step 4 (the 10-seat costs) into a table and left it alone. page-structures.md 1.8 fixes the step format, every phrase in the step carries a price, hedge or date, and audit-2 check 15 marks it as non-blocking.

**Trimmed sentences:** 0. Audit-2 flags no filler, and every sentence carries a fact, a hedge or a pointer.

**Banned language:** 0 replacements. A scan for the content.md section 5 list plus the section 3 filler hedges found 0 hits. There are 0 em dashes, 0 en dashes and 0 exclamation marks.

**Entity consistency:** checked; two notation fixes, both logged below.
- **Fixed:** "500MB" became "500 MB", to match "100 MB", "40 MB" and "2 GB" elsewhere on the page. "U.S.", "E.U." and "U.K." became "US", "EU" and "UK", to match "availability in the US".
- **Consistent, no change needed:** Microsoft Copilot, Copilot Chat, Microsoft 365 Copilot Business, Entra ID, Google AI Plus, Gemini Live, The X Subscription, SuperGrok, SpaceXSI, Mistral Vibe (formerly Le Chat), Duck.ai, DuckDuckGo, Meta One, DeepSeek, Brave Leo, Leo Premium and HuggingChat.
- **Left as written:** "SOC 2 Type 2" (xAI's quote) and "SOC 2 Type II" (Mistral's quote and Anthropic's list) follow each vendor's own wording. The table cell "Copilot Business add-on" is a short form of the add-on the review names in full.

**Bold:** unchanged.

**Frontmatter:** rebuilt to the formatter spec, following the /ai-tools/ final.md layout.
- **Added:** `canonical` (https://thedevedit.com/ai-tools-like-chatgpt/, approved by the user) and `audit`. `last_updated` stays 2026-11-14.
- **Changed:** `word_count`, from 5285 to 5045.
- **Removed (draft-only fields):** `revision`, `search_intent` and `target_audience`. The last two were still marked "(proposed)". Their values remain in draft.md and research.md if the lead finalizes them.
- **Unchanged:** `title`, `seo_title`, `meta_description`, `slug`, `url`, `category`, `content_type`, `structure`, `primary_keyword`, `secondary_keywords`, `item_count`, `author`, `research`, `sidebar_on_this_page` and `jump_to_tool`.

**Word count:** 5,045.
- **Method:** audit-2 counted draft.md at 5,030 with the documented formatter method. Frontmatter, HTML comments, link URLs, `[LINK PENDING]` markers, screenshot markers and the anchor tag are excluded, and a word is a run starting with a letter, digit, $ or €.
- **Why a delta:** this session had no shell, and Grep's count mode counts lines, not matches, so I couldn't rerun the full count. Instead I counted the runs each edit adds:

  | Edit | Words added |
  |---|---|
  | F2 | +2 |
  | F3 | +9 |
  | F4 | +3 |
  | "500MB" to "500 MB" | +1 |
  | "U.S."/"E.U."/"U.K." to "US"/"EU"/"UK" | 0 (one run each, before and after) |
  | Byline and paragraph splits | 0 |

- **Total:** 5,030 + 15 = 5,045.

**Read time:** "19 min read", per F1. 5,045 words at the roughly 263 words per minute audit-2 used is 19.2 min. The live /ai-tools/ page shows "21 min read", at about 225 words per minute, which would make this page "22 min read". The publish kit flags this so the lead can pick one pace.

**Kept by instruction:** the brief's Human input decisions all stand.
- the 14 `[LINK PENDING]` markers (13 page links and the submit CTA) and the 10 screenshot markers
- the house byline and author box
- the docs-based "How we evaluated" and the editorial-score labels
- no /how-we-test/ link
- the commission disclosure and the no-vendor-review statement
- the approved slug

**Verification:** I pulled matching lists from draft.md and final.md with Grep and compared them.
- **Links:** all 121 link targets are identical, in the same order (120 URLs plus the in-page anchor).
- **Prices and quantities:** every token matches. The only differences are "500MB" to "500 MB" and the added "2 users" (F4).
- **Quoted strings:** every one matches. The only differences are the F2 phrase and the dropped `target_audience` frontmatter value.
- **Identical lines:** the 10 comparison table rows, 10 review header lines, 10 WHO IT'S FOR lines and 10 SCORE BREAKDOWN lines.
- **Line counts:** the STANDOUT FEATURE, PRICING and LIMITATIONS bullets, How to choose steps, also-considered cards and FAQ answers total 45 lines in both files.
- **Structure:** 69 lines in final.md: 32 comments, 1 H1, 16 H2s, 10 screenshot markers and 10 rank labels.

## Claim-bearing changes

| Location | Before | After | Why |
|---|---|---|---|
| How we evaluated, "How tools were chosen", sentence 1 (final.md line 75; draft.md line 76) | We started from the assistants that recur in current "AI tools like ChatGPT" and "apps like ChatGPT" results, then added two privacy-focused options. | We started from the assistants that recur in current list posts for "AI chatbots like ChatGPT" and "apps like ChatGPT", then added two privacy-focused options. | audit-2 F2 (required; claim C91, NEEDS_SOURCE), exact text from the audit. research.md "Search intent and SERP notes": the "ai tools like chatgpt" search returned mostly library guides, and the list posts came from the "best AI chatbots like ChatGPT 2026" and "apps like ChatGPT" searches. No score or rank change. |
| Grok review, STANDOUT FEATURE, sentence 2 (final.md line 241; draft.md line 232) | ..., and you can add any MCP server as a custom connector. | ..., and you can add your own MCP server as a custom connector if it is reachable over the public internet. | audit-2 F3 (optional, applied as the lead directed), exact text from the audit. Source: https://docs.x.ai/grok/connectors, "Your MCP server must be reachable over the public internet." The rest of the sentence and the link are unchanged. Integrations stays 9, so the score is unchanged. |
| Mistral Vibe review, PRICING, sentence 1 (final.md line 266; draft.md line 255) | Team ($24.99 per user per month) | Team ($24.99 per user per month, from 2 users) | audit-2 F4 (optional, applied as the lead directed), exact text from the audit. Source: https://mistral.ai/pricing/ raw HTML, where the Team seat input has `min="2"` beside "$50 /mo". The table cell "Team $24.99/user/mo" and the $249.90 10-seat figure are unchanged. No score change. |
| Claude review, Show more, paragraph 1, sentence 2 (final.md line 170; draft.md line 167) | Uploads go up to 500MB per file and 20 files per chat | Uploads go up to 500 MB per file and 20 files per chat | Unit spacing, to match "100 MB", "40 MB" and "2 GB" elsewhere on the page. The figure, the link and the rest of the sentence are unchanged. The text is not a quote. |
| Duck.ai review, Show more, last sentence (final.md line 300; draft.md line 285) | The subscription is offered in the U.S., Canada, the E.U. and the U.K. | The subscription is offered in the US, Canada, the EU and the UK. | One abbreviation style, matching "availability in the US" in How we evaluated. The same four regions; the text is not a quote. The sentence is also now its own paragraph (see Paragraph splits). |

Layout-only edits to claim-bearing paragraphs, with no wording change, are listed under "Paragraph splits" above so the regression check can confirm them.

## Statement

Apart from the five edits in the table above (audit-2 F2, F3 and F4, and two notation fixes that keep the same figure and the same regions), no claims were added, removed, or altered.
