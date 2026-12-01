VERDICT: PASS
SCOPE: delta audit of the + lines in diff-limits.txt (final-pre-limits.md to final.md), 2026-11-15. Copy-only pass, so lint counts were not redone (0 FAIL).
GEMINI LAYER: SKIPPED (copy-only delta with no new facts; every fact checked against the page cache)
CRAWLER CHECK: NOT RUN (delta copy audit)

## Fixes required
None

## Checks on the + lines
1. Support: ✓. Every fact traces to the page's verified text or to its cited page in cache/.
   - Foundry overview frameworks: the foundry/agents/overview page says "Hosted agents are code-based agents you build with Agent Framework, LangGraph, the OpenAI Agents SDK, the Anthropic Agent SDK, or your own code". "Can be written in" is not exclusive wording. VERIFIED.
   - Foundry quick pick, "memory, tracing and evaluations": matches WHY WE PICKED IT. VERIFIED.
   - AgentCore: the what-is page says "work together or independently with any open-source framework ... and with any foundation model". VERIFIED.
   - Gemini, "evolution of Vertex AI": the overview page says "As an evolution of Vertex AI, it supports...". The quote is verbatim. VERIFIED.
   - LangSmith quote: it is on docs.langchain.com/oss/python/langgraph/overview ("LangSmith is the platform for tracing, evaluation, prompts, and deployment across frameworks."). VERIFIED.
   - OpenAI Agents API overview: guides/agents says "Long-running tasks where OpenAI manages the agent and saves its progress" and "OpenAI runs a managed Codex harness". VERIFIED.
   - CrewAI overview: the introduction page says "Use a Flow to define the overall structure, state, and logic of your application". VERIFIED.
   - Copilot Studio: same quote and channel list as before. VERIFIED.
2. Nothing got stronger: ✓.
   - "In other frameworks" (Foundry lead) uses the rubric's own term ("hosts or traces other frameworks' agents"), and the overview names the frameworks.
   - Dropping "open-source" before ADK and "a managed host for agents" only removed detail. Both are still in STANDOUT FEATURES and WHY WE PICKED IT.
   - `BEST OPEN-SOURCE` is shorthand for the card tag "Best open-source stack". LangChain ranks above the other two open-source frameworks, OpenAI Agents SDK (9.3) and CrewAI (8.8).
   - The short-answer merge keeps all three picks and their conditions.
3. No lead/overview repeats: ✓. In Foundry, the overview names the frameworks behind the lead's "other frameworks", which adds detail rather than repeating the fact.
4. House rules: ✓.
   - No em or en dashes and no "tested".
   - LangChain stack names are the allowed exception. No other new vendor names appear.

## Optional (not required for PASS)
- AgentCore overview (GEO, so the sentence stands alone when quoted): change `It adds memory, a tool gateway, identity, policy and evaluations` → `AgentCore adds memory, a tool gateway, identity, policy and evaluations` (copy, same word count).
