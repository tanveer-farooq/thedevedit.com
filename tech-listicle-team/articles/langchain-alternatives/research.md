# Research v2: LangChain alternatives (fresh, 2026-11-15)

- Type: alternatives (page-structures.md section 0 limits; review-block shape of articles/vector-databases/final.md plus SWITCH IF / STAY WITH LANGCHAIN IF).
- Evaluation: official docs and pricing pages fetched 2026-11-15 (curl, then `source-check.mjs` cache). No hands-on testing, no benchmarks. Byline: TheDevEdit Editorial Team. robots: noindex.
- A missing element means we did not find it on the pages we fetched, not that the product lacks it.
- facts/ used only as a URL map; every quote below re-fetched today.

## Rubric
| Criterion | Weight | Scoring |
|---|---|---|
| Agent orchestration | 30% | Multi-agent, graph or workflow control, human-in-the-loop, durable or resumable state, MCP. 10 = all five, minus 1 each not found. |
| Language support | 15% | 10 = three or more languages, 8 = two, 6 = one. |
| RAG and data | 15% | 10 = first-party RAG plus data connectors or vector stores; 8 = one; 6 = neither found. |
| Observability and evals | 20% | 10 = first-party tracing and evals; 8 = one first-party; 6 = neither. |
| Pricing and licensing | 20% | From 10, minus 1 each: open source not stated on fetched pages, no free tier for a vendor platform, no published price for a paid plan. |

## Score sheet
| Tool | Orch | Lang | RAG | Obs | Price | Total | Notes |
|---|---|---|---|---|---|---|---|
| LlamaIndex | 10 | 8 | 10 | 10 | 10 | 9.7 | Python + TS |
| Microsoft Agent Framework | 10 | 10 | 10 | 8 | 8 | 9.2 | .NET, Python, Go preview; evals via integrations; no managed price on fetched pages |
| Google ADK | 10 | 10 | 6 | 10 | 8 | 9.0 | 5 languages; no RAG page found on homepage index; no price on fetched pages |
| CrewAI | 10 | 6 | 8 | 10 | 9 | 8.9 | Enterprise custom only; tie with Pydantic AI broken alphabetically (equal unrounded 8.90) |
| Pydantic AI | 10 | 6 | 8 | 10 | 9 | 8.9 | open source not stated for Pydantic AI itself on fetched pages |
| Mastra | 8 | 6 | 8 | 10 | 9 | 8.3 | HITL and durable not found; open source not stated; tie with Haystack broken by orchestration |
| Haystack | 7 | 6 | 10 | 10 | 9 | 8.3 | multi-agent, HITL, durable not found |
| LangChain (reference) | n/a | n/a | n/a | n/a | n/a | not scored | reference row only |

Math: LlamaIndex 3+1.2+1.5+2+2=9.7; MAF 3+1.5+1.5+1.6+1.6=9.2; ADK 3+1.5+0.9+2+1.6=9.0; CrewAI 3+0.9+1.2+2+1.8=8.9; Pydantic AI same 8.9; Mastra 2.4+0.9+1.2+2+1.8=8.3; Haystack 2.1+0.9+1.5+2+1.8=8.3.

## Candidates and excluded-vendor check
| Candidate | Check | Result |
|---|---|---|
| LlamaIndex, Microsoft Agent Framework, Google ADK, CrewAI, Pydantic AI, Mastra, Haystack (deepset) | Not listed | Ranked |
| OpenAI Agents SDK | Not listed | Left out: cap of 7; SDK docs link to code hosted on an excluded vendor's site, and no framework price page |
| Temporal (Pydantic AI durable backend) | LISTED | Not named anywhere |
| GitHub (repos for most frameworks) | LISTED | No github.com or github.io links; not named |
| Datadog, Arize Phoenix, Braintrust, Galileo, Langfuse, Weaviate, Zep, Ollama, vLLM, LiteLLM, Hugging Face | Not listed | May appear as integrations |

## Claim table
| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| LC1 | LangChain create_agent is a minimal harness | https://docs.langchain.com/oss/python/langchain/overview | 2026-11-15 | "a minimal, highly configurable agent harness" |
| LC2 | LangGraph is the separate layer for advanced needs | https://docs.langchain.com/oss/python/langchain/overview | 2026-11-15 | "our low-level orchestration framework, for advanced needs combining deterministic and agentic workflows" |
| LC3 | LangGraph leaves architecture to you | https://docs.langchain.com/oss/python/langgraph/overview | 2026-11-15 | "It does not prescribe prompts or agent architecture." |
| LC4 | LangGraph durable execution | https://docs.langchain.com/oss/python/langgraph/overview | 2026-11-15 | "LangGraph focuses on orchestration capabilities such as durable execution" |
| LC5 | LangSmith Plus price | https://www.langchain.com/pricing | 2026-11-15 | "$39 / seat per month" |
| LC6 | LangSmith free is one seat | https://www.langchain.com/pricing | 2026-11-15 | "Maximum of 1 seat (free)" |
| LC7 | Free trace allowance | https://www.langchain.com/pricing | 2026-11-15 | "Up to 5k base traces / mo, then pay-as-you-go" |
| LI1 | LlamaIndex framework open source for RAG and agents | https://developers.llamaindex.ai/python/framework/ | 2026-11-15 | "The LlamaIndex framework is our original open-source toolkit for RAG and agents." |
| LI2 | Multi-agent docs | https://developers.llamaindex.ai/python/framework/ | 2026-11-15 | "Multi-agent patterns in LlamaIndex" |
| LI3 | Durable workflows | https://developers.llamaindex.ai/python/framework/ | 2026-11-15 | "Writing durable workflows" |
| LI4 | MCP tools | https://developers.llamaindex.ai/python/framework/ | 2026-11-15 | "Using MCP Tools with LlamaIndex" |
| LI5 | Human in the loop | https://developers.llamaindex.ai/python/framework/ | 2026-11-15 | "Streaming output and events Human in the loop" |
| LI6 | Tracing and evaluation docs | https://developers.llamaindex.ai/python/framework/ | 2026-11-15 | "Tracing and Debugging Evaluating" |
| LI7 | Data connectors | https://developers.llamaindex.ai/python/framework/ | 2026-11-15 | "Loading Data (Ingestion)" |
| LI8 | Vector store integrations | https://developers.llamaindex.ai/python/framework/ | 2026-11-15 | "Zep Vector Store" |
| LI9 | TypeScript package | https://www.llamaindex.ai/workflows | 2026-11-15 | "TypeScript Documentation npm install llamaindex" |
| LI10 | Workflows open source | https://www.llamaindex.ai/workflows | 2026-11-15 | "Yes, Workflows is fully open source" |
| LI11 | LlamaParse free plan | https://www.llamaindex.ai/pricing | 2026-11-15 | "Includes 10K free credits" |
| LI12 | LlamaParse Pro price | https://www.llamaindex.ai/pricing | 2026-11-15 | "Pro $500 /month" |
| LI13 | SSO on Enterprise | https://www.llamaindex.ai/pricing | 2026-11-15 | "Enterprise SSO SaaS or Hybrid cloud deployment" |
| MA-F1 | MAF succeeds Semantic Kernel and AutoGen | https://learn.microsoft.com/en-us/agent-framework/overview/ | 2026-11-15 | "Agent Framework is the next generation of both Semantic Kernel and AutoGen." |
| MA-F2 | Graph workflows | https://learn.microsoft.com/en-us/agent-framework/overview/ | 2026-11-15 | "Functional and graph-based workflows that connect agents and functions through explicit execution paths." |
| MA-F3 | Long-running and HITL | https://learn.microsoft.com/en-us/agent-framework/overview/ | 2026-11-15 | "long-running and human-in-the-loop scenarios" |
| MA-F4 | Multi-agent orchestration | https://learn.microsoft.com/en-us/agent-framework/overview/ | 2026-11-15 | "adds graph-based workflows for explicit multi-agent orchestration" |
| MA-F5 | MCP | https://learn.microsoft.com/en-us/agent-framework/overview/ | 2026-11-15 | "call tools and MCP servers" |
| MA-F6 | Providers | https://learn.microsoft.com/en-us/agent-framework/overview/ | 2026-11-15 | "Supports Microsoft Foundry, Anthropic, Azure OpenAI, OpenAI, Ollama, and more" |
| MA-F7 | Go preview | https://learn.microsoft.com/en-us/agent-framework/overview/ | 2026-11-15 | "Agent Framework for Go is in public preview and requires Go 1.26 or later." |
| MA-F8 | Vector stores (RAG) | https://learn.microsoft.com/en-us/agent-framework/overview/ | 2026-11-15 | "embeddings, and vector stores" |
| MA-F9 | Evaluation via integrations | https://learn.microsoft.com/en-us/agent-framework/overview/ | 2026-11-15 | "evaluation services, and UI frameworks" |
| MA-F10 | .NET and Python | https://learn.microsoft.com/en-us/agent-framework/support/faq | 2026-11-15 | "Agent Framework currently supports .NET (C#) and Python." |
| MA-F11 | Open source | https://learn.microsoft.com/en-us/agent-framework/support/faq | 2026-11-15 | "Yes, Agent Framework is open source" |
| AD1 | ADK open source | https://adk.dev/ | 2026-11-15 | "ADK is the open-source agent development framework" |
| AD2 | Five languages | https://adk.dev/ | 2026-11-15 | "Available in Python, TypeScript, Go, Java, and Kotlin." |
| AD3 | Graph workflows | https://adk.dev/ | 2026-11-15 | "Graph Workflows Graph routes" |
| AD4 | Multi-agent | https://adk.dev/ | 2026-11-15 | "Multi-Agent Workflows" |
| AD5 | Human input | https://adk.dev/ | 2026-11-15 | "Data handling Human input" |
| AD6 | Resume agents | https://adk.dev/ | 2026-11-15 | "Resume Agents" |
| AD7 | MCP tools | https://adk.dev/ | 2026-11-15 | "Action confirmations MCP tools" |
| AD8 | Traces and evaluation | https://adk.dev/ | 2026-11-15 | "Traces Evaluation" |
| AD9 | Deploy anywhere | https://adk.dev/ | 2026-11-15 | "You can containerize and run ADK on your own infrastructure" |
| AD10 | Models | https://adk.dev/ | 2026-11-15 | "OpenAI Ollama vLLM LiteLLM" |
| CR1 | CrewAI open source | https://docs.crewai.com/v1.15.41/en/introduction | 2026-11-15 | "CrewAI is the leading open-source framework for orchestrating autonomous AI agents and building complex workflows." |
| CR2 | Crews | https://docs.crewai.com/v1.15.41/en/introduction | 2026-11-15 | "Crews are teams of autonomous agents that collaborate to solve specific tasks delegated to them by the Flow." |
| CR3 | Flows | https://docs.crewai.com/v1.15.41/en/introduction | 2026-11-15 | "Flows allow you to create structured, event-driven workflows that manage state and control execution." |
| CR4 | HITL | https://docs.crewai.com/v1.15.41/en/introduction | 2026-11-15 | "Human-in-the-Loop (HITL) Workflows" |
| CR5 | Checkpointing | https://docs.crewai.com/v1.15.41/en/introduction | 2026-11-15 | "Event Listeners Checkpointing" |
| CR6 | MCP | https://docs.crewai.com/v1.15.41/en/introduction | 2026-11-15 | "MCP Servers as Tools in CrewAI" |
| CR7 | Tracing integrations | https://docs.crewai.com/v1.15.41/en/introduction | 2026-11-15 | "Arize Phoenix Braintrust Datadog Integration Galileo" |
| CR8 | Testing | https://docs.crewai.com/v1.15.41/en/introduction | 2026-11-15 | "Planning Testing CLI" |
| CR9 | RAG tool | https://docs.crewai.com/v1.15.41/en/introduction | 2026-11-15 | "RAG Tool" |
| CR10 | Free plan executions | https://crewai.com/pricing | 2026-11-15 | "50 workflow executions/month" |
| CR11 | Enterprise governance | https://crewai.com/pricing | 2026-11-15 | "SSO, RBAC, workload identity, PII redaction, and policies" |
| PY1 | Durable plus HITL | https://pydantic.dev/docs/ai/overview/ | 2026-11-15 | "Agents survive restarts and run for days on the engine you already operate, with human-in-the-loop approval built in." |
| PY2 | Pydantic Graph | https://pydantic.dev/docs/ai/overview/ | 2026-11-15 | "Pydantic Graph gives you typed control flow when one agent loop is not enough." |
| PY3 | Evals | https://pydantic.dev/docs/ai/overview/ | 2026-11-15 | "final outputs and tool-call trajectories" |
| PY4 | Multi-agent | https://pydantic.dev/docs/ai/overview/ | 2026-11-15 | "Multi-Agent Patterns" |
| PY5 | MCP client and server | https://pydantic.dev/docs/ai/overview/ | 2026-11-15 | "MCP Overview Client Server" |
| PY6 | Providers | https://pydantic.dev/docs/ai/overview/ | 2026-11-15 | "OpenAI Anthropic Google AWS Bedrock" |
| PY7 | Python 3.11+ | https://pydantic.dev/docs/ai/overview/install/ | 2026-11-15 | "(Requires Python 3.11+)" |
| PY8 | Logfire free usage | https://pydantic.dev/pricing | 2026-11-15 | "$20 of free usage a month (10M records) on every plan" |
| PY9 | Logfire Team | https://pydantic.dev/pricing | 2026-11-15 | "Team $49/mo" |
| MS1 | Mastra is TypeScript | https://mastra.ai/docs | 2026-11-15 | "Mastra is a TypeScript framework for building AI agents and applications." |
| MS2 | Studio | https://mastra.ai/docs | 2026-11-15 | "Studio is the interface for building, testing, and managing agents, workflows, and tools." |
| MS3 | Traces and evals | https://mastra.ai/docs | 2026-11-15 | "Traces Metrics Evals" |
| MS4 | Subagents | https://mastra.ai/docs | 2026-11-15 | "Subagents Skills" |
| MS5 | Model router | https://mastra.ai/docs | 2026-11-15 | "the Mastra model router provides access to thousands of models" |
| MS6 | MCP | https://mastra.ai/docs/connections/mcp | 2026-11-15 | "Configure each server with a local command or remote URL" |
| MS7 | Starter price | https://mastra.ai/pricing | 2026-11-15 | "Starter $25 / month" |
| MS8 | Team price | https://mastra.ai/pricing | 2026-11-15 | "Team $250 / month" |
| MS9 | Enterprise controls | https://mastra.ai/pricing | 2026-11-15 | "Enterprise Custom RBAC, SSO and audit logs." |
| MS10 | Free plan events | https://mastra.ai/pricing | 2026-11-15 | "100K observability events" |
| HS1 | Haystack open source by deepset | https://haystack.deepset.ai/overview/intro | 2026-11-15 | "Haystack is an open-source AI orchestration framework built by deepset" |
| HS2 | Hayhooks REST and MCP | https://haystack.deepset.ai/overview/intro | 2026-11-15 | "Serve pipelines as REST APIs or MCP servers with Hayhooks" |
| HS3 | Agents and pipelines nest | https://docs.haystack.deepset.ai/docs/intro | 2026-11-15 | "an agent can be a step inside a pipeline, and a pipeline can be a tool an agent calls" |
| HS4 | Evaluate and trace | https://docs.haystack.deepset.ai/docs/intro | 2026-11-15 | "evaluate, trace, and log it once it's running" |
| HS5 | Providers | https://docs.haystack.deepset.ai/docs/intro | 2026-11-15 | "combine the best technology from OpenAI, Google, Anthropic, and open-source projects like Hugging Face's Transformers" |
| HS6 | Document stores | https://docs.haystack.deepset.ai/docs/intro | 2026-11-15 | "along with Document Stores, Agents" |
| HS7 | Free Studio | https://www.deepset.ai/pricing | 2026-11-15 | "100 pipeline hours" |
| HS8 | SSO listed | https://www.deepset.ai/pricing | 2026-11-15 | "Single Sign On (SSO)" |

## Gaps
- Mastra: human-in-the-loop and durable execution not found on fetched pages; open-source licence not stated on fetched pages.
- Haystack: multi-agent, human-in-the-loop and durable execution not found on fetched pages.
- Google ADK: no RAG guide on the fetched index; Microsoft and Google managed hosting prices not on fetched pages.
- CrewAI Enterprise and deepset Enterprise: price by sales only.
