# Format log

Source: `draft.md` (revision 2). Audit: `audit-3.md` (VERDICT: PASS). Output: `final.md`. Date: 2026-11-14.

## Changes by type

**Structure (audit-2 R9 flags carried in audit-3)**
- **Structure notes:** removed the 3 `[STRUCTURE NOTE: ...]` lines from the reader-facing text (draft.md lines 50, 277 and 328). The structure choices stay as they were:
  - `// HOW WE EVALUATED` with no terminal block
  - the heading "Reviewed, but not in the top 10"
  - the CTA wording "against the same rubric"
  
  Each rationale now sits in an HTML builder comment that does not render: the existing 1.3 comment was extended, and new comments sit above 1.7 and above the CTA.
- **Sidebar:** the `ON THIS PAGE` list (with "How we evaluated") and the `JUMP TO TOOL` order are in the frontmatter as `sidebar_on_this_page` and `jump_to_tool`. The jump order is ChatGPT, Claude, Gemini, Perplexity, Microsoft 365 Copilot, Cursor, Hugging Face, GitHub Copilot, n8n, Claude Code. The `<a id="how-we-evaluated"></a>` anchor is kept.
- **Show more:** all 10 review trailing details are wrapped in `<!-- SHOW MORE -->` and `<!-- /SHOW MORE -->`, with a note in the 1.6 comment.
- **Empty filter state:** the line "Empty filter state: "No tools match this filter."" became an HTML template comment. The text is the same and only shows when a filter matches nothing.
- **Paragraph splits inside Show more:** the wording and sentence order are unchanged. Splits are only at topic boundaries, or where a paragraph went over the 4-sentence limit in content.md.

  | Review | Before | After |
  |---|---|---|
  | Hugging Face | 1 paragraph, 5 sentences | 3 paragraphs: 1, 3 and 1 sentences |
  | GitHub Copilot | 1 paragraph, 6 sentences after F2 | 3 paragraphs: 2, 3 and 1 sentences |
  | Perplexity | 1 paragraph, 4 sentences | 2 paragraphs: 2 and 2 sentences |
  | n8n | 1 paragraph, 4 sentences | 2 paragraphs: 2 and 2 sentences |
  | Claude Code | 1 paragraph, 4 sentences | 2 paragraphs: 1 and 3 sentences |

  Cursor (4 sentences) stays as one paragraph, because its third sentence starts with "Its docs" and needs the sentence before it. ChatGPT, Claude, Gemini and Microsoft 365 Copilot are unchanged.

**Headings:** no changes. There is one H1. The H2 wording follows page-structures.md section 1, tool names stay H2 as section 1.6 requires, and no H3 is needed. FAQ questions stay bold for the accordion. The primary keyword is still in the H1 and the first sentence.

**Tables:** none added. I considered turning How to choose step 4 (the 10-seat costs) into a table and left it alone. Every phrase in it carries a price, hedge or date, and page-structures.md 1.8 fixes the step format. audit-3 check 15 marks this as non-blocking.

**Trimmed sentences:** 0. The audit's non-blocking notes flag no filler. The only directness note is step 4, covered above.

**Banned language:** 0 replacements. I scanned for the content.md section 5 list plus the filler hedges in section 3 and got 1 hit: "tailor", inside the verbatim GitHub quote ("...that you tailor to particular tasks and workflows"). It stays. There are 0 em dashes and 0 en dashes.

**Entity consistency:** checked, with no changes needed.
- Every product and company name matches its official form.
- n8n stays lowercase, including at the start of a sentence, which is how n8n styles it.
- "GitHub" appears only as "GitHub Copilot" or in the quoted Copilot data statement.
- The compliance spellings ("SOC2 Type 2", "SOC 2 Type 2", "SOC 2 Type II") follow each vendor's own page. Two of the three are verbatim quotes.

**Bold:** unchanged.

**Frontmatter:** rebuilt to the formatter spec.
- Added: `last_updated: 2026-11-14`, `audit`, `author`, `sidebar_on_this_page` and `jump_to_tool`. `secondary_keywords` is now a YAML list.
- Removed draft-only fields: `revision`, `search_intent` and `target_audience`.
- Unchanged: `title`, `seo_title`, `meta_description`, `slug`, `url` and `primary_keyword`.

**Word count:** the writer's estimate of 4,270 is now a counted 4,735.
- **What counts:** all visible body text, including tables, labels, eyebrows and tool initials.
- **What is excluded:** the frontmatter, HTML comments, link URLs, `[LINK PENDING]` markers, screenshot markers and the anchor tag.
- **Method:** a ripgrep regex count over final.md, with a word defined as a run starting with a letter, digit, $ or €. The file has 5,032 matches in total. Subtracting 127 in the frontmatter and 170 excluded items leaves 4,735.

**Read time:** "18 min read" is unchanged. That works out to about 263 words per minute at 4,735 words. It is not a product claim, and the publish kit flags it in case the template derives read time from `word_count`.

**Kept by instruction:** the brief's Human input decisions all stand:
- the 12 `[LINK PENDING]` markers and 10 screenshot markers
- the house byline and author box
- the docs-based "How we evaluated" and the editorial-score labels
- no /how-we-test/ link
- the commission disclosure and the no-vendor-review statement

**Verification:** I regex-matched 57 claim-dense lines and sentences against both draft.md and final.md, and each matched in both files:
- all 10 PRICING fields and all 10 comparison table rows
- the 8 also-considered cards
- the summaries, limitations and FAQ lines

F1, F2 and F3 were each checked present in final.md. The old n8n URL and the old Copilot wording are absent.

## Claim-bearing changes

| Location | Before | After | Why |
|---|---|---|---|
| n8n review, Show more, paragraph 1, sentence 2 (final.md line 315) | according to [n8n's privacy docs](https://docs.n8n.io/privacy-and-security/privacy/). | according to [n8n's privacy docs](https://docs.n8n.io/privacy-and-security). | audit-3 F1. The old URL redirects twice (302, then 307). The new URL is the final page, returns 200, is its own canonical and contains the quoted sentence. The anchor text and the claim are unchanged. |
| GitHub Copilot review, Show more, paragraph 2 (final.md line 292) | Copilot Business can be managed through an enterprise account, with users provisioned from your identity provider through SCIM and optional SAML single sign-on ([GitHub Copilot docs](https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business)), and admins can review events in the [audit log](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs), which keeps the last 180 days. | Copilot Business can be managed through an enterprise account: with managed users, you provision accounts from your identity provider through SCIM and people sign in with single sign-on; with personal accounts, SAML single sign-on is optional ([GitHub Copilot docs](https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business)). Admins can review events in the [audit log](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs), which keeps the last 180 days. | audit-3 F2 (claim C117), exact text from the audit. The old sentence merged two account setups and made SSO sound optional in the SCIM setup. Both links and the 180-day claim are unchanged. No score change. |
| How we evaluated, rubric table, "Admin and data controls" row (final.md line 83) | ... audit logs, no training on business data by default, retention controls, ... | ... audit logs, no training on business data by default (a vendor statement that business data its AI features handle is not used for training), retention controls, ... | audit-3 F3 (optional, recommended; applied as the lead directed), exact text from the audit. It makes the scope rule behind the Hugging Face and n8n credits visible (Ruling 1). No score change. |

Layout-only edits to claim-bearing paragraphs, with no wording change, are listed under "Paragraph splits" above so the regression check can confirm them.

## Statement

Apart from the three audit-directed edits in the table above (F1, F2 and F3), no claims were added, removed, or altered.
