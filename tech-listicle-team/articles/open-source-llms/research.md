# Research: open-source-llms (scout, 2026-11-15)

## Inputs
- Brief: brief.md (URL /open-source-llms/, 7 tools, docs-based, house byline, noindex).
- Intent check: "open source llms" is commercial investigation. Searchers compare open-weight model families to self-host, run locally or fine-tune, so a ranked list of model families fits.
- Proposed secondary keywords: best open source llm, open weight models, self-hosted llm, local llm, open source llm for coding.
- Proposed audience: developers and engineering leads who self-host, run locally or fine-tune LLMs.
- Sources: publisher model cards on Hugging Face and Ollama library pages, all fetched 2026-11-15.
- Scope: each entry is a model family, scored on the flagship card named below. Pricing = free weights; no vendor plans or SSO apply.

## Candidates and excluded-vendor check
| Candidate | Publisher | Excluded? | Result |
|---|---|---|---|
| Qwen3 | Alibaba Qwen | No | Ranked #1 |
| gpt-oss | OpenAI | No | Ranked #2 |
| Mistral Small 3.2 | Mistral AI | No | Ranked #3 |
| Gemma 3 | Google | No (Google allowed) | Ranked #4 |
| Phi-4 | Microsoft | No (Microsoft allowed) | Ranked #5 |
| DeepSeek-V3.1 | DeepSeek | No | Ranked #6 |
| Llama 4 | Meta | No (Meta not listed; Cerebral Valley is a separate org) | Ranked #7 |
| Kimi K2 | Moonshot AI | No | Missed: Ollama page says it "was retired on June 16, 2026", no local tags |
| IBM Granite | IBM | YES (IBM listed) | Excluded; never mention |
| OLMo, GLM, Nemotron, Falcon | Ai2, Zhipu, NVIDIA, TII | No | Not scored this pass (no fetch today); keep off the page |

Hosts named: Hugging Face (allowed), Ollama (allowed). Never link github.com (excluded). Never name Cloudflare, Databricks, Snowflake, Fireworks AI, OpenRouter, SambaNova, CoreWeave, Lambda, Red Hat or IBM as hosts or integrations.

## Rubric
| Criterion | Weight | How it is scored |
|---|---|---|
| License terms | 25% | 10 = Apache 2.0 or MIT. 8 = MIT-style with added conditions. 6 = custom license with use limits or required acceptance. |
| Capability evidence | 25% | One point each, from the model card: stated context of 128K or more (documented extension counts), image input, a thinking or reasoning mode. 10 = all three, 8 = two, 6 = one or none. |
| Size range and hardware fit | 20% | From 10, minus 1 each missing: 3+ sizes in the Ollama library, a size under 10B, a stated single-GPU or memory figure on the card or library page. |
| Local footprint | 15% | Smallest Ollama download: 10 = under 16GB, 8 = under 70GB, 6 = larger. |
| Availability | 15% | 10 = publisher weights on Hugging Face plus an Ollama library listing; 6 = only one. |

Tie-break: the smaller local download ranks higher.

## Score sheet
Math: 0.25 License + 0.25 Capability + 0.20 Size + 0.15 Footprint + 0.15 Availability.

| Rank | Model | License | Capability | Size/hardware | Footprint | Availability | Score |
|---|---|---|---|---|---|---|---|
| 1 | Qwen3 | 10 (Q1) | 8: 131K via YaRN, thinking; no image (Q2, Q3) | 9: 8 sizes, 0.6B; no GPU figure (Q4) | 10: 0.6b tag (Q4) | 10 | 9.3 |
| 2 | gpt-oss | 10 (G1) | 6: reasoning only; no context stated on card, text only (G4) | 8: 2 sizes, none under 10B; 80GB GPU figure (G3, G5) | 10: 14GB (G5) | 10 | 8.6 |
| 3 | Mistral Small 3.2 | 10 (M1) | 6: image only; no context stated (M2) | 8: 1 size (24B); 55GB figure (M3, M4) | 10: 15GB (M4) | 10 | 8.6 (tie-break 15GB vs 14GB) |
| 4 | Gemma 3 | 6: Google usage license must be accepted (E1) | 8: 128K, image; no thinking mode (E2, E3) | 10: 5 sizes, 270m, "single GPU" (E4) | 10 (E4) | 10 | 8.5 |
| 5 | Phi-4 | 10 (P1) | 6: 16K, text only (P2) | 7: 1 size (14B), no figure (P3) | 10: 9.1GB (P3) | 10 | 8.4 |
| 6 | DeepSeek-V3.1 | 10 (D1) | 8: 128K, thinking; no image (D2, D3) | 7: 1 size (671B), no figure (D4) | 6: 404GB (D4) | 10 | 8.3 |
| 7 | Llama 4 | 6: custom license, 700M MAU cap (L1, L2) | 8: 10M context, multimodal; no thinking (L3, L4) | 8: 2 sizes, none under 10B; single H100 (L5, L6) | 8: 67GB (L6) | 10 | 7.8 |

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence |
|---|---|---|---|---|---|
| Q1 | Qwen3 is Apache 2.0 | https://huggingface.co/Qwen/Qwen3-235B-A22B | 1 | 2026-11-15 | "License: apache-2.0" |
| Q2 | Qwen3-235B: 235B total, 22B active; 32K native, 131K with YaRN | https://huggingface.co/Qwen/Qwen3-235B-A22B | 1 | 2026-11-15 | "Number of Parameters: 235B in total and 22B activated." / "Context Length: 32,768 natively and" |
| Q3 | Thinking on by default, switchable; 100+ languages | https://huggingface.co/Qwen/Qwen3-235B-A22B | 1 | 2026-11-15 | "By default, Qwen3 has thinking capabilities enabled" / "Support of 100+ languages and dialects" |
| Q4 | Ollama sizes 0.6b to 235b | https://ollama.com/library/qwen3 | 2 | 2026-11-15 | "Qwen3 is the latest generation of large language models in Qwen series" (tags 0.6b, 1.7b, 4b, 8b, 14b, 30b, 32b, 235b) |
| G1 | gpt-oss is Apache 2.0 | https://huggingface.co/openai/gpt-oss-120b | 1 | 2026-11-15 | "Build freely without copyleft restrictions or patent risk." |
| G2 | 117B params, 5.1B active | https://huggingface.co/openai/gpt-oss-120b | 1 | 2026-11-15 | "117B parameters with 5.1B active parameters" |
| G3 | 120b runs on one 80GB GPU | https://huggingface.co/openai/gpt-oss-120b | 1 | 2026-11-15 | "run on a single 80GB GPU (like NVIDIA H100 or AMD MI300X)" |
| G4 | Reasoning levels; evals on card | https://huggingface.co/openai/gpt-oss-120b | 1 | 2026-11-15 | "All evals were performed with the same MXFP4 quantization." |
| G5 | Ollama 20b 14GB, 120b 65GB; 20b runs in 16GB | https://ollama.com/library/gpt-oss | 2 | 2026-11-15 | "enables the smaller model to run on systems with as little as 16GB memory" |
| M1 | Mistral Small 3.2 is Apache 2.0, 24B | https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506 | 1 | 2026-11-15 | "License: apache-2.0" |
| M2 | Vision input | https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506 | 1 | 2026-11-15 | "Leverage the vision capabilities of Mistral-Small-3.2-24B-Instruct-2506" |
| M3 | About 55GB GPU RAM in bf16 | https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506 | 1 | 2026-11-15 | "requires ~55 GB of GPU RAM in bf16 or fp16" |
| M4 | Ollama 24b, 15GB; better function calling | https://ollama.com/library/mistral-small3.2 | 2 | 2026-11-15 | "improves on function calling, instruction following, and less repetition errors" |
| E1 | Gemma needs acceptance of Google's license | https://huggingface.co/google/gemma-3-27b-it | 1 | 2026-11-15 | "you’re required to review and agree to Google’s usage license." |
| E2 | 128K context (32K for 1B) | https://huggingface.co/google/gemma-3-27b-it | 1 | 2026-11-15 | "Gemma 3 has a large, 128K context window" |
| E3 | Text and image in; 140+ languages | https://huggingface.co/google/gemma-3-27b-it | 1 | 2026-11-15 | "handling text and image input and generating text output" / "multilingual support in over 140 languages" |
| E4 | Ollama sizes 270m to 27b; single GPU | https://ollama.com/library/gemma3 | 2 | 2026-11-15 | "The current, most capable model that runs on a single GPU." |
| P1 | Phi-4 is MIT | https://huggingface.co/microsoft/phi-4 | 1 | 2026-11-15 | "MIT" (Model Summary table) |
| P2 | 14B dense, 16K context, text only | https://huggingface.co/microsoft/phi-4 | 1 | 2026-11-15 | "14B parameters, dense decoder-only Transformer model" / "16K tokens" |
| P3 | Ollama 14b, 9.1GB | https://ollama.com/library/phi4 | 2 | 2026-11-15 | "Phi-4 is a 14B parameter, state-of-the-art open model from Microsoft." |
| D1 | DeepSeek-V3.1 weights MIT | https://huggingface.co/deepseek-ai/DeepSeek-V3.1 | 1 | 2026-11-15 | "This repository and the model weights are licensed under the MIT License." |
| D2 | 671B total, 37B active, 128K | https://huggingface.co/deepseek-ai/DeepSeek-V3.1 | 1 | 2026-11-15 | table cells "671B" / "37B" / "128K" |
| D3 | Hybrid thinking mode | https://huggingface.co/deepseek-ai/DeepSeek-V3.1 | 1 | 2026-11-15 | "One model supports both thinking mode and non-thinking mode by changing the chat template." |
| D4 | Ollama 671b, 404GB | https://ollama.com/library/deepseek-v3.1 | 2 | 2026-11-15 | "a hybrid model that supports both thinking mode and non-thinking mode" |
| L1 | Llama 4 Community License | https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct | 1 | 2026-11-15 | "A custom commercial license, the Llama 4 Community License Agreement" |
| L2 | 700M MAU clause | https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct | 1 | 2026-11-15 | "is greater than 700 million monthly active users in the preceding calendar month, you must request a license from Meta" |
| L3 | Natively multimodal | https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct | 1 | 2026-11-15 | "natively multimodal AI models that enable text and multimodal experiences" |
| L4 | Scout 17B active / 109B total, 10M context | https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct | 1 | 2026-11-15 | "a 17 billion parameter model with 16 experts" (table: 10M) |
| L5 | Scout fits one H100 with int4 | https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct | 1 | 2026-11-15 | "can fit within a single H100 GPU with on-the-fly int4 quantization" |
| L6 | Ollama 16x17b 67GB, 128x17b 245GB | https://ollama.com/library/llama4 | 2 | 2026-11-15 | "Meta's latest collection of multimodal models." |
| K1 | Kimi K2 retired on Ollama | https://ollama.com/library/kimi-k2 | 2 | 2026-11-15 | "was retired on June 16, 2026" |

## Gaps
- Quotes came through a fetch summarizer; source-check.mjs must confirm exact strings. Tag lists and table cells are not sentences.
- The gpt-oss card fetched today stated no context length; claim none without a fresh source.
- Integrations not sourced: fetch each card's usage section (Transformers, vLLM, Ollama) before writing INTEGRATIONS.

## Group c (writer, re-fetched 2026-11-15)
| ID | Claim | Source | Tier | Fetched | Snippet |
|---|---|---|---|---|---|
| D5 | SWE Verified agent mode 66.0 | https://huggingface.co/deepseek-ai/DeepSeek-V3.1 | 1 | 2026-11-15 | "SWE Verified (Agent mode) | 66.0 | 45.4 | - | 44.6" |
| D6 | Tool calling improved | https://huggingface.co/deepseek-ai/DeepSeek-V3.1 | 1 | 2026-11-15 | "the model's performance in tool usage and agent tasks has significantly improved" |
| D7 | UE8M0 FP8 training | https://huggingface.co/deepseek-ai/DeepSeek-V3.1 | 1 | 2026-11-15 | "trained using the UE8M0 FP8 scale data format on both model weights and activations" |
| D8 | Transformers usage | https://huggingface.co/deepseek-ai/DeepSeek-V3.1 | 1 | 2026-11-15 | "library_name: transformers" |
| D4r | Ollama 404GB re-checked | https://ollama.com/library/deepseek-v3.1 | 2 | 2026-11-15 | "404GB" |
| L7 | 12 languages | https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct | 1 | 2026-11-15 | "Arabic, English, French, German, Hindi, Indonesian, Italian, Portuguese, Spanish, Tagalog, Thai, and Vietnamese" |
| L8 | Maverick BF16 and FP8 | https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct | 1 | 2026-11-15 | "the Llama 4 Maverick model is released as both BF16 and FP8 quantized weights" |
| L9 | Maverick 128 experts | https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct | 1 | 2026-11-15 | "Llama 4 Maverick, a 17 billion parameter model with 128 experts" |
| L6r | Ollama 67GB / 245GB re-checked | https://ollama.com/library/llama4 | 2 | 2026-11-15 | "67GB" / "245GB" |
| L1-L5r | L1–L5 snippets re-fetched verbatim from card | https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct | 1 | 2026-11-15 | all matched |

## Group b (writer, refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence |
|---|---|---|---|---|---|
| E5 | Gemma 3 140+ languages, 5 sizes 270M-27B | https://ollama.com/library/gemma3 | 2 | 2026-11-15 | "Available in 270M, 1B, 4B, 12B, and 27B parameter sizes" |
| E6 | Smallest Gemma 3 download 292MB | https://ollama.com/library/gemma3 | 2 | 2026-11-15 | gemma3:270m tag size cell "292MB" |
| E7 | Card usage shows Transformers | https://huggingface.co/google/gemma-3-27b-it | 1 | 2026-11-15 | "pip install -U transformers accelerate" |
| P4 | Phi-4 training data | https://huggingface.co/microsoft/phi-4 | 1 | 2026-11-15 | "blend of synthetic datasets, data from filtered public domain websites" |
| P5 | Phi-4 primary uses | https://huggingface.co/microsoft/phi-4 | 1 | 2026-11-15 | "Memory/compute constrained environments. 2. Latency bound scenarios. 3. Reasoning and logic." |
| P6 | Card usage shows Transformers | https://huggingface.co/microsoft/phi-4 | 1 | 2026-11-15 | "pipeline = transformers.pipeline(" |
| P7 | Phi-4 16K context on Ollama | https://ollama.com/library/phi4 | 2 | 2026-11-15 | "9.1GB · 16K context window · Text" |

## Group a (writer, re-fetched 2026-11-15 from raw README.md and Ollama HTML)
| ID | Claim | Source URL | Tier | Accessed | Evidence |
|---|---|---|---|---|---|
| QA1 | Context 32,768 native, 131,072 with YaRN | https://huggingface.co/Qwen/Qwen3-235B-A22B | 1 | 2026-11-15 | "Context Length: 32,768 natively and [131,072 tokens with YaRN]" |
| QA2 | Qwen3 integrations | https://huggingface.co/Qwen/Qwen3-235B-A22B | 1 | 2026-11-15 | "you can use `sglang>=0.4.6.post1` or `vllm>=0.8.5`" / "applications such as Ollama, LMStudio, MLX-LM, llama.cpp, and KTransformers have also supported Qwen3." |
| GA1 | Reasoning effort levels | https://huggingface.co/openai/gpt-oss-120b | 1 | 2026-11-15 | "Easily adjust the reasoning effort (low, medium, high)" |
| GA2 | Full chain-of-thought; Apache 2.0 | https://huggingface.co/openai/gpt-oss-120b | 1 | 2026-11-15 | "Gain complete access to the model’s reasoning process" / "Permissive Apache 2.0 license: Build freely without copyleft restrictions" |
| GA3 | 20b within 16GB | https://huggingface.co/openai/gpt-oss-120b | 1 | 2026-11-15 | "the `gpt-oss-20b` model run within 16GB of memory" |
| GA4 | Integrations Transformers, vLLM, Ollama | https://huggingface.co/openai/gpt-oss-120b | 1 | 2026-11-15 | section headings "## Transformers", "## vLLM", "## Ollama" |
| MA1 | Function calling template more robust | https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506 | 1 | 2026-11-15 | "Small-3.2's function calling template is more robust" |
| MA2 | Fewer repetitions | https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506 | 1 | 2026-11-15 | "Small-3.2 produces less infinite generations or repetitive answers" |
| MA3 | vLLM recommended, Transformers | https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506 | 1 | 2026-11-15 | "We recommend using this model with [vLLM]" |
| MA4 | Ollama 15GB | https://ollama.com/library/mistral-small3.2 | 2 | 2026-11-15 | tag table "15GB" |
