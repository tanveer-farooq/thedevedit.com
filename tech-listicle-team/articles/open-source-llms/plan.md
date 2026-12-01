# Plan: open-source-llms (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: License terms · Capability evidence · Size range and hardware · Local footprint · Availability.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | qwen3 | Qwen3 | Qw | Best all-round open model family | License terms 10 · Capability evidence 8 · Size range and hardware 9 · Local footprint 10 · Availability 10 (9.3) | Q1–Q4 |
| 2 | gpt-oss | gpt-oss | Go | Best for reasoning on one GPU | License terms 10 · Capability evidence 6 · Size range and hardware 8 · Local footprint 10 · Availability 10 (8.6) | G1–G5 |
| 3 | mistral-small | Mistral Small 3.2 | Mi | Best for function calling with vision | License terms 10 · Capability evidence 6 · Size range and hardware 8 · Local footprint 10 · Availability 10 (8.6) | M1–M4 |
| 4 | gemma-3 | Gemma 3 | Ge | Best for small multimodal models | License terms 6 · Capability evidence 8 · Size range and hardware 10 · Local footprint 10 · Availability 10 (8.5) | E1–E4 |
| 5 | phi-4 | Phi-4 | Ph | Best compact MIT-licensed model | License terms 10 · Capability evidence 6 · Size range and hardware 7 · Local footprint 10 · Availability 10 (8.4) | P1–P3 |
| 6 | deepseek-v3-1 | DeepSeek-V3.1 | De | Best large MIT model for servers | License terms 10 · Capability evidence 8 · Size range and hardware 7 · Local footprint 6 · Availability 10 (8.3) | D1–D4 |
| 7 | llama-4 | Llama 4 | Ll | Best for very long context | License terms 6 · Capability evidence 8 · Size range and hardware 8 · Local footprint 8 · Availability 10 (7.8) | L1–L6 |

## Group split
- **A (#1–#3):** Qwen3, gpt-oss, Mistral Small 3.2 → reviews-a.md
- **B (#4–#5):** Gemma 3, Phi-4 → reviews-b.md
- **C (#6–#7):** DeepSeek-V3.1, Llama 4 → reviews-c.md

## Notes for writers
- Refetch every source today before quoting. PRICING line: free weights plus license name; no paid plans.
- INTEGRATIONS: name only Hugging Face Transformers, vLLM, Ollama or similar from the card's usage section; never Cloudflare, Databricks, Snowflake, Fireworks AI, OpenRouter, SambaNova, Red Hat, IBM. Don't link github.com.
- Never mention IBM Granite. Missing rubric elements are "the card doesn't state …", never "it can't".
