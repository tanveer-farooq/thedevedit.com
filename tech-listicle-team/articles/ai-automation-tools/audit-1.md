VERDICT: REVISE
CYCLE: 1
E-E-A-T: 7/10 (Experience 4, Expertise 8, Authoritativeness 8, Trust 7). Expected 8/10 after R1 to R7.
GEMINI LAYER: SKIPPED (lead instruction: quota 0; no Gemini call made, no Gemini output used)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 90 (VERIFIED 81, NEEDS_SOURCE 3, OUTDATED 3, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

Audit date: 2026-11-14.

**Method**
- I curl'd all 75 cited URLs for status, redirects and final URL.
- A script matched every quoted string in the draft against the fetched text.
- Automation Anywhere's docs are JavaScript-rendered, so I read them through WebFetch.
- Rows that sibling audits verified today were reused without a refetch: n8n C13 to C20 and C54 to C57 (/free-ai-tools/ and /ai-tools/ audits); Zapier C59, C57 and the Agents migration article (/ai-agents/ audit-1).
- Every price was re-read.

**Build check**
- `final-to-content.mjs` passes (exit 0) with both the 17:10 converter and the 21:38 converter: 7 tools, 5 FAQs, 7 also-considered.
- The filters line ("Self-hosted option") is correct. All 7 tools have a free tier and a business plan with SSO, while deployment splits 4 Both and 3 Cloud.
- The build drops 8 sentences that hold pending links. That is expected, except FAQ 1's /free-ai-tools/ sentence: that page is now live (R4).

**Excluded-vendor scan**
- No name or domain from the 305-row list appears in the draft. The only match was the verb "render".
- Checked and not on the list: all 7 ranked tools, all 7 Also-considered tools, and every named integration (Slack, Microsoft Teams, Gmail, Outlook, SharePoint, OpenAI, Anthropic, Google, Azure OpenAI, Amazon/AWS Bedrock, Google Vertex AI, Mistral AI, Azure AI Foundry, Claude, ChatGPT).
- Parent companies are clear too: Pipedream (Workday) and Make (Celonis).

## Blocking issues

1. **Make prices are outdated, and the "pricing page didn't display prices" claim is contradicted** (C4, C5). This appears in How we evaluated, the table, the price note, Make PRICING and the [NEEDS HUMAN INPUT] marker.
   - The Make pricing page is server-rendered. With the "Annual billing" toggle active (`aria-pressed="true"`) at 10,000 credits/mo, it shows Core "$9 /mo", Pro "$16 /mo", Teams "$29 /mo" (each "Save 15 %") and Enterprise "Custom".
   - The Aug 4, 2026 blog figures ($12 / $21 / $38) match neither view.
   - Evidence: https://www.make.com/pricing (raw HTML). Fix: R1. The score is unchanged, because Core is at or under $25.
2. **Zapier Agents migration is omitted** (C8).
   - Zapier is "migrating Agents (agents.zapier.com) to AI by Zapier". Each agent becomes a Zap step billed in tasks, and Zapier "has not set a date to turn off Agents yet". This was verified today in /ai-agents/ audit-1.
   - The AI by Zapier article the draft cites opens with "Migrating from Zapier Agents? AI by Zapier is where your agents now run."
   - The short answer, the quick pick and the card lead still sell "Agents ... on every plan, Free included".
   - Evidence: https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier. Fix: R2.
3. **Three quotes or figures are not on the page they link to** (C15, C21, C30).
   - **UiPath Autopilot.** `.../autopilot-for-developers` returns 307 to `.../about-autopilot`, which lacks "helps you generate and refine automations". The quote exists only in the `.md` variant served to AI fetchers.
   - **UiPath no-training.** "guarantees zero third-party training on your data." is not on the linked `configuring-llms` page. It is on `about-ai-trust-layer`.
   - **Zapier overage.** "1.25 times ... or 2.5 times" appears only in https://zapier.com/pricing.md. The human pricing page and Zapier's help article (updated Aug 15, 2026) say only "Your pay-per-task rate depends on your plan and billing cycle type."
   - Fix: R3.
4. **The /free-ai-tools/ page is live, but it is linked as pending, and How we evaluated doesn't cover its scores** (C3).
   - https://thedevedit.com/free-ai-tools/ returns 200.
   - The build drops FAQ 1's link sentence.
   - The lead's consistency rule needs the page to say its scores are specific to this list. /free-ai-tools/ scores n8n 9.3 and Zapier 8.2 (free-ai-tools/final.md lines 100 and 312).
   - Fix: R4.
5. **Review layout.** The user-approved 1.6 fields and limits (page-structures section 0 and 1.6; brief rule 10) postdate this draft. Every review needs restructuring before it can pass. Fix: R5.

## Rulings on the writer's open items

- **Make prices:** resolved (blocking 1). The plan cards are in the raw HTML, so no human browser check is needed. Delete the marker.
- **Automation Anywhere pricing:** confirmed.
  - /pricing, /products/pricing and /products/enterprise/pricing all return 404, and no vendor page publishes paid prices.
  - The "$750 Cloud Starter" figure in third-party listings is a 2020 number. Don't use it.
  - Free and entry stays 8.
  - Pricing clarity stays 8 with corrected reasoning. Element (c) applies, because "AI Agents consume Automation AI Credits" (https://docs.automationanywhere.com/r/automation-360/license-ai-agents).
  - Element (e) does not apply. The licenses overview documents user-based, volume-based and feature-based licenses and automation credits (https://docs.automationanywhere.com/r/automation-360/cloud-administration-licenses). That matches how UiPath's sales-only tiers were treated. See R7.
- **UiPath no-training credit:** upheld, with a better source.
  - The agents data page says "We do not use enterprise customers' data to train models." and "Third party LLMs managed by UiPath do not use customer data to train the models." (https://docs.uipath.com/overview/other/latest/overview/use-of-customer-data-with-agents).
  - UiPath's cross-product page says some products may use data to train UiPath's own models, so keep the wording scoped to agents (R3).
- **n8n compliance credit:** upheld.
  - n8n's security page says "annual audits by an independent auditor" and "Our SOC 2 report is available to enterprise customers".
  - It also says its downloadable SOC 3 report "contains the auditor's opinion".
  - This is consistent with /ai-tools/ and /free-ai-tools/.
- **Power Automate agent step:** upheld, with disclosure (R6).
  - Learn documents "Execute Agent and wait" from a cloud flow, but only for standard-harness Copilot Studio agents.
  - Copilot Studio is sold on the Power Automate pricing page, and its own pricing is public: "$200.00 /pack/month for 25,000 Copilot Credits", or pay-as-you-go (https://www.microsoft.com/en-us/copilot/pricing/copilot-studio).
  - So there is no new pricing-clarity deduction, and (c) is already taken.
- **Make human approval:** "not found" upheld.
  - help.make.com/llms.txt has no approval or human-in-the-loop page.
  - Make's own Mar 20, 2026 blog builds approvals from webhooks and data stores or OzyApprovals.
  - The only directory app is the third-party "Human Approval - HITL Platform" (HITL, Inc.). No tool gets credit for third-party apps.
- **Ties and recompute:** I recomputed every row with the published weights and half-up rounding: Zapier 9.70, UiPath 9.65, n8n 9.60, Activepieces 9.55, Power Automate 9.35, Make 9.30, Automation Anywhere 9.25.
  - All three tie-breaks are applied correctly, and no fix in this audit changes a score or a rank.
  - Sensitivity 7 holds: no UiPath or Automation Anywhere page states a connector count (checked uipath.com/product/integration-service, marketplace.uipath.com and automationanywhere.com/integrations).
- **Also upheld (scope judgments, C87):**
  - UiPath pricing (b) "none found": the footnote "usage may require additional purchase" covers agent and AI capacity, which (c) already counts.
  - Power Automate MCP "not found": Learn lists service-specific MCP connectors (for example the third-party "Draup MCP Server (Preview)"), not MCP support for cloud flows.

## Revision instructions

**R1 (blocking). Make prices.** Source: https://www.make.com/pricing, read 2026-11-14 with the Annual billing toggle active.
- How we evaluated: replace "Two pricing gaps: Make's pricing page didn't display plan prices in our review, so Make's prices come from its own August 2026 blog post. We found no published prices for Automation Anywhere's paid plans." with:
  `One pricing gap: we found no published prices for Automation Anywhere's paid plans.`
- Table, Make PRICING cell: `Core $9/mo (annual)`.
- Price note: replace the whole paragraph with two paragraphs:
  `Prices checked by hand on Nov 14, 2026 from each vendor's pricing page or help center, in USD except n8n (EUR). Entry paid plan shown, at annual billing where the vendor shows it.`
  `We found no published prices for Automation Anywhere's paid plans. Scores are editorial scores from documentation review (rubric above).`
- Make PRICING field:
  `Free (1,000 credits a month); Core $9, Pro $16 and Teams $29 a month at 10,000 credits, billed annually; Enterprise custom ([Make pricing](https://www.make.com/pricing), as of November 2026).`
- Delete the [NEEDS HUMAN INPUT: confirm Make's ...] marker and the blog link.
- In research.md, replace M03 with a pricing-page row and close Gaps 2.

**R2 (blocking). Zapier migration.** Sources: the migration guide (URL in blocking 2) and https://help.zapier.com/hc/en-us/articles/8496342944013-Use-AI-by-Zapier-to-analyze-and-return-data.
- Short answer, sentence 2: replace it with:
  `It connects 9,000+ apps, and paid plans run agents as [AI by Zapier](https://help.zapier.com/hc/en-us/articles/8496342944013-Use-AI-by-Zapier-to-analyze-and-return-data) steps inside Zaps.`
- Quick pick line: `9,000+ apps; agent steps inside Zaps on paid plans.`
- Card lead, sentence 1:
  `Zapier connects 9,000+ apps and lists Zapier MCP on every plan, Free included ([pricing](https://zapier.com/pricing)).`
  Keep sentence 2 (the "where your agents now run" quote).
- Add a CONS bullet:
  `[Agents is moving into AI by Zapier](https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier), billed in Zap tasks.`
- Drop "Agents are billed separately in activities, with 400 a month on Free" from PRICING.

**R3 (blocking). Wrong-page quotes.**
- **(a) UiPath card lead.** Replace `its free Community plan includes Autopilot, which ["helps you generate and refine automations"](https://docs.uipath.com/autopilot/other/latest/user-guide/autopilot-for-developers) from a prompt` with:
  `its free Community plan includes [UiPath Autopilot](https://docs.uipath.com/autopilot/other/latest/user-guide/about-autopilot), built to "Translate natural language into workflows, agents, schemas, and automations."`
  - That page has this exact text (200, no redirect).
  - https://www.uipath.com/pricing lists Autopilot under Community.
  - Update U06 in research.md.
- **(b) UiPath no-training.** Use:
  `UiPath's [agents data page](https://docs.uipath.com/overview/other/latest/overview/use-of-customer-data-with-agents) says "We do not use enterprise customers' data to train models."`
  If the AI Trust Layer quote is kept, link it to https://docs.uipath.com/automation-cloud/automation-cloud/latest/admin-guide/about-ai-trust-layer, not to `configuring-llms`.
- **(c) Zapier overage.** Replace "at 1.25 times the base rate on annual plans or 2.5 times on monthly plans ([pricing](https://zapier.com/pricing))" with:
  `at a rate that ["depends on your plan and billing cycle type"](https://help.zapier.com/hc/en-us/articles/15279018245901-How-pay-per-task-billing-works-in-Zapier)`
  This is also the con-bullet wording.

**R4 (blocking). Live sibling page and rubric-specific scores.**
- How we evaluated: replace "n8n also appears on our [top AI tools list](https://thedevedit.com/ai-tools/), where a general AI-tools rubric scores it 7.9. This rubric is built for automation, so the two numbers aren't comparable." with:
  `Scores are specific to this list and its automation rubric. Our [top AI tools list](https://thedevedit.com/ai-tools/) scores n8n 7.9, and our [free AI tools list](https://thedevedit.com/free-ai-tools/) scores n8n 9.3 and Zapier 8.2, on different rubrics.`
  - Zapier is unscored on /ai-tools/, so it stays out of that clause.
- FAQ 1, cut to the 60-word cap:
  `n8n's Community edition, if you can run a server: n8n's [edition comparison](https://docs.n8n.io/deploy/host-n8n/community-edition-features) lists no execution or workflow cap for it. In the cloud, Activepieces Free gives 1,000 credits a month for up to 5 users, and Zapier Free gives 100 tasks on two-step Zaps. Our [free AI tools list](https://thedevedit.com/free-ai-tools/) goes wider.`
  - This matches /free-ai-tools/ wording ("lists no execution or workflow cap").

**R5 (blocking). Restructure every review into the page-structures 1.6 fields and limits.**

**Fields and caps**
- Card lead: 25 to 40 words, then `<!-- END OF CARD -->`.
- Optional overview: at most 2 sentences and 45 words.
- WHY WE PICKED IT: at most 70 words, tied to the criteria the tool scored best on (use the score sheet).
- WHO IT'S FOR: at most 25 words.
- STANDOUT FEATURES: 3 to 5 bullets, 20 words each.
- INTEGRATIONS: 1 line, 4 to 8 names.
- PRICING: 1 line, 30 words.
- PROS and CONS: 3 bullets each, 12 words each.
- SCORE BREAKDOWN.
- No SHOW MORE text: move each fact into a field or cut it. Aim for 180 to 260 words below the card.

**Other sections over the new caps**
- How we evaluated: at most 2 paragraphs, then the rubric as a list of one line per criterion, 20 words each. The current rows run 33 to 64 words, so keep the full element rules in research.md. The "How tools were chosen" paragraph runs 92 words.
- Also considered, 20 words each: Tray.ai 26, Boomi 21, Gumloop 35, Pipedream 27, Relay.app 26, Copilot Studio 25.
- How to choose, 40 words each: Q4 runs 45.
- FAQ, 60 words each, with a one-sentence direct answer first: Q1 63, Q2 62, Q3 61, Q4 67.

**Verified rows to reuse.** IDs are from research.md, verified today unless marked new. "New" rows were verified today; add them to research.md with their URLs.

- **Zapier**
  - Standout: Z03 (model tiers; BYOK OpenAI, Anthropic, Google, Azure OpenAI, Amazon Bedrock), Z04 (Human in the Loop, Pro+), Z05 (Copilot, all plans, open beta), Z01 (Zapier MCP on all plans; Versions and Autoreplay on Pro+), Z07.
  - Pros: Z01/Z09 (9,000+ apps); Z11 ("We don't train on the data that runs through your workflows, on any plan"; SOC 2 Type II and SOC 3); Z01 (SAML SSO and audit log from Team).
  - Cons:
    - new: "On a Free plan, you cannot add tools or publish a Zap with an AI by Zapier step." (help 8496342944013)
    - Z03 (Premium uses 5x tasks)
    - new: Agents migration (R2)
    - new: plan-dependent overage (R3c)
    - Z01 (SCIM only on Enterprise)
- **UiPath**
  - Standout: U11 (escalations in Action Center), U05 (agent tools), U07 (MCP Servers), U09 (time, queue, event and API triggers), U19 (Automation Suite; new URL in R8).
  - Pros: U01 + new Autopilot row (Community "Free forever"); U18 (SOC 2 Type 2, ISO/IEC 27001, FedRAMP Moderate); new agents no-training row (R3b).
  - Cons:
    - U01 (Standard and Enterprise "Contact Sales for pricing")
    - U02 (agent runs consume units)
    - U17 (SCIM only on Enterprise)
    - new: Basic is "Hosted in our European region" (uipath.com/pricing)
    - new: "By default, agents on Community and Standard Trial organizations can only use Bring Your Own models." (U02 page)
    - new: Community eligibility is set by "the Community Agreement" (https://docs.uipath.com/automation-cloud/automation-cloud/latest/admin-guide/community-plan)
- **n8n**
  - Standout: N09 (approval before an agent runs a tool), N04 (AI Workflow Builder), F12 (AI Agent node), F13 (MCP Client Tool), F14 (Ollama Chat Model node), N07 (error workflows).
  - Pros: F10 (free Community edition); C70/N01 (priced per execution "regardless of complexity"); C73 (2,000+ integrations); F17 + new ("Our SOC 2 report is available to enterprise customers", n8n.io/legal/security/).
  - Cons: F11 (only owner and creator can access workflows in Community); N01 (SSO only on Business and Enterprise); F19 (internal-use license); N11 (full history only on Enterprise); C141 (no SCIM found).
- **Activepieces**
  - Standout: AP04 (AI piece and Run Agent), AP06 (Build with Chat), AP07 (MCP server), AP08 (name allowed providers only; the providers page also lists two excluded gateways), AP01 (one credit per run), AP13 (version history).
  - Pros: AP02 (MIT core); AP01 (flat $20 and $200 plans); AP16 (no training; SOC 2 Type 2); AP01 (Free for up to 5 users with MCP and API access).
  - Cons: AP14 (775 pieces); AP11 (approval piece is "Legacy"); AP01 (SCIM and audit logs only on Ultimate); AP01 (AI steps cost 2, 10 or 20 credits).
  - Don't feature AP10. The post is marked "researched and fact-checked by an advanced research system" and calls its example "illustrative".
- **Power Automate**
  - Standout: PA13 (approval types, answered in Outlook, Teams or the action center), PA07 (Copilot builds flows), PA09 (Execute Agent and wait; R6 licence note), PA10 (Azure AI Foundry models), PA12 (retry policy).
  - Pros: PA02 (free license with work accounts); PA16 (1,400+ connectors); PA20 (no training without consent); PA19 (Purview logs); PA21 (SOC 2 Type 2 scope).
  - Cons: PA02 (Free: standard connectors only, no sharing); PA05 (Copilot Credits for AI); new: Copilot Studio licence (R6); MCP not found for cloud flows.
- **Make**
  - Standout: M13 (five error handlers), M10 (Maia), M11 (MCP server), M06 (custom AI provider on paid plans), M15 (60-day versions), M18 (Make Code, paid plans).
  - Pros: M16 (3,000+ native apps, www.make.com/); new pricing row (Core $9, R1); M24 (SOC 2 Type II, SOC 3, ISO 27001 program); M23 (Maia doesn't train on customer data).
  - Cons: no native approval step found (llms.txt index); M20 to M22 (SSO, audit logs and custom roles only on Enterprise); M06 (extra credits cost 25% more); M10 (Maia is a beta on paid plans, 30-day trial on Free).
- **Automation Anywhere**
  - Standout: AA08 (MCP inbound tools), AA06 (agent tools and Human in the Loop), AA05 (AI Skills model connections), AA02 (Prompt-to-Automate in Community Edition), AA18 (On-Premises).
  - Pros: AA01 (free, "No credit card required"); AA09 (no training; SOC 1, SOC 2, ISO 27001:2022); AA18 (self-host option).
  - Cons: AA03 (no published paid prices); AA01 (small-business limits); AA07 (Co-Pilot needs an Automator AI Platform Base license); new: "AI Agents consume Automation AI Credits" (license-ai-agents); no SCIM found.

**Integration names**

Each name below is on the vendor's own integration page today. Each was checked against excluded-vendors.md: none is listed. Microsoft (Teams, SharePoint, Excel, OneDrive, Dataverse, Outlook) and Atlassian (Jira) are allowed.

On every catalogue, the "never use" names are excluded vendors that appear on that same page. Record each chosen name and its URL in research.md.

| Tool | Source page (final URL) | Names to use | Never use |
|---|---|---|---|
| Zapier | https://zapier.com/apps | Google Sheets, Gmail, Slack, Microsoft Teams, Salesforce, HubSpot, Notion, Airtable | Stripe, Shopify, monday.com, Twilio, GitHub, Zoho, Help Scout |
| UiPath | https://docs.uipath.com/integration-service/automation-cloud/latest/user-guide/ + `uipath-salesforce-sfdc`, `uipath-salesforce-slack`, `uipath-microsoft-teams`, `uipath-microsoft-outlook365`, `uipath-google-sheets`, `uipath-servicenow-servicenow`, `uipath-workday-workday`, `uipath-atlassian-jira` (all 200, no redirect) | Salesforce, Slack, Microsoft Teams, Microsoft Outlook 365, Google Sheets, ServiceNow, Workday, Jira (copy each display name from its page) | Snowflake, Shopify, Stripe, Twilio, GitHub, Zoho, Adobe, Oracle |
| n8n | https://n8n.io/integrations/ | Google Sheets, Gmail, Slack, Notion, Airtable, HubSpot, Microsoft Outlook, Telegram | Twilio, GitHub, MongoDB, Redis |
| Activepieces | https://www.activepieces.com/pieces | Google Sheets, Gmail, Slack, Microsoft Teams, HubSpot, Notion, Airtable, OpenAI | Apify, Shopify, Stripe, Twilio, monday.com, Webflow, GitHub, MongoDB, Zoho, Docusign, Oracle, ElevenLabs, Help Scout, Snowflake |
| Power Automate | https://learn.microsoft.com/en-us/connectors/connector-reference/ | SharePoint, Microsoft Teams, Excel Online (Business), OneDrive for Business, Microsoft Dataverse, Salesforce, ServiceNow | Adobe, Docusign, Zoho, monday.com, Snowflake, Stripe, Twilio, Shopify, GitHub, MongoDB, Apify, Oracle |
| Make | https://www.make.com/integrations | Google Sheets, Gmail, Slack, Microsoft Teams, Salesforce, HubSpot, Notion, Airtable | Shopify, Stripe, Twilio, monday.com, Zoho, Adobe, Oracle, Apify, Freshworks |
| Automation Anywhere | https://docs.automationanywhere.com/r/automation-360/cloud-viewing-packages ("Packages available in Automation 360"; JS page, read via WebFetch) | Microsoft 365 Outlook, Microsoft Teams, SharePoint, Google Sheets, ServiceNow, Slack, Workday, Jira | Databricks, DocuSign, GitHub, Snowflake |

Notes on the table:
- **Power Automate:** don't write "Office 365 Outlook" from the connector reference; it wasn't in the list I fetched.
- **Automation Anywhere:** don't use https://www.automationanywhere.com/products/integrations. It refers to release "A.29" and names excluded vendors (DocuSign, IBM, Oracle). automationanywhere.com/integrations names no apps.

After the restructure, re-run `final-to-content.mjs` and the 2-sentence, 45-word paragraph check.

**R6. Power Automate precision.**
- Add a CONS bullet:
  `Agent steps need [Copilot Studio](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio), licensed separately ($200 per 25,000 credits).`
- Where the agent step is described, add that only standard-harness agents can be called from a cloud flow (PA09 page).
- Seeded credits: replace "Microsoft's AI Builder licensing page says seeded AI Builder credits, such as the 5,000 a month in Premium, are removed on November 1, 2026, with existing seeded credits honored to the end of the contract term." with:
  `Microsoft's [AI Builder page](https://learn.microsoft.com/en-us/ai-builder/credit-management), updated October 2026, said seeded credits such as Premium's 5,000 "will be removed on November 1, 2026," with existing seeded credits honored to the end of the contract term.`
- Free license: anywhere the draft says Premium "adds ... attended desktop flows", add that the Free license already covers "authoring and running desktop flows locally (attended)" (PA02 page).

**R7. Automation Anywhere.**
- Add to PRICING or CONS:
  `[AI Agents consume Automation AI Credits](https://docs.automationanywhere.com/r/automation-360/license-ai-agents), and an Enterprise platform license includes a base entitlement.`
- Table FREE TIER: `Yes (Community Edition, small businesses)`. The build still reads it as Yes.
- research.md pricing-clarity row:
  - (c) −1, citing license-ai-agents.
  - (e): none, citing the licenses overview (URL in the rulings).
  - Score stays 8. Update Sensitivity 6.

**R8. UiPath details.**
- Table: `Basic from $25/mo; Standard and Enterprise via sales`. The pricing page says "Starting at $25 per month".
- Add the new UiPath cons from R5: European hosting on Basic, and the Community eligibility line.
- Automation Suite link: use https://docs.uipath.com/automation-suite/automation-suite/2.2510/installation-guide/automation-suite-overview. The current link 308s to the **2023.10** page.

**R9. Remaining redirects.** Use these final URLs:
- tray.ai/pricing → `https://tray.ai/pricing/`
- automationanywhere.com/products/community-edition → `https://www.automationanywhere.com/products/enterprise/community-edition`
- make.com/en → `https://www.make.com/`
- make.com/en/pricing → `https://www.make.com/pricing`
- make.com/en/security → `https://www.make.com/security`
- www.relay.app → `https://relay.app/`
- uipath.com/automation-cloud → `https://www.uipath.com/product/automation-cloud`

The other 65 URLs return 200 with no redirect. (make.com/en returned 403 to one curl and 200 on retry.)

**R10. research.md.**
- Add every "new" row from R1 to R8, and the integration names with their URLs.
- Record the rulings above under Sensitivity.
- Recount words and read time after R5 (the current 4,432 words gives 19.7, which rounds to 20, so the byline is right as drafted).

**R11 (optional).**
- n8n: add "Our SOC 2 report is available to enterprise customers" alongside the SOC 3 line.
- Make: for readers, note that Make's [Mar 20, 2026 guide](https://www.make.com/blog/human-in-the-loop) builds approvals from webhooks and data stores.

## Needs human input

- **Screenshots** for all 7 tools (markers present). Non-blocking per brief rule 4.
- **Submit page URL** for the CTA. Non-blocking.
- Nothing else. The Make price check is resolved (R1).

## Claim table

| ID | Claim (quoted/condensed) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1 | Dek: all seven have a free plan/edition and draft workflows from plain language | VERIFIED | pricing/help pages below | not run | Keep |
| C2 | Ties: 9.70 > 9.65; 9.60 > 9.55; 9.30 > 9.25 | VERIFIED | recomputation | not run | Keep |
| C3 | "n8n ... scores it 7.9" on /ai-tools/ | VERIFIED (incomplete) | ai-tools/final.md 274; free-ai-tools/final.md 100, 312 | not run | R4 |
| C4 | "Make's pricing page didn't display plan prices" | CONTRADICTED | https://www.make.com/pricing (raw HTML) | not run | R1 |
| C5 | Make Core from $12, Pro $21, Teams $38 | OUTDATED | same; blog https://www.make.com/blog/best-ai-automation-tools | not run | R1 |
| C6 | No published Automation Anywhere paid prices | VERIFIED | /pricing and two variants return 404 | not run | Keep |
| C7 | Zapier 9,000+ apps | VERIFIED | https://zapier.com/pricing | not run | Keep |
| C8 | "every plan, Free included, lists Zapier Agents and Zapier MCP" | OUTDATED (migration) | migration guide; pricing | not run | R2 |
| C9-C10 | "AI by Zapier is where your agents now run."; tiers; BYOK list; "create agentic workflows..." | VERIFIED | help 8496342944013 | not run | Keep |
| C11-C12 | Free $0/100 tasks; Pro $19.99 annual/$29.99; Team $69 (2,000); Enterprise custom; 400 activities | VERIFIED | zapier.com/pricing (+ pricing.md table) | not run | R2 drops activities |
| C13-C14 | AI by Zapier not on Free; two-step Zaps; Premium 5x | VERIFIED | help 8496342944013 (Free ✗) | not run | Keep |
| C15 | Overage "1.25 times ... or 2.5 times" | NEEDS_SOURCE | only in zapier.com/pricing.md; help 15279018245901 | not run | R3c |
| C16-C17 | Human in the Loop Pro+; Copilot open beta, all plans | VERIFIED | help 38733184458765; 15703650952077 | not run | Keep |
| C18-C19 | No training "on any plan"; SOC 2 (Type II), SOC 3; SAML SSO + audit log Team; SCIM, retention Enterprise | VERIFIED (reused C59/C57) | zapier.com/security-compliance; pricing | not run | Keep |
| C20 | UiPath Community includes Autopilot; robots, agents, review | VERIFIED | https://www.uipath.com/pricing | not run | Keep |
| C21 | Autopilot "helps you generate and refine automations" | NEEDS_SOURCE (307 to a page without it) | .../about-autopilot | not run | R3a |
| C22-C23 | Escalations quote; agent tools | VERIFIED | agent-escalations; about-uipath-agents | not run | Keep |
| C24-C25 | Basic $25, 2 robots, limited agent calls; Standard/Enterprise "Contact Sales for pricing"; 60-day trial; "An updated plan offering is coming soon."; agents from Standard | VERIFIED ("Starting at $25") | uipath.com/pricing | not run | R8 |
| C26-C28 | Agent units quote; triggers; Retry Scope quote; MCP Servers | VERIFIED | licensing; about-triggers; retry-scope; creating-uipath-mcp-servers | not run | Keep |
| C29 | Connect own LLM via AI Trust Layer | VERIFIED | configuring-llms; about-ai-trust-layer | not run | Keep |
| C30 | "guarantees zero third-party training on your data." | NEEDS_SOURCE (wrong page) | about-ai-trust-layer | not run | R3b |
| C31-C33 | Automation Suite self-hosted; SOC 2 Type 2 and ISO/IEC 27001; SCIM on Enterprise | VERIFIED | 2.2510 overview; uipath.com/product/automation-cloud; scim-provisioning | not run | R8, R9 |
| C34-C42 | n8n: Community without license key; "regardless of complexity"; Workflow Builder quote; tool approval and channels; €20/€50/€667; trial with no card; overage quote; no SCIM; owner-only quote; error workflow; full history on Enterprise; license quote; "aligns", SOC 3 | VERIFIED (prices re-read; rest reused C13-C20, C54-C57) | n8n.io/pricing/; docs.n8n.io pages | not run | Keep |
| C43-C48 | Activepieces: MIT; flat from $20; Free MCP/API, 5 users; AI piece quotes; 1 credit per run, 2/10/20; $0.007; save 2 months; 775 pieces; "Approval (Legacy)"; Build with Chat; provider keys | VERIFIED | activepieces.com/pricing, /pieces, /docs | not run | Keep |
| C49 | Auto retry / continue on fail | VERIFIED (weak source: AI-researched vendor blog) | activepieces.com/blog/... | not run | R5 note |
| C50 | Version history; no-training quote; SOC 2 Type 2; SSO Team; SCIM/audit/Git sync Ultimate | VERIFIED | /docs/flows/versioning; /security; /pricing | not run | Keep |
| C51 | Power Automate free for work accounts; Copilot builds flows; Premium $15 adds premium connectors, attended desktop flows, process mining | VERIFIED (Free also runs local desktop flows) | licensing/types; create-cloud-flow-using-copilot; PA pricing | not run | R6 |
| C52-C54 | Approval types and channels; $15/$150/$215 yearly; Free standard connectors; pay-as-you-go; Copilot Credits quote | VERIFIED | get-started-approvals; pricing; types; credit-management | not run | Keep |
| C55 | Seeded credits "are removed on November 1, 2026" | OUTDATED (page, Oct 8, says "will be removed") | credit-management | not run | R6 |
| C56 | Calls a Copilot Studio agent; Azure AI Foundry models | VERIFIED (licence not disclosed) | call-copilot-studio-agent; bring-your-own-model-prompts | not run | R6 |
| C57 | No MCP documented for cloud flows | VERIFIED (not found) | Learn search | not run | Keep |
| C58 | Copilot data quote; Purview logs; SOC 2 Type 2 scope | VERIFIED | faqs-copilot-data-security-privacy; activity-logs; offering-soc-2 | not run | Keep |
| C59-C61 | Make 3,000+ native apps; Maia quote; error handlers; Free 1,000 credits; credit quote | VERIFIED | make.com/; help.make.com; make.com/pricing | not run | R9 URLs |
| C62 | No approval step in Make's help center | VERIFIED (not found) | help.make.com/llms.txt; Make blog Mar 20, 2026 | not run | Keep |
| C63-C66 | SSO/audit/custom roles Enterprise; +25% credits; custom AI provider; 60-day versions; Make Code paid; MCP quote; SOC 2 Type II, SOC 3, ISO 27001; Maia no training | VERIFIED | help.make.com pages; make.com/security | not run | Keep |
| C67-C73 | Automation Anywhere: Community Edition terms and limits; Prompt-to-Automate; agent tools and HITL quotes; MCP quote; Co-Pilot license quote; AI Skills; On-Premises; no-training quote; SOC 1/2/ISO 27001:2022; no SCIM | VERIFIED | community-edition; docs (WebFetch) | not run | R7, R9 |
| C74-C79 | Workato, Tray.ai, Boomi, Gumloop, Pipedream, Relay.app lines | VERIFIED | each vendor URL cited | not run | R5 length |
| C80-C81 | How to choose Q3 (six wait-for-person steps; Activepieces Legacy; none in Make); Q4 usage units | VERIFIED | rows above | not run | Keep |
| C82-C86 | FAQ 1-5 facts; Zapier 9.7 vs n8n 9.6 (−0.2 / +0.1) | VERIFIED | rows above; score sheet | not run | R4 FAQ 1 |
| C87 | Scope judgments: UiPath and Make no-training scope, Power Automate agent, n8n compliance, Activepieces Legacy, Make approval, UiPath (b), Power Automate MCP | OPINION (upheld) | rulings above | not run | Record in research.md |
| C88 | Automation Anywhere pricing (e) "no billing basis found" | CONTRADICTED (score unchanged) | cloud-administration-licenses; license-ai-agents | not run | R7 |
| C89 | Read time 20 min | VERIFIED (4,432 words / 225 = 19.7) | count | not run | Recount after R5 |
| C90 | UiPath ranks 2nd: no stated connector count | VERIFIED (none found) | uipath.com/product/integration-service; marketplace | not run | Keep |

## Audit results

- **3 Source quality:** ⚠ Primary sources throughout. Two weak or wrong-page sources: the Make blog for prices (R1) and the Zapier pricing.md figures (R3c). Activepieces retries rest on an AI-written vendor post (C49).
- **4 Product claims:** ⚠ 81 of 90 verified. Three link to the wrong page (R3) and three are outdated (R1, R2, R6).
- **5 Competitor claims:** ✓ Factual, sourced and rubric-based. No invented weaknesses.
- **6 Technical accuracy:** ✓ MCP, BYOK, triggers, error handling and SCIM are described correctly. Power Automate desktop-flow precision: R6.
- **7 Outdated info:** ✗ Make prices, the Zapier Agents migration, and the seeded-credit tense.
- **8 E-E-A-T:** ⚠ 7/10. Docs-only experience is disclosed honestly, with no fabricated testing. Trust drops for the stale prices and the migration omission.
- **9 Search intent:** ✓ A ranked commercial list with prices, a table and a how-to-choose section. It answers early.
- **10 SEO:** ✓ The SEO title is 37 characters and the meta description 159. One H1, with the keyword in the H1 and dek. The slug is approved. There are 2 live internal links, which becomes 3 after R4.
- **11 AEO:** ⚠ The direct answer comes first. FAQ answers exceed the new 60-word cap (R5).
- **12 GEO:** ✓ Entity-named standalone facts, dated prices and a published rubric.
- **13 Entities:** ✓ Names and capitalization are consistent (UiPath, n8n, Activepieces, Microsoft Power Automate, Make, Automation Anywhere).
- **14 Fluff:** ✓ No forbidden words and no em dashes.
- **15 Directness:** ⚠ The method section is long for the new 1.3 cap (R5).
- **16 Human writing:** ✓ Varied phrasing and no stock AI phrasing.
- **17 Repetition:** ⚠ The Zapier 9,000+ apps and Agents line appears in the short answer, the quick pick, the card and the FAQ. Say it once (R2, R5).
- **18 Listicle and structure:** ✗ The new 1.6 fields are not applied, and there is no `<!-- END OF CARD -->` (R5). Otherwise as required: 7 ranked (only 7 scored, so the H2s need no "ranked"), the ordering methodology is stated, the house byline is used, and there are no test claims. The filters line is correct.
- **19 Introduction:** ✓ The dek is 2 sentences with the answer up front.
- **20 Conclusion:** ✓ None, which is correct.
- **21 FAQ:** ⚠ The questions are genuine but over the word caps (R5).
- **22 Links:** ⚠ 75 URLs: 65 return 200 directly, 10 redirect (R3a, R8, R9), and the Make blog link is removed by R1.

## Previous instructions check

Not applicable (cycle 1).

## Proposed additions to content.md

- "in one platform" / "sit in the same platform" (the UiPath lead and quick pick, and the Make lead) → name the plan or the product that includes each feature.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
