VERDICT: PASS
CYCLE: final
E-E-A-T: 8/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 9) (carried from audit-3; no change, since the regression found no claim drift)
GEMINI LAYER: SKIPPED (regression mode: only 3 claim-bearing edits changed, and each was checked directly against its primary source; no Gemini call was made and no Gemini output was used)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 5 (VERIFIED 4, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

Audit date: 2026-11-14. Regression mode: `final.md` compared with `draft.md`, which passed in `audit-3.md`.

**Method.**
- I ran `diff draft.md final.md` in Bash and read every hunk.
- I then removed the frontmatter, HTML comments, the 3 `[STRUCTURE NOTE]` lines and the old "Empty filter state" line from both files, and collapsed whitespace.
- I applied F1, F2 and F3 to the draft body exactly as audit-3 wrote them. The result is **byte-identical** to the final body. So the only reader-facing wording changes are the three logged edits. The paragraph splits and Show more markers change layout only: no word, sentence order, number or link moved.

**Field-by-field checks (draft body vs final body):**
- **Numbers, prices, dates:** the multisets of every number, price, percentage and date are identical in both bodies, with nothing added or removed.
- **Links:** 114 link occurrences and 62 unique URLs in each file. The only URL difference is F1 (old n8n URL out, new n8n URL in).
- **Product names:** no product or company name changed.
- **Hedges:** the only hedge change is F2, which narrows "optional" to the personal-account setup. It is verified below.
- **Markers:** 12 `[LINK PENDING]` and 10 screenshot markers in both files. 0 em or en dashes. 1 H1.

## Blocking issues

None.

## Revision instructions

None. No claim drifted between the passing draft and final.md.

Non-blocking notes for the lead (no re-audit needed):
- **N1 (publish-kit.md, line 180):** the kit says the JSON-LD "was checked by hand, not by a parser". That is now out of date: the block parses with Python `json.loads` (results below). Update the line if you want the kit to be accurate. Before publishing, the `{{canonical_url}}`, `{{site_url}}`, `{{publisher_logo_url}}` and `{{date_published}}` placeholders still have to be replaced. They are valid JSON strings but not valid URLs or dates. Re-run the parser and the Rich Results Test after filling them.
- **N2 (research.md, C140 and line 142):** both still cite the old redirecting URL `https://docs.n8n.io/privacy-and-security/privacy/`. research.md is internal and not published, so this has no effect on the page. Update it at the next refresh so the claim trail matches final.md.
- **N3 (build):** final.md now holds the builder notes as HTML comments (1.3, 1.6, 1.7, the submit CTA and the empty filter state) plus 20 `SHOW MORE` markers. None of them render. If the build pipeline passes HTML comments through to the page source, they will be visible there, though not on the page or in search snippets. Strip them at build if you want clean source. This affects no claim.

## Needs human input

None new. These items carried from audit-3 are still open and non-blocking:
- homepage screenshots with real capture dates
- the submit page URL
- an optional named author with credentials to replace the house byline

## Claim table

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| RF1 (F1, audit-3 C120) | "Workflow context that n8n sends to its AI Assistant "is not used to train the AI services' models", according to [n8n's privacy docs](https://docs.n8n.io/privacy-and-security)." | VERIFIED | https://docs.n8n.io/privacy-and-security: curl (browser UA) gives first hop 200, 0 redirects, title "Privacy \| Privacy and security \| n8n Docs", `<link rel="canonical" href="https://docs.n8n.io/privacy-and-security"/>`, and the page contains "This data is not used to train the AI services' models." The old URL still takes 2 redirects to this page | n/a (not run) | F1 applied exactly as instructed. The anchor text and claim wording are unchanged |
| RF2 (F2, audit-3 C117) | "with managed users, you provision accounts from your identity provider through SCIM and people sign in with single sign-on" | VERIFIED | https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business (200, no redirect, title "About enterprise accounts for Copilot Business - GitHub Docs"). In "Enterprise Managed Users": "You'll add users to the enterprise by provisioning managed user accounts from an identity provider (IdP) using SCIM" and "they can use single sign-on to authenticate to their GitHub account" | n/a (not run) | Matches the source. Text is identical to audit-3 F2 |
| RF3 (F2, audit-3 C117) | "with personal accounts, SAML single sign-on is optional" | VERIFIED | Same page, "Personal accounts": "Optionally, you can configure SAML single sign-on (SSO)" | n/a (not run) | Matches the source. The merged-setup error from audit-2 wording is gone |
| RF4 (F2, unchanged fact, new sentence) | "Admins can review events in the [audit log](...review-audit-logs), which keeps the last 180 days." | VERIFIED | https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs (200, no redirect): "The audit log retains events for the last 180 days." | n/a (not run) | Wording is unchanged apart from the sentence split from F2 |
| RF5 (F3, rubric) | "no training on business data by default (a vendor statement that business data its AI features handle is not used for training)" | OPINION (methodology definition) | Consistent with the research.md rubric scope note (line 91) and with every no-training credit in the element table: Hugging Face Inference Providers (C144), n8n AI Assistant (C140), and the broader statements for the other 8 tools | n/a (not run) | Text is identical to audit-3 F3. Every tool keeps its credit under the stated definition, so no score or rank changes. The 10 scores in final.md match the audit-3 score sheet |

## Audit results

Scope: regression only. Every area below was assessed against the passing draft. Apart from F1 to F3, the reader-facing text is byte-identical (see Method).

- 3 Source quality: ✓ F1 now points to the canonical primary page with no redirect. F2's sources are unchanged primary GitHub docs.
- 4 Product claims: ✓ F2 now states GitHub's two account setups correctly (RF2, RF3). No other product statement changed.
- 5 Competitor claims: ✓ Unchanged.
- 6 Technical accuracy: ✓ The SCIM/SSO scoping (audit-3 ⚠) is resolved by F2.
- 7 Outdated info: ✓ No date, price or version changed. `last_updated: 2026-11-14` matches "prices checked Nov 14, 2026".
- 8 E-E-A-T: ✓ 8/10 carried. F3 makes the scoring rule more transparent, which helps Trust but is not enough to raise the score.
- 9 Search intent: ✓ Unchanged.
- 10 SEO: ✓ The title, seo_title, meta_description, slug, url and primary_keyword are identical to the draft. There is 1 H1, and the H2s are unchanged.
- 11 AEO: ✓ The short answer and FAQ are unchanged.
- 12 GEO: ✓ The paragraph splits break only at sentence ends, and no split leaves a dangling pronoun that was not already there (the Claude Code Show more opened with "It scores lowest" in the draft too).
- 13 Entities: ✓ Unchanged. F2 names no other GitHub product.
- 14 Fluff: ✓ Nothing was added except F2/F3 text and HTML comments, which do not render.
- 15 Directness: ✓ F2 is two sentences instead of one long one.
- 16 Human writing: ✓ No new AI-style phrasing. 0 em or en dashes.
- 17 Repetition: ✓ Unchanged.
- 18 Listicle: ✓ Rank order, scores, comparison table and also-considered cards are unchanged. The `jump_to_tool` order matches the rank order.
- 19 Introduction: ✓ Unchanged.
- 20 Conclusion/CTA: ✓ The CTA wording is unchanged. The structure note became an HTML comment above it.
- 21 FAQ: ✓ Unchanged. The JSON-LD FAQPage text matches the visible FAQ word for word (see below).
- 22 Links: ✓ The F1 URL returns 200 with 0 redirects. The F2 URLs return 200 with 0 redirects. No other link changed.
- Metadata: ✓ `word_count: 4735` reproduces exactly with the formatter's stated method:
  - excluded: frontmatter, HTML comments, link URLs, `[LINK PENDING]` markers, screenshot markers and the anchor tag
  - counted: runs starting with a letter, digit, $ or €
  
  "18 min read" is unchanged. `author: TheDevEdit Editorial Team` matches brief Human input 5.

**JSON-LD (publish-kit.md):**
- **Parse:** 1 `json` block found. It parsed successfully with `python -I -c` and `json.loads`.
  - `@graph` holds the types Article, ItemList and FAQPage.
- **Article:** `headline` equals the H1, and `description` equals the final.md `meta_description` exactly.
- **ItemList:** `numberOfItems: 10` with 10 elements at positions 1 to 10, in the article's rank order (ChatGPT, Claude, Gemini, Perplexity, Microsoft 365 Copilot, Cursor, Hugging Face, GitHub Copilot, n8n, Claude Code).
- **FAQPage:** 5 questions. Each question and answer text appears verbatim in the visible final.md FAQ, after removing link markup and pending markers.
- **Placeholders:** still unfilled (N1).

## Previous instructions check

| Instruction (audit-3) | Status | Note |
|---|---|---|
| F1: n8n privacy link URL | fixed | Exact URL swap. The anchor and claim are unchanged. Logged in format-log.md |
| F2: Copilot SSO/SCIM precision | fixed | Text is character-identical to audit-3's replacement. Logged |
| F3 (optional): rubric no-training definition | fixed (applied) | Text is character-identical to audit-3. Logged. No score change |
| Remove 3 `[STRUCTURE NOTE]` lines | fixed | All 3 removed. The rationale moved to non-rendering HTML comments |
| Sidebar "How we evaluated" plus the `#how-we-evaluated` anchor | fixed | It is in `sidebar_on_this_page`. The anchor is kept at final.md line 65 |
| Trailing paragraphs in Show more | fixed | 10 opening and 10 closing `SHOW MORE` markers |
| JUMP TO TOOL order | fixed | It is in the `jump_to_tool` frontmatter and matches the rank order |
| Recount `word_count` | fixed | 4,735, which I reproduced independently |
| Keep `[LINK PENDING]` and screenshot markers | fixed | 12 and 10, the same counts as the draft |
| content.js ratings | carried to build | publish-kit.md lists all 10 scores, and they match the audit-3 sheet |

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
