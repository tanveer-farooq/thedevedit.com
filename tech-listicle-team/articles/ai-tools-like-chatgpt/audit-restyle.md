VERDICT: REVISE
CYCLE: restyle
E-E-A-T: 8/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 9) (carried from audit-7/audit-final; the restyle adds sourced facts and no experience claims)
GEMINI LAYER: SKIPPED (lead instruction: Gemini quota is 0; no Gemini call was made and no Gemini output was used)
CRAWLER CHECK: NOT RUN (no live URL provided; brief.md live_url: not provided)
CLAIMS AUDITED: 122 (VERIFIED 118, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 3, MARKETING_CLAIM 0)

Audit date: 2026-11-15. Delta audit (speed mode) of `diff-restyle.txt` (final-pre-restyle.md to final.md), plus `restyle-log.md`, research.md RS1 to RS6, lint.md, source-check.md and lead-edits.md. I checked each new or changed claim against the cached vendor page text (cache/, fetched 2026-11-14/15) and its exact wording. I checked the HuggingChat NO-TEXT row with curl. Scores, ranks and SCORE BREAKDOWN lines are unchanged (diff confirms). Every "full marks" claim in WHY WE PICKED IT matches the breakdowns, and so does Copilot being "the only tool here" with 10/10/10 on jobs, free/entry and integrations.

## Blocking issues

1. **Duck.ai, STANDOUT FEATURES, Model choice:** "free models come from OpenAI, Anthropic and Mistral AI". This reads as a complete list, and it isn't one. DuckDuckGo's page says: "Anthropic's Claude Haiku 5.5, Mistral AI's Mistral Small 4, OpenAI's GPT-6 Luna and GPT-5.4 mini, and gpt-oss-120b and Gemma 4 31B, hosted by Tinfoil.sh, are available to use for free". Gemma is not from any of the three labs named. Evidence: https://duckduckgo.com/duckduckgo-help-pages/duckai. Fix F1. (The pre-restyle lead had the same wording, but the restyle moved it into a new bullet, so it is in scope here.)
2. **Mistral Vibe, WHY WE PICKED IT:** "says Vibe can "Connect to any remote MCP server of choice."" The pricing page row is "Custom MCP connectors (beta) Connect to any remote MCP server of choice." The restyle made this the reason Mistral gets full integration marks, and it dropped the vendor's beta label, so the line claims more than the source does. Evidence: https://mistral.ai/pricing/. Fix F2.
3. **Grok, PROS:** "xAI promises Grok Business data "no training on it, ever."" The source is the Dec 30, 2025 launch post. The restyle cut its date ("cut for caps" in restyle-log), but research.md gap 5 says it is unconfirmed whether Grok Business is still sold under that name. Without the date, a dated promise reads as a current plan term, and page-structures section 0 says "cut words, never documented facts." Evidence: https://x.ai/news/grok-business ("Dec 30, 2025 Introducing Grok Business and Grok Enterprise"). Fix F3.
4. **Duck.ai, CONS:** "never spreadsheets". The source says "Currently, Duck.ai supports image and PDF uploads, when using some models … Duck.ai does not support spreadsheets." "Never" is stronger than "currently does not." Evidence: https://duckduckgo.com/duckduckgo-help-pages/privacy-pro/duck-ai/does-duckai-support-file-uploads. Fix F4.

## Revision instructions

Each fix is an exact find and replace in `final.md`. I confirmed each find string occurs exactly once.

- **F1 (claim)** Duck.ai STANDOUT FEATURES, Model choice
  - find: `free models come from OpenAI, Anthropic and Mistral AI;`
  - replace: `free models include ones from OpenAI, Anthropic and Mistral AI;`
  - Source: https://duckduckgo.com/duckduckgo-help-pages/duckai. The bullet becomes 20 words (cap 20).
- **F2 (claim)** Mistral Vibe WHY WE PICKED IT
  - find: `remote MCP server of choice." Admins can`
  - replace: `remote MCP server of choice" (beta). Admins can`
  - Source: https://mistral.ai/pricing/ ("Custom MCP connectors (beta)"). The sentence becomes 30 words (cap 30), and the paragraph is 40 words.
- **F3 (claim)** Grok PROS, bullet 2
  - find: `xAI promises Grok Business data [`
  - replace: `xAI (Dec 2025) promises Grok Business data [`
  - Source: https://x.ai/news/grok-business (dated Dec 30, 2025). The bullet becomes 12 words (cap 12).
- **F4 (claim)** Duck.ai CONS, bullet 1
  - find: `, never spreadsheets.`
  - replace: `, not spreadsheets.`
  - Source: https://duckduckgo.com/duckduckgo-help-pages/privacy-pro/duck-ai/does-duckai-support-file-uploads.

Optional, not required for PASS:
- (a) Duck.ai PRICING. DuckDuckGo's own subscription page, https://duckduckgo.com/pro (canonical, read with curl on 2026-11-15), shows US web prices of Plus $9.99 monthly / $99.99 yearly and Pro $19.99 monthly / $199.99 yearly. That supports "as of Nov 2026" and is a better source than the March blog post. To switch, replace `[DuckDuckGo Plus is $9.99/mo](https://spreadprivacy.com/pro-subscription/) and Pro $19.99/mo, per its March 2026 announcement.` with `[DuckDuckGo Plus is $9.99/mo](https://duckduckgo.com/pro) and Pro $19.99/mo.`. If you do, update the table price note sentence about the March announcement to match.
- (b) Grok WHY. The same xAI paragraph adds: "For Grok Business and Enterprise users, a team admin must first provision a connector". Leaving it out is accurate, since the quote is verbatim. Re-add it only if a field has room.

## Needs human input

No new items. Seven `[NEEDS HUMAN INPUT]` homepage-screenshot markers are still open (unchanged, already known to the lead).

## Claim table

Counts are in the header. The table lists only rows that are not VERIFIED, plus the 3 VERIFIED rows that need fixes F2 to F4.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| RA1 | "free models come from OpenAI, Anthropic and Mistral AI" | CONTRADICTED (incomplete list) | https://duckduckgo.com/duckduckgo-help-pages/duckai | n/a | F1 |
| RA2 | Vibe can "Connect to any remote MCP server of choice" | VERIFIED, beta qualifier dropped | https://mistral.ai/pricing/ | n/a | F2 |
| RA3 | xAI promises Grok Business data "no training on it, ever." | VERIFIED as of Dec 30, 2025; date cut | https://x.ai/news/grok-business | n/a | F3 |
| RA4 | images and PDFs on some models only, "never spreadsheets" | VERIFIED, stronger than source ("Currently … does not support") | does-duckai-support-file-uploads | n/a | F4 |
| RA5 | Gemini WHO: "individuals already using Gmail, Google Drive and an Android phone" | OPINION | L20, L22 | n/a | Keep (fit judgment, ties to Android-only Live camera) |
| RA6 | Claude WHO: "outside the Microsoft and Google ecosystems" | OPINION | claude.com/pricing (Team 2 to 150 verified) | n/a | Keep |
| RA7 | Perplexity CONS: credits "make heavy use harder to forecast" | OPINION | perplexity.ai/hub/pricing (credits listed) | n/a | Keep |

Integration names: every name is on the vendor's own doc. Copilot: RS1 connectors overview. Claude: RS2 connectors article, with Microsoft 365 also on claude.com/pricing. Gemini: RS3 final URL (Microsoft OneDrive, Outlook, SharePoint Online, Jira Cloud, Confluence Cloud, ServiceNow). Perplexity: RS4 article list on the Slack connector page. Grok: docs.x.ai/grok/connectors. Mistral: docs.mistral.ai/vibe/work/connectors, including Google Calendar. I checked all of them against excluded-vendors.md. None is listed: "Box" only matches Juicebox, and Jira, Confluence (Atlassian) and Microsoft are allowed. Cursor is the only exception used. GitHub, Oracle and Stripe are correctly not named. Other new names (Microsoft Graph, Entra ID, Microsoft 365 Agents Toolkit, Vault) are not listed either.

HuggingChat NO-TEXT row: VERIFIED. The raw HTML (HTTP 200) contains "Welcome to HuggingChat, the chat app powered by open source AI models."

## Audit results

- 3 Source quality: ✓ Tier-1 vendor docs, help centers and pricing pages for every new line. The Gemini connectors link now uses the final URL (lead-edits).
- 4 Product claims: ⚠ F1 and F2. Everything else matches the source wording and plan scope: Copilot Vision/Researcher/Family, Claude 500 MB/20 files, Projects "Up to 5", 950+ MCP, Gemini 10 files/100 MB/2 GB and 5-minute/10-minute caps, Perplexity Computer "available on paid plans", Mistral code interpreter "paid plans only", Duck.ai voice "spoken and text response".
- 5 Competitor claims: ✓ Claude lead vs ChatGPT Enterprise ("Contact sales") and Gemini vs ChatGPT Go $8 are verified on learn.chatgpt.com/docs/pricing. "Lowest paid entry" ($4.99) holds against every paid entry on the list.
- 6 Technical accuracy: ✓ MCP and connector descriptions are correct. Grok custom MCP "must be reachable over the public internet" is verified.
- 7 Outdated: ⚠ F3 (date cut). Duck.ai price is now confirmed current on duckduckgo.com/pro (optional a).
- 8 E-E-A-T: ✓ 8/10. The page is still docs-based with the house byline. Note that How we evaluated no longer renders. Its docs-only and "not hands-on tests" disclosures survive in the dek and the "How we score" line, and the "we found no…" cons keep the "not found ≠ lacks" hedge inline.
- 9 Search intent: ✓ The dek and short answer still name the 7 picks, the method and the top 3 above the fold.
- 10 SEO: ✓ The H1 is unchanged, and tool names moved to H3 under the reviews H2 as 1.6 requires. Pending cross-links were dropped with SHOW MORE (logged).
- 11 AEO: ✓ Card leads are now direct definitions plus one finding, and are quotable.
- 12 GEO: ⚠ F3. The other dated claims carry "As of Nov 2026".
- 13 Entities: ✓ Names are consistent (Mistral Vibe formerly Le Chat, SpaceXSI, Microsoft Copilot Chat).
- 14 Fluff: ✓ None added.
- 15 Directness: ✓
- 16 Human writing: ✓ No banned words or em dashes (lint and grep both confirm).
- 17 Repetition: ✓ The lead, WHY, pros and cons each add something new. Perplexity's lead repeats its quick-pick line word for word (this predates the restyle, so it is acceptable).
- 18 Listicle and page structure: ✓ 1.6 fields are present and in order on all 7 reviews, `<!-- END OF CARD -->` is present, no SHOW MORE is left, and quick-pick labels are 20 characters or fewer. Duck.ai INTEGRATIONS "We found no…" is accepted: no names exist, inventing them would break the rules, and it matches its integrations score of 6. The lint WARN on Grok's 31-word sentence is a false positive: the splitter didn't break at "SpaceXSI. xAI's", and the real sentences are 12 and 19 words. The length WARN is accepted (per-review blocks are within lint).
- 19 Introduction: ✓ The dek is 2 sentences and names the six jobs and four other criteria, which matches the rubric.
- 20 Conclusion: n/a
- 21 FAQ: ✓ Both trimmed answers are still accurate (Claude Pro $17 annual, Go $8 "may include ads").
- 22 Links: ✓ source-check shows 50/51 quotes OK, and the 51st (HuggingChat) is verified by hand above. No new broken links are in the changed lines.

House rules: ✓ 7 tools. "Reviewed" is used throughout, and "test" appears only in the negations "not hands-on tests" and "not test results". House byline (TheDevEdit Editorial Team). 0 em dashes.

Cut facts (restyle-log): ✓ Apart from F3, nothing misleading remains. The dropped yearly prices, extra tiers, the 1-hour/3-hour caps, the weekly upload allowance, "Plus not for teams", Team/Enterprise voice-training defaults, PDF page caps and subscription countries leave no false implication. The PRICING cap ("entry paid price, billing basis, 30 words") sanctions most of these cuts.

## Previous instructions check

n/a (restyle delta; audit-7 items were resolved before the restyle backup).

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
