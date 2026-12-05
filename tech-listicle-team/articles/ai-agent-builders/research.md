# Research: AI agent builders
Date: 2026-12-05

## Inputs
| Field | Value |
|---|---|
| slug | ai-agent-builders (url /ai-agent-builders/, replaces the "coming soon" placeholder) |
| content_type / structure | tools / page-structures.md section 1 (Cards layout; layout model automation-testing-tools/final.md) |
| primary_keyword | ai agent builders |
| secondary_keywords | (proposed) ai agent builder, no-code ai agent builder, visual ai agent builder, low-code agent builder: the SERP titles below use these variants |
| search_intent | commercial (brief): readers compare tools before choosing one |
| target_audience | (proposed) ops, support, product and IT teams at B2B companies who build agents in a visual or low-code builder, not only developers: the brief's overlap note |
| item_count | 7 (user rule: at most 7) |
| rubric | agentic-ai-platforms (approved; rubrics.md "Pick by category": AI agent builders) |
| author | Sameer Misger (AI category) |
| test_data | none: docs-based page, no testing claims, no /how-we-test/ link |
| category | ai (AI & LLMs); ships noindex |

## Search intent and SERP notes
- Ahrefs keywords-explorer-overview and serp-overview both returned "Insufficient plan" (2026-12-05), so no volume or SERP export. Web search (2026-12-05) for "best ai agent builders 2026 no-code" returned roundups from Airtable, Hostinger, DataCamp, Glean, Elementor, Product Hunt and several DEV posts (one Apify blog result is an excluded vendor and was not read).
- Expected format: a ranked list of 7 to 15 builders with a pricing line per tool and a no-code vs developer split. Recurring names: n8n, Zapier, Make, Botpress, Voiceflow, Lindy, Gumloop, Stack AI, Microsoft Copilot Studio, OpenAI Agent Builder, Vertex AI Agent Builder, Relevance AI (excluded).
- What the results miss or have wrong as of Dec 5, 2026: Flowise is being sunset (X01); Vellum now sells a personal assistant (X02); Zapier is migrating Agents into AI by Zapier (X03); Botpress has sunset all self-hosted versions (BP05). Few roundups check governance (SSO, audit logs, no-training) or say which plan includes what.

## Rulings (lead, revision 1, 2026-12-05)
1. Accept the audit findings: Copilot Studio gets memory and tracing (building blocks 10); Botpress gets the open-source point; StackAI gets human approval and multi-agent; Gumloop gets the VPC credit under openness; Voiceflow loses the audit-log credit.
2. Apply every credit evenly: all 7 checked for an open-source statement, own-cloud/VPC deployment, memory, tracing and human approval (see "Rule applications" below). Before any absence claim, search the vendor's llms.txt page list and run a site search, not only llms-full.txt.
3. Make and AI by Zapier scored on the rubric from pages fetched today. If either beats #7, it goes in and #7 comes off. "In transition" is not an exclusion reason unless the product can't be bought today. Result: Make 7.70, AI by Zapier 7.65; both below Botpress (8.45), so neither goes in (see "Also considered").
4. Gumloop agent identity: no credit.
5. Tie-break order: unrounded total, then governance, building blocks, pricing transparency, then name. The page says so in words.
6. Gumloop: the page adds that Pro (self-serve) content may be used for training (G20) and the 8% orchestration fee (G21).
7. Dify: audit-1-a R4 applied (500 Sandbox app runs a month, D21; no price change).

## Methodology
Docs-based: on 2026-12-05 every fact was read from the vendor's docs, pricing, security or legal pages, fetched that day into tech-listicle-team/cache by source-check.mjs. No tool was installed, run or benchmarked; no vendor saw the article.

Inclusion criteria:
1. Builds AI agents in a visual canvas or low-code studio that a business or ops team can use (code-first SDKs and frameworks are left to /agentic-ai-platforms/).
2. Agents call tools and documented models, and can be published to users (web, chat channel, API or webhook).
3. Public docs, plus a public price, a free plan or a free trial.
4. Not sunset or closed to new customers on Dec 5, 2026.
5. Passes tech-listicle-team/excluded-vendors.md.
6. Overlap rule from the brief: at most 2 tools shared with /agentic-ai-platforms/. Only Microsoft Copilot Studio is shared. Revision 1 credits its memory (CS13) and tracing (CS14), so it scores 10 / 7 / 10 / 6 / 8 = 8.65 → 8.7 here (#4); /agentic-ai-platforms/ still shows 8 / 7 / 10 / 6 / 8 = 8.1 and needs the same update (outside this folder; flagged to the lead).

Candidates: SERP names above, vendor docs indexes, and the sibling pages /agentic-ai-platforms/, /ai-agents/ and /ai-automation-tools/ (source map only). Researched and scored: StackAI, Dify, n8n, Microsoft Copilot Studio, Gumloop, Voiceflow, Botpress, plus Make AI Agent (New) and AI by Zapier (scored in revision 1, both below #7). Not ranked: see "Also considered" below.

Ordering: rubric total, highest first. Ties at one decimal go to the higher unrounded total, then governance, building blocks, pricing transparency, then name A to Z (lead ruling 5; same chain as /agentic-ai-platforms/). Used twice: n8n (8.70) and Copilot Studio (8.65) both show 8.7, and the unrounded total puts n8n #3. Voiceflow and Botpress tie at 8.45 unrounded; governance is level (8), and building blocks (10 vs 8) puts Voiceflow #6.

Rule applications held equal across all 7 tools:
- Memory (element 2): credited only for memory or state that carries into a later session or conversation; memory scoped to one conversation is not credited, however many runs that conversation spans. Credited: n8n episodic memory (N03), Voiceflow persisted variables (V04), Gumloop Search Past Tasks (G05), Botpress user variables (BP02), Copilot Studio Memory (CS13, "rolling out for general availability"; previews count). Not credited: Dify ("a new conversation starts fresh", D04), StackAI (memory scoped to "project, node, and conversation", SA09, SA20, SA21), Make (Conversation ID per conversation, MK02), AI by Zapier ("does not learn from previous actions", ZP02).
- Human approval (element 4): a run or conversation pauses for a person and then resumes. Credited: StackAI human-input controls and paused runs (SA17, SA18), Dify Human Input (D03), n8n tool approvals (N05), Copilot Studio human review steps (CS02), Gumloop Human in the Loop (G02), Voiceflow hand-off with return path (V05, V21), AI by Zapier per-tool approvals (ZP01), Botpress ADK workflow requests (BP13; the Studio HITL Agent and "Resume Chatbot" step are legacy, BP09, BP11). Not credited: Make (the Human in the Loop app creates a review request and a separate "Watch completed reviews" trigger starts a new run, closed beta, MK03).
- Tracing (element 5): step-level run views credited for all seven: StackAI run traces (SA02), Dify Run History and LangSmith (D07, D08), n8n LangSmith tracing (N10), Copilot Studio activity map (CS14), Gumloop connector activity logs (G16), Voiceflow transcripts with execution logs (V08), Botpress Inspect logs (BP03).
- Previews and betas count (n8n Agents preview, Dify new Agent beta, Copilot Studio Memory rollout), as on /agentic-ai-platforms/.
- Openness (a) needs the vendor's own words "open source" for its framework, SDK or product: Dify yes (D01); Botpress yes (its own repository, BP12, research only). Checked and not found: n8n ("fair-code", N13); Voiceflow (docs llms.txt has no "open source"; its GitHub runtime repository is archived and read-only); Gumloop (docs llms.txt has no "open source"; its open-source MCP server repository is a tool catalog, not its framework or SDK); StackAI (llms.txt and llms-full.txt have no "open source"); Copilot Studio (none, agentic page); Make (none).
- Openness (b) own infrastructure, checked for all seven: Dify own VPC/on-prem (D11), n8n self-hosted (N12), StackAI on-prem on Enterprise (SA12), Gumloop own-cloud VPC on Enterprise (G18, G19), Voiceflow own cloud (V09). Not found: Copilot Studio (Microsoft cloud), Botpress (self-hosted sunset, BP05), Make (Enterprise runs "in a separately managed AWS environment", MK04, which Make runs).
- Agent identity (governance): only Copilot Studio documents agent identities (CS07). Gumloop's Okta Cross App Access signs members in to apps (G14), so not credited (lead ruling 4).

## Item dossiers
- **StackAI**: enterprise agent and workflow builder; Free $0 (500 runs/mo) and custom Enterprise with SSO, on-prem, SOC 2 Type II, ISO 27001, HIPAA; Multi-Agent Teams and human-input controls; memory scoped to a conversation.
- **Dify** (LangGenius): open-source visual builder for agents, chatflows and workflows; Dify Cloud (Sandbox free, Professional $590/workspace/yr) or self-hosted Community/Enterprise. New Agent in beta; Dec 14, 2026 update adds a 500 App Runs/month Sandbox cap (Jan 1, 2027 for existing workspaces), no price change.
- **n8n**: workflow automation with an Agent Builder (Preview) beside workflows; Cloud from 20€/mo billed annually, free self-hosted Community edition, fair-code licenses.
- **Voiceflow**: agent platform for CX teams (chat, SMS, voice); Free plan with one-time credits; plan prices shown only inside the product; hosting in Voiceflow cloud, private cloud or your own cloud.
- **Gumloop** (AgentHub Inc.): agents for business teams across Slack, Teams and apps; Pro $37/month with 14-day trial and an 8% orchestration fee per run; Enterprise adds SAML, SCIM, audit logs, own-cloud VPC and no training on Enterprise content (Pro content may be used).
- **Microsoft Copilot Studio**: Microsoft's low-code agent studio; $200/pack/month for 25,000 Copilot Credits; memory across conversations (rolling out to GA) and activity maps; also on /agentic-ai-platforms/ (#7 there, 8.1 pending the same update).
- **Botpress**: visual agent builder for customer support; Free $0 (100 conversations), Plus $150/mo and Team $750/mo billed annually; self-hosted v12 sunset; MIT-licensed repository (research only).

## Rubric
rubric: agentic-ai-platforms (copied word for word from tech-listicle-team/rubrics.md, status approved)

| Criterion | Weight | Literal rule |
|---|---|---|
| Building blocks | 30% | 10, minus 1 per element not found, floor 6: (1) MCP: agents use tools from MCP servers; (2) memory: state or memory that persists beyond one run; (3) multi-agent: delegation, handoff or agent workflows; (4) human approval: a run pauses for a person, then resumes; (5) tracing: step-level traces you can inspect; (6) evaluation: scoring agent output or traces (not credited if the vendor has deprecated it or made it read-only); (7) managed hosting: the vendor runs your agent with an endpoint |
| Openness | 15% | 10, minus 1 each not found: (a) vendor docs call its framework or SDK open source; (b) agents can run on your own infrastructure; (c) the platform hosts, traces or evaluates agents built with other vendors' frameworks |
| Governance | 25% | 10, minus 1 each not found on any plan or configuration a business can buy: SSO through an identity provider; role-based access; audit logs; no training on customer data by default; a compliance certification, attestation or regulated-data program (SOC 2, ISO 27001, HIPAA, FedRAMP) on a vendor page; agent identity (a documented identity or credential service so agents authenticate to tools without shared secrets) |
| Free start | 15% | E1 = an open-source SDK or a $0 plan with no end date; E2 = a free or no-charge allowance for the vendor-hosted runtime or tracing (model usage may still bill). 10 = both, 8 = one, 6 = trial or credits only, 4 = none |
| Pricing transparency | 15% | 10, minus 1 each, one deduction per letter: (a) a tier or component priced only through sales; (b) charges in vendor credits or units; (c) a preview, beta, promotional or time-limited price; (d) a billed component whose rate is not shown (placeholder, "additional fee" with no number, "to be announced") |

Overall = 0.30 × building blocks + 0.15 × openness + 0.25 × governance + 0.15 × free start + 0.15 × pricing transparency, one decimal, half up.

### Element sheet (revision 1, every finding applied)
Building blocks (MCP / memory / multi-agent / approval / tracing / evaluation / hosting):
- StackAI: ✓ SA01 / ✗ SA09, SA20, SA21 (memory scoped to project, node and conversation) / ✓ SA16 (Multi-Agent Teams) / ✓ SA17, SA18 (human-input controls; paused runs resume) / ✓ SA02 / ✓ SA03 / ✓ SA04 → 6 → **9**
- Dify: ✓ D05 / ✗ D04 / ✓ D06 / ✓ D03 / ✓ D07, D08 / ✗ not found (cloud docs index D20 has no evaluation page; Opik and Arize are third-party) / ✓ D09 → 5 → **8**
- n8n: ✓ N06 / ✓ N03 / ✓ N04 / ✓ N05 / ✓ N10 (LangSmith tracing, OpenTelemetry preview, self-hosted) / ✓ N07, N09 / ✓ N01 (n8n Cloud hosts; published agents reach chat, channels, schedules) → **10**
- Copilot Studio: ✓ CS04 / ✓ CS13 / ✓ CS03 / ✓ CS02 / ✓ CS14 / ✓ CS05 / ✓ CS01, CS10 → **10**
- Gumloop: ✓ G17 / ✓ G05 / ✓ G04 / ✓ G02 / ✓ G16 (Connector activity: tool calls and MCP interactions) / ✓ G03 / ✓ G07 (webhook trigger URL) → **10**
- Voiceflow: ✓ V06 / ✓ V04 / ✓ V03 / ✓ V05, V21 / ✓ V08 / ✓ V07 / ✓ V09 → **10**
- Botpress: ✗ not found (docs llms.txt has no MCP page) / ✓ BP02 / ✗ not found / ✓ BP13 (ADK workflow requests; Studio HITL Agent is legacy, BP09) / ✓ BP03 / ✓ BP04 / ✓ BP06 (Botpress cloud, Webchat and channels) → 5 → **8**

Openness (a / b / c): StackAI ✗ / ✓ SA12 (On-prem deployment, Enterprise) / ✗ → 8. Dify ✓ D01 / ✓ D11 / ✗ → 9. n8n ✗ N13 (fair-code) / ✓ N12 / ✗ → 8. Copilot Studio ✗ / ✗ / ✗ → 7 (agentic page). Gumloop ✗ / ✓ G18, G19 (own cloud VPC, Enterprise) / ✗ → 8. Voiceflow ✗ / ✓ V09 / ✗ → 8. Botpress ✓ BP12 / ✗ BP05 (self-hosted sunset) / ✗ → 8.

Governance (SSO / RBAC / audit / no training / compliance / agent identity):
- StackAI: ✓ SA07 / ✓ SA08 / ✓ SA05 / ✓ SA13 / ✓ SA13, SA12 / ✗ → **9**
- Dify: ✓ D11 / ✓ D11, D12 / ✓ D11 / ✓ D13 / ✓ D14 / ✗ → **9**
- n8n: ✓ N14 / ✓ N14 (admin roles, custom roles) / ✓ N15 / ✓ N16 / ✓ N17 / ✗ → **9**
- Copilot Studio: ✓ CS07 (Entra) / ✓ CS07 / ✓ CS07 / ✓ CS08 / ✓ CS07 / ✓ CS07 → **10**
- Gumloop: ✓ G11 / ✓ G12 / ✓ G10 / ✓ G13 (Enterprise Tier; Pro content may be used, G20) / ✓ G09 / ✗ G14 (member app sign-in, not agent identity; ruling 4) → **9**
- Voiceflow: ✓ V10, V11 / ✓ V12 / ✗ (V13 "audit logging and alerting" is Voiceflow's internal security operations; no customer audit-log page, see Absence checks) / ✓ V13 / ✓ V13 / ✗ → **8**
- Botpress: ✗ (see Absence checks) / ✓ BP07 / ✓ BP07, BP08 / ✓ BP10 / ✓ BP10 ("Audited annually against security, availability, and confidentiality criteria", an attestation; trust center lists SOC 2 Type 2 and HIPAA) / ✗ → **8**

Free start (E1 / E2): StackAI ✓ SA11 / ✓ SA11 (500 hosted runs a month) → 10. Dify ✓ D01, D15 / ✓ D15 (Sandbox runs on Dify Cloud; 500 App Runs a month cap from the Dec 14 update, D21) → 10. n8n ✓ N12 / ✗ (Cloud is a trial) → 8. Copilot Studio: trial only (CS09) → 6. Gumloop: 14-day trial only (G06) → 6. Voiceflow ✓ V14 (Free plan) / ✗ (one-time credit grant, V14) → 8. Botpress ✓ BP06 / ✓ BP06 (100 hosted conversations) → 10.

Pricing transparency (a / b / c / d): StackAI −1 Enterprise "Custom" / none (runs, not credits) / none / none → 9. Dify −1 Enterprise "Contact Sales Only" (D16) / none (message credits are an included allowance; extra use runs on your own key, D17) / none (the Dec 14 update changes limits, not prices, D21) / none → 9. n8n −1 Enterprise "Contact Sales" / −1 extra Assistant credits for purchase (N18) / none / −1 overage "charges may apply" with no rate (N18) → 7. Copilot Studio none / −1 Copilot Credits / none / −1 pay-as-you-go rate not shown (CS09) → 8 (the "Coming Soon" Flex Plan can't be bought today; no deduction, per audit-1-c). Gumloop −1 Enterprise "Custom" / −1 credits (G08) / none / none (8% fee rate shown, G21) → 8. Voiceflow −1 Business "Request pricing" (V15) / −1 credit-based usage (V16) / none / −1 plan fees shown only inside the product (V16) → 7. Botpress −1 Enterprise "Custom pricing" / none (conversations are a plain billing measure, like n8n executions and StackAI runs) / none / none → 9.

### Score sheet
| # | Tool | Blocks (30%) | Openness (15%) | Governance (25%) | Free start (15%) | Pricing (15%) | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| 1 | StackAI | 9 | 8 | 9 | 10 | 9 | 9.00 | 9.0 |
| 2 | Dify | 8 | 9 | 9 | 10 | 9 | 8.85 | 8.9 |
| 3 | n8n | 10 | 8 | 9 | 8 | 7 | 8.70 | 8.7 |
| 4 | Microsoft Copilot Studio | 10 | 7 | 10 | 6 | 8 | 8.65 | 8.7 |
| 5 | Gumloop | 10 | 8 | 9 | 6 | 8 | 8.55 | 8.6 |
| 6 | Voiceflow | 10 | 8 | 8 | 8 | 7 | 8.45 | 8.5 |
| 7 | Botpress | 8 | 8 | 8 | 10 | 9 | 8.45 | 8.5 |
| – | Make AI Agent (New) | 7 | 7 | 8 | 10 | 7 | 7.70 | 7.7 (not ranked) |
| – | AI by Zapier | 6 | 7 | 9 | 8 | 9 | 7.65 | 7.7 (not ranked) |

Arithmetic: StackAI 2.70+1.20+2.25+1.50+1.35=9.00; Dify 2.40+1.35+2.25+1.50+1.35=8.85; n8n 3.00+1.20+2.25+1.20+1.05=8.70; Copilot Studio 3.00+1.05+2.50+0.90+1.20=8.65; Gumloop 3.00+1.20+2.25+0.90+1.20=8.55; Voiceflow 3.00+1.20+2.00+1.20+1.05=8.45; Botpress 2.40+1.20+2.00+1.50+1.35=8.45; Make 2.10+1.05+2.00+1.50+1.05=7.70; AI by Zapier 1.80+1.05+2.25+1.20+1.35=7.65.

Make (research only): blocks MCP ✓ and other agents as tools ✓ (MK01), memory ✗ (Conversation ID per conversation, MK02), approval ✗ (MK03), tracing ✓ ("step-by-step thinking", MK01), evaluation ✗ not found, hosting ✓ (runs in Make scenarios) → 7. Openness ✗ / ✗ (MK04: Make-run AWS) / ✗ → 7. Governance SSO ✓ MK05, RBAC ✓ MK07, audit ✓ MK06, no training ✗ (only the Maia system card says so, MK09, scoped to Maia), compliance ✓ MK04, identity ✗ → 8. Free start: Free $0 plan with 1,000 credits a month and the agent app "available on all plans" (MK01, MK08) → 10. Pricing: −1 Enterprise "Talk to sales", −1 credits, −1 open beta "pricing may change" (MK01) → 7. Even with no-training credited (governance 9: 7.95) or approval credited (blocks 8: 8.00), Make stays below Botpress 8.45.
AI by Zapier (research only): MCP ✗ not found, memory ✗ (ZP02), multi-agent ✗ (agent-to-agent calling is listed under "Features that work differently in AI by Zapier", X03), approval ✓ (ZP01), tracing ✓ ("Full observability in Zap history", ZP01), evaluation ✗ not found, hosting ✓ → 6. Openness 7. Governance 9 (no agent identity). Free start 8 (Free plan exists, but "you cannot add tools or publish a Zap with an AI by Zapier step" on it, ZP02). Pricing 9 (Enterprise via sales). Even with multi-agent credited (7.95) it stays below #7. It can be bought today, so "in transition" is not the reason it is out: the score is.

Consistency with /agentic-ai-platforms/: Copilot Studio is 10 / 7 / 10 / 6 / 8 = 8.65 → 8.7 here; the agentic page still shows 8.1 from Nov 18-19 research and needs the same CS13/CS14 update (flagged to the lead, outside this folder). Draft words checked against the sheet: "covers all seven building blocks" is used for n8n, Copilot Studio, Gumloop and Voiceflow (the four 10s); "strongest on free start" for Dify (10, tied with StackAI and Botpress) and Botpress; "strongest on governance" for Copilot Studio (the only 10); Voiceflow "trails n8n only on governance" (10/8/8/8/7 vs 10/8/9/8/7).

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| D01 | Dify docs call it open source | https://docs.dify.ai/llms.txt | 1 | 2026-12-05 | "Dify is an open-source platform for building AI applications." |
| D02 | New Agent is in beta | https://docs.dify.ai/en/cloud/use-dify/build/new-agent/overview.md | 1 | 2026-12-05 | "The new Agent is in beta." |
| D03 | Human Input node pauses workflows | https://docs.dify.ai/en/cloud/use-dify/nodes/human-input.md | 1 | 2026-12-05 | "The Human Input node pauses workflows at key points to deliver a customizable request form." |
| D04 | New Agent memory is per conversation | https://docs.dify.ai/en/cloud/use-dify/build/new-agent/overview.md | 1 | 2026-12-05 | "a new conversation starts fresh" |
| D05 | MCP servers import tools into Dify; HTTP transport only | https://docs.dify.ai/en/cloud/use-dify/workspace/tools.md | 1 | 2026-12-05 | "to import its tools into Dify" / "HTTP transport" |
| D06 | Agents can hand off to each other; sessions collect in Logs | https://docs.dify.ai/en/cloud/use-dify/build/new-agent/overview.md | 1 | 2026-12-05 | "a few specialized agents handing off to each other" / "its sessions collect in one place" |
| D07 | Run History page | https://docs.dify.ai/en/cloud/use-dify/debug/history-and-logs.md | 1 | 2026-12-05 | "Run History" |
| D08 | LangSmith tracing integration | https://docs.dify.ai/en/cloud/use-dify/monitor/integrations/integrate-langsmith.md | 1 | 2026-12-05 | "LangSmith" |
| D09 | Publish as web app, embed, or API | https://docs.dify.ai/en/self-host/use-dify/getting-started/introduction.md | 1 | 2026-12-05 | "Ship your app as a web app, embed it in a website, or call it over the API." |
| D10 | Cloud plan limits change from Dec 14; model names in credits note | https://dify.ai/pricing | 3 | 2026-12-05 | "We’re updating Dify Cloud plan features and limits starting December 14." / "Message credits are provided to help you easily try out different models from OpenAI, Anthropic, Gemini, xAI, Tongyi in Dify." |
| D11 | Dify Enterprise: SSO, RBAC, audit logs; own VPC or on-prem | https://dify.ai/dify-enterprise | 3 | 2026-12-05 | "SSO, RBAC, and audit logs are built in." / "Deploy Dify inside your own VPC, on-prem, or air-gapped network." |
| D12 | Four workspace roles | https://docs.dify.ai/en/cloud/use-dify/workspace/team-members-management.md | 1 | 2026-12-05 | "There are four built-in roles" |
| D13 | No model training on AI interaction data | https://dify.ai/legal/privacy-policy | 2 | 2026-12-05 | "we will not use your AI interaction data for model training" |
| D14 | SOC 2 Type II and ISO 27001 audits | https://dify.ai/blog/dify-achieves-soc-2-iso-27001-gdpr-compliance-for-the-second-year-running | 2 | 2026-12-05 | "Dify has successfully completed SOC 2 Type II and ISO 27001:2022 audits" |
| D15 | Sandbox free plan with 200 message credits; Community edition | https://dify.ai/pricing | 3 | 2026-12-05 | "Sandbox For trying out Dify's core features. Free" / "200 message credits" / "Complies with Dify Open Source License" |
| D16 | Professional $590 per workspace per year; Enterprise via sales | https://dify.ai/pricing | 3 | 2026-12-05 | "$590" / "per workspace / year" / "Contact Sales Only" |
| D17 | Sandbox credits are one-time | https://docs.dify.ai/en/cloud/use-dify/workspace/subscription-management.md | 1 | 2026-12-05 | "200 one-time credits for built-in model usage, with no monthly refill" |
| D20 | Cloud docs index: observability integrations | https://docs.dify.ai/_llms/en/cloud.txt | 1 | 2026-12-05 | "Integrate with Opik" / "Integrate with Arize" / "Integrate with LangSmith" |
| N01 | n8n agents defined; channels | https://docs.n8n.io/build/build-and-manage-agents.md | 1 | 2026-12-05 | "An agent is an autonomous assistant you build in n8n." / "like Slack, Telegram, or Linear" / "Microsoft Teams" |
| N02 | Agents are in Preview | https://docs.n8n.io/build/build-and-manage-agents.md | 1 | 2026-12-05 | "Agents are in Preview." |
| N03 | Episodic memory across sessions; needs OpenAI credential | https://docs.n8n.io/build/build-and-manage-agents.md | 1 | 2026-12-05 | "Episodic memory recalls context from earlier sessions." / "Episodic memory needs an OpenAI credential to store and retrieve memories." |
| N04 | Sub-agents | https://docs.n8n.io/build/build-and-manage-agents.md | 1 | 2026-12-05 | "Sub-agents let this agent hand off work to other published agents." |
| N05 | Tool approval pauses the agent | https://docs.n8n.io/build/build-and-manage-agents.md | 1 | 2026-12-05 | "For sensitive tools, the agent pauses and asks for approval before running the tool." / "Schedules let agents run on their own on a recurring basis." |
| N06 | MCP registry; Notion and Linear examples | https://docs.n8n.io/build/integrate-ai/mcp-servers.md | 1 | 2026-12-05 | "Connect an AI agent to an MCP registry server in one click." / "such as Notion or Linear" |
| N07 | Evaluations | https://docs.n8n.io/build/integrate-ai/test-and-improve-ai-workflows.md | 1 | 2026-12-05 | "Use n8n evaluations to build reliable AI workflows and compare output against known test cases." |
| N09 | Pricing: approvals and evaluations by plan | https://n8n.io/pricing/ | 3 | 2026-12-05 | "Human approval for tool calls" / "Metric-based evaluations" |
| N10 | Tracing | https://n8n.io/pricing/ | 3 | 2026-12-05 | "LangSmith tracing Available in self-hosted" |
| N11 | Agents vs fixed workflows (FAQ) | https://docs.n8n.io/build/build-and-manage-agents.md | 1 | 2026-12-05 | "Use an agent when work is too open-ended for a fixed workflow" |
| N12 | Community edition free | https://docs.n8n.io/choose-how-to-use-n8n.md | 1 | 2026-12-05 | "Free with almost the complete feature set" |
| N13 | Fair-code licenses | https://n8n.io/legal/ | 2 | 2026-12-05 | "the fair-code licenses for n8n’s source code" |
| N14 | SSO on Business (self-hosted only); roles | https://n8n.io/pricing/ | 3 | 2026-12-05 | "SSO and LDAP" / "The Business plan is currently only available for self-hosted n8n." / "Custom roles" |
| N15 | Audit logging Enterprise only | https://n8n.io/pricing/ | 3 | 2026-12-05 | "Audit logging Not included Not included Included" |
| N16 | No training on personal data | https://n8n.io/legal/privacy/ | 2 | 2026-12-05 | "to train n8n or third party machine learning (ML) models" |
| N17 | SOC 2 report for enterprise customers | https://n8n.io/legal/security/ | 2 | 2026-12-05 | "Our SOC 2 report is available to enterprise customers" |
| N18 | Starter price, billing basis, trial, overage, credits | https://n8n.io/pricing/ | 3 | 2026-12-05 | "20€ /mo, billed annually" / "Pricing is based on monthly workflow executions, regardless of complexity." / "Start free trial No credit card required" / "overage charges may apply if you do not upgrade to the next usage tier" / "You are able to purchase extra credits." |
| V01 | Voiceflow definition | https://www.voiceflow.com/docs/index.md | 1 | 2026-12-05 | "Voiceflow is an AI agent platform for customer experience teams." / "Build chat and voice agents that answer questions and complete tasks" |
| V03 | Crew step: playbooks hand tasks to each other | https://www.voiceflow.com/docs/documentation/build/steps/crew.md | 1 | 2026-12-05 | "Group playbooks in a Crew step so they can hand tasks directly to one another within a workflow." |
| V04 | Variables persist across sessions | https://www.voiceflow.com/docs/documentation/build/data/variables.md | 1 | 2026-12-05 | "setting determines whether a value survives a new session for that user" |
| V05 | Human hand-off control | https://www.voiceflow.com/docs/documentation/handoff/overview.md | 1 | 2026-12-05 | "You control when the AI escalates, what context it sends and how the conversation continues." |
| V21 | Return path to AI after hand-off (research only) | https://www.voiceflow.com/docs/documentation/handoff/return-to-ai.md | 1 | 2026-12-05 | "Enable Return path" |
| V06 | MCP tool; hosted servers only | https://www.voiceflow.com/docs/documentation/build/tools/mcp-tool.md | 1 | 2026-12-05 | "Connect your agent to MCP servers and use their tools." / "Local MCP servers are not supported." |
| V07 | Evaluations | https://www.voiceflow.com/docs/documentation/measure/evaluations.md | 1 | 2026-12-05 | "An Evaluation uses an AI model to assess a Transcript against criteria you define." |
| V08 | Transcripts with execution logs | https://www.voiceflow.com/docs/documentation/measure/transcripts.md | 1 | 2026-12-05 | "inspect the execution logs" |
| V09 | Hosting options | https://www.voiceflow.com/docs/platform/hosting.md | 1 | 2026-12-05 | "Voiceflow supports Voiceflow cloud, private-cloud deployments and hosting in your organization’s own cloud." |
| V10 | SAML SSO | https://www.voiceflow.com/docs/documentation/account-management/sso/overview.md | 1 | 2026-12-05 | "through your organization’s SAML 2.0 identity provider" |
| V11 | SSO on Enterprise | https://www.voiceflow.com/docs/documentation/account-management/billing.md | 1 | 2026-12-05 | "single sign-on" |
| V12 | Five workspace roles | https://www.voiceflow.com/docs/documentation/account-management/collaboration.md | 1 | 2026-12-05 | "Voiceflow workspaces have five different roles" |
| V13 | No training; SOC 2 Type II; audit logging | https://www.voiceflow.com/security | 2 | 2026-12-05 | "Voiceflow does not use customer data to train any machine learning or AI models." / "SOC 2 Type II" / "ISO 27001" / "audit logging and alerting" |
| V14 | Free plan with one-time credits | https://www.voiceflow.com/docs/documentation/account-management/billing.md | 1 | 2026-12-05 | "is designed for trying out Voiceflow" / "a one-time credit grant that does not renew" |
| V15 | Business pricing on request | https://www.voiceflow.com/pricing | 3 | 2026-12-05 | "Request pricing" |
| V16 | Bill structure; prices shown in product | https://www.voiceflow.com/docs/documentation/account-management/billing.md | 1 | 2026-12-05 | "Your Voiceflow bill is made up of a monthly plan fee, optional add-ons like editor seats and phone numbers, and credit-based usage." / "You can view current pricing for plans, add-ons, and credit bundles inside Voiceflow" |
| V17 | Integration guides | https://www.voiceflow.com/docs/llms.txt | 1 | 2026-12-05 | "Zendesk integration" / "Intercom integration" / "Kustomer integration" / "Gorgias integration" / "Send a conversation summary by email" |
| G01 | Gumloop agents definition | https://docs.gumloop.com/core-concepts/agents.md | 1 | 2026-12-05 | "Gumloop agents are AI assistants that do work across the apps you already use." |
| G02 | Human in the Loop approvals | https://docs.gumloop.com/core-concepts/human_in_the_loop.md | 1 | 2026-12-05 | "Human in the Loop lets you require approval before your agent takes actions such as sending emails, creating repositories, or deleting records." |
| G03 | Evaluations | https://docs.gumloop.com/core-concepts/evaluations.md | 1 | 2026-12-05 | "Evaluations grade completed agent tasks against criteria you define." |
| G04 | Subagents | https://docs.gumloop.com/help/skills/skills-vs-subagents.md | 1 | 2026-12-05 | "are other agents you hand work to" |
| G05 | Memory: new chats start empty; Search Past Tasks | https://docs.gumloop.com/help/using-agents/does-my-agent-remember-conversations.md | 1 | 2026-12-05 | "A new conversation starts empty." / "can retrieve relevant history" |
| G06 | Pro price, trial, included credits, fee | https://www.gumloop.com/pricing | 3 | 2026-12-05 | "Pro $37 / month" / "Start 14 -day free trial" / "20k per month" / "Orchestration Fee 8%" / "SCIM/SAML Support" |
| G07 | Webhook trigger URL | https://docs.gumloop.com/core-concepts/agent_triggers.md | 1 | 2026-12-05 | "to fire when another app sends data to a unique URL" |
| G08 | Credit billing | https://docs.gumloop.com/core-concepts/credits.md | 1 | 2026-12-05 | "Every agent conversation spends credits based on the AI model it uses, the tools it calls, and how long it runs." |
| G09 | SOC 2 Type II, HIPAA | https://www.gumloop.com/solutions/security | 2 | 2026-12-05 | "We are SOC 2 Type II attested and HIPAA compliant" |
| G10 | Audit logging Enterprise | https://docs.gumloop.com/previews/enterprise-features/audit_logging.md | 1 | 2026-12-05 | "Track user actions across your organization for security and compliance." / "Available on the Enterprise plan." |
| G11 | SAML SSO Enterprise | https://docs.gumloop.com/previews/enterprise-features/idp-guides/saml-with-okta.md | 1 | 2026-12-05 | "Configure SAML single sign-on to Gumloop with Okta" / "Available on the Enterprise plan." |
| G12 | Roles | https://docs.gumloop.com/core-concepts/organization_user_roles.md | 1 | 2026-12-05 | "Composable organization and team roles that determine what each member can do in Gumloop." |
| G13 | No training on Enterprise Tier content | https://www.gumloop.com/privacy-policy | 2 | 2026-12-05 | "We do not use Content from the Enterprise Tier to train AI models unless you ask us to in writing" |
| G14 | Okta Cross App Access (member app sign-in; integration names) | https://docs.gumloop.com/previews/enterprise-features/idp-guides/cross-app-access-with-okta.md | 1 | 2026-12-05 | "Slack, Asana, Zoom, Supabase, Canva," |
| G15 | Isolated VM sandbox | https://docs.gumloop.com/core-concepts/agent_sandbox_and_secrets.md | 1 | 2026-12-05 | "(an isolated VM)" |
| G16 | Connector activity logs; Teams and Slack agents | https://docs.gumloop.com/llms.txt | 1 | 2026-12-05 | "Monitor tool calls, MCP interactions, and integration usage across your organization with real-time activity logs." / "agents_teams" / "agents_slack" |
| G17 | MCP servers expose tools | https://docs.gumloop.com/help/mcp/index.md | 1 | 2026-12-05 | "MCP servers expose external tools to your agents." |
| SA01 | MCP tools in an agent | https://docs.stackai.com/guides-and-quickstarts/using-tools-and-actions/mcp-tools-in-an-agent.md | 1 | 2026-12-05 | "Model Context Protocol (MCP) servers make external tools available to an agent." |
| SA02 | Run traces | https://docs.stackai.com/guides-and-quickstarts/evaluations-and-observability/debug-a-recorded-run.md | 1 | 2026-12-05 | "Run traces show what happened at each step of a workflow execution." |
| SA03 | Evaluators | https://docs.stackai.com/guides-and-quickstarts/evaluations-and-observability.md | 1 | 2026-12-05 | "Evaluators score results." |
| SA04 | API publishing | https://docs.stackai.com/guides-and-quickstarts/interfaces-and-end-user-experiences/publish-a-project-through-the-api.md | 1 | 2026-12-05 | "The API interface lets another application send inputs to a StackAI workflow and receive its outputs." |
| SA05 | Audit logs | https://docs.stackai.com/guides-and-quickstarts/organization-administration/audit-logs.md | 1 | 2026-12-05 | "Audit logs record organization activity and access decisions." |
| SA06 | Approval requirements per deployment stage | https://docs.stackai.com/guides-and-quickstarts/releases-and-environments/deployments-and-approval-requirements.md | 1 | 2026-12-05 | "Set approval requirements for each stage to control when a version becomes available." |
| SA07 | SSO | https://docs.stackai.com/guides-and-quickstarts/organization-administration/sso-setup.md | 1 | 2026-12-05 | "Single sign-on lets members sign in through your organization’s identity provider." |
| SA08 | Custom roles | https://docs.stackai.com/guides-and-quickstarts/organization-administration/roles-and-permissions.md | 1 | 2026-12-05 | "Custom roles define a set of permissions for people with similar responsibilities." |
| SA09 | Conversation memory window | https://docs.stackai.com/guides-and-quickstarts/workflow-builder/conversation-memory.md | 1 | 2026-12-05 | "Conversation memory supplies earlier messages to a model." / "is measured in stored messages, not days" |
| SA10 | Agent Builder; conversion to workflow | https://docs.stackai.com/guides-and-quickstarts/agent-builder-and-skills.md | 1 | 2026-12-05 | "Agent Builder combines instructions, knowledge, and tools in an assistant." |
| SA14 | Conversion cannot be undone | https://docs.stackai.com/guides-and-quickstarts/agent-builder-and-skills/upgrade-an-agent-to-a-workflow.md | 1 | 2026-12-05 | "Conversion cannot be undone" |
| SA11 | Free plan | https://www.stackai.com/pricing | 3 | 2026-12-05 | "500 runs per month" / "2 Projects" / "1 Seat" |
| SA12 | Enterprise: on-prem, SSO, compliance | https://www.stackai.com/pricing | 3 | 2026-12-05 | "On-prem deployment" / "SSO (Single Sign-On)" / "SOC 2, HIPAA & GDPR compliance" |
| SA13 | No training; certifications | https://www.stackai.com/security | 2 | 2026-12-05 | "We ensure that your data is not used for training AI models through data processing addendums (DPAs)." / "SOC 2 Type II" / "ISO 27001" / "HIPAA" |
| SA15 | Integration provider pages | https://docs.stackai.com/llms.txt | 1 | 2026-12-05 | "integrations/catalog/salesforce.md" / "integrations/catalog/hubspot.md" / "integrations/catalog/jira.md" / "integrations/catalog/slack.md" / "integrations/catalog/microsoft-teams.md" / "integrations/catalog/google-drive.md" / "integrations/catalog/notion.md" |
| CS01 | Copilot Studio definition, channels, plain-language creation | https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio | 1 | 2026-12-05 | "Microsoft Copilot Studio is a graphical, low-code studio for building and managing AI-powered agents and workflows." / "across Microsoft Teams, Microsoft Copilot, websites, mobile apps, and other channels" / "You can create an agent by describing it in plain language" |
| CS02 | Agent flows with human review | https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio | 1 | 2026-12-05 | "Agent flows can run prompts, call agents, and include human review steps." |
| CS03 | Sub-agents | https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio | 1 | 2026-12-05 | "a primary agent works with specialized sub-agents in a multi-agent architecture" |
| CS04 | MCP tools; generative orchestration required | https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp | 1 | 2026-12-05 | "You can extend your agent with tools by using Model Context Protocol (MCP)." / "You must turn on generative orchestration to use MCP." |
| CS05 | Evaluations | https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio | 1 | 2026-12-05 | "validate quality with test sets" |
| CS07 | Entra agent identities, RBAC/ABAC, Purview audit logs, Sentinel, certifications | https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance | 1 | 2026-12-05 | "Copilot Studio agents can be represented as identities in Microsoft Entra." / "role-based and attribute-based access controls" / "Admins have full visibility into maker audit logs in Microsoft Purview." / "multiple standards certifications" / "Microsoft Sentinel" / "Application Insights" |
| CS08 | No training on prompts and responses | https://learn.microsoft.com/en-us/training/modules/understand-features-copilot-studio-agents/how-copilot-studio-uses-your-data | 2 | 2026-12-05 | "Microsoft does not use your prompts, responses, or the data accessed through your knowledge sources to train foundation AI models." |
| CS09 | Price, credits, pay-as-you-go, trial, included use | https://www.microsoft.com/en-us/copilot/pricing/copilot-studio | 3 | 2026-12-05 | "priced at $200.00 /pack/month" / "Copilot Credit capacity packs of 25,000 Copilot Credits each" / "Avoid interruption with automatic pay-as-you-go coverage when prepaid credits run out" / "start a free trial" / "at no additional cost" / "publish to external channels" |
| BP01 | Autonomous Node | https://botpress.com/docs/studio/concepts/nodes/autonomous-node.md | 1 | 2026-12-05 | "uses a Large Language Model (LLM) to decide when to execute tools" |
| BP02 | User variables persist across conversations | https://botpress.com/docs/studio/concepts/variables/scopes/user.md | 1 | 2026-12-05 | "Any information you assign to a user variable will follow the user across multiple conversations with your bot." |
| BP03 | Inspect logs | https://botpress.com/docs/studio/get-started/manage-your-agent/inspect.md | 1 | 2026-12-05 | "View logs, events, files, and errors to debug your agent's behaviour." |
| BP04 | ADK evals | https://botpress.com/docs/adk-v2/testing/evals.md | 1 | 2026-12-05 | "Evals are automated tests that simulate conversations with your agent and assert on the results." |
| BP05 | Self-hosted versions sunset | https://botpress.com/docs/studio/guides/advanced/v12.md | 1 | 2026-12-05 | "is no longer available for purchase, download, or new deployments" |
| BP06 | Prices, plans, integrations | https://botpress.com/pricing | 3 | 2026-12-05 | "Free $0 100 conversations" / "Plus $150/mo billed annually" / "packs of 100 for $65" / "Team Your best fit $750/mo billed annually" / "Custom pricing Talk to sales" / "Intercom Zendesk Hubspot Salesforce Deploy Webchat WhatsApp Slack" / "Priced for the work it does, not the seats it fills." / "Visual AI agent builder" |
| BP07 | RBAC on Team; workspace change log | https://botpress.com/pricing | 3 | 2026-12-05 | "Teams, routing & RBAC" / "Access a detailed log of changes made within a Workspace" |
| BP08 | Manager role views audit records | https://botpress.com/docs/studio/get-started/configure-your-workspace.md | 1 | 2026-12-05 | "Can view audit records" |
| BP09 | Legacy HITL; resume only on legacy integration | https://botpress.com/docs/studio/get-started/manage-your-agent/human-handoff.md | 1 | 2026-12-05 | "continue using the legacy HITL integration" / "Resume Chatbot" |
| BP11 | HITL Agent deprecated for new accounts | https://botpress.com/docs/studio/concepts/agents/hitl-agent.md | 1 | 2026-12-05 | "is no longer available to new accounts" |
| BP10 | No training; annual audit; healthcare privacy | https://botpress.com/enterprise | 3 | 2026-12-05 | "No retention on the provider side, no training on your data." / "Audited annually against security, availability, and confidentiality criteria." |
| D21 | Dec 14 plan update: Sandbox 500 App Runs/month; Jan 1, 2027 for existing workspaces | https://dify.ai/blog/dify-cloud-plan-updates-december-2026 | 2 | 2026-12-05 | "Sandbox workspaces include 500 App Runs per workspace per calendar month" |
| SA16 | Multi-Agent Teams: orchestrator delegates to subagents | https://www.stackai.com/platform/multi-agent-teams | 3 | 2026-12-05 | "delegate tasks to its subagents" |
| SA17 | Human-input controls pause a workflow | https://docs.stackai.com/technical-reference/interfaces-and-conversations/human-input-and-approval-controls.md | 1 | 2026-12-05 | "Human-input controls pause a workflow for a person's response or approval." |
| SA18 | Paused runs resume (research only) | https://docs.stackai.com/technical-reference/workflow-execution/paused-runs-human-input-and-resumption.md | 1 | 2026-12-05 | "resume" |
| SA19 | Ask Human needs a chat interface | https://docs.stackai.com/stackai-tools/communication-and-human-input/ask-human-in-chat-interface.md | 1 | 2026-12-05 | "an unattended schedule cannot supply a human response on its own" |
| SA20 | Memory scoped to project, node and conversation (research only) | https://docs.stackai.com/technical-reference/models-agents-and-skills/memory-isolation-across-users-and-workflows.md | 1 | 2026-12-05 | "Memory belongs to the configured project, node, and conversation scope." |
| SA21 | Memory reused within the same scope (research only) | https://docs.stackai.com/technical-reference/models-agents-and-skills/conversation-memory-and-context-windows.md | 1 | 2026-12-05 | "Later responses can use relevant earlier exchanges in the same scope." |
| G18 | Deploy into your own cloud (VPC) | https://www.gumloop.com/solutions/security | 2 | 2026-12-05 | "deploy into your own cloud (VPC)" |
| G19 | Enterprise deployment in your own cloud account | https://www.gumloop.com/enterprise | 3 | 2026-12-05 | "inside your own AWS, Azure, or Google Cloud environment" |
| G20 | Self-serve tier content may be used for training | https://www.gumloop.com/privacy-policy | 2 | 2026-12-05 | "We may use Self-Serve Tier Content to develop, train, and improve our AI models." |
| G21 | 8% orchestration fee per agent run | https://docs.gumloop.com/core-concepts/credits.md | 1 | 2026-12-05 | "Orchestration Fee = 8% x (Chat & Reasoning + Compute + Tool Calls)" |
| CS13 | Memory carries into later conversations; rolling out to GA | https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/memory-overview | 1 | 2026-12-05 | "Memory lets an agent carry what it learns into later conversations, such as a person's role, preferences, and corrections." / "Memory is rolling out for general availability." |
| CS14 | Activity map with step-level detail | https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-review-activity | 1 | 2026-12-05 | "is generated for every activity" / "The step-by-step conversation that happens within an activity." |
| BP12 | Botpress repository calls itself open source, MIT license (research only; GitHub is an excluded vendor, never linked on the page) | https://github.com/botpress/botpress | 2 | 2026-12-05 | "The open-source hub to build & deploy GPT/LLM Agents" |
| MK01 | Make AI Agent (New): open beta, all plans, tools incl. MCP and other agents, step-by-step reasoning (research only) | https://help.make.com/introduction-to-make-ai-agent-new | 1 | 2026-12-05 | "available in open beta" / "The app is available on all plans" |
| MK02 | Conversation ID per agent conversation (research only) | https://academy-content.make.com/courses/context-engineering/02-managing-conversations | 2 | 2026-12-05 | "Conversation ID is a unique identifier associated with every AI agent conversation in Make." |
| MK03 | Human in the Loop app: Enterprise, closed beta, separate completed-review trigger (research only) | https://apps.make.com/human-in-the-loop-enterprise | 1 | 2026-12-05 | "Human in the Loop is currently in closed beta" / "Watch completed reviews" |
| MK04 | Make SOC 2 Type II; Enterprise in Make-managed AWS (research only) | https://www.make.com/security | 2 | 2026-12-05 | "we have completed SOC 2 Type II and SOC 3 audits" / "separately managed AWS environment" |
| MK05 | Make SSO on Enterprise (research only) | https://help.make.com/single-sign-on | 1 | 2026-12-05 | "This feature is available to Enterprise customers." |
| MK06 | Make audit logs on Enterprise (research only) | https://help.make.com/audit-logs | 1 | 2026-12-05 | "Audit logs are available on the Enterprise plan only." |
| MK07 | Make custom roles on Enterprise (research only) | https://help.make.com/custom-roles | 1 | 2026-12-05 | "Custom roles are available for Enterprise plan users only." |
| MK08 | Make pricing: free plan, Enterprise via sales (research only) | https://www.make.com/pricing | 3 | 2026-12-05 | "1,000" / "Talk to sales" |
| MK09 | No-training statement scoped to Maia (research only) | https://help.make.com/maia-by-make-system-card | 1 | 2026-12-05 | "to train or fine-tune the underlying LLM" |
| ZP01 | AI by Zapier: per-tool approvals, Zap history, no shutdown date for Agents (research only) | https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier | 2 | 2026-12-05 | "pause the run and ask for your approval" / "Full observability in Zap history" / "Zapier has not set a date to turn off Agents yet" |
| ZP02 | AI by Zapier has no memory across runs; Free plan can't publish AI steps (research only) | https://help.zapier.com/hc/en-us/articles/8496342944013-Use-AI-by-Zapier-to-analyze-and-return-data | 2 | 2026-12-05 | "does not learn from previous actions" / "you cannot add tools or publish a Zap with an AI by Zapier step" |
| BP13 | ADK workflow requests pause for the user and resume | https://botpress.com/docs/adk-v2/workflows/request-notify.md | 1 | 2026-12-05 | "A request pauses the workflow and asks the conversation for data." / "which pending step to resume" |
| X01 | Flowise is being sunset (not ranked) | https://flowiseai.com/ | 3 | 2026-12-05 | "We're sunsetting Flowise." |
| X02 | Vellum now sells a personal assistant (not ranked) | https://www.vellum.ai/pricing | 3 | 2026-12-05 | "Set up your assistant in minutes and start getting things done." |
| X03 | Zapier Agents migrating to AI by Zapier; agent-to-agent calling is listed under features that work differently (not ranked) | https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier | 2 | 2026-12-05 | "Zapier is migrating Agents" / "Features that work differently in AI by Zapier" |
| X04 | Make runs two agent products, new and legacy (not ranked) | https://help.make.com/introduction-to-ai-agents | 2 | 2026-12-05 | "Make AI Agent (New)" |
| X05 | Lindy sells an AI teammate on credits (not ranked) | https://www.lindy.ai/pricing | 3 | 2026-12-05 | "The teammate that punches above its price." |

## Absence checks
| Claim on the page | Pages checked (docs, pricing, help, trust, changelog) | Site search used | Result |
|---|---|---|---|
| Botpress table cell: SSO "Not on pricing page" (no SSO plan shown) | Pricing https://botpress.com/pricing (full plan comparison: Security & Compliance rows list workspace change log, trusted domains, data retention, no SSO); docs index https://botpress.com/docs/llms.txt (no SSO, SAML or single sign-on page); help/docs https://botpress.com/docs/studio/get-started/configure-your-workspace.md (roles, no SSO); enterprise page https://botpress.com/enterprise (no "SSO", "single sign" or "SAML" in text); trust https://trust.botpress.com/ (read via WebFetch 2026-12-05; Access Control lists only "Internal Single-Sign-On (SSO)", an employee control; no SAML or customer SSO); changelog https://botpress.com/docs/changelog.md (one entry, "After signing in via SSO, Studio now reliably returns you…", refers to Botpress's own login at sso.botpress.cloud, not IdP SSO) | `site:botpress.com "SSO" OR "single sign-on" workspace` (2026-12-05: no botpress.com results); `site:botpress.com SOC 2 SSO enterprise security` (third-party summary mentions "custom SSO" on an older enterprise page; today's enterprise page text has no SSO) | Not found as a customer feature on any Botpress page read today. The page says only "Not on pricing page", which is literally true; governance SSO element not credited. |
| StackAI WHY: "We found no memory that carries into a new conversation." | Docs: https://docs.stackai.com/guides-and-quickstarts/workflow-builder/conversation-memory.md (SA09: window of stored messages); technical reference https://docs.stackai.com/technical-reference/models-agents-and-skills/conversation-memory-and-context-windows.md ("in the same scope", SA21), https://docs.stackai.com/technical-reference/models-agents-and-skills/memory-isolation-across-users-and-workflows.md ("project, node, and conversation scope", SA20), https://docs.stackai.com/technical-reference/models-agents-and-skills/memory-reset-and-persistence.md (reset "for a selected scope"); docs index https://docs.stackai.com/llms.txt (page titles searched for memory, persistent, long-term: only the four pages above) and https://docs.stackai.com/llms-full.txt; pricing https://www.stackai.com/pricing (no memory line); security https://www.stackai.com/security (no memory feature); changelog: the Multi-Agent Teams launch page https://www.stackai.com/platform/multi-agent-teams (no cross-conversation memory) | `site:stackai.com "long-term memory" OR "open source"` (2026-12-05: no stackai.com result) | Not found. Every memory page scopes memory to a project, node and conversation; none carries memory into a new conversation. Element 2 ✗. |
| (research only, scoring) Voiceflow customer audit logs: governance audit element ✗; the page makes no audit-log claim for Voiceflow | Docs index https://www.voiceflow.com/docs/llms.txt (no audit-log page); security https://www.voiceflow.com/security ("audit logging and alerting" sits under Voiceflow's own security operations); billing https://www.voiceflow.com/docs/documentation/account-management/billing.md (Enterprise features: no audit log); collaboration and roles https://www.voiceflow.com/docs/documentation/account-management/collaboration.md (roles only); pricing https://www.voiceflow.com/pricing (no audit-log row) | `site:voiceflow.com "audit log" OR "audit logs" workspace` (2026-12-05: no voiceflow.com result) | Not found as a customer feature. Governance 9 → 8 (audit-1-a R1). |

## Excluded-vendor check
| Name used on page or in research | Vendor | Excluded? | Note |
|---|---|---|---|
| Dify | LangGenius | No | |
| n8n | n8n GmbH | No | |
| Voiceflow | Voiceflow | No | Integration names used: Zendesk, Intercom, Kustomer, Gorgias, Gmail. Not used: Freshchat (Freshworks, excluded), Twilio (excluded; appears on V21 page, research only), Zapier MCP mention left out |
| Gumloop | AgentHub Inc. | No | Integration names: Slack, Microsoft Teams, Asana, Zoom, Notion. Not used: Granola (excluded), GitHub Skill Sync (GitHub excluded) |
| StackAI | StackAI | No | Integrations: Salesforce, HubSpot, Jira (Atlassian, allowed), Slack, Microsoft Teams, Google Drive, Notion |
| Microsoft Copilot Studio, Teams, Copilot, Entra, Purview, Sentinel, Application Insights | Microsoft | No (allowed) | "GitHub Copilot harness" on the pricing FAQ is not named on the page |
| Botpress | Botpress | No | Integrations: Intercom, Zendesk, HubSpot, Salesforce, WhatsApp, Slack |
| OpenAI, Anthropic, Gemini, xAI, LangSmith, Opik, Arize | various | No | LangSmith is LangChain (allowed exception). Not used: Langfuse (ClickHouse, excluded), W&B Weave (CoreWeave, excluded), Databricks Genie MCP example on the n8n page |
| Also considered, not on page: Flowise, Vellum, Zapier, Make, Lindy | various | No | Excluded and never mentioned: Relevance AI, Wordware, Langflow (IBM via DataStax), IBM watsonx Orchestrate, Tines, monday.com, Zenity, Apify, Archestra, AgentField, Switch Agents, Hyperagent |

## Also considered (not on the page; the Cards layout has no such section)
- Flowise: "We're sunsetting Flowise." (X01): fails criterion 4.
- AI by Zapier (successor to Zapier Agents, X03): buyable today, scored on the rubric: 7.65 (score sheet), below #7 Botpress (8.45). Out on score, not on "in transition".
- Make AI Agent (New) (X04, MK01): buyable today in open beta, scored on the rubric: 7.70, below #7 Botpress (8.45). Out on score.
- Lindy: now sold as an AI teammate on credits (X05), not a builder; covered on /ai-agents/-type lists.
- Vellum: pricing page now sells a personal assistant (X02).

## Gaps and open questions
1. Ahrefs plan does not cover keywords-explorer or serp-overview: no volume or SERP export for "ai agent builders".
2. Trust center read via WebFetch: SOC 2 Type 2 and HIPAA listed; only internal SSO; no score change.
3. Dify Cloud plan update (D21): no price change; Sandbox gets a 500 App Runs/month cap (Jan 1, 2027 for existing workspaces). Re-check the pricing page after Dec 14, 2026.
4. Voiceflow plan prices are shown only inside the product (V16); third-party sites quote figures we did not use.
5. Dify evaluation: no built-in evaluation page in the cloud docs index; if Dify adds one, blocks 8 → 9 (total 9.15, still #1).
6. Screenshots: one per card, marked [NEEDS HUMAN INPUT] in the draft for the user (non-blocking per brief).
7. Studio HITL Agent is legacy and the Desk ADK page documents no return to the agent; ADK workflow requests (BP13) do pause and resume, so human approval is credited.
8. /agentic-ai-platforms/ shows Copilot Studio at 8.1; with CS13 and CS14 it would be 8.65 → 8.7 there too (still #7 there per audit-1-c). Outside this folder: for the lead or user.
9. Copilot Studio pricing lists a "Coming Soon" Microsoft AI Flex Plan through sales; if it launches sales-only, pricing 8 → 7 and the total 8.50 (rank #5 here behind Gumloop 8.55).

## Internal link candidates
- /agentic-ai-platforms/ ("agentic AI platforms"): developer-first platforms; linked in the Copilot Studio overview and the FAQ.
- /ai-automation-tools/ ("AI automation tools"): workflow automation; FAQ.
- /ai-agents/ ("AI agents"): finished agent products; FAQ.

## Source-check notes (2026-12-05)
- G10, G11, G14, G17 come back NO-TEXT only because the pages are short (300 to 520 characters: a title, one line and "Available on the Enterprise plan."). Each quote was read by hand in the cached text the same day and matches.
- The "$-" placeholder flag on four docs pages (Dify Human Input and Tools, Botpress user variables and HITL Agent) comes from code samples and template text, not prices. No price on the page comes from those URLs.
- trust.botpress.com returns HTTP 403 to source-check (Cloudflare challenge); it was read via WebFetch the same day (see the Botpress SSO absence row and gap 2). github.com/botpress/botpress (BP12) is research only; GitHub is an excluded vendor and is never linked on the page.
