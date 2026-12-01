# LangChain review: research v2 (2026-11-15)

Subject: LangChain stack (LangChain, LangGraph, LangSmith). Type: review. Docs-based evaluation, no hands-on testing. All pages fetched 2026-11-15.

## Rubric (weights)
Orchestration and agent control 25% | Observability and evaluation 25% | Integrations and model choice 20% | Deployment and security 15% | Pricing and free tier 15%.
Scores: 9.0, 9.0, 8.5, 8.5, 7.5 -> 9.0*.25+9.0*.25+8.5*.2+8.5*.15+7.5*.15 = 2.25+2.25+1.70+1.275+1.125 = 8.6

## Claim table

| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| L1 | Developer plan $0, 5k base traces, 1 seat | https://www.langchain.com/pricing | 2026-11-15 | "$0 / seat per month" / "Up to 5k base traces / mo, then pay-as-you-go" |
| L2 | Plus $39/seat, 10k traces, Agent Server | https://www.langchain.com/pricing | 2026-11-15 | "$39 / seat per month" / "Up to 10k base traces / mo, then pay-as-you-go" / "Access to Agent Server, Engine, and more" |
| L3 | Enterprise custom pricing | https://www.langchain.com/pricing | 2026-11-15 | "Custom pricing" |
| L4 | LangGraph definition | https://docs.langchain.com/oss/python/langgraph/overview | 2026-11-15 | "LangGraph is a low-level orchestration framework and runtime for long-running, stateful agents." |
| L5 | LangGraph standalone | https://docs.langchain.com/oss/python/langgraph/overview | 2026-11-15 | "LangGraph does not require LangChain." |
| L6 | LangGraph MIT and free | https://www.langchain.com/langgraph | 2026-11-15 | "MIT-licensed open-source library and is free to use" |
| L7 | Interrupts | https://docs.langchain.com/oss/python/langgraph/interrupts | 2026-11-15 | "pause graph execution at specific points" |
| L8 | Certifications | https://docs.langchain.com/langsmith/enterprise | 2026-11-15 | "SOC 2 Type II, HIPAA, and GDPR" |
| L9 | SSO | https://docs.langchain.com/langsmith/enterprise | 2026-11-15 | "SAML or OIDC single sign-on" |
| L10 | Data residency | https://docs.langchain.com/langsmith/enterprise | 2026-11-15 | "US or EU data residency" |
| L11 | Self-host/BYOC on Enterprise | https://docs.langchain.com/langsmith/platform-setup | 2026-11-15 | "Self-hosted and BYOC are available on the Enterprise plan" |
| L12 | Framework-agnostic tracing | https://www.langchain.com/langsmith/observability | 2026-11-15 | "framework agnostic and works no matter how you build" |
| L13 | Traced SDKs | https://www.langchain.com/langsmith/observability | 2026-11-15 | "OpenAI SDK, Anthropic SDK, Vercel AI SDK, LlamaIndex" |
| L14 | Model providers | https://docs.langchain.com/oss/python/langchain/models | 2026-11-15 | "many different provider integrations" |
| L15 | Evaluation | https://docs.langchain.com/langsmith/evaluation | 2026-11-15 | "scores your agent’s outputs against datasets and criteria" |
| L16 | MCP tools | https://docs.langchain.com/oss/python/langchain/mcp | 2026-11-15 | "tools defined on MCP servers" |
| A1 | CrewAI | https://docs.crewai.com/en/introduction | 2026-11-15 | "open-source framework for orchestrating autonomous AI agents" |
| A2 | OpenAI Agents SDK | https://openai.github.io/openai-agents-python/ | 2026-11-15 | "lightweight, easy-to-use package with very few abstractions" |
| A3 | Bedrock AgentCore | https://aws.amazon.com/bedrock/agentcore/ | 2026-11-15 | "Any framework. Any model. Secure at scale." |

## Excluded-vendor check
LangChain stack allowed exception. CrewAI, OpenAI, AWS, Anthropic, Vercel, LlamaIndex not on list. Excluded gateway in models-page examples not named.

## Gaps
Extra-trace LSU rates sit in a tooltip; not stated on page. SCIM not claimed.
