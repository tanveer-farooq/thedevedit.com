# Plan: ai-governance-tools (scout, 2026-11-15)

Rubric order for SCORE BREAKDOWN: Inventory · Risk workflow · Frameworks · Monitoring and evidence · Integrations · Pricing transparency

| # | id | Name | Initial | Best-for tag | Score breakdown line |
|---|---|---|---|---|---|
| 1 | credo-ai | Credo AI | Cr | Best overall | Inventory 10 · Risk workflow 10 · Frameworks 10 · Monitoring and evidence 10 · Integrations 10 · Pricing transparency 6 |
| 2 | onetrust | OneTrust AI Governance | OT | Best for runtime monitoring | Inventory 10 · Risk workflow 10 · Frameworks 9 · Monitoring and evidence 10 · Integrations 10 · Pricing transparency 6 |
| 3 | saidot | Saidot | Sa | Best risk and control library | Inventory 10 · Risk workflow 10 · Frameworks 10 · Monitoring and evidence 9 · Integrations 10 · Pricing transparency 6 |
| 4 | microsoft-purview | Microsoft Purview | MP | Best for Microsoft 365 shops | Inventory 9 · Risk workflow 8 · Frameworks 10 · Monitoring and evidence 10 · Integrations 10 · Pricing transparency 8 |
| 5 | trustible | Trustible | Tr | Best for use-case intake | Inventory 9 · Risk workflow 10 · Frameworks 9 · Monitoring and evidence 10 · Integrations 6 · Pricing transparency 6 |
| 6 | holistic-ai | Holistic AI | HA | Best for shadow AI discovery | Inventory 9 · Risk workflow 10 · Frameworks 9 · Monitoring and evidence 9 · Integrations 8 · Pricing transparency 6 |
| 7 | optro | Optro AI Governance | Op | Best for GRC teams | Inventory 9 · Risk workflow 10 · Frameworks 10 · Monitoring and evidence 9 · Integrations 6 · Pricing transparency 6 |

## Claim IDs per review (see research.md claim table)
- Credo AI: C1-C11. INTEGRATIONS: name only AWS, Azure, Azure AI Foundry, LangChain, CrewAI, ServiceNow, Jira, Slack (never Databricks, Snowflake or GitHub). CON: no public pricing.
- OneTrust: C12-C21. INTEGRATIONS: Amazon Bedrock, Microsoft AI Foundry, Google Vertex, Jira, Palo Alto Networks (never Databricks). CON: no framework named beyond the three.
- Saidot: C22-C34. INTEGRATIONS: Microsoft Foundry, Azure, Amazon Bedrock, Slack, Jira (never Snowflake). Feature: MCP servers (C26), Library (C28). CON: evidence attached by hand (C32).
- Microsoft Purview: C35-C46 (incl. C43b). INTEGRATIONS: Microsoft Foundry, Copilot Studio, ChatGPT Enterprise, Anthropic Claude (Enterprise), Salesforce, Zoom. CONS: AI templates are premium (C46); no approval workflow documented.
- Trustible: C47-C52b. INTEGRATIONS: none named, so leave the field out or say it connects during onboarding (do not invent). CON: /pricing 404, no automated discovery found.
- Holistic AI: C53-C60. INTEGRATIONS: AWS and Azure only, plus "20+ integrations" (never GitHub or Databricks). CON: no alerts named; no pricing.
- Optro: C61-C70. Mention "formerly FairNow" (C70: fairnow.ai redirects to the Optro page). INTEGRATIONS: none named, so leave the field out. CON: no alerts named; no prices.

## Group split
- A: #1 Credo AI, #2 OneTrust AI Governance, #3 Saidot
- B: #4 Microsoft Purview, #5 Trustible
- C: #6 Holistic AI, #7 Optro AI Governance

Notes for writers: every quote must be re-matched by source-check.mjs. Several snippets came through a summarising fetcher, so re-fetch any snippet you lean on. Pricing is "Contact sales" for all but Purview.
