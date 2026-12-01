VERDICT: PASS
CYCLE: 2
E-E-A-T: 8/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 9)
GEMINI LAYER: SKIPPED (HTTP 429 free-tier quota, limit 0, on gemini-3.1-pro, "Please retry in 22h55m". The script exited 1 and wrote no output. No Gemini output was produced or used. Claims file: gemini-claims-2.txt. It uses provisional IDs for new claims: its C91 is C90 below, C92 is C89, C93 is part of C30, and C98 is C92.)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 31 (VERIFIED 30, NEEDS_SOURCE 1, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Audit date: 2026-11-14. This cycle covers four things:
- every claim that revision 1 changed or added
- every score input that decides a rank position
- every link
- a recount of `word_count`

I read primary sources with WebFetch and with curl (browser user agent, raw HTML). I recomputed all 10 scores with decimal arithmetic from the draft's own score breakdowns. The other 61 claims in audit-1's table are unchanged in the text and were verified earlier today. I did not re-open them, but all of their links were re-checked (see section 22).

**Why PASS.** No claim is contradicted or outdated.
- All 7 audit-1 blocking issues and R1 to R19 were applied, and each new or changed sentence matches its source.
- The published ranking reproduces exactly from the stated rubric.
- The one remaining NEEDS_SOURCE (C91) is a methodology wording detail, not a product claim.
- The one open fact, Grok Private Chat retention, is disclosed in the text and does not need crediting under the rubric's "did not find" rule.

Two small edits remain for the format stage, with exact text below:
- **F1** corrects `word_count` and the read time. The writer estimated them without a counting tool.
- **F2** fixes the search-results wording in "How tools were chosen".

Neither changes a score or a rank. The formatter must log F2 (and F3 or F4 if applied) under "Claim-bearing changes" in `format-log.md` so regression mode checks them.

**E-E-A-T notes.**
- **Experience 4:** capped by the user's docs-only decision (Human input 2). The article says so plainly and invents no experience.
- **Expertise 8:** terminology and rubric logic are correct, and the new sentences (PAYG at API rates, SCIM private preview, custom MCP connectors, ZDR exceptions, end-to-end encrypted sync) describe the technology accurately.
- **Authoritativeness 7:** sources are primary throughout, but the house byline carries no credentials (Human input 3, accepted).
- **Trust 9:** every published score and order is reproducible from vendor pages. Limitations quote the vendors. The one fact that couldn't be read (xAI's consumer FAQ) is disclosed rather than guessed, and the affiliate and no-vendor-review disclosures are present.
- **Overall 8:** this matches the score audit-1 projected if R1 to R7 were applied cleanly, and the sibling /ai-tools/ page's passing score (8/10, same sub-scores) under the same constraints. It is not inflated.

## Answers to the lead's notes

1. **Live /ai-tools/ rename: CLOSED, confirmed.** curl of https://thedevedit.com/ai-tools/ today finds "Mistral Vibe (formerly Le Chat)" once and "Mistral Le Chat" zero times. The repo commit 899f0b0 matches. This also explains the sibling word count. By the formatter's method, /ai-tools/ final.md now counts 4,737. That is the published 4,735 plus the 2 words this rename added.
2. **Grok Private Chat retention: still unverifiable from xAI's own pages.**
   - WebFetch of https://x.ai/legal/faq returned HTTP 403 again today.
   - A curl probe of the xAI legal URLs was denied by this session's permission system, so I did not retry by other routes.
   - A web search turned up only third-party pages and a search-engine summary, which R7 excludes as evidence.
   - Separately, docs.x.ai is readable, but its connectors page has no privacy, retention or Private Chat content, and I found no Grok data-controls page there.
   - The draft's disclosure ("xAI's consumer FAQ and privacy policy didn't load for our review, so we couldn't confirm a chat retention setting") is accurate, and leaving the element uncredited follows the rubric's "did not find" rule.
   - This stays a non-blocking human check. See Needs human input 1.
3. **Mistral PAYG plan scope: CONFIRMED from raw HTML.**
   - In https://mistral.ai/pricing/, the "Extend usage with PAYG credits" row has four cells. Free shows a dash icon (five blocks on one line). Pro, Team and Enterprise show a tick icon.
   - The table header order is "Free, Pro, Team, Enterprise".
   - The tooltip reads "Keep going past your plan limit by paying only for what you use beyond it at API rate."
   - Parser check: the same parser reads the "Detailed logs" row as dash, dash, dash, tick (Enterprise only), which matches the draft's "Enterprise adds ... detailed usage logs".
   - The draft's "Pro, Team and Enterprise" is correct.
   - The Team seat selector is `<input type="number" ... value="2" min="2" max="100">` beside "$50 /mo", so the optional 2-user minimum is also supportable (optional F4).
4. **Word count: 5,030, not 5,285.**
   - Method: the formatter's documented method from /ai-tools/ format-log.md.
     - Excluded: frontmatter, HTML comments, link URLs, `[LINK PENDING]` markers, screenshot markers and the anchor tag.
     - Counted: every run starting with a letter, digit, $ or €.
   - I validated the method by reproducing the sibling's figure (above).
   - The revision-0 figure was also high: draft-v1.md counts 4,809, not 5,080. The writer's ratio method compounded that error.
   - Read time at the sibling's published pace (4,735 words / 18 min, about 263 wpm) is 19.1 min. At the writer's own pace (5,080 / 19, about 267 wpm) it is 18.8 min. Both give "19 min read". See F1.

## Recomputed scores and ranking (confirmed)

Weights 0.30/0.20/0.15/0.15/0.20, decimal, half-up. I computed each row from the draft's SCORE BREAKDOWN line and compared it with the header score, the comparison table, the rank label and `jump_to_tool`. All 10 agree.

| # | Tool | Jobs | Free | Pricing | Integr. | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| 1 | Microsoft Copilot | 10 | 10 | 8 | 10 | 9 | 9.50 | 9.5 |
| 2 | Claude | 10 | 8 | 9 | 10 | 10 | 9.45 | 9.5 |
| 3 | Gemini | 10 | 10 | 7 | 9 | 10 | 9.40 | 9.4 |
| 4 | Perplexity | 9 | 8 | 9 | 10 | 10 | 9.15 | 9.2 |
| 5 | Grok | 9 | 10 | 8 | 9 | 9 | 9.05 | 9.1 |
| 6 | Mistral Vibe | 9 | 8 | 7 | 10 | 8 | 8.45 | 8.5 |
| 7 | Duck.ai | 9 | 10 | 10 | 6 | 6 | 8.30 | 8.3 |
| 8 | Meta AI | 10 | 10 | 9 | 6 | 4 | 8.05 | 8.1 |
| 9 | DeepSeek | 8 | 10 | 10 | 7 | 4 | 7.75 | 7.8 |
| 10 | Brave Leo | 8 | 8 | 10 | 6 | 6 | 7.60 | 7.6 |

The only one-decimal tie is Microsoft Copilot and Claude, and the first tie-break (unrounded total) resolves it. The open sensitivity is unchanged: if xAI's pages confirm Private Chat deletion within 30 days, Grok's admin score becomes 10, its total 9.25 → 9.3, and it moves to #4.

## Blocking issues

None.

## Revision instructions

The article passes. These are format-stage edits for the Formatter + Polisher, in severity order. F2 changes claim wording, so log it (and F3 or F4 if applied) in `format-log.md` under "Claim-bearing changes".

**F1 (required, metadata): word count and read time.**
- Frontmatter: `word_count: 5285` → `word_count: 5030`.
- Byline: "20 min read" → "19 min read".
- If the page template derives read time from `word_count`, let the template set it instead. Method and validation are in "Answers to the lead's notes" item 4.

**F2 (required, claim-bearing): search-results wording in "How tools were chosen".**
- Replace: 'We started from the assistants that recur in current "AI tools like ChatGPT" and "apps like ChatGPT" results, then added two privacy-focused options.'
- With: 'We started from the assistants that recur in current list posts for "AI chatbots like ChatGPT" and "apps like ChatGPT", then added two privacy-focused options.'
- Source: research.md "Search intent and SERP notes". The "ai tools like chatgpt" search "returned mostly university library guides ... that explain generative AI rather than rank tools". The list posts came from the "best AI chatbots like ChatGPT 2026" and "apps like ChatGPT" searches.
- The new wording is also the article's only use of the secondary keyword "AI chatbots like ChatGPT" outside the FAQ question. That helps but is not why it's required.

**F3 (optional, claim-bearing): Grok custom MCP precision.**
- This refines wording I wrote in audit-1 R2. "Any" is substantively supported: the docs say you can "bring your own Model Context Protocol (MCP) server" and "Expose any internal API, database, or SaaS tool to Grok", and local servers work through a tunnel. Still, the docs set one condition.
- If you want it exact, replace "and you can add any MCP server as a custom connector" with "and you can add your own MCP server as a custom connector if it is reachable over the public internet".
- Source: https://docs.x.ai/grok/connectors, "Your MCP server must be reachable over the public internet."

**F4 (optional, claim-bearing): Mistral Team minimum.**
- In the Mistral Vibe PRICING bullet, "Team ($24.99 per user per month)" may become "Team ($24.99 per user per month, from 2 users)".
- Source: https://mistral.ai/pricing/ raw HTML, Team seat input `min="2"` with "$50 /mo" for 2 users.
- The writer's decision to leave it out is also acceptable. The 10-seat figure ($249.90) is unaffected either way.

**Formatter flags (by design, not errors):**
- Remove or convert the 32 HTML structure comments at build. The `<!-- SHOW MORE -->` / `<!-- /SHOW MORE -->` pairs mark the "Show more / Show less" area.
- Keep the `<a id="how-we-evaluated"></a>` anchor and the sidebar label "How we evaluated".
- Keep `jump_to_tool` in rank order (it is correct now).
- Keep every `[LINK PENDING: ...]` and screenshot marker until those pages and images exist. All 11 pending slugs exist in queue.md, including /chatgpt-vs-microsoft-copilot/ (queue line 55).
- `search_intent` and `target_audience` still carry "(proposed)" in the frontmatter. The lead decides whether to finalize them.

**research.md housekeeping (optional, for the writer or lead; does not affect the article):**
- Criterion 4, Mistral Vibe (c) still reads "custom Skills any user can create and share (L66)". Change it to "custom Skills you can build and share (L66)" to match R9.
- Gaps 13 to 15 can record this audit's findings:
  - xAI FAQ still 403 on cycle 2
  - PAYG ticks confirmed in raw HTML (Free dash; Pro, Team, Enterprise ticks)
  - Team seat input `min="2"`

## Needs human input

1. **Grok Private Chat retention (non-blocking).**
   - What to do: open https://x.ai/legal/faq and https://x.ai/legal/privacy-policy in a browser and check whether xAI states that Private Chat conversations are deleted within 30 days.
   - If it does, Grok gets the same retention credit as Brave Leo's temporary chats. Its admin score becomes 10, its total 9.25 → 9.3, and it moves to #4 with Perplexity at #5. The exact edits are listed in research.md gap 13. Re-run the regression check on those rows.
   - Why a human is needed: both pages return 403 to every fetcher available here, and third-party summaries are not acceptable evidence.
2. **Screenshots** for all 10 tools (markers in place). Non-blocking, by decision. Real dated captures would add some Experience signal.
3. **Submit page URL** for the CTA. Non-blocking.
4. **Optional:** a named author with relevant credentials would raise Authoritativeness. Not required.

Closed since audit-1: the live /ai-tools/ card now says "Mistral Vibe (formerly Le Chat)" (verified on the live page today).

## Claim table

Rows cover claims changed or added in revision 1, the score inputs that decide rank positions, and facts I re-opened this cycle. Claims from audit-1 not listed here are unchanged in the text and stay VERIFIED.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C3 | Microsoft 9.5, "level with Claude but ahead before rounding" | VERIFIED | research.md score sheet (recomputed) | n/a (skipped) | 9.50 vs 9.45; first tie-break is the unrounded total |
| C4 | "Each one covers at least four of the six jobs people use ChatGPT for: chat and writing, web research, file analysis, data analysis, image input and voice." | VERIFIED | research.md criterion 1; inclusion criterion 2 | n/a | Lowest count is 4 (DeepSeek, Brave Leo); the six jobs match the rubric. R6 fixed |
| C7 | Personal $9.99/mo or $99.99/yr, Family $12.99/$129.99, Premium $19.99/$199.99, Pro $99.99/mo, $6.99 and $13.99 first-month offers | VERIFIED | https://www.microsoft.com/en-us/copilot/pricing/individuals | n/a | All prices present in the raw HTML today |
| C10 | "On Family, Copilot in Word, Excel, PowerPoint and Outlook is for the subscription owner only." | VERIFIED | https://www.microsoft.com/en-us/copilot/pricing/individuals | n/a | FAQ, verbatim in raw HTML: "Copilot features in apps like Word, Excel, PowerPoint, and Outlook are available only to the subscription owner". R14 fixed (moved to PRICING, accepted) |
| C30 | Grok STANDOUT: "Connectors are available to all Grok users," built-in Gmail, Google Drive, OneDrive, Outlook, Microsoft Teams, SharePoint and Salesforce; "you can add any MCP server as a custom connector"; "On Grok Business and Enterprise an admin provisions connectors first"; Google Drive permissions and no-training quotes | VERIFIED | https://docs.x.ai/grok/connectors ; https://x.ai/news/grok-business | n/a | "Connectors are available to all Grok users"; "bring your own ... MCP server"; "Enter the MCP server URL and complete any required authentication"; "For Grok Business and Enterprise users, a team admin must first provision a connector". GitHub is not named. Optional F3. R2 fixed |
| C34 | "xAI's consumer FAQ and privacy policy didn't load for our review, so we couldn't confirm a chat retention setting, and we found no documented data-analysis feature" | VERIFIED | https://x.ai/legal/faq (WebFetch HTTP 403, 2026-11-14) | n/a | The disclosure is accurate. The underlying Private Chat fact is still unreadable on xAI's pages (Needs human input 1). R7 fixed (disclosure branch) |
| C37 | Grok "Integrations 9" | VERIFIED | https://docs.x.ai/grok/connectors | n/a | (a) built-in connectors, (b) custom MCP connector in the Grok app, (c) xAI API; (d) no count stated → 9. R2 fixed |
| C38 | "formerly Le Chat"; renamed May 28, 2026; same address, chat.mistral.ai | VERIFIED | https://mistral.ai/news/vibe-agent/ | n/a | "Le Chat is now Vibe", "May 28, 2026" and "chat.mistral.ai" in raw HTML |
| C39 | "You can build one in the editor or have Work draft it from a chat, keep it private or share it with the workspace, and admins can force-enable it for everyone" | VERIFIED | https://docs.mistral.ai/vibe/work/skills | n/a | "New Skill"; `SKILL.md` draft from chat; "keep it private or share it with the entire workspace"; "force-enable". R9 fixed |
| C42 | Mistral help center: input and output "are used by default to train" unless you opt out; "Enterprise customers are opted out of training by default"; voice docs: Team and Enterprise voice messages "aren't used for model training by default" | VERIFIED | https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models ; https://docs.mistral.ai/vibe/work/voice-mode | n/a | "Input and output data are used by default to train our artificial intelligence models, unless you opt out of training at any time." / "Enterprise customers are opted out of training by default." / "Team and Enterprise plans: voice messages aren't used for model training by default." R4 fixed |
| C45 | SCIM "available in private preview," not credited; no chat retention control found | VERIFIED | https://docs.mistral.ai/admin/overview | n/a | "available in private preview" in raw HTML. R5 fixed |
| C46 | Mistral Vibe "Pricing clarity 7" | VERIFIED | https://mistral.ai/pricing/ | n/a | PAYG row deducted under (b). R3 fixed |
| C47 | 'Mistral says "We will soon sunset Chat mode" and that Le Chat history stays in Work Mode' | VERIFIED | https://mistral.ai/news/vibe-agent/ | n/a | Verbatim in raw HTML. R10 fixed; the retitled question is accepted |
| C55 | Duck.ai "free models from OpenAI (ChatGPT's maker), Anthropic and Mistral AI" | VERIFIED | https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models | n/a | The page's own sentence: "Anthropic's Claude Haiku 5.5, Mistral AI's Mistral Small 4, OpenAI's GPT-6 Luna and GPT-5.4 mini". It also lists gpt-oss-120b and Gemma 4 31B hosted by Tinfoil.sh; the draft follows the vendor's sentence |
| C56 | DuckDuckGo allows "limited, clearly defined exceptions," for example where required by law or to combat malicious use, and holding chats in short-term memory for up to 1 hour | VERIFIED | https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy | n/a | "We allow limited, clearly defined exceptions ..."; law or malicious use (listed for Anthropic); "held in short-term memory for up to 1 hour" (OpenAI and Anthropic). "For example" covers the per-provider scope. R12 fixed (source wording accepted) |
| C58 | Duck.ai "web search tool"; "ChatGPT jobs 9" | VERIFIED | https://duckduckgo.com/updates | n/a | "access tools like image creation and web search" in raw HTML today. R1 fixed |
| C60 | "with chats saved on their own device by default and no model training on them" | VERIFIED | https://duckduckgo.com/duckduckgo-help-pages/duckai/recent-chats ; https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy | n/a | "By default, Duck.ai will save your chats locally on your device". R13 fixed |
| C65 | Brave says Leo "can analyze PDFs, Google Docs & Google Sheets, and more" | VERIFIED | https://brave.com/leo/ | n/a | Verbatim (HTML-escaped `&amp;` in source). R11 fixed |
| C70 | HuggingChat "with more than 120 open models" | VERIFIED | https://huggingface.co/chat/ | n/a | Models badge reads "129" today. R18 fixed |
| C76 | FAQ: Claude and Gemini document all six jobs on free plans; Meta AI's listing describes all six, "but we found no business controls for it" | VERIFIED | https://claude.com/pricing ; https://gemini.google/us/subscriptions/?hl=en ; https://support.google.com/gemini/answer/14903178?hl=en ; https://apps.apple.com/us/app/meta-ai/id1558240027 | n/a | R8 applied. "We found no" replaces my "Meta offers no". Accepted: it matches the Meta AI entry and content.md section 10, because meta.ai and Meta's help center don't load |
| C78 | Brave's Leo page advises checking answers | VERIFIED | https://brave.com/leo/ | n/a | "double-check" wording present |
| C79 | ChatGPT Go $8; both business plans $20 per seat per month billed annually | VERIFIED | https://learn.chatgpt.com/docs/pricing | n/a | Go "$8/month"; Business "$20/ user / month" annual, $25 monthly |
| C81 | "Four criteria follow the same rules as our top 10 AI tools list (this page also spells out the $10 to $25 band and how tools without a business plan are checked)" | VERIFIED | tech-listicle-team/articles/ai-tools/final.md | n/a | Sibling scores Claude 9.5, Gemini 9.4, Perplexity 9.2 still match. R15 fixed |
| C85 | Published scores and order (Grok 9.1 #5, Mistral Vibe 8.5 #6, Duck.ai 8.3 #7, Meta AI 8.1 #8) | VERIFIED | recomputation above | n/a | All 10 rows reproduce; the table, headers, breakdowns, rank labels and jump list agree |
| C86 | "Microsoft Copilot's paid tiers are Microsoft 365 subscriptions rather than a standalone plan like ChatGPT Plus" | VERIFIED | https://learn.chatgpt.com/docs/pricing ; https://www.microsoft.com/en-us/copilot/pricing/individuals | n/a | Plus is a $20/month ChatGPT plan; Copilot's paid tiers are Microsoft 365 Personal, Family, Premium and Pro |
| C87 | "Anthropic publishes a price for every Claude plan, Enterprise included, while OpenAI's pricing page shows only "Contact sales" for ChatGPT Enterprise." | VERIFIED | https://claude.com/pricing ; https://learn.chatgpt.com/docs/pricing | n/a | Claude Enterprise "US$20/seat/month"; ChatGPT Enterprise "Contact sales" |
| C88 | Google AI Plus "$4.99 a month ... the lowest paid entry on this list and below ChatGPT Go's $8" | VERIFIED | https://gemini.google/us/subscriptions/?hl=en ; https://learn.chatgpt.com/docs/pricing | n/a | Lowest of the 10 entry prices |
| C89 | "Pro, Team and Enterprise can extend usage past the plan limit with pay-as-you-go credits billed at API rates" | VERIFIED | https://mistral.ai/pricing/ (raw HTML) | n/a | PAYG row: Free dash; Pro, Team and Enterprise ticks; tooltip "... at API rate." Parser cross-checked on the "Detailed logs" row |
| C90 | "An optional Sync & Backup feature stores chats on DuckDuckGo's servers with end-to-end encryption, and DuckDuckGo says it "cannot read your chats."" | VERIFIED | https://duckduckgo.com/duckduckgo-help-pages/duckai/recent-chats | n/a | "secure DuckDuckGo server"; "end-to-end encryption"; "DuckDuckGo never has access to your decryption key and cannot read your chats." |
| C91 | 'We started from the assistants that recur in current "AI tools like ChatGPT" and "apps like ChatGPT" results' | NEEDS_SOURCE | research.md, Search intent and SERP notes | n/a | The "ai tools like chatgpt" results were mostly library guides; the recurring picks came from the list posts for "AI chatbots like ChatGPT" and "apps like ChatGPT". F2 |
| C92 | "Unlike ChatGPT, DeepSeek has no paid chat plan that we could find: the app is free, and API use is billed separately." | VERIFIED | https://apps.apple.com/us/app/deepseek-ai-assistant/id6737597349 ; https://www.deepseek.com/en/ ; https://api-docs.deepseek.com/quick_start/pricing/ | n/a | App listed "Free"; API priced separately |

## Audit results

- 3 Source quality: ✓ Every new citation is a vendor page:
  - DuckDuckGo What's New and help pages
  - xAI docs
  - Mistral docs, pricing page and help center
  - OpenAI's pricing docs
  
  No listicles, affiliate pages or third-party summaries are used as evidence. The writer rejected the search-engine summary of xAI's FAQ, per R7.
- 4 Product claims: ✓ The three cycle-1 score-input errors (C37, C46, C58) and three text errors (C30, C42, C45) are fixed and match current vendor pages. No claim is upgraded. "Supports" stays "supports", and SCIM private preview is not credited.
- 5 Competitor claims: ✓ The new ChatGPT reference points (Plus as a standalone plan, Enterprise "Contact sales", Go $8) are verified on OpenAI's pricing docs and stated factually, without disparagement.
- 6 Technical accuracy: ✓ The following are described correctly:
  - PAYG credits at API rates
  - SCIM private preview
  - custom MCP connectors and admin provisioning
  - ZDR exceptions (provider prompt caching in memory)
  - end-to-end encrypted sync with client-held keys
- 7 Outdated information: ✓ The Grok connector standout now reflects current docs, not the December 2025 post. The Le Chat rename is handled here and is now fixed on the live /ai-tools/ page too.
- 8 E-E-A-T: ✓ 8/10. See the header notes.
- 9 Search intent: ✓ Commercial investigation is satisfied:
  - answer-first short answer
  - ranked table with prices, free tier and SSO
  - a distinct ChatGPT-reference angle per tool
  
  The page stays separate from /chatgpt-alternatives/ (no migration content) and /ai-tools/ (no coding or automation tools).
- 10 SEO: ✓
  - Title and H1: "The 10 best AI tools like ChatGPT for 2026".
  - SEO title: 39 characters. Meta description: 156 characters, accurate.
  - Headings: one H1, 16 H2s, no H3.
  - Primary keyword: in the dek's first sentence.
  - Secondary keywords: "apps like ChatGPT" (1) and "AI chatbots like ChatGPT" (1, the FAQ question) now appear naturally. "sites like ChatGPT" and "free AI like ChatGPT" still appear 0 times, which is acceptable.
  - Internal links: one live internal link (/ai-tools/, 3 placements). Every other internal link is `[LINK PENDING]` with a queue.md slug (all 11 confirmed).
  - Slug: the approved slug is unchanged.
- 11 AEO: ✓ The short answer comes right after the 67-word dek. The comparison table, the 4 numbered steps and the 5 FAQs (3 to 6 allowed) are each answered in 2 to 4 sentences. R8 and R10 answers are fixed.
- 12 GEO: ✓ Entity-named standalone facts carry "as of November 2026" dates. The rubric, weights, tie-break and the "missing means not found" rule are published, and the order is now reproducible from the vendors' pages. F2 tightens the one methodology sentence that went beyond research.md.
- 13 Entities: ✓
  - Names are consistent: Mistral Vibe (formerly Le Chat), The X Subscription, SpaceXSI, Copilot Chat, Google AI Plus, Duck.ai.
  - Excluded-vendor scan: all 305 rows, names and domains, word-bounded, run on today's draft. It found only "Cursor", an allowed exception, in the xAI usage-pool sentence.
  - GitHub is not named in the new Grok connector text. Salesforce is not on the list.
- 14 Fluff: ✓ The forbidden-word scan finds 0 hits. There are 0 em dashes and 0 exclamation marks. DeepSeek's "V4.1-Flash-1017" sentence was kept (optional in audit-1, acceptable).
- 15 Directness: ⚠ non-blocking.
  - Average sentence length is about 19 words (per-line split; approximate, because closing quotes merge some sentences).
  - The remaining 40+ word sentences are mostly price lists (How to choose step 4, Claude PRICING) and two methodology sentences.
  - LIMITATIONS bullets are now 1 to 2 limits each for Microsoft, Claude and Duck.ai.
- 16 Human writing: ✓ R17 fixed. "Like ChatGPT" appears 0 times and "Where it differs" 0 times. "Unlike ChatGPT" appears once (DeepSeek). The 10 summaries now open with 10 different constructions built on each tool's own fact.
- 17 Repetition: ✓ The repeated entry frame is gone. Facts are not repeated across the summary, bullets and show-more. The Claude projects and Research details moved to the show-more without duplication.
- 18 Listicle: ✓ The count matches the title (10). Methodology, inclusion criteria, rubric, tie-break and the docs-only scope are stated. The order is correct and reproducible. Each entry has a distinct reason for inclusion. The disclosures are present.
- 19 Introduction: ✓ The 67-word dek states the scope, method and an accurate job-coverage floor (R6).
- 20 Conclusion: ✓ None. The page ends with How to choose, FAQ, author box and CTA, as the template sets.
- 21 FAQ: ✓ 5 genuine questions. The R8 and R10 answers are accurate. The renamed question ("Can AI chatbots like ChatGPT replace a search engine?") is a real query and not padding.
- 22 Links: ✓ I checked all 69 unique external URLs today with curl (browser user agent, following redirects).
  - 68 return 200 with 0 redirects, including all 8 R16 replacements and the new duckduckgo.com/updates, docs.x.ai/grok/connectors, docs.mistral.ai/admin/overview and learn.chatgpt.com/docs/pricing links.
  - https://www.meta.ai/ returns 403 (bot protection, as in cycle 1). It is only the "Visit" link to the vendor's homepage, and no claim rests on it.
  - Anchors are descriptive.
  - https://thedevedit.com/ai-tools/ returns 200.
- Brief compliance: ✓
  - Docs-only wording: the only "test" hits are "not hands-on tests" and "not test results". There is no /how-we-test/ link.
  - House byline and the exact author bio.
  - The trust line links #how-we-evaluated.
  - Screenshot markers are present.
  - Page-structures section 1 is complete with the Human input 7 additions.
  - The approved slug is unchanged.
- Sibling consistency (/ai-tools/ final.md): ✓ Claude 9.5, Gemini 9.4 and Perplexity 9.2 match. The Microsoft scope difference is explained. The live sibling now uses "Mistral Vibe (formerly Le Chat)", so the two pages agree.
- Metadata: ⚠ `word_count: 5285` and "20 min read" are estimates. The counted figures are 5,030 words and 19 min (F1).

## Previous instructions check

| Instruction (audit-1) | Status | Note |
|---|---|---|
| Blocking 1 / R1 Duck.ai web search and re-rank | fixed | Jobs 9, 8.3, #7. Summary links duckduckgo.com/updates; LIMITATIONS ends "There is no business plan."; How we evaluated order updated |
| Blocking 2 / R2 Grok in-app MCP connectors | fixed | Integrations 9, 9.1. Standout replaced word for word; GitHub not named. Optional precision in F3 |
| Blocking 3 / R3 Mistral PAYG | fixed | Pricing clarity 7, 8.5; PAYG sentence added. Plan scope confirmed in raw HTML this cycle. The optional 2-user minimum was not applied (acceptable; F4 optional) |
| Blocking 4 published scores and order | fixed | All 10 recompute; every location agrees |
| Blocking 5 / R4 Mistral training | fixed | Verbatim quotes from both pages; "only" removed |
| Blocking 6 / R5 Mistral SCIM | fixed | "available in private preview," not credited |
| Blocking 7 / R6 intro | fixed | "at least four of the six jobs", six jobs named |
| R7 Grok retention | fixed (disclosure branch) | Disclosure accurate. Credit still awaits a human (Needs human input 1) |
| R8 free FAQ | fixed (wording adjusted, accepted) | "we found no business controls" is the provable form |
| R9 Mistral Skills | fixed | research.md criterion 4 still has the old wording (optional housekeeping) |
| R10 Le Chat FAQ | fixed | Verbatim quote; optional retitle applied |
| R11 Brave quote | fixed | Verbatim |
| R12 Duck.ai exceptions | fixed (source wording, accepted) | "held in short-term memory for up to 1 hour" is the page's own wording |
| R13 Duck.ai who it's for | fixed | Plus an accurate Sync & Backup sentence (C90) |
| R14 Microsoft Family | fixed | Moved to PRICING; LIMITATIONS now has 2 items |
| R15 "same rules" | fixed | Split into two sentences, meaning unchanged |
| R16 redirects | fixed | All 8 final URLs return 200 with 0 redirects; no old URL remains |
| R17 entry frame | fixed | 0 "Like ChatGPT", 0 "Where it differs" |
| R18 HuggingChat count | fixed | "more than 120" (129 today) |
| R19 research.md sync | fixed (one leftover) | Criterion rows, score sheet, arithmetic, claim rows and gaps updated. Criterion 4 Mistral (c) still says "any user can create" (optional) |
| Audit results 10 (secondary keywords, optional) | fixed | "apps like ChatGPT" and "AI chatbots like ChatGPT" used |
| Audit results 14 (DeepSeek V4.1 sentence, optional) | not applied (optional) | Acceptable |
| Audit results 15 (directness, non-blocking) | partly fixed | LIMITATIONS trimmed, step 2 shortened. Step 4 is still one price list (acceptable) |
| Writer's `word_count` (5,285) | not correct | 5,030 counted. F1 |

## Proposed additions to content.md

None new this cycle. The two proposals from audit-1 (the repeated "Like <reference>, X does A. Where it differs, B." entry frame, and "Where it differs," as a stock opener) are still with the lead for the user's decision. This revision shows the fix works: varied openers with the same facts.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
