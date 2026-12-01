VERDICT: REVISE
CYCLE: 1
E-E-A-T: 7/10 (Experience 4, Expertise 8, Authoritativeness 8, Trust 7). Expected 8/10 once R1 to R8 are applied.
GEMINI LAYER: SKIPPED (quota 0, HTTP 429; lead instruction. No Gemini call was made and no Gemini output is used)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 67 (VERIFIED 55, NEEDS_SOURCE 0, OUTDATED 3, CONTRADICTED 7, UNVERIFIABLE 1, OPINION 1, MARKETING_CLAIM 0)

Audit date: 2026-11-14. Method:
- I fetched every cited URL with curl (status code, redirects, final URL) and matched every quoted string in the draft against the fetched text with a script.
- Rows that the sibling audits verified today (AT-C07, L14, AT-C52/53/55, AT-C62/63, AT-C70, AT-C82, AT-C147, F82, F83) were accepted without a refetch.
- All prices were re-checked.
- The Comet permissions article is behind Cloudflare for curl, so I read it through WebFetch.
- I ran the draft through `scripts/final-to-content.mjs` and the card-lead split from `build-tools-page.mjs` to check the new 1.6 layout.
- Excluded-vendor scan: the draft contains no name or domain from `excluded-vendors.md`. Meta is not on the list. "Cerebral Valley (Meta hackathon)" is a different company.

## Blocking issues

1. **Zapier Agents is being migrated, and the draft doesn't say so** (C60).
   - Zapier's guide, updated Oct 1, 2026, says: "Zapier is migrating Agents (agents.zapier.com) to AI by Zapier". Under AI by Zapier, each agent becomes a step in a Zap, billed in tasks. Zapier "has not set a date to turn off Agents yet."
   - Both Zapier help pages the draft cites (activity review and approval steps) open with "Zapier is moving Agents to AI by Zapier."
   - content.md 10 requires a product-status check, so ranking #7 with Agents Pro pricing and no migration note is outdated.
   - Evidence: https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier. Fix: R1.
2. **The #7 score uses a deduction that doesn't apply to agents** (C55). Zapier's pricing-clarity 8 includes −1 for pay-per-task overage. Zapier's own sources say agent use doesn't touch that overage:
   - "Using activities does not affect your Zapier task usage" (https://zapier.com/pricing.md).
   - "If you reach your plan's activity limit: Your agents will no longer run." (https://help.zapier.com/hc/en-us/articles/26559132765325-How-is-Zapier-Agents-usage-measured)
   - Corrected score: pricing clarity 9, total 1.80 + 1.40 + 1.20 + 1.35 + 2.00 = **7.75, which rounds to 7.8**. Zapier stays #7. Fix: R2.
3. **"App access controls and action restrictions" is contradicted for Agents** (C58). Zapier's pricing FAQ says: "Zapier Agents doesn't currently support app and action restrictions that may be in place on an Enterprise account." Fix: R3. The admin-limit control (oversight c) is still credited, from Zapier's Oct 22, 2026 app-access article, which covers "Zap workflows and Agents".
4. **The Perplexity scope is applied unevenly** (C3, C31).
   - The draft says the Comet Assistant and Personal Computer "are sold under the same plans" as Computer. It credits the Comet Assistant for browser actions and two oversight controls.
   - But Perplexity's pricing page shows the Comet Assistant ✓ on **Free**, Pro and Max (raw HTML: `pplx-icon-check` in all three columns of the "Comet Assistant" row).
   - Meanwhile the table says FREE TIER "No", and FAQ 2 says Perplexity gives free accounts only one-time turns.
   - Evidence: https://www.perplexity.ai/hub/pricing. Fix: R4. This may change #1.
5. **Microsoft: "we found no code execution" is contradicted** (C42).
   - Microsoft's own license page says Copilot Code comes under the same license and billing as Cowork: "access to Copilot Cowork and Copilot Code via usage-based billing".
   - Microsoft Learn says "Copilot Code writes and runs the software for you". It is "a preview feature" (Frontier).
   - Evidence: https://learn.microsoft.com/en-us/copilot/plan/copilot-overview and https://learn.microsoft.com/en-us/copilot/code/overview. Fix: R5. The score is unchanged if previews are excluded, and no credited feature is a preview (checked).
6. **Manus: ownership change and data deletion are omitted** (C40). A primary source now exists. Manus's Aug 11, 2026 note says:
   - "Manus will soon return to operating as an independent company".
   - "This is part of our separation from Meta".
   - Data some users generated on or after Dec 29, 2025 "will be deleted" on Aug 23 to 24, 2026.
   - Evidence: https://manus.im/blog/a-note-to-our-users. Fix: R6. This is my ruling on the writer's open item, given below.
7. **The build breaks on three Also considered cards and drops a scope sentence.**
   - `final-to-content.mjs` removes any sentence that contains `[LINK PENDING]`, and it splits sentences at dots inside URLs.
   - Result: the Claude Code, Microsoft Copilot Studio and n8n cards come out truncated mid-URL (for example `[included from Claude Pro and on Team](https://claude.`).
   - The sentence "single-job coding and customer-service agents are out of scope" disappears from How we evaluated.
   - The build also stops with "unknown filter Desktop app". Fix: R10 and R14 (tested; the fixed text builds cleanly).
8. **The How we evaluated H2 understates the scored set** (C2). "Seven AI agents, one published rubric." Eight agents were scored ("Eight candidates passed"; Lindy scored 7.4). This is the same issue as audit-7 R1 on /ai-tools-like-chatgpt/. Fix: R9.

## Rulings on the writer's open items

- **Manus ownership:** a vendor-risk note is needed, and Manus's own Aug 11, 2026 note is the source (R6). Neither Manus nor Meta is on `excluded-vendors.md`, so both may be named.
- **#7, Zapier vs Lindy:** do **not** credit Lindy's Artifacts as finished files.
  - research.md's rule ("hosted web pages alone don't count") was written before scoring.
  - Lindy's docs say Artifacts are "Live pages Lindy builds and hosts for you" and it "doesn't hand back a file to open".
  - The published rubric row must show that exclusion (R13).
  - After R2, the ranking no longer depends on this ruling: Zapier 7.75 beats Lindy 7.40, and would still beat Lindy at 7.70 if Artifacts were credited.
- **Redirects:** two links redirect (R12). All other 43 URLs return 200 with no redirect. The learn.chatgpt.com get-started URL does not redirect (curl: 200, 0 redirects).
- **Manus prices:** the pricing page still renders no plans (curl and WebFetch). Manus's Help Center, modified 2026-11-10, does list prices: Free "300 credits provided daily" and Pro "Starting from $20/month (Enjoy a 17% discount with annual billing)". Use it (R7). This makes the free-and-entry 10 firmer, because Pro alone is ≤ $25.
- **Ties and recompute:** I recomputed every row with the published weights and half-up rounding. As drafted, the arithmetic is right: 9.70 / 9.55 / 9.55 / 9.30 / 8.30 / 8.25 / 7.60, and Lindy 7.40. Both tie-breaks were applied correctly. After R2, Zapier is 7.75 → 7.8. R4 may change Perplexity.

## Revision instructions

**R1 (blocking). Zapier migration.** Source for all quotes: https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier
- **Zapier review, summary paragraph.** After "…though its admin controls score full marks." add:
  `Zapier is also [moving Agents to AI by Zapier](https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier), an agent step inside the Zap editor that uses task-based pricing, and it "has not set a date to turn off Agents yet."`
- **Zapier LIMITATIONS.** Replace the whole field with:
  `- **LIMITATIONS:** After migration, each agent runs as a single AI by Zapier step in a Zap and is billed in Zapier tasks instead of a separate Agents subscription ([Zapier's migration guide](https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier)). Until then, you build approval into the agent's instructions, for example ["ask for my confirmation through \[messaging app\] before continuing to the next instructions"](https://help.zapier.com/hc/en-us/articles/41776074420493-Add-approval-steps-to-your-agent-s-instructions), and the agent needs a messaging app to reach you.`
- **Zapier show-more, paragraph 1.** Start it with the sentence removed from LIMITATIONS: `We found no Zapier page that says agents click or fill in forms on websites, run code or create files.`
- **How to choose, step 1.** Change "for apps you already connect to Zapier, Zapier Agents." to "for apps you already connect to Zapier, Zapier Agents (which Zapier is moving into AI by Zapier steps in Zaps)."
- **FAQ 4.** Change "Zapier counts agent activities separately from Zap tasks," to "Zapier counts Agents activities separately from Zap tasks (AI by Zapier, its replacement, bills agent steps in tasks),".

**R2 (blocking). Zapier pricing clarity is 9, and the price quotes need the human-facing pages.**
- **Score.** Set pricing clarity to 9, so the score becomes 7.8. Change three places: SCORE BREAKDOWN `Pricing clarity 8` → `Pricing clarity 9`; the review line `**7.6 /10**` → `**7.8 /10**`; and the table SCORE `7.6` → `7.8`. Update research.md: criterion 4 row, score sheet, arithmetic line, and the Gaps 7 sensitivity.
- **Why the quotes must move.** "~$33.33/mo (annual)" and "a single agent run is capped…" appear only in the markdown version Zapier serves to AI fetchers (https://zapier.com/pricing.md). Readers who click https://zapier.com/pricing don't see them.
- **PRICING, sentence 1.** Replace `Agents Pro ["starts at ~$33.33/mo (annual)"](https://zapier.com/pricing) with 1,500` with `[Agents Pro costs $33.33/mo billed annually ($400 a year)](https://zapier.com/pricing) with 1,500`.
- **PRICING, last sentence.** Replace "…and Enterprise (contact sales), and paid plans can pay per task past their limit." with:
  `…and Enterprise (contact sales). Agent activities don't use Zap tasks, and when an account reaches its activity limit, Zapier says ["Your agents will no longer run."](https://help.zapier.com/hc/en-us/articles/26559132765325-How-is-Zapier-Agents-usage-measured)`
- **STANDOUT FEATURE.** Replace the field with:
  `- **STANDOUT FEATURE:** A free tier with a per-run cap. [Zapier's usage guide](https://help.zapier.com/hc/en-us/articles/26559132765325-How-is-Zapier-Agents-usage-measured) gives the Free plan 400 activities a month and 10 per run (40 on paid plans), a safeguard that "prevents a single run from consuming your entire monthly quota." Activities are counted separately from Zap tasks.`
- **Table PRICING cell.** `Free; Agents Pro from ~$33.33/mo (annual)` → `Free; Agents Pro $33.33/mo (billed annually)`.

**R3 (blocking). Zapier admin controls, show-more paragraph 1.** Replace "Team adds SAML SSO and a 6-month audit log, and Enterprise adds SCIM, a 1-year audit log, custom data retention, app access controls and action restrictions ([Zapier pricing](https://zapier.com/pricing))." with:
`Team adds SAML SSO and a 6-month audit log, and Enterprise adds SCIM, a 1-year audit log and custom data retention ([Zapier pricing](https://zapier.com/pricing)). Enterprise admins can also [limit which apps members use in Zaps and Agents](https://help.zapier.com/hc/en-us/articles/45852792795917-Configure-app-access-settings-for-your-Enterprise-account), though Zapier's pricing FAQ says Agents "doesn't currently support app and action restrictions" on Enterprise accounts, so confirm with Zapier first.`
In research.md, re-source oversight (c) for Zapier to the app-access article.

**R4 (blocking). Perplexity scope and free tier.**
- **Summary sentence.** Replace "…and Personal Computer (its Mac mode), which are sold under the same plans." with:
  `…and Personal Computer (its Mac mode), which Perplexity sells alongside Computer; its [pricing page](https://www.perplexity.ai/hub/pricing) lists the Comet Assistant on Free, Pro and Max.`
- **Decide the free-and-entry score.** Look in Perplexity's own help center for a page saying the **Free** plan's Comet Assistant acts on websites (click, type, fill forms). Third-party reports conflict, and I found no Perplexity page that settles it.
  - **If found:** set free and entry to 10. Perplexity becomes 3.00 + 2.00 + 1.50 + 1.35 + 2.00 = **9.85, which rounds to 9.9, and takes #1** (ChatGPT #2, Claude #3).
    - Then rewrite: the short answer, the quick picks, the table and review order and ranks, and the tie paragraph (only Microsoft vs Notion remains).
    - Also rewrite: "ChatGPT Work and Manus are the only agents here that score 10" (it becomes three agents), and the R11 lead ("one of two agents here with full marks…").
  - **If not found (default):** keep 8, and add after the scope sentence in How they are ordered:
    `Free access needs a documented free way to run the agent's actions: Perplexity lists the Comet Assistant on its Free plan, but we found no Perplexity page saying the free Assistant acts on websites, so Perplexity scores 8.`
- **Table FREE TIER cell.** `No (one-time free turns on some accounts)` → `Comet Assistant only (Computer: one-time free turns)`. With option A, use `Yes (Comet Assistant; Computer is paid)`.
- **FAQ 2.** Replace "Claude Cowork, Microsoft Copilot Cowork and Notion's agents need a paid plan, and Perplexity gives some free accounts only a limited number of one-time turns." with:
  `Claude Cowork, Microsoft Copilot Cowork and Notion's agents need a paid plan. Perplexity's Free plan includes the Comet Assistant in its browser, but Computer needs a paid plan beyond a one-time allowance of free turns on some accounts.`

**R5 (blocking). Microsoft Copilot Code and a rule for previews.**
- **Microsoft summary.** Replace "It ranks fifth because we found no code execution, it can't use files on your computer, and it is sold only on top of a Microsoft 365 Copilot license." with:
  `It ranks fifth because Microsoft's coding agent, [Copilot Code](https://learn.microsoft.com/en-us/copilot/code/overview), is still a Frontier preview and previews don't count here, Cowork can't use files on your computer, and it is sold only on top of a Microsoft 365 Copilot license.`
- **How they are ordered.** After "…and a job or control counts if the vendor documents it for any of them." add: `Preview and early-access features don't count.`
- **research.md.** Note the preview rule in the Microsoft code cell of criterion 1.

**R6 (blocking). Manus status note.** Add as the last paragraph of Manus's show-more section:
`Manus is separating from Meta, which acquired it on December 29, 2025. In an [August 11, 2026 note to users](https://manus.im/blog/a-note-to-our-users), Manus said it "will soon return to operating as an independent company" and would delete data some users generated on or after that date, to comply with regulatory requirements in specific jurisdictions.`
In research.md, update Gaps 2 and the excluded-vendor row: Meta and Manus are not on the list.

**R7 (required). Manus prices from the official Help Center.**
- **PRICING.** Replace the field with:
  `- **PRICING:** As of November 2026, [Manus's help center](https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus) lists a Free plan with 300 credits a day and Pro from $20/mo (17% off billed annually), and ["Manus Team starts from US$20 per seat per month or US$200 per seat per year"](https://manus.im/team), with 4,000 credits per seat per month pooled across the team. Add-on credit packs are sold on top, and Enterprise is scoped by sales.`
- **Table.** PRICING `Team from $20/seat/mo or $200/seat/yr` → `Pro from $20/mo; Team from $20/seat/mo`. FREE TIER `Yes (limited monthly credits)` → `Yes (300 credits a day)`.
- **FAQ 2.** "Manus Free includes limited monthly credits" → "Manus Free includes 300 credits a day".
- **How we evaluated.** Replace "we used Manus's other official pages and say so in the review." with "we used Manus's help center, Team page and security page instead."

**R8 (required). Manus STANDOUT FEATURE, last sentence.** The source says these actions need "approval, by you or by the automatic review" (https://manus.im/docs/features/desktop.md). Replace "In both approval modes, network access and changes outside the task's folder still need your OK." with:
`In both approval modes, network access and changes outside the task's folder still need approval, from you or, in "Approve for me," from Manus's automatic review.`

**R9 (required). How we evaluated H2.** `## Seven AI agents, one published rubric.` → `## Seven ranked agents, one published rubric.` The word count is the same.

**R10 (required, build). Keep each pending-link marker in its own sentence.** Tested with `final-to-content.mjs`: each fix below builds cleanly.
- **How we evaluated.** Replace "Agent builders and frameworks belong on our agentic AI platforms list [LINK PENDING: /agentic-ai-platforms/], and single-job coding and customer-service agents are out of scope." with:
  `Agent builders, frameworks, and single-job coding and customer-service agents are out of scope. Builders and frameworks belong on our agentic AI platforms list [LINK PENDING: /agentic-ai-platforms/].`
- **Claude Code card.** Replace with:
  `` - `CC` **Claude Code**: Anthropic's coding agent, [included from Claude Pro and on Team](https://claude.com/pricing); coding agents are out of scope here. They belong in our AI coding assistants list [LINK PENDING: /ai-coding-assistants/]. ``
- **Copilot Studio card.** Replace the tail ", a builder for our agentic AI platforms list [LINK PENDING: /agentic-ai-platforms/]." with:
  `, a builder rather than a finished agent. Builders belong on our agentic AI platforms list [LINK PENDING: /agentic-ai-platforms/].`
- **n8n card.** Replace with:
  `` - `n8` **n8n**: Workflow automation with an [AI Agent node and human approval for tool calls](https://n8n.io/pricing/), a workflow builder rather than a finished agent. It is covered in our AI automation tools list [LINK PENDING: /ai-automation-tools/]. ``

**R11 (required, new 1.6 lead). ChatGPT Work summary.**
- **The problem.** With the build's split rule, the card lead is only the first sentence: 20 words, below the 25 to 40 range. It carries no finding.
- **"Agent mode" is the wrong name.** No OpenAI page calls ChatGPT Work "agent mode", and that was the name of OpenAI's earlier ChatGPT agent.
- **Fix.** Replace the summary paragraph with:
  `ChatGPT Work is OpenAI's agent inside ChatGPT for longer, multi-step tasks, and the only one here with full marks for agent jobs, oversight, free access and admin controls. OpenAI says it ["brings the technology behind Codex into ChatGPT"](https://learn.chatgpt.com/docs/enterprise/work-admin-faq), and on the desktop app Work ["can also use local files, apps, and the browser"](https://learn.chatgpt.com/docs/get-started-with-work). The [Free plan includes limited desktop access](https://chatgpt.com/pricing/).`
- **Result.** The first sentence is 28 words, and it works alone as the card lead.
- **Other leads.** Checked with `splitLead`: Perplexity 24, Manus 42, Microsoft 38, Notion 37 and Zapier 27 words. Each first sentence works alone. For Claude, see R16.

**R12 (required). Redirected links.**
- Replace all three instances of `https://support.claude.com/en/articles/13455879-use-cowork-on-team-and-enterprise-plans` with `https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans`.
- Replace both instances of `https://support.google.com/gemini/answer/16596215?hl=en` with `https://support.google.com/gemini/answer/17094507?hl=en`. It is the same article, "Manage your tasks & workflows in Gemini Apps", and the content is unchanged.

**R13 (required). Agent jobs rubric row.** Replace "creating documents, spreadsheets or slide decks;" with:
`creating documents, spreadsheets or slide decks you can open or edit (hosted web pages alone don't count);`
This makes the Lindy ruling visible on the page.

**R14 (required, build). Comparison table filters.** The build stops with "unknown filter Desktop app". Change `Filters: Free tier · Desktop app · Business plan with SSO.` to `Filters: Free tier · Business plan with SSO.`. Alternatively, the lead can add a `Desktop app` entry to `FILTER_MAP` (see N2).

**R15 (required, small). Claude: support "approval modes an admin can lock down".** The short answer and WHO IT'S FOR make this claim, but the review never cites it. Start Claude's show-more paragraph 2 with:
`Admins can also turn off "Automatically approve" mode, and Anthropic says it then ["doesn't appear in your members' mode selector."](https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans)`

**R16 (optional). Claude lead.** The card lead is currently 44 words. Replace the summary with:
`Claude Cowork is Anthropic's agent for everyday knowledge work, with approval modes an admin can restrict. Anthropic says it ["uses the same agentic architecture that powers Claude Code, with no terminal required"](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork). Its cloud work runs "in an isolated environment on Anthropic's servers, separate from your computer and your network," and on the desktop app it also works with your local files directly.`
The new lead is 32 words.

**R17 (optional). Microsoft PRICING, promo sentence.** Replace "A promotional $18 yearly price applies to existing Business customers' first year, July 1 to December 31, 2026." with:
`Existing Microsoft 365 Business customers who buy between July 1 and December 31, 2026 pay a promotional $18 per user per month, billed yearly, for the first year.`
Source: https://www.microsoft.com/en-us/copilot/pricing/business ("available between July 1, 2026, and December 31, 2026"; "promotional pricing applies to the first year only").

**R18 (housekeeping).**
- Update the line-124 comment to the new 1.6 layout: `<!-- 1.6 Card = rank, initials, name, best-for tag, lead (first 1 to 2 sentences of the summary), score, Visit. Everything else, including text between SHOW MORE markers, renders below the card in continuous scroll. -->`
- Recount `word_count` after the edits with the sibling counting method (the current text counts 5,113, not 5,150). Read time = round(words ÷ 225).
- Add the new sources to research.md's claim table: Zapier migration, usage and app-access articles; zapier.com/pricing.md; Manus note and help-center pricing; Copilot Code overview; the Perplexity pricing Comet row; and Claude's Auto-mode setting.

## Needs human input

None blocking. Carried items (non-blocking per brief): the 7 screenshot markers and the submit-page URL.

## Claim table

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1 | "ranked by an editorial score from vendor documentation, not hands-on tests" | VERIFIED | research.md Methodology | n/a | Keep |
| C2 | "## Seven AI agents, one published rubric." / "Eight candidates passed." | CONTRADICTED | research.md score sheet (8 rows) | n/a | R9 |
| C3 | Comet Assistant and Personal Computer "which are sold under the same plans" | CONTRADICTED | https://www.perplexity.ai/hub/pricing (Comet Assistant ✓ Free/Pro/Max) | n/a | R4 |
| C4 | Score arithmetic and tie-breaks (9.55 tie, 8.30 vs 8.25) | VERIFIED | Recomputed, half-up | n/a | Inputs change per R2 (and R4 if option A) |
| C5 | "Claude, Perplexity and Microsoft get the same two scores on both pages" | VERIFIED | ai-tools-like-chatgpt/final.md lines 134, 160, 212 (Microsoft 8/9, Claude 9/10, Perplexity 9/10) | n/a | Keep |
| C6 | "ChatGPT Work and Manus are the only agents here that score 10" on free access; Microsoft 6 | VERIFIED (default R4) | Score sheet | n/a | Changes only with R4 option A |
| C7 | "ChatGPT Work is OpenAI's agent mode" | UNVERIFIABLE | No OpenAI page read uses "agent mode" for Work | n/a | R11 |
| C8 | Work "brings the technology behind Codex…", "can also use local files, apps, and the browser", Free limited desktop | VERIFIED | https://learn.chatgpt.com/docs/enterprise/work-admin-faq ; https://learn.chatgpt.com/docs/get-started-with-work ; https://chatgpt.com/pricing/ | n/a | Keep |
| C9 | Plan mode quotes ("asks questions…", "approve the plan…", "checks in…", "unsent for review") | VERIFIED | https://chatgpt.com/work/about/ | n/a | Keep |
| C10 | Free $0, Go $8, Plus $20, Pro from $100 ($100/$200/$500), Business $20 (2+, annual) / $25 monthly, Enterprise contact sales | VERIFIED | https://learn.chatgpt.com/docs/pricing (refetched) | n/a | Keep |
| C11 | Free and Go desktop only; Plus and up add web and mobile | VERIFIED | https://chatgpt.com/pricing/ ("Limited (desktop app)", "Desktop, web, and mobile") | n/a | Keep |
| C12 | "Work and Codex share one usage pool"; Plus, Pro, Business buy credits | VERIFIED | learn.chatgpt.com/docs/pricing ("ChatGPT Work and Codex share usage"; "Flexibly extend usage with ChatGPT credits") | n/a | Keep |
| C13 | Compliance Logs Platform, Enterprise and Edu, 30 days; "These records don't establish…"; "Keep the laptop online…" | VERIFIED | work-admin-faq ("retains data for 30 days"); get-started-with-work | n/a | Keep |
| C14 | Show-more capability quotes (actions across tools, spreadsheets, scheduled tasks, container) | VERIFIED | chatgpt.com/work/about/ ; get-started-with-work | n/a | Code and browser jobs also backed by "Execute: Run code, shell commands, browser automation" (work-admin-faq), which closes research Gap 6 |
| C15 | Admin quotes; Business SAML SSO and no training; Enterprise SCIM, Compliance API, retention; Dot | VERIFIED | work-admin-faq ; learn.chatgpt.com/docs/pricing ; chatgpt.com/pricing/ | n/a | Keep |
| C16 | Claude lead quotes; local files on desktop | VERIFIED | https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork ("Direct local file access") | n/a | Keep |
| C17 | Manual mode quote; delete permission | VERIFIED | same | n/a | Keep |
| C18 | "Always allow" for connector tools off by default; writes need approval per task | VERIFIED | https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans | n/a | URL per R12 |
| C19 | "approval modes an admin can lock down" (short answer, WHO IT'S FOR) | VERIFIED (uncited) | same: Allow "Automatically approve" mode setting; when off it "doesn't appear in your members' mode selector" | n/a | R15 |
| C20 | Pro $17/$20, Max $100, Ultra $200, Team $20/$25, Enterprise $20 annual with 20-seat min, "Usage cost scales…"; "2-seat Team" | VERIFIED | https://claude.com/pricing ("For teams of 2 to 150") | n/a | Keep |
| C21 | Local sessions "not subject to Anthropic's standard data retention policies" | VERIFIED | Team/Enterprise article | n/a | Keep |
| C22 | Browser, Excel and scheduled-task quotes; code in isolated environment; steering | VERIFIED | get-started article | n/a | Keep |
| C23 | Groups and custom roles; Compliance API quote and 30 days; egress caveat; BAA; beta on Team | VERIFIED | Team/Enterprise article | n/a | Keep |
| C24 | Team SSO and no training; SCIM, audit logs, retention Enterprise; Claude Code on same plans | VERIFIED | claude.com/pricing | n/a | Keep |
| C25 | Computer "independent digital worker…"; "a secure cloud sandbox." | VERIFIED | https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer | n/a | Keep |
| C26 | Comet per-site rules (Browser Control / Read Only / No Access); consent; "Always Allow"; Enterprise | VERIFIED | https://www.perplexity.ai/help-center/en/articles/13531023-managing-comet-assistant-permissions (WebFetch) | n/a | Keep |
| C27 | Pro $20/$200, Max $200/$2,000, Ent Pro $40/$400, Ent Max $325/$3,250 | VERIFIED | https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack ; hub/pricing ($17 and $167 a month annual) | n/a | Keep |
| C28 | Max 10,000 credits; consumer Pro none monthly; "Credit consumption varies…" | VERIFIED | what-is-computer | n/a | Keep |
| C29 | Computer doesn't undo connected-app changes; Personal Computer to Max first, April 2026 | VERIFIED | what-is-computer ; https://www.perplexity.ai/hub/blog/personal-computer-is-here (Apr 16, 2026) | n/a | Keep |
| C30 | Show-more: connectors, triggers, Personal Computer quotes, Comet blog quotes, Enterprise SSO/SCIM/audit/file deletion, admin off switch, one-time turns | VERIFIED | what-is-computer ; personal-computer-is-here ; https://www.perplexity.ai/hub/blog/comet-assistant-puts-you-in-control (Nov 14, 2025) ; https://www.perplexity.ai/enterprise | n/a | Keep |
| C31 | Table FREE TIER "No (one-time free turns…)"; FAQ 2 "Perplexity gives some free accounts only…one-time turns" | CONTRADICTED (incomplete) | hub/pricing: Comet Assistant ✓ on Free | n/a | R4 |
| C32 | Manus lead quotes; "one of two agents here… free plan and upgrade for $25 or less" | VERIFIED | https://manus.im/docs/features/overview.md ; help-center pricing (Pro from $20/month) | n/a | Keep |
| C33 | Three permission modes, default "Approve for me", blocks high-risk actions | VERIFIED | https://manus.im/docs/features/desktop.md | n/a | Keep |
| C34 | "network access and changes outside the task's folder still need your OK" | CONTRADICTED (in part) | desktop.md: "needs approval, by you or by the automatic review" | n/a | R8 |
| C35 | Free "Limited monthly credits"; Team $20/seat or $200/yr; 4,000 credits pooled; add-ons; Enterprise by sales | VERIFIED | https://manus.im/docs/introduction/plans.md ; https://manus.im/team | n/a | R7 swaps in the more specific help-center figure |
| C36 | "Manus's pricing page didn't show plan prices…, so we don't list Pro's price." | OUTDATED | https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus (modified 2026-11-10) | n/a | R7 |
| C37 | No SCIM or retention setting found; SSO free from 30 seats, else "a flat fee of US$150" | VERIFIED | manus.im/team | n/a | Keep |
| C38 | Connectors quote, 400+ (mostly MCP), approval before enabling; Automations and Updates; takeover | VERIFIED | connectors.md ; automations.md ("Each entry shows the automation, run time, status, and a short result summary") ; help.manus.im 11711218 | n/a | Keep |
| C39 | Admin dashboard, audit logs, "We never allow model training…"; SOC 2 Type 2, ISO 27001:2022, ISO 27701:2019; Studio platforms | VERIFIED | manus.im/team ; https://manus.im/security ; desktop.md | n/a | Keep |
| C40 | (Omission) No statement of Manus's separation from Meta or the Aug 2026 data deletion | OUTDATED | https://manus.im/blog/a-note-to-our-users | n/a | R6 |
| C41 | Cowork "can send emails, schedule meetings, create documents…"; "inherits your permissions" | VERIFIED | https://learn.microsoft.com/en-us/copilot/cowork/cowork-faq | n/a | Keep |
| C42 | "It ranks fifth because we found no code execution" | CONTRADICTED | https://learn.microsoft.com/en-us/copilot/plan/copilot-overview ; https://learn.microsoft.com/en-us/copilot/code/overview ("writes and runs the software"; "preview feature") | n/a | R5 |
| C43 | Approval prompt quote; risk level; approve once, skip by recipient or domain; pause, resume, cancel; quick pick "before it emails, posts or schedules" | VERIFIED | cowork-faq (preview before "scheduling a meeting") | n/a | Keep |
| C44 | License quote; $21 yearly, $25.20 monthly; $18 promo Jul 1 to Dec 31, 2026, first year; Copilot Credits | VERIFIED | copilot-overview ; https://www.microsoft.com/en-us/copilot/pricing/business | n/a | R17 wording (optional) |
| C45 | Local-files quote; EU Data Boundary GPT only; Anthropic regions, subprocessor | VERIFIED | cowork-faq | n/a | Keep |
| C46 | Edge and Cowork Browsing setting; scheduled and event tasks; automated-task approval quote; spending policy; audit-log quote; isolated environment; EDP training quote; personal preview | VERIFIED | https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance ; enterprise-data-protection ; support.microsoft.com get-started-with-cowork | n/a | Keep |
| C47 | Custom Agents quote; Notion or Slack triggers; Notion Agent on-demand on Business | VERIFIED | https://www.notion.com/help/custom-agents | n/a | Keep |
| C48 | Activity tab logs trigger, actions, errors; version history | VERIFIED | custom-agents | n/a | Keep |
| C49 | Business $20/member/mo, "up to 20%" yearly; Custom Agents free to try, then $10 per 1,000 credits; Free and Plus trial; Enterprise by sales | VERIFIED | https://www.notion.com/pricing | n/a | Keep |
| C50 | Limitations; Notion Agent quotes; access-grant quote; anyone creates by default, Enterprise restricts; SAML SSO Business, SCIM and audit log Enterprise; training quote | VERIFIED | custom-agents ; https://www.notion.com/help/notion-agent ; notion.com/pricing | n/a | Keep |
| C51 | Zapier "perform tasks across 9,000+ apps"; two of six jobs; admin full marks | VERIFIED | https://zapier.com/agents ; score sheet | n/a | Keep |
| C52 | Free 400 activities; "a single agent run is capped (Free 10, paid 40 activities)…" | VERIFIED (wrong page) | Quote is only in https://zapier.com/pricing.md; human-facing figures are in the usage help article | n/a | R2 |
| C53 | Agents Pro "starts at ~$33.33/mo (annual)" | VERIFIED (wrong page) | zapier.com/pricing.md; visible page: "$400 billed annually $33.33 /month" | n/a | R2 |
| C54 | Zapier core plans: Professional from $19.99, Team from $69 (25 users), Enterprise contact sales; pay-per-task | VERIFIED | https://zapier.com/pricing | n/a | Keep as fact, reworded in R2 |
| C55 | Pricing clarity 8 (−1 metered charges) for Zapier Agents | CONTRADICTED | zapier.com/pricing.md ("Using activities does not affect your Zapier task usage"); usage article ("Your agents will no longer run.") | n/a | R2: 9, total 7.75 → 7.8 |
| C56 | Approval written into instructions; messaging app needed; no page on clicking, code or files | VERIFIED | https://help.zapier.com/hc/en-us/articles/41776074420493-Add-approval-steps-to-your-agent-s-instructions | n/a | R1 moves one sentence |
| C57 | Activity review quote; Team SSO and 6-month log; Enterprise SCIM, 1-year log, retention | VERIFIED | https://help.zapier.com/hc/en-us/articles/33336184962573-Review-your-agent-s-activity ; zapier.com/pricing | n/a | Keep |
| C58 | Enterprise "app access controls and action restrictions" (in the Agents review) | CONTRADICTED (in part) | zapier.com/pricing FAQ; app-access article (Oct 22, 2026) covers Agents for apps only | n/a | R3 |
| C59 | "We don't train on the data…, on any plan"; SOC 2 (Type II) and SOC 3 | VERIFIED | https://zapier.com/security-compliance | n/a | Keep |
| C60 | Zapier Agents presented as current, with Agents Pro pricing and no migration note | OUTDATED | Zapier migration guide (Oct 1, 2026); notes on both cited help pages | n/a | R1 |
| C61 | Lindy card: quote, Slack approvals, 7.4, credits last 7 days, $29.99 per active user, no run history | VERIFIED | https://docs.lindy.ai/index.md ; https://www.lindy.ai/pricing.md ("Every active user in your workspace is billed") | n/a | Keep (Artifacts ruling above) |
| C62 | Gemini Tasks needs Pro or Ultra on a personal account; work and school not supported; FAQ 3 sensitive-info warning | VERIFIED | https://support.google.com/gemini/answer/17094507?hl=en | n/a | URL per R12 |
| C63 | Claude Code, Codex, Copilot Studio, Gemini Enterprise ($21/seat), n8n cards | VERIFIED | claude.com/pricing ; learn.chatgpt.com/docs/pricing ; Copilot Studio Learn page ; https://gemini.google/us/subscriptions/?hl=en ; AT-C70 | n/a | R10 for the build |
| C64 | How to choose steps 2 to 4 (local files; 10-seat costs $200, $200, $200, $200, $210, $400; Zapier Team by account) | VERIFIED | Sources above | n/a | Step 1 per R1 |
| C65 | FAQ 1, 4 and 5 statements | VERIFIED | cowork-faq ; zapier.com/pricing.md ; AT-C70 ; sources above | n/a | FAQ 4 per R1 |
| C66 | "the best AI agent for most teams on our rubric", BEST OVERALL and best-for labels | OPINION | Rubric and score sheet | n/a | Labelled as rubric results; keep |
| C67 | "23 min read" | VERIFIED | Sibling word-count script: 5,113 words ÷ 225 = 22.7 | n/a | Recount after edits (R18) |

## Audit results

- **3 Source quality:** ⚠ Primary vendor sources throughout. Two quotes come from Zapier's machine-facing markdown page (R2), and two links redirect (R12).
- **4 Product claims:** ✗ Zapier action restrictions (C58), the Manus "your OK" wording (C34) and Microsoft's "no code execution" (C42) are each stronger or broader than the source. See R3, R5 and R8.
- **5 Competitor claims:** ✓ Comparisons are factual and rubric-based. Limitations are framed as "we found no…".
- **6 Technical accuracy:** ✓ Agent, MCP, sandbox, SSO, SCIM and BAA usage is correct.
- **7 Outdated information:** ✗ The Zapier migration (C60), the Manus status (C40) and the Manus Pro price (C36). See R1, R6 and R7.
- **8 E-E-A-T:** ⚠ 7/10. Experience is capped at 4 by the docs-only method (no fabricated testing). Trust is held down by the three omissions and the Perplexity inconsistency.
- **9 Search intent:** ✓ The definition comes first for "ai agents" and the ranked list follows for "best ai agents". Both intents are covered.
- **10 SEO:**
  - ✓ One H1, matching the 7 items. seo_title is 27 characters and the meta description is 158. The /ai-agents/ slug is approved by the user.
  - ✓ The keyword appears in the first sentence and in an H2. There are 2 live internal links (the brief allows only these) and no "top 10" anchors.
- **11 AEO:** ⚠ The answer comes in the first 60 words. FAQ 2 misstates Perplexity's free tier (R4) and Manus's free credits (R7).
- **12 GEO:** ⚠ Entity-named sentences and dated prices throughout. The H2 understates the scored set (R9).
- **13 Entities:** ✓ Official product names are consistent: ChatGPT Work, Claude Cowork, Microsoft Copilot Cowork, Custom Agents. The exception is "agent mode" (R11).
- **14 Fluff:** ✓ No filler sentences were found.
- **15 Directness:** ✓ The short answer is 3 sentences. The dek is 3 sentences against the template's 1 to 2, but the live sibling has the same, so it is accepted.
- **16 Human writing:** ✓ No forbidden words. "navigate" is used literally (twice). No em dashes.
- **17 Repetition:** ✓ Entries are distinct. Oversight detail is not repeated across reviews.
- **18 Listicle and page structure (section 1, plus Human input 2, 3 and 7):**
  - ✓ Section order 1.1 to 1.10 is intact.
  - ✓ The table has the required columns, the SSO column and the price note.
  - ✓ There are 7 reviews with all fields and score breakdowns.
  - ✓ Also considered has 7 cards, within the 6 to 8 range.
  - ✓ How to choose has 4 steps and the FAQ has 5 questions.
  - ✓ The trust line points to #how-we-evaluated. There are no test claims.
  - ✗ New 1.6 layout: the ChatGPT lead fails (R11) and the Claude lead runs 44 words (R16). Paragraphs over 2 sentences are split by the build at sentence ends; I checked all 19 splits and none orphans a sentence.
  - ✗ The build fails or truncates text (R10, R14).
  - ✗ The scope rule is unevenly applied (R4).
- **19 Introduction:** ✓ The definition and ranking basis come in the first 60 words.
- **20 Conclusion:** ✓ None (correct).
- **21 FAQ:**
  - ⚠ FAQ 2 needs R4 and R7, and FAQ 4 needs R1.
  - ✓ The questions are genuine and not answered in the body.
- **22 Links:**
  - ⚠ 45 unique links checked (43 external, 2 internal): 43 return 200 with no redirect and 2 redirect (R12).
  - ✓ All pending slugs exist in queue.md.

## Previous instructions check

Not applicable (cycle 1).

## Lead notes (non-blocking)

- **N1. Optional decision for the user: keep Zapier Agents ranked?** Zapier still sells and documents Agents (the pricing page is live on Nov 14, 2026), so with the disclosure in R1 the ranking stands on the rubric. If the user would rather not rank a product its vendor is moving away from, Lindy (7.40) is next. Lindy would need a full review written from AG94 to AG99.
- **N2. Build tooling.** To keep the "Desktop app" filter, add `'Desktop app': { key: 'desktop', label: 'Desktop app', field: 'deployment', match: 'desktop|mac app' }` to `FILTER_MAP` in `scripts/final-to-content.mjs`, then skip R14. Separately, `clean()` in that script splits sentences at dots inside URLs; R10 works around it, but the same trap will hit future drafts.
- **N3.** R4 option A changes the #1 pick. If the writer takes it, the short answer, quick picks and JSON-LD ItemList order all change, so I need to re-audit those sections in cycle 2.

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
