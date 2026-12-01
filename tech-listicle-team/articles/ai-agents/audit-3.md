VERDICT: REVISE
CYCLE: 3
E-E-A-T: 8/10 with R1 applied (Experience 4, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0; lead instruction. No Gemini call was made and no Gemini output is used)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 101 new or changed (VERIFIED 99, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 1, OPINION 1, MARKETING_CLAIM 0)

Audit date: 2026-11-14. This is a delta audit (speed mode) of diff-3.txt, revision-2.md, lint.md, source-check.md and lead-edits.md.
- Every rebuilt review field was checked for meaning against the page cache, including every new INTEGRATIONS name.
- Cycle-2 rows that were VERIFIED today were reused.
- No web fetches were needed.
- One fix is required (R1). It is mechanical, so no fourth cycle is needed: once R1 is applied word for word, the page meets the PASS standard, and a diff check of that one line is enough. R2 to R4 are optional.

## Blocking issues

1. **ChatGPT Work, STANDOUT FEATURES, "Drafts held for review".** The bullet reads: `Work "checks in when judgment or approval matters" and leaves email drafts "unsent for review."`
   - On https://chatgpt.com/work/about/, "unsent for review" appears only inside a sample prompt: "Email replies: Find the emails I need to answer. Summarize each one, draft replies, and leave them unsent for review."
   - That is an instruction the user gives. The page does not describe it as default product behavior, so the bullet turns an example into a safety feature.
   - My cycle-2 reuse table listed "drafts 'unsent for review'" as a standout feature too. That was my error, and I caught it on re-reading the source for the new bullet.
   - The score doesn't change: the approval-step credit in the score sheet rests on AG01 "approve important actions" and AG02 "checks in…".
   - Fix: R1.

## Revision instructions

**R1 (required, changes a claim).** In ChatGPT Work's STANDOUT FEATURES, replace the whole line
`  - **Drafts held for review:** Work ["checks in when judgment or approval matters"](https://chatgpt.com/work/about/) and leaves email drafts "unsent for review."`
with
`  - **Approval check-ins:** Work ["checks in when judgment or approval matters"](https://chatgpt.com/work/about/), and you can ["approve important actions"](https://learn.chatgpt.com/docs/get-started-with-work).`
- Length: 16 words, under the 20-word cap in section 1.6.
- Sources (both confirmed in the cache): chatgpt.com/work/about/ "checks in when judgment or approval matters"; learn.chatgpt.com/docs/get-started-with-work "You can follow progress, answer questions, change direction, and approve important actions."
- research.md line 230 ("email drafts left 'unsent for review' (AG02)"): change it to "AG02 sample prompt only, not a product behavior". This is housekeeping and doesn't block.

**R2 (optional, changes a claim: precision).** The source puts a risk level only on medium- and high-risk approvals. In Microsoft's STANDOUT FEATURES, replace
`  - **Risk-rated approvals:** sensitive actions get ["an approval prompt"](https://learn.microsoft.com/en-us/copilot/cowork/cowork-faq) with a risk level, and you can skip repeats for one recipient.`
with
`  - **Risk-rated approvals:** sensitive actions get ["an approval prompt"](https://learn.microsoft.com/en-us/copilot/cowork/cowork-faq), risk-rated when medium or high; repeats can be skipped per recipient.`
- Length: 19 words.
- Source: "Approvals for medium and high risk actions include a risk level indicator"; "such as only for a specific recipient".

**R3 (optional, copy only).** The current text leaves unclear which criterion "scores 4". In How we evaluated, replace
`**Plans.** Where a vendor sells a separate agent plan, we price that plan; a one-time trial isn't a free plan, and no published price scores 4. Admin elements count on any business plan with the agent.`
with
`**Plans.** Where a vendor sells a separate agent plan, we price that plan; a one-time trial isn't a free plan, and no published price scores 4 on entry access. Admin elements count on any business plan with the agent.`
This matches the v2 rubric row ("Free and entry access … 4 = no published price"), and no scores change.

**R4 (optional, changes a claim: adds verified facts).** In Claude Cowork's PRICING line, replace
`Enterprise is $20/seat/mo plus usage.`
with
`Enterprise is $20/seat/mo annually (20-seat minimum) plus usage.`
- The line goes from 25 to 28 words, under the 30-word cap.
- Source: claude.com/pricing (cache) "US$20/seat/month, billed annually, 20 seat minimum. Usage cost scales with model and task."

## Rulings on the writer's departures

1. **How we evaluated layout: accepted.** It reads cleanly.
   - Each of the 7 rule paragraphs is labelled and runs 1 to 2 sentences.
   - Every rule the scores depend on survives: scope, the R4 preview text, the R2 free-plan text, "(hosted web pages alone don't count)", "A missing element means we did not find it", and the tie-breaks.
   - These rules don't fit in 2 paragraphs without losing some of them. The lint WARN for 11 paragraphs is accepted. R3 is the only wording issue.
2. **Perplexity integrations: accepted, and my cycle-2 note was wrong.** On the what-is-computer page, Google Drive, Google Calendar, HubSpot and Asana appear only as help-center sidebar titles ("Connecting Perplexity with Asana", for example), not in the article.
   - The article body says: "Computer connects with the tools you already use, including Gmail, Outlook, GitHub, Linear, Slack, Notion, Snowflake, Databricks, and Salesforce."
   - The draft correctly uses the six allowed names from that sentence.
3. **Outlook left out of Microsoft's line: accepted.** Leaving a name out can't make the line inaccurate, and the card lead already covers email ("can send emails, schedule meetings…").

## Source-check MISSING rows (both resolved)

- **"an early beta" (zapier.com/agents): VERIFIED.** My cycle-2 curl found the FAQ answer earlier today: "Please note that because this is an early beta, we can't guarantee a response."
  - Today's cache shows the FAQ heading "What support is available during the Beta?", but not the answer text, which is inside a collapsed FAQ block.
  - The CON matches the source.
- **"ask for my confirmation through [messaging app]" (help.zapier.com …41776074420493): VERIFIED.** The cache has the full sentence, "…ask for my confirmation through [messaging app] before continuing to the next instructions.", followed by "it'll wait for you to confirm whether it should continue". The checker most likely tripped on the square brackets.

## Lint WARNs (all accepted, non-blocking)

- **INTEGRATIONS counts.** ChatGPT and Manus name 8 apps each; lint's ninth item is the link phrase. Zapier's agents page names only Slack, Google Docs and Zendesk, all in templates, and the line says how agents connect.
  - All names were checked against excluded-vendors.md: none is listed (Zendesk, Salesforce, HubSpot, Asana, Canva and Jira included).
  - Excluded names found on the same source pages (GitHub, Adobe, Snowflake, Databricks) are not used.
- **Length.** Lint counts 3,844 words; the frontmatter says 3,733. Both give 17 min read.
  - Every field is within its 1.6 cap. Cutting further would remove fields or rubric rules.
  - Optional: the lead can set `word_count` from the build count.

## Needs human input

None blocking. Carried over (non-blocking per the brief): the 7 screenshot markers and the submit-page URL.

## Claim table

Counts are in the header. Only rows that are not VERIFIED are listed.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| E1 | ChatGPT Work "leaves email drafts "unsent for review."" (as a standout feature) | UNVERIFIABLE (as product behavior: the quote is from a sample prompt) | https://chatgpt.com/work/about/ | n/a | R1 |
| E2 | FAQ 5: "pick Claude Cowork if admins must lock approval modes" | OPINION (an editorial recommendation backed by AG110's admin lock; it doesn't say ChatGPT lacks the control) | AG110 | n/a | Keep |

## Audit results

- 3 Source quality: ✓ Vendor docs, help centers and pricing pages only.
- 4 Product claims: ⚠ One ChatGPT feature bullet misreads a sample prompt (R1). Microsoft's risk-level detail is slightly broad (R2, optional). All other fields match their sources, including Manus "US$20 per seat per month … 4,000 credits", Perplexity "Consumer Pro plans do not include monthly credits", Claude "teams of 2 to 150" and Microsoft "Access is granted only through a spending policy".
- 5 Competitor claims: ✓ Factual and attributed. The Zapier conflict is stated as a CON.
- 6 Technical accuracy: ✓
- 7 Outdated information: ✓ Manus is now independent (Sept 1, 2026). "Rolled out to Max first" is phrased as past tense, which is accurate.
- 8 E-E-A-T: ⚠ 8/10 with R1 applied. Experience is capped at 4 by the docs-only method, and no experience is fabricated.
- 9 Search intent: ✓ The short answer leads, followed by the ranked list and a buyer's checklist.
- 10 SEO: ✓ The H1, slug, seo_title and meta description are unchanged. The H3 tool names are valid.
- 11 AEO: ✓ The short answer is 57 words. FAQ answers have 2 sentences and 45 words at most.
- 12 GEO: ✓ Dated, entity-named and quotable fields.
- 13 Entities: ✓ "Professional" and "Agents Pro" no longer collide. Product names are consistent.
- 14 Fluff: ✓
- 15 Directness: ✓ The dek is 38 words.
- 16 Human writing: ✓ No banned words and no em dashes (lint).
- 17 Repetition: ✓ The Perplexity free-tier fact is now in the rule, the table, FAQ 2 and one CON, each worded for its context.
- 18 Listicle and page structure: ✓ The 1.6 fields are in order for all 7 tools; departures 1 to 3 are accepted.
  - House rules: 7 tools; no excluded vendors (the user's LangChain-stack ruling has no effect, because no LangChain products appear); docs-based (the only "tested" is inside an HTML comment); house byline; robots noindex.
- 19 Introduction: ✓
- 20 Conclusion: ✓ None.
- 21 FAQ: ✓ FAQ 5 now adds new information.
- 22 Links: ✓ Per source-check, 0 broken links in the draft. trust.openai.com (403) is not linked, and both redirected URLs appear in research.md only.

## Previous instructions check

| Instruction | Status |
|---|---|
| R1 Manus status (overview, CON, AG114) | fixed (exact text) |
| R2 Perplexity free tier (table, FAQ 2, rule, CON) | fixed (exact text) |
| R3 Zapier plan name | fixed |
| R4 Preview rule and Zapier beta CON | fixed (exact text) |
| R5 1.6 fields, H3s, dek, short answer, How we evaluated, FAQ split, integrations | fixed. How we evaluated is a departure and is accepted |
| R6 Word count and claim table | fixed (word-count method differs from lint by about 3%, read time is the same) |

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
