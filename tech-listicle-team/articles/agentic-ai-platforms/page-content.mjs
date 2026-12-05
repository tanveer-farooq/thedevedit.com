// Generated from agentic-ai-platforms/final.md by final-to-content.mjs. Edit final.md, not this file.
export default {
 "cat": "ai",
 "crumb": "Best agentic AI platforms",
 "updated": "UPDATED NOV 14, 2026",
 "h1": "The 7 best agentic AI platforms",
 "h1Muted": "for 2026",
 "dek": "These are the 7 best agentic AI platforms in 2026 for developers and IT teams who build their own AI agents: three cloud platforms, three open-source frameworks and a low-code builder, scored from vendor docs.",
 "meta": "15 min read · 7 tools reviewed · prices checked Nov 14, 2026",
 "seo": {
  "title": "Best agentic AI platforms | TheDevEdit",
  "description": "The 7 best agentic AI platforms for 2026, from Microsoft Foundry to LangChain, scored on building blocks, governance and cost. Prices checked Nov 14, 2026.",
  "canonical": "https://thedevedit.com/agentic-ai-platforms/",
  "datePublished": "2026-11-15",
  "dateModified": "2026-11-14"
 },
 "author": {
  "name": "Sameer Misger",
  "role": "Writer and reviewer, AI and developer tools",
  "bio": "Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first."
 },
 "trust": "We scored every tool with the same published rubric from documentation, and vendors cannot pay for a ranking. Some links earn us a commission. [How we evaluated](#how-we-evaluated)",
 "shortAnswer": "Microsoft Foundry is the best agentic AI platform on our rubric (10.0/10). It [hosts agents written with any framework](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) and documents memory, evaluations and a Microsoft Entra identity for each hosted agent. Pick LangChain for an open-source stack on any cloud, Amazon Bedrock AgentCore on AWS or Gemini Enterprise Agent Platform on Google Cloud.",
 "toc": [
  {
   "href": "#summary",
   "label": "The short answer"
  },
  {
   "href": "#how-we-evaluated",
   "label": "How we evaluated"
  },
  {
   "href": "#compare",
   "label": "Comparison table"
  },
  {
   "href": "#reviews",
   "label": "The 7 tools, reviewed"
  },
  {
   "href": "#choose",
   "label": "How to choose"
  },
  {
   "href": "#faq",
   "label": "FAQ"
  }
 ],
 "quickPicks": [
  {
   "id": "microsoft-foundry",
   "label": "BEST OVERALL",
   "line": "Hosts any framework, with memory, tracing and evaluations."
  },
  {
   "id": "langchain",
   "label": "BEST OPEN-SOURCE",
   "line": "MIT-licensed LangGraph plus a free LangSmith Developer plan."
  },
  {
   "id": "gemini-enterprise-agent-platform",
   "label": "BEST ON GOOGLE CLOUD",
   "line": "ADK, Agent Runtime and Memory Bank on one platform."
  }
 ],
 "method": {
  "h2": "Seven agent platforms, one rubric,",
  "h2Muted": "every point sourced.",
  "body": [
   "On November 14, 2026 we read each platform's official docs, pricing page, release notes and security or compliance pages. We did not install, run or benchmark anything, and no vendor saw this article.",
   "We shortlisted the platforms that recur most in 2026 agentic AI roundups and cloud vendor comparisons. Each ranked platform builds and runs agents on models from at least two companies, with public docs and a public price or free plan."
  ],
  "rubric": [
   {
    "k": "Building blocks",
    "w": "30%",
    "d": "From 10, minus 1 per missing (floor 6): Model Context Protocol (MCP), memory, multi-agent, human approval, tracing, evaluation, managed hosting."
   },
   {
    "k": "Openness",
    "w": "15%",
    "d": "From 10, minus 1 per missing: open-source SDK, runs on your own infrastructure, hosts or traces other frameworks' agents."
   },
   {
    "k": "Governance",
    "w": "25%",
    "d": "From 10, minus 1 per missing: SSO, role-based access, audit logs, no training by default, compliance attestation, agent identity."
   },
   {
    "k": "Free start",
    "w": "15%",
    "d": "10 = free SDK or plan plus a free hosted runtime or tracing allowance; 8 = one; 6 = trial or credits only; 4 = none."
   },
   {
    "k": "Pricing transparency",
    "w": "15%",
    "d": "From 10, minus 1 per issue: sales-only tier, vendor credits or units, preview or promotional price, unpublished rate."
   }
  ],
  "after": [
   "Ties at one decimal go to the higher unrounded total, then governance, building blocks, pricing transparency and name (A to Z). A vendor's own SDK counts with its platform, and preview or beta features count.",
   "These are editorial scores from documentation, not test results. A missing element means we did not find it on the vendor pages we read, not that the product lacks it."
  ]
 },
 "table": {
  "h2": "All 7 at a glance",
  "note": "Prices checked on Nov 14, 2026 on vendor pricing pages and docs, in USD; cloud platforms also bill model and tool usage. Scores are editorial scores from documentation review (rubric above)."
 },
 "filters": [
  {
   "key": "free",
   "label": "Free tier",
   "field": "freeTier"
  },
  {
   "key": "self",
   "label": "Self-hosted option",
   "field": "deployment",
   "match": "both|self"
  }
 ],
 "reviewsH2": "The 7 tools, reviewed",
 "tools": [
  {
   "id": "microsoft-foundry",
   "name": "Microsoft Foundry",
   "initial": "MF",
   "bestFor": "Best for Azure teams",
   "bestForShort": "Azure agent platform",
   "score": 10,
   "price": "Prompt agents: no extra charge; usage billed",
   "priceSort": 999,
   "freeTier": false,
   "freeLabel": "No (no extra charge for prompt agents)",
   "deployment": "Both (SDK anywhere; runtime on Azure)",
   "sso": true,
   "ssoLabel": "Yes (Microsoft Entra ID)",
   "site": "https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service/",
   "scores": [
    [
     "Building blocks",
     10
    ],
    [
     "Openness",
     10
    ],
    [
     "Governance",
     10
    ],
    [
     "Free start",
     10
    ],
    [
     "Pricing transparency",
     10
    ]
   ],
   "summary": "Microsoft Foundry Agent Service is an Azure agent platform that runs prompt agents for you or [hosts agents you wrote](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) in other frameworks.",
   "summaryRest": [
    "Hosted agents can be written in LangGraph, the OpenAI Agents SDK or Microsoft Agent Framework."
   ],
   "whoFor": "Engineering teams on Azure that want one service to build, host and govern agents, from portal prompts to custom code.",
   "pricingDetail": "As of November 2026, prompt agents and workflows carry [no additional charge](https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service/); hosted agents cost $0.0994 per vCPU-hour and $0.0118 per GiB-hour in East US, plus model and tool usage.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Foundry is the only platform here with full marks on all five criteria. Microsoft documents memory, tracing, evaluations and a managed runtime in one service, and [Foundry Models sold by Azure](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy) don't use your prompts to train the base models."
    ],
    [
     "WHO IT'S FOR",
     "Engineering teams on Azure that want one service to build, host and govern agents, from portal prompts to custom code."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Hosted agents:** [ship code as a container image or .zip](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents), and Foundry adds an endpoint, autoscaling and session state.",
      "**Agent identity:** each hosted agent gets a dedicated Microsoft Entra identity for model, tool and Azure access.",
      "**Toolboxes:** curate web search, code interpreter, MCP servers and functions once, behind one managed MCP endpoint.",
      "**Microsoft Agent Framework:** Microsoft's [open-source SDK](https://learn.microsoft.com/en-us/agent-framework/support/faq) for .NET and Python, with graph-based multi-agent workflows."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include SharePoint, Fabric IQ, Azure AI Search, Azure Functions, the Azure DevOps MCP Server, Application Insights, Microsoft Teams and Microsoft Copilot."
    ],
    [
     "PRICING",
     "As of November 2026, prompt agents and workflows carry [no additional charge](https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service/); hosted agents cost $0.0994 per vCPU-hour and $0.0118 per GiB-hour in East US, plus model and tool usage."
    ],
    [
     "PROS",
     [
      "Agents can run inside your own Azure virtual network.",
      "[Diagnostic audit logs](https://learn.microsoft.com/en-us/azure/foundry/how-to/diagnostic-logging) export to Log Analytics or storage.",
      "Integrated content filters help mitigate prompt injection."
     ]
    ],
    [
     "CONS",
     [
      "Voice agents and some evaluation features are [still in preview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview).",
      "Hosted agents support Python and C# only.",
      "Third-party models and tools follow their own data terms."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "amazon-bedrock-agentcore",
   "name": "Amazon Bedrock AgentCore",
   "initial": "AC",
   "bestFor": "Best for AWS teams",
   "bestForShort": "AWS agent platform",
   "score": 9.6,
   "price": "Runtime $0.0895/vCPU-hour",
   "priceSort": 0.0895,
   "freeTier": false,
   "freeLabel": "Credits for new AWS customers",
   "deployment": "Both (Strands anywhere; runtime on AWS)",
   "sso": true,
   "ssoLabel": "Yes (IAM Identity Center)",
   "site": "https://aws.amazon.com/bedrock/agentcore/pricing/",
   "scores": [
    [
     "Building blocks",
     10
    ],
    [
     "Openness",
     10
    ],
    [
     "Governance",
     10
    ],
    [
     "Free start",
     8
    ],
    [
     "Pricing transparency",
     9
    ]
   ],
   "summary": "Amazon Bedrock AgentCore is an AWS agent platform that works with [\"any open-source framework\" and \"any foundation model\"](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html).",
   "summaryRest": [
    "AgentCore adds memory, a tool gateway, identity, policy and evaluations as services you can use together or separately."
   ],
   "whoFor": "Teams already on AWS that want to host agents from any framework under their existing AWS accounts and IAM permissions.",
   "pricingDetail": "As of November 2026, [Runtime costs](https://aws.amazon.com/bedrock/agentcore/pricing/) $0.0895 per vCPU-hour and $0.00945 per GB-hour on microVMs v1; new AWS customers get up to $200 in Free Tier credits.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "AgentCore scores 10 on building blocks, openness and governance, and AWS documents all seven of our blocks for it. AWS's open-source [Strands Agents](https://strandsagents.com/latest/) SDK runs in your own process, and Runtime also hosts CrewAI, LangGraph, LlamaIndex, Google ADK and OpenAI Agents SDK agents."
    ],
    [
     "WHO IT'S FOR",
     "Teams already on AWS that want to host agents from any framework under their existing AWS accounts and IAM permissions."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Managed harness:** declare a model, system prompt and tools; AgentCore handles orchestration, tool execution and memory.",
      "**Gateway:** turns APIs, AWS Lambda functions and existing services into MCP tools, and connects existing MCP servers.",
      "**Policy:** rules in natural language or a policy language, checked on every tool call before it runs.",
      "**Strands patterns:** agents as tools, swarm, graph and workflow patterns for multi-agent systems."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Salesforce, Zoom, Jira and Slack through Gateway, and Okta, Microsoft Entra ID, Amazon Cognito and Auth0 through Identity."
    ],
    [
     "PRICING",
     "As of November 2026, [Runtime costs](https://aws.amazon.com/bedrock/agentcore/pricing/) $0.0895 per vCPU-hour and $0.00945 per GB-hour on microVMs v1; new AWS customers get up to $200 in Free Tier credits."
    ],
    [
     "PROS",
     [
      "[SOC 2, ISO 27001, FedRAMP and HIPAA eligibility](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/compliance-validation.html) listed for AgentCore.",
      "Each harness session runs in an isolated microVM.",
      "Identity adds no charge through Runtime or Gateway."
     ]
    ],
    [
     "CONS",
     [
      "[CloudTrail covers](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html) only some AgentCore capabilities so far.",
      "Optimization Insights is in preview, with pricing to be announced.",
      "[Evaluations list support](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html) only for Strands and LangGraph traces."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "gemini-enterprise-agent-platform",
   "name": "Gemini Enterprise Agent Platform",
   "initial": "GA",
   "bestFor": "Best for Google Cloud teams",
   "bestForShort": "Google Cloud agents",
   "score": 9.6,
   "price": "Agent Compute $0.085/vCPU-hour",
   "priceSort": 0.085,
   "freeTier": false,
   "freeLabel": "No",
   "deployment": "Both (ADK anywhere; runtime on Google Cloud)",
   "sso": true,
   "ssoLabel": "Yes (Workforce Identity Federation)",
   "site": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview",
   "scores": [
    [
     "Building blocks",
     10
    ],
    [
     "Openness",
     10
    ],
    [
     "Governance",
     10
    ],
    [
     "Free start",
     8
    ],
    [
     "Pricing transparency",
     9
    ]
   ],
   "summary": "Gemini Enterprise Agent Platform is Google's [\"evolution of Vertex AI,\"](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview) pairing its Agent Development Kit (ADK) with Agent Runtime.",
   "summaryRest": [],
   "whoFor": "Teams on Google Cloud that want Gemini, third-party and open-source models behind one governed agent platform.",
   "pricingDetail": "As of November 2026, Agent Runtime [bills $0.085 per vCPU-hour](https://cloud.google.com/products/gemini-enterprise-agent-platform/pricing) and $0.009 per GiB-hour; [since September 1, 2026](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), Sessions and Memory Bank are metered too.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "It scores 10 on building blocks, openness and governance. [Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime) deploys agents \"written in any programming language and agent framework,\" and Agent Identity gives each agent its own identity for access control and auditing. It matches Amazon Bedrock AgentCore on all five criterion scores and ranks #3 on the [published name tie-break](#how-we-evaluated)."
    ],
    [
     "WHO IT'S FOR",
     "Teams on Google Cloud that want Gemini, third-party and open-source models behind one governed agent platform."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**ADK languages:** the [open-source framework](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/adk) runs in Python, TypeScript, Go and Java, with native multi-agent support.",
      "**Memory Bank:** persistent memory that lets agents recall information across multiple sessions.",
      "**Agent Gateway:** a central policy point that governs every agent tool call and manages authentication.",
      "**Tool confirmation:** ADK can [wait for a human](https://adk.dev/tools-custom/confirmation/) or supervising system before a workflow proceeds.",
      "**Evaluation:** Multi-Turn AutoRaters and Online Evaluation score agent quality, including on live traffic."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Claude, OpenAI and Ollama models through ADK, and LangChain, LangGraph, CrewAI, LlamaIndex and AG2 agents on Agent Runtime."
    ],
    [
     "PRICING",
     "As of November 2026, Agent Runtime [bills $0.085 per vCPU-hour](https://cloud.google.com/products/gemini-enterprise-agent-platform/pricing) and $0.009 per GiB-hour; [since September 1, 2026](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), Sessions and Memory Bank are metered too."
    ],
    [
     "PROS",
     [
      "[Admin Activity audit logs](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/general/audit-logging) record admin writes on Agent Platform.",
      "[HIPAA is marked \"Yes\"](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale) for Agent Runtime, Sessions and Memory Bank.",
      "Google won't train on your data without permission."
     ]
    ],
    [
     "CONS",
     [
      "[$300 trial credit](https://docs.cloud.google.com/free/docs/free-cloud-features) excludes Agent Platform for sign-ups from November 16, 2026.",
      "Agent Gateway for cross-cloud is still a limited preview.",
      "No recurring free runtime allowance found in Google's docs."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "langchain",
   "name": "LangChain",
   "initial": "LC",
   "bestFor": "Best open-source stack",
   "bestForShort": "Open-source agent stack",
   "score": 9.4,
   "price": "Free; Plus $39/seat/mo",
   "priceSort": 39,
   "freeTier": true,
   "freeLabel": "Yes (Developer plan)",
   "deployment": "Both",
   "sso": true,
   "ssoLabel": "Yes (Enterprise)",
   "site": "https://www.langchain.com/pricing",
   "scores": [
    [
     "Building blocks",
     10
    ],
    [
     "Openness",
     10
    ],
    [
     "Governance",
     10
    ],
    [
     "Free start",
     10
    ],
    [
     "Pricing transparency",
     6
    ]
   ],
   "summary": "LangChain is an agent stack that pairs [LangGraph, a framework for \"long-running, stateful agents,\"](https://docs.langchain.com/oss/python/langgraph/overview) with LangSmith.",
   "summaryRest": [
    "LangChain calls LangSmith [\"the platform for tracing, evaluation, prompts, and deployment across frameworks.\"](https://docs.langchain.com/oss/python/langgraph/overview) LangGraph is [MIT-licensed](https://www.langchain.com/langgraph) and free to use."
   ],
   "whoFor": "Developers who want an open-source agent framework that isn't tied to one cloud or model provider.",
   "pricingDetail": "As of November 2026, Developer is $0 for one seat with 5,000 base traces a month, Plus is $39 per seat per month, and Enterprise is custom.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "LangChain scores 10 on four of our five criteria; only Foundry has more full marks. Pricing transparency (6) holds it back: LangSmith bills some usage in LSUs, its own unit, and gives only [estimates for Engine runs](https://www.langchain.com/pricing) (about 7 to 45 LSUs each). Its [Agent Server](https://docs.langchain.com/langsmith/deployment) also deploys Claude Agent SDK, Strands and CrewAI agents."
    ],
    [
     "WHO IT'S FOR",
     "Developers who want an open-source agent framework that isn't tied to one cloud or model provider."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Interrupts:** [pause graph execution](https://docs.langchain.com/oss/python/langgraph/interrupts) at set points and wait for outside input before continuing.",
      "**Subagents:** a main agent coordinates specialized subagents as tools.",
      "**LangSmith Evaluation:** offline runs on curated datasets, plus online scoring of live traffic with LLM-as-judge evaluators.",
      "**Hosting choices:** run Agent Server on LangChain's cloud, in your own cloud account (BYOC) or self-hosted.",
      "**Agent Auth (beta):** [gives agents OAuth 2.0 access](https://docs.langchain.com/langsmith/agent-auth) to other systems, with LangSmith storing and refreshing tokens."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include OpenAI, Anthropic, Google Gemini, Azure OpenAI, AWS Bedrock and Hugging Face models, plus tracing for Vercel AI SDK and LlamaIndex apps."
    ],
    [
     "PRICING",
     "As of November 2026, Developer is $0 for one seat with 5,000 base traces a month, Plus is $39 per seat per month, and Enterprise is custom."
    ],
    [
     "PROS",
     [
      "[SOC 2 Type II, HIPAA and GDPR](https://docs.langchain.com/langsmith/enterprise) certifications for LangSmith.",
      "US or EU data residency in LangChain's cloud.",
      "LangSmith says it doesn't train models on your data."
     ]
    ],
    [
     "CONS",
     [
      "SAML or OIDC SSO, audit logs and self-hosting need Enterprise.",
      "Tuned Evaluators are a US-only public beta.",
      "Base traces are kept 14 days; longer retention costs extra."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "openai-agents-sdk",
   "name": "OpenAI Agents SDK",
   "initial": "OA",
   "bestFor": "Best for agents on OpenAI models",
   "bestForShort": "Agents on OpenAI models",
   "score": 9.3,
   "price": "Usage at API rates; containers $0.03 per 20-min session",
   "priceSort": 0.03,
   "freeTier": false,
   "freeLabel": "No",
   "deployment": "Both (SDK in your app; Agents API hosted)",
   "sso": true,
   "ssoLabel": "Yes (eligible API organizations)",
   "site": "https://developers.openai.com/api/docs/guides/agents",
   "scores": [
    [
     "Building blocks",
     9
    ],
    [
     "Openness",
     9
    ],
    [
     "Governance",
     10
    ],
    [
     "Free start",
     8
    ],
    [
     "Pricing transparency",
     10
    ]
   ],
   "summary": "The OpenAI Agents SDK is a Python or TypeScript SDK that runs inside your application; the [Agents API](https://developers.openai.com/api/docs/guides/agents) runs a managed Codex harness.",
   "summaryRest": [
    "The Agents API is for long-running tasks and saves their progress."
   ],
   "whoFor": "Developers building mainly on OpenAI models who want to keep the agent loop in their own code.",
   "pricingDetail": "As of November 2026, models and tools bill at [API rates](https://developers.openai.com/api/docs/pricing), and hosted containers start at $0.03 per 20-minute session (1 GB).",
   "fields": [
    [
     "WHY WE PICKED IT",
     "OpenAI and Microsoft Foundry are the only platforms here with full marks on pricing transparency; we found no sales-only tier, credit units, preview prices or unpublished rates. OpenAI also scores 10 on governance, including [SAML SSO for eligible API organizations](https://help.openai.com/en/articles/9534785-single-sign-on-sso-setup-for-openai-products) and [Vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults) that keep tool secrets outside the sandbox."
    ],
    [
     "WHO IT'S FOR",
     "Developers building mainly on OpenAI models who want to keep the agent loop in their own code."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Human review:** a run [records an approval interruption](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) instead of running the tool, then resumes from saved state.",
      "**Tracing:** built into the SDK, enabled by default, and viewable in OpenAI's Traces dashboard.",
      "**Sandbox agents:** container environments with files, commands, packages, snapshots and mounts.",
      "**Subagents:** the Agents API breaks work into subtasks and delegates them to subagents."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Gmail, Google Drive, Google Calendar, SharePoint, Microsoft Teams, Outlook Email and Dropbox connectors, which work like remote MCP servers."
    ],
    [
     "PRICING",
     "As of November 2026, models and tools bill at [API rates](https://developers.openai.com/api/docs/pricing), and hosted containers start at $0.03 per 20-minute session (1 GB)."
    ],
    [
     "PROS",
     [
      "API data isn't used to train OpenAI models by default.",
      "Custom roles at organization or project level.",
      "Admin API lists user actions and configuration changes."
     ]
    ],
    [
     "CONS",
     [
      "[Evals dashboard, API and graders](https://developers.openai.com/api/docs/deprecations) shut down November 30, 2026.",
      "Agents API: US data residency only, no zero data retention.",
      "No hosting or tracing for other frameworks' agents found."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "crewai",
   "name": "CrewAI",
   "initial": "Cr",
   "bestFor": "Best for multi-agent crews",
   "bestForShort": "Multi-agent crews",
   "score": 8.8,
   "price": "Free (50 executions/mo); Enterprise custom",
   "priceSort": 0,
   "freeTier": true,
   "freeLabel": "Yes (Basic plan)",
   "deployment": "Both",
   "sso": true,
   "ssoLabel": "Yes (Enterprise)",
   "site": "https://crewai.com/pricing",
   "scores": [
    [
     "Building blocks",
     10
    ],
    [
     "Openness",
     9
    ],
    [
     "Governance",
     7
    ],
    [
     "Free start",
     10
    ],
    [
     "Pricing transparency",
     8
    ]
   ],
   "summary": "CrewAI is an [open-source framework](https://docs.crewai.com/en/introduction) in which crews, teams of autonomous agents, take on tasks that flows hand them.",
   "summaryRest": [
    "Flows hold your app's structure, state and logic."
   ],
   "whoFor": "Developers who model work as roles and tasks shared by several cooperating agents.",
   "pricingDetail": "As of November 2026, [Basic is free](https://crewai.com/pricing) with 50 workflow executions a month; Enterprise is custom-priced, and its additional executions carry no published price.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "CrewAI scores 10 on building blocks and free start: its docs cover all seven blocks, and the free Basic plan includes hosted tracing. Governance (7) holds it back, because we found no audit logs, training policy or compliance attestation on the CrewAI pages we could load; its trust center did not render."
    ],
    [
     "WHO IT'S FOR",
     "Developers who model work as roles and tasks shared by several cooperating agents."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Human input:** a deployed crew [pauses in a \"Pending Human Input\" state](https://docs.crewai.com/en/learn/human-in-the-loop) until you call its resume endpoint.",
      "**Unified memory:** one Memory class replaces separate short-term, long-term, entity and external memory types.",
      "**MCP tools:** connect MCP servers through an agent's mcps field or the MCPServerAdapter class.",
      "**Testing:** [built-in testing](https://docs.crewai.com/en/concepts/testing) evaluates a crew's performance before you ship it."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Gmail, Google Drive, Slack, Salesforce, HubSpot, Jira, Notion and Linear."
    ],
    [
     "PRICING",
     "As of November 2026, [Basic is free](https://crewai.com/pricing) with 50 workflow executions a month; Enterprise is custom-priced, and its additional executions carry no published price."
    ],
    [
     "PROS",
     [
      "Enterprise adds SSO with Microsoft Entra or Okta, plus RBAC.",
      "Enterprise deploys on CrewAI cloud, your VPC or your infrastructure.",
      "Works with OpenAI, Anthropic, Gemini, Bedrock and Ollama models."
     ]
    ],
    [
     "CONS",
     [
      "Tracing needs a CrewAI AMP account.",
      "Workload identity and PII redaction are Enterprise-only.",
      "No hosting for other frameworks' agents found in CrewAI's docs."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "microsoft-copilot-studio",
   "name": "Microsoft Copilot Studio",
   "initial": "CS",
   "bestFor": "Best low-code builder",
   "bestForShort": "Low-code agents",
   "score": 8.1,
   "price": "$200/mo per 25,000 Copilot Credits",
   "priceSort": 200,
   "freeTier": false,
   "freeLabel": "Trial only",
   "deployment": "Cloud",
   "sso": true,
   "ssoLabel": "Yes (Microsoft Entra ID)",
   "site": "https://www.microsoft.com/en-us/copilot/pricing/copilot-studio",
   "scores": [
    [
     "Building blocks",
     8
    ],
    [
     "Openness",
     7
    ],
    [
     "Governance",
     10
    ],
    [
     "Free start",
     6
    ],
    [
     "Pricing transparency",
     8
    ]
   ],
   "summary": "Microsoft Copilot Studio is [\"a graphical, low-code studio for building and managing AI-powered agents and workflows.\"](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)",
   "summaryRest": [
    "Its agents work with users in Microsoft Teams, Microsoft Copilot, websites and mobile apps."
   ],
   "whoFor": "Business makers and IT teams in Microsoft 365 who want agents and workflows without writing code.",
   "pricingDetail": "As of November 2026, [Copilot Credit packs](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio) cost $200 per month for 25,000 credits, paid up front; pay-as-you-go needs a linked Azure subscription.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Copilot Studio is built for makers: Microsoft [says you can build](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio) \"without an extensive technical background.\" It scores 10 on governance, like every platform here except CrewAI, but lowest on openness and free start, where only a trial is free."
    ],
    [
     "WHO IT'S FOR",
     "Business makers and IT teams in Microsoft 365 who want agents and workflows without writing code."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Sub-agents:** on the Customer Conversation harness, a primary agent works with specialized sub-agents.",
      "**Human review steps:** agent flows can run prompts, call agents and include human review steps.",
      "**Evaluations:** test sets and a shared grader library check quality before and after publishing.",
      "**Model choice:** set GPT Chat Latest or a Claude model as an agent's [primary model](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-select-agent-model)."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Microsoft Purview, Microsoft Sentinel and Azure Monitor Application Insights, plus MCP servers and external Mistral models."
    ],
    [
     "PRICING",
     "As of November 2026, [Copilot Credit packs](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio) cost $200 per month for 25,000 credits, paid up front; pay-as-you-go needs a linked Azure subscription."
    ],
    [
     "PROS",
     [
      "With Agent 365, agents become governable Microsoft Entra identities.",
      "No extra cost for internal agents with Microsoft 365 Copilot.",
      "Admins can cap pay-as-you-go Copilot credit spend."
     ]
    ],
    [
     "CONS",
     [
      "No open-source SDK or self-hosted option found.",
      "The pay-as-you-go credit rate isn't shown on the pricing page.",
      "[MCP needs generative orchestration](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp) turned on."
     ]
    ]
   ],
   "more": []
  }
 ],
 "also": {
  "h2": "Reviewed, but not in the top 7",
  "items": [
   {
    "name": "Claude Managed Agents",
    "initial": "CM",
    "why": "[In beta](https://platform.claude.com/docs/en/managed-agents/overview), and lists only Claude models, so it misses our rule on models from two companies."
   },
   {
    "name": "Gemini Enterprise",
    "initial": "GE",
    "why": "Google's business AI app, where teams [\"Build custom agents with our no-code Workflow Builder\"](https://gemini.google/us/subscriptions/?hl=en); developers use the Agent Platform (#3)."
   },
   {
    "name": "n8n",
    "initial": "n8",
    "why": "Workflow automation with an [AI Agent node](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent), not an agent platform. Covered in our [AI automation tools list](https://thedevedit.com/ai-automation-tools/)."
   },
   {
    "name": "Microsoft Agent Framework",
    "initial": "AF",
    "why": "Microsoft's [open-source agent SDK](https://learn.microsoft.com/en-us/agent-framework/support/faq) for .NET and Python, scored as part of Microsoft Foundry (#1)."
   },
   {
    "name": "Agent Development Kit (ADK)",
    "initial": "AD",
    "why": "Google's [open-source agent framework](https://adk.dev/), scored as part of Gemini Enterprise Agent Platform (#3)."
   },
   {
    "name": "Strands Agents",
    "initial": "SA",
    "why": "AWS's [open-source agent toolkit](https://strandsagents.com/latest/), scored as part of Amazon Bedrock AgentCore (#2)."
   }
  ]
 },
 "choose": {
  "h2": "Four questions,",
  "h2Muted": "in this order.",
  "steps": [
   {
    "title": "Which cloud runs your apps today?",
    "body": "Start with its platform: Microsoft Foundry on Azure, Gemini Enterprise Agent Platform on Google Cloud or Amazon Bedrock AgentCore on AWS. All three host LangGraph agents, so the framework can come later."
   },
   {
    "title": "Must agents run outside a vendor's cloud?",
    "body": "LangGraph, ADK, Strands and the OpenAI Agents SDK run in your own application. LangChain and CrewAI also sell self-hosted or own-infrastructure deployment on their Enterprise plans."
   },
   {
    "title": "Who builds the agents?",
    "body": "Developers can use any SDK here, while makers in Microsoft 365 get Copilot Studio. For a ready-made assistant instead, see our [AI tools like ChatGPT](https://thedevedit.com/ai-tools-like-chatgpt/) list."
   },
   {
    "title": "What does the first month cost?",
    "body": "LangChain's Developer plan and CrewAI's Basic plan are free, and Foundry adds no charge for prompt agents. AgentCore, Google and OpenAI bill by usage, and Copilot Studio credit packs cost $200 a month."
   }
  ]
 },
 "faqs": [
  {
   "q": "What is an agentic AI platform?",
   "a": "An agentic AI platform is software for building, running and governing AI agents that plan steps and call tools on their own. For finished AI products instead, see our [top AI tools](https://thedevedit.com/ai-tools/) and [free AI tools](https://thedevedit.com/free-ai-tools/) lists."
  },
  {
   "q": "What happened to Vertex AI?",
   "a": "Google [replaced the Vertex AI name](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes) with Gemini Enterprise Agent Platform (#3), and the naming is still moving. Its [free-trial page](https://docs.cloud.google.com/free/docs/free-cloud-features) now says \"Gemini platform (formerly known as Gemini Enterprise Agent Platform, Vertex AI).\""
  },
  {
   "q": "Which agent builders are being retired?",
   "a": "Two are winding down: OpenAI says [Agent Builder](https://developers.openai.com/api/docs/guides/agent-builder) is \"scheduled to shut down on November 30, 2026,\" and [Amazon Bedrock Agents Classic](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html) stopped taking new customers on July 30, 2026. OpenAI [points users](https://developers.openai.com/api/docs/deprecations) to the Agents SDK or ChatGPT Workspace Agents, and AWS recommends AgentCore."
  },
  {
   "q": "Do I need LangChain to use LangGraph?",
   "a": "No: LangChain's docs say [\"LangGraph does not require LangChain\"](https://docs.langchain.com/oss/python/langgraph/overview) and \"LangGraph works on its own.\" You can still trace and deploy a plain LangGraph agent with LangSmith."
  },
  {
   "q": "Do all seven platforms support MCP?",
   "a": "Yes, all seven document using tools from MCP servers. Google's ADK docs describe the Model Context Protocol as [\"an open standard for connecting generative AI models to external data sources.\"](https://adk.dev/tools-custom/mcp-tools/)"
  }
 ],
 "cta": {
  "title": "Built an agentic AI platform?",
  "body": "Send it in. We review every submission against the same rubric. Listing is free.",
  "label": "Get your tool listed",
  "href": "/submit-a-tool/"
 }
};
