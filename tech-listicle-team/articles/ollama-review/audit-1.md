VERDICT: REVISE

# Audit 1: ollama-review (2026-11-15, speed mode)

Sources refetched today with curl (cache index timestamps were from 2026-11-14 UTC): ollama.com/pricing, ollama.com/, ollama.com/download, docs.ollama.com/, docs.ollama.com/cloud, docs.ollama.com/integrations.

## Verified
- All quotes verbatim on linked pages today: "always unlimited", "$60/$300/$1,000 of usage credits", "Early access $500 / mo.", "$20 / mo.", "Pay as you go $0", "Model access controls", "Set cost budgets", "never logged or trained on", homepage "Your prompts are never stored or trained on." (source-check NO-TEXT now resolved), "compatible OpenAI and Anthropic clients", "launch a coding agent from your terminal", "Both connection methods require an Ollama account", integrations list, macOS/Linux/Windows.
- Pricing table: every cell supported verbatim. Max "See pricing page" is correct handling (page text order makes the $100 mapping uncertain; do not add it).
- SSO / SAML: not on pricing page; "Not listed" is accurate.
- Exclusions: no excluded vendor (Claude Code, Codex CLI, Xcode, n8n, marimo, LM Studio, vLLM, llama.cpp all fine).
- Rubric: 9.0x.25 + 9.5x.20 + 8.5x.20 + 8.5x.15 + 6.5x.20 = 8.425 -> 8.4. Weights sum 100%. OK.
- Links: /open-source-llms/ and /free-ai-tools/ live; LINK PENDING used elsewhere. No em dashes.

## Fixes

1. [claim] Superlative stronger than sources.
FIND: Ollama is the simplest way we found in vendor docs to run open models locally, with an optional cloud tier for bigger models.
REPLACE: Ollama runs open models locally for free, with an optional paid cloud tier for bigger models.

2. [copy] Bullet has 3 sentences (limit 2).
FIND: so existing code needs few changes. Cloud plans add bigger models without a hardware upgrade.
REPLACE: so existing code needs few changes, and cloud plans add bigger models without a hardware upgrade.

3. [claim] Unsourced "many local tools build on".
FIND: C/C++ inference library many local tools build on.
REPLACE: open source C/C++ inference library for running models locally.
