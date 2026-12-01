VERDICT: PASS

# Audit 1, group C (tools #6 DeepSeek-V3.1, #7 Llama 4), 2026-11-15

Lint: 0 FAIL, 13 WARN. In scope: DeepSeek-V3.1 INTEGRATIONS 3 items; Llama 4 INTEGRATIONS 3 items and 175 words below the card (WARN only, aim 180-260).
Sources: cached pages fetched 2026-11-15 for huggingface.co/deepseek-ai/DeepSeek-V3.1, ollama.com/library/deepseek-v3.1, huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct, ollama.com/library/llama4. source-check MISSING D8 ("library_name: transformers") is present in the page JSON and the card has a "Usage Example" with `import transformers`, so the claim holds.
Excluded vendors: neither DeepSeek nor Meta/Llama is on excluded-vendors.md.

## Claims verified
- DeepSeek: MIT License for repo and weights; 671B total / 37B activated / 128K; hybrid thinking quote exact; tool usage and agent tasks improved via post-training; UE8M0 FP8 on weights and activations; SWE Verified agent mode 66.0 (V3.1) vs 44.6 (R1 0528); Ollama 671b = 404GB, single size; Transformers usage example on card.
- Llama 4: single-H100 int4 quote exact; Scout 10M context; 16 / 128 experts, 17B active; multimodal quote exact; 12 languages incl. Arabic, Hindi, Thai; Maverick BF16 + FP8; 700M MAU clause; Llama 4 Community License Agreement; Ollama llama4:16x17b 67GB, 128x17b 245GB, text+image; card has "How to use with transformers".

## Rubric math
- DeepSeek: 10x.25 + 8x.25 + 7x.20 + 6x.15 + 10x.15 = 8.3 (matches). Capability 8 (128K + thinking, no image). Size 7 (one size, none under 10B, no stated GPU figure). Footprint 6 (404GB).
- Llama 4: 6x.25 + 8x.25 + 8x.20 + 8x.15 + 10x.15 = 7.8 (matches). Capability 8 (10M + image, no thinking mode). Size 8 (two sizes, none under 10B, single-H100 stated). Footprint 8 (67GB < 70GB).

## Fixes
None required. Optional copy (WARN only, not blocking):
- copy: `  - Text and image input in both sizes.` -> `  - Text and image input in both Scout and Maverick.`
