VERDICT: REVISE
CYCLE: restyle
E-E-A-T: 7/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 7). Goes back to 8/10 (Trust 9) once R1 to R6 are applied.
GEMINI LAYER: SKIPPED (lead instruction: Gemini quota is 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 122 (VERIFIED 119, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 2, UNVERIFIABLE 1, OPINION 0, MARKETING_CLAIM 0)

Audit date: 2026-11-15. Delta audit of diff-restyle.txt (final-pre-restyle.md to final.md). Every added or changed line was checked against the cache in tech-listicle-team/cache/. There were 3 new fetches: a GitHub changelog post, GitHub's compliance-reports doc and aistudio.google.com/docs/pricing. Unchanged lines keep their audit-2 and audit-3 status. The build (build-tools-page.mjs, layout of 2026-11-15) does not render How we evaluated. So its caveat, "A missing element means we did not find it in the vendor's pages, not that the product lacks it", is not on the page. Every "we found no" line now has to carry its own hedge.

## Blocking issues

1. **GitHub Copilot, CONS: "We found no Copilot certification or retention setting for individuals."** CONTRADICTED. The restyle dropped the old hedge, "Copilot-specific ... on the pages we could read". It was needed because the Copilot trust page rendered only a heading (research AT-C126, AT-C153). GitHub's own changelog says: "our most recent SOC reports (1, 2, and 3) are available now and include GitHub Enterprise Cloud for github.com ... as well as Copilot Business and Enterprise. These reports are applicable for the 6-month period April 1, 2024 to September 30, 2024" (https://github.blog/changelog/2024-12-06-the-latest-github-and-github-copilot-soc-reports-are-now-available/, dated Dec 6, 2024). Fix: R1.
2. **Perplexity, WHY WE PICKED IT: "Its free caps are published as numbers"**. CONTRADICTED by the same review's FREE PLAN line ("Web answers: listed as 'Limited', with no published number") and by the pricing page (cache cfd3aa64c6d8408a.txt: "Get answers from the web Limited", "File uploads Limited"). Only Pro Search and Research have numbers (score sheet: Pro Searches "3/day", Research "1/month", F61). Fix: R2.
3. **Gemini, INTEGRATIONS: "... Dropbox, Airtable and Linear ([Connected Apps])."** The cut detail now misleads. The pre-restyle page said these three are US-only, English-only and 18+. The new line names them with no limits, so a reader outside the US would expect them to work. The Connected Apps table (cache 38f6542d385d8d7f.txt) says, for each of Dropbox, Airtable and Linear: "Account type: Personal Google Account only Ages: 18 or over Location: US only Language: English only". Fix: R3.

## Revision instructions

Apply each as an exact find → replace in final.md. Each find string occurs exactly once (checked with grep -F).

**R1 (claim, blocking): GitHub Copilot, CONS, 2nd bullet**
- Find: `  - We found no Copilot certification or retention setting for individuals.`
- Replace: `  - We found no certification that covers Copilot Free, and no retention setting for individual users.`
- Source: the GitHub changelog above names only Copilot Business and Enterprise. GitHub's current doc on compliance reports (https://docs.github.com/en/enterprise-cloud@latest/admin/overview/accessing-compliance-reports-for-your-enterprise) lists SOC 1 and SOC 2 Type 2 and ISO/IEC 27001:2022 without naming Copilot.
- Also add a research.md row (R10) with the changelog quote above. In the AT-C126/AT-C153 note, add: "Dec 2024 SOC reports cover Copilot Business and Enterprise only."
- Ruling: the score stays the same (data controls 6). The rubric counts elements "for free users", and the only Copilot attestation we found names only Business and Enterprise and covers a 2024 period. No score, rank or SCORE BREAKDOWN line changes.

**R2 (claim, blocking): Perplexity, WHY WE PICKED IT, 2nd sentence**
- Find: `Its free caps [are published as numbers](https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you), which lifts free allowance to 8.`
- Replace: `Its Pro Search and Research caps [are published as numbers](https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you), which lifts free allowance to 8.`
- Source: F61. The rubric gives 8 for "at least one free allowance published as a number".

**R3 (claim, blocking): Gemini, INTEGRATIONS**
- Find: `- **INTEGRATIONS:** Integrations include Gmail, Google Drive, Google Calendar, WhatsApp, Spotify, Dropbox, Airtable and Linear ([Connected Apps](https://support.google.com/gemini/table/17434654?hl=en)).`
- Replace: `- **INTEGRATIONS:** Integrations include Gmail, Google Drive, Google Calendar, WhatsApp, Spotify, Dropbox, Airtable and Linear ([Connected Apps](https://support.google.com/gemini/table/17434654?hl=en)); Dropbox, Airtable and Linear are US-only, English-only and for personal accounts.`
- Source: the Connected Apps table, rows quoted in blocking issue 3. This is one sentence of about 32 words, within the 45-word cap.

**R4 (claim): Perplexity, PROS, 3rd bullet**
- Find: `  - Every plan, up to [Enterprise Max at $325/seat/mo](https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack), has a published price.`
- Replace: `  - Even [Enterprise Max has a published price](https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack): $325/seat/mo.`
- Why: UNVERIFIABLE as written. The cited page lists four paid plans under "Our plans start at", but the help center also has a separate Education Pro plan that was not checked, so "every plan" goes beyond the source. The source line is "Enterprise Max : $325/month or $3,250/year per seat".

**R5 (claim): ChatGPT, STANDOUT FEATURES, Temporary Chat**
- Find: `  - **Temporary Chat:** OpenAI says these chats ["are not used to improve OpenAI models"](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).`
- Replace: `  - **Temporary Chat:** OpenAI says these chats ["are not used to improve OpenAI models"](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) but "may be retained for up to 30 days for safety purposes."`
- Why: a feature named "Temporary" and billed as a privacy standout reads as "not kept". The 30-day retention was verified (F08), and the quote is in cache e48642ad26429112.txt.

**R6 (claim): n8n, CONS, 1st bullet**
- Find: `  - Only the owner and creator [can access workflows and credentials](https://docs.n8n.io/deploy/host-n8n/community-edition-features).`
- Replace: `  - Only the instance owner and the user who created them [can access workflows and credentials](https://docs.n8n.io/deploy/host-n8n/community-edition-features).`
- Source: "Only the instance owner and the user who creates them can access workflows and credentials" (cache f3c89aaab0714154.txt). "The owner and creator" can read as one person.

**R7 (copy): ChatGPT, WHY WE PICKED IT, 1st sentence**
- Find: `It is the only tool here with full marks for free-plan features, free allowance and upgrade cost.`
- Replace: `It is the only tool here with full marks on all three of free-plan features, free allowance and upgrade cost.`
- Why: as written, it can be read as "the only 10 on features", but Copilot and Cursor also score 10 there, and Copilot's own WHY line says so.

**R8 (copy): Ollama, STANDOUT FEATURES, Terminal launch**
- Find: `  - **Terminal launch:** you can ["launch a coding agent from your terminal"](https://docs.ollama.com/) with open models.`
- Replace: `  - **Terminal launch:** you can ["launch a coding agent from your terminal"](https://docs.ollama.com/), such as Claude Code, with open models.`
- Why: CONS says "We found no agent mode of Ollama's own", and the standout bullet currently seems to contradict it. The integrations page says "Run ollama launch in a terminal to choose a coding agent. Claude Code ..." (cache 065004aea7d26701.txt).

## Needs human input

None for this pass. Optional, for the lead and not blocking: Gemini gets data-controls credit from Workspace certifications. If business-plan attestations should count for every tool, Copilot's data controls would go to 7 and its total to 8.85. It would stay #4, behind Ollama on the data-controls tie-break. Cursor's line "edges it on data controls" would then be false. Decide this in a full re-score, not in a restyle.

## Claim table

Counts are in the header. Rows below are for claims that are not VERIFIED or that carry a fix.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| RS-GC1 | "We found no Copilot certification or retention setting for individuals." | CONTRADICTED | https://github.blog/changelog/2024-12-06-the-latest-github-and-github-copilot-soc-reports-are-now-available/ | skipped | R1; score unchanged (ruling) |
| RS-PX1 | "Its free caps are published as numbers" | CONTRADICTED | https://www.perplexity.ai/hub/pricing (web answers, file uploads "Limited") | skipped | R2 |
| RS-PX2 | "Every plan, up to Enterprise Max at $325/seat/mo, has a published price." | UNVERIFIABLE | https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack | skipped | R4 |
| RS-GE1 | Gemini INTEGRATIONS: Dropbox, Airtable, Linear | VERIFIED (names); the restriction was cut | https://support.google.com/gemini/table/17434654?hl=en | skipped | R3 |
| RS-CG1 | Temporary Chat "are not used to improve OpenAI models" | VERIFIED; the 30-day caveat was cut | https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt | skipped | R5 |
| RS-N1 | "Only the owner and creator can access workflows and credentials." | VERIFIED; wording is imprecise | https://docs.n8n.io/deploy/host-n8n/community-edition-features | skipped | R6 |

Hand checks the lead asked for:
- Ollama, "Your prompts are never stored or trained on.": VERIFIED. It is in the cached homepage text (c26acaa5de579f63.txt, next to "Run open models with zero data retention").
- AI Studio, "used to improve our products.": VERIFIED. WebFetch of aistudio.google.com/docs/pricing shows the Free card text "Content used to improve our products". This line is unchanged and sits in Also considered, which the build does not render.

Integration names: all 46 names in R01 to R07 are on the cited vendor pages in the cache, and none is on excluded-vendors.md. WhatsApp belongs to Meta, and Meta is not listed; "Cerebral Valley (Meta hackathon)" is a different entry. GitHub, JetBrains, Snowflake and Databricks appear on those same pages but are correctly left out. Copilot CLI is not named.

## Audit results

- 3 Source quality ✓ every new citation is an official vendor doc or help page. Pre-existing issue: trust.openai.com returns 403 even with a browser user agent (bot wall). Its SOC 2 claim was verified in an earlier cycle (AT-C07).
- 4 Product claims ✗ R1 (Copilot), R3 (Gemini scope), R4 and R2 (Perplexity).
- 5 Competitor claims ✓ the WHY comparisons match the score sheet (R08).
- 6 Technical ✓
- 7 Outdated ✓ no pricing changed; prices are still dated "As of Nov 2026".
- 8 E-E-A-T ⚠ Trust drops to 7 because of dropped hedges and omissions (R1, R3, R5). Docs-based framing, house byline and "reviewed, not tested" all hold.
- 9 Search intent ✓ the short answer still names the pick and the two alternatives in 44 words.
- 10 SEO ✓ tool H3s under the generated H2. No title, slug or meta change.
- 11 AEO ✓ the FAQ cuts keep each answer self-contained.
- 12 GEO ⚠ "the apps named below" (Gemini standout) only works next to the INTEGRATIONS line. Acceptable inside the card.
- 13 Entities ✓
- 14 Fluff ✓ the cuts removed repetition: the logged-out paragraph, the Cursor comparison, pending-link lines.
- 15 Directness ✓
- 16 Human writing ✓ "Integrations include ..." repeats 7 times because the 1.6 template requires it.
- 17 Repetition ✓ facts moved out of the card leads are not restated.
- 18 Listicle and structure ✓ 1.6 field order, FREE PLAN is the topic field, 7 tools, scores and ranks unchanged (lint 0 FAIL). ⚠ Perplexity's standout "Web and Mac app" is weak, and its link goes to a voice-mode page that says "Voice mode is available to Pro and Max subscribers". It is accurate, so no change is required; swap it if a stronger verified free feature is available.
- 19 Introduction ✓ the dek keeps "not hands-on tests" and the five criteria.
- 20 Conclusion ✓ none.
- 21 FAQ ✓ the Ollama disk-size warning now links docs.ollama.com/macos ("can be tens to hundreds of GB in size").
- 22 Links ✓ the 2 redirects in source-check are not in changed lines. trust.openai.com 403 as noted.
- Cut details: n8n Docker Compose ✓ the lead still says it "runs on your own server". Max and Team credit amounts ✓. Gemini "indefinite" auto-delete option ✓ not misleading as a pro. Temporary Chat ✗ fixed by R5. Gemini US-only ✗ fixed by R3.
- House rules ✓ 7 tools, no "tested" in visible copy, house byline, no em or en dashes (grep).

## Previous instructions check

Not applicable: audit-3 had no open R-instructions. R09 (Cursor X Subscription) matches audit-2 C82. The quote split is in cache 8b1d98ab68d5f2c9.txt: "is part of The X Subscription , one subscription for Grok, Cursor, and X."

## Proposed additions to content.md

- When shortening, keep the hedge on every "we found no" sentence ("on the pages we read"). The rendered tools page no longer shows the methodology caveat.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
