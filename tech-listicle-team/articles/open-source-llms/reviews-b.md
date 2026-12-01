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
- **INTEGRATIONS:** The card's usage section shows Hugging Face Transformers, and the [Ollama library](https://ollama.com/library/gemma3) lists every size.
- **PRICING:** As of Nov 2026, weights are free under Google's Gemma usage license, which you must accept on Hugging Face.
- **PROS:**
  - Five sizes, from 270M to 27B.
  - Smallest Ollama download is 292MB.
  - Text and image input across the family.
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
- **INTEGRATIONS:** The card's usage example uses Hugging Face Transformers, and the [Ollama library](https://ollama.com/library/phi4) lists a 14B build.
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
