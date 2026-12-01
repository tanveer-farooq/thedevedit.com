# Restyle log: /ai-tools/ to the 2026-11-15 tools layout (page-structures.md section 1)

| Item | Change | Source row |
|---|---|---|
| Backup | Copied final.md to final-pre-restyle.md before any edit | none |
| Frontmatter | word_count 3860 → 3863 (hand count of final.md as lint counts it). Added `canonical` (same URL the converter already built) and `restyle_log`. Structure note updated. Scores, ranks, last_updated and the byline unchanged | none |
| Byline | Kept "17 min read": lint derives it from the final.md count (3863 ÷ 225 ≈ 17). Rendered page is about 2,800 words because three sections no longer render (research.md gap 16a) | none |
| Dek | Rewritten: 49 words → 39 words, about 226 characters. Keeps the scope (work tools; not image, video or voice) and the ranking method (one editorial rubric from vendor docs and pricing, not hands-on tests) | old dek (audit-7) |
| Short answer | One 85-word paragraph → 2 paragraphs, 49 words, about 268 characters. #1 and why, then "Pick Microsoft 365 Copilot… or Cursor…" | C03 (Business $20), score sheet; C52 (policies cover prompts) |
| Quick pick, Microsoft 365 Copilot | Label "BEST FOR MICROSOFT 365 SHOPS" (28 characters) → "BEST FOR M365 SHOPS" (19). Why line 69 → 55 characters ("Works in Word, Excel and Teams under existing policies.") | C51, C52 |
| Quick picks, ChatGPT and Cursor | Unchanged: labels ≤ 20 characters, why lines 54 and 59 characters | none |
| Table note | Dropped "Scores are editorial scores from documentation review (rubric above)." The rubric no longer renders above, and the build adds the "How we score" line with the same docs-based wording | build-tools-page.mjs `howScore` |
| How we evaluated, Also considered, How to choose | Text and rubric table unchanged. Only the HTML comments note they no longer render | none |
| Reviews, all 7 | `## Tool` → `### Tool` (ai-agents model). Old WHO IT'S FOR / STANDOUT FEATURE / PRICING / LIMITATIONS and the SHOW MORE blocks replaced by the 1.6 shape: card lead, END OF CARD, image placeholder, optional overview, WHY WE PICKED IT, WHO IT'S FOR, STANDOUT FEATURES (3), INTEGRATIONS, PRICING, PROS (3), CONS (3), SCORE BREAKDOWN. Each review is 214 to 255 words below the card | per row below |
| Score breakdowns, all 7 | Added from `page-content.mjs` `tools[].scores`, same labels and numbers: ChatGPT 10/10/8/9/10, Claude 10/8/9/10/10, Gemini 10/10/7/9/10, Perplexity 9/8/9/10/10, Microsoft 365 Copilot 10/6/8/10/9, Cursor 6/10/8/9/10, Hugging Face 6/10/9/8/9. Weighted totals 9.55, 9.45, 9.40, 9.15, 8.70, 8.35, 8.15 round to the unchanged card scores | research.md score sheet (revision 2) |
| ChatGPT lead | New definition lead, 21 words / 122 characters | C01a, score sheet |
| ChatGPT fields | Why: full marks with Gemini, pricing 8 vs 7, Enterprise SCIM and retention. Features: Codex in Business, deep research on Free, scheduled tasks on Go and Plus. Pros: no training by default, SAML SSO and MFA from two seats, plugins with MCP. Cons: Go ads, audit logs and ISO/IEC 27001 not on Business, Plus no annual billing | C01, C01a, C02, C03, C04, C04a, C07, C146, C162 |
| ChatGPT integrations | Gmail, Google Drive, Slack, SharePoint, Outlook, Microsoft Teams, Salesforce | C154 |
| ChatGPT cuts | Pro $200/$500 tier detail and "for 2 or more users" wording dropped for the 30-word pricing cap | C03 |
| Claude lead | New: only tool here with full marks on breadth, integrations and admin (21 words / 139 characters) | score sheet |
| Claude fields | Why: published Enterprise price, 950+ MCP directory. Features: connector admin controls (Team), task hand-off (Pro), files and code on Free. Pros: certifications, HIPAA-ready configuration, connectors across surfaces. Cons: SCIM, audit logs and retention Enterprise-only; training opt-out on individual plans; Enterprise usage at API rates | C20, C20a, C21, C22, C133, C155, C163, C164 |
| Claude integrations | Slack, Google Drive, Gmail, Google Calendar, Linear, Microsoft 365 | C155 |
| Claude cuts | Ultra, Team Premium and Enterprise list prices moved out of PRICING (Enterprise price now in Why); "Projects, Artifacts" feature list dropped | C20, C21 |
| Gemini lead | Kept the "cheapest paid plan on this list" finding in definition form (22 words / 133 characters) | C10 |
| Gemini overview | Gemini Notebook rename kept as the one overview paragraph | C13, C10a |
| Gemini fields | Why: 10/10/10 set shared only with ChatGPT; pricing clarity 7, the list's lowest, with its three deductions. Features: Workflow Builder, custom MCP server, Workspace log events and auto-delete. Pros: OIDC or SAML 2.0 IdP, no training on Enterprise data, ISO 42001 / BSI C5 / FedRAMP High. Cons: three offers, VPC-SC and CMEK on Standard and Plus only, 300-seat cap | C10b, C11, C11b, C12, C12a, C12b, C12c, C131, C132, C165 |
| Gemini integrations | Microsoft 365, HubSpot, Jira, SharePoint, OneDrive, Confluence, ServiceNow | C10b, C156 |
| Gemini cuts | Free-plan feature list (still in FAQ 1), Gemini Enterprise $30 Standard/Plus price, Workspace "in Gmail, Docs, Meet, and more" | C10, C12 |
| Perplexity lead | Rewritten in definition form (23 words / 124 characters) | C60, C60a |
| Perplexity fields | Why: full integrations and admin marks, breadth 9 (no coding feature found), Enterprise SSO/SCIM/audit/file deletion. Features: Slack connector, Computer, custom MCP connectors. Pros: no training on enterprise data, SOC 2 Type 2, Slack connector plans. Cons: credits, Enterprise prices only in help center, Computer paid-only | C60a, C61, C62, C63, C64, C135, C166 |
| Perplexity integrations | Gmail, Outlook, Slack, Notion, Linear, Salesforce | C157 |
| Perplexity cuts | "Pick the model for each query" sentence and the yearly Max/Enterprise prices | C61 |
| Microsoft 365 Copilot lead | Rewritten in definition form (22 words / 139 characters) | C50, C51 |
| Microsoft 365 Copilot overview | App rename, now quoted from the overview page | C169 |
| Microsoft 365 Copilot fields | Why: full breadth and integrations ("over 100 prebuilt connectors", MCP federated connectors), entry access 6. Features: enterprise data protection, labels/retention/audit, Copilot Search with citations. Pros: Business Standard bundle, custom connectors, Entra ID sign-in. Cons: no Graph grounding without the add-on, Copilot Credits, no SCIM step found | C50, C52, C53, C54, C158, C169, C170 |
| Microsoft 365 Copilot integrations | Salesforce, ServiceNow, Jira, Confluence, Box, Dropbox, Google Drive, Workday | C158 |
| Microsoft 365 Copilot cuts | $18 promotional rate (still in How to choose), Business Premium $32 bundle, Copilot Code preview note, EU Data Boundary web-search caveat (cons capped at 3; no SCIM kept because it explains the admin score) | C50, C51, C52 |
| Cursor lead | Rewritten in definition form (22 words / 135 characters) | C112, C113 |
| Cursor fields | Why: highest-scoring coding tool reviewed, full free/admin marks, Plus undercuts GitHub Copilot Pro and Claude Pro, breadth one job. Features: Plan Mode, Privacy Mode on for teams, one extension hub. Pros: SOC 2 / ISO 27001 / ISO 42001, Teams SSO and chat retention, Premium 4x usage. Cons: Plus Grok-only, SCIM and audit logs Enterprise-only, third-party models billed by usage | C110, C111, C113, C114, C120, C136, C137, C159, C167 |
| Cursor integrations | GitLab, Azure DevOps, Bitbucket, Slack, Linear | C159 |
| Cursor cuts | Super and Ultra prices; the Agent quote (kept in FAQ 4); "Full write-up in our Cursor review [LINK PENDING]" (the quick pick keeps the same pending link) | C110, C112 |
| Hugging Face lead | Rewritten in definition form (21 words / 107 characters) | C40 |
| Hugging Face overview | HuggingChat sentence plus the open source LLMs pending link (the link sentence drops at build until the page is live) | C43 |
| Hugging Face fields | Why: full free/entry marks, one pricing deduction, breadth one job, no retention control (admin 9). Features: Inference Endpoints, Inference Providers serverless API, ZeroGPU. Pros: SOC2 Type 2 and GDPR, Team SSO/audit/regions, no training data stored for Inference Providers. Cons: T4 Space $288/month, SCIM Enterprise-only, non-developers | C40, C41, C42, C144, C168 |
| Hugging Face integrations | spaCy, Keras, fastai, Flair (Hub libraries); AWS, Azure, Google Cloud (Inference Endpoints). Library and cloud integrations, because Hugging Face names no business-app connectors (C145) | C160, C161 |
| Excluded-vendor check | Every integration name checked against all 305 rows; names of excluded vendors on source pages (GitHub, Adobe, JetBrains, Snowflake, Databricks, Oracle) left out. No allowed exception was needed for integrations | research.md "Restyle 2026-11-15" table |
| FAQ 4 | Cut "Cursor's Plan Mode still waits for your approval before it writes code." to fit the 60-word cap (67 → 55); Plan Mode now sits in Cursor's Standout features | C113 |
| FAQ 5 | Merged the "close on our rubric" and "same business price" sentences so the answer is 3 sentences, including the pending-link sentence (was 4); 56 words | C03, C21, score sheet |
| Wording | No "tested" claims, no em dashes, house byline kept, 7 tools | none |
