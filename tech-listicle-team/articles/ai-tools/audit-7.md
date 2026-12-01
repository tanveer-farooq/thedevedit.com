VERDICT: REVISE
CYCLE: update-7
E-E-A-T: 8/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 9) (carried from audit-3 / audit-final; Trust stays 9 only once R1 and R2 are applied)
GEMINI LAYER: SKIPPED (lead instruction for update-7: Gemini quota is 0; no Gemini call was made and no Gemini output was used)
CRAWLER CHECK: NOT RUN (skipped per lead instruction for update-7)
CLAIMS AUDITED: 25 (VERIFIED 20, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 1, OPINION 3, MARKETING_CLAIM 0)

Audit date: 2026-11-14. Regression mode for an update: `draft-7.md` (7 tools) compared with `final.md` (10 tools, passed audit-3 and audit-final), using `revision-7.md` and `update-7.md`.

**Method.**
- Ran `diff final.md draft-7.md` and read every hunk. The hunks match revision-7 rows C1 to C33 exactly. No unlogged change.
- Review blocks #1 to #7 are character-identical to final.md, except the one logged Cursor sentence (C18). All 7 scores, quick picks, table rows #1 to #7, prices, quotes and links are unchanged.
- Links: 49 unique URLs (88 occurrences) in draft-7. All 49 are in final.md, so none were added. 13 left with the removed text, matching revision-7's list. Markers: 7 screenshot, 7 `[LINK PENDING]`, 14 `SHOW MORE`, 1 H1, 0 em or en dashes.
- Word count: I recounted independently in Python. I stripped frontmatter, comments, markers and link targets, then counted tokens that contain a letter, digit, $ or €. That gives final.md 4,737 (audited figure: 4,735) and draft-7.md 3,842. The difference is 895, so 4,735 − 895 = **3,840**, the same as revision-7. 3,840 ÷ 225 = 17.07, so **17 min read** is correct.
- Meta description: 155 characters. Leftover counts: grep finds no "10"/"ten" used as a tool count. The only hits are scores, rubric anchors, "10 seats", "10,000 monthly credits", the `1.10` marker and `primary_keyword`.
- Rewritten sentences were checked against final.md and research.md (score sheet, breadth, free/entry, admin tables, Selection rule, dossiers). No re-fetch was needed: no rewrite states a fact that final.md or research.md lacks.

## Blocking issues

1. **How we evaluated H2 (draft-7 line 66): "## Seven tools, one rubric, every claim sourced."**
   - **Problem:** read naturally, this heading says the rubric was applied to seven tools. It was applied to 12. The research.md score sheet (revision 2) has 12 rows, and the page itself shows five more rubric scores in Also considered: GitHub Copilot 8.1, n8n 7.9, Notion AI 7.7, Claude Code 7.5 and Replit 7.3. Line 82 also says three scored tools "fall below the top 7".
   - **Ruling:** this matches the sibling ruling on /ai-tools-like-chatgpt/ (audit-7 R1, "Seven assistants"). The heading is CONTRADICTED as a statement of the evaluated set. Fix: R1.
2. **Cursor summary, sentence 2 (draft-7 line 227): "its $8 Plus plan is the cheapest paid plan among the coding tools we reviewed (as of November 2026)."**
   - **Problem:** the rewrite widened the comparison from "the three coding tools here" to every coding tool we reviewed. That set includes tools the claim cannot be checked against:
     - Lovable: its pricing page showed no plan prices (research.md C102).
     - OpenAI Codex: included in ChatGPT plans from Free (research.md C01a). ChatGPT Go is also $8 (C03), so Cursor is at best tied.
   - **Ruling:** UNVERIFIABLE as worded. Fix: R2. It goes back to a closed comparison set whose prices are verified in final.md.

## Revision instructions

**Required**

**R1. How we evaluated H2 (draft-7 line 66).**
- Replace `## Seven tools, one rubric, every claim sourced.` with `## Seven ranked tools, one rubric, every claim sourced.`
- This adds 1 word.
- Source: research.md Score sheet (12 rows); draft-7 lines 82 and 273 to 277.

**R2. Cursor summary (draft-7 line 227).**
- Replace: `and its $8 Plus plan is the cheapest paid plan among the coding tools we reviewed (as of November 2026).`
- With: `and its $8 Plus plan costs less than [GitHub Copilot Pro ($10/mo)](https://github.com/features/copilot/plans) or Claude Pro ($17/mo billed annually), which includes Claude Code (as of November 2026).`
- Sources:
  - GitHub Copilot Pro $10: final.md line 285, research.md C120. The URL is already on the page (FAQ), so no new link is added.
  - Claude Pro $17 annual, which includes Claude Code: draft-7 lines 141 and 147, research.md C20.
- This adds 6 words.
- Fallback, if the lead prefers no comparison to unranked tools: `and its Plus plan costs $8 a month (as of November 2026).`

**Recommended (accuracy or clarity; not required for PASS)**

**R3. GitHub Copilot card (draft-7 line 273).** The card gives the missing elements as the reason for the score. "The trust center did not load" does not tell the reader which element was missing.
- Replace: `we found no customer retention control in the Copilot pages we read, and the Copilot trust center did not load for review.`
- With: `we found no customer retention control or Copilot compliance certification in the pages we read, and the Copilot trust center did not load for review.`
- Source: research.md admin table, GitHub Copilot row. Retention was not found (C153). Compliance was not found: the trust page renders only a heading, and github.com/trust-center names no Copilot certification (C126, C153).
- This adds 3 words.

**R4. How to choose, step 2 (draft-7 line 289).** The dek still lists automation in scope, but with n8n gone, step 2 no longer routes a reader whose first job is automation.
- Replace: `use Hugging Face for hosting models. For software,`
- With: `use Hugging Face for hosting models, and see n8n under Also considered for self-hosted AI workflows. For software,`
- Source: the n8n card (line 274) and final.md line 304. The step stays at 2 sentences.
- This adds 10 words.

**Optional (polish)**

**R5. FAQ "What is the best free AI tool?", last sentence (line 300).** As written, the only coding pick in this answer is the unranked tool, not the ranked BEST FOR CODING pick.
- Replace: `For coding, [GitHub Copilot Free](https://github.com/features/copilot/plans) includes up to 2,000 inline completions a month.`
- With: `For coding, Cursor and GitHub Copilot also score 10 on that criterion: [Cursor Free](https://cursor.com/pricing) includes limited AI usage, and [GitHub Copilot Free](https://github.com/features/copilot/plans) includes up to 2,000 inline completions a month.`
- Source: research.md free/entry table (Cursor 10, GitHub Copilot 10); final.md lines 239 and 285. Both URLs are already on the page.
- This adds 17 words. The answer stays at 3 sentences.

**R6. How tools were chosen (line 70).**
- Replace `The 7 with the highest editorial scores make this list.` with `The 7 shortlisted tools with the highest editorial scores make this list.`
- Reason: this removes the reading that unscored tools were ranked out.
- This adds 2 words.

**R7. FAQ "Can AI build and ship software without a developer?" (line 309).**
- Replace `Cursor's Plan Mode still waits for your approval before it writes code.` with `In Plan Mode, Cursor waits for your approval before it writes code.`
- Reason: Plan Mode is a mode you choose. "Still" implies Cursor's Agent always waits for approval.
- Source: Cursor quickstart (line 232).
- Word count is unchanged.

**Word count and read-time knock-on.** The site pace is 225 wpm. The 18-minute line is 3,937.5 words.

| Edits applied | `word_count` | Read time | Byline |
|---|---|---|---|
| R1 only | 3,841 | 17.07 | 17 min |
| R1 + R2 | 3,847 | 17.10 | 17 min |
| All of R1 to R7 | 3,879 | 17.24 | 17 min |

I confirmed these totals by applying the edits to a scratch copy and recounting. Any subset keeps "17 min read", so only `word_count` changes.

**Build and publish items for the lead (outside the draft text)**

**B1. Filter row.** The filters line now matches what the 7 tools can show: no filter returns the empty state. But neither remaining filter narrows anything. In `page-content.mjs`, all 7 ranked tools have `freeTier: true` and `sso: true`, so "Free tier" and "Business plan with SSO" each return all 7. page-structures 1.4 requires filters. Two ways to make the row useful:
- (a) Set Microsoft 365 Copilot to `freeTier: false`. This matches the rubric, which gives it 6 because free access is "only through another paid subscription" (research.md C50). "Free tier" would then return 6.
- (b) Add a "Paid plan under $10" filter matching ChatGPT (Go $8), Gemini (AI Plus $4.99), Cursor (Plus $8) and Hugging Face (PRO $9). The filters line would read `Filters: Free tier · Paid plan under $10 · Business plan with SSO.`

Also delete the `{ key: 'self', … }` filter from `page-content.mjs`, since it is hard-coded there (line 56).

**B2. Stale publish files. Rebuild these from the revised draft-7:**
- `page-head.html`:
  - meta description
  - Article `headline` and `description`
  - ItemList `name`; `numberOfItems: 7`; drop positions 8 to 10
  - FAQPage answer for "Can AI build and ship software without a developer?". It still quotes the GitHub Copilot version. If R5 or R7 are applied, update those answers too.
  - I found no `og:image:alt` in page-head.html.
- `page-content.mjs`: h1, dek, byline meta, sidebar label, How tools were chosen, price note, filters, `reviewsH2`, tools 8 to 10, Also considered H2 and cards, How to choose, FAQ.
- `content.js` line 93: change `summary: '10 tools scored from official docs and pricing.'` to `summary: '7 tools scored from official docs and pricing.'`
- draft-7 frontmatter: set `audit:` to `tech-listicle-team/articles/ai-tools/audit-7.md` once this passes.
- build-notes.md restore list: remove the GitHub Copilot, n8n and Claude Code "(more)" lines, or move them to the cards.

**B3. Publish both pages together.** The live /ai-tools-like-chatgpt/ page still links here with the anchor "top 10 AI tools list", 3 times. Its draft-7 already changes these to "top AI tools list" and only claims that this page "covers coding tools". That is still true: Cursor is ranked and Claude Code is covered under Claude.

## Needs human input

None blocking.

Non-blocking: frontmatter `primary_keyword: top 10 ai tools` can no longer appear in an accurate H1 (content.md section 6: a numbered title must match the item count). The H1 carries the secondary keyword "best AI tools". Whether to retarget the primary keyword (for example to "best ai tools" or "top ai tools") is an SEO decision for the user. It does not affect accuracy.

## Claim table

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| U1 | H1/title "The 7 best AI tools for 2026" | VERIFIED | draft-7: 7 review blocks, 7 table rows, `item_count: 7`, 7 jump entries | not run | OK |
| U2 | Meta "The top 7 AI tools for work in 2026, … ChatGPT, Claude, Gemini, Copilot, Cursor and more, prices checked Nov 14, 2026." | VERIFIED | 155 chars; "Copilot" = Microsoft 365 Copilot (#5) | not run | OK |
| U3 | Byline "17 min read · 7 tools reviewed"; `word_count: 3840` | VERIFIED | Independent recount (method above): 3,840; 3,840 ÷ 225 = 17.07. "7 tools reviewed" = the 7 full reviews, per page-structures 1 (H1 number = tools reviewed) | not run | OK; stays 17 min after any R1 to R7 subset |
| U4 | "Seven tools, one rubric, every claim sourced." | CONTRADICTED (as a statement of the evaluated set) | research.md Score sheet (12 rows); draft-7 lines 82, 273 to 277 | not run | R1 |
| U5 | "it is the highest-scoring coding tool we reviewed" (short answer) | VERIFIED | research.md Score sheet: Cursor 8.4 vs GitHub Copilot 8.1, Claude Code 7.5, Replit 7.3; Lovable and Codex not scored separately | not run | OK |
| U6 | "We started from the shortlist … The 7 with the highest editorial scores make this list. The other 3 shortlisted tools (GitHub Copilot, n8n and Claude Code) sit under Also considered" | VERIFIED | research.md Methodology, Selection rule (10-tool shortlist) and Score sheet | not run | OK; R6 optional |
| U7 | "Cursor and Hugging Face cover one job each … take places 6 and 7, and GitHub Copilot, n8n and Claude Code, also one job each, fall below the top 7" | VERIFIED | research.md Breadth table: all five = 1 job (6); ranks 6 and 7 = Cursor, Hugging Face | not run | OK |
| U8 | "All five would rank higher on a coding-only, automation-only or model-hosting list" | OPINION | Carried from final.md line 85 | not run | OK |
| U9 | "Filters: Free tier · Business plan with SSO." | VERIFIED (no empty state) | All 7 rows "Cloud"; build data `freeTier`/`sso` true for all 7 | not run | B1: filters do not narrow |
| U10 | Price note "in USD … (Cursor shows monthly prices only, and Google does not state Gemini Enterprise's billing basis)" | VERIFIED | Table rows #1 to #7 all USD; final.md lines 174, 239 | not run | OK |
| U11 | "its $8 Plus plan is the cheapest paid plan among the coding tools we reviewed" | UNVERIFIABLE | research.md C102 (Lovable: no prices shown); C01a, C03 (Codex in ChatGPT plans from Free; Go $8) | not run | R2 |
| U12 | GitHub Copilot card: "Copilot Business is $19 per granted seat per month (as of November 2026)" | VERIFIED | https://docs.github.com/en/copilot/get-started/plans (final.md line 279, audit-3) | not run | OK |
| U13 | "Scored 8.1, 0.1 below Hugging Face at #7: we found no customer retention control … and the Copilot trust center did not load for review." | VERIFIED | research.md Score sheet (8.1 vs 8.2); admin table (retention and compliance not found, C126, C153). Either element found → admin 9 → 8.3 | not run | OK; R3 for clarity |
| U14 | n8n card: "without a license key, n8n runs as the free Community edition" | VERIFIED | https://docs.n8n.io/deploy/host-n8n (final.md line 304) | not run | OK |
| U15 | "Scored 7.9 … it covers one job on our count, and its paid plans start at €20/mo, billed annually (as of November 2026)" | VERIFIED | research.md Score sheet; free/entry table (Starter €20 annual, C70); https://n8n.io/pricing/ (final.md line 310) | not run | OK |
| U16 | Notion AI: "scored 7.7, below the top 7, and wasn't on our keyword-research shortlist" | VERIFIED | research.md Score sheet (7.7 < 8.2); Selection rule | not run | OK |
| U17 | Claude Code card: "agentic coding tool for the terminal, VS Code, a desktop app and the browser, included in Claude plans from Pro ($17/mo billed annually …)" | VERIFIED | https://code.claude.com/docs/en/overview, https://claude.com/pricing (final.md lines 327, 333) | not run | OK |
| U18 | "Scored 7.5 because our rubric weights breadth and free access, and Claude Code covers one job and has no free plan." | VERIFIED | research.md Score sheet (breadth 6, free/entry 4); final.md line 338 | not run | OK |
| U19 | Zapier: "for automation we scored n8n instead, for its free self-hosted edition" | VERIFIED | research.md line 53 (Zapier overlaps n8n; not scored) | not run | OK |
| U20 | Step 2: "start with the coding agent your ChatGPT or Claude plan already includes (Codex, or Claude Code from Pro)" | VERIFIED | research.md C01a ("Limited Codex access" on Free; Codex "included in ChatGPT plans from Free", passed in final.md); C20 (Claude Pro includes Claude Code) | not run | OK; R4 adds automation route |
| U21 | Step 4 list without GitHub Copilot ($200, $200, $210, $210/$180, $300, $400) | VERIFIED | Figures unchanged from final.md line 368 | not run | OK |
| U22 | FAQ: Claude Code "plans the approach, writes the code across multiple files, and verifies it works"; Cursor's Agent "can complete complex coding tasks independently, run terminal commands, and edit code"; "Cursor's Plan Mode still waits for your approval before it writes code" | VERIFIED | https://code.claude.com/docs/en/overview; https://cursor.com/docs/agent/overview; https://cursor.com/docs/get-started/quickstart (final.md lines 233, 238, 386; audit-3) | not run | OK; R7 optional wording |
| U23 | "Keep a developer reviewing changes before they reach production." | OPINION | Editorial advice, unchanged | not run | OK |
| U24 | Unchanged sentences still true with 7: "one of two tools here with full marks for breadth, free access and admin controls" (ChatGPT); "lowest paid entry price on this list" (Gemini $4.99); dek scope includes automation | VERIFIED | research.md Score sheet (only ChatGPT and Gemini have 10/10/10); free/entry table; breadth table (agents/automation found for ChatGPT, Claude, Gemini, Perplexity, Microsoft 365 Copilot) | not run | OK |
| U25 | Mistral Vibe: "overlaps the five general assistants above" | OPINION | Unchanged; the five are still ranked #1 to #5 | not run | OK |

## Audit results

- 3 Source quality: ✓ No source was added or changed. Every link in draft-7 is one already verified in final.md.
- 4 Product claims: ⚠ One rewrite widened a price comparison past its evidence (U11, R2). All other rewritten product statements match final.md.
- 5 Competitor claims: ✓ The 3 new cards reuse final.md's verified facts. Their score reasons match research.md element by element.
- 6 Technical accuracy: ✓ The FAQ rewrite keeps verified quotes. R7 is optional precision.
- 7 Outdated information: ✓ Dates and "as of November 2026" hedges are unchanged.
- 8 E-E-A-T: ✓ 8/10 carried. The method stays transparent: the page shows that 12 tools were scored and 7 ranked, once R1 fixes the heading.
- 9 Search intent: ✓ A ranked shortlist with prices and pick reasons. ⚠ The automation route is missing from How to choose (R4, recommended).
- 10 SEO: ✓ H1, title, meta and slug follow the patterns.
  - 1 H1. Meta is 155 characters. `seo_title` has no count.
  - `primary_keyword` mismatch: user decision (Needs human input).
- 11 AEO: ✓ The short answer still answers within the first 60 words. The FAQ answers are 3 sentences each.
- 12 GEO: ⚠ An AI system would extract "Seven tools, one rubric" as the size of the evaluated set (R1).
- 13 Entities: ✓ Names are consistent: GitHub Copilot, n8n, Claude Code, Microsoft 365 Copilot, Mistral Vibe (formerly Le Chat). No excluded vendor was added, and the only GitHub links are Copilot pages.
- 14 Fluff: ✓ No filler was added.
- 15 Directness: ✓ The line 82 paragraph is long but stays at 4 sentences.
- 16 Human writing: ✓ No content.md section 5 phrases in the added text. 0 em or en dashes.
- 17 Repetition: ✓ The 3 new cards use different sentence structures. Claude Code's card points to the Claude review instead of repeating it.
- 18 Listicle and page structure: ✓ page-structures section 1 is intact:
  - Sections 1.1 to 1.10 are in order, with eyebrows.
  - H1 is "The 7 best AI tools for 2026"; N = 7, which meets the limit of 7 or fewer.
  - 3 quick picks, none naming a dropped tool.
  - The table keeps the template columns and has 7 rows.
  - 7 review blocks are in rank order, with all fields.
  - Also considered has 8 cards, which meets "6 to 8". Cards are sorted by score, then the unscored ones.
  - 4 How-to-choose steps of 1 to 2 sentences each.
  - 5 FAQs.
  - Sidebar shows "The 7 tools, reviewed"; the jump list has 7 entries.
  - Two accepted variances:
    - The new cards are 2 sentences instead of the template's "one line". update-7 allows "one or two sentences".
    - "Reviewed, but not in the top 7" is adapted from "Tested, but not in the top N", per brief Human input 2.
  - Ordering methodology is stated. No fabricated test claims.
- 19 Introduction: ✓ Dek and byline were updated. Only the count changed.
- 20 Conclusion: ✓ None (template has none).
- 21 FAQ: ✓ The rewritten answer is accurate and no longer depends on GitHub Copilot. R5 and R7 are optional.
- 22 Links: ✓ 49 unique URLs, all from final.md, so none are new. The 7 `[LINK PENDING]` markers are kept. The `#how-we-evaluated` anchor is intact. Pending cross-links for dropped tools left with their reviews (B2).

## Previous instructions check

audit-final had no R-instructions. update-7 checklist:

| update-7 item | Status |
|---|---|
| 1. Top 7, same order and scores | done: 9.6, 9.5, 9.4, 9.2, 8.7, 8.4, 8.2 in reviews and table |
| 2. GitHub Copilot, n8n, Claude Code become cards; reviews, table rows, jump entries removed | done. Card scores 8.1, 7.9, 7.5 match research.md. Each card has a reason and an official link from final.md. No quick pick named them |
| 3. Also considered at most 8 cards | done: 8. Lovable, Gemini Notebook and OpenAI Codex dropped, all logged. Notebook and Codex stay covered inside the Gemini and ChatGPT reviews |
| 4. Every count and reference | done, except the H2 wording (R1) and the widened Cursor comparison (R2) |
| 5. Frontmatter | done. `word_count` changes with R1 and R2 (see table); `audit:` pointer is B2 |
| 6. All other claims, prices, quotes, links and scores unchanged | done (diff-verified) |

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (skipped per lead instruction for update-7)
