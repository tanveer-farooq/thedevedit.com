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
- **INTEGRATIONS:** Hugging Face Transformers, vLLM and Ollama, per the [gpt-oss model card](https://huggingface.co/openai/gpt-oss-120b).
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
- **INTEGRATIONS:** vLLM (recommended) and Hugging Face Transformers, per the [Mistral Small 3.2 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506).
- **PRICING:** As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for your own hardware.
- **PROS:**
  - Apache 2.0 with image input.
  - 15GB Ollama download.
  - Function calling examples on the card.
- **CONS:**
  - Only one size, 24B.
  - The card doesn't state a context length.
  - The card doesn't state a thinking mode.
- **SCORE BREAKDOWN:** License terms 10 · Capability evidence 6 · Size range and hardware 8 · Local footprint 10 · Availability 10
