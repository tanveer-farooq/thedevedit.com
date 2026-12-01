VERDICT: REVISE
CYCLE: 2
E-E-A-T: 7/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 7)
GEMINI LAYER: SKIPPED (HTTP 429 free-tier quota, limit 0, on gemini-3.1-pro; retry with gemini-pro-latest also returned HTTP 429; gemini-2.5-pro returned HTTP 404 "no longer available to new users". No Gemini output was produced or used. Claims file: gemini-claims-2.txt.)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 70 (VERIFIED 59, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 9, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 0)

Audit date: 2026-11-14. I opened every primary source below on that date with WebFetch, and used curl (browser user agent) for status codes, redirects and the OpenAI help center. help.openai.com now returns 200 to a browser user agent, so this cycle read it directly instead of through the search index.

**E-E-A-T notes.** The house byline ("TheDevEdit Editorial Team", brief Human input 5) is honest, and I scored it as it stands. It is **not** what keeps E-E-A-T under 8 this cycle. The score is held down by accuracy: one current-status claim is contradicted by OpenAI's own help center, one admin finding about GitHub Copilot is contradicted by Copilot's own docs, and the rubric inputs mis-score 7 elements, which changes 3 rank positions. Experience is capped at about 4 by the user's docs-only decision (Human input 2). The article discloses that clearly, so it isn't penalised beyond the cap. If R1 to R4 are applied cleanly, I expect 8/10 (Trust 9, Expertise 8, Authoritativeness 7, Experience 4). A named author with credentials would raise Authoritativeness, but it is not required to reach 8.

**Correction to audit-1.** Audit-1 Blocking 6 / R6 told the writer to add the $200 Pro pause. That was wrong when I wrote it. OpenAI had already reopened Pro 200 on September 29, 2026, and audit-1 relied on an out-of-date search-index snippet. The writer applied R6 faithfully, so the error in the draft comes from my instruction, not from the writer. R1 below undoes it.

## Blocking issues

1. **ChatGPT Pro pause is no longer true.** Location: ChatGPT PRICING: "OpenAI [paused new sign-ups and upgrades to the $200 tier on September 10, 2026](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-plans); existing subscribers keep it." OpenAI's help article (now at https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers, "Updated: 11 days ago", read directly 2026-11-14) says "Pro 200 is also available for new subscriptions again", and under "Can I subscribe to Pro 200 again?" it answers "Yes. New Pro 200 subscriptions are available from the pricing page... The monthly price remains $200." It also says "The reduction announced in our September 29 email is canceled." Corroboration: https://the-decoder.com/openai-reopens-its-200-pro-plan-but-cuts-api-credits-in-half-as-it-nudges-users-toward-pay-per-use/ (published 2026-09-29). Read in the present tense, the sentence tells buyers they can't buy a plan that is on sale. Required fix: R1.

2. **GitHub Copilot's admin finding is contradicted by Copilot's own docs.** Location: GitHub Copilot trailing paragraph: "Its admin-and-data score (6/10) is the lowest here: in the Copilot pages we read, we found audit logs and the no-training commitment but no SSO, SCIM or retention controls". Copilot's docs page "About enterprise accounts for Copilot Business" (https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business, a `/en/copilot/` page, allowed under brief Human input 4) says "You'll add users to the enterprise by provisioning managed user accounts from an identity provider (IdP) using SCIM" and "Optionally, you can configure SAML single sign-on (SSO)". It also says an enterprise account manages Copilot Business licenses "without adopting GitHub Enterprise". SSO and SCIM are therefore documented for this product, so research.md's exclusion reasoning ("org SSO is a GitHub Enterprise feature") does not hold for scoring. The admin score is 8, not 6, and "lowest here" is false. Required fix: R2 and R3.

3. **Seven rubric inputs miss documented facts, and three rank positions change.** The rubric is literal and applied as written ("not found in the vendor pages read"), but these elements are documented on official pages:
   - **Gemini, pricing clarity (b), metered charges:** research.md says "none found". The Gemini plans page (https://gemini.google/us/subscriptions/?hl=en) says "You can extend your limits by purchasing AI credits." Deduct 1 (8 → 7).
   - **Gemini, integrations (b), MCP:** research.md says "not found". Google documents "how to connect your data sources using a custom Model Context Protocol (MCP) server" for Gemini Enterprise (https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server). Add 1 (8 → 9).
   - **Claude, integrations (d), 100+ catalogue:** research.md says "not found". Anthropic states "Claude now lists over 950 MCP servers in the connectors directory" (https://claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude, July 28, 2026; directory at https://claude.com/connectors). Add 1 (9 → 10).
   - **Perplexity, integrations (b), MCP:** research.md says "not found". Perplexity's help center documents "Adding Custom Remote Connectors" through Add MCP connector (https://www.perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors). Add 1 (9 → 10).
   - **Cursor, pricing clarity (b):** research.md says "none found". cursor.com/pricing says "you can keep going with top-offs" once included usage runs out, and third-party models are "billed separately by usage". Deduct 1 (9 → 8).
   - **n8n, pricing clarity (b):** research.md says "none found (executions are a plan allowance)". n8n.io/pricing/ lists overage fees ("Capped" on Starter and Pro, "Custom" on Enterprise), says overage charges may apply after the quota, and says "You are able to purchase extra credits." Deduct 1 (9 → 8).
   - **GitHub Copilot, integrations (c), developer extension point:** research.md says "not found in the Copilot pages read". The rubric names "custom agents" as an extension point, and Copilot's docs define them: "Custom agents are specialized versions of the Copilot agent that you tailor to particular tasks and workflows" (https://docs.github.com/en/copilot/concepts/customizations/custom-agents). Add 1 (8 → 9). Together with Blocking 2 (admin 6 → 8):

   My recomputation with only these changes (writer must confirm): ChatGPT 9.55 → **9.6**, Claude 9.45 → **9.5**, Gemini 9.40 → **9.4**, Perplexity 9.15 → **9.2**, Microsoft 365 Copilot **8.7**, Cursor 8.15 → **8.2**, GitHub Copilot 8.10 → **8.1**, Hugging Face 7.95 → **8.0**, n8n 7.70 → **7.7**, Claude Code **7.3**. Claude and Gemini swap places (#2/#3), and GitHub Copilot moves from #9 to #7, ahead of Hugging Face (#8) and n8n (#9). Under content.md section 14 the published order must be reproducible from the stated method. Required fix: R2.

## Revision instructions

**R1 (blocking 1).** ChatGPT PRICING: delete the sentence "OpenAI paused new sign-ups and upgrades to the $200 tier on September 10, 2026; existing subscribers keep it." Keep "from $100/mo (Pro, with $100, $200 and $500 tiers)", which OpenAI's help article confirms ("Choose from three monthly Pro plans": $100, $200, $500). If you want a dated note, use only: "OpenAI paused new $200 sign-ups on September 10, 2026 and reopened them on September 29, 2026", linked to https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers. Deletion is the simpler choice. In research.md: change C03a to the reopening, quote "Pro 200 is also available for new subscriptions again" and "Yes. New Pro 200 subscriptions are available from the pricing page", record that the page was read directly with a browser user agent on 2026-11-14, and close gap 2. Also fix the SERP note "None mention... the September 2026 pause on new $200 ChatGPT Pro sign-ups", which is now a stale point.

**R2 (blocking 2 and 3).** Re-score in research.md and propagate to the draft.
- (a) Apply the seven element changes in Blocking 3 and the GitHub Copilot SSO and SCIM credit from Blocking 2, each with a new claim ID, URL, quote and access date. GitHub Copilot admin checklist: SSO ✓ and SCIM ✓ (enterprise-accounts page above), audit logs ✓ (C124), no-training ✓ (C123), retention not found, compliance not found → 8. Update the excluded-vendor table row for GitHub Copilot: the enterprise-accounts page is a Copilot docs page and is allowed. Do not name "GitHub Enterprise Cloud" or any other GitHub product in the draft.
- (b) Re-check the same four integration elements and the pricing (b) element for **every** tool, so the gaps aren't fixed only where I found them. In particular: ChatGPT (d), since OpenAI's plugin directory may state a count; Claude Code (d), credited only if Claude Code's docs say directory connectors work in Claude Code, and recorded either way; Hugging Face (a). Record "not found" with the pages searched.
- (c) Recompute, re-rank and apply the tie-break. Then update every dependent sentence: comparison table order and scores, rank labels `#n`, review order and headers, "Jump to tool" order, the FAQ "On our rubric they are close (9.6 vs 9.3)" (it becomes 9.6 vs 9.5 if my numbers hold), and the research.md "Rank changes" paragraph. Sentences I checked that still hold under my recomputation, which you should re-confirm: "Cursor... is the highest-scoring coding tool on this list" (8.2 vs 8.1), the methodology line "the three coding tools, n8n and Hugging Face... take places 6 to 10", "Claude Code... scores lowest here", Hugging Face "which is why its admin-and-data score is 8", and the FAQ "ChatGPT and Gemini are the two that score 10 on our free-and-entry criterion".
- (d) State the deductions in the text where readers can see them, the same way Perplexity's credits are shown: Gemini PRICING add "Google says you can extend usage limits by purchasing AI credits"; Cursor PRICING add "When included usage runs out, Cursor offers top-offs, and third-party models are billed separately by usage ([Cursor pricing](https://cursor.com/pricing))"; n8n PRICING add "Overage charges may apply above the execution quota (capped on Starter and Pro)".

**R3 (blocking 2).** GitHub Copilot trailing paragraph: replace "Its admin-and-data score (6/10) is the lowest here: in the Copilot pages we read, we found audit logs and the no-training commitment but no SSO, SCIM or retention controls, and the Copilot trust center did not load for review." with: "Copilot Business can be managed through an enterprise account, with users provisioned from your identity provider through SCIM and optional SAML single sign-on ([GitHub Copilot docs](https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business)). We found no customer retention control in the Copilot pages we read, and the Copilot trust center did not load for review." Consider adding GitHub Copilot Business to How to choose step 3 only if it stays within 2 sentences.

**R4.** ChatGPT summary: "ChatGPT scores highest on our rubric because it pairs a free plan and an $8 Go plan with every admin and data control we check" gives a reason that Gemini also meets (free plan, $4.99 entry, admin 10). After R2, state the difference the score sheet actually shows. For example, if my numbers hold: "ChatGPT scores highest on our rubric: like Gemini it gets full marks for breadth, free access and admin controls, and its pricing is easier to forecast than Gemini's." Use whatever difference the final sheet shows.

**R5.** Claude LIMITATIONS: "On Free, Pro and Max, model training is listed as 'Opt-out'" should read "On Free, Pro, Max and Ultra". claude.com/pricing marks Ultra "Opt-out" too.

**R6.** Replace redirecting URLs with their final destinations (curl, 2026-11-14):
- https://docs.github.com/en/copilot/concepts/tools/about-copilot-integrations → https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/about-copilot-integrations
- https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/review-activity/review-audit-logs → https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs
- https://docs.n8n.io/code/code-node/ (2 hops) → https://docs.n8n.io/build/code-in-n8n/using-the-code-node
- https://docs.replit.com/billing/plans → https://docs.replit.com/billing/plans/starter-plan
- https://learn.chatgpt.com/docs/migrate-custom-gpts/ → https://learn.chatgpt.com/docs/migrate-custom-gpts
- https://privacy.claude.com/en/articles/10015870-do-you-have-a-soc-2-or-hipaa-certifications → https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained
- help.openai.com/.../9793128-about-chatgpt-pro-plans → .../9793128-about-chatgpt-pro-tiers (only if a Pro link remains after R1)
Also use the enterprise-accounts URL from R3 with `/concepts/enterprise/` in the path. The path without `/enterprise/` redirects.

**R7.** Rubric wording ("How we evaluated", admin row, and research.md): define SCIM so the Gemini and Microsoft calls are reproducible. Suggested: "SCIM: SCIM documented for syncing users or groups from an identity provider." Gemini Enterprise documents SCIM for fetching Entra ID groups and for Okta user and group autocomplete (https://docs.cloud.google.com/gemini/enterprise/docs/configure-identity-provider), so it keeps the credit. Microsoft 365 Copilot stays "not found". No score changes from this.

**R8.** Comparison table, GitHub Copilot BEST FOR: "Coding in your current editor" is 5 words against the 2-to-4-word limit (page-structures.md 1.4). Use "Coding in existing editors". The review's best-for tag can stay as it is.

**R9 (formatter flag, carried from audit-1 R20).** Remove the `[STRUCTURE NOTE: ...]` lines at build. Sidebar "ON THIS PAGE" must read "How we evaluated". Trailing paragraphs go in the "Show more" area. Keep the `<a id="how-we-evaluated">` anchor. Reorder "JUMP TO TOOL" to the post-R2 order.

## Needs human input

1. **Homepage screenshots for all 10 tools** with real capture dates (markers in the draft). Non-blocking per the lead's instruction. They would add some Experience signal.
2. **Submit page URL** for the CTA (`[LINK PENDING: submit page, URL not set]`). Non-blocking.
3. **Optional:** a named author with relevant credentials could replace the house byline later. Not required for this audit (see E-E-A-T notes).

Everything else from audit-1's Needs human input is settled by brief Human input 4 and 5.

## Claim table

Gemini was skipped, so the Gemini column reads "n/a". IDs C1 to C83 follow audit-1. New claims start at C84. Claims re-verified this cycle are listed. Unchanged cycle-1 claims not listed here were not re-opened.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1a | "$0 (Free), $8/mo (Go), $20/mo (Plus) and from $100/mo (Pro, with $100, $200 and $500 tiers)"; Business "$20 per user per month billed annually for 2 or more users, or $25 billed monthly" | VERIFIED | https://learn.chatgpt.com/docs/pricing ; https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers | n/a | Keep |
| C1b | "OpenAI paused new sign-ups and upgrades to the $200 tier on September 10, 2026; existing subscribers keep it." | CONTRADICTED | help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers ("Pro 200 is also available for new subscriptions again"); the-decoder.com (2026-09-29) | n/a | R1 |
| C2 | "Plus has no annual billing" | VERIFIED | https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus (read directly: "we do not support annual billing") | n/a | Keep |
| C3 | Go plan "may include ads." | VERIFIED | https://chatgpt.com/pricing/ | n/a | Keep |
| C4 | Audit logs via Compliance API and ISO/IEC 27001 cover Enterprise and Edu, not Business | VERIFIED | learn.chatgpt.com/docs/pricing; trust.openai.com (cycle 1) | n/a | Keep |
| C5 | Business "SAML SSO, MFA and 'no training on your business data by default'"; Enterprise "SCIM" and "Data retention and data residency controls" | VERIFIED | https://learn.chatgpt.com/docs/pricing | n/a | Keep |
| C6 | Business includes "ChatGPT and Codex across desktop and mobile apps"; Free limited Codex | VERIFIED | learn.chatgpt.com/docs/pricing; chatgpt.com/pricing/ ("Limited Codex access") | n/a | Keep |
| C8 | Custom GPTs FAQ: "moving custom GPTs to plugins... new GPT creation will stop... 'custom GPTs stop running and leave the GPT directory.' It gives no date" | VERIFIED | https://learn.chatgpt.com/docs/migrate-custom-gpts | n/a | Keep; fix URL (R6) |
| C9 | ChatGPT Free "unlimited text chats 'subject to abuse guardrails'" | VERIFIED | https://chatgpt.com/pricing/ | n/a | Keep |
| C10 | Google AI Plus $4.99, AI Pro $19.99, AI Ultra from $99.99; free plan Deep Research, Gemini Live, Canvas, image generation and editing | VERIFIED | https://gemini.google/us/subscriptions/?hl=en | n/a | Keep |
| C12 | Gemini Enterprise Business $21/seat, up to 300 seats, "No IT setup needed", Workflow Builder, connectors to Microsoft 365, HubSpot, Jira | VERIFIED | same | n/a | Keep |
| C13 | Standard/Plus $30; VPC-SC and CMEK only on Standard and Plus; no billing term | VERIFIED | same | n/a | Keep |
| C14 | "your data... isn't used to train Google models" | VERIFIED | same | n/a | Keep |
| C15 | notebooklm.google redirects to Gemini Notebook | VERIFIED | https://notebook.google/ (200) | n/a | Keep |
| C17 | "Gemini has the lowest paid entry price on this list" | VERIFIED | $4.99 vs table | n/a | Keep |
| C84 | "Gemini Enterprise accepts any identity provider that supports OIDC or SAML 2.0" | VERIFIED | https://docs.cloud.google.com/gemini/enterprise/docs/configure-identity-provider | n/a | Keep |
| C85 | Workspace admins can "search Gemini log events" | VERIFIED | https://knowledge.workspace.google.com/admin/reports/gemini-for-workspace-log-events | n/a | Keep |
| C86 | Chats auto-delete "after 90 days, about 18 months or about 3 years" | VERIFIED | Workspace conversation-history settings page (90 / 540 / 1080 days) | n/a | Keep |
| C18 | Claude Free, Pro $17/$20, Max $100, Ultra $200, Team Standard $20/$25, Premium $100/$125, Enterprise $20 annual plus usage | VERIFIED | https://claude.com/pricing | n/a | Keep |
| C19 | Enterprise "$20 per seat per month, billed annually, with a 20-seat minimum and usage billed separately at API rates" | VERIFIED | same | n/a | Keep |
| C20 | "Teams of 2 to 150 people"; Team SSO, no training by default, connector admin controls | VERIFIED | same ("For teams of 2 to 150") | n/a | Keep |
| C21 | SCIM, audit logs, Compliance API, custom retention Enterprise-only; "Opt-out" on Free, Pro and Max | VERIFIED (Ultra omitted) | same | n/a | R5 |
| C22 | "$17 Pro plan includes Projects, Research, Claude Code and Claude in Chrome" | VERIFIED | same | n/a | Keep |
| C87 | Privacy Center lists ISO 27001:2022, ISO/IEC 42001:2023, SOC 2 Type I and Type II, HIPAA-ready configuration with BAA | VERIFIED | https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained | n/a | Keep; fix URL (R6) |
| C44 | Perplexity "Citations in every answer" on free; Pro adds Deep Research and model choice | VERIFIED | https://www.perplexity.ai/hub/pricing (cycle 1) | n/a | Keep |
| C45 | Pro $20/$200yr, Max $200/$2,000yr, Enterprise Pro $40 ($400/yr), Enterprise Max $325 ($3,250/yr) | VERIFIED | https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack | n/a | Keep |
| C47 | Slack connector summarizes, combines with web, posts back; Pro, Max, Enterprise Pro, Enterprise Max | VERIFIED | same | n/a | Keep |
| C88 | "Paid plans also include Computer... 'an independent digital worker that completes tasks and workflows for you'" | VERIFIED | https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer ("available on paid plans"; free accounts get a limited one-time allowance) | n/a | Keep |
| C89 | Security page: "SOC 2 Type 2 certified by independent auditors." | VERIFIED | https://www.perplexity.ai/hub/security | n/a | Keep |
| C28 | Works in Word, Excel, PowerPoint, Outlook, OneNote, Teams; Premium grounds in Graph | VERIFIED | https://learn.microsoft.com/en-us/copilot/plan/copilot-overview (ms.date 2026-11-10) | n/a | Keep |
| C29 | "renamed the Microsoft 365 Copilot app to Microsoft Copilot" | VERIFIED | same ("The Microsoft 365 Copilot app is now called Microsoft Copilot") | n/a | Keep |
| C30 | EDP: not used to train foundation models; labels, retention, audit | VERIFIED | https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection | n/a | Keep |
| C31 | Add-on $21 yearly, $18 promo for existing Business customers' first year, Jul 1 to Dec 31, 2026, $25.20 monthly; bundles $23.50 and $32 | VERIFIED | https://www.microsoft.com/en-us/copilot/pricing/business | n/a | Keep |
| C32 | Copilot Chat "included at no additional cost with eligible Microsoft 365 plans"; Cowork, Autopilot, Work IQ APIs via Copilot Credits | VERIFIED | same | n/a | Keep |
| C33 | Without add-on, no Graph; upload files or open content in Outlook/Teams | VERIFIED | copilot-overview | n/a | Keep |
| C34 | Copilot Code needs add-on plus usage-based billing, in Frontier | VERIFIED | copilot-overview | n/a | Keep |
| C35 | EU Data Boundary excludes web search queries and Anthropic Claude models | VERIFIED | enterprise-data-protection, footnote 3 | n/a | Keep |
| C90 | "over 100 prebuilt connectors", including Salesforce, ServiceNow and Jira | VERIFIED | https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview (ms.date 2026-10-06) | n/a | Keep |
| C37 | Cursor Free, Plus $8, Premium $30, Super $100, Ultra $200, Teams from $30, Enterprise custom; no annual prices | VERIFIED | https://cursor.com/pricing | n/a | Keep |
| C38 | "The $8 Plus plan is limited to Grok models" | VERIFIED | same ("Only Grok models are available on this plan") | n/a | Keep |
| C39 | No-training commitment applies when Privacy Mode is enabled by the user or a team admin | VERIFIED | https://cursor.com/security | n/a | Keep |
| C40 | SOC 2 Type II, ISO/IEC 27001:2022, ISO/IEC 42001:2023 | VERIFIED | same | n/a | Keep |
| C50 | Copilot Free (2,000 completions), Pro $10, Pro+ $39, Max $100, Business $19/granted seat, Enterprise $39; "1 AI credit = $0.01 USD" | VERIFIED | https://docs.github.com/en/copilot/get-started/plans ; https://github.com/features/copilot/plans | n/a | Keep |
| C51 | Free lacks coding agent and code review; agent from Pro | VERIFIED | plans page | n/a | Keep |
| C52 | From April 24, 2026, Free/Pro/Pro+/Max interactions may be used for training unless opted out | VERIFIED | https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies | n/a | Keep |
| C91 | Agent can be started from Microsoft Teams, Slack, Linear, Azure Boards and Jira | VERIFIED | about-copilot-integrations ("trigger Copilot cloud agent directly from...") | n/a | Keep; fix URL (R6) |
| C92 | Copilot audit logs (180 days) | VERIFIED | review-audit-logs ("The audit log retains events for the last 180 days") | n/a | Keep; fix URL (R6) |
| C93 | "Its admin-and-data score (6/10) is the lowest here: in the Copilot pages we read, we found... no SSO, SCIM or retention controls" | CONTRADICTED | https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business | n/a | R2, R3 |
| C109 | Price note: "Cursor and GitHub Copilot show monthly prices only" | VERIFIED | cursor.com/pricing; docs.github.com plans | n/a | Keep |
| C23 | Hub "hosts over 3M models, 1M datasets, and 2M AI apps (Spaces)" | VERIFIED | https://huggingface.co/docs/hub/index (cycle 1, 200) | n/a | Keep |
| C24/C25 | PRO $9, Team $20/user, Enterprise $50/user; CPU endpoint $0.03/h, T4 $0.50/h; T4 small Space $0.40/h, $288/month | VERIFIED | https://huggingface.co/pricing | n/a | Keep |
| C27 | "The Hub is not a work assistant: Hugging Face runs a separate chat app, HuggingChat" | VERIFIED | https://huggingface.co/chat/ (200) | n/a | Keep |
| C95 | Code node lets you "write custom JavaScript or Python and run it as a step in your workflow." | VERIFIED | https://docs.n8n.io/build/code-in-n8n/using-the-code-node | n/a | Keep; fix URL (R6) |
| C56 | n8n Starter €20, Pro €50, Business €667 (self-hosted only), annual; Cloud trial no card | VERIFIED | https://n8n.io/pricing/ | n/a | Keep |
| C61-C66 | Claude Code definition, surfaces, CLAUDE.md, hooks, Git for Windows note, git/GitLab CI/CD/MCP, "plans the approach..." | VERIFIED | https://code.claude.com/docs/en/overview | n/a | Keep |
| C97 | Score input: Gemini pricing clarity (b) "none found" (score 8) | CONTRADICTED | gemini.google/us/subscriptions ("You can extend your limits by purchasing AI credits") | n/a | R2 (→ 7) |
| C98 | Score input: Gemini integrations MCP "not found" (score 8) | CONTRADICTED | docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server | n/a | R2 (→ 9) |
| C99 | Score input: Claude integrations (d) 100+ catalogue "not found" (score 9) | CONTRADICTED | claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude ("over 950 MCP servers") | n/a | R2 (→ 10) |
| C100 | Score input: Cursor pricing clarity (b) "none found" (score 9) | CONTRADICTED | cursor.com/pricing ("top-offs"; third-party models "billed separately by usage") | n/a | R2 (→ 8) |
| C101 | Score input: n8n pricing clarity (b) "none found" (score 9) | CONTRADICTED | n8n.io/pricing/ (overage fees "Capped"; "purchase extra credits") | n/a | R2 (→ 8) |
| C102 | Score input: GitHub Copilot integrations (c) "not found" (score 8) | CONTRADICTED | docs.github.com/en/copilot/concepts/customizations/custom-agents | n/a | R2 (→ 9) |
| C103 | Score input: Perplexity integrations MCP "not found" (score 9) | CONTRADICTED | perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors | n/a | R2 (→ 10) |
| C104 | Score input: Gemini SCIM credited | OPINION (scope judgment) | configure-identity-provider (SCIM for Entra ID group fetch and Okta autocomplete, not user provisioning) | n/a | R7 (keep, define) |
| C105 | "ChatGPT scores highest on our rubric because it pairs a free plan and an $8 Go plan with every admin and data control we check" | OPINION (reason not distinctive: Gemini matches it) | research.md score sheet | n/a | R4 |
| C80 | "Among the general assistants, ChatGPT and Gemini are the two that score 10 on our free-and-entry criterion" | VERIFIED | score sheet | n/a | Keep |
| C81 | "Cursor... is the highest-scoring coding tool on this list" | VERIFIED (holds after re-score, 8.2 vs 8.1) | recomputation | n/a | Re-confirm after R2 |
| C96 | "the three coding tools, n8n and Hugging Face each cover one job on our count and take places 6 to 10" | VERIFIED (holds after re-score) | recomputation | n/a | Re-confirm after R2 |
| C74 | 10-seat costs: $200, $200, $190, $210 (basis not stated), $210 ($180 promo), from $300, $400 | VERIFIED | vendor pages above | n/a | Keep |
| C77 | "no vendor saw this article before publication" | VERIFIED (publisher confirmation, brief Human input 4) | brief.md | n/a | Keep |
| C82 | Claude Code DEPLOYMENT "Cloud (local CLI, desktop, web)" | VERIFIED | code.claude.com/docs/en/overview (no self-hosted option) | n/a | Keep |

## Audit results

- 3 Source quality: ✓ Primary sources throughout. help.openai.com is now readable directly, so C02, C03a and C05 no longer need search-index evidence. trust.openai.com still returns 403 to curl.
- 4 Product claims: ⚠ All new revision-1 product facts verified (Gemini admin controls, Anthropic certifications, Perplexity Computer and security, Microsoft connectors, n8n Code node, Copilot integrations and audit log). Two are contradicted: the Pro pause (C1b) and Copilot SSO/SCIM (C93).
- 5 Competitor claims: ✓ Factual, sourced comparisons with no superlatives beyond the rubric. The Copilot admin finding understates the product (C93).
- 6 Technical accuracy: ✓ MCP, SCIM, SAML/OIDC, Graph grounding, EDP, EU Data Boundary, Privacy Mode and Claude Code hooks/CLAUDE.md are described correctly.
- 7 Outdated information: ✗ C1b. Pro 200 reopened on September 29, 2026. Everything else is current as of 2026-11-14.
- 8 E-E-A-T: ⚠ 7/10. See the header notes. Held down by accuracy (Trust), not by the house byline.
- 9 Search intent: ✓ Commercial investigation for work tools. The scope statement (writing, research, coding, automation, model hosting; no image, video or voice tools) is in the dek.
- 10 SEO: ✓ H1 "The 10 best AI tools for 2026" and SEO title "Best AI tools | TheDevEdit" follow page-structures.md. Meta description is 156 characters and accurate. Slug `/ai-tools/` is correct. "top 10 AI tools" appears in the first 100 words. Internal links are `[LINK PENDING]` per Human input 4. 6 links redirect (R6).
- 11 AEO: ✓ Direct answer first. Comparison table, 4 numbered steps, 5 genuine FAQs. The FAQ score pair needs updating after R2.
- 12 GEO: ⚠ Entity-named, dated, standalone facts. The methodology is stated, but the ranking isn't reproducible from primary evidence until R2.
- 13 Entities: ✓ Official names and capitalization. No "GitHub Enterprise Cloud" or other GitHub product named. Keep it that way in R3.
- 14 Fluff: ✓ No filler. Forbidden-word regex scan: 0 hits. Em dashes: 0.
- 15 Directness: ⚠ Answer-first. Some sentences are long (short-answer sentence 1 is about 50 words; How to choose step 4 is about 64). Not blocking. Splitting them would help.
- 16 Human writing: ✓ Varied structure, no forced casualness, opinions labelled as editorial scores.
- 17 Repetition: ✓ Each review carries distinct facts. "As of November 2026" repeats by design.
- 18 Listicle: ✗ Count matches the title (10), methodology and selection rule are stated, no own-product bias. Ordering doesn't follow the documented evidence in 3 positions (Blocking 3).
- 19 Introduction: ✓ Two-sentence dek with method, scope and sourcing. Byline counts "10 tools reviewed".
- 20 Conclusion: ✓ None. How to choose and FAQ end the page.
- 21 FAQ: ✓ 5 genuine questions, 2 to 4 sentences each. Update "9.6 vs 9.3" after R2.
- 22 Links: ⚠ 54 unique external URLs checked with curl. 53 return 200, and trust.openai.com returns 403 to curl (it loaded through WebFetch in cycle 1). 6 redirect (R6). No broken links.
- Excluded vendors: ✓ Scripted, case-insensitive scan of all 305 rows (names, products in parentheses, parents, domains) against draft.md. Hits: Cursor and cursor.com (allowed exception). "GitHub" appears only as "GitHub Copilot", in the quoted Copilot data statement, and in 10 URLs, all of them `github.com/features/copilot/...` or `docs.github.com/en/copilot/...` (allowed under Human input 4). "Microsoft" matched only as GitHub's parent, and Microsoft is allowed. No other listed vendor appears. The URL R3 adds is also a `/en/copilot/` page.
- No hands-on wording: ✓ Every hit for test/tested/install/benchmark is a negation ("not hands-on tests", "We did not install, run or benchmark"), the n8n install method, the "not test results" disclaimer, or a `[STRUCTURE NOTE]` the formatter removes. Trust line, byline, dek, also-considered heading and CTA all describe documentation review. No /how-we-test/ link.
- Page structure (page-structures.md section 1, as modified by brief Human input 2): ⚠ 1.1: eyebrow, H1, 2-sentence dek, byline with "10 tools reviewed · prices checked", and a trust line pointing to #how-we-evaluated, all correct. 1.2: 3-sentence paragraph and 3 quick-pick cards under 12 words with Visit and Read review (pending). 1.3: replaced as directed (H2 claim, reviewed sources and date, weighted rubric, no terminal block). 1.4: H2, filters, sort, compare note, all 7 columns, price note and empty state present; one BEST FOR runs 5 words (R8). 1.5: omitted (optional). 1.6: all 10 blocks have rank, initials, H2, best-for tag, 2-sentence summary, score, Visit button, screenshot marker, one-sentence WHO IT'S FOR, STANDOUT, PRICING and 1 to 2 LIMITATIONS; no test strip and no invented numbers. 1.7: heading adapted, 8 one-line cards. 1.8: H2 and 4 question steps of 2 sentences each. 1.9: H2 and 5 questions in the reference pattern. 1.10: house author box per Human input 5; submit CTA says "same rubric" with a pending link. 1.11: formatter items (R9).
- Rubric arithmetic: ✓ All 12 weighted sums in the current sheet are correct, and so is the half-up rounding. The inputs are wrong (Blocking 3).

## Previous instructions check

| Audit-1 instruction | Status | Note |
|---|---|---|
| R1 /how-we-test/ link | fixed | Trust line links #how-we-evaluated; the "More on our process" link is removed |
| R2 re-score with literal anchors | fixed (method) / new errors | Anchors are literal, per-element checklists exist, arithmetic is correct. 8 element inputs miss documented facts, and 3 rank positions change (Blocking 2 and 3, R2) |
| R3 methodology sentence | fixed | Holds under my recomputation as well |
| R4 "Every fact links" and unlinked facts | fixed | Dek reworded, all listed links added |
| R5 custom GPTs FAQ | fixed | Quotes and "no date" verified. URL redirects (R6) |
| R6 $200 Pro pause | regressed (my error) | Applied as instructed, but the instruction was wrong: Pro 200 reopened on 2026-09-29. Undo per R1 |
| R7 Hugging Face / HuggingChat | fixed | |
| R8 Claude Code deployment | fixed | |
| R9 Cursor "cheapest" | fixed | |
| R10 Cursor partial integrations list | fixed | No excluded vendors added |
| R11 ChatGPT coding wording and "most jobs" | fixed (partly, justified) | Writer's deviation is correct: four tools tie at 5 jobs. The new "because" sentence needs R4 |
| R12 selection rule and Notion AI | fixed | |
| R13 redirecting URLs | fixed | All nine replaced. New redirects are listed in R6 |
| R14 Replit Starter link | fixed | URL now redirects to /billing/plans/starter-plan (R6) |
| R15 Claude Code Ultra | fixed | |
| R16 How to choose step 3 | fixed | |
| R17 How to choose step 4 | fixed | |
| R18 length limits | fixed | Dek, summaries, WHO IT'S FOR, LIMITATIONS, steps and also-considered cards are all within limits |
| R19 search-intent scope | fixed | |
| R20 formatter notes | fixed (flagged) | Carried as R9 |

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
