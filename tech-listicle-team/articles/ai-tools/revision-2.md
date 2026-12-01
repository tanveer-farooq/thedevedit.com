# Revision 2 (response to audit-2.md)

Date: 2026-11-14. I saved the pre-revision draft as `draft-v2.md` before changing anything. `draft.md` is now `revision: 2`. New and changed claims are in `research.md`: C03a (rewritten), C09, C22, C77, C91, C124 and C125 (final URLs), and the new rows C130 to C153. Every primary source behind them was opened on 2026-11-14, except help.openai.com, which returned 403 to my fetcher (see R1).

## Scoring outcome (R2)

I re-checked every element of every criterion for all 10 tools and both scored also-considered tools (Notion AI, Replit), not only the seven inputs the audit named. Breadth and free/entry were re-read against the same pages and did not change. Results (research.md "Score sheet (revision 2)", with per-element tables and claim IDs):

| # | Tool | Rev. 1 | Rev. 2 | Audit-2 recomputation | Same as audit? |
|---|---|---|---|---|---|
| 1 | ChatGPT | 9.6 | 9.6 | 9.6 | yes |
| 2 | Claude | 9.3 | 9.5 | 9.5 | yes |
| 3 | Gemini | 9.4 | 9.4 | 9.4 | yes |
| 4 | Perplexity | 9.0 | 9.2 | 9.2 | yes |
| 5 | Microsoft 365 Copilot | 8.7 | 8.7 | 8.7 | yes |
| 6 | Cursor | 8.3 | 8.4 | 8.2 | **no** |
| 7 | Hugging Face | 8.0 | 8.2 | 8.0 (#8) | **no, rank differs** |
| 8 | GitHub Copilot | 7.6 | 8.1 | 8.1 (#7) | score yes, **rank differs** |
| 9 | n8n | 7.9 | 7.9 | 7.7 | **no** |
| 10 | Claude Code | 7.3 | 7.5 | 7.3 | **no** |
| AC | Notion AI | 7.4 | 7.7 | not computed | n/a |
| AC | Replit | 6.9 | 7.3 | not computed | n/a |

No two of the 10 share a one-decimal score, so the tie-break is not used. The table, rank labels, review order and headers, scores, quick picks, also-considered scores, methodology sentence, FAQ pair and research.md all match this sheet.

### Where my numbers differ from audit-2, and why

Each difference comes from an element the audit did not re-check. I applied the same literal rubric.

1. **Cursor 8.4, not 8.2 (admin 9 → 10).** Cursor's help center (https://cursor.com/help/security-and-privacy/privacy) says "For teams, Privacy Mode is enabled by default for all team members" and "Privacy Mode is on by default for Enterprise teams". It also says "Privacy Mode ensures your code is never used for training by Cursor or other AI model providers." Cursor's enterprise docs (https://cursor.com/docs/enterprise/privacy-and-data-governance) say the same about Enterprise. So "no training on business data by default" is found on Cursor's business plans (C137). The audit-2 sheet kept this element at "not found", based on the security page's "can be enabled in settings or by a team or enterprise admin" (C115).
2. **Hugging Face 8.2, not 8.0 (admin 8 → 9), so it ranks #7, ahead of GitHub Copilot (#8, 8.1).** Hugging Face's Inference Providers "Security & Compliance" docs (https://huggingface.co/docs/inference-providers/security) say: "Hugging Face does not store any user data for training purposes." (C144). Scope note: the statement covers inference traffic routed through Hugging Face, not Hub content. Under the rubric, an element counts if it is documented for the product's business plans, and the same standard gave Gemini credit for narrow SCIM. I recorded the scope in research.md (rubric note and admin row) so the call can be checked.
3. **n8n 7.9, not 7.7 (admin 8 → 9).** n8n's privacy docs (https://docs.n8n.io/privacy-and-security/privacy/) say the workflow context sent to its AI Assistant "is not used to train the AI services' models", and the Assistant is "on by default for n8n Cloud" (C140). The scope note is the same as for Hugging Face: this is n8n's own AI surface, and LLM calls inside workflows use the customer's own model credentials.
4. **Claude Code 7.5, not 7.3 (integrations 9 → 10).** Audit-2 R2(b) asked me to check this and credit it only if Claude Code's docs say directory connectors work in Claude Code. They do. https://code.claude.com/docs/en/mcp says "Directory connectors use the same MCP infrastructure as Claude Code, so you can add any remote server listed there with `claude mcp add`" (C134). Anthropic states the directory lists "over 950 MCP servers" (C133).

### Elements re-checked for every tool (audit-2 R2b)

| Tool | Pricing (b) credits/overages | MCP | Extension point (c) | 100+ catalogue (d) | SSO / SCIM | Change |
|---|---|---|---|---|---|---|
| ChatGPT | −1 kept (C05) | ✓ (C04a, C146) | ✓ (C06) | not found: learn.chatgpt.com/docs/plugins and /docs/pricing state no directory count; help.openai.com 403; third-party counts not used (C146) | ✓ / ✓ | none |
| Claude | −1 kept (C21) | ✓ | ✓ | **✓ over 950 (C133)** | ✓ / ✓ | +1 int |
| Gemini | **−1 AI credits (C131)** | **✓ custom MCP server (C132)** | ✓ | not found: no count on Google's pages (C152); a third-party "100+" figure not used | ✓ / ✓ (R7 definition) | −1 pricing, +1 int |
| Perplexity | −1 kept (C60a) | **✓ custom remote connectors (C135)** | ✓ | ✓ 400+ (C60a) | ✓ / ✓ | +1 int |
| Microsoft 365 Copilot | −1 kept (C50) | ✓ | ✓ | ✓ | ✓ / not found (R7) | none |
| Cursor | **−1 top-offs, usage-billed third-party models (C136)** | ✓ | ✓ | not found: the marketplace states no total (C138), see note below | ✓ / ✓ | −1 pricing, +1 admin (no-training default, C137) |
| Hugging Face | −1 kept (C41) | ✓ | ✓ | not found | ✓ / ✓ | +1 admin (C144). (a) re-checked: not found (C145) |
| GitHub Copilot | −1 kept (C121) | ✓ | **✓ custom agents (C142)** | not found | **✓ / ✓ (C143)** | +1 int, +2 admin |
| n8n | **−1 overages, extra credits (C139)** | ✓ | ✓ | ✓ 2,000+ | ✓ / not found (C141) | −1 pricing, +1 admin (C140) |
| Claude Code | −1 kept | ✓ | ✓ | **✓ via Anthropic Directory (C134, C133)** | ✓ / ✓ | +1 int |
| Notion AI | −1 kept | **✓ Notion MCP (C148)** | ✓ | not found | ✓ / ✓ | +1 int, +1 admin (retention, C147) |
| Replit | −1 kept | **✓ (C149)** | not found (Extensions docs gone, C151) | not found | ✓ / ✓ | +1 int, +1 admin (SOC 2 Type 2 on the Information Security page, C150) |

**Note on Cursor (d):** cursor.com/marketplace lists plugins in category sections with "View N more" links, but it states no total. Every (d) credit in this sheet rests on a count the vendor states ("over 100", "400+", "2,000+", "over 950"). Counting a marketplace page myself would not be reproducible, because sections overlap and listings change daily. So I did not credit Cursor, and I added this clarification to the rubric in research.md and to the draft's rubric row ("a catalogue the vendor says holds 100+ integrations or connectors"). If the auditor would credit Cursor (d), Cursor becomes 8.5 and the order does not change.

## Instruction log

| Instruction | Action taken | Status (done / partly / not done) | Evidence or reason |
|---|---|---|---|
| B1 / R1: ChatGPT Pro pause | Deleted "OpenAI paused new sign-ups and upgrades to the $200 tier on September 10, 2026; existing subscribers keep it." and its help.openai.com link. Kept "from $100/mo (Pro, with $100, $200 and $500 tiers)". I chose deletion, as the audit suggested, and added no dated note. Searched the draft for "pause": the only hit is n8n's agent pausing for human approval. The quick picks, table and FAQ never mentioned the pause. In research.md, C03a is rewritten to the reopening with both quotes, the ChatGPT dossier is corrected, gap 2 is closed, and the SERP note is marked stale. | done | The auditor read the help article directly with a browser user agent on 2026-11-14. My WebFetch got HTTP 403, so I recorded the auditor's direct read and did not claim it as mine. The search index returns the same "Pro 200 is also available for new subscriptions again" text, and the-decoder (Sept 29, 2026) corroborates the reopening (C130) |
| B2 / R2(a): seven element changes plus Copilot SSO/SCIM | Applied all eight, each with a new claim ID, URL, quote and access date: Gemini pricing (b) C131, Gemini MCP C132, Claude (d) C133, Perplexity MCP C135, Cursor pricing (b) C136, n8n pricing (b) C139, Copilot (c) C142, Copilot SSO and SCIM C143. The excluded-vendor table row for GitHub Copilot now says the enterprise-accounts page is an allowed `/en/copilot/` page. No other GitHub product is named in the draft. | done | research.md element tables |
| B3 / R2(b): re-check every tool | Done for all 10 tools and both scored also-considered tools (table above). ChatGPT (d): not found, pages recorded. Claude Code (d): credited, Claude Code's docs say directory connectors can be added. Hugging Face (a): not found, pages recorded. I also found three admin elements the audit did not check (Cursor, Hugging Face, n8n), and the Notion and Replit changes. | done | C134, C137, C138, C140, C141, C144 to C153 |
| R2(c): recompute, re-rank, update dependent text | New order: ChatGPT 9.6, Claude 9.5, Gemini 9.4, Perplexity 9.2, Microsoft 365 Copilot 8.7, Cursor 8.4, Hugging Face 8.2, GitHub Copilot 8.1, n8n 7.9, Claude Code 7.5. Updated: table order, scores and rank labels; review order and headers (Claude and Gemini swapped, GitHub Copilot and n8n swapped); FAQ "9.6 vs 9.5"; "Notion AI scored 7.7"; Replit "scored 7.3"; research.md score sheet, arithmetic and "Rank changes" paragraph; Inputs tools_covered order; meta description and How to choose step 2 and beginners FAQ now list Claude before Gemini. Re-confirmed against my sheet: "Cursor ... highest-scoring coding tool" (8.4 vs 8.1 and 7.5); "the three coding tools, n8n and Hugging Face ... take places 6 to 10"; "Claude Code ... scores lowest here ... on admin and data controls it matches Claude" (10 and 10); "ChatGPT and Gemini are the two that score 10 on our free-and-entry criterion". Hugging Face's sentence now reads "admin-and-data score is 9" (the audit's "is 8" no longer holds, see difference 2). | done | My numbers differ from the audit's for Cursor, Hugging Face, n8n and Claude Code; sources above |
| R2(d): show deductions in the text | Gemini PRICING: "and says you can extend usage limits by purchasing AI credits." Cursor PRICING: "When included usage runs out, Cursor offers top-offs, and third-party models are billed separately by usage ([Cursor pricing](https://cursor.com/pricing))." n8n PRICING: "overage charges may apply above the execution quota (capped on Starter and Pro)". Visible support for the new credits: the Gemini custom MCP server, Claude's 950+ directory, Perplexity custom MCP connectors, Copilot custom agents and SSO/SCIM, Cursor's Privacy Mode default, Hugging Face's no-training statement, the n8n AI Assistant statement and the Claude Code directory line. | done | C131, C136, C139, and the claims for each added sentence |
| R3: GitHub Copilot trailing paragraph | Replaced the "6/10 ... lowest here ... no SSO, SCIM or retention controls" sentence with the audit's text (SCIM, optional SAML single sign-on, enterprise-accounts link with `/concepts/enterprise/`), plus "We found no customer retention control in the Copilot pages we read, and the Copilot trust center did not load for review." I kept the audit-log link (final URL) as a clause and added custom agents. The paragraph does not call the score "lowest". On my sheet 8 is still the lowest admin score of the 10, but I left the claim out to follow R3. I did not add Copilot to How to choose step 3, because step 3 is already two full sentences and adding Copilot would make the sentence too long. | done | C143, C142, C124, C153 |
| R4: ChatGPT "because" sentence | Now: "ChatGPT scores highest on our rubric: with Gemini, it is one of two tools here with full marks for breadth, free access and admin controls, and it loses fewer points than Gemini on pricing clarity (8 vs 7)." This is the difference the final sheet shows: ChatGPT and Gemini are the only tools at 10/10/10 on those three criteria, both score 9 on integrations, and pricing separates them. The summary stays at 2 sentences. | done | Score sheet rev. 2 |
| R5: Claude Ultra opt-out | "On Free, Pro, Max and Ultra, model training is listed as 'Opt-out'". research.md dossier updated. | done | Audit-2 read "Opt-out" for Ultra on claude.com/pricing |
| R6: redirecting URLs | Replaced all six in draft.md and research.md: Copilot integrations → `/concepts/agent-capabilities/choosing-and-delegating-agent-work/about-copilot-integrations`; Copilot audit logs → `/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs`; n8n Code node → `docs.n8n.io/build/code-in-n8n/using-the-code-node`; Replit → `/billing/plans/starter-plan`; custom GPTs → no trailing slash; Anthropic certifications → `...-what-certifications-has-anthropic-obtained`. The Pro link is gone after R1. The enterprise-accounts URL uses `/concepts/enterprise/`. I re-read the Copilot, n8n, Replit and Anthropic destinations through WebFetch and the quotes are present. | done | I have no shell or curl in this session, so I could not check status codes for these or for the new links (research.md gap 14) |
| R7: define SCIM | The draft's rubric row now reads "SCIM (documented for syncing users or groups from an identity provider)". The research.md rubric records that Gemini keeps the credit (C11b) and Microsoft 365 Copilot stays "not found". I re-checked Microsoft: a search found only general Entra SCIM pages and no Copilot SCIM documentation. | done | No score change |
| R8: table BEST FOR | GitHub Copilot row now reads "Coding in existing editors" (4 words). The review's best-for tag is unchanged, as allowed. | done | page-structures.md 1.4 |
| R9: formatter flags | Flagged, not applied in the draft: remove `[STRUCTURE NOTE]` lines at build; sidebar "ON THIS PAGE" reads "How we evaluated"; trailing paragraphs go in "Show more"; keep `<a id="how-we-evaluated">`; "JUMP TO TOOL" follows the revision-2 order (ChatGPT, Claude, Gemini, Perplexity, Microsoft 365 Copilot, Cursor, Hugging Face, GitHub Copilot, n8n, Claude Code). Recorded in research.md gap 11. | done (flagged) | Formatter's job |
| Audit check 15 (non-blocking): long sentences | Short answer sentence 1 is shortened from about 50 to about 40 words by moving the Codex mention out (Codex is still in the ChatGPT review). I did not split How to choose step 4, because page-structures.md 1.8 allows only 1 to 2 sentences per step and it already has 2. | partly | Structure limit |
| Cursor LIMITATIONS (follows from C137) | The old limit "no-training commitment applies only when Privacy Mode is enabled, by the user or a team admin" is incomplete for teams, where it is on by default. I replaced it with "SCIM seat management and audit logs are Enterprise-only; Teams gets SSO and custom chat data retention" (C110). The trailing paragraph now gives the Privacy Mode defaults with quotes. | done | Accuracy: the old sentence understated team defaults |
| Rubric clarification, integrations (d) | The draft's rubric row reads "a catalogue the vendor says holds 100+ integrations or connectors". research.md explains the vendor-stated-count rule. | done | Keeps (d) reproducible. Applied to Cursor (C138) |
| Excluded vendors | Every name and link added in revision 2 was checked against the 305-row list (research.md excluded-vendor table, new row). New GitHub links are `/en/copilot/` pages only. No banned word hits. Em dashes: 0. | done | |

## Open items for the lead

- Screenshots for all 10 tools (markers kept) and the submit page URL. Both are non-blocking.
- Scope calls the auditor may want to confirm: "no training" credit for Hugging Face (C144) and n8n (C140) from statements that cover one AI surface; the vendor-stated-count rule for (d) (Cursor not credited). Neither changes the top five. If both "no training" credits were withdrawn, Hugging Face would drop to 8.0 (behind GitHub Copilot, 8.1) and n8n to 7.7.
- I estimated `word_count` (4,270) without a counting tool; there is no shell in this session. The read time stays at 18 min.
