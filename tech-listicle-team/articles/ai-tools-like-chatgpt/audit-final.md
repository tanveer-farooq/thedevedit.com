VERDICT: PASS
CYCLE: final
E-E-A-T: 8/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 9) (carried from audit-2; no change, since the regression found no claim drift)
GEMINI LAYER: SKIPPED (regression mode: only 5 claim-bearing edits changed, and each was checked directly against its primary source; no Gemini call was made and no Gemini output was used)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 5 (VERIFIED 5, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Audit date: 2026-11-14. Regression mode: `final.md` compared with `draft.md`, which passed in `audit-2.md`.

**Method.**
- I ran `diff draft.md final.md` and a word-level `git diff --no-index --word-diff`, and read every hunk.
- I then took the body (everything after the frontmatter) of both files. I applied the six logged edits to the draft body exactly as format-log.md states them: the byline, F2, F3, F4, "500MB" → "500 MB" and "U.S./E.U./U.K." → "US/EU/UK". Each "before" string occurs exactly once in draft.md.
- After collapsing whitespace, the edited draft body is **identical** to the final body. So the only reader-facing wording changes are those six edits. The 9 paragraph splits add blank lines only: no word, sentence order, number, quote or link moved.

**Field-by-field checks (draft body vs final body):**
- **Links:** 121 link targets in each file (69 unique), identical and in the same order.
- **Numbers, prices, dates:** the only number-token differences are "20" → "19" (byline), "500MB" → "500 MB", and the added "2" in "from 2 users" (F4). Every other price, date, percentage and quantity is unchanged.
- **Quotes:** the only quoted-string difference is F2's "AI tools like ChatGPT" → "AI chatbots like ChatGPT". This is a search phrase, not a vendor quote. Every vendor quote is unchanged.
- **Scores and rank:** the 10 header scores (9.5, 9.5, 9.4, 9.2, 9.1, 8.5, 8.3, 8.1, 7.8, 7.6), the 10 rank labels, the 10 SCORE BREAKDOWN lines, the 10 comparison-table rows and the `jump_to_tool` order are unchanged.
- **Product names and hedges:** none changed. F3 narrows "any" to "your own ... if it is reachable over the public internet". F4 adds a seat minimum. Both are verified below.
- **Markers:** 14 `[LINK PENDING]` markers, 10 screenshot markers, 32 HTML comments, 10/10 SHOW MORE pairs and 1 `how-we-evaluated` anchor, the same in both files. There are 0 em dashes, 0 en dashes and 0 exclamation marks in the text.

**Paragraph splits (9, as logged).** Each split is at a sentence end, and the final.md line numbers in format-log.md match: 89, 146, 172, 198, 224, 250, 274, 300 and 346. The sentence counts per side also match the log. No split leaves an unclear pronoun at the start of a paragraph. The new paragraphs open with "Four criteria", "Microsoft has", "Anthropic's", "For teams, Google", "For teams, Perplexity", "xAI's consumer FAQ", "The free plan lists", "The subscription" and "DeepSeek's homepage". "The free plan" and "The subscription" read correctly because each follows its tool's H2 and pricing bullet.

**Page structure (page-structures.md section 1): intact.**
- 1.1: eyebrow, H1, dek, byline and trust line with the How we evaluated link.
- 1.2: a 3-sentence short answer and 3 quick-pick cards.
- 1.3: How we evaluated (replaced per brief Human input 2, with the rubric table).
- 1.4: "All 10 at a glance" with filters, sort, compare text, the 7 template columns plus BUSINESS PLAN WITH SSO (Human input 7), a price note and the empty filter state as a comment.
- 1.5: omitted (optional).
- 1.6: "The 10 tools, reviewed", 10 blocks in rank order. Each block has a rank label, a tool-name H2, a best-for tag, a score, a Visit button, a screenshot marker, WHO IT'S FOR, STANDOUT FEATURE, PRICING, LIMITATIONS, SCORE BREAKDOWN (Human input 7, in place of the test strip) and a Show more area.
- 1.7: also considered, 6 cards, with the heading adapted.
- 1.8: "Four questions, in this order." with 4 steps.
- 1.9: "Questions people actually ask" with 5 questions.
- 1.10: author box and submit CTA.
- 1.11: `sidebar_on_this_page` and `jump_to_tool` in the frontmatter.
- Counts: 1 H1, 16 H2s (wording identical to the draft), 0 H3s.

**Word count (counted in Bash, as requested): 5,045.**
- Method, from the formatter's documented rule:
  - excluded: frontmatter, HTML comments, link URLs, `[LINK PENDING]` markers, screenshot markers and the anchor tag
  - counted: each whitespace-delimited run starting with a letter, digit, $ or €
- Run with Python `re` and, separately, with UTF-8 `grep -oP` over the stripped body. Both give **5,045**.
- Validation: the same script gives 4,737 for /ai-tools/ final.md, 5,030 for this draft.md and 4,809 for draft-v1.md. Those are the figures audit-2 reported, and the 127 frontmatter runs for /ai-tools/ match its format-log.
- A byte-locale `grep -o` (no UTF-8) gives 5,068. The extra 23 are the 23 "↗" arrows, which share a lead byte with "€". Use the UTF-8 figure.
- For reference, raw `wc -w` is 5,929 for the whole file and 5,763 for the body. Those totals include URLs, markers and comments, so they are not comparable with /ai-tools/.
- The frontmatter `word_count: 5045` is correct. The formatter derived it by adding the edits' words to 5,030 because it had no shell. The shell count confirms it.

**Read time (lead note, not a claim).**
- The live https://thedevedit.com/ai-tools/ page shows "21 min read" (curl today). 4,735 / 21 is about 225.5 words per minute.
- At that pace, 5,045 words is 22.4 min (22.42 at 225 wpm, 22.37 at 225.5 wpm). Rounded to the nearest minute, that is **22 min**. The same rounding gives /ai-tools/ its 21 (4,735 / 225 = 21.04), so "22 min read" is consistent.
- Audit-2's F1 "19 min read" came from /ai-tools/ final.md's "18 min read" (about 263 wpm), which is not the pace on the live page. The lead's 22 replaces it. See N1.

## Blocking issues

None.

## Revision instructions

None. No claim drifted between the passing draft and final.md.

Non-blocking notes for the lead (no re-audit needed):
- **N1 (final.md line 51, byline):** final.md still says "19 min read". If the published page will say "22 min read", change the byline to "TheDevEdit Editorial Team, Editorial team · 22 min read · 10 tools reviewed · prices checked Nov 14, 2026" so the source file matches the page. Then update publish-kit.md line 211, which still describes the pace as undecided. This is metadata, not a claim. Related, outside this article: /ai-tools/ final.md line 49 says "18 min read" while its live page says 21.
- **N2 (publish-kit.md JSON-LD):** the block parses with `json.loads`, and `@graph` holds Article, ItemList and FAQPage.
  - `headline` equals the H1, and `description` equals the final.md `meta_description`.
  - ItemList has 10 items in rank order.
  - All 5 FAQPage questions and answers match the visible FAQ word for word, after link markup and pending markers are removed.
  - `datePublished` is still `{{date_published}}`. Fill it before publishing, then run the Rich Results Test.
- **N3 (frontmatter):** `search_intent` and `target_audience` were removed as draft-only fields, as on /ai-tools/. Neither renders. Their values remain in draft.md and research.md.

## Needs human input

None new. These items carried from audit-2 are still open and non-blocking:
- Grok Private Chat retention: check https://x.ai/legal/faq and https://x.ai/legal/privacy-policy in a browser. If xAI confirms deletion within 30 days, Grok becomes 9.3 and moves to #4, which needs a re-run of this regression on those rows.
- homepage screenshots with real capture dates for all 10 tools
- the submit page URL
- an optional named author with credentials

## Claim table

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| RF1 (F2, audit-2 C91) | "We started from the assistants that recur in current list posts for "AI chatbots like ChatGPT" and "apps like ChatGPT", then added two privacy-focused options." (final.md line 75) | VERIFIED | research.md line 30, "Search intent and SERP notes" (2026-11-14): "ai tools like chatgpt" "returned mostly university library guides ... rather than rank tools"; "best AI chatbots like ChatGPT 2026" and "apps like ChatGPT" "returned list posts" | n/a (not run) | Text is character-identical to audit-2 F2. C91's NEEDS_SOURCE is closed |
| RF2 (F3, audit-2 C30) | "and you can add your own MCP server as a custom connector if it is reachable over the public internet" (line 241) | VERIFIED | https://docs.x.ai/grok/connectors (curl, 200, 0 redirects): "Your MCP server must be reachable over the public internet. If it is running on your local machine, you will need a tunneling service"; "bring your own custom MCP servers"; "Connectors are available to all Grok users" | n/a (not run) | Text is character-identical to audit-2 F3. The rest of the bullet and both links are unchanged. Integrations stays 9 |
| RF3 (F4) | "Team ($24.99 per user per month, from 2 users)" (line 266) | VERIFIED | https://mistral.ai/pricing/ (curl, 200, 0 redirects), raw HTML Team card: "$24.99 /user/mo" ... "$50 /mo" beside `<input type="number" ... value="2" min="2" max="100">` "Users" | n/a (not run) | Text is character-identical to audit-2 F4. The table cell "Team $24.99/user/mo" and the $249.90 10-seat figure are unchanged and still correct |
| RF4 (notation) | "Uploads go up to 500 MB per file and 20 files per chat" (line 170) | VERIFIED | https://support.claude.com/en/articles/8241126-upload-files-to-claude (curl, 200, 0 redirects): "File size: 500MB per file"; "Number of files: Up to 20 files per chat" | n/a (not run) | Unit spacing only. Not a quotation, so matching the page's "100 MB", "40 MB" and "2 GB" style is correct |
| RF5 (notation) | "The subscription is offered in the US, Canada, the EU and the UK." (line 300) | VERIFIED | https://spreadprivacy.com/pro-subscription/ (curl, 200, 0 redirects): "Subscriptions are available in the U.S., Canada, the E.U., and the U.K." | n/a (not run) | The same four regions. Not a quotation, so the abbreviation change is safe. It is now its own paragraph inside Duck.ai's Show more, directly after the Duck.ai content, so the referent is unchanged |

## Audit results

Scope: regression only. Apart from the six logged edits, the reader-facing text matches the passing draft word for word (see Method).

- 3 Source quality: ✓ All four sources behind the changed text are primary vendor pages or the research log. Each returns 200 with 0 redirects today.
- 4 Product claims: ✓ F3 and F4 make two product statements more exact. Both match the vendor's own page.
- 5 Competitor claims: ✓ Unchanged.
- 6 Technical accuracy: ✓ F3's public-reachability condition is the documented constraint for custom MCP connectors.
- 7 Outdated info: ✓ No date, price or version changed. `last_updated: 2026-11-14` matches "prices checked Nov 14, 2026".
- 8 E-E-A-T: ✓ 8/10 carried from audit-2. F2 removes the one methodology overstatement, which helps Trust but does not change the score.
- 9 Search intent: ✓ Unchanged.
- 10 SEO: ✓ `title`, `seo_title`, `meta_description`, `slug`, `url` and `primary_keyword` match the draft. `canonical` was added as https://thedevedit.com/ai-tools-like-chatgpt/, which matches `url` and the JSON-LD `@id`s. 1 H1; H2s unchanged. F2 adds the secondary keyword "AI chatbots like ChatGPT" to the body naturally.
- 11 AEO: ✓ The short answer and FAQ are unchanged.
- 12 GEO: ✓ The splits break only at sentence ends, and each new paragraph names its subject (see Method).
- 13 Entities: ✓ No product or company name changed. Unit and region notation is now consistent. The vendor-quoted "SOC 2 Type 2" (xAI) and "SOC 2 Type II" (Mistral, Anthropic) are rightly left as each vendor writes them.
- 14 Fluff: ✓ The only added text is F2, F3 and F4, and each carries a fact.
- 15 Directness: ✓ The paragraph splits keep every paragraph at 4 sentences or fewer.
- 16 Human writing: ✓ No new AI-style phrasing. 0 em or en dashes.
- 17 Repetition: ✓ Unchanged.
- 18 Listicle: ✓ The rank order, scores, comparison table, also-considered cards and `jump_to_tool` are unchanged and consistent with each other.
- 19 Introduction: ✓ Unchanged apart from the byline read time (N1).
- 20 Conclusion/CTA: ✓ Unchanged.
- 21 FAQ: ✓ Unchanged. The JSON-LD FAQPage matches it word for word (N2).
- 22 Links: ✓ 121 targets, identical to the passing draft. Audit-2 re-checked every link today. The 4 sources re-opened for this regression all return 200.
- Metadata: ✓ `word_count: 5045` is confirmed by a shell count. ⚠ The byline "19 min read" differs from the "22 min read" the published page will show (N1, non-blocking).

## Previous instructions check

| Instruction (audit-2) | Status | Note |
|---|---|---|
| F1: word count and read time | fixed, read time superseded | `word_count: 5045` is the correct figure for final.md (audit-2's 5,030 was for the draft, before F2 to F4). The byline says "19 min read" as F1 asked, but the lead's 22 at the live /ai-tools/ pace replaces it (N1) |
| F2 (required): search-results wording | fixed | Character-identical to audit-2. Logged in format-log.md |
| F3 (optional): Grok custom MCP precision | fixed (applied) | Character-identical. Logged |
| F4 (optional): Mistral Team minimum | fixed (applied) | Character-identical. Logged |
| Keep 32 HTML comments and SHOW MORE pairs | fixed | 32 comments, 10/10 pairs |
| Keep `how-we-evaluated` anchor and sidebar label | fixed | Anchor at line 67, and the label is in `sidebar_on_this_page` |
| Keep `jump_to_tool` in rank order | fixed | Matches the ranks |
| Keep `[LINK PENDING]` and screenshot markers | fixed | 14 and 10, the same as the draft |
| `search_intent` / `target_audience` "(proposed)" | resolved by removal | Lead decision (N3) |

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
