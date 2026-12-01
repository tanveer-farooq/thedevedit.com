# Research: AI automation tools
Date: 2026-11-14

## Inputs

| Field | Value |
|---|---|
| slug | ai-automation-tools (approved URL https://thedevedit.com/ai-automation-tools/) |
| content_type | tools |
| structure | page-structures.md section 1, modified per brief Human input 2, 3, 7, 8 (docs-based evaluation, house byline, BUSINESS PLAN WITH SSO column, per-tool SCORE BREAKDOWN, card lead + continuous scroll) |
| tools_covered | chosen by research, in rank order: Zapier, UiPath, n8n, Activepieces, Microsoft Power Automate, Make, Automation Anywhere |
| test_data | not provided (docs-based evaluation) |
| primary_keyword | ai automation tools |
| secondary_keywords | ai workflow automation tools, best ai automation tools, ai automation platforms (proposed; volumes not checked, see Gaps 1) |
| target_audience | (proposed) operations, IT and engineering leads at B2B companies choosing a platform to run business workflows with AI steps. Reason: every top-ranking page targets teams automating business processes, and the brief's angle is platforms with triggers, approvals and logs |
| search_intent | commercial investigation (proposed, as in brief). Reason: the top results are ranked "best of" lists with prices |
| item_count | 7 |
| product / competitors | not provided; no client product, no commercial relationship |
| site | thedevedit.com |
| live_url | not provided |

## Search intent and SERP notes

Ahrefs could not be used: both `keywords-explorer-overview` and `serp-overview` returned "API units limit reached" (6 units left). Volumes and difficulty are not checked (Gaps 1).

Pages read for the keyword "best AI automation tools 2026" (accessed 2026-11-14):

| ID | Page | Notes |
|---|---|---|
| S01 | https://zapier.com/blog/ai-automation-tools/ | "The 8 best AI automation tools in 2026": Zapier, Boomi, MuleSoft Anypoint, n8n, Tray, Microsoft Power Automate, UiPath, Gumloop. Vendor-written, ranks itself first. No FAQ; criteria section; table with best-for and pricing; no date |
| S02 | https://www.make.com/en/blog/best-ai-automation-tools | "5 Best AI Automation Tools for Teams in 2026" (Aug 4, 2026): Make, Zapier, n8n, Power Automate, Gumloop. Vendor-written, ranks itself first. Selection criteria, table, how to choose (5 questions), FAQ (6) |
| S03 | https://www.gamut.so/blog/best-ai-automation-tools | 14 platforms (Sep 30, 2026), written by an agent-platform vendor that ranks itself first. Includes n8n, Zapier, Make, Activepieces, UiPath, Automation Anywhere, Power Automate, Google Cloud Workflows, Bardeen, Lindy, Pipedream, an agent framework, and an excluded vendor (not named here). FAQ (5) |
| S04 | relay.app list (https://www.relay.app/blog/best-ai-automation-tools and https://relay.app/blog/the-best-ai-automation-tools) | HTTP 404. Relay.app's homepage says the company shut down (X06) |
| S05 | https://www.theneuron.ai/guides/best-ai-automation-tools/ | HTTP 403, not used |
| S06 | Web search summary of the SERP | Zapier, Make and n8n recur; UiPath leads enterprise/RPA picks; Tray.ai, Gumloop, Relay.app and Lindy recur |

Expected format: ranked list of 5 to 14 platforms, best-for labels, comparison table with pricing, pros and cons, how to choose, FAQ (free options, cost, coding, AI agent vs automation).

Questions searchers ask (from S02, S03 FAQs): best free AI automation tool; do I need to code; what does it cost; AI automation vs AI agents vs RPA; which is best for enterprise.

Gaps in current results:
- The three readable lists are written by vendors that rank themselves first (S01, S02, S03).
- Relay.app still appears on 2026 lists although it shut down in September 2026 (X06), and Gumloop and Pipedream have repositioned as agent products (X04, X05).
- Prices are undated or wrong-dated; none says which plan includes SSO, SCIM or audit logs.
- None applies a stated rubric, and none separates agent frameworks from workflow platforms.

## Methodology

**Candidate pool**: every platform named on S01 to S03 or recurring in S06: Zapier, Boomi, MuleSoft, n8n, Tray.ai, Microsoft Power Automate, UiPath, Gumloop, Make, Activepieces, Automation Anywhere, Google Cloud Workflows, Bardeen, Lindy, Pipedream, Relay.app, Workato (S06 search results), plus Microsoft Copilot Studio (linked from Power Automate's pricing page).

**Inclusion criteria** (all must hold):
1. A workflow automation platform: multi-step workflows that connect business apps and run on triggers or schedules. Out of scope: chat assistants (/ai-tools-like-chatgpt/), agent-first products (/ai-agents/), agent frameworks (/agentic-ai-platforms/), developer integration layers.
2. AI inside workflows is documented by the vendor (AI step or agent step).
3. A free plan or free edition with no end date, so a team can build and run a real workflow before talking to sales. (Trial-only platforms go to Also considered with the reason.)
4. Active in 2026 (2026-dated docs, release notes or pricing), available in the US.
5. Not on excluded-vendors.md.

Result: of the candidates researched, 7 platforms pass: Zapier, n8n, Make, Power Automate (Free license), Activepieces, UiPath (Community), Automation Anywhere (Community Edition). No shortfall. The draft says "The seven below passed every check" rather than claiming that no other platform could pass, because Google Cloud Workflows, Bardeen and MuleSoft were set aside on scope or price without a full review.

Word count method (draft frontmatter): visible words in the body, counting link anchor text and [LINK PENDING] markers, excluding frontmatter, HTML comments, URLs and [NEEDS HUMAN INPUT] lines; hand-counted section by section (no script available in this session), about 4,427. Read time 4,427 ÷ 225 = 19.7 → 20 min.

Excluded at criteria stage: Workato, Tray.ai, Boomi (trial only, criterion 3); MuleSoft (no public price or free plan found; not researched further); Gumloop, Lindy (agent-first, criterion 1); Pipedream (developer integration layer, criterion 1); Relay.app (shut down, criterion 4); Google Cloud Workflows, Bardeen (not researched; outside the angle: cloud-API orchestration service and a browser-extension tool); Microsoft Copilot Studio (agent builder, criterion 1).

**Ordering**: by editorial score, highest first. Ties at one decimal: unrounded total, then AI score, then admin score. Decimal arithmetic, half-up rounding.

**What was done**: documentation, pricing, help-center, trust/security and licensing review on 2026-11-14. No installation, no hands-on testing, no benchmarks. No vendor saw the article.

### Rubric (applied exactly)

| Criterion | Weight | Scoring |
|---|---|---|
| AI in workflows | 25% | Elements: (a) AI step that sends workflow data to a model; (b) AI agent that runs in or alongside workflows and chooses its own tools; (c) build or edit workflows from a plain-language description; (d) MCP support (platform acts as an MCP server or calls MCP servers); (e) model choice (bring your own key or model, or several providers). 10 = 5, 9 = 4, 8 = 3, 7 = 2, 6 = 1 or 0 |
| Run controls | 20% | Starts at 10, minus 1 for each element not found: (a) event or webhook triggers and time schedules; (b) error handling (retries, error paths or error workflows); (c) a step that pauses a run until a person approves or responds; (d) per-run history or logs; (e) version history or environments |
| Integrations | 15% | 6, plus 1 each: (a) vendor-stated catalogue of 1,000+ apps or connectors; (b) generic HTTP request step; (c) code step (JavaScript, Python, C# or VB.NET); (d) build your own connector (SDK or builder) |
| Free and entry access | 10% | 10 = free plan/edition with no end date and public paid entry at or under $25 (or €25) a month; 8 = free plan/edition with paid entry above $25 or no public paid price; 6 = trial only with a public paid price; 4 = trial only or nothing, no public price |
| Pricing clarity | 10% | Starts at 10, minus 1 each: (a) one or more paid plans priced only through sales; (b) overage, pay-as-you-go or extra-credit charges beyond included usage; (c) AI steps or agent runs billed at a higher rate than other steps or from a separate usage pool; (d) promotional, time-limited or region-varying list prices; (e) a plan whose billing basis we could not find |
| Admin and data controls | 20% | Starts at 10, minus 1 for each element not found on any plan a business can buy: SSO (SAML, OIDC or Entra ID sign-in); SCIM; audit logs; role-based access; vendor statement that customer data or prompts aren't used to train AI models; a compliance certification or audit report (for example SOC 2 or ISO 27001) named on a vendor trust, security, compliance or help page |

Rules recorded for the auditor:
- An element counts if the vendor documents it on any plan (plan limits go in the text).
- A no-training statement that covers one AI surface of the product counts (precedent: n8n AI Assistant, /ai-tools/ audit-2). Narrow statements are flagged below.
- Preview features count only if the vendor offers them on a plan without an invitation; none of the credited elements below is a private preview.
- "Not found" means not found in the pages listed, not that the product lacks it.

### Element sheet

**1. AI in workflows**

| Tool | (a) AI step | (b) agent | (c) describe-to-build | (d) MCP | (e) model choice | Score |
|---|---|---|---|---|---|---|
| Zapier | ✓ AI by Zapier, Pro+ (Z03) | ✓ "AI by Zapier is where your agents now run"; AI by Zapier steps with tools on paid plans (Z03, Z12); Agents migrating into AI by Zapier, billed in tasks (Z13) (rev. 1) | ✓ Copilot, all plans, open beta (Z05) | ✓ Zapier MCP, all plans (Z01) | ✓ BYOK: OpenAI, Anthropic, Google, Azure OpenAI, Amazon Bedrock (Z03) | 10 |
| UiPath | ✓ GenAI Activities (U04) | ✓ UiPath agents, tools run automations, call APIs, work with robots (U05) | ✓ Autopilot (U06) | ✓ UiPath MCP Servers in Orchestrator (U07) | ✓ "bringing your own LLM" (U08) | 10 |
| n8n | ✓ Basic LLM Chain and chain nodes (N10) | ✓ AI Agent node (F12) | ✓ AI Workflow Builder (N04) | ✓ MCP Client Tool (F13); MCP Server Trigger (C70) | ✓ Ollama Chat Model node and provider nodes (F14) | 10 |
| Activepieces | ✓ AI piece: Ask AI, Summarize, Classify, Extract (AP04) | ✓ Run Agent; agents as a flow step (AP04, AP05) | ✓ Build with Chat (AP06) | ✓ built-in MCP server (AP07) | ✓ connect your own provider keys (AP08) | 10 |
| Power Automate | ✓ prompts in Power Automate workflows (PA08) | ✓ call a Copilot Studio agent from a cloud flow, Execute Agent and wait (PA09) | ✓ Copilot in cloud flows (PA07) | not found for cloud flows | ✓ Azure AI Foundry models for prompts in Power Automate (PA10) | 9 |
| Make | ✓ Make AI Tools, paid plans (M08) | ✓ Make AI Agents (M09) | ✓ Maia, public beta on paid plans, 30-day trial on Free (M10) | ✓ Make MCP server (M11) | ✓ custom AI provider connections on all paid plans (M06) | 10 |
| Automation Anywhere | ✓ AI Skills (AA05) | ✓ AI Agents, tools include agents, processes, task bots, API tasks, forms (AA06) | ✓ Prompt-to-Automate (Community Edition, AA02); Co-Pilot for Automators (AA07) | ✓ MCP inbound tools (AA08) | ✓ Model connections to Amazon Bedrock, Azure OpenAI, Google Vertex AI, own infrastructure (AA05) | 10 |

Power Automate (d): searches of Microsoft Learn found MCP documented for Copilot Studio agents, not for Power Automate cloud flows. Not credited.

**2. Run controls**

| Tool | (a) triggers + schedules | (b) error handling | (c) human approval step | (d) run history | (e) versions/environments | Score |
|---|---|---|---|---|---|---|
| Zapier | ✓ Schedule by Zapier (Z07); webhooks Pro+ (Z01) | ✓ Autoreplay, Customized error settings, Pro+ (Z01) | ✓ Human in the Loop, Pro+ (Z04) | ✓ Zap run details (Z08) | ✓ Versions, Pro+ (Z01) | 10 |
| UiPath | ✓ time, queue, event, API triggers (U09) | ✓ Retry Scope (U10) | ✓ escalations powered by Action apps in Action Center (U11) | ✓ robot logs (U12) | ✓ package versions and rollback (U13) | 10 |
| n8n | ✓ Schedule Trigger (N05), Webhook node (N06) | ✓ error workflows, Error Trigger (N07); retry failed executions (N08) | ✓ human approval before an AI Agent runs a tool (N09) | ✓ Executions list (N08) | ✓ workflow history, named versions (N11); environments (C75) | 10 |
| Activepieces | ✓ Schedule and Webhook pieces (AP09) | ✓ auto retry, continue on fail (AP10) | ✓ Approval piece "Pause a flow until someone approves or disapproves", labelled Legacy (AP11) | ✓ Runs (AP12) | ✓ Version History (AP13) | 10 |
| Power Automate | ✓ automated triggers (PA07); scheduled cloud flows (PA11) | ✓ Run after, retry policy (PA12) | ✓ approvals, Start and wait for an approval (PA13) | ✓ flow run history (PA07, PA14) | ✓ drafts and versioning for solution-aware flows (PA15) | 10 |
| Make | ✓ webhooks, schedule a scenario (M12) | ✓ error handlers incl. Retry (M13) | **not found**: Make help-center index lists no approval or human-in-the-loop page; search found only community forum workarounds | ✓ Scenario history (M14) | ✓ Version history, 60 days (M15) | 9 |
| Automation Anywhere | ✓ event triggers (AA10); schedule a bot (AA11) | ✓ Error handler package: Try, Catch, Finally, Throw (AA12) | ✓ Human in the Loop in AI Agents (AA06) | ✓ Historical activity (AA13) | ✓ version control, Git integration (AA14) | 10 |

**3. Integrations**

| Tool | (a) 1,000+ | (b) HTTP | (c) code | (d) own connector | Score |
|---|---|---|---|---|---|
| Zapier | ✓ 9,000+ apps (Z01, Z09) | ✓ "Connections via webhooks", Pro+ (Z01) | ✓ Code by Zapier (Z01) | ✓ Zapier Developer Platform (Z10) | 10 |
| UiPath | not found: no count on Automation Cloud page or Integration Service docs (U03) | ✓ HTTP Request activity (U14) | ✓ Invoke Code, VB.NET or C# (U15) | ✓ Connector Builder (U16) | 9 |
| n8n | ✓ 2,000+ integrations (C73) | ✓ HTTP Request node (N12) | ✓ Code node, JavaScript or Python (C77) | ✓ Create nodes (N13) | 10 |
| Activepieces | not found: 775 pieces (AP14) | ✓ HTTP piece (AP14) | ✓ code step (AP14) | ✓ Build Custom Pieces (AP15) | 9 |
| Power Automate | ✓ "More than 1,400 prebuilt, certified connectors" (PA16) | ✓ HTTP and HTTP with Microsoft Entra ID connectors (PA17) | ✓ desktop flow scripting actions: Run Python script, Run JavaScript (PA18) | ✓ custom connectors (PA02) | 10 |
| Make | ✓ "3,000+ native apps" (M16) | ✓ HTTP app (M17) | ✓ Make Code app, JavaScript and Python, paid (M18) | ✓ custom apps (M19) | 10 |
| Automation Anywhere | not found | ✓ REST Web Service package (AA15) | ✓ Python Script package (AA15) | ✓ Package SDK (AA16) | 9 |

**4. Free and entry access**

| Tool | Free option | Paid entry | Score |
|---|---|---|---|
| Zapier | Free $0, 100 tasks/mo (Z01) | Professional $19.99/mo annual (Z01) | 10 |
| UiPath | Community "Free forever" (U01) | Basic $25/mo (U01) | 10 |
| n8n | Community edition, no license key (F10) | Starter €20/mo annual (C70, N01) | 10 |
| Activepieces | Free "Free forever, no card" (AP01) | Plus $20/mo flat (AP01) | 10 |
| Power Automate | Free license for work or school accounts (PA02) | Premium $15/user/mo paid yearly (PA01) | 10 |
| Make | Free, 1,000 credits/mo (M01) | Core $9/mo billed annually at 10,000 credits (M25, rev. 1) | 10 |
| Automation Anywhere | Community Edition, "No credit card required" (AA01) | no public paid price found (AA03) | 8 |

**5. Pricing clarity**

| Tool | (a) sales-only plan | (b) overage/extra charges | (c) AI billed separately/higher | (d) promo/region | (e) basis not found | Score |
|---|---|---|---|---|---|---|
| Zapier | −1 Enterprise "not available for direct online purchase" (Z01) | −1 pay-per-task overage; rate "depends on your plan and billing cycle type" (Z01, Z14, rev. 1) | −1 Advanced 3x and Premium 5x tasks (Z03) (rev. 1: Agents-activities note removed, Z13) | none | none | 7 |
| UiPath | −1 Standard and Enterprise "Contact Sales for pricing" (U01) | none found (users and robots are purchased per tier, not overage) | −1 "Production runs consume platform units or agent units" (U02) | none ("An updated plan offering is coming soon" is a notice, not a price) | none (Basic billed monthly) | 8 |
| n8n | −1 Enterprise contact sales (N01) | −1 overage "may apply"; "Capped" (N01, C139) | none: "Pricing is based on monthly workflow executions, regardless of complexity" (C70). AI Assistant credits are for the build assistant, not workflow AI steps | none (EUR pricing is not region-varying) | none (annual stated) | 8 |
| Activepieces | −1 Ultimate, Embed, Enterprise control via sales (AP01) | −1 overage $0.007/credit (AP01) | −1 AI steps 2/10/20 credits (AP01) | none | none (monthly or annual) | 7 |
| Power Automate | none among Power Automate plans (Premium, Process, Hosted Process, Process Mining add-on all priced, PA01). Copilot Studio's pre-purchase plan on the same page is a separate product | −1 pay-as-you-go; Process overage (PA02) | −1 AI Builder credits / Copilot Credits (PA05) | none | none ("user/month, paid yearly") | 8 |
| Make | −1 Enterprise "Custom" (M25, rev. 1) | −1 extra credits cost 25% more (M06) | −1 "some advanced features leveraging Make's AI Provider may use more" credits (M02) | none (Start-up Plan 50% off is an eligibility program, not a list price) | none (FAQ states monthly and annual billing) | 7 |
| Automation Anywhere | −1 no public paid prices found (AA03) | none found | −1 "AI Agents consume Automation AI Credits" (AA19, rev. 1) | none | none: licenses overview documents user-based, volume-based and feature-based licenses and automation credits (AA20, rev. 1) | 8 |

**6. Admin and data controls**

| Tool | SSO | SCIM | Audit logs | RBAC | No-training statement | Compliance | Score |
|---|---|---|---|---|---|---|---|
| Zapier | ✓ Team (Z01) | ✓ Enterprise (Z01) | ✓ Team (Z01) | ✓ Folder permissions (Team), Advanced admin permissions (Enterprise) (Z01) | ✓ (Z11) | ✓ SOC 2 (Type II), SOC 3 (Z11) | 10 |
| UiPath | ✓ Standard (U01) | ✓ Enterprise licensing plan (U17) | ✓ audit export, Standard (U01) | ✓ folder permissions (U12) | ✓ agents: "We do not use enterprise customers' data to train models." (U22, rev. 1; replaces U08) | ✓ SOC 2 Type 2, ISO/IEC 27001 (U18) | 10 |
| n8n | ✓ Business, Enterprise (N01) | **not found** (C141; docs index searched N03) | ✓ Enterprise (N01) | ✓ project roles (N14) | ✓ AI Assistant data (C140) | ✓ SOC 3 report; program "aligns" to SOC 2 (F17) | 9 |
| Activepieces | ✓ Team (AP01) | ✓ Ultimate (AP01) | ✓ Ultimate (AP01) | ✓ standard roles Team, custom RBAC Ultimate (AP01) | ✓ (AP16) | ✓ SOC 2 Type 2 report (AP16) | 10 |
| Power Automate | ✓ Microsoft Entra ID work or school accounts (PA02) | not found as a Power Automate feature (consistent with /ai-tools/ Microsoft rows) | ✓ Purview activity logs (PA19) | ✓ Dataverse security roles; flow owner and run-only permissions (PA13, PA19) | ✓ (PA20) | ✓ SOC 2 Type 2 in scope (PA21) | 9 |
| Make | ✓ Enterprise, OIDC and SAML 2 (M20) | **not found** (help-center index has no SCIM page) | ✓ Enterprise (M21) | ✓ custom roles Enterprise; organization and team roles (M22) | ✓ Maia system card (M23) | ✓ SOC 2 Type II, SOC 3, ISO 27001 program (M24) | 9 |
| Automation Anywhere | ✓ SAML (AA17) | **not found** | ✓ audit log (AA13) | ✓ RBAC governs MCP tools; roles and permissions (AA08) | ✓ "No Customer Data is used to train the models" (AA09) | ✓ SOC 1, SOC 2, ISO 27001:2022 (AA09) | 9 |

### Score sheet and arithmetic

Weights 0.25 / 0.20 / 0.15 / 0.10 / 0.10 / 0.20.

| # | Tool | AI | Run | Integr. | Free | Pricing | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Zapier | 10 | 10 | 10 | 10 | 7 | 10 | 9.70 | 9.7 |
| 2 | UiPath | 10 | 10 | 9 | 10 | 8 | 10 | 9.65 | 9.7 |
| 3 | n8n | 10 | 10 | 10 | 10 | 8 | 9 | 9.60 | 9.6 |
| 4 | Activepieces | 10 | 10 | 9 | 10 | 7 | 10 | 9.55 | 9.6 |
| 5 | Microsoft Power Automate | 9 | 10 | 10 | 10 | 8 | 9 | 9.35 | 9.4 |
| 6 | Make | 10 | 9 | 10 | 10 | 7 | 9 | 9.30 | 9.3 |
| 7 | Automation Anywhere | 10 | 10 | 9 | 8 | 8 | 9 | 9.25 | 9.3 |

- Zapier: 2.50 + 2.00 + 1.50 + 1.00 + 0.70 + 2.00 = 9.70 → 9.7
- UiPath: 2.50 + 2.00 + 1.35 + 1.00 + 0.80 + 2.00 = 9.65 → 9.7
- n8n: 2.50 + 2.00 + 1.50 + 1.00 + 0.80 + 1.80 = 9.60 → 9.6
- Activepieces: 2.50 + 2.00 + 1.35 + 1.00 + 0.70 + 2.00 = 9.55 → 9.6
- Power Automate: 2.25 + 2.00 + 1.50 + 1.00 + 0.80 + 1.80 = 9.35 → 9.4
- Make: 2.50 + 1.80 + 1.50 + 1.00 + 0.70 + 1.80 = 9.30 → 9.3
- Automation Anywhere: 2.50 + 2.00 + 1.35 + 0.80 + 0.80 + 1.80 = 9.25 → 9.3

Ties at one decimal, broken by the unrounded total: Zapier 9.70 > UiPath 9.65; n8n 9.60 > Activepieces 9.55; Make 9.30 > Automation Anywhere 9.25.

Zapier vs n8n difference (FAQ): pricing clarity +0.10 for n8n, admin −0.20 for n8n (SCIM) → net 0.10.

### Sensitivity (calls the auditor may revisit)

1. **Make human approval not found.** If Make documents a native approval step: run 10 → 9.50 → 9.5, Make moves to #5 above Power Automate.
2. **Activepieces Approval piece is labelled "Legacy".** Credited because the catalogue still lists it with "Wait for Approval". If withdrawn: 9.35, ties Power Automate unrounded; AI tie-break (10 vs 9) keeps Activepieces #4. No order change.
3. **UiPath no-training statement** (rev. 1: audit-1 upheld, source now U22, agents data page; wording kept scoped to agents because UiPath's cross-product page allows training of UiPath's own models for some products). If withdrawn: admin 9 → 9.45 → 9.5, UiPath drops to #4 behind n8n and Activepieces.
4. **n8n compliance** credited from a public SOC 3 report and an SOC 2-aligned program, as on /ai-tools/ and /free-ai-tools/. If withdrawn: 9.40 → 9.4, n8n drops to #4.
5. **Power Automate agent step** credited through the Copilot Studio connector (Copilot Studio is a separate license). If withdrawn: AI 8 → 9.10 → 9.1, Power Automate drops to #7.
6. **Automation Anywhere pricing clarity** (rev. 1, audit-1 ruling): (a) −1 no public paid prices (AA03); (c) −1 AI Agents consume Automation AI Credits (AA19); (e) not deducted, the licenses overview documents the billing bases (AA20). Score stays 8. If (c) is not deducted: 9.35, ties Power Automate; AI tie-break puts Automation Anywhere #5. Free and entry stays 8; the "$750 Cloud Starter" figure in third-party listings is a 2020 number and is not used.
7. **UiPath and Automation Anywhere connector counts**: neither vendor page we read states a catalogue size (audit-1 also checked uipath.com/product/integration-service, marketplace.uipath.com, automationanywhere.com/integrations). If either states 1,000+, +0.15.
8. **Rulings recorded from audit-1 (rev. 1):** Make prices resolved from the pricing page (M25), Gaps 2 closed. n8n compliance credit upheld (F17, N15). Power Automate agent step upheld; Copilot Studio is licensed separately and disclosed (PA09, PA23), no new pricing-clarity deduction because (c) is already taken. Make human approval "not found" upheld; Make's own guide builds approvals from webhooks and data stores (M26), and the third-party "Human Approval - HITL Platform" app earns no credit. UiPath pricing (b) "none found" and Power Automate MCP "not found" upheld. Recompute (half-up): Zapier 9.70, UiPath 9.65, n8n 9.60, Activepieces 9.55, Power Automate 9.35, Make 9.30, Automation Anywhere 9.25; no score or rank change in rev. 1.

## Item dossiers

### 1. Zapier (Zapier, Inc.)
- Plans (Z01, re-checked 2026-11-14): Free $0, 100 tasks/mo, 1 seat, two-step Zaps, 15-minute polling; Professional from $19.99/mo annual or $29.99 monthly (750 tasks); Team from $69/mo annual or $103.50 monthly (2,000 tasks); Enterprise "Pricing and limits are custom; not available for direct online purchase." Annual is 33% off monthly. Pay-per-task on Pro+ at 1.25x (annual) or 2.5x (monthly) the base task rate; usage pauses at 3x.
- Agents billed in activities: Free 400/mo, Pro 1,500/mo; per-run cap 10 (Free) / 40 (paid). Zapier Agents and Zapier MCP on all plans; AI by Zapier Pro+; Copilot daily limit on Free.
- Feature rows (Z01): webhooks Pro+; Code by Zapier (1 s runtime Free, 30 s Pro/Team, 2 min Enterprise); Filters & Paths, Autoreplay, Customized error settings, Versions Pro+; Shared workspace and Folder permissions Team+; SAML SSO Team+; SCIM Enterprise; Audit log Team+; Custom data retention Enterprise; "Approval requests" (Beta) Enterprise.
- AI by Zapier (Z03): "AI by Zapier is a built-in tool that lets you add AI-powered steps to your Zaps"; tiers Standard (1x tasks), Advanced (3x), Premium (5x), Bring Your Own Key (1x); BYOK providers "OpenAI, Anthropic, Google, Azure OpenAI, or Amazon Bedrock"; "AI by Zapier is where your agents now run."; tools let "you create agentic workflows that reason and act autonomously."
- Human in the Loop (Z04): "pause a Zap at a certain step so a human can review"; Professional, Team, Enterprise; actions Request Approval and Collect Data.
- Copilot (Z05): "Describe the workflow you want, and Zapier Copilot will create a basic outline of a trigger and one or more actions"; all plans; open beta.
- Security (Z11, F82 reused): "We don't train on the data that runs through your workflows, on any plan."; "SOC 2 (Type II) and SOC 3 certified"; data stored on AWS in the US.

### 2. UiPath (UiPath, Inc.)
- Pricing (U01): Community "Free forever" (Maestro Automate, Maestro Orchestrate, Studio or SDKs, Autopilot access); Basic "$25 per month", 2 robots, "Limited" agent calls, basic personal automations, "An updated plan offering is coming soon."; Standard "Contact Sales for pricing", 60-day free trial, unlimited robots and agent calls, SSO ("Bring your own Identity Provider"), audit export; Enterprise "Contact Sales for pricing". "Users and robots are available for purchase across all 3 tiers."
- Agent licensing (U02): "Production runs consume platform units or agent units, depending on your pricing plan."
- Agents (U05, U11): built in Studio Web Agent designer; tools run automations, call APIs, work with other agents and robots; escalations "are powered by Action apps in Action Center".
- Autopilot (U06): "helps you generate and refine automations faster and more intuitively using prompt-based generation"; needs a Studio user account and Automation Cloud connection.
- MCP (U07): create a UiPath MCP Server in Orchestrator; tools can include RPA automations, agents, Maestro packages, API flows, Integration Service activities.
- AI Trust Layer (U08): "UiPath guarantees zero third-party training on your data."; "Organizations that need a dedicated model can connect their own LLM through the AI Trust Layer." Final URL after redirect: docs.uipath.com/automation-cloud/automation-cloud/latest/admin-guide/configuring-llms.
- Self-hosting (U19): Automation Suite, "Linux-based deployment architecture for self-hosted UiPath automation."
- SCIM (U17): "This feature is available with the Enterprise licensing plan."
- Compliance (U18): "Automation Cloud is certified to SOC 2 Type 2, ISO/IEC 27001, HIPAA, HITRUST, FedRAMP Moderate, and StateRAMP".

### 3. n8n (n8n GmbH): facts reused from /ai-tools/ and /free-ai-tools/ research (verified 2026-11-14); prices re-checked today
- Plans (N01, re-checked): Starter "20€/mo, billed annually" (2.5K executions, hosted); Pro "50€/mo" (10K); Business "667€/mo" (40K, self-hosted only; hosted on waitlist); Enterprise Contact Sales. SSO and LDAP: Business, Enterprise. Audit logging and log streaming: Enterprise. Overage "Capped" (Starter, Pro), "Custom" (Enterprise); "overage charges may apply if you do not upgrade to the next usage tier." AI Assistant credits: Starter 1,600/mo; Pro up to 9,600/mo. "No credit card is required for the n8n Cloud trial."
- Community edition (F10, F11): free without license key; excludes SSO, projects, environments, external secrets, log streaming, sharing; "Only the instance owner and the user who creates them can access workflows and credentials." No execution or workflow cap mentioned.
- License (F19): "only for your own internal business purposes or for non-commercial or personal use."
- AI: AI Agent node (F12); MCP Client Tool (F13); Ollama Chat Model node (F14); AI Workflow Builder (N04): "enables you to create, refine, and debug workflows using natural language descriptions of your goals."; human-in-the-loop for tools (N09): "You can require human approval before an AI Agent executes a specific tool."; approval channels: n8n Chat, Slack, Discord, Telegram, Microsoft Teams, Gmail, WhatsApp Business Cloud, Google Chat, Microsoft Outlook.
- Run controls: Schedule Trigger (N05) "Use the Schedule Trigger node to run workflows at fixed intervals and times."; error workflows (N07) "With an error workflow, you can control how n8n responds to a workflow execution failure."; executions view and retry (N08); workflow history (N11) "View and restore previous versions of your workflow." (full history Enterprise; 24 hours all users; 5 days Cloud Pro).
- Security (F17): "aligns its security program to SOC 2"; SOC 3 report public.

### 4. Activepieces (Activepieces Inc.)
- Pricing (AP01): Free $0 "Free forever, no card", 1,000 credits/mo, unlimited flows, up to 5 users, MCPs and API access; Plus $20 flat/mo (10,000 credits, BYO AI keys); Team $200 flat/mo (50,000 credits, 25 users, SSO, standard roles); Ultimate custom (SCIM, audit logs, custom RBAC, Releases and Git Sync); Embed from $36k/yr; Enterprise control (own servers, air-gapped). Annual saves two months. Overage $0.007/credit (Plus, Team). One credit per run regardless of steps; AI steps 2 / 10 / 20 credits (fast / smart / frontier model); agentic actions 1 credit; BYO keys → AI steps 1 credit on Plus+. "Cloud or on-prem" hosting listed for every plan.
- License (AP02): "Activepieces' core is released as open source under the MIT license"; "enterprise / cloud editions features are released under Commercial License."
- AI piece (AP04): "Ask, summarize, classify, extract and create images with AI."; Run Agent: "Let an agent use tools and work step by step until the task is done."
- Build with Chat (AP06): "describe the outcome you want and Chat builds the agent or automation for you."
- Security (AP16): "Your automations, runs, documents and prompts never train a model, ours or anyone else's."; SOC 2 Type 2 report in the trust center; cloud "runs in Frankfurt by default".

### 5. Microsoft Power Automate (Microsoft)
- Pricing (PA01): Premium $15.00 user/month paid yearly; Process $150.00 bot/month paid yearly; Hosted Process $215.00 bot/month paid yearly; Process Mining add-on $5,000.00 tenant/month; 30-day trial on the pricing page.
- License types (PA02, Learn, updated 2026-09-22): Free license "Using basic Power Automate capabilities is included at no cost for work or school accounts in a Microsoft Entra tenant", cloud flows without sharing, standard connectors only; pay-as-you-go for capacity; custom connectors entitlement; trial license described as 90 days (pricing page says 30-day trial; neither length is used in the draft).
- AI Builder credits (PA05): "New customers can't purchase AI Builder capacity add-on anymore, and must purchase Copilot Credits."; "Seeded credits will be removed on November 1, 2026."; existing seeded credits honored to contract end.
- Copilot (PA07): "Use natural language to describe what you need, and create a flow through multiple steps of conversation."; mentions reviewing flow run history.
- Agents (PA09): "Call the agent from a Power Automate cloud flow by using the Microsoft Copilot Studio connector"; Execute Agent and wait.
- BYO model (PA10): "The Azure AI Foundry models for prompts feature is available within Copilot Studio, Power Apps, and Power Automate."; GPT-5 family not supported for BYO in prompts.
- Approvals (PA13): "Start and wait for an approval"; types incl. sequential; respond from Outlook, Teams or the action center; "Approvals User" Dataverse security role.
- Error handling (PA12): Run after settings; retry policy with fixed or exponential intervals.
- Connectors (PA16): "More than 1,400 prebuilt, certified connectors".
- Data (PA20): "we don't use your customer data to train Copilot or its AI features, unless you provide consent for us to do so."
- Compliance (PA21): Power Automate listed in SOC 2 Type 2 in-scope services.

### 6. Make
- Pricing page (M01, M02): Free 1,000 credits/mo; plans Core, Pro, Teams, Enterprise; "most actions consume 1 credit, while some advanced features leveraging Make's AI Provider may use more."; monthly or annual, annual cheaper; Start-up Plan 50% off Business for under 20 employees. Plan prices did not render (Gaps 2).
- Prices (M03, Make blog Aug 4, 2026): "starting from $12 a month for Core"; "$21 for Pro"; "$38 for Teams at the 10,000-credit tier, with custom Enterprise pricing above that."; Free "no credit card and no time limit".
- Plan change notice (M06, Nov 6, 2025): "Additional credits now cost 25% more than credits included in your plan"; "All paid plan users can now choose between Make's AI Provider or custom AI provider connections".
- Maia (M10): "Maia is your AI and automation co-worker in the Scenario Builder." "She creates scenarios, modifies existing ones, and fixes errors for you using your prompts." Public beta on paid plans; 30-day trial on Free.
- MCP (M11): "Make MCP server allows MCP clients, such as Claude and ChatGPT, to access tools and resources in your Make account."
- Error handlers (M13): Skip, Retry, Resume, Commit, Rollback.
- Versions (M15): "Make stores each saved version for 60 days".
- Audit logs (M21): "This feature is available on Enterprise plans." SSO (M20): Enterprise; OIDC and SAML 2. Custom roles (M22): Enterprise only.
- Maia system card (M23): "Make doesn't use customer data, such as user prompts, scenario structures, or outputs, to train" the model.
- Security (M24): "we have completed SOC 2 Type II and SOC 3 audits"; "an information security program that is ISO 27001 certified".

### 7. Automation Anywhere (Automation Anywhere, Inc.)
- Community Edition (AA01, AA02): free, "No credit card required"; small businesses only (exceeding 250 machines, 250 users or $5 million revenue disqualifies); up to five machines; 100 Document Automation pages/month; natural-language creation via Prompt-to-Automate; Windows and Mac.
- Pricing (AA03): https://www.automationanywhere.com/pricing returned HTTP 404 to our fetch; no published paid-plan prices found on vendor pages.
- AI Skills (AA05): "Each AI Skill connects to an AI model through a Model connection and can be reused across automations."; models from Amazon Bedrock, Azure OpenAI, Google Vertex AI, open-source and self-hosted.
- AI Agents (AA06): "Tools can include other AI Agents, Processes, Task Bots, API Tasks, and Forms."; "If claim details are incomplete, use the Human in the Loop to ask for assistance."
- Co-Pilot for Automators (AA07): "Accelerate development by describing goals in natural language for Co-Pilot to create and update automation."; "An Automator AI Platform Base license is required to enable Co-Pilot capability."
- MCP (AA08): "These tools enable third-party AI agents to discover, run, and retrieve results from Automation Anywhere automations"; creation and management governed by RBAC.
- Data/compliance (AA09): "No Customer Data is used to train the models"; "in compliance with SOC 1, SOC 2, ISO 27001:2022".
- Deployment (AA18): On-Premises: "the Control Room and the Bot Agent resides on the customer-owned and managed infrastructure."

## Claim table

Reused rows (from /ai-tools/ and /free-ai-tools/ research.md, verified 2026-11-14, same URL and quote): C70, C73, C75, C77, C139, C140, C141, F10, F11, F12, F13, F14, F17, F19 (n8n); F80, F81, F82 (Zapier). Prices re-checked today as N01 and Z01.

| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| Z01 | Zapier plans, prices, task overage, feature rows, 9,000+ apps | https://zapier.com/pricing | 3 official pricing | 2026-11-14 | Pro "$19.99/mo" annual, "$29.99/mo" monthly; Team "$69.00/mo" annual; Enterprise "not available for direct online purchase"; "you'll automatically switch to pay-per-task billing"; rows: Zapier Agents ✓ all, Zapier MCP ✓ all, AI by Zapier Pro+, Autoreplay, Customized error settings, Versions Pro+, SAML SSO Team+, User provisioning (SCIM) Enterprise, Audit log Team+, Folder permissions Team+, Advanced admin permissions Enterprise |
| Z03 | AI by Zapier, tiers, BYOK, agents | https://help.zapier.com/hc/en-us/articles/8496342944013-Use-AI-by-Zapier-to-analyze-and-return-data | 1 help | 2026-11-14 | "AI by Zapier is where your agents now run." / "you create agentic workflows that reason and act autonomously." / "OpenAI, Anthropic, Google, Azure OpenAI, or Amazon Bedrock" / Premium "5x tasks" |
| Z04 | Human in the Loop | https://help.zapier.com/hc/en-us/articles/38733184458765-Use-Human-in-the-Loop-to-pause-Zap-workflows-pending-human-review | 1 | 2026-11-14 | "lets you pause a Zap at a certain step so a human can review before your workflow continues"; Professional, Team, Enterprise |
| Z05 | Copilot builds Zaps from a description | https://help.zapier.com/hc/en-us/articles/15703650952077-Use-the-power-of-AI-to-generate-Zap-workflows | 1 | 2026-11-14 | "Describe the workflow you want, and Zapier Copilot will create a basic outline of a trigger and one or more actions"; all plans; open beta |
| Z07 | Schedule by Zapier | https://help.zapier.com/hc/en-us/articles/8496288648461-Schedule-Zap-workflows-to-run-at-specific-intervals | 1 | 2026-11-14 | "Schedule by Zapier is a built-in tool that lets you set up a Zap to run on a specific interval." |
| Z08 | Zap run details | https://help.zapier.com/hc/en-us/articles/20512774106125-View-specific-Zap-run-details | 1 | 2026-11-14 | "Zap run details provide information about the Zap, such as the Zap run status and data received and sent by each step." |
| Z09 | 9,000+ apps (help) | https://help.zapier.com/hc/en-us/articles/8496037690637-How-to-troubleshoot-errors-in-Zap-workflows | 1 | 2026-11-14 | "Zap workflows can connect with 9,000+ apps" (article 8496021340557 redirects here) |
| Z10 | Developer Platform | https://docs.zapier.com/platform/home | 1 | 2026-11-14 | "This section documents how to build and publish a Zapier integration." |
| Z11 | No training; SOC 2 Type II | https://zapier.com/security-compliance | 2 security | 2026-11-14 | "We don't train on the data that runs through your workflows, on any plan." / "Zapier is SOC 2 (Type II) and SOC 3 certified" |
| U01 | UiPath plans | https://www.uipath.com/pricing | 3 | 2026-11-14 | Community "Free forever"; Basic "$25 per month", 2 robots, "Limited" agent calls; Standard and Enterprise "Contact Sales for pricing"; "Start 60-day free trial"; "Bring your own Identity Provider"; "An updated plan offering is coming soon."; "Users and robots are available for purchase across all 3 tiers." |
| U02 | Agent runs consume units | https://docs.uipath.com/agents/automation-cloud/latest/user-guide/licensing | 1 | 2026-11-14 | "Production runs consume platform units or agent units, depending on your pricing plan." |
| U03 | No connector count on Automation Cloud page | https://www.uipath.com/automation-cloud | 3 | 2026-11-14 | Names Integration Service and Marketplace; no number |
| U04 | GenAI Activities | https://docs.uipath.com/activities/other/latest/integration-service/working-with-genai-activities | 1 | 2026-11-14 | "The UiPath GenAI Activities allow you to take advantage of quality-gated, task-specific actions"; Summarize Text, Categorize, Content Generation, Translate and others |
| U05 | UiPath agents and tools | https://docs.uipath.com/agents/automation-cloud/latest/user-guide/about-uipath-agents | 1 | 2026-11-14 | "UiPath-built agents are created using the Agent designer canvas in Studio Web"; tools run automations, call APIs, work with other agents and robots |
| U06 | Autopilot builds from natural language (rev. 1: old URL 307s to about-autopilot, which lacks the old quote) | https://docs.uipath.com/autopilot/other/latest/user-guide/about-autopilot | 1 | 2026-11-14 | "Build — Translate natural language into workflows, agents, schemas, and automations." (Core capabilities); uipath.com/pricing lists Autopilot under Community (audit-1) |
| U07 | UiPath MCP Servers | https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/creating-uipath-mcp-servers | 1 | 2026-11-14 | "Create a UiPath MCP Server in Orchestrator by selecting the UiPath type"; "Tools can include UiPath artifacts" |
| U08 | BYO LLM; zero third-party training (rev. 1: not used in draft; audit-1 found the training quote on about-ai-trust-layer, not configuring-llms; credit now U22) | https://docs.uipath.com/automation-cloud/automation-cloud/latest/admin-guide/configuring-llms | 1 | 2026-11-14 | "UiPath guarantees zero third-party training on your data." / "connect their own LLM through the AI Trust Layer" |
| U09 | Trigger types | https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-triggers | 1 | 2026-11-14 | "Time triggers - they instruct the automation to start at regular intervals." (queue, event, API triggers also defined) |
| U10 | Retry Scope | https://docs.uipath.com/activities/other/latest/workflow/retry-scope | 1 | 2026-11-14 | "retries the contained activities as long as the condition is not met or an error is thrown" |
| U11 | Escalations in Action Center | https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-escalations | 1 | 2026-11-14 | "Escalations are powered by Action apps in Action Center" |
| U12 | Robot logs; folder permissions | https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-logs | 1 | 2026-11-14 (search result) | robot logs at folder level; "View permission on Logs in the folder context" |
| U13 | Package versions, rollback | https://docs.uipath.com/orchestrator/docs/managing-processes | 1 | 2026-11-14 (search result) | select a package version or "Rollback to return to the previously used version" |
| U14 | HTTP Request activity | https://docs.uipath.com/activities/other/latest/developer/http-client | 1 | 2026-11-14 | "HTTP Request (legacy)": "Enables you to perform HTTP requests to a specified web API."; new HTTP Request in WebAPI 2.3.0+ (release notes, search) |
| U15 | Invoke Code | https://docs.uipath.com/activities/other/latest/workflow/invoke-code | 1 | 2026-11-14 (search result) | "Synchronously invokes VB.NET or C# code" |
| U16 | Connector Builder | https://docs.uipath.com/integration-service/automation-cloud/latest/user-guide/connector-builder-about | 1 | 2026-11-14 | "UiPath Connector Builder is a powerful tool that allows developers to create custom connectors for various APIs" (not quoted in draft) |
| U17 | SCIM Enterprise | https://docs.uipath.com/automation-cloud/automation-cloud/latest/admin-guide/scim-provisioning | 1 | 2026-11-14 | "This feature is available with the Enterprise licensing plan." |
| U18 | Certifications | https://www.uipath.com/product/automation-cloud (rev. 1 final URL of uipath.com/automation-cloud) | 3 | 2026-11-14 | "Automation Cloud is certified to SOC 2 Type 2, ISO/IEC 27001, HIPAA, HITRUST, FedRAMP Moderate, and StateRAMP" |
| U19 | Automation Suite self-hosted | https://docs.uipath.com/automation-suite/automation-suite/2.2510/installation-guide/automation-suite-overview (rev. 1; old URL 308s to the 2023.10 page) | 1 | 2026-11-14 (audit-1) | self-hosted UiPath deployment |
| N01 | n8n prices re-checked | https://n8n.io/pricing/ | 3 | 2026-11-14 | "20€/mo, billed annually"; "50€/mo"; "667€/mo"; Business self-hosted only; Enterprise Contact Sales; "overage charges may apply if you do not upgrade to the next usage tier." |
| N03 | n8n docs index searched for SCIM | https://docs.n8n.io/llms.txt | 1 | 2026-11-14 | All three segments read; user management, SAML, RBAC pages listed; no SCIM page |
| N04 | AI Workflow Builder | https://docs.n8n.io/build/ways-of-building-workflows/ai-workflow-builder | 1 | 2026-11-14 | "AI Workflow Builder enables you to create, refine, and debug workflows using natural language descriptions of your goals." |
| N05 | Schedule Trigger | https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger | 1 | 2026-11-14 | "Use the Schedule Trigger node to run workflows at fixed intervals and times." |
| N06 | Webhook node | https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook | 1 | 2026-11-14 | listed in docs index (N03) |
| N07 | Error workflows | https://docs.n8n.io/build/flow-logic/handle-errors-gracefully | 1 | 2026-11-14 | "With an error workflow, you can control how n8n responds to a workflow execution failure." / "The error workflow must start with the Error Trigger" |
| N08 | Executions; retry failed | https://docs.n8n.io/build/understand-workflows/understand-executions/view-all-executions | 1 | 2026-11-14 | "View and filter all executions for all workflows."; retry options on failed executions |
| N09 | Human approval for tools | https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools | 1 | 2026-11-14 | "You can require human approval before an AI Agent executes a specific tool."; channels incl. Slack, Microsoft Teams, Gmail, Microsoft Outlook |
| N10 | Chain nodes | https://docs.n8n.io/build/integrate-ai/understand-ai-components/what-chains-do | 1 | 2026-11-14 | Basic LLM Chain, Question and Answer Chain, Summarization Chain |
| N11 | Workflow history | https://docs.n8n.io/build/manage-workflows/view-change-history | 1 | 2026-11-14 | "View and restore previous versions of your workflow." |
| N12 | HTTP Request node | https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest | 1 | 2026-11-14 | "The HTTP Request node is one of the most versatile nodes in n8n." |
| N13 | Create nodes | https://docs.n8n.io/connect/create-nodes | 1 | 2026-11-14 | "Plan, build, test, and deploy a custom n8n node." (docs index) |
| N14 | Project roles | https://docs.n8n.io/administer/manage-users-and-access/set-permissions-and-roles-rbac | 1 | 2026-11-14 | "Project roles are available on:" n8n Cloud all plans; self-hosted Registered Community, Business, Enterprise |
| AP01 | Activepieces pricing | https://www.activepieces.com/pricing | 3 | 2026-11-14 | Free "$0" "Free forever, no card", 1,000 credits, up to 5 users, MCPs; Plus "$20" flat; Team "$200" flat; overage "$0.007 per credit"; AI steps 2/10/20 credits; SSO Team; SCIM, audit logs Ultimate |
| AP02 | MIT core | https://www.activepieces.com/docs/about/license | 1 | 2026-11-14 | "Activepieces' core is released as open source under the MIT license." |
| AP04 | AI piece | https://www.activepieces.com/pieces/ai | 3 | 2026-11-14 | "Ask, summarize, classify, extract and create images with AI." / Run Agent: "Let an agent use tools and work step by step until the task is done." |
| AP05 | Agents in flows | https://www.activepieces.com/docs/agents/in-flows | 1 | 2026-11-14 | "Drop an agent into a flow as a step." |
| AP06 | Build with Chat | https://www.activepieces.com/docs/ai/chat | 1 | 2026-11-14 | "describe the outcome you want and Chat builds the agent or automation for you." / "It picks the pieces, wires the steps, and fills in the configuration." |
| AP07 | MCP server | https://www.activepieces.com/docs/mcp/overview | 1 | 2026-11-14 | "Activepieces includes a built-in MCP server that lets AI assistants build flows, manage tables, test automations, and more" |
| AP08 | BYO provider keys | https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers | 1 | 2026-11-14 | "The Providers page in the AI Center is where platform admins connect AI providers."; Anthropic, OpenAI, Google Gemini, Mistral AI, Azure, AWS Bedrock, Google Vertex AI, OpenAI-compatible (two gateway providers on the list are excluded vendors; not named) |
| AP09 | Schedule, Webhook, HTTP pieces | https://www.activepieces.com/pieces | 3 | 2026-11-14 | "775 open-source pieces"; Schedule, Webhook, HTTP listed |
| AP10 | Auto retry, continue on fail | https://www.activepieces.com/blog/activepieces-error-handling-retries-and-alerts | 3 vendor blog | 2026-11-14 | HTML: "Before giving up, auto retry reruns a failing step" / "Continue on fail lets the run move past the failure." (draft paraphrases) |
| AP11 | Approval piece (Legacy) | https://www.activepieces.com/pieces/approval | 3 | 2026-11-14 | "Pause a flow until someone approves or disapproves"; page title "Approval (Legacy)" |
| AP12 | Runs | https://www.activepieces.com/docs/flows/debugging-runs | 1 | 2026-11-14 | "You can monitor each run that results from an enabled flow" |
| AP13 | Version history | https://www.activepieces.com/docs/flows/versioning | 1 | 2026-11-14 | "Activepieces keeps track of all published flows and their versions." |
| AP14 | Piece count, HTTP and code | https://www.activepieces.com/pieces | 3 | 2026-11-14 | "775 open-source pieces"; FAQ "Call any REST API from the HTTP piece or a code step." |
| AP15 | Custom pieces | https://www.activepieces.com/docs/build-pieces/misc/build-piece | 1 | 2026-11-14 | listed in docs index ("Build Custom Pieces") |
| AP16 | No training; SOC 2 Type 2; Frankfurt | https://www.activepieces.com/security | 2 security | 2026-11-14 | "Your automations, runs, documents and prompts never train a model, ours or anyone else's."; SOC 2 Type 2 report in trust center; "Our cloud runs in Frankfurt by default" |
| PA01 | Power Automate prices | https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing | 3 | 2026-11-14 | Premium "$15.00" "user/month, paid yearly"; Process "$150.00" "bot/month, paid yearly"; Hosted Process "$215.00" |
| PA02 | Free license, pay-as-you-go, custom connectors | https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types | 1 | 2026-11-14 | "Using basic Power Automate capabilities is included at no cost for work or school accounts in a Microsoft Entra tenant." / "Connector usage is limited to standard connectors only." / "subscribe to Power Automate Process licenses or enable pay-as-you-go" |
| PA05 | AI Builder credits, Copilot Credits | https://learn.microsoft.com/en-us/ai-builder/credit-management | 1 | 2026-11-14 | "New customers can't purchase AI Builder capacity add-on anymore, and must purchase Copilot Credits." / "Seeded credits will be removed on November 1, 2026." |
| PA07 | Copilot in cloud flows | https://learn.microsoft.com/en-us/power-automate/create-cloud-flow-using-copilot | 1 | 2026-11-14 | "Use natural language to describe what you need, and create a flow through multiple steps of conversation." |
| PA08 | Prompts in Power Automate workflows | https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompts-overview | 1 | 2026-11-14 | "use it in a Power Automate workflow to build an email processing automation" |
| PA09 | Call Copilot Studio agent from a flow; standard harness only (rev. 1) | https://learn.microsoft.com/en-us/power-automate/call-copilot-studio-agent | 1 | 2026-11-14 | Standard harness: "Call the agent from a Power Automate cloud flow by using the Microsoft Copilot Studio connector." / Microsoft Copilot harness: "You can't call this type of agent from a Power Automate cloud flow" / "Execute Agent and wait" |
| PA10 | BYO models for prompts | https://learn.microsoft.com/en-us/microsoft-copilot-studio/bring-your-own-model-prompts (final URL of ai-builder/byo-model) | 1 | 2026-11-14 | "The Azure AI Foundry models for prompts feature is available within Copilot Studio, Power Apps, and Power Automate." |
| PA11 | Scheduled cloud flows | https://learn.microsoft.com/en-us/power-automate/run-scheduled-tasks | 1 | 2026-11-14 (search result) | Scheduled cloud flow with start time and repeat interval |
| PA12 | Run after, retry policy | https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling | 1 | 2026-11-14 | "Use Run after settings to specify what should happen if an action fails" / "Retry policy in flow settings allows you to retry an action at either fixed or exponential intervals." |
| PA13 | Approvals | https://learn.microsoft.com/en-us/power-automate/get-started-approvals | 1 | 2026-11-14 | "Start and wait for an approval"; "Sequential approval"; respond "from an Outlook email, a Microsoft Teams adaptive card, or the Power Automate action center"; "Approvals User Dataverse security role" |
| PA14 | Run records | https://learn.microsoft.com/en-us/power-platform/admin/activity-logging-auditing/activity-logs-power-automate | 1 | 2026-11-14 | points to cloud flow run records and analytics for runs |
| PA15 | Drafts and versioning | https://learn.microsoft.com/en-us/power-automate/drafts-versioning | 1 | 2026-11-14 (search result) | version history and restore for solution-aware cloud flows |
| PA16 | Connector count | https://www.microsoft.com/en-us/power-platform/products/power-automate | 3 | 2026-11-14 | "More than 1,400 prebuilt, certified connectors" |
| PA17 | HTTP connectors | https://learn.microsoft.com/en-us/connectors/webcontentsv2/ | 1 | 2026-11-14 (search result) | HTTP with Microsoft Entra ID, premium; points to the "HTTP" connector for advanced scenarios |
| PA18 | Desktop scripting | https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting | 1 | 2026-11-14 (search result) | "scripting actions enable you to run blocks of code"; Run Python script, Run JavaScript |
| PA19 | Purview activity logs | https://learn.microsoft.com/en-us/power-platform/admin/activity-logging-auditing/activity-logs-power-automate (final URL of logging-power-automate) | 1 | 2026-11-14 | "You can view Microsoft Power Automate activities in Microsoft Purview, such as flow lifecycle events and permission changes." |
| PA20 | No training | https://learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy | 1 | 2026-11-14 | "we don't use your customer data to train Copilot or its AI features, unless you provide consent for us to do so." |
| PA21 | SOC 2 Type 2 scope | https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2 | 4 official compliance | 2026-11-14 | in-scope list includes "Power Automate" |
| M01 | Make Free plan, credits FAQ | https://www.make.com/pricing (rev. 1 final URL) | 3 | 2026-11-14 | "1000 credits per month" |
| M02 | AI Provider uses more credits | https://www.make.com/pricing (rev. 1 final URL) | 3 | 2026-11-14 | "most actions consume 1 credit, while some advanced features leveraging Make's AI Provider may use more." |
| M03 | (rev. 1: withdrawn; replaced by M25. The Aug 2026 blog prices match neither billing view) | | | | |
| M06 | Extra credits +25%; custom AI provider | https://help.make.com/adjustments-to-plans-and-pricing | 1 | 2026-11-14 | "Additional credits now cost 25% more than credits included in your plan" / "All paid plan users can now choose between Make's AI Provider or custom AI provider connections" |
| M08 | Make AI Tools | https://help.make.com/make-ai-tools-now-available-in-open-beta | 1 | 2026-11-14 | "We're excited to launch Make AI Tools for all paid plan customers."; "9 AI modules" |
| M09 | Make AI Agents | https://help.make.com/introduction-to-ai-agents | 1 | 2026-11-14 | "An AI agent is an autonomous system that acts to achieve its goals while following certain rules." |
| M10 | Maia | https://help.make.com/introduction-to-maia-by-make | 1 | 2026-11-14 | "She creates scenarios, modifies existing ones, and fixes errors for you using your prompts."; public beta on paid plans; 30-day trial on Free |
| M11 | Make MCP server | https://help.make.com/make-mcp-server | 1 | 2026-11-14 | "Make MCP server allows MCP clients, such as Claude and ChatGPT, to access tools and resources in your Make account." |
| M12 | Webhooks, schedule | https://help.make.com/webhooks ; https://help.make.com/schedule-a-scenario | 1 | 2026-11-14 | listed in help-center index |
| M13 | Error handlers | https://help.make.com/error-handlers | 1 | 2026-11-14 | Skip, Retry, Resume, Commit, Rollback; Retry "Stores incomplete executions so they can be retried automatically or manually" (paraphrase) |
| M14 | Scenario history | https://help.make.com/scenario-history | 1 | 2026-11-14 | "Scenario history contains information about scenario runs and user changes to the scenario." |
| M15 | Version history 60 days | https://help.make.com/scenario-version-control | 1 | 2026-11-14 | "Make stores each saved version for 60 days, except the latest version" |
| M16 | 3,000+ apps | https://www.make.com/ (rev. 1 final URL of make.com/en) | 3 | 2026-11-14 | "Connect 3,000+ native apps across your stack" (also "Connect 3,500+ apps out of the box") |
| M17 | HTTP app | https://help.make.com/new-http-app-is-now-available | 1 | 2026-11-14 | listed in help-center index |
| M18 | Make Code app | https://help.make.com/the-make-code-app-is-available | 1 | 2026-11-14 | "allows you to add arbitrary JavaScript or Python code to your scenario"; "It is available to all customers on paid plans." |
| M19 | Custom apps | https://help.make.com/introduction-to-make-apps | 1 | 2026-11-14 | "Custom apps are developed by Make users." |
| M20 | SSO Enterprise | https://help.make.com/single-sign-on | 1 | 2026-11-14 | "This feature is available to Enterprise customers."; OIDC and SAML 2 |
| M21 | Audit logs Enterprise | https://help.make.com/audit-logs | 1 | 2026-11-14 | "This feature is available on Enterprise plans." |
| M22 | Custom roles | https://help.make.com/custom-roles | 1 | 2026-11-14 | "Custom roles are available for Enterprise plan users only." |
| M23 | Maia no training | https://help.make.com/maia-by-make-system-card | 1 | 2026-11-14 | "Make doesn't use customer data, such as user prompts, scenario structures, or outputs, to train" |
| M24 | Make certifications | https://www.make.com/security (rev. 1 final URL) | 2 security | 2026-11-14 | "we have completed SOC 2 Type II and SOC 3 audits" / "an information security program that is ISO 27001 certified" |
| AA01 | Community Edition terms | https://www.automationanywhere.com/products/enterprise/community-edition (rev. 1 final URL) | 3 | 2026-11-14 | "No credit card required"; small-business limits (250 machines, 250 users, $5 million); "no more than five (5) machines"; "up to 100 pages per month" |
| AA02 | Prompt-to-Automate in CE | https://www.automationanywhere.com/products/enterprise/community-edition (rev. 1 final URL) | 3 | 2026-11-14 | "Build automations with drag-and-drop simplicity" with natural-language creation via Prompt-to-Automate |
| AA03 | No public paid prices | https://www.automationanywhere.com/pricing | n/a | 2026-11-14 | HTTP 404 to WebFetch; no prices found on vendor pages read |
| AA05 | AI Skills, model connections | https://docs.automationanywhere.com/r/automation-360/ai-skills | 1 | 2026-11-14 | "Each AI Skill connects to an AI model through a Model connection and can be reused across automations." / "models from leading hyperscalers like Amazon Bedrock, Azure OpenAI, and Google Vertex AI" |
| AA06 | AI Agents, tools, Human in the Loop | https://docs.automationanywhere.com/r/automation-360/create-manage-ai-agent | 1 | 2026-11-14 | "Tools can include other AI Agents, Processes, Task Bots, API Tasks, and Forms." / "If claim details are incomplete, use the Human in the Loop to ask for assistance." |
| AA07 | Co-Pilot for Automators | https://docs.automationanywhere.com/r/automation-360/cp-automators-ov | 1 | 2026-11-14 | "describing goals in natural language for Co-Pilot to create and update automation." / "An Automator AI Platform Base license is required to enable Co-Pilot capability." |
| AA08 | MCP inbound tools; RBAC | https://docs.automationanywhere.com/r/automation-360/mcp-tools-in-automation-anywhere | 1 | 2026-11-14 | "These tools enable third-party AI agents to discover, run, and retrieve results from Automation Anywhere automations" |
| AA09 | No training; certifications | https://docs.automationanywhere.com/r/automation-360/faq-data-security-generative-ai | 1 | 2026-11-14 | "No Customer Data is used to train the models" / "in compliance with SOC 1, SOC 2, ISO 27001:2022" |
| AA10 | Event triggers | https://docs.automationanywhere.com/bundle/enterprise-v2019/page/enterprise-cloud/topics/aae-client/attended-automation/cloud-event-triggers.html | 1 | 2026-11-14 (search result) | "An event trigger is a predefined action that runs an associated bot" |
| AA11 | Schedule a bot | https://docs.automationanywhere.com/bundle/enterprise-v2019/page/enterprise-cloud/topics/control-room/activity/cloud-schedule-a-bot.html | 1 | 2026-11-14 (search result) | Automation 360 "Schedule a bot" page |
| AA12 | Error handler package | https://docs.automationanywhere.com/bundle/enterprise-v2019/page/enterprise-cloud/topics/aae-client/bot-creator/commands/cloud-error-handling-command.html | 1 | 2026-11-14 (search result) | Try, Catch, Finally, Throw actions |
| AA13 | Historical activity; audit log | https://docs.automationanywhere.com/bundle/enterprise-v2019/page/v32-release-automation-workspace.html ; https://docs.automationanywhere.com/bundle/enterprise-v2019/page/enterprise-cloud/topics/control-room/audit-log/cloud-audit-log.html | 1 | 2026-11-14 (search result) | "Historical activity" page; audit log under Administration > Audit log |
| AA14 | Version control | https://docs.automationanywhere.com/bundle/enterprise-v2019/page/enterprise-cloud/topics/control-room/administration/configuring-version-control.html | 1 | 2026-11-14 (search result) | "Automation 360 includes version control capabilities" |
| AA15 | REST Web Service and Python Script packages | https://docs.automationanywhere.com/bundle/enterprise-v2019/page/enterprise-cloud/topics/aae-client/bot-creator/commands/python-package-releases.html | 1 | 2026-11-14 (search result) | REST Web Service package (Delete, Get, Patch, Post, Put); Python Script package |
| AA16 | Package SDK | https://docs.automationanywhere.com/bundle/enterprise-v2019/page/enterprise-cloud/topics/developer/cloud-create-package-overview.html | 1 | 2026-11-14 (search result) | build custom actions and upload packages to the Control Room |
| AA17 | SAML | https://docs.automationanywhere.com/bundle/enterprise-v2019/page/v32-release-automation-workspace.html | 1 | 2026-11-14 (search result) | "IdP group mapping | Enable SAML automatic user account provisioning" |
| AA18 | On-Premises deployment | https://docs.automationanywhere.com/r/automation-360/deployment-models | 1 | 2026-11-14 | "In this deployment model, the Control Room and the Bot Agent resides on the customer-owned and managed infrastructure." |
| X01 | Workato: trial, sales pricing | https://www.workato.com/pricing | 3 | 2026-11-14 | no prices; "Talk to sales", "Contact Sales"; "Start for free" trial; no free plan described |
| X02 | Tray.ai: trial, quoted plans | https://tray.ai/pricing/ (rev. 1 final URL) | 3 | 2026-11-14 | Pro, Team, Enterprise "Sized to your needs"; 30-day trial with "1 million Tasks on Tray iPaaS" |
| X03 | Boomi: trial, PAYG | https://boomi.com/pricing/ | 3 | 2026-11-14 | "$0" "for 30 days"; Pay-As-You-Go "$99" "per month plus usage, billed monthly" |
| X04 | Gumloop: agent builder; no free plan | https://www.gumloop.com/ ; https://docs.gumloop.com/core-concepts/credits | 3 / 1 | 2026-11-14 | "Gumloop is the multiplayer AI agent builder."; Pro $37/month; 14-day Pro trial that requires a card |
| X05 | Pipedream: integration layer for agents | https://pipedream.com/ | 3 | 2026-11-14 | "The integration layer for AI agents" |
| X06 | Relay.app shut down | https://relay.app/ (rev. 1 final URL) | 3 | 2026-11-14 | "Relay.app has shut down."; shut down in September 2026; accounts, workflows and run history deleted |
| X07 | Copilot Studio: pre-purchase plan, no price on Power Automate pricing page | https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing | 3 | 2026-11-14 | "Pre-purchase plan"; no price shown |
| M25 | Make plan prices (rev. 1, replaces M03) | https://www.make.com/pricing | 3 | 2026-11-14 (audit-1 raw HTML; WebFetch rev. 1 still did not render the plan cards) | "Annual billing" toggle active (aria-pressed="true"), 10,000 credits/mo: Core "$9 /mo", Pro "$16 /mo", Teams "$29 /mo" (each "Save 15 %"), Enterprise "Custom" |
| M26 | Make approvals guide | https://www.make.com/blog/human-in-the-loop | 3 vendor blog (Mar 20, 2026) | 2026-11-14 (audit-1) | builds approvals from webhooks and data stores (or the third-party OzyApprovals app) |
| Z12 | AI by Zapier: migration line; Free-plan limit | https://help.zapier.com/hc/en-us/articles/8496342944013-Use-AI-by-Zapier-to-analyze-and-return-data | 1 | 2026-11-14 | "Migrating from Zapier Agents? AI by Zapier is where your agents now run." / "On a Free plan, you cannot add tools or publish a Zap with an AI by Zapier step." / "Advanced (3x) or Premium (5x)" |
| Z13 | Agents migrating into AI by Zapier | https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier | 1 (updated Oct 1, 2026) | 2026-11-14 | "Zapier is migrating Agents (agents.zapier.com) to AI by Zapier" / migrated agents use "the same task-based pricing as the rest of Zapier" / "Zapier has not set a date to turn off Agents yet." |
| Z14 | Pay-per-task rate | https://help.zapier.com/hc/en-us/articles/15279018245901-How-pay-per-task-billing-works-in-Zapier | 1 (updated Aug 15, 2026) | 2026-11-14 | "Your pay-per-task rate depends on your plan and billing cycle type." No multiplier stated (the 1.25x/2.5x figures appear only in zapier.com/pricing.md) |
| U20 | UiPath Basic price, hosting; Autopilot on Community | https://www.uipath.com/pricing | 3 | 2026-11-14 (audit-1) | Basic "Starting at $25 per month"; "Hosted in our European region"; Autopilot listed under Community |
| U21 | Community agents use BYO models by default | https://docs.uipath.com/agents/automation-cloud/latest/user-guide/licensing | 1 | 2026-11-14 (audit-1) | "By default, agents on Community and Standard Trial organizations can only use Bring Your Own models." |
| U22 | Agents: no training on customer data | https://docs.uipath.com/overview/other/latest/overview/use-of-customer-data-with-agents | 1 | 2026-11-14 | "We do not use enterprise customers' data to train models." / "Third party LLMs managed by UiPath do not use customer data to train the models." |
| U23 | Community plan eligibility | https://docs.uipath.com/automation-cloud/automation-cloud/latest/admin-guide/community-plan | 1 | 2026-11-14 (audit-1) | eligibility set by "the Community Agreement" |
| N15 | n8n SOC 2 report for enterprise customers | https://n8n.io/legal/security/ | 2 security | 2026-11-14 (audit-1; sibling F17) | "Our SOC 2 report is available to enterprise customers"; downloadable SOC 3 report "contains the auditor's opinion" |
| PA22 | Free license covers attended desktop flows | https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types | 1 | 2026-11-14 (audit-1) | Free license: "authoring and running desktop flows locally (attended)" |
| PA23 | Copilot Studio price | https://www.microsoft.com/en-us/copilot/pricing/copilot-studio | 3 | 2026-11-14 (audit-1) | "$200.00 /pack/month for 25,000 Copilot Credits", or pay-as-you-go |
| AA19 | AI Agents billing | https://docs.automationanywhere.com/r/automation-360/license-ai-agents | 1 | 2026-11-14 (audit-1) | "AI Agents consume Automation AI Credits"; an Enterprise platform license includes a base entitlement |
| AA20 | License types | https://docs.automationanywhere.com/r/automation-360/cloud-administration-licenses | 1 | 2026-11-14 (audit-1) | user-based, volume-based and feature-based licenses; automation credits |
| I01 | Zapier integration names | https://zapier.com/apps | 3 | 2026-11-14 (audit-1 R5) | Google Sheets, Gmail, Slack, Microsoft Teams, Salesforce, HubSpot |
| I02 | UiPath integration names | https://docs.uipath.com/integration-service/automation-cloud/latest/user-guide/ (+ uipath-salesforce-sfdc, uipath-salesforce-slack, uipath-microsoft-teams, uipath-google-sheets, uipath-servicenow-servicenow, uipath-workday-workday) | 1 | 2026-11-14 (audit-1 R5) | Salesforce, Slack, Microsoft Teams, Google Sheets, ServiceNow, Workday |
| I03 | n8n integration names | https://n8n.io/integrations/ | 3 | 2026-11-14 (audit-1 R5) | Google Sheets, Gmail, Slack, Notion, Airtable, HubSpot |
| I04 | Activepieces integration names | https://www.activepieces.com/pieces | 3 | 2026-11-14 (audit-1 R5) | Google Sheets, Gmail, Slack, Microsoft Teams, HubSpot, Notion |
| I05 | Power Automate integration names | https://learn.microsoft.com/en-us/connectors/connector-reference/ | 1 | 2026-11-14 (audit-1 R5) | SharePoint, Microsoft Teams, Excel Online (Business), OneDrive for Business, Microsoft Dataverse, Salesforce |
| I06 | Make integration names | https://www.make.com/integrations | 3 | 2026-11-14 (audit-1 R5) | Google Sheets, Gmail, Slack, Microsoft Teams, Salesforce, HubSpot |
| I07 | Automation Anywhere integration names | https://docs.automationanywhere.com/r/automation-360/cloud-viewing-packages | 1 | 2026-11-14 (audit-1 R5, WebFetch) | Microsoft 365 Outlook, Microsoft Teams, SharePoint, Google Sheets, ServiceNow, Slack |

## Excluded-vendor check

| Name | Company | Excluded? | Note |
|---|---|---|---|
| Zapier | Zapier, Inc. | No | |
| UiPath | UiPath, Inc. | No | |
| n8n | n8n GmbH | No | pricing page links the self-hosted edition to an excluded vendor's code host: not quoted, not linked |
| Activepieces | Activepieces Inc. | No | its AI providers list includes two excluded vendors (a model gateway and a CDN gateway): not named |
| Microsoft Power Automate, Copilot Studio | Microsoft | No | Microsoft allowed |
| Make | Make (Celonis) | No | Make's MCP docs mention connecting to Cursor (allowed exception); not named in draft |
| Automation Anywhere | Automation Anywhere, Inc. | No | |
| Workato, Tray.ai, Boomi, Gumloop, Pipedream, Relay.app | each own company | No | Pipedream homepage shows customer logos; none named |
| Integrations named in draft: Slack, Microsoft Teams, Gmail, Outlook, SharePoint, OpenAI, Anthropic, Google, Azure OpenAI, Amazon Bedrock, Google Vertex AI, Mistral AI, Azure AI Foundry, Okta not named | various | No | all checked against the 305-row list; none excluded |
| SERP list S03 | ranks an excluded vendor | n/a | vendor not named anywhere |
| Rev. 1 names (I01 to I07, plus Salesforce, HubSpot, Notion, Airtable, ServiceNow, Workday, Excel Online, OneDrive, Dataverse, Microsoft 365 Outlook, Google Gemini, AWS Bedrock, Ollama) | various | No | checked against excluded-vendors.md on 2026-11-14; each catalogue's excluded names (audit-1 R5 "Never use" column) not used |

## Gaps and open questions

1. **Keyword data**: Ahrefs returned "API units limit reached" (6 units left). Secondary keywords stay "(proposed)"; volumes and difficulty unchecked.
2. **Make prices**: closed in rev. 1 (audit-1 read the server-rendered pricing page: M25). Marker removed.
3. **Automation Anywhere pricing**: /pricing returned 404; no paid-plan prices found. If a human finds published prices, Free and entry and Pricing clarity need re-scoring (Sensitivity 6).
4. **Sensitivity calls** 1 to 7 above, for the auditor.
5. **Search-result evidence**: rows marked "(search result)" were confirmed from search excerpts of the vendor's own docs page, not a full fetch: U12, U13, U15, PA11, PA15, PA17, PA18, AA10 to AA17. None is quoted in the draft.
6. **Power Automate trial length**: pricing page says 30-day trial; Learn license page says 90-day trial license. The draft avoids a number.
7. **Cross-page consistency**: n8n scores 7.9 on live /ai-tools/ (general AI rubric) and 9.3 on /free-ai-tools/ (draft, free-plan rubric). The draft states that rubrics differ. Zapier is unscored on /ai-tools/ and 8.2 on /free-ai-tools/.
8. **Screenshots** for all 7 tools (markers in draft); **submit page URL** for the CTA.
9. **Scores are tightly clustered** (9.25 to 9.70). Rev. 1 cut the "who it's for" note from How we evaluated to meet the 2-paragraph cap.
10. **Rev. 1 length**: 3,343 words (body, excluding comments and NEEDS HUMAN INPUT markers); 3,343 ÷ 225 = 14.9 → 15 min read.

## Internal link candidates

| URL | Anchor | Status |
|---|---|---|
| https://thedevedit.com/ai-tools/ | top AI tools list | live |
| https://thedevedit.com/ai-tools-like-chatgpt/ | AI tools like ChatGPT | live |
| /ai-agents/ | AI agents list | pending |
| /agentic-ai-platforms/ | agentic AI platforms | pending |
| /free-ai-tools/ | free AI tools list | pending |
| /n8n-review/ | n8n review | pending |
| /n8n-vs-zapier/ | n8n vs Zapier | pending |
| /zapier-alternatives/ | Zapier alternatives | pending |
