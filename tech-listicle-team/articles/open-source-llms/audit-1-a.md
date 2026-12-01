VERDICT: PASS

# Audit 1-a: open-source-llms (2026-11-15, group mode, scope #1-#3 + dek, short answer, quick picks, table, FAQ, E-E-A-T, intent)

Lint: 0 FAIL, 13 WARN (meta length, "robust" x1, integration counts, word counts below card). source-check: 15/15 links OK. Hand-checked the MISSING/PARTIAL rows against cache: GA3 ("gpt-oss-20b model run within 16GB of memory"), GA4 (Transformers, vLLM, Ollama sections) and QA2 (sglang/vllm versions) are all present in today's cached pages; split-string misses only.

## Claims verified (cache of Nov 15, 2026)
- Qwen3: Apache 2.0; thinking on by default and switchable; 32,768 native / 131,072 with YaRN; 235B total, 22B activated; 100+ languages; integrations list (Transformers, vLLM, SGLang, Ollama, LMStudio, MLX-LM, llama.cpp, KTransformers) on card; Ollama sizes 0.6b, 1.7b, 4b, 8b, 14b, 30b, 32b, 235b = eight. OK.
- gpt-oss: Apache 2.0, no copyleft; 120b on single 80GB GPU (H100 / MI300X); 117B / 5.1B active; reasoning effort low/medium/high; full chain-of-thought; 20b within 16GB; card sections Transformers, vLLM, Ollama; Ollama 20b 14GB, 120b 65GB. Card states no context length (128K appears only on Ollama), so the con holds. OK.
- Mistral Small 3.2: Apache 2.0; "function calling template is more robust"; "Leverage the vision capabilities"; "produces less infinite generations or repetitive answers"; ~55 GB GPU RAM bf16/fp16; vLLM (recommended) and Transformers; Ollama 24b 15GB, Text+Image. OK.
- FAQ, short answer, quick picks, table: consistent with the reviews and cache. Nothing stronger than sources.

## Rubric math
- Qwen3: 2.5 + 2.0 + 1.8 + 1.5 + 1.5 = 9.3 (size 9: only memory figure missing). OK.
- gpt-oss: 2.5 + 1.5 + 1.6 + 1.5 + 1.5 = 8.6 (capability 6: one of three; size 8: <3 sizes, none under 10B). OK.
- Mistral Small 3.2: 2.5 + 1.5 + 1.6 + 1.5 + 1.5 = 8.6 (capability 6: image only; size 8). OK. Tie with #2 is stated by equal scores; order acceptable.

## Exclusions, E-E-A-T, intent
- No excluded-vendors.md entry appears (Alibaba/Qwen, OpenAI, Mistral, Google, Microsoft, DeepSeek, Meta, Hugging Face, Ollama all clear).
- Docs-based method and "did not download, run or benchmark" disclosed; house byline; no hands-on claims; noindex kept. Commercial-investigation intent met by short answer, picks and table.

## Fixes (copy, optional)
- copy: `meta_description: "The 7 best open source LLMs for 2026, scored from publisher model cards on license terms, capability evidence, sizes, local footprint and availability. Checked Nov 15, 2026."` -> `meta_description: "The 7 best open source LLMs for 2026, scored from publisher model cards on license, capabilities, sizes, local footprint and availability."`
- copy: `with image input and a more robust function calling template.` -> `with image input and an improved function calling template.`
