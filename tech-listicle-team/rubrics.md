# Approved scoring rubrics

Every scored page uses one rubric from this file. Before 2026-12-05, every article wrote its own, so about 45 rubrics covered 50 pages. Rubric disputes were about a quarter of all audit findings: rubrics built from the reviewed tool's own feature list, criteria named for one thing and scored on another, rules missing from the page, and rules applied unevenly.

## Rules

1. **Name the rubric in the frontmatter:** `rubric: <id>` (the `##` heading below). `lint-draft.mjs` checks the criteria and weights against this file, and fails if the rubric is missing or not approved. It reads them from the page, or from research.md on pages that publish no weights.
2. **Reuse the category's rubric word for word**, rules included. A review, comparison or alternatives page uses the rubric of the tools list in its category, so a tool's rank on a list and its review score come from the same criteria. Use the "Pick by category" table.
3. **Scores show only on review pages (user, 2026-12-05; see page-structures.md section 0, Score).**
   - On tools lists, alternatives and comparisons, the rubric is internal. It sets the ranking and stays in research.md.
   - The page explains the order in words ("ranks #2 of 7 on our rubric") and shows no score, weight or breakdown.
   - A tool's one public score is set by its review and stored in `content.js`.
4. **No rubric fits the category?** The writer proposes one in research.md, built from the house template below, and the lead asks the user to approve it right away. The draft goes ahead, but lint fails until the rubric is added here with `Status: approved (user, <date>)`.
5. **Fairness tests.** The auditor applies these, and every new rubric must pass them:
   - Criteria name what a buyer in the category needs, not the reviewed tool's own feature list. Ask whether a strong competitor could score 10 on each criterion.
   - Every rule is literal: named elements, counts, price thresholds, and a floor.
   - Each criterion's name matches what its rule measures.
   - The same rule applies to every tool. Any N/A rule is written into the rubric.
   - On review pages, each criterion carries its rule as a `Rule:` line under the score table, and every deduction is visible. Other page types keep the rules in research.md.
6. **Math:** weighted total = sum of weight × score, rounded half up to one decimal. Ties at one decimal go to the unrounded total. Lint recomputes the totals and every score shown on the page.

## House template (for new categories)

Most live tools lists already follow this shape. Only the parameters in angle brackets change by category.

| Criterion | Weight | Rule shape |
|---|---|---|
| <Core capability for the category> | 30% | 5 to 7 named elements the category needs. 10, minus 1 for each one not documented, with a floor of 5 or 6. |
| Deployment options | 15% | Three named options, such as managed cloud, self-hosted, and <a category-specific third>. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free edition plus a paid plan at or below <threshold, per user or unit per month>. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: <5 or 6 named controls, such as SSO, RBAC, audit logs, retention controls, SOC 2 or ISO 27001> (floor 4). |

## Pick by category

| Category | Rubric id |
|---|---|
| General AI assistants, ChatGPT-style tools | `ai-tools`, `ai-tools-like-chatgpt` |
| Free AI tools | `free-ai-tools` |
| AI productivity tools | `ai-productivity-tools` |
| AI coding assistants (Cursor, GitHub Copilot, Claude Code and so on) | `ai-coding-assistants` |
| AI agents | `ai-agents` |
| AI automation | `ai-automation-tools` |
| Agentic AI platforms | `agentic-ai-platforms` |
| AI governance | `ai-governance-tools` |
| LLM frameworks (LangChain and so on) | `langchain-alternatives` |
| Open-source LLMs | `open-source-llms` |
| Vector databases | `vector-databases` |
| General cybersecurity | `cyber-security-tools` |
| SIEM | `siem-tools` |
| DAST | `dast-tools` |
| Application security | `application-security-tools` |
| Cloud security | `cloud-security-tools` |
| CSPM | `cspm-tools` |
| DevOps security | `devops-security-tools` |
| Endpoint security / EDR | `endpoint-security-software`, `crowdstrike-alternatives`, `crowdstrike-vs-sentinelone` |
| Computer security (consumer and SMB) | `computer-security-software` |
| Network security | `network-security-tools` |
| Mobile security | `mobile-security-software` |
| Penetration testing | `penetration-testing-tools` |
| Container tools (Docker Desktop and so on) | `container-tools` |
| Android emulators (alternatives pages) | `bluestacks-alternatives` |
| API clients (Postman and so on) | `api-clients` |
| Observability and APM | `observability-tools` |
| CI/CD | `ci-cd-tools` |
| BI and dashboards | `bi-tools` |
| ITSM and service desk | `itsm-tools` |
| Docs, wikis and knowledge bases | `docs-and-wiki-tools` |
| Project management and issue tracking | `project-management-tools` |
| Online whiteboards | `online-whiteboard-tools` |
| Incident management and on-call (PagerDuty and so on) | `incident-management-tools` |
| ETL and data integration | `data-integration-tools` |
| Data warehouses | `data-warehouses` |
| Remote desktop | `remote-desktop-software` |
| Test automation platforms (Katalon and so on) | `test-automation-platforms` |
| Data transformation (dbt and so on) | `data-transformation-tools` |
| Team chat | `team-chat-tools` |
| Code hosting platforms | `code-hosting-platforms` |
| RMM software | `rmm-tools` |
| Desktop virtualization | `desktop-virtualization-software` |
| Code editors | `vs-code-review` |
| Browser test frameworks | `playwright-review` (same as `cypress-vs-playwright`) |
| Databases | `postgresql-review` |
| Apple device management | `jamf-review` |
| Load and performance testing | `load-testing-tools` |
| Password managers | `password-managers` |
| Android emulators | `android-emulators` |
| Terminal emulators | `terminal-emulators` |
| App development software (IDEs and cross-platform frameworks) | `app-development-software` |
| No-code app builders | `no-code-app-builders` |
| Git clients | `git-clients` |
| API testing | `api-testing-tools` |
| Visual testing | `visual-testing-tools` |
| Mobile app testing | `mobile-testing-tools` |
| Python testing tools | `testing-tools-for-python` |
| Regression testing (browser test frameworks) | `cypress-vs-playwright` |
| AI agent builders | `agentic-ai-platforms` |
| Network monitoring | `network-monitoring-tools` |
| Alert management | `alert-management-tools` |
| Data governance | `data-governance-tools` |
| IT asset management | `it-asset-management-tools` |
| Data replication and CDC | `data-replication-tools` |

If a category has two ids, use the one whose criteria fit the page. Don't mix rules from the two.

**Exact ties** (lead, 2026-12-05, applied on every alternatives page): when two tools have the same unrounded total, the one with the higher score on the rubric's heaviest (core) criterion ranks first; if that is also equal, alphabetical order decides. Record the tie and the rule in research.md.

---

## agentic-ai-platforms
Status: approved (passed audit; live at /agentic-ai-platforms/)
Source page type: tool

| Criterion | Weight | Literal rule |
|---|---|---|
| Building blocks | 30% | 10, minus 1 per element not found, floor 6: (1) MCP: agents use tools from MCP servers; (2) memory: state or memory that persists beyond one run; (3) multi-agent: delegation, handoff or agent workflows; (4) human approval: a run pauses for a person, then resumes; (5) tracing: step-level traces you can inspect; (6) evaluation: scoring agent output or traces (not credited if the vendor has deprecated it or made it read-only); (7) managed hosting: the vendor runs your agent with an endpoint |
| Openness | 15% | 10, minus 1 each not found: (a) vendor docs call its framework or SDK open source; (b) agents can run on your own infrastructure; (c) the platform hosts, traces or evaluates agents built with other vendors' frameworks |
| Governance | 25% | 10, minus 1 each not found on any plan or configuration a business can buy: SSO through an identity provider; role-based access; audit logs; no training on customer data by default; a compliance certification, attestation or regulated-data program (SOC 2, ISO 27001, HIPAA, FedRAMP) on a vendor page; agent identity (a documented identity or credential service so agents authenticate to tools without shared secrets) |
| Free start | 15% | E1 = an open-source SDK or a $0 plan with no end date; E2 = a free or no-charge allowance for the vendor-hosted runtime or tracing (model usage may still bill). 10 = both, 8 = one, 6 = trial or credits only, 4 = none |
| Pricing transparency | 15% | 10, minus 1 each, one deduction per letter: (a) a tier or component priced only through sales; (b) charges in vendor credits or units; (c) a preview, beta, promotional or time-limited price; (d) a billed component whose rate is not shown (placeholder, "additional fee" with no number, "to be announced") |

## ai-agents
Status: approved (passed audit; live at /ai-agents/)
Source page type: tool

| Criterion | Weight | Literal scoring rule |
|---|---|---|
| Agent jobs | 30% | Count the jobs, out of six, the vendor documents for the agent: (1) **browser actions**: the agent operates a web browser to navigate, click or fill in forms on sites (reading, searching or scraping pages alone doesn't count); (2) **app actions**: reads from and acts in connected business apps (for example sends a message or updates a record) through connectors, plugins or MCP; (3) **code**: writes and runs code or shell commands; (4) **your computer**: works with files or apps on your own computer; (5) **finished files**: creates documents, spreadsheets or slide decks you can open or edit (hosted web pages alone don't count); (6) **unattended runs**: runs on a schedule or a trigger without someone starting it. 10 = six, 9 = five, 8 = four, 7 = three, 6 = two or fewer. |
| Oversight controls | 20% | Start at 10, minus 1 for each of five controls not found: (a) **approval step**: a documented way to make the agent stop and ask a person before it acts (a built-in prompt, a permission mode or an approval step); (b) **live control**: the user can watch a running task and stop, redirect or take it over; (c) **admin limits**: an admin can limit who uses the agent or which apps, sites, tools or network it can reach; (d) **activity record**: a record of what the agent did that a user or admin can review afterward (run history, step log, or an admin log that covers agent activity); (e) **isolated execution**: the agent's browser, code or tasks run in a documented sandbox, container or isolated environment. |
| Free and entry access | 15% | 10 = the agent is usable on a free plan (recurring, limits allowed) and the cheapest paid plan for the agent (a separate agent plan, where the vendor sells one) is $25/mo or less. 8 = one of the two: usable on a free plan but the cheapest paid plan with it is above $25/mo, or not on a free plan (a one-time trial doesn't count) but the cheapest paid plan with it is $25/mo or less. 6 = not on a free plan and the cheapest plan with it is above $25/mo, or the agent is sold only on top of another paid subscription. 4 = no published price for any plan that includes the agent. |
| Pricing clarity | 15% | Start at 10, minus 1 each for: (a) a sales-only top tier; (b) usage credits or metered charges billed on top of a plan price; (c) promotional, time-limited, region-only or account-varying prices; (d) a plan whose billing basis is not stated. Included usage allowances on a fixed price are not a deduction. |
| Admin and data controls | 20% | Start at 10, minus 1 for each of six elements not found on any plan a business can buy that includes the agent: SSO; SCIM; audit logs; no training on customer data by default; retention controls (an admin or user setting that limits how long data is kept, or a custom retention period); a compliance certification or attestation stated on a vendor trust, security, help or data-protection page. N/A rule (element cannot apply) checked and applied to no tool. |

## ai-automation-tools
Status: approved (passed audit; live at /ai-automation-tools/)
Source page type: tool

| Criterion | Weight | Scoring |
|---|---|---|
| AI in workflows | 25% | Elements: (a) AI step that sends workflow data to a model; (b) AI agent that runs in or alongside workflows and chooses its own tools; (c) build or edit workflows from a plain-language description; (d) MCP support (platform acts as an MCP server or calls MCP servers); (e) model choice (bring your own key or model, or several providers). 10 = 5, 9 = 4, 8 = 3, 7 = 2, 6 = 1 or 0 |
| Run controls | 20% | Starts at 10, minus 1 for each element not found: (a) event or webhook triggers and time schedules; (b) error handling (retries, error paths or error workflows); (c) a step that pauses a run until a person approves or responds; (d) per-run history or logs; (e) version history or environments |
| Integrations | 15% | 6, plus 1 each: (a) vendor-stated catalogue of 1,000+ apps or connectors; (b) generic HTTP request step; (c) code step (JavaScript, Python, C# or VB.NET); (d) build your own connector (SDK or builder) |
| Free and entry access | 10% | 10 = free plan/edition with no end date and public paid entry at or under $25 (or €25) a month; 8 = free plan/edition with paid entry above $25 or no public paid price; 6 = trial only with a public paid price; 4 = trial only or nothing, no public price |
| Pricing clarity | 10% | Starts at 10, minus 1 each: (a) one or more paid plans priced only through sales; (b) overage, pay-as-you-go or extra-credit charges beyond included usage; (c) AI steps or agent runs billed at a higher rate than other steps or from a separate usage pool; (d) promotional, time-limited or region-varying list prices; (e) a plan whose billing basis we could not find |
| Admin and data controls | 20% | Starts at 10, minus 1 for each element not found on any plan a business can buy: SSO (SAML, OIDC or Entra ID sign-in); SCIM; audit logs; role-based access; vendor statement that customer data or prompts aren't used to train AI models; a compliance certification or audit report (for example SOC 2 or ISO 27001) named on a vendor trust, security, compliance or help page |

## ai-coding-assistants
Status: approved (passed audit; live at /ai-coding-assistants/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Agent capability | 30% | Six jobs: inline completions, multi-file agent edits, runs terminal commands, cloud or background agents, pull request review, MCP or extensions. 10 = all six, minus 1 each missing (floor 5). |
| Surface coverage | 20% | Five surfaces: editor (own or extension), terminal CLI, web or browser app, desktop or mobile app outside the editor, chat-tool hand-off (Slack, Teams or Linear). 10 = all five, minus 1 each missing (floor 5). |
| Free and entry access | 15% | 10 = free plan with agent or assistant use plus a paid plan of $20/mo or less. 8 = one holds. 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, usage credits or usage billing on top of the plan, regional or unpublished prices, unstated billing basis. |
| Admin and data controls | 20% | From 10, minus 1 each missing: SSO, SCIM, audit logs, no training on business data by default, retention controls, a named compliance certification (floor 4). |

## ai-governance-tools
Status: approved (passed audit; live at /ai-governance-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Inventory and discovery | 20% | From 10, minus 1 each missing: central inventory of AI systems, agents covered, third-party or vendor AI covered, automated discovery or sync. |
| Risk workflow | 20% | From 10, minus 1 each missing: risk scoring or tiering, assessments, approval or review workflow, risk library or mapped controls. |
| Framework coverage | 20% | 10 = EU AI Act, NIST AI RMF and ISO/IEC 42001 all named, plus another named framework or a stated library count. 9 = the three only. Minus 1 for each of the three that is missing. |
| Monitoring and evidence | 20% | From 10, minus 1 each missing: production or runtime monitoring, alerts or incidents, automated evidence, audit trail or exportable report. |
| Integrations | 10% | 10 = 4 or more named integrations from allowed vendors on official pages. 8 = 1 to 3. 6 = none named. |
| Pricing transparency | 10% | 10 = a public plan price. 8 = published usage rates or partial public pricing. 6 = contact sales only. |

## ai-productivity-tools
Status: approved (passed audit; live at /ai-productivity-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| AI features | 30% | Meeting capture or notes, AI chat or search over your content, task or schedule automation, writing or email drafting, API or MCP access. 10 = all five, minus 1 each missing (floor 5). |
| Integrations | 15% | Allowed apps named on the vendor's page: 10 = six or more, 8 = three to five, 6 = two or fewer. |
| Free and entry access | 15% | 10 = free plan with AI features plus a paid plan of $12/user/mo or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, AI credits or add-ons on top, unclear or conflicting prices on the page, seat minimums on a listed plan or feature. |
| Admin and data controls | 25% | From 10, minus 1 each missing: SSO, SCIM, audit or activity logs, no-training statement, compliance certification (SOC 2, ISO 27001 or HIPAA), retention or residency controls (floor 4). |

## ai-tools
Status: approved (passed audit; live at /ai-tools/)
Source page type: tool

| Criterion | Weight | Literal scoring rule |
|---|---|---|
| Capability breadth | 30% | Count the jobs, out of six, that the vendor's own docs or pricing page list as part of the reviewed product's plans: (1) writing and chat, (2) cited research (web research with sources or a deep-research feature), (3) file and data analysis (upload or connect files and analyze them, spreadsheet or data analysis), (4) coding (a coding feature or agent included in the plans), (5) agents and automation (agents that take multi-step actions, scheduled tasks or automated workflows), (6) model hosting. A separate app the product's plans do not include is not counted. 10 = five or more jobs, 9 = four, 8 = three, 7 = two, 6 = one. |
| Free and entry access | 20% | 10 = free plan usable for the core job and paid entry at or under $10/mo. 8 = free plan usable for the core job and paid entry around $20 (or €20)/mo. 6 = free access only as a limited trial, or only through another paid subscription. 4 = no free option, paid entry at or under $25/mo. |
| Pricing clarity | 15% | Start at 10 and subtract 1 for each that applies: (a) a sales-only top tier (no public price), (b) usage credits or metered charges billed on top of the plan price, (c) promotional, time-limited or region-only prices, (d) a plan whose billing basis is not stated. Relative usage allowances on a fixed price ("4x more usage") are not a deduction, because the bill does not change. |
| Integrations | 15% | 6, plus 1 for each documented: (a) named connectors to third-party business apps, (b) MCP support, (c) a developer extension point (plugins, SDK, API, custom agents or code steps), (d) a catalogue the vendor says holds 100+ integrations or connectors. **Revision 2 clarification of (d):** credited only when the vendor states the count (for example "over 100", "400+", "2,000+", "over 950"). We do not count a marketplace page ourselves, because listings overlap across sections and change daily, so our own count would not be reproducible. This rule matches every (d) credit given in revision 1. It is applied to Cursor's marketplace (C138), which states no total. |
| Admin and data controls | 20% | Start at 10 and subtract 1 for each of six elements not found on any plan the vendor sells to businesses for this product: SSO, SCIM (revision 2, audit-2 R7: "SCIM documented for syncing users or groups from an identity provider"; Gemini Enterprise keeps the credit for SCIM group fetch from Entra ID and user and group autocomplete from Okta, C11b; Microsoft 365 Copilot stays "not found"), audit logs, no training on business data by default, retention controls (an admin or customer setting, or a custom retention period), and a compliance certification or attestation stated on the vendor's trust, security or data-protection page. **N/A rule**: an element that cannot apply to a product (for example no-training for a product where the vendor never receives customer content on any plan) is marked N/A and not deducted. The rule was checked for every tool and applied to none: every tool here processes customer content in a vendor-run cloud service on at least one plan. Hugging Face's earlier no-training waiver is withdrawn. **Revision 2 scope note on "no training":** credited when the vendor states that customer data its AI service handles is not used for training, even if the statement covers one AI surface of the product. This is how Hugging Face (Inference Providers, C144) and n8n (AI Assistant, C140) earn the element. The scope is recorded in each row so the call can be checked. |

## ai-tools-like-chatgpt
Status: approved (passed audit; live at /ai-tools-like-chatgpt/)
Source page type: tool

| Criterion | Weight | Literal scoring rule |
|---|---|---|
| ChatGPT jobs | 30% | Count the jobs, out of six, that the vendor's own pages document on any plan (free or paid): (1) **chat and writing**; (2) **web research**: answers grounded in live web search, or a deep-research report feature; (3) **file analysis**: upload a document such as a PDF and ask about it; (4) **data analysis**: the vendor documents analyzing spreadsheet or tabular files (CSV, XLSX, Google Sheets), for example summaries, calculations or charts; (5) **image input**: upload a photo or screenshot, or share a camera or screen, and ask about it; (6) **voice conversation**: speak and get spoken replies (dictation or voice-to-text input alone does not count). 10 = six, 9 = five, 8 = four, 7 = three, 6 = two or fewer. |
| Free and entry access | 20% | 10 = free plan usable for chat, and paid entry at or under $10/mo, or no paid plan at all (the whole product is free). 8 = free plan, and paid entry above $10 and up to $25/mo. 6 = free access only as a trial or through another paid subscription. 4 = no free option. |
| Pricing clarity | 15% | Start at 10, minus 1 each for: (a) a sales-only top tier, (b) usage credits or metered charges billed on top of a plan price, (c) promotional, time-limited, region-only or account-varying prices, (d) a plan whose billing basis is not stated. Included usage allowances on a fixed price are not a deduction. |
| Integrations | 15% | 6, plus 1 each for: (a) named connectors to third-party business apps, (b) MCP support documented for the assistant itself, (c) a developer extension point (plugins, custom skills or agents, SDK or API), (d) a catalogue the vendor says holds 100+ integrations or connectors (vendor-stated count only). An MCP feature documented only for the vendor's API counts under (c), not (b). |
| Admin and data controls | 20% | Start at 10, minus 1 for each of six elements not found on any plan a business can buy for this product: SSO, SCIM, audit logs, no training on customer data by default, retention controls (an admin or user setting that limits how long chats are kept, or a custom retention period), a compliance certification or attestation stated on a vendor trust, security, help or data-protection page. For a product with no business plan, the elements are checked on the plans the vendor does sell. N/A rule (element cannot apply) was checked and applied to no tool. |

## application-security-tools
Status: approved (passed audit; live at /application-security-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Scan coverage | 30% | SAST, SCA, secrets, DAST, IaC, container, API scanning. 10 = all seven, minus 1 each missing (floor 4). |
| Deployment options | 15% | 10 = managed cloud plus self-hosted or on-prem; 7 = one. |
| Free and entry access | 15% | 10 = free tier plus a published paid price; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published paid price, "up to" or "from" ranges instead of list prices, add-ons not priced. |
| Admin and compliance | 15% | SSO, audit logs, roles or teams. 10 = all three, minus 2 each missing (floor 4). |
| Remediation workflow | 10% | Automated fixes, pull request or IDE feedback, CI/CD integration. 10 = all three, minus 2 each missing (floor 4). |

## cloud-security-tools
Status: approved (passed audit; live at /cloud-security-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Security coverage | 30% | CSPM, workload threat detection (CWPP or CDR), CIEM, container and Kubernetes security, IaC scanning, vulnerability scanning. 10 = all six, minus 1 each not found. |
| Deployment options | 15% | Agentless scanning, runtime agent or sensor, self-hosted option. 10 = all three, 8 = two, 6 = one or none found. |
| Free and entry access | 15% | 10 = free tier or free trial plus a published price. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: no published entry price, sales-only top tier or quote-only, usage rates not published. |
| Admin and compliance | 25% | From 10, minus 1 each not found: compliance framework mapping, AWS + Azure + Google Cloud coverage, SSO, API or SIEM export, governance or remediation workflow (floor 4). |

## computer-security-software
Status: approved (passed audit; live at /computer-security-software/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Protection coverage | 25% | Anti-malware or next-gen AV, EDR, XDR or SIEM across sources, 24/7 managed detection (MDR), Windows + macOS + Linux agents. 10 = all five, minus 1 each not found. |
| Independent test evidence | 15% | Named third-party tests cited on vendor pages (MITRE ATT&CK Evaluations, AV-TEST, AV-Comparatives, SE Labs). 10 = two or more, 8 = one, 6 = none. |
| Deployment options | 15% | Vendor-hosted cloud console, self-hosted or on-prem console. 10 = both, 7 = one. |
| Free and entry access | 15% | Free tier or free trial; published entry price. 10 = both, 8 = one, 6 = neither. |
| Pricing clarity | 10% | From 10, minus 1 each: no published entry price, sales-only or unpriced top tier, seat minimum or cap on the entry plan, MDR price unpublished (only if MDR is offered). |
| Admin and compliance | 20% | From 10, minus 1 each not found: SSO, RBAC, API, SOC 2 report, ISO 27001 (floor 5). |

## crowdstrike-alternatives
Status: approved (passed audit; live at /crowdstrike-alternatives/)
Source page type: alternative

| Criterion | Weight | How it is scored |
|---|---|---|
| Protection coverage | 30% | NGAV, EDR, device control, host firewall management, threat hunting or MDR. 10 = all five, minus 1 each missing. |
| Platform coverage | 15% | Windows, macOS, Linux, mobile. 10 = all four, 8 = three, 6 = two or fewer or not listed. |
| Free and entry access | 15% | 10 = free tier or trial plus entry price of $10 or less per endpoint or user per month. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10: minus 2 no readable entry price, minus 1 sales-only top tier, minus 1 seat minimum. |
| Deployment and admin | 25% | Cloud console, on-prem console, 24/7 MDR option, automated response. 10 = all four, minus 1.5 each missing. |

## crowdstrike-vs-sentinelone
Status: approved (passed audit; live at /crowdstrike-vs-sentinelone/)
Source page type: compare

| Criterion | Weight | CrowdStrike | SentinelOne |
|---|---|---|---|
| Detection and response coverage | 25% | 9 | 9 |
| AI analyst | 15% | 9 | 9 |
| Deployment flexibility | 20% | 7 | 10 |
| Pricing transparency | 15% | 10 | 8 |
| Small-team buying | 15% | 10 | 6 |
| Data retention and recovery | 10% | 7 | 9 |

## cspm-tools
Status: approved (passed audit; live at /cspm-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Posture coverage | 30% | Misconfiguration checks, compliance framework mapping, attack path analysis, vulnerability scanning, Kubernetes posture, IaC scanning. 10 = all six, minus 1 each missing. |
| Cloud coverage | 20% | AWS, Azure and Google Cloud documented, plus another environment (on-prem, other clouds, SaaS). 10 = three plus another; 8 = three; 6 = two; 4 = one or not stated. |
| Deployment options | 10% | SaaS, self-hosted, open source. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier or free plan plus a published paid price. 8 = one holds; 6 = neither. A time-limited trial is not a free tier. |
| Pricing clarity | 10% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, bundle or minimum required on the entry plan. |
| Workflow and admin | 15% | Ticketing integration, SIEM or data export, SSO, automated remediation or workflow automation. From 10, minus 1 each missing (floor 6). |

## cyber-security-tools
Status: approved (passed audit; live at /cyber-security-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Core capability | 30% | Five elements: protection or prevention, detection or scanning, automated response or remediation, reporting or compliance mapping, documented API. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud, self-hosted, multi-tenant or MSP management. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier or free edition plus a paid plan at $10 per user or device a month or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only tier, no published entry price, annual-only billing, contract or seat minimum. |
| Admin and compliance | 25% | 5 plus 1 each documented: SSO, role-based access, audit logs, compliance reports or benchmarks, SOC 2 or ISO 27001 attestation (max 10). |

## cypress-vs-playwright
Status: approved (passed audit; live at /cypress-vs-playwright/)
Source page type: compare

| Criterion | Weight | Rule |
|---|---|---|
| Stability | 30% | Documented auto-wait/retrying assertions = 5; failure replay or trace viewer usable with no paid plan = 5 |
| Authoring speed | 20% | Recorder: GA 3, beta 1.5. AI/natural-language authoring: GA 2, beta 1. Languages: 4+ = 2, 1-2 = 1 (JS and TS count as one). Component testing: official framework support table = 3, documented without a table = 1.5 (max 10) |
| Browser coverage | 20% | Chromium, Firefox, WebKit: 3 each if documented as supported, 1.5 if marked experimental. Documented mobile device emulation = 1 |
| CI fit | 15% | Parallel workers on one machine with no service = 4; multi-machine split with no hosted service = 3 (with a free hosted account = 2); official Docker image = 3 |
| Price at scale | 15% | No paid plan needed for parallel runs at any volume = 10; free tier capped, paid from up to $100/month = 7; above = 4 |

Definitions (user rulings 2026-12-05, apply to every tool scored on this rubric):
- **Failure replay** means a step-by-step replay of the failed run (each command or action with its DOM or page state). A single failure snapshot, screenshots or a video recording do not count.
- **"No service"** in CI fit means no service of any kind, including a server you host yourself (for example Selenium Grid). "No hosted service" in the next rule means no vendor-hosted service; a self-hosted one is fine there.

## dast-tools
Status: approved (passed audit; live at /dast-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Scan coverage | 30% | Authenticated scanning, API spec import (OpenAPI or Postman), GraphQL testing, CI/CD integration, scheduled scans. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud, self-hosted, scanning of internal apps (on-prem engine, agent or VPN). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier or free edition plus a paid plan from $200/mo (or $2,400/yr) or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-ons not priced, ambiguous or conflicting figures. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit trail, two-factor login, data residency choice (floor 5). |

## devops-security-tools
Status: approved (passed audit; live at /devops-security-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Security coverage | 30% | Six checks: SAST, dependency scanning (SCA), secrets (scanning or managed delivery), IaC scanning, container image scanning, DAST or API testing. 10 = all six, minus 1 each missing (floor 5). |
| Pipeline fit | 15% | Runs in CI/CD, findings in pull or merge requests, CLI or pre-commit hook, IDE feedback. 10 = all four, minus 1 each missing (floor 6). |
| Deployment options | 10% | 10 = SaaS and self-hosted; 7 = one. |
| Free and entry access | 15% | 10 = permanent free tier plus a published paid price; 8 = one holds; 6 = neither. |
| Pricing clarity | 10% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on or security-tier price not published. |
| Admin and compliance | 20% | From 10, minus 1 each missing: SSO, RBAC, audit logs, SOC 2 or ISO 27001 stated, security policy enforcement (floor 5). |

## endpoint-security-software
Status: approved (passed audit; live at /endpoint-security-software/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Protection coverage | 30% | Next-gen antivirus, EDR, device control, host firewall management, threat hunting or MDR option. 10 = all five, minus 1 each missing. |
| Platform coverage | 15% | Windows, macOS, Linux, mobile (iOS or Android). 10 = all four, 8 = three, 6 = two or fewer or not listed. |
| Free and entry access | 15% | 10 = free tier or free trial plus a published entry price of $10 or less per endpoint or user per month. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10: minus 2 if no entry price is readable on the vendor page, minus 1 for a sales-only top tier, minus 1 for a seat minimum on direct purchase. |
| Deployment and admin | 25% | Cloud console, self-hosted or on-prem console, 24/7 managed (MDR) option, documented automated response. 10 = all four, minus 1.5 each missing. |

## free-ai-tools
Status: approved (passed audit; live at /free-ai-tools/)
Source page type: tool

| Criterion | Weight | Literal scoring rule |
|---|---|---|
| Free-plan features | 30% | Five checks, each documented by the vendor for the free plan or free edition. A feature documented with no plan restriction counts as available on the free plan. (a) **Agent or multi-step mode**: the vendor's own deep research, agent mode or AI agent workflow feature. (b) **Your own content**: upload files, work in your codebase, or host or connect your own data. (c) **Connections**: connectors, plugins, MCP, or an API. (d) **Models**: two or more named models available on the free plan (picked by the user or by the app), or a model you bring yourself. (e) **Client apps**: two or more client apps (web, desktop, mobile, editor extension, or an AI command-line tool in which you prompt the product's model or agent) (rev. 1 wording, audit-1 R1). A CLI that only manages the platform (accounts, repositories, files, workflows) is not an AI command-line tool. 10 = five, 9 = four, 8 = three, 7 = two, 6 = one or none. |
| Free allowance | 20% | 10 = the core AI feature has no vendor usage cap on the free plan (stated as unlimited, or it runs on your own hardware). 8 = capped, and at least one free allowance is published as a number. 6 = capped, and no free allowance is published as a number ("limited", "standard", capacity-based). |
| Access terms | 15% | Start at 10, minus 1 each for: (a) no documented way to use the core AI feature without an account; (b) a payment card documented as required to start; (c) ads documented on the free plan; (d) you supply the compute or the model yourself (no vendor-hosted free use, or no built-in model access). |
| Upgrade cost | 15% | Cheapest paid plan for one person, at the lowest monthly rate shown: 10 = $10 or less; 8 = above $10 and up to $25; 6 = above $25, or sales-only. Euro prices compared at face value. |
| Free-plan data controls | 20% | Start at 10, minus 1 for each element not found for free users: (a) no training on free-plan content by default (a vendor statement, or the data never reaches the vendor); (b) a training opt-out the user sets (met automatically if (a) holds); (c) a retention control on the free plan (temporary or incognito chats, history off, auto-delete, or pruning on your own server); (d) a free way to run it on your own hardware; (e) a compliance certification or attestation on a vendor trust, security, help or privacy page; (f) a business plan with SSO to move to. |

## jamf-review
Status: approved (passed audit; live at /jamf-review/)
Source page type: review

| Criterion | Weight | Rule | Jamf | Evidence |
|---|---|---|---|---|
| Platform coverage | 30% | 10 = Apple devices plus Windows or Android; 8 = 4+ Apple device families named; 6 = fewer | 8 | C3 |
| Deployment automation | 20% | 10 = docs cover ADE, app deployment, OS update enforcement, Declarative Device Management; minus 2 per missing | 10 | C22 |
| Security in the bundle | 20% | score the cheapest tier that includes the management product scored under Deployment automation; 2 pts each for endpoint/EDR, ZTNA, mobile threat defense, vulnerability management, content filtering; add-ons score 0 | 8 | C7 (Jamf for Mac: "Endpoint protection, vulnerability management and content filtering" + "Identity and access management, Zero Trust Network Access"; mobile threat defense only in Jamf for Mobile, C9) |
| Compliance evidence | 15% | 10 = SOC 2 Type 2 + ISO 27001 + FedRAMP; 8 = SOC 2 + ISO 27001; 5 = one; 2 = none | 8 | C12 (no "Type 2", StateRAMP not FedRAMP) |
| Price transparency | 15% | 10 = every plan priced publicly; minus 2 per unpriced product line | 8 | C6, C8, C10 (Jamf School unpriced) |

## langchain-alternatives
Status: approved (passed audit; live at /langchain-alternatives/)
Source page type: alternative

| Criterion | Weight | Scoring |
|---|---|---|
| Agent orchestration | 30% | Multi-agent, graph or workflow control, human-in-the-loop, durable or resumable state, MCP. 10 = all five, minus 1 each not found. |
| Language support | 15% | 10 = three or more languages, 8 = two, 6 = one. |
| RAG and data | 15% | 10 = first-party RAG plus data connectors or vector stores; 8 = one; 6 = neither found. |
| Observability and evals | 20% | 10 = first-party tracing and evals; 8 = one first-party; 6 = neither. |
| Pricing and licensing | 20% | From 10, minus 1 each: open source not stated on fetched pages, no free tier for a vendor platform, no published price for a paid plan. |

## mobile-security-software
Status: approved (passed audit; live at /mobile-security-software/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Threat coverage | 30% | Phishing, network (rogue Wi-Fi, MitM), device and OS (jailbreak/root), malicious or risky apps, vulnerability assessment. 10 = all five, minus 1 each missing. |
| Platform coverage | 15% | iOS, Android, ChromeOS or another OS. 10 = all three, 8 = iOS and Android, 6 = fewer or not stated. |
| Deployment and BYOD | 15% | Works with MDM/UEM, documented BYOD or personal-device support, an unmanaged (MAM) or on-prem option. 10 = all three, 8 = two, 6 = one or none. |
| Pricing clarity | 15% | Published price and a free trial. 10 = both, 8 = one, 6 = neither. |
| Admin and integration | 25% | From 10, minus 1 each missing: SIEM/XDR export, conditional or zero-trust access blocking, unified console with desktops, government or air-gapped option, compliance policy enforcement (floor 5). |

## network-security-tools
Status: approved (passed audit; live at /network-security-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Network protection coverage | 30% | Access policy or filtering rules, encrypted remote access (VPN or ZTNA), threat detection or prevention (IDS/IPS, inline inspection, DNS filtering or vulnerability scanning), segmentation, device posture checks. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Vendor-managed cloud, self-hosted (bare metal, VM or own servers), hardware appliance or cloud marketplace image. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier plus a paid entry plan at $10 per user a month or less, or $200 a year per instance or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10: minus 2 if no paid price is published, minus 1 for a sales-only top tier, minus 1 for conflicting figures on the pricing page. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, IdP user provisioning (SCIM or group sync), admin audit logs, traffic or flow logs, SOC 2 or ISO 27001 stated (floor 5). |

## open-source-llms
Status: approved (passed audit; live at /open-source-llms/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| License terms | 25% | 10 = Apache 2.0 or MIT. 8 = MIT-style with added conditions. 6 = custom license with use limits or required acceptance. |
| Capability evidence | 25% | One point each, from the model card: stated context of 128K or more (documented extension counts), image input, a thinking or reasoning mode. 10 = all three, 8 = two, 6 = one or none. |
| Size range and hardware fit | 20% | From 10, minus 1 each missing: 3+ sizes in the Ollama library, a size under 10B, a stated single-GPU or memory figure on the card or library page. |
| Local footprint | 15% | Smallest Ollama download: 10 = under 16GB, 8 = under 70GB, 6 = larger. |
| Availability | 15% | 10 = publisher weights on Hugging Face plus an Ollama library listing; 6 = only one. |

## penetration-testing-tools
Status: approved (passed audit; live at /penetration-testing-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Testing coverage | 30% | Web app testing, API testing, network and host discovery, vulnerability scanning with known-CVE checks, exploitation. 10 = all five, minus 1 each missing. |
| Automation | 15% | Headless/CLI or container runs, CI/CD or file-based pipeline config, an API. 10 = all three, 8 = two, 6 = one, 4 = none found. |
| Free and entry access | 20% | 10 = free edition plus a paid plan published at $5,000/yr or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published price for the entry paid edition. A tool with no paid edition scores 10. |
| Team and admin controls | 20% | From 10, minus 1 each missing: SSO, RBAC, audit trail, self-hosted option, compliance checks or reporting (floor 4). |

## playwright-review
Status: approved (passed audit; live at /playwright-review/)
Source page type: review

| Criterion | Weight | Score | Rule applied | Evidence |
|---|---|---|---|---|
| Stability | 30% | 10 | auto-wait 5; Trace Viewer free 5 | P4, P6 |
| Authoring speed | 20% | 8.5 | codegen GA 3; Test Agents no beta notice 2; 4 languages 2; CT without table 1.5 | P7, P8, P3, P9 |
| Browser coverage | 20% | 10 | Chromium, Firefox, WebKit 3 each; emulation 1 | P2, P10 |
| CI fit | 15% | 10 | workers 4; sharding 3; Docker 3 | P5, P11 |
| Price at scale | 15% | 10 | no paid plan listed | P5, P12 |

## postgresql-review
Status: approved (passed audit; live at /postgresql-review/)
Source page type: review

| Criterion | Weight | Literal rule | Evidence | Score |
|---|---|---|---|---|
| Data model and SQL features | 30% | 2 pts each documented: JSON/JSONB, full-text search, table partitioning, Serializable isolation, geometry types | C4 (all 5) | 10 |
| Reliability and recovery | 20% | 2 pts each documented: WAL, synchronous replication, logical replication, PITR, active standbys | C5 (all 5) | 10 |
| Extensibility | 20% | 2 pts each documented: custom types, procedural languages, foreign data wrappers, extensions, custom table storage | C6 (all 5) | 10 |
| Operations and upgrades | 15% | 2 pts each documented: 5-year support, at-least-quarterly minor releases, in-place major upgrade tool, minor-release storage compatibility, built-in connection pooler | C8, C9, C11, C12 (4 of 5; no pooler listed in docs checked) | 8 |
| Cost and licensing | 15% | 5 pts $0 license fee, 5 pts permissive license | C2, C3 | 10 |

## siem-tools
Status: approved (passed audit; live at /siem-tools/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Detection and response | 30% | Built-in detection rules, behavior analytics (UEBA or anomaly detection), threat intelligence, SOAR or automated playbooks, AI assistant. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud (SaaS), self-hosted (on-prem or your own VMs), hybrid or hardware appliance. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free edition or free ingest allowance plus a published entry price. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: no published entry price, sales-only top tier, usage or ingest rates not published, entry plan sold only on annual or custom terms. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, retention controls, compliance reporting or framework mapping, SOC 2 or similar attestation (floor 4). |

## vector-databases
Status: approved (passed audit; live at /vector-databases/)
Source page type: tool

| Criterion | Weight | How it is scored |
|---|---|---|
| Search features | 30% | Hybrid dense plus keyword or sparse search, metadata filtering, tenant partitions, server-side reranking or re-scoring, built-in embedding. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | Managed cloud, self-hosted, deployment in your own cloud account (BYOC or hybrid). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free tier plus a paid plan from $50/mo or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, monthly minimum on the entry paid plan. |
| Admin and data controls | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, customer-managed keys, private networking, SOC 2 (floor 4). |

## vs-code-review
Status: approved (passed audit; live at /vs-code-review/)
Source page type: review

| Criterion | Weight | Rule |
|---|---|---|
| Extensibility | 30% | public marketplace 4; extension security model: signing 1.5, permission scoping or sandboxing 1.5 (0 if extensions run with full editor permissions); admin allow-list or private marketplace 3 |
| Language support | 20% | built-in languages 4; marketplace language extensions 3; built-in debugger 3 |
| Platform reach | 20% | Windows, macOS, Linux 2 each; browser version 2 (1 if terminal or debugger missing); remote development 2 |
| AI features | 15% | agents 3; MCP 2; BYOK or local models 2; free AI tier with numeric allowance 3 (no number 1.5) |
| Price at scale | 15% | free for commercial use 10; paid per seat 5. Paid AI excluded |

## load-testing-tools
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Load testing capability | 30% | Six named elements: test scripts as code, HTTP plus at least one more protocol (WebSocket, gRPC or similar), pass/fail thresholds, distributed or cloud execution, browser-level tests, results export to a dashboard or standard format. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Run locally or self-hosted, managed cloud runs, and an official CI integration (action, plugin or documented pipeline step). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free or open-source edition plus a paid plan at or below $100/month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, role-based access, audit logs, data retention controls, SOC 2 or ISO 27001 (floor 4). N/A rule: a project with no hosted service scores the floor and the page says why. |

## password-managers
Status: approved (user, 2026-12-05)
Ruling (user, 2026-12-05): past breaches are not scored. No penalty for a confirmed vault-data breach; the page states breach facts in the cons with sources.
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Security evidence | 25% | Open source code, zero-knowledge or local-only encryption, independent certification (SOC 2, ISO 27001 or a published third-party audit). 10 = three, 8 = two, 6 = one, 4 = none found. |
| Admin and identity | 25% | SSO, directory provisioning (SCIM or directory connector), roles or policies, audit or event logs. 10 = four, minus 2 each missing, floor 2. |
| Deployment and data control | 15% | 10 = self-hosted or local vault for any customer, 8 = self-hosting on some plans or sizes, 6 = vendor cloud only. |
| Free and entry access | 15% | 10 = free plan plus a paid plan under $4/user/month, or fully free; 8 = one holds; 6 = neither. |
| Pricing clarity | 20% | From 10: minus 2 if paid prices are not in static page text, minus 1 sales-only top tier, minus 1 user minimum. |

## android-emulators
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Emulation capability | 30% | Six elements: Google Play or APK install, hardware acceleration (Hyper-V, KVM, HAXM or Apple silicon), multiple instances, configurable device profiles (screen size and Android version), ADB access, sensor simulation (GPS, camera or rotation). 10, minus 1 each not documented, floor 5. |
| Host platforms | 15% | Windows, macOS, Linux or cloud browser. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free edition plus a paid plan at or below $10/month, or fully free; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Security and maintenance | 25% | From 10, minus 1 each missing: Android 13 or later image, a release in the last 6 months, a privacy policy that states what the emulator collects, free edition without ads, a business or team licence, an official signed download (floor 4). |

## terminal-emulators
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Terminal capability | 30% | Six elements: GPU rendering, splits or panes, tabs, true color and font ligatures, config file, shell integration (command marks or blocks). 10, minus 1 each not documented, floor 5. |
| Host platforms | 15% | Windows, macOS, Linux. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free for commercial use with core features, or a free tier plus a paid plan at or below $15/user/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Privacy and security | 25% | From 10, minus 1 each missing: open source code, usable with no account, telemetry off or opt-out documented, signed releases, secure keyboard entry or paste protection, team admin controls (SSO or policy) where a paid team plan exists, else not deducted (floor 4). |

## app-development-software
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Build capability | 30% | Seven elements: iOS target, Android target, web or desktop target, hot reload, visual UI preview or designer, debugger, emulator or simulator integration. 10, minus 1 each not documented, floor 5. |
| Developer platforms | 15% | Develops on Windows, macOS, Linux. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free for commercial use, or a free tier plus a paid plan at or below $50/user/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Maintenance and support | 25% | From 10, minus 1 each missing: release in the last 6 months, published release or LTS schedule, official package or plugin registry, official getting-started tutorials, paid or enterprise support option, published security or vulnerability reporting policy (floor 4). |

## no-code-app-builders
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Builder capability | 30% | Seven elements: visual drag-and-drop UI, built-in database, external data connectors (spreadsheet, SQL or REST API), workflows or logic, user login with roles, native mobile publishing to app stores, AI app generation. 10, minus 1 each not documented, floor 5. |
| Deployment options | 15% | Web app, native iOS/Android app, custom domain or code export or self-hosting. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier plus a paid plan at or below $30/month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. usage units (workload, rows, runs) priced without a published rate count as "usage rates not published". |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, roles for app editors, audit logs, version history or rollback, SOC 2 or ISO 27001, GDPR DPA (floor 4). |

## git-clients
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Git capability | 30% | Seven elements: visual commit graph, interactive rebase, merge conflict editor, line or hunk staging, stash management, submodule or LFS support, pull request view for a hosting service. 10, minus 1 each not documented, floor 5. |
| Host platforms | 15% | Windows, macOS, Linux. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free for commercial use, or a free tier plus a paid plan at or below $10/user/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Security and admin | 25% | From 10, minus 1 each missing: SSH key support, commit signing (GPG or SSH), OS credential manager or keychain support, OAuth sign-in to a hosting service, team licence management, release in the last 6 months (floor 4). |

## api-testing-tools
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Testing capability | 30% | Seven elements: request collections, scripted assertions, environments and variables, CLI runner for CI, mock servers, OpenAPI or schema validation, a protocol beyond REST (GraphQL, gRPC or WebSocket). 10, minus 1 each not documented, floor 5. |
| Deployment options | 15% | Desktop app, cloud or web workspace, local-only or self-hosted storage. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or open-source edition plus a paid plan at or below $15/user/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, roles, audit logs, secrets vault or secret scanning, SOC 2 or ISO 27001 (floor 5). N/A rule: a library or tool with no hosted service or paid team plan scores the floor; research.md says why. |

## visual-testing-tools
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Visual testing capability | 30% | Seven elements: perceptual or AI diff beyond raw pixels, baseline review with approve/reject, cross-browser rendering, responsive viewport sets, ignore regions or masking, component (Storybook) testing, pull request status checks. 10, minus 1 each not documented, floor 5. |
| Deployment options | 15% | Managed cloud, local or self-hosted run, official CI integration. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or open-source edition plus a paid plan at or below $150/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. screenshot or snapshot overage rates count as usage rates. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, roles, audit logs, data retention controls, SOC 2 or ISO 27001 (floor 5). Same N/A rule as api-testing-tools. |

## mobile-testing-tools
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Mobile testing capability | 30% | Seven elements: Android, iOS, real devices, emulators or simulators, one test script across both platforms, recorder or element inspector, parallel runs. 10, minus 1 each not documented, floor 5. |
| Deployment options | 15% | Local run, managed real-device cloud, official CI integration. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or open-source edition plus a paid plan at or below $100/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. per-device-minute rates count as usage rates. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, roles, audit logs, data retention or device wipe controls, SOC 2 or ISO 27001 (floor 5). Same N/A rule as api-testing-tools. |

## testing-tools-for-python
Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Test capability | 30% | Seven elements: fixtures or setup/teardown, parametrized tests, plugin system, parallel execution, readable failure output (assertion introspection or diffs), async test support, JUnit XML or similar report output. 10, minus 1 each not documented (built in or by an official plugin), floor 5. |
| Python support | 15% | Supports the newest CPython release, supports PyPy, installs from PyPI. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free and open source for commercial use, or a free tier plus a paid plan at or below $50/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Maintenance and ecosystem | 25% | From 10, minus 1 each missing: release in the last 6 months, OSI-approved licence, official docs site, documented integration with pytest or the IDE test runners in VS Code and PyCharm, changelog, 50 or more third-party plugins or a documented extension API (floor 4). |

## container-tools
Status: approved (user, 2026-12-05; written for /docker-alternatives/)
Source page type: alternatives (house template)
| Criterion | Weight | How it is scored |
|---|---|---|
| Container workflow | 30% | OCI image builds, a Docker-compatible CLI or API, Compose file support, a local Kubernetes cluster, rootless or daemonless mode, a desktop GUI. 10 = all six, minus 1 each missing (floor 5). |
| Platform support | 15% | Windows, macOS on Apple silicon, Linux. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free for commercial use at any company size. 8 = a free tier for individuals or small companies plus a paid plan at or below $10 per user per month. 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, annual-only or minimum terms on the entry plan. A tool with no paid plan scores 10. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, centrally locked settings, registry or image allow-lists, audit logs, signed releases or SBOMs, SOC 2 or ISO 27001 (floor 4). |

## bluestacks-alternatives
Status: approved (user, 2026-12-05; written for /bluestacks-alternatives/)
Source page type: alternatives (custom: consumer and developer tools, so no SSO-style admin criterion)
| Criterion | Weight | How it is scored |
|---|---|---|
| Android compatibility | 30% | Android 13 or later image, Google Play Store built in, ARM apps on x86 PCs (translation) or native ARM, multi-instance, keyboard and gamepad mapping, ADB access. 10 = all six, minus 1 each missing (floor 5). |
| Platform support | 15% | Windows, macOS on Apple silicon, Linux. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free version with no time limit plus an ad-free option at or below $5 per month. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, annual-only or minimum terms on the entry plan, paid features not listed. A tool with no paid plan scores 10. |
| Safety and upkeep | 25% | From 10, minus 1 each missing: published privacy policy, installer from the vendor's own site, ad-free mode, documented support for Windows Hyper-V or virtualization-based security, release notes dated within the last 6 months (floor 5). |

## api-clients
Status: approved (user, 2026-12-05; written for /postman-alternatives/)
Source page type: alternatives (house template)
| Criterion | Weight | How it is scored |
|---|---|---|
| API client features | 30% | GraphQL, gRPC, WebSocket, environments and variables, scripted tests or assertions, a CLI runner for CI, OpenAPI import. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Desktop app, web app, local-only storage (no account needed, or collections stored as files in Git). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier plus a paid team plan at or below $15 per user per month. 8 = one holds; 6 = neither. Trials don't count. A tool free for commercial use with no paid plan scores 10. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, annual-only or minimum terms on the entry plan. A tool with no paid plan scores 10. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, SCIM or user provisioning, RBAC, audit logs, encrypted secret storage, SOC 2 or ISO 27001 (floor 4). |

## observability-tools
Status: approved (user, 2026-12-05; written for /datadog-alternatives/)
Source page type: alternatives (house template, entry-access rule from siem-tools)
| Criterion | Weight | How it is scored |
|---|---|---|
| Observability coverage | 30% | Infrastructure metrics, log management, distributed tracing (APM), real user monitoring, synthetic monitoring, native OpenTelemetry ingest. 10 = all six, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud (SaaS), self-hosted, deployment in your own cloud account (BYOC). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free ingest allowance plus a published entry price. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or ingest rates not published, entry plan sold only on annual or custom terms. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, data retention controls, sensitive-data scrubbing or redaction, SOC 2 or ISO 27001 (floor 4). |

## ci-cd-tools
Status: approved (user, 2026-12-05; written for /jenkins-alternatives/)
Source page type: alternatives (house template)
| Criterion | Weight | How it is scored |
|---|---|---|
| Pipeline features | 30% | Pipelines as code (YAML or DSL), parallel and matrix jobs, dependency caching, container-based jobs, deployment environments with approvals, built-in secrets management, reusable templates or shared libraries. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted server, self-hosted runners or agents connected to the managed service. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free edition plus a paid plan at or below $20 per user per month. 8 = one holds; 6 = neither. Trials don't count. A tool free for commercial use with no paid plan scores 10. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, build-minute or usage rates not published, annual-only or minimum terms on the entry plan. A tool with no paid plan scores 10. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, OIDC or short-lived cloud credentials, build provenance or signed artifacts, SOC 2 or ISO 27001 (floor 4). |

## bi-tools
Status: approved (user, 2026-12-05; written for /tableau-alternatives/)
Source page type: alternatives (house template)
| Criterion | Weight | How it is scored |
|---|---|---|
| Analytics features | 30% | Interactive dashboards, a semantic layer or governed metrics, natural-language or AI questions, embedded analytics, scheduled reports or alerts, live connections to cloud warehouses. 10 = all six, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted server, desktop authoring app. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free edition plus a paid plan at or below $15 per user per month. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or capacity rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, row-level security, audit logs, usage monitoring, SOC 2 or ISO 27001 (floor 4). |

## itsm-tools
Status: approved (user, 2026-12-05; written for /servicenow-alternatives/)
Source page type: alternatives (house template)
| Criterion | Weight | How it is scored |
|---|---|---|
| Service management | 30% | Incident management, problem management, change management with approvals, a service catalog with self-service portal, SLA management, asset management or CMDB, knowledge base. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted (on-premises), dedicated or private cloud instance. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free edition plus a paid plan at or below $30 per agent per month. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on or asset rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, data residency options, sandbox or test instance, SOC 2 or ISO 27001 (floor 4). |

## docs-and-wiki-tools
Status: approved (user, 2026-12-05; written for /notion-alternatives/ and /confluence-alternatives/)
Source page type: alternatives (house template)
| Criterion | Weight | How it is scored |
|---|---|---|
| Docs and knowledge features | 30% | Nested pages, real-time co-editing, databases or structured tables, full-text search across the workspace, version history, an AI search or writing assistant. 10 = all six, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted, offline or local-first apps. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier plus a paid plan at or below $10 per user per month. 8 = one holds; 6 = neither. Trials don't count. A tool free for commercial use with no paid plan scores 10. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, AI or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid plan scores 10. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO (SAML), SCIM provisioning, page-level permissions, audit logs, data residency or export controls, SOC 2 or ISO 27001 (floor 4). |

## project-management-tools
Status: approved (user, 2026-12-05; written for /jira-alternatives/)
Source page type: alternatives (house template)
| Criterion | Weight | How it is scored |
|---|---|---|
| Work tracking | 30% | Custom fields and workflows, Kanban and Scrum boards, sprints or cycles, roadmaps or timelines, burndown or velocity reports, Git integration that links commits or pull requests, automation rules. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted, open-source edition. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier plus a paid plan at or below $10 per user per month. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, SCIM provisioning, RBAC or project permissions, audit logs, data residency options, SOC 2 or ISO 27001 (floor 4). |

## online-whiteboard-tools
Status: approved (user, 2026-12-06; tightened for /miro-vs-mural/)
Source page type: compare (house template, free-plan and monthly-billing rules)
| Criterion | Weight | Rule |
|---|---|---|
| Whiteboard capability | 30% | Six named elements: template library, real-time co-editing with comments, facilitation tools (timer and voting), diagramming shapes and connectors, export to PDF or image, an app or embed for a video meeting tool. Each element counts only if the free plan includes it: 10, minus 1 for each element missing from the free plan, floor 5. |
| Deployment options | 15% | Web app, desktop apps, and a data residency choice. 10 = all three, with data residency on a self-serve (non-Enterprise) plan; 9 = all three, data residency on Enterprise only; 8 = two; 6 = one. |
| Free and entry access | 15% | 10 = a free tier plus a paid plan at or below $10 per user per month on monthly billing; 8 = one holds (a plan at or below $10 only on yearly billing counts as not holding); 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SAML SSO, SCIM, audit logs, guest and sharing controls, SOC 2 Type 2, ISO 27001 (floor 4). |

## data-integration-tools
Status: approved (user, 2026-12-06; written for C:/Program Files/Git/airbyte-vs-fivetran/)
Source page type: compare (house template)
| Criterion | Weight | Rule |
|---|---|---|
| Integration capability | 30% | Six named elements: 300+ prebuilt connectors, a custom connector builder or SDK, incremental sync or CDC, schema change handling, transformations (built in or dbt), reverse ETL or activation. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Managed cloud, self-hosted, and a hybrid or customer-VPC data plane. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free open-source edition plus a published paid entry price at or below $100/month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, data residency choice, SOC 2 Type 2, ISO 27001 (floor 4). |

## data-warehouses
Status: approved (user, 2026-12-06; written for C:/Program Files/Git/bigquery-vs-snowflake/)
Source page type: compare (house template)
| Criterion | Weight | Rule |
|---|---|---|
| Warehouse capability | 30% | Six named elements: standard SQL, separate storage and compute scaling, semi-structured data (JSON), streaming ingestion, built-in ML or AI functions, data sharing across accounts. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Runs on more than one cloud provider, a choice of regions, and a serverless or auto-suspend compute option. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = an ongoing free tier (not a trial) plus pay-as-you-go with no minimum; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, compute or storage rates not published, credit or slot conversions not published, minimum commitments on the entry option. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, customer-managed keys, SOC 2 Type 2, ISO 27001 (floor 4). |

## remote-desktop-software
Status: approved (user, 2026-12-06; written for C:/Program Files/Git/anydesk-vs-teamviewer/)
Source page type: compare (house template)
| Criterion | Weight | Rule |
|---|---|---|
| Remote access capability | 30% | Six named elements: unattended access, file transfer, session recording, multi-monitor support, mobile device support, remote reboot and reconnect. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Cloud-brokered service, on-premises or self-hosted option, and custom-branded clients. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free personal tier plus a paid business plan at or below $30/month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, two-factor authentication enforcement, role-based permissions, audit or session logs, SOC 2 or ISO 27001 (floor 4). |

## incident-management-tools
Status: approved (user, 2026-12-06; written for /pagerduty-alternatives/)
Source page type: alternatives (house template)
| Criterion | Weight | How it is scored |
|---|---|---|
| Incident response features | 30% | On-call schedules with rotations and overrides, escalation policies, alerting by phone, SMS and push, alert grouping or noise reduction, incident roles and timelines, status pages, postmortems. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted, native mobile apps (iOS and Android). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free edition plus a paid plan at or below $25 per user per month. 8 = one holds; 6 = neither. Trials don't count. A tool free for commercial use with no paid plan scores 10. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on or usage rates not published, annual-only or minimum terms on the entry plan. A tool with no paid plan scores 10. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, SCIM provisioning, RBAC or team permissions, audit logs, data residency options, SOC 2 or ISO 27001 (floor 4). |

## test-automation-platforms
Status: approved (user, 2026-12-06; written for C:/Program Files/Git/katalon-review/)
Source page type: compare (house template)
| Criterion | Weight | Rule |
|---|---|---|
| Test automation coverage | 30% | Six named elements: web UI tests, API tests, mobile app tests, desktop app tests, a recorder or low-code authoring, AI-assisted test creation or self-healing locators. 10, minus 1 for each not documented, floor 5. |
| Deployment and execution | 15% | Local execution, a managed cloud run grid or platform, and documented CI/CD integration. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free edition plus a published paid plan at or below $100 per user per month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on or usage rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, data residency or on-premises option, SOC 2 Type 2, ISO 27001 (floor 4). |

## data-transformation-tools
Status: approved (user, 2026-12-06; written for C:/Program Files/Git/dbt-review/)
Source page type: compare (house template)
| Criterion | Weight | Rule |
|---|---|---|
| Transformation capability | 30% | Six named elements: SQL-based models, version control integration, automated tests on data, generated documentation and lineage, incremental models, a semantic or metrics layer. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Free open-source core you run yourself, a managed cloud service, and support for more than one warehouse or data platform. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or open-source edition plus a published paid plan at or below $100 per user per month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or run rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, data residency choice, SOC 2 Type 2, ISO 27001 (floor 4). |

## team-chat-tools
Status: approved (user, 2026-12-06; written for C:/Program Files/Git/slack-review/)
Source page type: compare (house template)
| Criterion | Weight | Rule |
|---|---|---|
| Messaging capability | 30% | Six named elements: channels, threads, huddles or voice/video calls, message search across history, workflow automation, external or shared channels with other organizations. 10, minus 1 for each not documented, floor 5. |
| Deployment and apps | 15% | Web app, desktop apps, and mobile apps. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier plus a paid plan at or below $10 per user per month on monthly billing; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SAML SSO, SCIM, audit logs, data retention controls, enterprise key management or data residency, SOC 2 Type 2 or ISO 27001 (floor 4). |

## code-hosting-platforms
Status: approved (user, 2026-12-07, "Approve all 3"; written for /github-review/)
Source page type: review (house template)
| Criterion | Weight | Rule |
|---|---|---|
| Code hosting capability | 30% | Six named elements: Git repository hosting, pull or merge requests with code review, built-in CI/CD, issue tracking, package or container registry, code security scanning. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Managed cloud, self-hosted server, and a dedicated or data-residency cloud. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier with private repositories plus a paid plan at or below $5 per user per month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates (CI minutes, storage) not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, SCIM provisioning, audit logs, branch protection or required reviews, data residency, SOC 2 or ISO 27001 (floor 4). |

## rmm-tools
Status: approved (user, 2026-12-07, "Approve all 3"; written for /ninjaone-review/)
Source page type: review (house template)
| Criterion | Weight | Rule |
|---|---|---|
| Endpoint management capability | 30% | Six named elements: device monitoring and alerts, OS patching, third-party app patching, remote access, scripting or automation, software deployment. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Cloud console, Windows and macOS agents, Linux agent. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free edition plus a published paid price at or below $5 per device per month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, multi-factor authentication enforcement, role-based permissions, audit or activity logs, SOC 2 or ISO 27001 (floor 4). |

## desktop-virtualization-software
Status: approved (user, 2026-12-07, "Approve all 3"; written for /vmware-workstation-review/)
Source page type: review (house template)
| Criterion | Weight | Rule |
|---|---|---|
| Virtualization capability | 30% | Six named elements: snapshots, clones, virtual networking options, shared folders or drag and drop, 3D graphics acceleration, a command-line or API for automation. 10, minus 1 for each not documented, floor 5. |
| Platform support | 15% | Windows host, Linux host, macOS host. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free for personal use plus free or a paid licence at or below $200 for commercial use; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: commercial price not published, sales-only licensing, subscription-only or minimum terms, support contract required. |
| Security and management | 25% | From 10, minus 1 each missing: VM encryption, virtual TPM, Secure Boot for guests, restricted or managed VMs, documented security advisories (floor 4). |
## network-monitoring-tools
Status: approved (user, 2026-12-07)
| Criterion | Weight | How it is scored |
|---|---|---|
| Network monitoring | 30% | Auto-discovery and topology maps, SNMP polling, flow analysis (NetFlow, sFlow or IPFIX), configurable alert thresholds, device and interface dashboards, network configuration backup or change tracking, cloud or SD-WAN monitoring. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud (SaaS), self-hosted (on-premises), remote collectors or probes for distributed sites. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free edition plus a published entry price. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, per-device or per-sensor rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, data retention controls, multi-tenancy or site separation, SOC 2 or ISO 27001 (floor 4). |

## alert-management-tools
Status: approved (user, 2026-12-07)
| Criterion | Weight | How it is scored |
|---|---|---|
| Alert handling | 30% | Ingest from monitoring tools through integrations or a generic API or webhook, deduplication, grouping or correlation, routing rules, escalation policies with on-call schedules, notification over phone, SMS, push and email, maintenance windows or suppression. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted, mobile app for responders. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier plus a paid plan at or below $25 per user per month. 8 = one holds; 6 = neither. Trials don't count. A tool free for commercial use with no paid plan scores 10. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, phone or SMS notification rates not published, annual-only or minimum terms on the entry plan. A tool with no paid plan scores 10. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, SCIM provisioning, RBAC, audit logs, data residency options, SOC 2 or ISO 27001 (floor 4). |

## data-governance-tools
Status: approved (user, 2026-12-07)
| Criterion | Weight | How it is scored |
|---|---|---|
| Governance features | 30% | Data catalog with search, column-level lineage, a business glossary, sensitive-data classification, access policies or access request workflows, data quality checks or monitoring, ownership and stewardship workflows. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted, open-source edition. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free open-source edition plus a published entry price. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or connector rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, SCIM provisioning, private networking or data residency options, SOC 2 or ISO 27001 (floor 4). |

## it-asset-management-tools
Status: approved (user, 2026-12-08; for /it-asset-management-software/)
| Criterion | Weight | How it is scored |
|---|---|---|
| Asset management | 30% | Agent-based and agentless discovery, hardware and software inventory, software license management, asset lifecycle tracking (procurement to disposal), a CMDB or relationship mapping, contract and warranty tracking, integration with a service desk. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted (on-premises), open-source edition. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free edition plus a published entry price. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, per-asset or per-node rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, data residency options, API access, SOC 2 or ISO 27001 (floor 4). |

## data-replication-tools
Status: approved (user, 2026-12-08; for /data-replication-software/)
| Criterion | Weight | How it is scored |
|---|---|---|
| Replication features | 30% | Log-based change data capture, initial full load or snapshot, continuous low-latency streaming, schema change handling, support for 10+ source databases, delivery to warehouses and to other databases, monitoring with lag alerts. 10 = all seven, minus 1 each missing (floor 5). |
| Deployment options | 15% | Managed cloud, self-hosted, hybrid (managed control plane with data processed in your own cloud or network). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free open-source edition plus a published entry price. 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates (rows, GB or compute) not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, encryption in transit with private networking (VPC peering, PrivateLink or SSH tunnel), data residency choice, SOC 2 or ISO 27001 (floor 4). |
