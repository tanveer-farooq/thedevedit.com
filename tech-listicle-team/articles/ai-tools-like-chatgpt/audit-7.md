VERDICT: REVISE
CYCLE: update-7
E-E-A-T: 8/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 9) (carried from audit-2 and audit-final; the trim adds no claim and removes none that the score rested on)
GEMINI LAYER: SKIPPED (lead instruction: Gemini free-tier quota is 0; no Gemini call was made and no Gemini output was used)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 17 (VERIFIED 16, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Audit date: 2026-11-14. Regression mode, update cycle. I compared `draft-7.md` (7-tool update) with `final.md` (live 10-tool version, PASS in audit-2 and audit-final), using `revision-7.md` (change log) and `update-7.md` (lead instruction).

Method:
- I ran `diff final.md draft-7.md`. Every hunk is one of the 38 rows in revision-7.md. There are no other changes.
- I checked each rewritten sentence against final.md and research.md: claim rows L70, L72, L80, L81, L82, L100 and L101, the score sheet, the criterion 1 and 5 rows, and the Methodology section.
- I checked the /ai-tools/ references against `../ai-tools/final.md` (live) and `../ai-tools/draft-7.md` (the 7-tool trim).
- No rewrite states a fact that is not already in final.md or research.md, so I re-fetched nothing.

Result: one heading fails (R1). Everything else passes.

## Blocking issues

1. **How we evaluated H2 (draft-7 line 68): "## Seven assistants, six ChatGPT jobs, one rubric."**
   - **Problem.** This heading states the method's scope. The natural reading is that the rubric was applied to seven assistants. In fact it was applied to ten. research.md says "Ten candidates met all seven criteria", and its score sheet has 10 rows. The page itself shows the extra three scores: line 88 says Meta AI, DeepSeek and Brave Leo "miss the top 7", and the Also considered cards give 8.1, 7.8 and 7.6.
   - **Where the count is right.** The body of the same section is accurate ("Every assistant we scored passed…", "We rank the 7 with the highest editorial scores"). Only the heading understates the evaluated set.
   - **Ruling on the writer's open question:** not accurate as written. Fix: R1.
   - **Evidence:** research.md, Methodology ("How candidates were found") and Score sheet rows 1 to 10.

No other blocking issues. Nothing in the trimmed article is OUTDATED. No fabricated experience, statistics or rankings were introduced.

## Revision instructions

**R1 (required). How we evaluated H2, plus two lines that change because of it.**
- **draft-7 line 68.** Replace `## Seven assistants, six ChatGPT jobs, one rubric.` with `## Seven ranked assistants, six ChatGPT jobs, one rubric.`
  - This is the writer's proposed wording. It is accurate: seven assistants are ranked, all on one rubric. It also no longer suggests that only seven were scored.
- **R1 adds one counted word: 4,387 becomes 4,388. 4,388 ÷ 225 = 19.502, which rounds to 20.** So also change:
  - **Line 19:** `word_count: 4387` → `word_count: 4388`
  - **Line 48:** `TheDevEdit Editorial Team, Editorial team · 19 min read · 7 tools reviewed · prices checked Nov 14, 2026` → `TheDevEdit Editorial Team, Editorial team · 20 min read · 7 tools reviewed · prices checked Nov 14, 2026`
- **The writer's read-time margin is wrong.** revision-7.md says the count is "2 words below the 19.5 rounding line, so any later edit that adds 3 or more words makes it 20 min". The line is 19.5 × 225 = 4,387.5 words, so **one** added word moves the byline to 20 min.
- **Acceptable alternative with no knock-on edits:** `## Seven ranked, six ChatGPT jobs, one rubric.` This has the same 7 words as the current heading, so the count stays 4,387 and the byline stays 19 min. Use one option or the other, not both.
- **Source:** research.md Methodology and Score sheet.

No re-audit is needed after R1 if only these lines change. The lead can confirm with `diff`: the only hunks should be lines 19, 48 and 68 (or line 68 alone with the alternative).

## Needs human input

None new. Carried over unchanged from final.md: the 7 screenshot markers, the `[LINK PENDING]` review and comparison pages, and the submit-page URL.

## Claim table

| ID | Claim (quoted, draft-7) | Status | Evidence | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1 | "These are the 7 best AI tools like ChatGPT in 2026 … Each one covers at least four of the six jobs" (dek); H1, title, meta "The 7 best…" | VERIFIED | research.md criterion 1: the 7 ranked tools have 6, 6, 6, 5, 5, 5 and 5 jobs | n/a | "At least four" is the inclusion rule and still true. The H1 number equals the 7 items |
| C2 | "19 min read · 7 tools reviewed" (byline); `word_count: 4387` | VERIFIED | Recounted with the audit-final method (Python): final.md 5,045, draft.md 5,030, draft-v1.md 4,809 and /ai-tools/ final.md 4,737 all match earlier figures; draft-7.md is **4,387**. 4,387 ÷ 225 = 19.498, which rounds to 19 | n/a | Correct now; becomes 20 min with R1 (see R1) |
| C3 | "Seven assistants, six ChatGPT jobs, one rubric." | CONTRADICTED (as a statement of the evaluated set) | research.md Score sheet (10 rows); draft-7 lines 88 and 304 to 306 | n/a | R1 |
| C4 | "Every assistant we scored passed the same checks: …" | VERIFIED | research.md Methodology: "Ten candidates met all seven criteria; they are the ten items." The unscored cards (HuggingChat, Kimi) say "couldn't be scored", and Notion AI, Qwen Chat and Claude Code carry no score | n/a | Accurate. Drops the count without implying anything false |
| C5 | "We rank the 7 with the highest editorial scores." | VERIFIED | Score sheet: #7 Duck.ai 8.30, #8 Meta AI 8.05 | n/a | Accurate |
| C6 | "Coding and automation tools are out of scope; our [top AI tools list] covers coding tools." | VERIFIED | Inclusion criterion 6. /ai-tools/ final.md ranks Cursor and Claude Code; ai-tools/draft-7.md ranks Cursor #6 and has Claude Code, GitHub Copilot and Replit cards | n/a | True for both the live and the trimmed /ai-tools/. It does not say automation tools are ranked there (n8n is a card in ai-tools/draft-7) |
| C7 | "Four criteria follow the same rules as our [top AI tools list] … Claude, Gemini and Perplexity score the same on both pages (9.5, 9.4 and 9.2). Microsoft Copilot scores 9.5 here and 8.7 there" | VERIFIED | ai-tools/draft-7.md table: Claude 9.5, Gemini 9.4, Perplexity 9.2, Microsoft 365 Copilot 8.7, all in its top 7 | n/a | Only the anchor changed ("top 10" → "top"). Still accurate after the sibling trim |
| C8 | "The admin criterion pulls down the four tools with no business plan for the assistant: Duck.ai ranks #7, and Meta AI, DeepSeek and Brave Leo miss the top 7 (their scores are under Also considered)." | VERIFIED | Score sheet, admin column: Duck.ai 6, Meta AI 4, DeepSeek 4, Brave Leo 6. Criterion 5 rows: no business plan for any of the four | n/a | Same meaning as final.md's "places 7 to 10", with the new ranks. The cards do show the three scores |
| C9 | Meta AI card: "A free app for individuals, and its App Store listing describes all six ChatGPT jobs. It scored 8.1, held back by admin and data controls: we found no business plan, SSO or no-training statement, and Meta uses your interactions with AI to personalize content and ads." | VERIFIED | L70 (all six jobs, Free); L71 ("Meta AI will still be free for everyday use"); L72 ("your interactions with AI at Meta to personalize the content and ads you see"); criterion 5 row; Score sheet 8.05 → 8.1 | n/a | "Held back by admin" holds: admin 4 is its largest loss (1.2 points), and admin is what separates it from Duck.ai (6 vs 4). Both links were in final.md |
| C10 | DeepSeek card: "A free chat app with Search and DeepThink modes … and no paid chat plan that we could find. It scored 7.8: we found no voice conversation, data analysis or business plan, and its privacy policy says DeepSeek stores personal data in the People's Republic of China and lists model training among its purposes." | VERIFIED | L80 ("DeepThink", "Search"); L81 (Free); L82 ("we directly collect, process and store your Personal Data in People's Republic of China", "to train and improve our technology, such as our machine learning models"); criterion 1 row (voice and data not found); Score sheet 7.75 → 7.8 | n/a | Accurate paraphrase. The opt-out right from final.md is dropped. That is acceptable for a short card: the card says nothing false about it. Both links were in final.md |
| C11 | Brave Leo card: "The assistant built into the Brave browser, free without an account; Leo Premium costs $14.99/mo as of November 2026. It scored 7.6, with four of the six ChatGPT jobs credited (voice is voice-to-text input on iOS, and Brave's Leo page doesn't mention image input) and no business plan." | VERIFIED | L100 (built into Brave, free version needs no account, voice-to-text on iOS); L101 ("$14.99/month"); criterion 1 row (4 jobs; image and voice not found); Score sheet 7.60 → 7.6 | n/a | Matches final.md's PRICING and LIMITATIONS. Both links were in final.md |
| C12 | Claude Code card: "coding tools are covered on our [top AI tools list]" | VERIFIED | As C6. In ai-tools/draft-7, Claude Code becomes a card and Cursor stays ranked | n/a | Changing "ranked" to "covered" is correct. "Ranked" next to Claude Code would be wrong after the sibling trim |
| C13 | FAQ: "Meta AI's App Store listing also describes all six in a free app, but we found no business controls for it." | VERIFIED | L70; criterion 5 row | n/a | Kept on purpose; still accurate. Meta AI is now an Also considered card on the same page |
| C14 | FAQ: "Brave's own Leo page advises checking answers before relying on them" | VERIFIED | L100: "We recommend double-checking any Leo responses for accuracy." | n/a | Kept on purpose; still accurate |
| C15 | "Where parts of a vendor's site didn't load for us (Grok, Meta AI and DeepSeek), we used the vendor's own App Store listing for features." | VERIFIED | research.md Methodology "What was and was not done"; Gaps item 3 | n/a | Still a true account of the method, and it still applies to the Meta AI and DeepSeek scores shown in the cards |
| C16 | Price note: "from each vendor's pricing page, help center or App Store listing" | VERIFIED | Review #5 still cites Grok's iOS listing for SuperGrok tiers ($10 to $300) | n/a | No table price now comes from an App Store listing, but the note's "or" list is still true of the prices on the page. Keep it, as update-7 item 7 says |
| C17 | Counts: "All 7 at a glance", "The 7 tools, reviewed", "Reviewed, but not in the top 7", sidebar label, `item_count: 7`, 7 jump-list entries, 7 table rows, 7 reviews | VERIFIED | grep: no "10 tools", "Ten ", "top 10", "10 at a glance" or "places 7 to 10" left. The remaining "10"s are rubric values, "/10" scores, "$10", "10 minutes", "10 files", "10 seats" and a URL path | n/a | All agree on 7 |

Unchanged-content check (scripted, draft-7 vs final.md):
- **URLs:** none added. The four removed URLs (meta.ai, the Meta One newsroom post, the DeepSeek App Store listing, the DeepSeek API pricing page) were only in the deleted reviews and table rows.
- **Prices:** no $ or € figure appears in draft-7 that is not in final.md.
- **Scores:** the 7 ranked scores, all 7 SCORE BREAKDOWN lines and the card scores 8.1, 7.8 and 7.6 match final.md and the score sheet.
- **Pending links:** the only one removed is `/chatgpt-vs-deepseek/`, because DeepSeek is no longer a list item.
- **Reviews #1 to #7, short answer, quick picks, How to choose, FAQ and footer:** no diff hunks, so they are verbatim.

## Audit results

- 3 Source quality: ✓ No new sources. The cards reuse official vendor links already verified in final.md.
- 4 Product claims: ✓ The three cards restate verified final.md text without making it stronger (C9 to C11).
- 5 Competitor claims: ✓ No new comparative claims. "Held back by admin and data controls" is backed by the score sheet.
- 6 Technical accuracy: ✓ Unchanged.
- 7 Outdated information: ✓ Prices still carry "as of November 2026" or the table's "checked Nov 14, 2026" note.
- 8 E-E-A-T: ✓ 8/10, carried over. The method stays transparent: the page now says ten tools were scored and seven ranked, once R1 fixes the heading.
- 9 Search intent: ✓ Still a ranked list of ChatGPT-like assistants with the answer first. The Meta AI and DeepSeek cards keep coverage of two common SERP picks.
- 10 SEO: ✓ The H1, title and meta (155 characters) say 7. The seo_title has no number. The slug is unchanged. There is one H1.
- 11 AEO: ✓ The short answer, quick picks and FAQ are unchanged and name only ranked tools, apart from the two FAQ sentences kept on purpose (C13, C14).
- 12 GEO: ⚠ R1. "Seven assistants … one rubric" would be extracted as the size of the evaluated set. Fixed by R1.
- 13 Entities: ✓ Meta AI, DeepSeek, Brave Leo, Leo Premium and Duck.ai are named consistently with final.md.
- 14 Fluff: ✓ The new sentences carry facts (scores, reasons, prices).
- 15 Directness: ✓ Each card gives its score and reason in two sentences.
- 16 Human writing: ✓ No forbidden phrasing was introduced.
- 17 Repetition: ✓ The cards do not repeat the admin paragraph's wording. Line 88 points readers to them instead of repeating them.
- 18 Listicle / page structure (page-structures.md section 1):
  - ✓ Section order 1.1 to 1.10 is intact.
  - ✓ The H1 number matches the 7 items, which meets the new N ≤ 7 rule.
  - ✓ The table has the stated columns plus the accepted SSO column (brief Human input 7), and the price note is present.
  - ✓ There are 7 review blocks in rank order, each with every field and a SHOW MORE section.
  - ✓ Also considered has 8 cards (template range 6 to 8).
  - ✓ The sidebar and jump list show 7.
  - ✓ The section 1.7 heading adaptation is still noted in an HTML comment.
  - ⚠ The three new cards are two sentences each, longer than the template's "one line on why it missed the list". This is accepted because update-7 item 2 allows one or two sentences.
  - ✓ Section 5 checklist: H1 matches items, prices are dated, there are no test claims, and the trust line and How we evaluated link are present.
  - Dropping the Gemini Notebook card is accepted: it is a feature of #3 Gemini, not a separate option.
- 19 Introduction: ✓ Only the count changed.
- 20 Conclusion: ✓ None (as before).
- 21 FAQ: ✓ Unchanged. Both sentences kept on purpose are accurate (C13, C14).
- 22 Links: ✓ All links in draft-7 are in final.md, which was checked in audit-2 and audit-final today. The /ai-tools/ anchors no longer say "top 10" and are accurate for both versions of that page (C6, C7, C12).

## Previous instructions check

audit-final had no R-instructions. Its non-blocking N1 (the "22 min read" byline) was applied in final.md. For this version it is replaced by the recount: 19 min now, or 20 min with R1's primary wording.

Lead notes. These are non-blocking and need no re-audit.
- **N1. Publish files are stale.** Rebuild `page-head.html`, `page-content.mjs` and the JSON-LD in `publish-kit.md` from draft-7 after R1:
  - `headline`, `name` and `description` should say "The 7 best…".
  - The ItemList needs `numberOfItems: 7` and 7 elements in rank order, ending at Duck.ai.
  - The publish-kit internal-link table should use the anchor "top AI tools list".
  - FAQPage text is unchanged, so it needs no edit.
  - The byline or read time should match R1.
- **N2.** Frontmatter `audit:` still points to audit-2.md. After R1, point it to `tech-listicle-team/articles/ai-tools-like-chatgpt/audit-7.md`.
- **N3. research.md housekeeping.** The Inputs `item_count: 10`, the internal-link anchor "top 10 AI tools list", the `/chatgpt-vs-deepseek/` row and Gaps 10 still describe the 10-tool version. This affects no published claim.
- **N4. Cross-page consistency.** `../ai-tools/draft-7.md` line 66 uses the same pattern: "Seven tools, one rubric, every claim sourced." Its Also considered cards also show rubric scores (8.1, 7.9, 7.7, 7.3). For the same reason as R1, that page's auditor may want `## Seven ranked tools, one rubric, every claim sourced.` Check that page's read-time threshold first.

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
