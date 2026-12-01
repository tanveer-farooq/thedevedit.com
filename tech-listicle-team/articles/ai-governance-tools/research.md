# Research: AI governance tools
Date: 2026-11-15 (scout stage; all sources fetched today)

## Inputs
- slug: ai-governance-tools · URL https://thedevedit.com/ai-governance-tools/ (approved, fixed)
- content_type: tools · structure: page-structures.md section 1 (layout of 2026-11-15) · item_count: 7
- primary_keyword: ai governance tools
- secondary_keywords (proposed): best ai governance tools, ai governance platforms, ai governance software, eu ai act compliance software. Reason: the recurring phrasings in the top results for the primary keyword.
- target_audience (proposed): risk, compliance, legal and AI platform leads who need an AI inventory, risk reviews and audit evidence. Reason: the brief angle names these teams.
- search_intent: commercial investigation (proposed, brief). The SERP is all listicles ("best 8", "top 10", CTO Club "10 best"), which confirms it.
- test_data: none. Docs-based editorial scores only. Author: TheDevEdit Editorial Team.

## Search intent and SERP notes
- The top results (netwrix, securityboulevard, secureprivacy, openlayer, thectoclub, dupple, kanerika) are 6 to 10 tool listicles. The tools they name most often are Credo AI, Microsoft Purview, IBM watsonx.governance (excluded), Fiddler AI, Securiti, DataRobot and Monitaur.
- What they miss: most run past 7 tools, many are vendor blogs ranking their own product, and almost none show a scoring method. Several still list FairNow as an independent vendor, but fairnow.ai now returns a 301 to optro.ai/product/ai-governance.
- Questions searchers ask: what AI governance software does, which tools cover the EU AI Act / NIST AI RMF / ISO 42001, whether any tool is free, and how these tools differ from MLOps or model monitoring tools.

## Methodology
Inclusion criteria (all required):
1. A product whose stated job is AI governance: an inventory of AI systems or use cases, plus risk or compliance review of them.
2. The official pages name at least two of these: EU AI Act, NIST AI RMF, ISO/IEC 42001.
3. Some documented monitoring or audit-evidence capability.
4. Not on excluded-vendors.md.

Candidates came from the SERP lists above, the vendors those lists recur on, and the large compliance platforms (Microsoft, OneTrust, ServiceNow, Vanta). Everything was checked against the vendors' official product, docs, pricing and security pages fetched on 2026-11-15. We did not test anything hands-on. A missing element means "not found on the vendor's pages", not "the product lacks it".

Ordering: by weighted score, highest first. Ties at one decimal go to the unrounded total, then Monitoring and evidence, then Inventory and discovery, then alphabetical order.

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| Inventory and discovery | 20% | From 10, minus 1 each missing: central inventory of AI systems, agents covered, third-party or vendor AI covered, automated discovery or sync. |
| Risk workflow | 20% | From 10, minus 1 each missing: risk scoring or tiering, assessments, approval or review workflow, risk library or mapped controls. |
| Framework coverage | 20% | 10 = EU AI Act, NIST AI RMF and ISO/IEC 42001 all named, plus another named framework or a stated library count. 9 = the three only. Minus 1 for each of the three that is missing. |
| Monitoring and evidence | 20% | From 10, minus 1 each missing: production or runtime monitoring, alerts or incidents, automated evidence, audit trail or exportable report. |
| Integrations | 10% | 10 = 4 or more named integrations from allowed vendors on official pages. 8 = 1 to 3. 6 = none named. |
| Pricing transparency | 10% | 10 = a public plan price. 8 = published usage rates or partial public pricing. 6 = contact sales only. |

Integration counts include only names that pass the excluded-vendor check. Databricks, Snowflake and GitHub show up on vendor pages but are excluded and are not counted or named.

## Score sheet
| Rank | Tool | Inventory | Risk | Frameworks | Monitoring | Integrations | Pricing | Total |
|---|---|---|---|---|---|---|---|---|
| 1 | Credo AI | 10 | 10 | 10 | 10 | 10 | 6 | 9.6 |
| 2 | OneTrust AI Governance | 10 | 10 | 9 | 10 | 10 | 6 | 9.4 |
| 3 | Saidot | 10 | 10 | 10 | 9 | 10 | 6 | 9.4 |
| 4 | Microsoft Purview | 9 | 8 | 10 | 10 | 10 | 8 | 9.2 |
| 5 | Trustible | 9 | 10 | 9 | 10 | 6 | 6 | 8.8 |
| 6 | Holistic AI | 9 | 10 | 9 | 9 | 8 | 6 | 8.8 |
| 7 | Optro AI Governance | 9 | 10 | 10 | 9 | 6 | 6 | 8.8 |

Math: total = 0.2×(Inv+Risk+Frame+Mon) + 0.1×(Int+Price). Credo 0.2×40+1.6 = 9.6. OneTrust 0.2×39+1.6 = 9.4. Saidot 0.2×39+1.6 = 9.4. Purview 0.2×37+1.8 = 9.2. Trustible 0.2×38+1.2 = 8.8. Holistic 0.2×37+1.4 = 8.8. Optro 0.2×38+1.2 = 8.8.
Ties: OneTrust and Saidot are both exactly 9.4, and OneTrust goes first on Monitoring (10 vs 9). Trustible, Holistic and Optro are all exactly 8.8. Trustible goes first on Monitoring (10). Holistic and Optro tie on Monitoring (9) and Inventory (9), so alphabetical order puts Holistic first.

### Per-criterion reasoning
**Credo AI.** Inventory 10: inventory of every AI system "including agents" (C1), a Vendor Registry (C2) and auto-discovery (C3). Risk 10: aggregate risk scoring (C4), continuous assessment, approval gates (C5) and a risk library with mapped controls (C6). Frameworks 10: EU AI Act, NIST AI RMF, ISO 42001 and SOC 2 packs (C7). Monitoring 10: real-time monitoring and alerts (C8), plus automated evidence and audit trails (C9). Integrations 10: AWS, Azure, Azure AI Foundry, LangChain, CrewAI, ServiceNow, Jira, Slack and more (C10). Pricing 6: no prices found (C11).

**OneTrust AI Governance.** Inventory 10: covers systems, models, agents and vendors (C12), plus continuous discovery and homegrown and third-party AI (C13). Risk 10: risk evaluation with built-in frameworks (C13), risk tiering, approval workflows (C14) and mapped controls (C15). Frameworks 9: EU AI Act, NIST AI RMF and ISO 42001 templates, with no other framework named (C16). Monitoring 10: runtime monitoring (C17), real-time violation logging (C18) and audit-ready evidence (C19). Integrations 10: Amazon Bedrock, Microsoft AI Foundry and Google Vertex out of the box (C20), plus Jira and Palo Alto Networks (C20). Pricing 6 (C21).

**Saidot.** Inventory 10: register agents, systems, models and datasets (C22), inherited third-party risk (C23) and sync from Foundry and Bedrock (C24). Risk 10: risk classification (C25), MCP-drafted assessments (C26), named-person approval (C27) and a library of 260+ risks and 620+ controls (C28). Frameworks 10: EU AI Act, ISO/IEC 42001, NIST AI RMF "and 110+ other policies" (C29). Monitoring 9: events via webhooks and REST API (C30) and exportable reports (C31). Its evidence is attached by hand and reused (C32), so no automated evidence. Integrations 10: Microsoft Foundry, Azure, Amazon Bedrock (C33), Slack and Jira (C30). Pricing 6: the pricing page shows no amounts (C34).

**Microsoft Purview.** Inventory 9: DSPM discovers AI usage (C35), covers Copilot Studio agents and third-party apps such as ChatGPT Enterprise and Anthropic Claude (C36), and detects other AI apps through browser activity (C37). It has no documented registry of models and use cases (-1). Risk 8: Compliance Manager assessments with controls (C38). It documents no approval workflow and no risk tiering of AI systems (-2). Frameworks 10: EU AI Act, ISO/IEC 23894, ISO/IEC 42001 and NIST AI RMF templates (C39). Monitoring 10: interactions monitored (C40), DLP warn or block (C41), automated sync of Foundry evaluation results (C42), and the audit log plus Excel export (C43). Integrations 10: Microsoft Foundry, ChatGPT Enterprise, Anthropic Claude (Enterprise), Copilot Studio (C36), and Salesforce and Zoom connectors (C44). Pricing 8: published pay-as-you-go rates (C45). AI templates are premium (C46).

**Trustible.** Inventory 9: captures use cases, models, agents and vendors (C47). No automated discovery found (-1). Risk 10: score risk, run assessments, orchestrate reviews (C48), with mapped controls (C49). Frameworks 9: names EU AI Act, NIST AI RMF and ISO 42001, but other frameworks are not named or counted (C50). Monitoring 10: alerts that trigger actions (C51), always-on evidence and a full audit trail (C52). Integrations 6: none named. Pricing 6: /pricing returned 404, and no prices were found.

**Holistic AI.** Inventory 9: discovers models, agents and apps across cloud, code and SaaS (C53). Vendor AI is not explicit (-1). Risk 10: risk levels (C54), assessments (C55) and approvals with deployment gates (C56). Frameworks 9: controls mapped to EU AI Act, NIST AI RMF and ISO/IEC 42001 (C57). Monitoring 9: drift monitoring (C58), automatic evidence and audit trail (C59). No alerts or incidents named (-1). Integrations 8: AWS and Azure are the allowed names (the others are excluded) (C60). Pricing 6.

**Optro AI Governance (formerly FairNow).** Inventory 9: models, agents and third-party apps (C61). Automated discovery not stated (-1). Risk 10: automated risk score recommendations (C62), intake and approvals (C63), and risks linked to controls (C64). Frameworks 10: "25+ frameworks including ISO 42001, EU AI Act, and NIST AI RMF" (C65). Monitoring 9: real-time risk monitoring (C66), automated evidence (C67) and logged agent runs (C68). No alerts or incidents named (-1). Integrations 6: none named. Pricing 6: pricing page has no prices (C69). The FairNow redirect is recorded as C70.

## Candidates and excluded-vendor check
| Candidate | Excluded-vendor check | Outcome |
|---|---|---|
| Credo AI (credo.ai) | Not listed | Ranked #1 |
| OneTrust AI Governance (onetrust.com) | Not listed | Ranked #2 |
| Saidot (saidot.ai) | Not listed | Ranked #3 |
| Microsoft Purview (microsoft.com) | Microsoft allowed (user rule) | Ranked #4 |
| Trustible (trustible.ai) | Not listed | Ranked #5 |
| Holistic AI (holisticai.com) | Not listed | Ranked #6 |
| Optro AI Governance, formerly FairNow (optro.ai) | Not listed (Optro was formerly AuditBoard; not listed either) | Ranked #7 |
| ModelOp (modelop.com) | Not listed | Missed: the homepage names EU AI Act, NIST AI RMF and ISO 42001 only as navigation links and describes no framework support (inclusion criterion 2). |
| Monitaur (monitaur.ai) | Not listed | Missed: the homepage names none of the three frameworks (criterion 2). |
| Vanta ISO 42001 (vanta.com) | Not listed | Missed: a compliance-automation framework module with no documented AI system inventory (criterion 1). |
| ServiceNow AI Control Tower (servicenow.com) | Not listed | Not scored: the product page returned HTTP 403 twice today, so nothing could be verified. |
| Fiddler AI, Securiti, DataRobot | Not listed | Not scored in this pass: they appear in SERP lists as model observability or data-security tools. Not fetched today, so no claims are made. |
| IBM watsonx.governance | EXCLUDED (IBM) | Dropped |
| Collibra AI Governance | EXCLUDED (Collibra) | Dropped |
| Databricks, Dataiku, Snowflake, Zenity, Wiz AI-SPM | EXCLUDED | Dropped. Databricks and Snowflake also appear as integration names on the Credo, OneTrust, Holistic and Saidot pages and must not be named. |
| GitHub (integration on Credo and Holistic pages) | EXCLUDED (not the Copilot exception) | Do not name |
| Named integrations used: AWS, Azure, GCP, Azure AI Foundry / Microsoft Foundry, LangChain, CrewAI, AutoGen, ServiceNow, Archer, OneTrust, Qualys, MLflow, Jira, Confluence, Slack, Amazon Bedrock, Google Vertex, Palo Alto Networks, ChatGPT Enterprise, Anthropic Claude, Copilot Studio, Salesforce, Zoom | Checked: none listed (LangChain allowed exception; Atlassian, Microsoft, Google and AWS allowed) | OK |

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| C1 | Credo inventory covers agents and shadow AI | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "Centralized inventory of every AI system, including agents, models, apps, and shadow AI." |
| C2 | Credo AI Registry and Vendor Registry | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "Features like AI Registry and Vendor Registry have allowed us to maintain control of all AI use cases" |
| C3 | Credo auto-discovery | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "with auto-discovery across your enterprise" |
| C4 | Credo risk scoring | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "Policy inheritance and aggregate risk scoring" |
| C5 | Credo approval gates | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "Governance workflows with approval gates" |
| C6 | Credo agentic risk library | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "Agentic risk assessment library with mapped controls" |
| C7 | Credo policy packs | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "Pre-built policy packs for EU AI Act, NIST AI RMF, ISO 42001, and SOC 2" |
| C8 | Credo monitoring and alerts | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "Real-time compliance monitoring and alerts" |
| C9 | Credo evidence | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "Automated evidence generation and audit trails" |
| C10 | Credo integrations (allowed names: AWS, Azure, GCP, Azure AI Foundry, LangChain, CrewAI, AutoGen, ServiceNow, Archer, OneTrust, Qualys, MLflow, Jira, Confluence, Slack) | https://www.credo.ai/product | Vendor product page | 2026-11-15 | Integration list on the page (logos/labels; quote not checkable as one sentence) |
| C11 | Credo pricing not public; /pricing 404 | https://www.credo.ai/product | Vendor product page | 2026-11-15 | "Talk to an Expert" |
| C12 | OneTrust inventory scope | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "Discover and inventory AI systems, models, agents, datasets, vendors, projects, and use cases." |
| C13 | OneTrust risk across homegrown and third-party AI | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "Apply consistent risk evaluation across homegrown and third-party AI with built-in frameworks and automated workflows." |
| C14 | OneTrust approval workflows | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "Configure intake, approval, attestation, and signoff workflows" |
| C15 | OneTrust mapped controls | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "Map policies and controls for risk evaluation and ongoing compliance" |
| C16 | OneTrust framework templates | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "ISO 42001 templates" |
| C17 | OneTrust runtime monitoring | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "Continuously monitor AI behavior across Amazon Bedrock and Microsoft Foundry with platform-specific runtime signals." |
| C18 | OneTrust violation logging | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "Detect and log policy violations in real time" |
| C19 | OneTrust audit evidence | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "Generate audit-ready evidence from assessments, approvals, attestations, policies, telemetry, and enforcement actions" |
| C20 | OneTrust out-of-the-box platforms (also names Jira, Palo Alto Networks; Databricks excluded, do not name) | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "Amazon Bedrock, Microsoft AI Foundry, Google Vertex, and Databricks Unity Catalog are supported out of the box" |
| C21 | OneTrust: no prices on page | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | No pricing figures (absence; not quotable) |
| C22 | Saidot registration routes | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Register agents, systems, models and datasets in the web app, through the REST API or with an AI assistant over MCP." |
| C23 | Saidot inherited third-party risk | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Systems inherit risks from the third-party models, datasets and products they link." |
| C24 | Saidot sync | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Models and agents sync from Microsoft Foundry and Amazon Bedrock, so the inventory remains current." |
| C25 | Saidot tool risk classification | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Every tool an agent can reach is risk-classified, not just the model." |
| C26 | Saidot MCP servers | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Three MCP servers let your own AI assistants register agents and draft risk assessments." |
| C27 | Saidot human approval | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Named people review and approve what agents are pushing." |
| C28 | Saidot Library size | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Saidot Library contains 260+ risks, 620+ controls, 110+ policies and 170+ AI models and products." |
| C29 | Saidot frameworks | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "the EU AI Act, ISO/IEC 42001, NIST AI RMF and 110+ other policies" |
| C30 | Saidot events in; Slack/Jira notifications | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Send events from your AI stack and monitoring tools to Saidot through webhooks and the REST API." |
| C31 | Saidot transparency reports | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Export transparency reports and run reviews on the platform." |
| C32 | Saidot evidence reuse | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Attach evidence to a control and reuse it across the systems the control applies to." |
| C33 | Saidot named integrations | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Integrations with Microsoft Foundry, Azure, and Amazon Bedrock" |
| C34 | Saidot pricing page shows no amounts; plans changeable | https://www.saidot.ai/pricing | Vendor pricing page | 2026-11-15 | "Yes, you can change your plan at any time." |
| C35 | Purview DSPM front door for AI | https://learn.microsoft.com/en-us/purview/ai-microsoft-purview | Official docs | 2026-11-15 | "as your front door to discover, secure, and apply compliance controls for AI usage across your enterprise" |
| C36 | Purview supported apps incl. Copilot Studio, Microsoft Foundry, ChatGPT Enterprise, Anthropic Claude (Enterprise) | https://learn.microsoft.com/en-us/purview/ai-microsoft-purview | Official docs | 2026-11-15 | "Anthropic Claude (Enterprise)" |
| C37 | Purview detects other AI apps through browser activity | https://learn.microsoft.com/en-us/purview/ai-microsoft-purview | Official docs | 2026-11-15 | "detected through browser activity" |
| C38 | Compliance Manager regulatory templates | https://learn.microsoft.com/en-us/purview/compliance-manager-assessments | Official docs | 2026-11-15 | "Ready-to-use regulatory templates for over 360 regulations contain the necessary controls and improvement actions for completing the assessment." |
| C39 | Four premium AI templates | https://learn.microsoft.com/en-us/purview/compliance-manager-assessments | Official docs | 2026-11-15 | "Compliance Manager provides four premium" |
| C40 | AI interactions monitored per user | https://learn.microsoft.com/en-us/purview/ai-microsoft-purview | Official docs | 2026-11-15 | "Interactions using supported AI apps can be monitored for each user in your tenant." |
| C41 | Endpoint DLP warns or blocks on AI sites | https://learn.microsoft.com/en-us/purview/ai-microsoft-purview | Official docs | 2026-11-15 | "warn or block users from sharing sensitive information with third-party generative AI sites" |
| C42 | Foundry evaluation sync; free six months | https://learn.microsoft.com/en-us/purview/compliance-manager-assessments | Official docs | 2026-11-15 | "provided free for six months with Copilot or Agent licenses" |
| C43 | Prompts and responses in unified audit log; Excel export | https://learn.microsoft.com/en-us/purview/ai-microsoft-purview | Official docs | 2026-11-15 | "prompts and responses are" |
| C43b | Assessment export to Excel | https://learn.microsoft.com/en-us/purview/compliance-manager-assessments | Official docs | 2026-11-15 | "You can export an assessment to an Excel file for compliance stakeholders in your organization or for external auditors and regulators." |
| C44 | Connectors for Salesforce and Zoom | https://learn.microsoft.com/en-us/purview/compliance-manager-assessments | Official docs | 2026-11-15 | "non-Microsoft services like Salesforce and Zoom" |
| C45 | Purview pay-as-you-go audit rate | https://azure.microsoft.com/en-us/pricing/details/purview/ | Vendor pricing page | 2026-11-15 | "$15 per 1M records ingested" |
| C46 | AI templates count toward premium licences | https://learn.microsoft.com/en-us/purview/compliance-manager-assessments | Official docs | 2026-11-15 | "Using an AI regulation counts toward your purchased premium licenses." |
| C47 | Trustible inventory scope | https://trustible.ai/ | Vendor homepage | 2026-11-15 | "Capture every AI use case, model, agent, and vendor." |
| C48 | Trustible risk and reviews | https://trustible.ai/ | Vendor homepage | 2026-11-15 | "Score risk, run assessments, and orchestrate reviews" |
| C49 | Trustible mapped controls | https://trustible.ai/ | Vendor homepage | 2026-11-15 | "Map controls to EU AI Act, NIST, ISO 42001" |
| C50 | Trustible frameworks | https://trustible.ai/ | Vendor homepage | 2026-11-15 | "several US, global, and industry-specific frameworks" |
| C51 | Trustible alerts | https://trustible.ai/ | Vendor homepage | 2026-11-15 | "alerts that trigger governance actions automatically" |
| C52 | Trustible audit trail | https://trustible.ai/ | Vendor homepage | 2026-11-15 | "Full audit trail generated as work happens." |
| C52b | Trustible SOC 2; AWS infrastructure | https://trustible.ai/security/ | Vendor security page | 2026-11-15 | "Trustible leverages Amazon Web Services (AWS) as its primary infrastructure provider" |
| C53 | Holistic discovery scope | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "Find every model, agent and AI application across cloud, code and SaaS" |
| C54 | Holistic risk levels | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "Record owners, risk levels and business purpose" |
| C55 | Holistic testing | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "Assess AI risk, enforce policies" |
| C56 | Holistic approvals | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "Approvals, deployment gates and human oversight" |
| C57 | Holistic framework mapping | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "mapped to EU AI Act, NIST AI RMF and ISO/IEC 42001" |
| C58 | Holistic drift monitoring | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "Monitor drift and performance in production" |
| C59 | Holistic audit trail | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "Full audit trail for regulators and internal review" |
| C60 | Holistic integrations (allowed names AWS, Azure; "20+ integrations") | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "20+ integrations" |
| C61 | Optro inventory scope | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "Centralize every model, agent, and third-party app from initial intake to live production" |
| C62 | Optro risk score recommendations | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "Receive automated risk score recommendations based on your AI system inputs" |
| C63 | Optro intake and approvals | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "Streamline intake, reviews, and approvals in one place" |
| C64 | Optro risks to controls | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "Connect your highest priority risks to related controls and frameworks" |
| C65 | Optro frameworks | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "25+ frameworks including ISO 42001, EU AI Act, and NIST AI RMF" |
| C66 | Optro real-time risk monitoring | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "monitor AI risk in real time" |
| C67 | Optro automated evidence | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "automates the evidence-collection process, so you're always audit-ready" |
| C68 | Optro logging | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "every agent run, acceptance, and dismissal is logged" |
| C69 | Optro pricing: no prices, demo | https://optro.ai/pricing | Vendor pricing page | 2026-11-15 | "Pick a plan that is right for your business needs and upgrade as your GRC needs evolve." |
| C70 | fairnow.ai 301-redirects to Optro AI governance page; Optro third-party AI support | https://optro.ai/product/ai-governance | Vendor product page (HTTP 301 observed from https://fairnow.ai/) | 2026-11-15 | "Yes, Optro supports third-party AI risk management." |
| C71 | Purview access via Microsoft Entra roles (table SSO column) | https://learn.microsoft.com/en-us/purview/compliance-manager-assessments | Official docs | 2026-11-15 | "You provide access to external individual by assigning them a Microsoft Entra role." |

## Gaps and open questions
- No vendor among the 7 publishes a plan price. Only Microsoft publishes usage rates. PRICING lines will mostly read "Contact sales".
- SSO and deployment are not documented on the pages fetched for Credo, OneTrust, Saidot, Holistic or Optro. Credo's trust center rendered empty, and the Holistic and Saidot /security URLs returned 404. The table says "Not listed".
- ServiceNow AI Control Tower could not be fetched (403). If the lead can fetch it, it may qualify.
- Credo integration names come from a logo/label list. The source-check may not match them as a sentence.
- Several WebFetch quotes come through a summarising model. source-check.mjs must confirm each one verbatim.

## Group c (writer, re-fetched 2026-11-15)

C53-C66, C68, C69, C70 re-matched verbatim today on the live pages (fairnow.ai 301 to optro.ai/product/ai-governance re-observed). C67's quote no longer matches the page; reviews use C73 instead. Integration names checked against excluded-vendors.md: AWS and Azure allowed; GitHub and Databricks (same Holistic line) excluded and not named.

| ID | Claim | URL | Source type | Date | Quote |
|---|---|---|---|---|---|
| C71 | Holistic red teaming | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "Red team for prompt injection and jailbreaks" |
| C72 | Holistic built-in tests | https://www.holisticai.com/ | Vendor homepage | 2026-11-15 | "40+ tests for bias, hallucination, privacy and robustness" |
| C73 | Optro evidence evaluator (replaces C67) | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "Link evidence to controls, flag gaps, and cut compliance work from days to hours" |
| C74 | Optro third-party AI (from C70) | https://optro.ai/product/ai-governance | Vendor product page | 2026-11-15 | "Yes, Optro supports third-party AI risk management." |

## Group b (writer, re-fetched 2026-11-15)
| ID | Claim | URL | Source | Date | Quote |
|---|---|---|---|---|---|
| B1 | Purview AI templates name EU AI Act, ISO/IEC 23894, ISO/IEC 42001, NIST AI RMF (curl-verified) | https://learn.microsoft.com/en-us/purview/compliance-manager-assessments | Official docs | 2026-11-15 | "ISO/IEC 23894:2023 ISO/IEC 42001:2023 NIST AI Risk Management Framework (RMF) 1.0" |
| B2 | Full C43 sentence (curl-verified) | https://learn.microsoft.com/en-us/purview/ai-microsoft-purview | Official docs | 2026-11-15 | "prompts and responses are captured in the unified audit log" |
| B3 | Audit Standard rate in full (curl-verified) | https://azure.microsoft.com/en-us/pricing/details/purview/ | Vendor pricing page | 2026-11-15 | "Audit Standard will be billed by the amount of records ingested, equivalent to $15 per 1M records ingested." |
| B4 | Trustible homepage names no integrations; C47-C51 re-confirmed (curl blocked by Cloudflare, WebFetch only; C52 has no trailing period) | https://trustible.ai/ | Vendor homepage | 2026-11-15 | "Full audit trail generated as work happens" |

## Group a
Writer re-fetch on 2026-11-15 (plain HTTP fetch, text matched verbatim): credo.ai/product, onetrust.com/solutions/ai-governance/, saidot.ai/ and saidot.ai/pricing all returned 200 with no redirect. C1-C10, C12-C20 and C22-C33 quotes re-matched verbatim. Integration names used in reviews-a.md (AWS, Azure, Azure AI Foundry, LangChain, CrewAI, ServiceNow, Jira, Slack, Amazon Bedrock, Microsoft AI Foundry, Google Vertex, Palo Alto Networks, Microsoft Foundry) checked against excluded-vendors.md: none listed (LangChain allowed exception). Databricks, Snowflake and GitHub not named.

| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| A1 | Saidot notifies owners in Slack or Jira on risk-level changes | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "Saidot notifies owners in Slack or Jira" |
| A2 | Saidot: no long-term contract, cancel before next payment | https://www.saidot.ai/pricing | Vendor pricing page | 2026-11-15 | "You can cancel your subscription at any time before the next scheduled payment is due." |
| A3 | Saidot Library also covers 170+ AI models and products | https://www.saidot.ai/ | Vendor homepage | 2026-11-15 | "260+ risks, 620+ controls, 110+ policies and 170+ AI models and products." |
| A4 | OneTrust page offers contact sales, no prices | https://www.onetrust.com/solutions/ai-governance/ | Vendor product page | 2026-11-15 | "Contact" (CTA; absence of prices confirmed in fetched text) |
