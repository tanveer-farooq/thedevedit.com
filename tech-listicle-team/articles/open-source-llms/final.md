---
title: "The 7 best open source LLMs for 2026"
seo_title: "Best open source LLMs | TheDevEdit"
meta_description: "The 7 best open source LLMs for 2026, scored from publisher model cards on license terms, capability evidence, sizes, local footprint and availability. Checked Nov 15, 2026."
slug: open-source-llms
url: /open-source-llms/
canonical: https://thedevedit.com/open-source-llms/
robots: noindex (brief Human input 7, for now)
category: ai
content_type: tools
structure: page-structures.md section 1 (layout of 2026-11-15; docs-based evaluation, house byline)
primary_keyword: open source llms
secondary_keywords:
  - best open source llm
  - open weight models
  - self-hosted llm
  - local llm
search_intent: "commercial investigation (proposed)"
target_audience: "(proposed) developers and engineering leads who self-host, run locally or fine-tune LLMs"
last_updated: 2026-11-15
item_count: 7
word_count: 2543
read_time: "12 min"
revision: 0
author: Sameer Misger
research: research.md
jump_to_tool:
  - "Qwen3"
  - "gpt-oss"
  - "Mistral Small 3.2"
  - "Gemma 3"
  - "Phi-4"
  - "DeepSeek-V3.1"
  - "Llama 4"
---

<!-- 1.1 HEADER -->

`// BEST-OF LIST` · `UPDATED NOV 15, 2026`

# The 7 best open source LLMs for 2026

Open source LLMs are models whose weights you can download, run and fine-tune on your own hardware. We ranked 7 families from publisher model cards and Ollama pages, scoring license terms, capabilities, sizes and local footprint.

Sameer Misger · 12 min read · 7 tools reviewed · prices checked Nov 15, 2026

<!-- 1.2 -->

`// THE SHORT ANSWER`

Qwen3 is the best open source LLM for most teams on our rubric (9.3/10). It ships under Apache 2.0 in eight Ollama sizes from 0.6B to 235B, with a switchable thinking mode and 131K context via YaRN.

Pick gpt-oss for reasoning on one GPU or Gemma 3 for small multimodal models.

- **BEST OVERALL** · `Qw` **Qwen3** · Apache 2.0 in eight sizes, from 0.6B up to 235B. · [Visit site ↗](https://huggingface.co/Qwen/Qwen3-235B-A22B) · Read review [LINK PENDING: /qwen3-review/]
- **BEST FOR ONE GPU** · `Go` **gpt-oss** · 120b fits one 80GB GPU; the 20b download is 14GB. · [Visit site ↗](https://huggingface.co/openai/gpt-oss-120b) · Read review [LINK PENDING: /gpt-oss-review/]
- **BEST MULTIMODAL** · `Ge` **Gemma 3** · Text and image input, from a 292MB build up to 27B. · [Visit site ↗](https://huggingface.co/google/gemma-3-27b-it) · Read review [LINK PENDING: /gemma-3-review/]

<!-- 1.3 rubric table only; feeds the "How we score" note -->

<a id="how-we-evaluated"></a>

`// HOW WE EVALUATED`

## Seven open model families, one published rubric.

On November 15, 2026 we reviewed each family's publisher model card on Hugging Face and its Ollama library page. We did not download, run or benchmark any model, and no publisher saw this article before publication.

Each candidate needed publisher weights and a current local listing. Kimi K2 missed because its Ollama listing was retired.

| Criterion | Weight | How it is scored |
|---|---|---|
| License terms | 25% | 10 = Apache 2.0 or MIT. 8 = MIT-style with added conditions. 6 = custom license with use limits or required acceptance. |
| Capability evidence | 25% | From the model card: stated context of 128K or more, image input, a thinking or reasoning mode. 10 = all three, 8 = two, 6 = one or none. |
| Size range and hardware fit | 20% | From 10, minus 1 each missing: 3+ sizes in the Ollama library, a size under 10B, a stated single-GPU or memory figure. |
| Local footprint | 15% | Smallest Ollama download: 10 = under 16GB, 8 = under 70GB, 6 = larger. |
| Availability | 15% | 10 = publisher weights on Hugging Face plus an Ollama library listing; 6 = only one. |

<!-- 1.4 -->

`// COMPARISON TABLE`

## Best open source LLMs compared

Filters: none (all 7 have free weights, run self-hosted and have no business plan with SSO). Sort: Our ranking · Rating. Tick up to 3 tools to compare side by side.

| TOOL | BEST FOR | PRICING (as of Nov 2026) | FREE TIER | DEPLOYMENT | BUSINESS PLAN WITH SSO | SCORE | |
|---|---|---|---|---|---|---|---|
| #1 `Qw` Qwen3 | All-round open family | Free weights (Apache 2.0) | Yes (open weights) | Self-hosted, 0.6B to 235B | No | 9.3 | [Visit ↗](https://huggingface.co/Qwen/Qwen3-235B-A22B) |
| #2 `Go` gpt-oss | Reasoning on one GPU | Free weights (Apache 2.0) | Yes (open weights) | Self-hosted, 20B and 120B | No | 8.6 | [Visit ↗](https://huggingface.co/openai/gpt-oss-120b) |
| #3 `Mi` Mistral Small 3.2 | Function calling with vision | Free weights (Apache 2.0) | Yes (open weights) | Self-hosted, 24B | No | 8.6 | [Visit ↗](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) |
| #4 `Ge` Gemma 3 | Small multimodal models | Free weights (Gemma terms) | Yes (open weights) | Self-hosted, 270M to 27B | No | 8.5 | [Visit ↗](https://huggingface.co/google/gemma-3-27b-it) |
| #5 `Ph` Phi-4 | Compact MIT model | Free weights (MIT) | Yes (open weights) | Self-hosted, 14B | No | 8.4 | [Visit ↗](https://huggingface.co/microsoft/phi-4) |
| #6 `De` DeepSeek-V3.1 | Large MIT model for servers | Free weights (MIT) | Yes (open weights) | Self-hosted, 671B | No | 8.3 | [Visit ↗](https://huggingface.co/deepseek-ai/DeepSeek-V3.1) |
| #7 `Ll` Llama 4 | Very long context | Free weights (Llama 4 Community License) | Yes (open weights) | Self-hosted, 16x17B and 128x17B | No | 7.8 | [Visit ↗](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct) |

Licenses and sizes checked by hand on Nov 15, 2026 from publisher model cards and Ollama library pages; running costs depend on your hardware.

How we score: license terms 25% · capability evidence 25% · size range and hardware fit 20% · local footprint 15% · availability 15%. Editorial scores from official model cards, not hands-on tests.

Vendors can't pay for a ranking. Some links earn us a commission.

<!-- Empty filter state (template text): "No tools match this filter." -->

<!-- 1.5 Sponsored slot: optional, omitted -->

`// THE REVIEWS`

## The 7 best open source LLMs, reviewed

`#1` `Qw`

### Qwen3

**Best all-round open model family** · **9.3 /10** (editorial score) · [Visit Qwen3 ↗](https://huggingface.co/Qwen/Qwen3-235B-A22B)

Qwen3 is an Apache 2.0 model family from 0.6B to 235B parameters, with a switchable thinking mode and 131K context.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Qwen3 earns full marks on license, footprint and availability. The [model card](https://huggingface.co/Qwen/Qwen3-235B-A22B) is Apache 2.0, and the [Ollama library](https://ollama.com/library/qwen3) offers eight sizes from 0.6b to 235b.
- **WHO IT'S FOR:** Teams that want one license and one model family from laptop prototypes to multi-GPU servers.
- **STANDOUT FEATURES:**
  - **Thinking mode:** ["By default, Qwen3 has thinking capabilities enabled"](https://huggingface.co/Qwen/Qwen3-235B-A22B), and you can switch it off.
  - **Long context:** ["32,768 natively and 131,072 tokens with YaRN"](https://huggingface.co/Qwen/Qwen3-235B-A22B) on the flagship card.
  - **Mixture of experts:** the flagship has 235B total parameters with 22B activated.
  - **Multilingual:** the card claims ["Support of 100+ languages and dialects"](https://huggingface.co/Qwen/Qwen3-235B-A22B).
- **INTEGRATIONS:** Hugging Face Transformers, vLLM, SGLang, Ollama, LMStudio, MLX-LM, llama.cpp and KTransformers, per the [Qwen3 model card](https://huggingface.co/Qwen/Qwen3-235B-A22B).
- **PRICING:** As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for your own hardware.
- **PROS:**
  - Apache 2.0 across the family.
  - Eight Ollama sizes, starting at 0.6B.
  - Thinking mode toggles per request.
- **CONS:**
  - The card doesn't state image input.
  - Native context is 32K; 131K needs YaRN.
  - The card doesn't state a GPU memory figure.
- **SCORE BREAKDOWN:** License terms 10 · Capability evidence 8 · Size range and hardware 9 · Local footprint 10 · Availability 10

`#2` `Go`

### gpt-oss

**Best for reasoning on one GPU** · **8.6 /10** (editorial score) · [Visit gpt-oss ↗](https://huggingface.co/openai/gpt-oss-120b)

gpt-oss is an Apache 2.0 reasoning model pair from OpenAI, with a 120B model for one 80GB GPU and a 20B model.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** gpt-oss earns full marks on license, footprint and availability. The [model card](https://huggingface.co/openai/gpt-oss-120b) states the 120b fits a single 80GB GPU, and the [Ollama page](https://ollama.com/library/gpt-oss) lists the 20b at 14GB.
- **WHO IT'S FOR:** Developers who want an adjustable reasoning model on one data-center GPU or a 16GB machine.
- **STANDOUT FEATURES:**
  - **Configurable reasoning effort:** you can ["adjust the reasoning effort (low, medium, high)"](https://huggingface.co/openai/gpt-oss-120b) per use case.
  - **Single-GPU fit:** the 120b runs ["on a single 80GB GPU (like NVIDIA H100 or AMD MI300X)"](https://huggingface.co/openai/gpt-oss-120b).
  - **Sparse model:** 117B parameters with 5.1B active parameters.
  - **Full chain-of-thought:** the card gives complete access to the model's reasoning for debugging.
- **INTEGRATIONS:** Hugging Face Transformers, vLLM, PyTorch/Triton reference code, Ollama and LM Studio, per the [gpt-oss model card](https://huggingface.co/openai/gpt-oss-120b).
- **PRICING:** As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for your own hardware.
- **PROS:**
  - Apache 2.0 with no copyleft terms.
  - The 20b runs within 16GB of memory.
  - Three reasoning effort levels.
- **CONS:**
  - The card doesn't state a context length.
  - The card doesn't state image input.
  - Only two sizes, none under 10B.
- **SCORE BREAKDOWN:** License terms 10 · Capability evidence 6 · Size range and hardware 8 · Local footprint 10 · Availability 10

`#3` `Mi`

### Mistral Small 3.2

**Best for function calling with vision** · **8.6 /10** (editorial score) · [Visit Mistral Small 3.2 ↗](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)

Mistral Small 3.2 is a 24B Apache 2.0 model from Mistral AI with image input and a more robust function calling template.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Mistral Small 3.2 earns full marks on license, footprint and availability. The [model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) is Apache 2.0 with vision input, and the [Ollama page](https://ollama.com/library/mistral-small3.2) lists a 15GB download.
- **WHO IT'S FOR:** Teams building tool-calling agents that also need to read images, on one model.
- **STANDOUT FEATURES:**
  - **Function calling:** the card says its ["function calling template is more robust"](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) than 3.1.
  - **Vision input:** the card shows how to ["Leverage the vision capabilities"](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) of the model.
  - **Fewer repetitions:** it ["produces less infinite generations or repetitive answers"](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506).
  - **Stated memory figure:** it needs about 55 GB of GPU RAM in bf16 or fp16.
- **INTEGRATIONS:** vLLM (recommended) and Hugging Face Transformers, per the [Mistral Small 3.2 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506), plus a 24B [Ollama library build](https://ollama.com/library/mistral-small3.2).
- **PRICING:** As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for hardware. Mistral's API [deprecated it](https://docs.mistral.ai/models/mistral-small-3-2-25-06) for Mistral Small 4 on April 30, 2026.
- **PROS:**
  - Apache 2.0 with image input.
  - 15GB Ollama download.
  - Function calling examples on the card.
- **CONS:**
  - Only one size, 24B.
  - Deprecated on Mistral's API since April 30, 2026.
  - The card doesn't state a context length.
- **SCORE BREAKDOWN:** License terms 10 · Capability evidence 6 · Size range and hardware 8 · Local footprint 10 · Availability 10

`#4` `Ge`

### Gemma 3

**Best for small multimodal models** · **8.5 /10** (editorial score) · [Visit Gemma 3 ↗](https://huggingface.co/google/gemma-3-27b-it)

Gemma 3 is Google's multimodal open model family, from a 292MB 270M build to a 27B model that runs on one GPU.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Gemma 3 scores full marks on size range, footprint and availability. The [model card](https://huggingface.co/google/gemma-3-27b-it) lists a 128K context and image input, and Ollama lists five sizes from 270M to 27B.
- **WHO IT'S FOR:** Developers who need image input on laptops or a single GPU and accept a custom license.
- **STANDOUT FEATURES:**
  - **Image input:** the models handle ["text and image input and generating text output"](https://huggingface.co/google/gemma-3-27b-it).
  - **Long context:** ["Gemma 3 has a large, 128K context window"](https://huggingface.co/google/gemma-3-27b-it), though the 1B build is shorter.
  - **Many languages:** the card cites multilingual support in over 140 languages.
  - **Single-GPU flagship:** Ollama calls 27B ["the current, most capable model that runs on a single GPU."](https://ollama.com/library/gemma3)
- **INTEGRATIONS:** Hugging Face Transformers, Kaggle and Vertex AI Model Garden, per the [Gemma 3 model card](https://huggingface.co/google/gemma-3-27b-it), llama.cpp via Google's [QAT GGUF build](https://huggingface.co/google/gemma-3-27b-it-qat-q4_0-gguf), and the [Ollama library](https://ollama.com/library/gemma3) lists every size.
- **PRICING:** As of Nov 2026, weights are free under Google's Gemma usage license, which you must accept on Hugging Face.
- **PROS:**
  - Five sizes, from 270M to 27B.
  - Smallest Ollama download is 292MB.
  - Text and image input from 4B up.
- **CONS:**
  - Custom license must be accepted before download.
  - The card doesn't state a thinking mode.
  - The 1B model's context is 32K, not 128K.
- **SCORE BREAKDOWN:** License terms 6 · Capability evidence 8 · Size range and hardware 10 · Local footprint 10 · Availability 10

`#5` `Ph`

### Phi-4

**Best compact MIT-licensed model** · **8.4 /10** (editorial score) · [Visit Phi-4 ↗](https://huggingface.co/microsoft/phi-4)

Phi-4 is Microsoft's 14B dense text model under the MIT license, trained heavily on synthetic data and shipped as a 9.1GB Ollama download.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Phi-4 earns full marks on license, footprint and availability. The [model card](https://huggingface.co/microsoft/phi-4) lists MIT terms, and Ollama's single 14B build is 9.1GB.
- **WHO IT'S FOR:** Teams that want permissive terms and a mid-size model for memory-limited or latency-bound apps.
- **STANDOUT FEATURES:**
  - **Permissive license:** MIT, with no usage caps or acceptance gate on the card.
  - **Dense 14B design:** ["14B parameters, dense decoder-only Transformer model"](https://huggingface.co/microsoft/phi-4).
  - **Synthetic training data:** built on a ["blend of synthetic datasets, data from filtered public domain websites"](https://huggingface.co/microsoft/phi-4) and books.
  - **Constrained targets:** the card names memory/compute constrained and latency-bound scenarios as primary uses.
- **INTEGRATIONS:** Hugging Face Transformers, per the [model card](https://huggingface.co/microsoft/phi-4), llama.cpp via Microsoft's [GGUF build](https://huggingface.co/microsoft/phi-4-gguf), ONNX Runtime via its [ONNX build](https://huggingface.co/microsoft/phi-4-onnx), and a 14B build in the [Ollama library](https://ollama.com/library/phi4).
- **PRICING:** As of Nov 2026, weights are free under the MIT license.
- **PROS:**
  - MIT license with no acceptance gate.
  - Ollama download is only 9.1GB.
  - Card lists reasoning and logic as a primary use.
- **CONS:**
  - Context is 16K tokens, shortest in this list.
  - Text only; the card lists no image input.
  - Only one size, and no stated GPU figure.
- **SCORE BREAKDOWN:** License terms 10 · Capability evidence 6 · Size range and hardware 7 · Local footprint 10 · Availability 10

`#6` `De`

### DeepSeek-V3.1

**Best large MIT model for servers** · **8.3 /10** (editorial score) · [Visit DeepSeek-V3.1 ↗](https://huggingface.co/deepseek-ai/DeepSeek-V3.1)

DeepSeek-V3.1 is an MIT-licensed 671B model with 37B active parameters that runs thinking and non-thinking modes in one checkpoint.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** It pairs a full-marks license with strong published results. The card states the weights are ["licensed under the MIT License"](https://huggingface.co/deepseek-ai/DeepSeek-V3.1) and reports 66.0 on SWE Verified in agent mode. Its size is the trade-off.
- **WHO IT'S FOR:** Teams with multi-GPU servers who want a permissively licensed model for coding and agent work.
- **STANDOUT FEATURES:**
  - **Hybrid thinking:** ["One model supports both thinking mode and non-thinking mode"](https://huggingface.co/deepseek-ai/DeepSeek-V3.1) by changing the chat template.
  - **Tool calling:** the card says tool usage and agent tasks improved through post-training optimization.
  - **128K context:** the model table lists 671B total, 37B activated and a 128K context length.
  - **FP8 weights:** trained with the UE8M0 FP8 scale format on weights and activations.
- **INTEGRATIONS:** Hugging Face Transformers, per the [model card's usage section](https://huggingface.co/deepseek-ai/DeepSeek-V3.1), an [Ollama library build](https://ollama.com/library/deepseek-v3.1), and SGLang, vLLM, LMDeploy and TensorRT-LLM, per the [DeepSeek-V3 model card](https://huggingface.co/deepseek-ai/DeepSeek-V3) for the shared architecture.
- **PRICING:** As of Nov 2026, the weights are free to download under the MIT License.
- **PROS:**
  - MIT license covers code and weights.
  - One checkpoint handles thinking and non-thinking chat.
  - Published agent coding scores beat DeepSeek R1 0528.
- **CONS:**
  - The Ollama 671b download is 404GB.
  - No small sizes ship in this family.
  - The card doesn't state minimum GPU requirements.
- **SCORE BREAKDOWN:** License terms 10 · Capability evidence 8 · Size range and hardware 7 · Local footprint 6 · Availability 10

`#7` `Ll`

### Llama 4

**Best for very long context** · **7.8 /10** (editorial score) · [Visit Llama 4 ↗](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct)

Llama 4 is Meta's natively multimodal model family, with Scout offering a 10M-token context window and fitting one H100 at int4.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Scout's 10M context is the longest on this list. The card says Scout ["can fit within a single H100 GPU with on-the-fly int4 quantization"](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct). Its custom license costs it points.
- **WHO IT'S FOR:** Developers who need long-document or multi-image input and can accept Meta's license terms.
- **STANDOUT FEATURES:**
  - **Two sizes:** Scout uses 16 experts and Maverick 128, both with 17B active parameters.
  - **Native multimodality:** ["natively multimodal AI models that enable text and multimodal experiences"](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct).
  - **12 languages:** the card lists Arabic, English, French, German, Hindi, Spanish, Thai and more.
  - **Quantized releases:** Maverick ships as both BF16 and FP8 quantized weights.
- **INTEGRATIONS:** Hugging Face Transformers, per the [model card](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct), and [Ollama builds](https://ollama.com/library/llama4) of both sizes.
- **PRICING:** As of Nov 2026, the weights are free under the Llama 4 Community License Agreement.
- **PROS:**
  - Scout offers a 10M-token context window.
  - Scout fits one H100 with int4.
  - Text and image input in both sizes.
- **CONS:**
  - Services above 700M monthly users need Meta's license.
  - Custom license, not Apache 2.0 or MIT.
  - Smallest Ollama download is still 67GB.
- **SCORE BREAKDOWN:** License terms 6 · Capability evidence 8 · Size range and hardware 8 · Local footprint 8 · Availability 10

`// FAQ`

## FAQs about open source LLMs

**What is an open source LLM?**
An open source LLM is a language model whose weights the publisher releases for download, so you can run and fine-tune it yourself. Licenses vary: Qwen3, gpt-oss and Mistral Small 3.2 use Apache 2.0, Phi-4 and DeepSeek-V3.1 use MIT, and Gemma 3 and Llama 4 use custom terms.

**Which open source LLM runs on a laptop?**
Gemma 3, Qwen3 and Phi-4 have the smallest local downloads on this list. Gemma 3's 270M build is 292MB on Ollama, Qwen3 starts at 0.6B, and Phi-4's single 14B build is 9.1GB.

**Can I use open source LLMs commercially?**
Usually yes, but check each license. Apache 2.0 and MIT models carry few conditions, Gemma 3 requires accepting Google's terms on Hugging Face, and Llama 4 services above 700M monthly users need a license from Meta.

**Which open source LLM has the longest context window?**
Llama 4 Scout has the longest, with a 10M-token context window. Qwen3 reaches 131K tokens with YaRN, while Gemma 3 and DeepSeek-V3.1 list 128K and Phi-4 lists 16K.

**Do I need a GPU to run an open source LLM?**
Not for the smallest models, but larger ones need serious GPUs. gpt-oss-120b fits one 80GB GPU, Mistral Small 3.2 needs about 55 GB of GPU RAM in bf16, and DeepSeek-V3.1's Ollama download is 404GB.

<!-- 1.10 -->

**About the author**

Sameer Misger, Writer and reviewer, AI and developer tools. Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first.

<!-- Submit CTA: "against the same rubric" replaces the template's "with the same suite" (no test suite was used). -->

**Built an open source LLM? Send it in.** We review every submission against the same rubric. Listing is free. Get your tool listed [LINK PENDING: submit page, URL not set]
