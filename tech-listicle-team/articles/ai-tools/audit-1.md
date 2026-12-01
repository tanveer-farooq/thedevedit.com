VERDICT: REVISE
CYCLE: 1
E-E-A-T: 6/10 (Experience 3, Expertise 7, Authoritativeness 6, Trust 6)
GEMINI LAYER: SKIPPED (HTTP 429 quota exceeded: gemini-3.1-pro free-tier limit 0; retry with gemini-3.8-flash also returned HTTP 429; gemini-2.5-flash returned HTTP 404 "no longer available to new users". No Gemini output was produced or used.)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 84 (VERIFIED 72, NEEDS_SOURCE 1, OUTDATED 1, CONTRADICTED 6, UNVERIFIABLE 1, OPINION 2, MARKETING_CLAIM 1)

Audit date: 2026-11-14. Every primary source below was opened on that date (WebFetch, plus curl for status codes and redirects). Claim IDs here are final. `gemini-claims-1.txt` used an earlier numbering and its run failed, so ignore its IDs.

## Blocking issues

1. **The "How we test" link implies hands-on testing.** Location: trust line (`We score every tool against the same published rubric... [How we test](/how-we-test/)`) and the end of "How we evaluated" (`More on our process: [How we test](/how-we-test/).`). The linked page (`/how-we-test/`, template `How We Rank.dc.html`) is titled "How we test and rank every tool". Its step 03 is "Run it hands-on: A practitioner with at least five years in the field installs each tool and completes the task." Linking there as "our process" tells readers this list went through hands-on testing. The brief's Human input 2 and the lead's instruction forbid that. Required fix: see R1. Whether to keep the link at all also needs a human decision (see Needs human input 3).

2. **The scores do not follow the rubric as written, and the order changes when the rubric is applied consistently.** Location: "How we evaluated" rubric table and every score. research.md is the evidence.
   - Breadth anchor: "10 = five or more jobs". research.md says Claude covers "Five jobs" but scores it 9. Microsoft 365 Copilot lists 5+ jobs (Word drafting, Excel analysis, PowerPoint, Outlook, Teams meetings, agents, Cowork, Code) and also gets 9. With Claude breadth at 10, Claude scores 8.95 (shown as 9.0) and moves above Gemini (8.70) to #2. With Microsoft 365 Copilot breadth at 10, it scores 8.45 and moves above Hugging Face (8.35).
   - Admin/data anchor: "10 = all present and documented. Deduct 1 for each missing or unverified element" (SSO, SCIM, audit logs, no-training default, retention controls, compliance claims on a trust page). Hugging Face gets 10 even though research.md documents no retention controls and waives the no-training element ("not a relevant concern"). The rubric has no waiver rule. Microsoft 365 Copilot gets 10 even though no SSO or SCIM source is cited. Gemini, by contrast, loses only 2 points for four unverified elements (SSO, SCIM, audit logs, certifications). GitHub Copilot (7) and n8n (7) also lose fewer points than the literal rule requires.
   - Under content.md section 14 ("No invented rankings"), the ordering has to be reproducible from the stated method. Required fix: R2.

3. **Methodology claim contradicted by the article's own table.** Location: "How we evaluated", last paragraph: "Breadth carries the most weight, so single-job tools (Hugging Face, the three coding tools, n8n) score lower than general assistants even when they are the better pick for their job." In the table, Hugging Face (8.4) outscores two general assistants, Microsoft 365 Copilot (8.2) and Perplexity (7.6), and Cursor (7.7) outscores Perplexity (7.6). Required fix: R3.

4. **False claim about the article's sourcing.** Location: dek: "Every fact links to the vendor's own page." Many facts have no link, for example the Go plan "may include ads", "The $8 Plus plan is limited to Grok models", "the Cloud trial needs no credit card", "OpenAI Codex: ... included in ChatGPT plans from Free", "ChatGPT Free allows unlimited text chats", the Claude Code Windows note, and the Claude LIMITATIONS bullet. Required fix: R4.

5. **Misleading FAQ answer on custom GPTs.** Location: FAQ "Are custom GPTs still worth building in 2026?": "They still exist... If you are starting a new internal assistant, read that guide before you build a GPT." OpenAI's guide (https://learn.chatgpt.com/docs/migrate-custom-gpts/) says "We're transitioning custom GPTs to plugins", refers to a point when "new GPT creation stops", and says "At retirement, custom GPTs stop running and leave the GPT directory." It gives no retirement date. The draft's link (`https://learn.chatgpt.com/docs`) goes to the docs root, not the guide. Required fix: R5.

6. **ChatGPT Pro tier availability is outdated.** Location: ChatGPT PRICING: "from $100/mo (Pro, with $100, $200 and $500 tiers)". Reporting from September 2026 and OpenAI's help-center article "About ChatGPT Pro plans" (read through the search index; help.openai.com returns 403 to direct fetch) say OpenAI paused new sign-ups and upgrades to the $200 Pro plan on September 10, 2026. Existing subscriptions are unaffected and no end date was given. Evidence: https://fortune.com/2026/09/11/openai-astra-chatgpt-pro-pause/ and https://help.openai.com/en/articles/9793128-about-chatgpt-pro-plans (index snippet). learn.chatgpt.com/docs/pricing still lists the $200 tier, so the price is correct but new buyers cannot purchase it. Required fix: R6.

7. **Hugging Face is described as not a chat assistant, but it offers one.** Location: Hugging Face summary: "It isn't a chat assistant." Because "It" follows the list item name, readers will take it to mean Hugging Face as a whole. Hugging Face runs HuggingChat (https://huggingface.co/chat/, HTTP 200, title "HuggingChat - Chat with AI models"). Required fix: R7.

8. **Claude Code is labelled self-hostable.** Location: comparison table, Claude Code row, DEPLOYMENT: "Both (local CLI, web)". In page-structures.md, "Both" means self-hosted plus cloud, and the table's "Self-hosted option" filter would return Claude Code. Claude Code runs a local client against Anthropic's cloud models, the same model as Cursor, which the table labels "Cloud (desktop app)". No self-hosted deployment is documented (https://code.claude.com/docs/en/overview). Required fix: R8.

## Revision instructions

**R1 (blocking 1).** Trust line: replace `[How we test](/how-we-test/)` with an anchor that doesn't claim testing, and say in the text that this list used documentation review. Suggested trust line: "We scored every tool with the same published rubric from documentation, and vendors cannot pay for a ranking. Some links earn us a commission." In "How we evaluated", delete "More on our process: [How we test](/how-we-test/)." or replace it with "Our hands-on process ([How we test and rank](/how-we-test/)) was not used for this list." Do not keep any sentence that presents /how-we-test/ as this article's method. Final choice: Needs human input 3.

**R2 (blocking 2).** Re-score all 12 tools in research.md, applying the anchors literally, then update every score in the draft (table, review headers, short answer, FAQ "9.2 vs 8.7", the Microsoft "tied with Hugging Face for the top admin-and-data score" line, the Cursor "highest-scoring coding tool" line, and the also-considered scores). In research.md:
- (a) Breadth: give 10 to any tool whose own reasoning lists five or more jobs (Claude and Microsoft 365 Copilot, at minimum), or change the anchor to say what the 9 means.
- (b) Admin/data: add a per-tool checklist row for each of the six elements (SSO, SCIM, audit logs, no-training default, retention controls, compliance claim on a trust page), each with a claim ID or "not found". Score 10 minus one per "not found". If an element doesn't apply to a tool (for example no-training for Hugging Face), the rubric must say so before scoring. Add an "N/A elements are excluded" rule to the "How we evaluated" table and apply it to every tool, not only Hugging Face.
- (c) Re-rank by the new totals, re-apply the tie-break, and recheck every sentence that names a rank or score.

Microsoft SSO and SCIM run through Microsoft Entra ID. If you want credit for them, cite Microsoft Learn documentation. Otherwise deduct, as you did for Gemini.

**R3 (blocking 3).** Replace the sentence "Breadth carries the most weight, so single-job tools ... score lower than general assistants even when they are the better pick for their job." with a statement that matches the re-scored table. Example: "Breadth carries the most weight, which pulls single-job tools down. The three coding tools and n8n would rank higher on a coding-only or automation-only list. Read the 'who it's for' line, not only the number." Name only tools the final table actually supports.

**R4 (blocking 4).** Change the dek's third sentence to "Every fact comes from the vendor's own documentation, pricing or trust pages." Then add a link for each unlinked factual claim in the body:
- Go ads, Plus features and "Codex from Free": https://chatgpt.com/pricing
- Grok-only Plus: https://cursor.com/pricing
- n8n trial: https://n8n.io/pricing/
- Claude limitations: https://claude.com/pricing
- Claude Code Windows note: https://code.claude.com/docs/en/overview
- Hugging Face limitations: https://huggingface.co/pricing

**R5 (blocking 5).** Rewrite the custom GPTs FAQ answer. Suggested: "OpenAI is moving custom GPTs to plugins. [Its migration guide](https://learn.chatgpt.com/docs/migrate-custom-gpts/) says new GPT creation will stop and that at retirement 'custom GPTs stop running and leave the GPT directory'. It gives no date (as of November 14, 2026). Build new internal assistants as plugins, which 'extend ChatGPT and Codex'." Also check the ChatGPT breadth reasoning in research.md: if custom GPTs counted toward breadth, note that the feature is being retired.

**R6 (blocking 6).** ChatGPT PRICING: after "(Pro, with $100, $200 and $500 tiers)", add: "OpenAI paused new sign-ups and upgrades to the $200 tier on September 10, 2026; existing subscribers keep it." Link OpenAI's help-center article on Pro plans (https://help.openai.com/en/articles/9793128-about-chatgpt-pro-plans). In research.md, record that the evidence came from the search index (direct fetch returns 403) with Fortune (https://fortune.com/2026/09/11/openai-astra-chatgpt-pro-pause/) as corroboration, and add a claim row.

**R7 (blocking 7).** Hugging Face summary: replace "It isn't a chat assistant." with "The Hub is not a work assistant. Hugging Face runs a separate chat app, [HuggingChat](https://huggingface.co/chat/), but its paid plans are built around hosting and serving models." LIMITATIONS: change "Non-developers will need another tool on this list for everyday writing and research" to "Non-developers will get more from a general assistant on this list for everyday writing and research."

**R8 (blocking 8).** Comparison table, Claude Code DEPLOYMENT: change "Both (local CLI, web)" to "Cloud (local CLI, desktop, web)".

**R9.** Cursor summary: "its $8 Plus plan is the cheapest paid coding plan on this list" ties with ChatGPT Go ($8/mo), which includes Codex "for lightweight coding tasks" (https://learn.chatgpt.com/docs/pricing). Change it to "its $8 Plus plan is the cheapest paid plan among the three coding tools here (as of November 2026)". Apply the same change to the quick-pick card if it gets reworded.

**R10.** Cursor trailing paragraph: "Its docs say it works with GitLab, Azure DevOps, Bitbucket, Slack and Linear" is a partial list. Change it to "Its docs list GitLab, Azure DevOps, Bitbucket, Slack and Linear among the tools it works with". Do not add the omitted names: GitHub (outside the Copilot exception) and JetBrains are excluded vendors.

**R11.** ChatGPT STANDOUT FEATURE: "so coding tasks don't need a second tool" goes beyond the source. OpenAI describes Free Codex as "quick coding tasks" and Go as "lightweight coding tasks". Change it to "so light coding tasks may not need a second tool". ChatGPT summary: change "ChatGPT's plans cover more documented jobs than any other tool here" to "By our rubric's count, ChatGPT's plans cover more documented jobs than any other tool here".

**R12.** Methodology, "How tools were chosen": state the real selection rule. Notion AI (7.2) outscores the #10 tool, Claude Code (6.8), yet is left out. research.md explains why (the keyword-research shortlist names Claude Code, and Claude Code fills the terminal-agent slot), but the article doesn't. Add one sentence: "The 10 slots follow the tools named in our keyword research; Notion AI scored 7.2 but was not on that list, so it sits under Also considered." Rewrite the Notion AI also-considered card to match: "it mainly serves teams already on Notion" also describes Microsoft 365 Copilot, which is included.

**R13.** Replace redirecting URLs with their final destinations (curl, 2026-11-14):
- https://www.microsoft.com/en-us/microsoft-365-copilot/pricing → https://www.microsoft.com/en-us/copilot/pricing/business
- https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-overview (3 hops) → https://learn.microsoft.com/en-us/copilot/plan/copilot-overview
- https://learn.microsoft.com/en-us/copilot/microsoft-365/enterprise-data-protection (2 hops) → https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection
- https://code.claude.com/ (2 hops) → https://claude.com/product/claude-code
- https://docs.n8n.io/hosting/ (2 hops) → https://docs.n8n.io/deploy/host-n8n
- https://docs.github.com/en/copilot/about-github-copilot/what-is-github-copilot → https://docs.github.com/en/copilot/get-started/about-github-copilot
- https://docs.replit.com/replitai/agent → https://docs.replit.com/features/agent/overview
- https://chatgpt.com/pricing → https://chatgpt.com/pricing/
- https://mistral.ai/pricing → https://mistral.ai/pricing/

**R14.** Replit card: the linked agent page does not mention a free Starter plan. Either link "a free Starter plan" to https://docs.replit.com/billing/plans (research C91), after confirming it loads, or drop the phrase.

**R15.** Claude Code PRICING: "Included in Claude Pro ..., Max, Team and Enterprise". Add Ultra, since Ultra is "Everything in Max" (https://claude.com/pricing).

**R16.** How to choose, step 3: the sentence names only some of the plans that list SCIM and audit logs. ChatGPT Enterprise also lists SCIM (https://learn.chatgpt.com/docs/pricing: "including SCIM, EKM, user analytics, domain verification"), and Perplexity Enterprise lists SSO + SCIM and audit logs (https://www.perplexity.ai/enterprise). Add both, or start the list with "for example".

**R17.** How to choose, step 4:
- Gemini Enterprise Business: the plans page says "starts at $21" with no billing basis. Add "(billing basis not stated)", or move Gemini out of the "annual billing" assumption.
- Microsoft 365 Copilot Business: the pricing page now shows "$18.00 ... paid yearly" as a promotion. Add "($180 at the promotional rate offered July 1 to December 31, 2026)".

**R18.** Page-structure fit (page-structures.md section 1):
- Dek: 3 sentences against the 1-to-2 limit. Merge "We did not run hands-on tests." into sentence 1.
- Review summaries: Hugging Face (3 sentences), Microsoft 365 Copilot (4) and Claude Code (3) exceed 1 to 2 sentences. Move the extra sentences into the trailing detail paragraph.
- Gemini WHO IT'S FOR: 2 sentences against "one sentence".
- Gemini LIMITATIONS: 3 limits against "1 to 2".
- How to choose: steps 3 and 4 run to 3 sentences against 1 to 2.
- Also-considered: cards should be one line each. Notion AI and Lovable run to 2 to 3 sentences.

**R19.** Search intent scope: "top 10 ai tools" results also list image, video and voice tools (Midjourney and others in research.md's SERP notes). Add a clause to the dek or short answer making the scope explicit, for example "for work: writing, research, coding, automation and model hosting. Image, video and voice tools are not covered." Do not name any excluded vendor.

**R20.** Formatter notes (no writer action needed beyond flagging in revision-1.md): remove the three `[STRUCTURE NOTE: ...]` lines. Make sure the sidebar "ON THIS PAGE" label reads "How we evaluated", not the template's "How we tested". The trailing paragraph after each review's LIMITATIONS has no slot in the template; it should go in the "Show more" detail area.

## Needs human input

1. **Author name, role and a real 1-to-2-sentence bio** (brief Human input 3). Without a named author with relevant credentials, Authoritativeness and Trust cannot reach 8/10, so E-E-A-T cannot pass.
2. **Homepage screenshots for all 10 tools**, with real capture dates. These cannot be generated or invented.
3. **Decision on the /how-we-test/ link.** That page describes hands-on testing by a practitioner. Options: (a) build a short docs-review methodology section or page and link it instead; (b) keep the /how-we-test/ link with the disclaimer in R1; (c) drop the link.
4. **Score conflict with content.js and the "Read review" targets.** content.js gives hands-on-style ratings of Claude Code 9.2, GitHub Copilot 8.8 and Cursor 8.9. This article scores them 6.8, 7.7 and 7.6 (before R2 re-scoring) on a different rubric. The quick-pick "Read review" buttons and in-text links point to /cursor-review/, /github-copilot-review/ and /claude-code-review/, which are not built. A human must decide whether one tool can show two different scores on the site, and whether to link unbuilt pages.
5. **Internal link targets do not exist yet:** /cursor-review/, /github-copilot-review/, /claude-code-review/, /cursor-vs-github-copilot/, /ai-automation-tools/, /ai-productivity-tools/, /open-source-llms/, plus the `{{chatgpt_review_url}}`, `{{m365_copilot_review_url}}`, `{{chatgpt_vs_claude_url}}` and `{{submit_url}}` placeholders. Decide whether to publish only after these exist, or remove the links.
6. **Confirm "no vendor saw this article before publication"** ("How we evaluated", paragraph 1). Only the publisher can confirm this.
7. **Confirm the rubric weights** (research.md gap 12), since they decide the order.
8. **Exclusion reading for GitHub Copilot links.** The article links to github.com/features/copilot/plans and docs.github.com/en/copilot/..., and quotes "GitHub does not use Copilot Business...". My reading of excluded-vendors.md: these are the excepted product's own pages and docs, so they are allowed. No other GitHub product appears. Please confirm.

## Claim table

Gemini was skipped for every claim, so the Gemini column reads "n/a" throughout.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1a | "$0 (Free), $8/mo (Go), $20/mo (Plus) and from $100/mo ... Business is $20 per user per month billed annually for 2 or more users, or $25 billed monthly. Enterprise is contact sales." | VERIFIED | https://learn.chatgpt.com/docs/pricing | n/a | Keep |
| C1b | "Pro, with $100, $200 and $500 tiers" | OUTDATED | https://fortune.com/2026/09/11/openai-astra-chatgpt-pro-pause/ ; help.openai.com/en/articles/9793128 (search index) | n/a | R6 |
| C2 | "Plus has no annual billing." | VERIFIED | help.openai.com/en/articles/6950777 (search index; 403 direct) | n/a | Keep |
| C3 | Go plan "may include ads." | VERIFIED | https://chatgpt.com/pricing | n/a | Link it (R4) |
| C4 | Compliance API audit logs on Enterprise/Edu only; ISO/IEC 27001 covers "API, ChatGPT Enterprise and ChatGPT Edu" | VERIFIED | https://learn.chatgpt.com/docs/pricing ; https://trust.openai.com/ | n/a | Keep |
| C5 | Business: SAML SSO, MFA, "no training on your business data by default" | VERIFIED | https://learn.chatgpt.com/docs/pricing | n/a | Keep |
| C6 | Free limited Codex, Plus expands, Business "ChatGPT and Codex across desktop and mobile apps" | VERIFIED | https://chatgpt.com/pricing ; https://learn.chatgpt.com/docs/pricing | n/a | Keep |
| C7 | "ChatGPT's plans cover more documented jobs than any other tool here" | OPINION | research.md score sheet | n/a | R11 |
| C8 | Custom GPTs "still exist ... read that guide before you build a GPT" | CONTRADICTED | https://learn.chatgpt.com/docs/migrate-custom-gpts/ | n/a | R5 |
| C9 | ChatGPT Free "unlimited text chats 'subject to abuse guardrails'" | VERIFIED | https://chatgpt.com/pricing | n/a | Link (R4) |
| C10 | Gemini Free $0, AI Plus $4.99, AI Pro $19.99, AI Ultra from $99.99 | VERIFIED | https://gemini.google/us/subscriptions/?hl=en | n/a | Keep |
| C11 | Free plan includes Deep Research, Gemini Live, Canvas, image generation and editing | VERIFIED | same | n/a | Keep |
| C12 | Gemini Enterprise Business $21/seat, up to 300 seats, "No IT setup needed", Workflow Builder, connectors | VERIFIED | same | n/a | Keep |
| C13 | Standard/Plus $30/seat; VPC-SC and CMEK only on Standard and Plus | VERIFIED | same | n/a | Keep |
| C14 | "your data... isn't used to train Google models" | VERIFIED | same | n/a | Keep |
| C15 | notebooklm.google redirects to Gemini Notebook, listed in free tier | VERIFIED | curl 301 to https://notebook.google/ ; title "Gemini Notebook \| AI Research Tool & Thinking Partner" | n/a | Keep |
| C16 | Workspace Starter "Gemini AI assistant in Gmail"; Standard "in Gmail, Docs, Meet, and more" | VERIFIED | https://workspace.google.com/pricing (INR page) | n/a | Keep |
| C17 | "Gemini has the lowest paid entry price on this list" ($4.99) | VERIFIED | compared with table prices | n/a | Keep |
| C18 | Claude Free, Pro $17/$20, Max $100, Ultra $200, Team Standard $20/$25, Premium $100/$125 | VERIFIED | https://claude.com/pricing | n/a | Keep |
| C19 | Enterprise "$20 per seat per month, billed annually, with a 20-seat minimum and usage billed separately at API rates" | VERIFIED | same | n/a | Keep |
| C20 | Team: 2 to 150 people, SSO, no model training by default, connector admin controls | VERIFIED | same | n/a | Keep |
| C21 | SCIM, audit logs, Compliance API, custom retention Enterprise-only; training "Opt-out" on Free/Pro/Max | VERIFIED | same | n/a | Link (R4) |
| C22 | "$17 Pro plan includes Projects, Claude Code and Claude in Chrome" | VERIFIED | same | n/a | Keep |
| C23 | Hub "hosts over 3M models, 1M datasets, and 2M AI apps (Spaces)" | VERIFIED | https://huggingface.co/docs/hub/index | n/a | Keep |
| C24 | PRO $9, Team $20/user, Enterprise $50/user via sales; free CPU Basic and ZeroGPU | VERIFIED | https://huggingface.co/pricing | n/a | Keep |
| C25 | CPU endpoint on AWS $0.03/h, T4 $0.50/h; T4 small Space $0.40/h, $288/month | VERIFIED | same | n/a | Keep |
| C26 | "SOC2 Type 2 certified", GDPR; Team SSO (SAML, OIDC), audit logs, regions; Enterprise SCIM | VERIFIED | https://huggingface.co/docs/hub/security ; https://huggingface.co/pricing | n/a | Keep |
| C27 | Hugging Face "isn't a chat assistant" | CONTRADICTED | https://huggingface.co/chat/ | n/a | R7 |
| C28 | Works in Word, Excel, PowerPoint, Outlook, OneNote, Teams; Premium grounds in Graph | VERIFIED | https://learn.microsoft.com/en-us/copilot/plan/copilot-overview (updated 2026-11-10) | n/a | Keep; fix URL (R13) |
| C29 | "renamed the Microsoft 365 Copilot app to Microsoft Copilot" | VERIFIED | same | n/a | Keep |
| C30 | EDP: not used to train foundation models; labels, retention, audit | VERIFIED | https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection (updated 2026-11-04) | n/a | Keep |
| C31 | Add-on $21 yearly ($18 promo, Jul 1 to Dec 31, 2026, first year) or $25.20 monthly; bundles $23.50 and $32 | VERIFIED | https://www.microsoft.com/en-us/copilot/pricing/business | n/a | Keep |
| C32 | Copilot Chat "included at no additional cost with eligible Microsoft 365 plans"; Cowork, Autopilot, Work IQ APIs via Copilot Credits | VERIFIED | same | n/a | Keep |
| C33 | Without add-on, no Graph; upload files or use open content in Outlook/Teams | VERIFIED | copilot-overview | n/a | Keep |
| C34 | Copilot Code needs add-on plus usage-based billing, in Frontier | VERIFIED | copilot-overview | n/a | Keep |
| C35 | EU Data Boundary excludes web queries and Anthropic Claude models | VERIFIED | enterprise-data-protection, footnote 3 | n/a | Keep |
| C36 | Cursor desktop app macOS/Windows/Linux; "a coding agent for building ambitious software"; Agent quote | VERIFIED | https://cursor.com/docs ; https://cursor.com/docs/agent/overview ; https://cursor.com/docs/get-started/quickstart | n/a | Keep |
| C37 | Free, Plus $8, Premium $30, Super $100, Ultra $200, Teams from $30, Enterprise custom; no annual prices | VERIFIED | https://cursor.com/pricing | n/a | Keep |
| C38 | Plus "Grok models" only; SCIM, audit logs, repo/model/MCP controls Enterprise-only | VERIFIED | same | n/a | Link (R4) |
| C39 | No-training applies when Privacy Mode is enabled by user or admin | VERIFIED | https://cursor.com/security | n/a | Keep |
| C40 | SOC 2 Type II, ISO/IEC 27001:2022, ISO/IEC 42001:2023 | VERIFIED | same | n/a | Keep |
| C41 | "works with GitLab, Azure DevOps, Bitbucket, Slack and Linear" | VERIFIED (partial list) | https://cursor.com/docs | n/a | R10 |
| C42 | Plan Mode researches, asks, plans, waits for approval | VERIFIED | quickstart | n/a | Keep |
| C43 | "$8 Plus plan is the cheapest paid coding plan on this list" | VERIFIED (ties with ChatGPT Go $8, which includes Codex) | https://learn.chatgpt.com/docs/pricing | n/a | R9 |
| C44 | Perplexity "Citations in every answer" on Free; Pro adds Deep Research and per-query model choice | VERIFIED | https://www.perplexity.ai/hub/pricing | n/a | Keep |
| C45 | Pro $20/$200yr, Max $200/$2,000yr, Enterprise Pro $40/seat ($400/yr), Enterprise Max $325 ($3,250/yr) | VERIFIED | https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack | n/a | Keep |
| C46 | "4,000 bonus credits" (Pro), "10,000 monthly credits" (Max) | VERIFIED | pricing page | n/a | Keep |
| C47 | Slack connector summarizes, combines with web, posts back; Pro, Max, Enterprise Pro/Max | VERIFIED | Slack connector article | n/a | Keep |
| C48 | Enterprise SSO + SCIM, audit logs, file retention, "SOC 2 Type II Certified", no training | VERIFIED | https://www.perplexity.ai/enterprise (WebFetch OK; curl 403) | n/a | Keep |
| C49 | Copilot "an AI assistant that helps you write, understand, and ship software"; agent prepares PR; code review | VERIFIED | https://docs.github.com/en/copilot/get-started/about-github-copilot | n/a | Fix URL (R13) |
| C50 | Free (2,000 completions), Pro $10, Pro+ $39, Max $100, Business $19/seat, Enterprise $39/seat; "1 AI credit = $0.01 USD" | VERIFIED | https://docs.github.com/en/copilot/get-started/plans ; https://github.com/features/copilot/plans | n/a | Keep |
| C51 | Free lacks coding agent and code review; agent included from Pro | VERIFIED | plans page ("Copilot in the cloud" Not included on Free) | n/a | Keep |
| C52 | From April 24, 2026, Free/Pro/Pro+/Max may be used for training unless opted out; Business/Enterprise data not used | VERIFIED | https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies | n/a | Keep |
| C53 | "lowest published business seat price among the coding tools here" ($19) | VERIFIED | vs Claude Team $20, Cursor Teams $30+ | n/a | Keep |
| C54 | "without a license key, n8n runs as the free Community edition"; Docker Compose, one-line script | VERIFIED | https://docs.n8n.io/deploy/host-n8n | n/a | Fix URL (R13) |
| C55 | "2,000+ integrations" | VERIFIED | https://n8n.io/integrations/ | n/a | Keep |
| C56 | Starter €20 (2,500, Cloud), Pro €50 (10,000), Business €667 (40,000, self-hosted only), annual; Cloud trial no card | VERIFIED | https://n8n.io/pricing/ | n/a | Link trial (R4) |
| C57 | SSO/LDAP only Business and Enterprise; self-hosters responsible for encryption in transit and at rest | VERIFIED | pricing ; https://n8n.io/legal/security/ | n/a | Keep |
| C58 | Azure, data "currently hosted in the European Union", "aligns" to SOC 2, public SOC 3 | VERIFIED | security page | n/a | Keep |
| C59 | AI Agent node, MCP Server Trigger and Client, human approval for tool calls | VERIFIED | pricing page | n/a | Keep |
| C60 | "only tool on this list with a free self-hosted edition" | VERIFIED | within the 10 listed | n/a | Keep |
| C61 | Claude Code definition; terminal, VS Code, desktop app, browser | VERIFIED | https://code.claude.com/docs/en/overview | n/a | Keep |
| C62 | CLAUDE.md read at start of every session; hooks run shell commands before/after actions | VERIFIED | same | n/a | Keep |
| C63 | Included in Pro, Max, Team, Enterprise; Console sign-in | VERIFIED (Ultra omitted) | https://claude.com/pricing ; overview | n/a | R15 |
| C64 | Not on Free; desktop app needs paid subscription; Git for Windows, else PowerShell | VERIFIED | overview | n/a | Link (R4) |
| C65 | git staging/commits/branches/PRs; GitLab CI/CD; MCP to Google Drive, Jira, Slack | VERIFIED | overview | n/a | Keep |
| C66 | "plans the approach, writes the code across multiple files, and verifies it works" | VERIFIED | overview | n/a | Keep |
| C67 | Notion AI full features from "$20 per member Business plan" | VERIFIED | https://www.notion.com/pricing | n/a | Keep |
| C68 | Replit Agent "builds and publishes apps from a prompt, with a free Starter plan" | NEEDS_SOURCE (Starter not on linked page) | https://docs.replit.com/features/agent/overview | n/a | R14 |
| C69 | Mistral Le Chat free "100+ connectors", Pro $14.99/mo | VERIFIED | https://mistral.ai/pricing/ | n/a | Keep |
| C70 | Zapier: all plans include basic Agents and Zapier MCP, 100 tasks/mo free | VERIFIED | https://zapier.com/pricing | n/a | Keep |
| C71 | Lovable "daily grant of 5 build credits"; no plan prices shown | VERIFIED | https://lovable.dev/pricing | n/a | Keep |
| C72 | OpenAI Codex "included in ChatGPT plans from Free" | VERIFIED | https://chatgpt.com/pricing | n/a | Link (R4) |
| C73 | Copilot Studio "a low-code studio for building agents and workflows" | VERIFIED | https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio | n/a | Keep |
| C74 | 10-seat costs: $200, $200, $190, $210, $210, from $300, $400 | VERIFIED (arithmetic; Gemini basis unstated) | vendor pages above | n/a | R17 |
| C75 | "single-job tools ... score lower than general assistants" | CONTRADICTED | article's own table | n/a | R3 |
| C76 | "Every fact links to the vendor's own page." | CONTRADICTED | draft body | n/a | R4 |
| C77 | "no vendor saw this article before publication" | UNVERIFIABLE | publisher process | n/a | Human input 6 |
| C78 | Scores are the rubric applied to documented facts | CONTRADICTED | research.md per-criterion reasoning vs anchors | n/a | R2 |
| C79 | "It tied with Hugging Face for the top admin-and-data score" | VERIFIED (against current sheet) | research.md | n/a | Recheck after R2 |
| C80 | "ChatGPT and Gemini have the most capable free plans in this list" | OPINION | rubric free/entry scores | n/a | Prefix "On our rubric," |
| C81 | Cursor "is the highest-scoring coding tool on this list" | VERIFIED (against current sheet) | research.md | n/a | Recheck after R2 |
| C82 | Claude Code DEPLOYMENT "Both" | CONTRADICTED | overview (no self-hosted option) | n/a | R8 |
| C83 | "so coding tasks don't need a second tool" | MARKETING_CLAIM | chatgpt.com/pricing ("quick coding tasks") | n/a | R11 |

## Audit results

- 3 Source quality: ✓ Primary sources nearly everywhere (official docs, pricing, trust pages). help.openai.com and trust.openai.com return 403 to bots; trust.openai.com loaded through WebFetch. C2 and C1b rely on search-index snippets, and research.md marks them that way.
- 4 Product claims: ⚠ All product facts checked against vendor pages. Issues: the custom GPT retirement is left out (C8), Hugging Face "isn't a chat assistant" (C27), and Claude Code is labelled self-hostable (C82).
- 5 Competitor claims: ✓ Factual and sourced. No "fastest" or "best" claims without the rubric behind them. Minor wording issues: Cursor "cheapest" ties with ChatGPT Go (R9); Cursor's integration list is partial (R10).
- 6 Technical accuracy: ✓ MCP, Graph grounding, EDP, Inference Endpoints, Privacy Mode and the Claude Code hooks/CLAUDE.md descriptions are correct. The deployment label is wrong (R8).
- 7 Outdated information: ⚠ ChatGPT $200 Pro tier paused for new sign-ups (C1b); custom GPTs being retired (C8). Everything else is current as of 2026-11-14, and the 2026 renames (Microsoft Copilot, Gemini Notebook) are handled.
- 8 E-E-A-T: ✗ 6/10. Experience 3: docs-only, honestly disclosed, no screenshots yet. Expertise 7: accurate and specific, no SME review. Authoritativeness 6: strong primary sourcing, no named author. Trust 6: good disclosure, undercut by the How we test link, the "Every fact links" claim and the inconsistently applied rubric. Reaching 8 needs R1 to R5 plus human input items 1 to 3.
- 9 Search intent: ⚠ Fits commercial investigation for B2B work tools. The SERP also covers creative, image and voice tools; state the scope (R19).
- 10 SEO: ⚠ SEO title "Best AI tools | TheDevEdit" (26 chars) and H1 follow the template. Meta description is 156 chars and accurate. Slug `/ai-tools/` is correct. The primary keyword appears in the first 100 words but in no H2, because the H2s are fixed by the template (acceptable). External links work apart from the redirects (R13). All 7 internal targets are unbuilt (Human input 5).
- 11 AEO: ✓ Short answer names the #1 and two "Pick X if" options. The comparison table, numbered how-to-choose steps and 5 FAQs are genuine. The FAQ custom GPT answer needs R5.
- 12 GEO: ⚠ Standalone, dated, entity-named facts throughout. The methodology is present but not reproducible (R2). Vague "It" in the Hugging Face summary (R7).
- 13 Entities: ✓ Official names and capitalization (Microsoft 365 Copilot, Copilot Chat, Google AI Plus, Gemini Enterprise, Claude in Chrome, ISO/IEC 27001:2022, n8n). Company-product relationships are correct.
- 14 Fluff: ✓ No filler sentences found. No forbidden content.md words (regex scan). No em dashes.
- 15 Directness: ✓ Intro under 120 words, answer first. The dek runs to 3 sentences (R18).
- 16 Human writing: ✓ Varied sentence structure, no forced casualness, opinions labelled as editorial.
- 17 Repetition: ✓ Each review says something distinct. "As of November 2026" repeats by design. The trailing trust/security paragraph pattern repeats, but its content differs per tool.
- 18 Listicle: ✗ The count of 10 matches the title, the methodology is present and there's no own-product bias. But the ranking doesn't follow the stated rubric (R2), the methodology contradicts the table (R3), and the selection rule for Notion AI is not stated (R12).
- 19 Introduction: ✓ Names the topic, the method (documentation review, no hands-on tests) and the date. Fix the "Every fact links" sentence (R4).
- 20 Conclusion: ✓ None. How to choose and FAQ end the page, which fits.
- 21 FAQ: ⚠ 5 genuine questions that match the template pattern. Custom GPT answer misleading (R5). "Best free AI tool" answer needs an "On our rubric" qualifier (C80).
- 22 Links: ⚠ 40 external URLs checked. All resolve with 200 in a browser user agent except help.openai.com (403 to bots), trust.openai.com and perplexity.ai/enterprise (403 to curl, 200 through WebFetch). 9 URLs redirect (R13). The FAQ link points to the docs root, not the guide (R5).
- Excluded vendors: ✓ Every company, product and domain in the draft was matched against all 305 rows of excluded-vendors.md (scripted, case-insensitive, names and domains). The only hits are Cursor (allowed exception) and GitHub, which appears only as "GitHub Copilot" (allowed exception), in Copilot-specific github.com/docs.github.com URLs, and in the quoted Copilot data statement "GitHub does not use Copilot Business or Copilot Enterprise customer data...". No other listed vendor (for example JetBrains, Cloudflare, ElevenLabs) appears anywhere. LangChain does not appear. See Human input 8 for the link reading.
- No hands-on wording: ⚠ The byline ("10 tools reviewed"), dek ("We did not run hands-on tests"), also-considered heading, CTA ("same rubric") and "Prices checked by hand" are all correct. The only implied-testing problem is the /how-we-test/ link (Blocking 1).
- Page structure (page-structures.md section 1, as modified by the brief): ⚠ Section order 1.1 to 1.10 is correct. 1.3 is replaced as the brief directs (no terminal block, rubric with weights). The per-tool "our test" strip is dropped and no invented numbers replace it. The H2s match the template ("All 10 at a glance", "The 10 tools, reviewed", "Four questions, in this order.", "Questions people actually ask"). The quick-pick lines are under 12 words. Some fields run over their length limits (R18), and there are formatter items (R20).
- Rubric arithmetic: ✓ All 12 weighted sums and the half-up rounding are correct, and so is the Perplexity/GitHub Copilot tie-break (both 7.60, admin 9 vs 7). The scoring inputs themselves are inconsistent (Blocking 2).

## Previous instructions check

Not applicable (cycle 1).

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
