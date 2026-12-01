VERDICT: REVISE
CYCLE: 2
E-E-A-T: 8/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 8)
GEMINI LAYER: SKIPPED (lead instruction: the free-tier quota is 0, so the script was not called and no Gemini output was used)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 78 (VERIFIED 74, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 3, MARKETING_CLAIM 0)

Audit date: 2026-11-14.

**Method**
- **Previous instructions:** I diffed draft-v1.md against draft.md sentence by sentence. All four audit-1 blocking issues and R1 to R9 are applied, and every replacement is verbatim.
- **Layout pass:** I compared the sentence multisets of both files, with frontmatter, HTML comments and markers stripped. Every sentence found only in draft-v1.md maps to R1 to R7 or to the Gemini optional. Every other sentence is byte-identical and was only moved. No wording changed in the layout pass. However, three moved sentences now open a paragraph without naming their subject (R3, R4).
- **Links:** I curl'd all 63 unique URLs with a browser user agent. 62 return 200 with no redirect. trust.openai.com returns 403 (bot protection, unchanged, sibling-verified).
- **Prices:** I re-read every price today: ChatGPT, n8n, Ollama, GitHub Copilot, Gemini, Perplexity, Cursor, Claude ($17) and Zapier's free plan. All match.
- **Cursor:** I curl'd /pricing, /help/account-and-billing/pricing, /docs/agent/overview, /docs/mcp, /docs/cli/overview, /security, /help/security-and-privacy/privacy and /data-use. Every quote in the new review matches.
- **Scores:** I recomputed all 10 with Decimal, half-up rounding. They match research.md and audit-1.
- **Excluded vendors:** I scanned all 305 rows by name and domain, word-bounded. The only hits are allowed names (Cursor; GitHub Copilot with its URLs and setting name; LangChain inside n8n URL paths) and generic words ("developer", "integrate"). X, xAI and SpaceX are not on the list.
- **Word count:** I count 4,560 with the formatter method, which reproduces audit-1's 4,429 on draft-v1.md exactly. The frontmatter is correct, and 4,560 ÷ 225 = 20.3, so "20 min read" stands.
- **Reused claims:** I reused today's audit-1 verifications where the URL and quote are unchanged: C11, C33 to C36, C38 to C41 (model count), C43 to C46 and C48 to C61.

**Why REVISE**
- One methodology sentence is contradicted: the price note under the table (R1).
- One current product fact, stated first-party, is missing: Cursor's plans are now sold as The X Subscription (R2).
- The writer can fix both with one sentence each.
- The order, the scores and the other new text are verified.

## Rulings on the lead's open items

1. **R5 optional ads opt-out: still optional, and now verifiable.**
   - https://openai.com/index/testing-ads-in-chatgpt/ returns 200 to curl today. The post is dated August 11, 2026.
   - It says: "If you prefer not to see ads, you can upgrade to our Plus or Pro plans, or opt out of ads in the Free tier in exchange for fewer daily free messages."
   - Adding it does not change the score, because ads are still documented on Free. Exact text is in O1.
2. **Gemini Connected Apps note: the writer is right.** My audit-1 suggestion would have been wrong for Spotify. Per the curl'd table:
   - Dropbox, Airtable and Linear: "Ages: 18 or over", "Location: US only", "Language: English only".
   - Spotify: "Ages: 13 or over", available in all countries where the Gemini mobile app and Spotify are supported.
   - All four are "Personal Google Account only". Keep the draft's wording.
3. **Cursor and X.**
   - **Ownership:** don't state it. Third-party press reports a SpaceX acquisition of Anysphere, announced June 16, 2026, but I found no first-party ownership statement. cursor.com's footer still reads "© 2026 Anysphere, Inc." The draft names no owner, which is correct.
   - **The bundle is first-party and material.** https://cursor.com/help/account-and-billing/pricing says: "Cursor is part of The X Subscription, one subscription for Grok, Cursor, and X. New customers choose a plan on The X Subscription."
   - The $8 Plus card lists mostly Grok and X features. A reader who follows "Cursor Plus $8" in step 4 or the FAQ is buying a tier of that bundle.
   - The live sibling /ai-tools-like-chatgpt/ already names The X Subscription.
   - X, xAI and SpaceX are not excluded, so name the bundle once, in Cursor's own words (R2). Keep the X feature names (timeline ads, posting) out.
4. **Card leads: both acceptable, no change.**
   - n8n's lead is 22 words in 1 sentence, and Ollama's is 43 words in 2 sentences. Both are within 3 words of "about 25 to 40", neither is a chunky paragraph, and each states the tool's main finding.
   - The shell counts match the writer's: ChatGPT 30, n8n 22, Ollama 43, Copilot 26, Gemini 31, Cursor 29, Perplexity 39.
   - Every review paragraph has at most 2 sentences.
5. **New: Cursor data controls (c) stay uncredited (Data 7). This is a close call, recorded as sensitivity 11.**
   - https://cursor.com/data-use says that with Privacy Mode on, "Cursor maintains zero data retention (ZDR) agreements with all providers, and AI model providers will not store or train on your data."
   - That ZDR covers model providers, not Cursor's own storage, so it is none of the rubric's (c) controls (temporary or incognito chats, history off, auto-delete, pruning).
   - Privacy Mode is already credited under (b).
   - If it were credited, Cursor would score 8.65 and tie Copilot. The data tie-break (8 vs 6) would then put Cursor #4, Copilot #5 and Gemini #6, and the BEST FOR CODING pick would move to Cursor. See "Needs human input" item 3.

## Blocking issues

1. **The price note contradicts two rows.**
   - Where: "// COMPARISON TABLE", note under the table: "Entry paid plan for one person shown; annual billing where the vendor shows it."
   - Problem: two vendors show annual prices that the table doesn't use.
     - Ollama's pricing page shows "$20 / mo. or $200/yr billed annually" and "$16.67 / mo. billed annually", but the row shows "Pro $20/mo".
     - Cursor's help center says "Annual billing is $80/yr for Plus", but the row shows "Plus $8/mo".
   - Evidence: https://ollama.com/pricing ; https://cursor.com/help/account-and-billing/pricing
   - Fix: R1. No score changes: $16.67 stays in the 8 band, $6.67 in the 10 band, and Gemini's $4.99 is still the cheapest upgrade.
2. **Cursor's plan status is missing.**
   - Where: the #6 Cursor review, plus "Cursor Plus $8" in the table, How to choose step 4 and the FAQ.
   - Problem: Cursor's help center says Cursor "is part of The X Subscription, one subscription for Grok, Cursor, and X" and "New customers choose a plan on The X Subscription." content.md §10 requires product status (renames, acquisitions).
   - Evidence: https://cursor.com/help/account-and-billing/pricing
   - Fix: R2.

## Revision instructions

**R1 (blocking): table price note.**
- Replace: "Entry paid plan for one person shown; annual billing where the vendor shows it."
- With: "Entry paid plan for one person shown, at the monthly price unless marked (annual)."
- Source: as blocking issue 1. Every row then matches: n8n and Perplexity are marked (annual), and the rest are monthly.

**R2 (blocking): Cursor's subscription.**
- In the Cursor review, the paragraph after `<!-- END OF CARD -->`:
  - Replace: "You use it in Cursor's own editor, on what Cursor calls Cursor models (Grok and Composer)."
  - With: "You use it in Cursor's own editor, on what Cursor calls Cursor models (Grok and Composer). Cursor's help center says Cursor "is part of The X Subscription, one subscription for Grok, Cursor, and X," and new customers pick their plan there ([Cursor pricing help](https://cursor.com/help/account-and-billing/pricing))."
- The paragraph stays at 2 sentences.

**R3: give the moved n8n sentence its subject and source.**
- Replace: "A free registration adds folders, debugging in the editor and custom execution data."
- With: "Registering the Community edition with your email is free and adds folders, debugging in the editor and custom execution data ([n8n editions](https://docs.n8n.io/deploy/host-n8n/community-edition-features))."
- Source (curl): "Register your Community edition with your email to receive a free license key. It unlocks these features for the Community edition: Folders ... Debug in editor ... Custom execution data".

**R4: name the entity in two paragraphs that now sit outside the card (GEO).**
- Copilot:
  - Replace: "It publishes a number for its free cap, while"
  - With: "Copilot Free publishes a number for its free cap, while"
- Gemini:
  - Replace: "Its paid entry, Google AI Plus at $4.99 a month"
  - With: "Gemini's paid entry, Google AI Plus at $4.99 a month"

**R5: research.md sync.**
- **Sensitivities:** add item 11: "11. **Cursor retention (c), audit-2.** Not credited. Privacy Mode is credited under (b). Its retention effect, "Cursor maintains zero data retention (ZDR) agreements with all providers, and AI model providers will not store or train on your data" (F78), covers model providers, not Cursor's own storage, so it is not a (c) control (temporary or incognito chats, history off, auto-delete, pruning). If credited: data 8, total 8.65, level with GitHub Copilot. The data tie-break (8 vs 6) makes Cursor the coding top scorer at #4, with Copilot #5 (pool) and Gemini #6. The seven tools stay the same, and the BEST FOR CODING pick moves to Cursor."
- **Claim table:** add row F78: `| F78 (audit-2) | Cursor Privacy Mode retention effect (sensitivity 11; not cited in draft) | https://cursor.com/data-use | 2 | 2026-11-14 | "If you enable "Privacy Mode" in Cursor's settings: Customer Data will not be used for training by Cursor. Cursor maintains zero data retention (ZDR) agreements with all providers, and AI model providers will not store or train on your data." (page last updated September 3, 2026) |`
- **F70:** append: "Annual prices appear on the help page, not the pricing page: "Annual billing is $80/yr for Plus, $300/yr for Premium, $1,000/yr for Super, and $2,000/yr for Ultra." Plus's lowest monthly rate is $6.67 (annual). The criterion 4 band is unchanged."
- **F71:** append: "Cursor is part of The X Subscription, one subscription for Grok, Cursor, and X. New customers choose a plan on The X Subscription." (cited in the draft per audit-2 R2)
- **F73:** append the enable steps: "How do I enable Privacy Mode? ... Click General in the sidebar. Toggle Privacy Mode on". This supports "on a free account you turn it on in settings".
- **Gap 14:** replace it with: "14. **Cursor and X (closed, audit-2).** Cursor's help center states that Cursor "is part of The X Subscription, one subscription for Grok, Cursor, and X" and that new customers choose a plan there (F71). The draft says so once (audit-2 R2). Ownership is not stated: third-party reports of a SpaceX acquisition of Anysphere are not used, and cursor.com's footer reads "© 2026 Anysphere, Inc." X, xAI and SpaceX are not on `excluded-vendors.md`. X feature names stay out of the draft."
- **Excluded-vendor table, Cursor row:** append: "Audit-2 R2 names X once, inside Cursor's quote "one subscription for Grok, Cursor, and X" (X, xAI and SpaceX are not listed; grep 2026-11-14)."
- **Gap 15:** record that audit-2 accepted n8n's lead (22 words) and Ollama's (43).

**R6: frontmatter.**
- Set `word_count: 4598`. That is draft.md after R1 to R4, counted by the formatter method on a scratch copy. Add 24 if O1 is applied (4622).
- The read time stays "20 min read" (4,598 ÷ 225 = 20.4).

**O1 (optional, no score effect): ChatGPT ads opt-out.**
- Insert this as its own paragraph between the ChatGPT LIMITATIONS bullet and the "For a sensitive question" paragraph: "OpenAI says Free users can also "opt out of ads in the Free tier in exchange for fewer daily free messages" ([OpenAI's ads announcement](https://openai.com/index/testing-ads-in-chatgpt/))."
- If added, add a research.md row for it (curl 200, post dated August 11, 2026).

## Needs human input

1. **Homepage screenshots:** 7 markers, plus the submit page URL for the CTA. Non-blocking.
2. **Optional:** a named author with credentials would raise Authoritativeness.
3. **Optional, lead's call:** keep my ruling on Cursor (c) (current order), or credit Privacy Mode's ZDR as a retention control. Crediting it gives Cursor #4, Copilot #5 and Gemini #6, and the BEST FOR CODING pick and the short answer's coding sentence would change. Either reading can be applied consistently. If you pick the second, Copilot's (c) stays uncredited, because no comparable Copilot control was found.

## Claim table

Gemini was skipped, so "Gemini said" is n/a for every row. These rows are new or changed in cycle 2. The 52 carried-over rows that are not listed (C1 to C5, C7, C10, C11, C13 to C26, C29, C30, C32 to C36, C38, C40, C41, C43 to C46, C48 to C51, C53 to C61, C66 to C68) are VERIFIED, and each price among them was re-read today. C12, C28, C31, C52 and C63 left the page with R1 and R5.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C6 | ads "will appear only on the Free and Go plans" | VERIFIED | https://openai.com/index/chatgpt-ads-expands-26-new-countries/ | n/a | Keep |
| C8 | "data sharing is enabled by default" ... "Improve the model for everyone" | VERIFIED | https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt (curl 200, "Updated: 4 days ago") | n/a | Keep |
| C9 | Temporary Chat: not in history, "are not used to improve OpenAI models", "may be retained for up to 30 days for safety purposes" | VERIFIED | same page | n/a | Keep |
| C27 | macOS Sonoma (v14), Windows 10 22H2; models "can be tens to hundreds of GB in size" (Ollama review and FAQ) | VERIFIED | https://docs.ollama.com/macos ; https://docs.ollama.com/windows | n/a | Keep |
| C37 | "Auto model selection only"; 2 models included for Free: Claude Haiku 4.5, GPT-5 mini | VERIFIED | https://github.com/features/copilot/plans (Free card: "Access to Haiku 4.5, GPT-5 mini, and more") ; docs plans page | n/a | Keep |
| C39 | Business: SCIM and SSO with managed users; optional SAML SSO with personal accounts | VERIFIED (reused /ai-tools/ RF2, RF3) | https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business | n/a | Keep |
| C42 | Dropbox, Airtable and Linear "US only, English only, for users 18 or over" | VERIFIED | https://support.google.com/gemini/table/17434654?hl=en | n/a | Keep |
| C47 | Gemini "9.4 on our top AI tools list, which also scores capability breadth, integrations and business admin controls" | VERIFIED | https://thedevedit.com/ai-tools/ (live H1 "The 7 best AI tools for 2026"); ai-tools/final.md (Gemini 9.4; rubric rows) | n/a | Keep |
| C62 | Published scores, order and selection | VERIFIED | recomputation (Decimal, half-up) | n/a | Keep |
| C69 | HF (e) not credited; HF 8.40 | VERIFIED | https://huggingface.co/docs/huggingface_hub/guides/cli | n/a | Keep |
| C70 | Pricing page marks Cursor Agent on Free; Agent "can complete complex coding tasks independently, run terminal commands, and edit code." | VERIFIED | https://cursor.com/pricing ; https://cursor.com/docs/agent/overview | n/a | Keep |
| C71 | "Cursor models (Grok and Composer)" on Free | VERIFIED | https://cursor.com/help/account-and-billing/pricing | n/a | Keep |
| C72 | Privacy Mode "is available to anyone (free or Pro)"; "When enabled, we will not train on your data." | VERIFIED | https://cursor.com/security | n/a | Keep |
| C73 | "Limited agent requests", "Limited Chat requests"; cloud agents and Bugbot not on Free | VERIFIED | https://cursor.com/pricing | n/a | Keep |
| C74 | Free $0, Plus $8, Premium $30, Super $100, Ultra $200, Teams $30+, Enterprise custom; "Only Grok models are available on this plan"; third-party usage sentence | VERIFIED | https://cursor.com/pricing | n/a | Keep |
| C75 | Cloud agents and Bugbot "start at $30 a month (Premium)"; team default quote; "on a free account you turn it on in settings" | VERIFIED | https://cursor.com/pricing ; https://cursor.com/help/security-and-privacy/privacy ("Toggle Privacy Mode on") | n/a | Keep |
| C76 | MCP and CLI quotes; "Cursor holds AIUC-1, ISO/IEC 27001:2022, and ISO/IEC 42001:2023 certifications, along with a SOC 2 Type II attestation." | VERIFIED | https://cursor.com/docs/mcp ; https://cursor.com/docs/cli/overview ; https://cursor.com/security | n/a | Keep |
| C77 | Teams "SAML/OIDC SSO" and "Custom Chat data retention" | VERIFIED | https://cursor.com/pricing | n/a | Keep |
| C78 | Score input: Cursor data (c) not credited | OPINION (rule application) | https://cursor.com/data-use | n/a | Upheld; R5 sensitivity 11 |
| C79 | HF card: "8.4 (8.40 before rounding), 0.05 behind Cursor"; ZeroGPU 5 and 2 minutes; Inference Providers quote | VERIFIED | https://huggingface.co/docs/hub/spaces-zerogpu ; https://huggingface.co/docs/inference-providers/pricing | n/a | Keep |
| C80 | "annual billing where the vendor shows it" | CONTRADICTED | https://ollama.com/pricing ; https://cursor.com/help/account-and-billing/pricing | n/a | R1 |
| C81 | "A free registration adds folders, debugging in the editor and custom execution data." | VERIFIED (subject lost in the move) | https://docs.n8n.io/deploy/host-n8n/community-edition-features | n/a | R3 |
| C82 | Cursor "is part of The X Subscription, one subscription for Grok, Cursor, and X" (not in the draft) | VERIFIED (fact to add) | https://cursor.com/help/account-and-billing/pricing | n/a | R2 |
| C83 | Google AI Plus $4.99 "is the cheapest upgrade on this list" | VERIFIED (next lowest: Cursor Plus at $80/yr, about $6.67/mo) | gemini.google plans ; Cursor help | n/a | Keep |
| C64, C65 | Score inputs: Ollama (c) credited; n8n (e) not credited | OPINION | as audit-1 | n/a | Upheld |

## Audit results

- **3 Source quality:** ✓ Vendor docs, pricing, help, security and data-use pages throughout. The OpenAI sources now load.
- **4 Product claims:** ⚠ Every Cursor quote and price matches. Cursor's current plan packaging is missing (R2).
- **5 Competitor claims:** ✓ The Copilot vs Cursor comparisons are factual ("publishes a number" vs "Limited", $10 vs $8).
- **6 Technical accuracy:** ✓ MCP, the CLI, Privacy Mode, SCIM/SSO (R3 of audit-1 applied) and the Ollama requirements are correct.
- **7 Outdated information:** ⚠ Cursor's move to The X Subscription is not reflected (R2). Everything else is current.
- **8 E-E-A-T:** ⚠ 8/10. Trust rises to 9 once R1 and R2 are applied. Experience stays capped by the docs-only decision, and nothing is fabricated.
- **9 Search intent:** ✓ The list is unchanged in kind: a commercial-investigation list of free plans across 5 jobs.
- **10 SEO:**
  - ✓ The H1, `<title>`, meta and slug are unchanged and valid.
  - ✓ Two live internal links return 200.
  - ✓ All 10 pending slugs are in queue.md and return 404 live, so they are correctly pending.
  - ✓ No "top 10" anchor remains. The only "top 10" is inside an HTML comment.
- **11 AEO:**
  - ✓ The short answer and quick picks still match the ranks: Copilot is still coding's top scorer.
  - ✓ There are 5 FAQs, each 2 to 4 sentences.
  - ✓ The 4 How-to-choose steps are 1 to 2 sentences each.
- **12 GEO:** ⚠ The order is now reproducible. Three moved sentences lost their subject (R3, R4).
- **13 Entities:** ✓
  - The excluded-vendor scan is clean.
  - "Bugbot" matches the pricing page's spelling.
  - Product names are consistent.
- **14 Fluff:** ✓ 0 forbidden words ("space" appears only in "Workspace" and "disk space"), 0 em or en dashes, 0 exclamation marks.
- **15 Directness:** ✓ The layout pass shortened paragraphs to at most 2 sentences.
- **16 Human writing:** ✓ Cursor's entry doesn't copy Copilot's structure.
- **17 Repetition:** ✓ The duplicate Gemini 9.4 is gone. The Ollama requirements appear in both the review and the FAQ, as audit-1 R4 asked.
- **18 Listicle and page structure:** ✓
  - Sections 1.1 to 1.10 are present and in order.
  - There are 7 reviews in rank order, and each card lead ends at END OF CARD.
  - Fields are within their limits, and no review paragraph has more than 2 sentences.
  - Also considered has 8 cards.
  - The rubric and tie-break are stated, and the 10 scores recompute exactly.
- **19 Introduction:** ✓ The dek's job list adds up to 7.
- **20 Conclusion:** ✓ None.
- **21 FAQ:** ✓ Accurate after R4 of audit-1.
- **22 Links:** ✓ 62 of 63 return 200 with no redirect. trust.openai.com returns 403 (bot protection, as on the siblings).
- **Brief compliance:** ✓
  - 7 tools.
  - Only allowed exceptions are named.
  - Docs-only wording.
  - House byline and the exact bio.
  - The trust line links #how-we-evaluated.
  - Only the 2 live pages are linked.

## Previous instructions check

| Instruction | Status |
|---|---|
| Blocking 1 / R1: rubric (e) wording, research criterion 1, score sheet, sensitivity 9, jump_to_tool, dek, "How tools were chosen", table (Cursor row verbatim), Cursor block (breakdown verbatim, only verified facts plus the reused F77), HF card verbatim, How to choose steps 1 to 4 verbatim | fixed |
| Blocking 2 / R2: Copilot models sentence verbatim; F41, criterion 1 (d) and sensitivity 4 updated | fixed |
| R3: Copilot SSO/SCIM sentence verbatim | fixed |
| Blocking 3 / R4: Ollama review and FAQ sentences verbatim; F29a, F29b added | fixed |
| R5: disclosure deleted; LIMITATIONS and Temporary Chat verbatim; F06 to F08 rewritten | fixed (optional sentence not added; now O1) |
| Blocking 4 / R6: anchor replaced verbatim; Gemini /ai-tools/ sentence deleted | fixed |
| R7: final URLs (all now 200, no redirect) | fixed |
| R8: research.md sync | fixed |
| R9: word_count 4,560 (confirmed by shell) and 20 min read | fixed |
| Optional Gemini STANDOUT | fixed, with the writer's narrower and correct scope |

No regressions.

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
