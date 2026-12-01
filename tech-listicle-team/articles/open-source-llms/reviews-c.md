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
- **INTEGRATIONS:** Hugging Face Transformers, per the [model card's usage section](https://huggingface.co/deepseek-ai/DeepSeek-V3.1), and an [Ollama library build](https://ollama.com/library/deepseek-v3.1).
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
