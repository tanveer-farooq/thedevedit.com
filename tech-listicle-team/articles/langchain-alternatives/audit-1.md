VERDICT: REVISE

# Audit 1: langchain-alternatives/final.md (2026-11-15, speed mode)

Sources: research-v2.md claim table, source-check.md (2026-11-15 02:28: 24 URLs OK, 68/68 research quotes OK, 46/46 draft quotes OK), cache in tech-listicle-team/cache fetched today. Spot-checked in cache: CrewAI first-party "CrewAI Tracing" page (supports Obs 10), Pydantic "Both are separate open-source packages" for Evals and Graph (supports con), Pydantic RAG/embeddings docs (supports RAG 8), Mastra "Knowledge (Alpha)" (RAG 8), Mastra "Free $0 / month".

## Checks
- Prices and plan cells: all verbatim-supported (LangSmith $39/seat, 1 seat free; LlamaParse 10K credits, Pro $500; CrewAI 50 executions; Logfire $20 free, Team $49; Mastra Free $0, Starter $25, Team $250; deepset 100 pipeline hours). No summary-only cells.
- Excluded vendors: none named (no GitHub, JetBrains, Windsurf, Elastic, MongoDB, Redis, Temporal, IBM; Datadog, Zep, Ollama, Hugging Face are not on the list).
- Rubric math: all 7 totals recompute (9.7, 9.2, 9.0, 8.9, 8.9, 8.3, 8.3); sub-scores match the stated rules and the "not found" cons; tie notes consistent.
- Wording: docs-based, no em dashes, paragraphs within 2 sentences/45 words.
- Links: /ai-automation-tools/, /ai-agents/, /vector-databases/, /open-source-llms/ are live pages; submit link correctly marked [LINK PENDING].
- Lint FAIL "8 table rows vs 7 reviews" is the intended LangChain reference row; not an error.

## Fixes
1. [claim] Source says "the next generation of both Semantic Kernel and AutoGen", not "replaces".
FIND: It replaces Semantic Kernel and AutoGen, and Microsoft publishes migration guides from both.
REPLACE: Microsoft calls it the next generation of Semantic Kernel and AutoGen, and publishes migration guides from both.
