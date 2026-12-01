VERDICT: REVISE
CYCLE: 1
E-E-A-T: 7/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 7)
GEMINI LAYER: SKIPPED (HTTP 429 free-tier quota, limit 0, on gemini-3.1-pro, "Please retry in 23h38m"; a retry with --model gemini-3.1-pro-preview also returned HTTP 429. The key lists only Pro models. The script exited 1 and wrote no output. No Gemini output was produced or used. Claims file: gemini-claims-1.txt, which uses provisional IDs; the IDs below are final.)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 85 (VERIFIED 71, NEEDS_SOURCE 4, OUTDATED 1, CONTRADICTED 7, UNVERIFIABLE 1, OPINION 1, MARKETING_CLAIM 0)

Audit date: 2026-11-14. I opened every primary source behind a score input, price, quote or limitation with WebFetch, and used curl (default user agent) for status codes, redirects and raw page text. I recomputed every score with decimal arithmetic. In this report, NEEDS_SOURCE also covers wording that goes further than its source.

**Why REVISE.** The draft is careful, transparent and almost fully sourced. Three score inputs are wrong because vendor pages document things the research marked "not found" or "none". As a result, the published scores for Grok, Mistral Vibe and Duck.ai are wrong, and Duck.ai and Meta AI are in the wrong order. Three text claims are contradicted by the vendor's own docs (Mistral's training default, Mistral SCIM, and the intro's "each one does the jobs"). One Grok element can't be verified by any fetcher. The writer can fix all of this with the sources below.

**E-E-A-T notes.** Experience is 4 because of the user's docs-only decision (Human input 2). The article says so plainly and invents no experience, so it loses nothing beyond that cap. Expertise is 8: the terminology (SCIM, SSO, MCP, Graph grounding, EDP, ZDR) is correct and the rubric logic is careful. Authoritativeness is 7: primary sources throughout, but a house byline with no credentials (accepted, Human input 3). Trust is 7 for now: disclosures, honest limitations, the tie-break note and the App Store and blog-source disclosures are exemplary, but 7 contradicted claims, 3 of them score inputs, mean the published order is not yet reproducible from the vendors' pages. If R1 to R7 are applied cleanly, Trust should reach 9 and the overall score 8.

## Rulings on the writer's flagged items

1. **Mistral renamed Le Chat to Vibe on May 28, 2026: VERIFIED.** https://mistral.ai/news/vibe-agent/ is dated "May 28, 2026" and says "Le Chat is now Vibe—one agent and one licence across work and code, with every conversation, setting, and plan carried over." The live /ai-tools/ page's Also considered card still says "Mistral Le Chat". See Needs human input 1. This does not block this article.
2. **Grok audit-log credit from "Advanced audit and security controls": UPHELD.** https://x.ai/news/grok-business (Dec 30, 2025) lists it under Enterprise, and https://docs.x.ai/grok/organization puts "auditing" under Enterprise organization governance. This matches the precedent on /ai-tools/, where Microsoft's EDP "supports audit of interactions" was credited. The draft quotes the vendor's exact phrase, so it doesn't overstate it. Sensitivity: withdrawing it gives Grok 8.85 → 8.9 after R2, still #5.
   **Developer name "SpaceXSI": VERIFIED.** The App Store listing says "Grok is a powerful AI assistant developed by SpaceXSI" (seller "X Corp.", "© xAI Inc."). docs.x.ai says "Contact SpaceXSI sales" and "Built-in connectors are maintained by SpaceXSI". The draft's sentence is accurate.
3. **Brave Leo bring-your-own-model not credited as a developer extension point: UPHELD.** brave.com/leo says "Run your own AI models, whether local or remote" and points to connecting "local or remote models, or even connecting to third-party APIs". That changes which model answers. It is not a plugin, skill, agent, SDK or API that Brave offers to extend Leo. DeepSeek's (c) credit is different because DeepSeek publishes its own API. Sensitivity: crediting it gives Brave 7.75 → 7.8. That ties DeepSeek's unrounded 7.75, and the admin tie-break (6 vs 4) would then put Brave at #9. So the ruling matters, and it stands.
4. **Mistral voice not credited: UPHELD.** https://docs.mistral.ai/vibe/work/voice-mode says speech "is transcribed into text that you can review, edit, and send as a prompt". The "Talk with Work in conversation mode" heading has no text under it. The pricing page's voice row reads "Record or upload audio, get transcriptions, ask questions, or generate summaries." Nothing documents spoken replies. Sensitivity: crediting voice gives 8.75 → 8.8 after R3, still #6.
5. **Perplexity data analysis not credited: UPHELD.** The uploads article lists "plain text, code, or PDFs, as well as images, audio, and video files", with no spreadsheets. Neither the pricing page nor the Computer article mentions spreadsheets, CSV or data analysis. Labs (May 2025 launch post) builds spreadsheets but does not document analyzing uploaded tabular files, and I found no current help page for it. Only third-party guides claim CSV analysis. Sensitivity: crediting it gives 9.45, exactly equal to Claude unrounded and on admin (10 vs 10), so the stated tie-break would run out. Worth knowing if Perplexity ever documents it.
6. **Meta AI, Grok and DeepSeek facts from App Store listings: ACCEPTABLE, disclosed.** I opened all three listings, and every quoted line is there. meta.ai returns 403 to curl, as the writer found. For Grok, docs.x.ai is readable and now supports most Grok claims. For DeepSeek, "Supports vision mode" and "Improved photo and file uploads" are in the version-history notes, not the description. That is acceptable, but the latest note (v2.5.0) says "Instant, Expert, and Vision modes are now unified".
7. **Duck.ai prices from DuckDuckGo's March 18, 2026 blog post: ACCEPTABLE, disclosed.** https://spreadprivacy.com/pro-subscription/ is DuckDuckGo's own blog and states Plus "$9.99/month or $99.99/year" and Pro "$19.99/month or $199.99/year". duckduckgo.com/subscriptions renders client-side with no readable prices, and the help pages list none. The table note and the review both disclose the source.
8. **Microsoft Copilot 9.5 here vs Microsoft 365 Copilot 8.7 on /ai-tools/: CONSISTENT.** Both totals recompute: 3.00+2.00+1.20+1.50+1.80 = 9.50 here, and the sibling's 3.00+1.20+1.20+1.50+1.80 = 8.70. Only free/entry differs (10 vs 6), because this page counts the free Copilot app and the $9.99 Personal plan. The "How we evaluated" note explains the difference. Treating Microsoft as one product family (consumer free/entry plus work admin and integrations) is the same approach this page uses for Gemini (consumer app plus Gemini Enterprise).
9. **Claude (9.45) ranked behind Microsoft (9.50): CORRECT under the stated rule.** The first tie-break is the unrounded total, and the short answer discloses it ("level with Claude but ahead before rounding"). Microsoft's 0.05 lead depends on Microsoft 365 Personal at $9.99/mo falling on the "at or under $10" anchor. I verified that price at https://www.microsoft.com/en-us/copilot/pricing/individuals.

## Recomputed scores and ranking

The arithmetic in research.md is correct for the inputs it uses. Three inputs are wrong (R1 to R3). Weights 0.30/0.20/0.15/0.15/0.20, decimal, half-up:

| # | Tool | Jobs | Free | Pricing | Integr. | Admin | Unrounded | Score | Change |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Microsoft Copilot | 10 | 10 | 8 | 10 | 9 | 9.50 | 9.5 | none |
| 2 | Claude | 10 | 8 | 9 | 10 | 10 | 9.45 | 9.5 | none |
| 3 | Gemini | 10 | 10 | 7 | 9 | 10 | 9.40 | 9.4 | none |
| 4 | Perplexity | 9 | 8 | 9 | 10 | 10 | 9.15 | 9.2 | none |
| 5 | Grok | 9 | 10 | 8 | **9** | 9 | **9.05** | **9.1** | was 8.9 (R2) |
| 6 | Mistral Vibe | 9 | 8 | **7** | 10 | 8 | **8.45** | **8.5** | was 8.6 (R3) |
| 7 | **Duck.ai** | **9** | 10 | 10 | 6 | 6 | **8.30** | **8.3** | was #8 at 8.0 (R1) |
| 8 | **Meta AI** | 10 | 10 | 9 | 6 | 4 | 8.05 | 8.1 | was #7 |
| 9 | DeepSeek | 8 | 10 | 10 | 7 | 4 | 7.75 | 7.8 | none |
| 10 | Brave Leo | 8 | 8 | 10 | 6 | 6 | 7.60 | 7.6 | none |

Open item (R7): if xAI's own pages confirm that Private Chat conversations are deleted within 30 days, Grok's retention element should be credited, the same way Brave Leo's temporary chats were. That gives Grok admin 10, 9.25 → 9.3, and moves Grok to #4 and Perplexity to #5. I could not verify it: x.ai/legal/faq and x.ai/legal/privacy-policy return 403 to both WebFetch and curl.

## Blocking issues

1. **Duck.ai web research is documented by the vendor.** Location: Duck.ai, LIMITATIONS, "We found no in-chat web search in Duck.ai's help pages", plus the score breakdown "ChatGPT jobs 8", the score 8.0 and rank #8. DuckDuckGo's own What's New page lists, under Q3 2026, "More Duck.ai Functions on DuckDuckGo Homepage: When starting a Duck.ai chat from the DuckDuckGo homepage, you can now choose an AI model, set the reasoning level, and access tools like image creation and web search." Evidence: https://duckduckgo.com/updates. Required fix: R1.
2. **Grok supports MCP in the assistant itself, and its connectors are no longer business-only.** Location: Grok, score breakdown "Integrations 8", and STANDOUT FEATURE "The Google Drive connector for business accounts." https://docs.x.ai/grok/connectors says "Connectors are available to all Grok users", lists built-in connectors (Gmail & Google Calendar, Google Drive, OneDrive, Outlook Mail & Calendar, Microsoft Teams, SharePoint, Salesforce), and says to add a custom one: "click New Connector, then select Custom ... Enter the MCP server URL". Research L55 ("remote MCP tools are documented for the xAI API only") is contradicted. Required fix: R2.
3. **Mistral sells metered usage on top of its plan prices.** Location: Mistral Vibe, score breakdown "Pricing clarity 8" (research criterion 3, "(b) none found"). https://mistral.ai/pricing/ has an "Extend usage with PAYG credits" row, ticked for Pro, Team and Enterprise, with the tooltip "Keep going past your plan limit by paying only for what you use beyond it at API rate." This is the same deduction applied to Gemini's AI credits and Claude Enterprise's usage at API rates. Required fix: R3.
4. **Published scores and order.** Location: the comparison table, jump_to_tool, the #7/#8 review blocks, the score lines and score breakdowns. Blocking issues 1 to 3 change Grok (8.9 → 9.1), Mistral Vibe (8.6 → 8.5) and Duck.ai (8.0 → 8.3), and swap #7 and #8. Required fix: R1 to R3, then R19 (research.md).
5. **Mistral's training default.** Location: Mistral Vibe, LIMITATIONS, "only Enterprise customers are opted out by default." The help article does not say "only", and https://docs.mistral.ai/vibe/work/voice-mode says "Team and Enterprise plans: voice messages aren't used for model training by default. Your organization would need to explicitly opt in." Required fix: R4.
6. **Mistral SCIM.** Location: Mistral Vibe, show-more, "We found no SCIM or retention control in the pages we read." https://docs.mistral.ai/admin/overview says SCIM, "available in private preview, automates onboarding and offboarding from your identity provider." Required fix: R5. My ruling: private preview is not "on any plan a business can buy", so it stays uncredited and the score doesn't change. Crediting it would give 8.65 → 8.7, still #6.
7. **The intro says every tool does every job.** Location: dek, "Each one does the jobs people use ChatGPT for: chat and writing, web research, file and data analysis, image input and voice." By the article's own score sheet, 9 of the 10 tools miss at least one job. The list also merges file and data analysis, so it names five jobs, not the rubric's six. Required fix: R6.

## Revision instructions

**R1 (blocking): credit Duck.ai web research and re-rank.**
- research.md criterion 1: change Duck.ai's web research cell to "✓ 'access tools like image creation and web search' (DuckDuckGo What's New, Q3 2026)". Jobs 5 → score 9. Add a claim row (for example L97): https://duckduckgo.com/updates, tier 2 official company page, accessed 2026-11-14, with that quote.
- Score sheet and arithmetic: Duck.ai 2.70 + 2.00 + 1.50 + 0.90 + 1.20 = 8.30 → 8.3. Duck.ai moves to #7 and Meta AI to #8.
- draft.md:
  - In jump_to_tool, put Duck.ai before Meta AI.
  - Comparison table: "#7 `DA` Duck.ai ... 8.3" and "#8 `MA` Meta AI ... 8.1".
  - Swap the two review blocks so Duck.ai comes first, labelled `#7` `DA`, then Meta AI as `#8` `MA`.
  - Duck.ai header line: "**8.3 /10**".
  - Duck.ai score breakdown: "ChatGPT jobs 9".
  - Duck.ai summary: replace "Like ChatGPT, it has voice chat with spoken replies and image and PDF uploads;" with "Like ChatGPT, it has voice chat with spoken replies, image and PDF uploads, and a [web search tool](https://duckduckgo.com/updates);".
  - Duck.ai LIMITATIONS: delete "We found no in-chat web search in Duck.ai's help pages, and no business plan." and end with "There is no business plan."
  - How we evaluated: "Meta AI, Duck.ai, DeepSeek and Brave Leo take places 7 to 10" becomes "Duck.ai, Meta AI, DeepSeek and Brave Leo take places 7 to 10".

**R2 (blocking): credit Grok's in-app MCP connectors and update the standout.**
- research.md criterion 4: Grok (a) ✓ built-in connectors; (b) ✓ "Enter the MCP server URL" for a custom connector in the Grok app; (c) ✓ xAI API; (d) not found (no count stated). Score 9. Replace the L55 note. Add a claim row (for example L57): https://docs.x.ai/grok/connectors, tier 1, with the quotes "Connectors are available to all Grok users" and "Enter the MCP server URL and complete any required authentication."
- Score sheet: Grok 2.70 + 2.00 + 1.20 + 1.35 + 1.80 = 9.05 → 9.1. It stays #5.
- draft.md:
  - Grok header and table: "9.1".
  - Grok score breakdown: "Integrations 9".
  - Replace the Grok STANDOUT FEATURE with: "**STANDOUT FEATURE:** Connectors. [xAI's docs](https://docs.x.ai/grok/connectors) say "Connectors are available to all Grok users," with built-in connectors for Gmail, Google Drive, OneDrive, Outlook, Microsoft Teams, SharePoint and Salesforce, and you can add any MCP server as a custom connector. On Grok Business and Enterprise an admin provisions connectors first, and xAI's [December 2025 Grok Business announcement](https://x.ai/news/grok-business) says "Grok respects your existing Google Drive permissions" and "Your data stays yours: no training on it, ever.""
  - Do not name GitHub. It is in xAI's connector catalog and is an excluded vendor.

**R3 (blocking): deduct Mistral's PAYG credits.**
- research.md criterion 3: Mistral Vibe (b) −1, "'Extend usage with PAYG credits': 'Keep going past your plan limit by paying only for what you use beyond it at API rate' (Pro, Team, Enterprise)". Score 7. Update claim row L61 with that quote.
- Score sheet: 2.70 + 1.60 + 1.05 + 1.50 + 1.60 = 8.45 → 8.5. It stays #6.
- draft.md:
  - Mistral header and table: "8.5".
  - Mistral score breakdown: "Pricing clarity 7".
  - In PRICING, after the plan list, add: "Pro, Team and Enterprise can extend usage past the plan limit with pay-as-you-go credits billed at API rates ([Mistral pricing](https://mistral.ai/pricing/))."
  - Optional: "Team ($24.99 per user per month, 2-user minimum)". The pricing page's Team seat selector has min="2" and shows "$50 /mo" for 2 users.

**R4 (blocking): Mistral training sentence.** In Mistral Vibe LIMITATIONS, replace "Mistral's help center says Vibe input and output ["are used by default to train"](...) its models unless you opt out; only Enterprise customers are opted out by default." with: "Mistral's help center says Vibe input and output ["are used by default to train"](https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models) its models unless you opt out, and that "Enterprise customers are opted out of training by default." Its [voice-mode docs](https://docs.mistral.ai/vibe/work/voice-mode) add that on Team and Enterprise, voice messages "aren't used for model training by default."" Update research gap 8 to match.

**R5 (blocking): Mistral SCIM sentence.** Replace "We found no SCIM or retention control in the pages we read." with: "Mistral's [admin docs](https://docs.mistral.ai/admin/overview) list SCIM provisioning as "available in private preview," so we didn't credit it, and we found no chat retention control." In research.md criterion 5, change Mistral's SCIM cell to "private preview only (docs.mistral.ai/admin/overview); not credited, not generally available". Add the claim row.

**R6 (blocking): intro.** Replace "Each one does the jobs people use ChatGPT for: chat and writing, web research, file and data analysis, image input and voice." with "Each one covers at least four of the six jobs people use ChatGPT for: chat and writing, web research, file analysis, data analysis, image input and voice." This matches inclusion criterion 2 and the rubric's six jobs. The dek stays at about 60 words.

**R7 (required): Grok retention, disclose what couldn't be checked.**
- In the Grok show-more, replace "We found no retention control for Grok chats and no documented data-analysis feature" with "xAI's consumer FAQ and privacy policy didn't load for our review, so we couldn't confirm a chat retention setting, and we found no documented data-analysis feature". Keep the rest of the sentence.
- If you can read xAI's own https://x.ai/legal/faq or https://x.ai/legal/privacy-policy and it states that Private Chat conversations are deleted within 30 days, credit retention instead: Grok admin 10, 9.25 → 9.3. Grok becomes #4 and Perplexity #5. Update the table, jump list, rank labels, score lines and breakdowns, and add a sentence quoting the vendor's wording.
- Do not use third-party summaries (conductatlas, ai-chat-importer and similar) as the source. See Needs human input 2.

**R8: FAQ "What is the best free AI tool like ChatGPT?"** The rubric doesn't score free-plan strength, and Meta AI also describes all six jobs in a free app. Replace the first two sentences with: "Claude and Gemini both document all six ChatGPT jobs on their free plans, within usage limits: Claude's free plan includes web search, code execution and voice mode, and Gemini's includes Deep Research, file uploads with spreadsheet charts and Gemini Live. Meta AI's App Store listing also describes all six in a free app, but Meta offers no business controls for it." Keep the pending link sentence.

**R9: Mistral Skills.** Replace "any user can create one and share it with the workspace, and admins can force-enable it for everyone" with "you can build one in the editor or have Work draft it from a chat, keep it private or share it with the workspace, and admins can force-enable it for everyone". The docs don't say who is allowed to create Skills.

**R10: Le Chat FAQ quote.**
- Replace 'The original Chat mode "will soon be sunset," so build new workflows in Vibe's Work mode.' with 'Mistral says "We will soon sunset Chat mode" and that Le Chat history stays in Work Mode, so build new workflows there.'
- The post's verbatim text is "We will soon sunset Chat mode; rest assured, all of your Le Chat history will continue to be preserved in the Work Mode."
- Optional: retitle the question "What happened to Mistral Le Chat?", because the answer is about the rename, not about whether it's worth using.

**R11: Brave quote.** Replace 'can "Analyze PDFs, Google Docs, and Google Sheets" ([Brave](https://brave.com/leo/))' with 'Brave says Leo "can analyze PDFs, Google Docs & Google Sheets, and more" ([Brave](https://brave.com/leo/))'. That is the page's exact wording. Update research L100 too.

**R12: Duck.ai deletion exceptions.** Replace ', with exceptions where the law requires retention' with ', with "limited, clearly defined exceptions," for example where required by law or to combat malicious use, and prompt caching in memory for up to 1 hour'. Source: https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy.

**R13: Duck.ai "who it's for".** Replace "without DuckDuckGo storing their chats or anyone training on them" with "with chats saved on their own device by default and no model training on them". Source: https://duckduckgo.com/duckduckgo-help-pages/duckai/recent-chats, which says "By default, Duck.ai will save your chats locally on your device" and also offers optional end-to-end encrypted Sync & Backup on DuckDuckGo servers.

**R14: Microsoft Family.** Replace "On Family, Copilot is for the subscription owner only." with "On Family, Copilot in Word, Excel, PowerPoint and Outlook is for the subscription owner only." The pricing FAQ says "Copilot features in apps like Word, Excel, PowerPoint, and Outlook are available only to the subscription owner."

**R15: "same rules" wording.** In How we evaluated, replace "Four criteria use the same rules as our [top 10 AI tools list](...)" with "Four criteria follow the same rules as our [top 10 AI tools list](https://thedevedit.com/ai-tools/) (this page also spells out the $10 to $25 band and how tools without a business plan are checked)". On /ai-tools/, free/entry reads "around $20/mo" and admin reads "on any business plan".

**R16: replace redirecting URLs with their final URLs.** All final URLs return 200.
- `https://support.microsoft.com/topic/understanding-the-different-microsoft-copilot-experiences-cfff4791-694a-4d90-9c9c-1eb3fb28e842` → `https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365`. The page still says signing in "gives you access to chat history, image creation, longer conversations, voice interactions".
- `https://support.microsoft.com/en-us/topic/using-copilot-vision-with-microsoft-copilot-3c67686f-fa97-40f6-8a3e-0e45265d425f` (2 hops) → `https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-vision-microsoft-365-copilot`. The quote is unchanged.
- `https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-my-artificial-intelligence-models` → `https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models`.
- `https://help.mistral.ai/en/articles/323772-do-you-have-soc2-or-iso27001-certification` (2 hops) → `https://help.mistral.ai/en/articles/347638-do-you-have-soc-2-or-iso-27001-certification`.
- `https://about.fb.com/news/2026/09/introducing-meta-one/` → `https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/`.
- `https://mistral.ai/news/vibe-agent` → `https://mistral.ai/news/vibe-agent/`.
- `https://www.deepseek.com/en` → `https://www.deepseek.com/en/`.
- `https://api-docs.deepseek.com/quick_start/pricing` → `https://api-docs.deepseek.com/quick_start/pricing/`.

**R17: vary the repeated entry frame.**
- The summaries of all 10 entries use "Like ChatGPT, ... Where it differs, ..." (9 use both halves; Mistral uses only "Where it differs"). content.md section 4 says entries must not read as copies of each other, and paragraphs should not all follow the same pattern.
- Rewrite at least 5 of them so they lead with the tool's distinct fact and state the difference directly, keeping the same facts. Example for Gemini: "Gemini's free plan already includes Deep Research, Canvas, image generation and Gemini Live voice chat, and its cheapest paid tier, Google AI Plus, costs $4.99 a month, the lowest paid entry on this list (as of November 2026)."

**R18: HuggingChat count.** Replace "with 128 models" with "with more than 120 open models". The page showed "Models 129" on 2026-11-14, so the count drifts.

**R19: sync research.md.** Update the criterion rows, score sheet, arithmetic, tie-break note and gaps for R1 to R5 and R7. Add the new claim rows (duckduckgo.com/updates, docs.x.ai/grok/connectors, docs.mistral.ai/admin/overview, the voice-mode privacy quote, the pricing-page PAYG quote). Change gap 7 to record the rulings above.

## Needs human input

1. **Live /ai-tools/ page uses Le Chat's old name.** Its Also considered card says "Mistral Le Chat". Mistral renamed it on May 28, 2026 (https://mistral.ai/news/vibe-agent/). Suggested fix for the live page: "Mistral Vibe (formerly Le Chat)". The card's facts still hold: https://mistral.ai/pricing/ shows the Free plan's "100+ connectors" and Pro at $14.99/mo. The user needs to approve editing a live page. This does not block this article. FYI, no action needed: Microsoft Learn now says "Microsoft 365 Copilot is now named Microsoft Copilot", but Microsoft's business pricing page still sells "Microsoft 365 Copilot Business (add-on)", so the /ai-tools/ heading is not wrong today.
2. **Grok Private Chat (R7).** Please open https://x.ai/legal/faq and https://x.ai/legal/privacy-policy in a browser and check whether xAI states that Private Chat conversations are deleted within 30 days. Both pages return 403 to every fetcher here. If they do, Grok gets the same retention credit as Brave Leo and moves to #4 (9.3). This does not block the article, as long as the R7 disclosure is applied.
3. **Screenshots** for all 10 tools (markers are in place). They don't block the audit, by decision.
4. **Submit page URL** for the CTA. It doesn't block the audit.
5. **Optional:** a named author with relevant credentials would raise Authoritativeness. It is not required.

## Claim table

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1 | Microsoft Copilot "has a free app, a $9.99 Microsoft 365 Personal plan ... and Copilot Chat included with eligible Microsoft 365 business plans" | VERIFIED | https://copilot.com/ ; https://www.microsoft.com/en-us/copilot/pricing/individuals ; https://www.microsoft.com/en-us/copilot/pricing/business | n/a (skipped) | "free with a signed-in Microsoft account"; Personal "$9.99"; Copilot Chat "included at no additional cost with eligible Microsoft 365 plans" |
| C2 | Claude "Free plan lists voice, web search and code execution" | VERIFIED | https://claude.com/pricing ; https://support.claude.com/en/articles/11101966-use-voice-mode | n/a | Free: "Search the web, create files, and run code"; voice "available to all plans (Free, ...)" |
| C3 | Microsoft 9.5, "level with Claude but ahead before rounding" | VERIFIED | research.md score sheet (recomputed) | n/a | 9.50 vs 9.45; first tie-break is the unrounded total |
| C4 | "Each one does the jobs people use ChatGPT for: chat and writing, web research, file and data analysis, image input and voice" | CONTRADICTED | draft.md score sheet; research.md criterion 1 | n/a | 9 of 10 miss at least one job. R6 |
| C5 | Copilot "is free with a signed-in Microsoft account," and signing in adds voice interactions | VERIFIED | https://copilot.com/ ; https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365 | n/a | Link redirects. R16 |
| C6 | Copilot Chat "included with eligible Microsoft 365 licenses"; upload a file; with Entra ID, EDP: prompts and responses "aren't used to train foundation models" | VERIFIED | https://learn.microsoft.com/en-us/copilot/plan/copilot-overview ; https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection | n/a | Exact wording found |
| C7 | Personal $9.99/$99.99, Family $12.99/$129.99, Premium $19.99/$199.99, Pro $99.99 monthly only, $6.99 and $13.99 first month; Business add-on $21/user/mo yearly | VERIFIED | https://www.microsoft.com/en-us/copilot/pricing/individuals ; https://www.microsoft.com/en-us/copilot/pricing/business | n/a | All match. The add-on shows an $18 first-year promo (Jul 1 to Dec 31, 2026), already deducted under pricing clarity |
| C8 | Researcher and Analyst "Not available" on Personal and Family | VERIFIED | https://support.microsoft.com/en-us/microsoft-365-copilot/ai-credits-and-limits-for-microsoft-365-subscriptions | n/a | "Last updated: October 2026" |
| C9 | Vision "is only available during a voice conversation" and needs a paid Microsoft 365 plan or a work Copilot license | VERIFIED | https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-vision-microsoft-365-copilot | n/a | Link redirects twice. R16 |
| C10 | "On Family, Copilot is for the subscription owner only." | NEEDS_SOURCE | https://www.microsoft.com/en-us/copilot/pricing/individuals | n/a | Source says Copilot in Word, Excel, PowerPoint and Outlook is owner-only. R14 |
| C11 | Copilot Chat without the add-on uses web and uploaded files; the add-on grounds in Graph; Auto, Quick response, Think deeper; Copilot Chat app renamed; copilot.microsoft.com → copilot.com | VERIFIED | https://learn.microsoft.com/en-us/copilot/plan/copilot-overview ; curl 301 copilot.microsoft.com → copilot.com | n/a | All found |
| C12 | Claude free "Search the web, create files, and run code"; voice on every plan; "a beta feature" | VERIFIED | https://claude.com/pricing ; https://support.claude.com/en/articles/11101966-use-voice-mode | n/a | Voice speaks replies ("hear Claude's voice responses") |
| C13 | Claude Team for 2 to 150, SSO and no training by default, from $20/seat | VERIFIED | https://claude.com/pricing | n/a | "No model training on your content by default" |
| C14 | XLSX needs code execution; PDF, DOCX, CSV; JPEG, PNG, GIF, WebP | VERIFIED | https://support.claude.com/en/articles/8241126-upload-files-to-claude | n/a | Exact |
| C15 | Claude prices: Free, Pro $17/$20, Max $100, Ultra $200, Team $20/$25 and $100/$125, Enterprise $20 annual, 20-seat minimum, usage at API rates | VERIFIED | https://claude.com/pricing | n/a | Match /ai-tools/ |
| C16 | SCIM, audit logs and custom retention Enterprise-only; "Opt-out" on Free to Ultra; Free up to 5 projects; Research from Pro | VERIFIED | https://claude.com/pricing | n/a | Exact |
| C17 | 500MB per file, 20 files per chat; voice counts toward usage limits; ISO 27001:2022, ISO/IEC 42001:2023, SOC 2 Type I and II; over 950 MCP servers | VERIFIED | https://support.claude.com/en/articles/8241126-upload-files-to-claude ; https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained ; https://claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude | n/a | Exact (July 28, 2026) |
| C18 | Gemini free plan includes Deep Research, Canvas, image generation and Gemini Live; AI Plus $4.99 is the lowest paid entry | VERIFIED | https://gemini.google/us/subscriptions/?hl=en | n/a | Lowest of the 10 entry prices |
| C19 | Live is "a natural, free-flowing conversation"; camera or screen share on Android | VERIFIED | https://support.google.com/gemini/answer/15274899?hl=en | n/a | Exact |
| C20 | Gemini plan prices; AI credits; Enterprise $21 (Business) or $30 (Standard and Plus), no billing term | VERIFIED | https://gemini.google/us/subscriptions/?hl=en | n/a | "Starting at" per seat per month |
| C21 | Live "isn't available in the Gemini web app"; video 5 min, audio 10 min; 1 hour and 3 hours on Pro or Ultra | VERIFIED | https://support.google.com/gemini/answer/15274899?hl=en ; https://support.google.com/gemini/answer/14903178?hl=en | n/a | Exact |
| C22 | Up to 10 files, 100 MB (2 GB video); chart from spreadsheets; Enterprise data "isn't used to train Google models"; auto-delete 90 days, ~18 months, ~3 years | VERIFIED | https://support.google.com/gemini/answer/14903178?hl=en ; https://gemini.google/us/subscriptions/?hl=en ; https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-gemini-in-workspace-conversation-history-settings | n/a | Exact |
| C23 | Perplexity "Citations in every answer" on Free; Pro "Select between AI models"; voice on web and Mac for paying subscribers | VERIFIED | https://www.perplexity.ai/hub/pricing ; voice-mode help article | n/a | Exact |
| C24 | Voice mode is "a natural, back-and-forth conversation ... while it works for you"; Mac app "can also start work on your own computer"; Pro and Max | VERIFIED | https://www.perplexity.ai/help-center/en/articles/2026110501-how-to-use-voice-mode-on-the-web-and-mac-app | n/a | Exact |
| C25 | Pro $20/$200, Max $200/$2,000, Enterprise Pro $40/$400, Enterprise Max $325/$3,250 | VERIFIED | https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack | n/a | Matches /ai-tools/ |
| C26 | No current page on spreadsheet or data analysis; 40 MB; weekly allowance; voice "not available in mobile browsers" | VERIFIED | https://www.perplexity.ai/help-center/en/articles/10354807-file-uploads ; https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer | n/a | I found no vendor page either; third-party only. Ruling 5 |
| C27 | Upload types; Enterprise SSO and SCIM, audit logs, automatic file deletion; "We never train our LLMs on enterprise customer's data." | VERIFIED | https://www.perplexity.ai/help-center/en/articles/10354807-file-uploads ; https://www.perplexity.ai/enterprise | n/a | Exact |
| C28 | Grok "natural voice conversations," "analyze documents, photos, and links," deep research, "direct access to X and the web" | VERIFIED | https://apps.apple.com/us/app/grok/id6670324846 | n/a | Exact |
| C29 | The X Subscription "shares one usage pool between Grok and Cursor" | VERIFIED | https://docs.x.ai/x-subscription/pricing | n/a | "covers Grok Bot usage, and Grok models across Grok and Cursor". Cursor is an allowed exception |
| C30 | STANDOUT "The Google Drive connector for business accounts" | OUTDATED | https://docs.x.ai/grok/connectors ; https://x.ai/news/grok-business | n/a | Connectors are now "available to all Grok users". The quotes are verified but date from Dec 2025. R2 |
| C31 | X Subscription prices; team seats $30/$100/$200; Plus not for teams; existing plans continue | VERIFIED | https://docs.x.ai/x-subscription/pricing | n/a | "Existing Cursor, SuperGrok, and X Premium plans continue unless you change or cancel them" |
| C32 | iOS SuperGrok $10 to $300, Extra Usage Credits $5 to $100; SSO and SCIM Enterprise; "Organizations are exclusive to the Enterprise tier" | VERIFIED | https://apps.apple.com/us/app/grok/id6670324846 ; https://docs.x.ai/grok/organization | n/a | Exact |
| C33 | "We are SOC 2 Type 2 compliant."; "Directory Sync (SCIM)"; "Advanced audit and security controls"; Vault with CMEK | VERIFIED | https://docs.x.ai/developers/faq/security ; https://x.ai/news/grok-business | n/a | Audit credit upheld (ruling 2) |
| C34 | "We found no retention control for Grok chats" | UNVERIFIABLE | https://x.ai/legal/faq (403) ; https://x.ai/legal/privacy-policy (403) | n/a | Third parties quote a Private Chat 30-day deletion. R7, Needs human input 2 |
| C35 | Grok has "no documented data-analysis feature" | VERIFIED | App Store listing; docs.x.ai | n/a | Not found |
| C36 | "Grok's App Store listing and docs now name its developer as SpaceXSI." | VERIFIED | https://apps.apple.com/us/app/grok/id6670324846 ; https://docs.x.ai/grok/organization ; https://docs.x.ai/grok/connectors | n/a | "developed by SpaceXSI"; seller X Corp. |
| C37 | Grok score breakdown "Integrations 8" (research: no MCP for the Grok app) | CONTRADICTED | https://docs.x.ai/grok/connectors | n/a | Custom MCP connectors are in the Grok app → 9. R2 |
| C38 | "formerly Le Chat"; "Every web-sourced response comes with its references"; Enterprise "self-hosted, in your private cloud, or on-premises" | VERIFIED | https://mistral.ai/news/vibe-agent/ ; https://docs.mistral.ai/vibe/work/web-search-open-url ; https://mistral.ai/pricing/ | n/a | Exact |
| C39 | Skills: "reusable instructions and resources", `SKILL.md`, "any user can create one and share it", admins force-enable, deep research built in | NEEDS_SOURCE | https://docs.mistral.ai/vibe/work/skills | n/a | The docs don't say who may create Skills. R9 |
| C40 | Free, Pro $14.99, Team $24.99/user/mo, Enterprise contact; students $5.99 for up to 12 months | VERIFIED | https://mistral.ai/news/vibe-agent/ ; https://mistral.ai/pricing/ | n/a | FAQ: "$5.99 / month (normally $14.99)". Team has a 2-user minimum |
| C41 | Voice mode transcribes speech "into text that you can review, edit, and send as a prompt"; no spoken replies | VERIFIED | https://docs.mistral.ai/vibe/work/voice-mode | n/a | Ruling 4 |
| C42 | "only Enterprise customers are opted out by default" | CONTRADICTED | https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models ; https://docs.mistral.ai/vibe/work/voice-mode | n/a | Team voice is not used for training by default. R4 |
| C43 | Interprets photos etc. on every plan; code interpreter CSV/XLSX/JSON and charts, paid only; "100+ connectors"; any remote MCP server; Gmail, Slack, Notion, Outlook, SharePoint, Linear; admins can disable | VERIFIED | https://docs.mistral.ai/vibe/work/files-and-canvas ; https://docs.mistral.ai/vibe/work/code-interpreter ; https://mistral.ai/pricing/ ; https://docs.mistral.ai/vibe/work/connectors | n/a | Exact |
| C44 | Enterprise SAML SSO and detailed usage logs; "SOC 2 Type II and ISO 27001/27701 frameworks" | VERIFIED | https://mistral.ai/pricing/ ; https://help.mistral.ai/en/articles/347638-do-you-have-soc-2-or-iso-27001-certification | n/a | Link redirects twice. R16 |
| C45 | "We found no SCIM or retention control in the pages we read." | CONTRADICTED | https://docs.mistral.ai/admin/overview | n/a | SCIM "available in private preview". Not credited. R5 |
| C46 | Mistral pricing clarity 8 (no metered charges) | CONTRADICTED | https://mistral.ai/pricing/ | n/a | "Extend usage with PAYG credits ... at API rate" → 7. R3 |
| C47 | Renamed May 28, 2026; plan, history and settings carry over; chat.mistral.ai; Chat mode "will soon be sunset" | VERIFIED | https://mistral.ai/news/vibe-agent/ | n/a | Facts match; the quote is not verbatim. R10 |
| C48 | Meta AI covers all six jobs per its App Store listing | VERIFIED | https://apps.apple.com/us/app/meta-ai/id1558240027 | n/a | Includes "Upload docs, PDFs, or spreadsheets for summaries, comparisons, or analysis" |
| C49 | "Meta AI will still be free for everyday use"; Meta One adds more image and video generation | VERIFIED | https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/ | n/a | Link redirects. R16 |
| C50 | Voice "with support for 13 languages"; "real-time answers on anything you see with live AI" | VERIFIED | https://apps.apple.com/us/app/meta-ai/id1558240027 | n/a | Exact |
| C51 | Meta One Core $7.99/mo, Premium $19.99/mo; "may vary by region, by app, and by account" | VERIFIED | Meta One post (above) | n/a | Exact |
| C52 | Since Dec 16, 2025, Meta uses "your interactions with AI at Meta to personalize the content and ads you see" | VERIFIED | https://about.fb.com/news/2025/10/improving-your-recommendations-apps-ai-meta/ | n/a | Rolling out "in most regions" |
| C53 | Sensitive topics are not used for ads; Ads Preferences | VERIFIED | same | n/a | Exact |
| C54 | meta.ai and Meta's help center did not load | VERIFIED | curl: https://www.meta.ai/ → 403 | n/a | Disclosed |
| C55 | Duck.ai "private conversations with 3rd-party AI chat models, anonymized by us"; free models from OpenAI, Anthropic and Mistral AI; voice with spoken replies; image and PDF uploads; "not used to train chat models" | VERIFIED | https://duckduckgo.com/duckduckgo-help-pages/duckai ; .../duckai/chat-models ; .../duckai/is-duckai-voice-chat-private ; .../duckai/ai-chat-privacy | n/a | Exact |
| C56 | Metadata removed; providers "Delete your prompts and responses immediately after generating a reply," "with exceptions where the law requires retention" | VERIFIED | https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy | n/a | The exceptions are wider than law (malicious use, 1-hour caching). R12 |
| C57 | Free with a daily limit; Plus $9.99/$99.99, Pro $19.99/$199.99 (March 2026); Pro adds Claude Opus 5.5 and GPT-5.6 Sol | VERIFIED | https://duckduckgo.com/duckduckgo-help-pages/duckai/usage-limits ; https://spreadprivacy.com/pro-subscription/ ; .../duckai/chat-models | n/a | Ruling 7 |
| C58 | "We found no in-chat web search in Duck.ai's help pages" (jobs 8) | CONTRADICTED | https://duckduckgo.com/updates | n/a | Q3 2026: "access tools like image creation and web search" → jobs 9. R1 |
| C59 | Voice via OpenAI; "Audio is not stored by DuckDuckGo or by OpenAI"; chats saved locally; "You can disable chat history at any time in Duck.ai settings"; U.S., Canada, E.U., U.K. | VERIFIED | .../is-duckai-voice-chat-private ; .../duckai/recent-chats ; https://spreadprivacy.com/pro-subscription/ | n/a | Exact |
| C60 | "without DuckDuckGo storing their chats" | NEEDS_SOURCE | https://duckduckgo.com/duckduckgo-help-pages/duckai/recent-chats | n/a | Local by default; optional E2E-encrypted sync stores chats on DuckDuckGo servers. R13 |
| C61 | DeepSeek Search and DeepThink; "vision mode"; free; no paid chat plan | VERIFIED | https://www.deepseek.com/en/ ; https://apps.apple.com/us/app/deepseek-ai-assistant/id6737597349 | n/a | Vision is in version notes (ruling 6) |
| C62 | The API "now supports web search and fetch"; public API price list | VERIFIED | https://www.deepseek.com/en/ ; https://api-docs.deepseek.com/quick_start/pricing/ | n/a | Exact |
| C63 | Data stored "in People's Republic of China"; training purpose; kept "for as long as you have an account"; opt-out right with no in-app setting | VERIFIED | https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html | n/a | Opt-out is "by emailing us at privacy@deepseek.com" |
| C64 | No voice conversation (voice input only); "V4.1-Flash-1017" | VERIFIED | privacy policy; https://www.deepseek.com/en/ | n/a | Exact |
| C65 | Brave Search for current info; "Analyze PDFs, Google Docs, and Google Sheets" | VERIFIED | https://brave.com/leo/ | n/a | Fact verified; the quote is not verbatim. R11 |
| C66 | Models from Mixtral, Anthropic's Claude and Meta's Llama; your own local or remote model | VERIFIED | https://brave.com/leo/ | n/a | Ruling 3 |
| C67 | Free needs no account; Premium $14.99/mo or $149.99/yr, 7-day trial | VERIFIED | https://brave.com/leo/ ; https://brave.com/premium/ | n/a | Exact |
| C68 | Voice-to-text on iOS; no image input mentioned; no business plan | VERIFIED | https://brave.com/leo/ | n/a | The "For businesses" section covers Search API, Ads and Group Policy only |
| C69 | Doesn't keep or share chats or train on them; local history; temporary chats; Premium account unlinkable | VERIFIED | https://brave.com/leo/ | n/a | Exact |
| C70 | HuggingChat "chat app powered by open source AI models", 128 models, a router | VERIFIED | https://huggingface.co/chat/ | n/a | Showed 129 today, so the count drifts. R18 |
| C71 | Notion AI on the "$20 per member Business plan" | VERIFIED | https://www.notion.com/pricing | n/a | Free and Plus: "Trial of Notion AI" |
| C72 | Qwen Chat shows only an app download page; Kimi shows a Chinese interface with no prices | VERIFIED | https://chat.qwen.ai/ ; https://www.kimi.com/ | n/a | Exact |
| C73 | Gemini Notebook, "Research and writing assistant", on the free plan | VERIFIED | https://gemini.google/us/subscriptions/?hl=en | n/a | Exact |
| C74 | Claude Code "included from Claude Pro" | VERIFIED | https://claude.com/pricing | n/a | Not on Free |
| C75 | 10 seats: ChatGPT $200, Claude $200, Gemini $210, Microsoft $210 + plan, Mistral $249.90, Grok $300, Perplexity $400 | VERIFIED | pricing pages above; https://learn.chatgpt.com/docs/pricing | n/a | Arithmetic correct |
| C76 | "On our rubric, Claude and Gemini have the strongest free plans" | OPINION | rubric; https://apps.apple.com/us/app/meta-ai/id1558240027 | n/a | The rubric doesn't score this, and Meta AI is also free with six jobs. R8 |
| C77 | Copilot can "retrieve information from the Bing search service" | VERIFIED | https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements | n/a | Exact |
| C78 | Brave's Leo page advises checking answers | VERIFIED | https://brave.com/leo/ | n/a | "Always double-check Leo's responses" |
| C79 | ChatGPT Go $8, "may include ads"; Claude Pro $17 annual; both business plans $20 annual; Claude voice in beta | VERIFIED | https://learn.chatgpt.com/docs/pricing ; https://chatgpt.com/pricing/ ; https://claude.com/pricing | n/a | Exact |
| C80 | Claude, Gemini and Perplexity score the same on both pages (9.5, 9.4, 9.2); Microsoft 9.5 vs 8.7 by scope | VERIFIED | tech-listicle-team/articles/ai-tools/final.md | n/a | Ruling 8 |
| C81 | "Four criteria use the same rules as our top 10 AI tools list" | NEEDS_SOURCE | /ai-tools/ final.md rubric table | n/a | Criteria 2 and 5 are worded differently. R15 |
| C82 | "Google does not state Gemini Enterprise's billing basis" | VERIFIED | https://gemini.google/us/subscriptions/?hl=en | n/a | "per seat per month", no term |
| C83 | Duck.ai's price comes from the March 2026 announcement because the help pages list none | VERIFIED | https://spreadprivacy.com/pro-subscription/ ; Duck.ai help pages | n/a | Disclosed |
| C84 | App Store listings used where vendor sites didn't load (Grok, Meta AI, DeepSeek) | VERIFIED | listings above; meta.ai 403 | n/a | Ruling 6 |
| C85 | Published scores and order: Grok 8.9 (#5), Mistral Vibe 8.6 (#6), Meta AI 8.1 (#7), Duck.ai 8.0 (#8) | CONTRADICTED | recomputation above | n/a | 9.1, 8.5, Duck.ai 8.3 (#7), Meta AI 8.1 (#8). R1 to R3 |

## Audit results

- 3 Source quality: ✓ Primary vendor sources throughout: docs, pricing pages, help centers, trust and privacy pages, the vendors' own blogs, and vendor-written App Store listings (disclosed). No listicles, affiliates or aggregators are used as evidence.
- 4 Product claims: ✗ Three score inputs are wrong (C37, C46, C58) and three text claims are contradicted or outdated (C30, C42, C45). Everything else matches, including all prices.
- 5 Competitor claims: ✓ Comparisons are factual and scoped. Superlatives ("lowest paid entry") check out. No weaknesses are invented. The limitations quote vendor pages.
- 6 Technical accuracy: ✓ SCIM, SAML SSO, MCP, Graph grounding, EDP, the EU Data Boundary, ZDR, code execution and BYOM are described correctly. The "dictation doesn't count as voice" rule is applied correctly.
- 7 Outdated information: ⚠ The Grok connector standout reflects the Dec 2025 post, not current docs (C30). The Le Chat rename is handled correctly here. The live /ai-tools/ page still uses the old name (Needs human input 1).
- 8 E-E-A-T: ⚠ 7/10. See the header notes. Fixing R1 to R7 should reach 8.
- 9 Search intent: ✓ Commercial investigation. The short answer names the #1 pick and two alternatives, then come a ranked table with prices, SSO and free tier, and a like/differs angle for each tool that matches the brief. It is clearly separate from /chatgpt-alternatives/ (no migration content) and /ai-tools/ (no coding or automation tools).
- 10 SEO: ⚠ H1 "The 10 best AI tools like ChatGPT for 2026". The SEO title "Best AI tools like ChatGPT | TheDevEdit" is 39 characters. The meta description is 156 characters and accurate. The slug is approved. The primary keyword appears in the first sentence. No H2 carries the keyword, because the template fixes the H2 wording (acceptable, "where natural"). The secondary keywords "apps like ChatGPT", "sites like ChatGPT" and "AI chatbots like ChatGPT" appear 0 times. Optional: use one naturally in the dek or an FAQ. There is one live internal link (/ai-tools/, 3 placements), and every other link is [LINK PENDING] with a queue.md slug, per Human input 5.
- 11 AEO: ✓ The short answer comes about 100 words in, after a 62-word dek (template structure, same as /ai-tools/). It includes a comparison table, 4 numbered steps, and 5 genuine FAQs. R8 and R10 fix two FAQ answers.
- 12 GEO: ⚠ Facts are dated and name their entity, and the rubric, weights, tie-break and N/A rule are published. The published order is not reproducible until R1 to R3 are applied.
- 13 Entities: ✓ Official names are used (Microsoft Copilot, Copilot Chat, Google AI Plus, Mistral Vibe, The X Subscription, SpaceXSI, Duck.ai). The excluded-vendor scan (all 305 rows, names and domains, word-bounded) found only "Cursor", an allowed exception, in the xAI usage-pool sentence. R2 must not name GitHub.
- 14 Fluff: ✓ The forbidden-word scan found 0 hits, and there are 0 em dashes. DeepSeek's "V4.1-Flash-1017" sentence adds little, but it does date the model. Optional to cut.
- 15 Directness: ⚠ Non-blocking. Several sentences run past 35 words: How to choose step 4, the Microsoft PRICING bullet, and the Grok and Duck.ai summaries. LIMITATIONS bullets for Microsoft, Claude and Duck.ai each list 3 limits, where the template asks for 1 to 2. How to choose step 2 has 3 sentences against the template's 1 to 2.
- 16 Human writing: ⚠ The "Like ChatGPT, ... Where it differs, ..." frame opens all 10 summaries (R17). Otherwise the writing is plain, specific and free of forced casualness.
- 17 Repetition: ⚠ Same as 16. The facts in each entry are distinct, but the sentence frame repeats.
- 18 Listicle: ⚠ The count matches the title (10). The methodology, inclusion criteria and tie-break are stated. The order must be corrected (C85). Every entry has a distinct reason for inclusion. The vendor-review and affiliate disclosures are present.
- 19 Introduction: ⚠ The 62-word dek states the scope and method, but overstates job coverage (R6).
- 20 Conclusion: ✓ None. The page ends with How to choose, the FAQ and the footer, as the template sets.
- 21 FAQ: ⚠ 5 genuine questions with 2 to 4 sentences each. R8 (rubric overreach) and R10 (non-verbatim quote) apply.
- 22 Links: ⚠ I checked about 60 unique external URLs.
  - 8 redirect, and R16 gives their final URLs.
  - Perplexity URLs return 403 to curl (bot protection) but load through WebFetch.
  - meta.ai returns 403 (bot protection).
  - App Store URLs return 429 to curl (rate limit) but load through WebFetch.
  - None are broken, and the anchors are descriptive.
  - https://thedevedit.com/ai-tools/ returns 200.
- Brief compliance:
  - ✓ Docs-only wording: every "test" hit is a negation or an HTML comment, and there is no /how-we-test/ link.
  - ✓ House byline and the exact author bio.
  - ✓ The trust line links #how-we-evaluated.
  - ✓ Screenshot markers are present.
  - ✓ Page-structure section 1 is complete with the Human input 7 additions: the SSO column and the score breakdowns.
  - ✓ The approved slug is unchanged.
- Sibling consistency (/ai-tools/ final.md): ✓ No contradicting facts for Claude, Gemini, Perplexity, Microsoft, Notion AI, Claude Code, Gemini Notebook, HuggingChat or Mistral pricing. The only conflict is the old "Mistral Le Chat" name on the live page (Needs human input 1). Cursor's "$8 Plus plan is limited to Grok models" there is consistent with the shared Grok/Cursor usage pool here.

## Previous instructions check

N/A (cycle 1).

## Proposed additions to content.md

- **A repeated entry frame such as "Like <reference>, X does A. Where it differs, B."** used in every listicle entry. Instead, lead with the item's distinct fact and state the difference directly ("Its paid tiers are Microsoft 365 subscriptions"). Use the frame in no more than a few entries.
- **"Where it differs," as a stock sentence opener.** Instead, name the difference ("Unlike X, ..." once at most, or just state the fact).

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
