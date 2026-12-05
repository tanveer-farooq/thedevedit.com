// Generated from open-source-llms/final.md by final-to-content.mjs. Edit final.md, not this file.
export default {
 "cat": "ai",
 "crumb": "Best open source LLMs",
 "updated": "UPDATED NOV 15, 2026",
 "h1": "The 7 best open source LLMs",
 "h1Muted": "for 2026",
 "dek": "Open source LLMs are models whose weights you can download, run and fine-tune on your own hardware. We ranked 7 families from publisher model cards and Ollama pages, scoring license terms, capabilities, sizes and local footprint.",
 "meta": "12 min read · 7 tools reviewed · prices checked Nov 15, 2026",
 "seo": {
  "title": "Best open source LLMs | TheDevEdit",
  "description": "The 7 best open source LLMs for 2026, scored from publisher model cards on license terms, capability evidence, sizes, local footprint and availability. Checked Nov 15, 2026.",
  "canonical": "https://thedevedit.com/open-source-llms/",
  "datePublished": "2026-11-15",
  "dateModified": "2026-11-15"
 },
 "author": {
  "name": "Sameer Misger",
  "role": "Writer and reviewer, AI and developer tools",
  "bio": "Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first."
 },
 "shortAnswer": "Qwen3 is the best open source LLM for most teams on our rubric (9.3/10). It ships under Apache 2.0 in eight Ollama sizes from 0.6B to 235B, with a switchable thinking mode and 131K context via YaRN. Pick gpt-oss for reasoning on one GPU or Gemma 3 for small multimodal models.",
 "toc": [
  {
   "href": "#summary",
   "label": "The short answer"
  },
  {
   "href": "#how-we-evaluated",
   "label": "How we evaluated"
  },
  {
   "href": "#compare",
   "label": "Comparison table"
  },
  {
   "href": "#reviews",
   "label": "The 7 best open source LLMs, reviewed"
  },
  {
   "href": "#choose",
   "label": "How to choose"
  },
  {
   "href": "#faq",
   "label": "FAQ"
  }
 ],
 "quickPicks": [
  {
   "id": "qwen3",
   "label": "BEST OVERALL",
   "line": "Apache 2.0 in eight sizes, from 0.6B up to 235B."
  },
  {
   "id": "gpt-oss",
   "label": "BEST FOR ONE GPU",
   "line": "120b fits one 80GB GPU; the 20b download is 14GB."
  },
  {
   "id": "gemma-3",
   "label": "BEST MULTIMODAL",
   "line": "Text and image input, from a 292MB build up to 27B."
  }
 ],
 "method": {
  "h2": "Seven open model families,",
  "h2Muted": "one published rubric.",
  "body": [
   "On November 15, 2026 we reviewed each family's publisher model card on Hugging Face and its Ollama library page. We did not download, run or benchmark any model, and no publisher saw this article before publication.",
   "Each candidate needed publisher weights and a current local listing. Kimi K2 missed because its Ollama listing was retired."
  ],
  "rubric": [
   {
    "k": "License terms",
    "w": "25%",
    "d": "10 = Apache 2.0 or MIT. 8 = MIT-style with added conditions. 6 = custom license with use limits or required acceptance."
   },
   {
    "k": "Capability evidence",
    "w": "25%",
    "d": "From the model card: stated context of 128K or more, image input, a thinking or reasoning mode. 10 = all three, 8 = two, 6 = one or none."
   },
   {
    "k": "Size range and hardware fit",
    "w": "20%",
    "d": "From 10, minus 1 each missing: 3+ sizes in the Ollama library, a size under 10B, a stated single-GPU or memory figure."
   },
   {
    "k": "Local footprint",
    "w": "15%",
    "d": "Smallest Ollama download: 10 = under 16GB, 8 = under 70GB, 6 = larger."
   },
   {
    "k": "Availability",
    "w": "15%"
   }
  ],
  "after": [
   "|"
  ]
 },
 "table": {
  "h2": "Best open source LLMs compared",
  "note": "Licenses and sizes checked by hand on Nov 15, 2026 from publisher model cards and Ollama library pages; running costs depend on your hardware.\n\nHow we score: license terms 25% · capability evidence 25% · size range and hardware fit 20% · local footprint 15% · availability 15%. Editorial scores from official model cards, not hands-on tests.\n\nVendors can't pay for a ranking. Some links earn us a commission."
 },
 "filters": [],
 "reviewsH2": "The 7 best open source LLMs, reviewed",
 "tools": [
  {
   "id": "qwen3",
   "name": "Qwen3",
   "initial": "Qw",
   "bestFor": "Best all-round open model family",
   "bestForShort": "All-round open family",
   "score": 9.3,
   "price": "Free weights (Apache 2.0)",
   "priceSort": 0,
   "freeTier": true,
   "freeLabel": "Yes (open weights)",
   "deployment": "Self-hosted, 0.6B to 235B",
   "sso": false,
   "ssoLabel": "No",
   "site": "https://huggingface.co/Qwen/Qwen3-235B-A22B",
   "scores": [
    [
     "License terms",
     10
    ],
    [
     "Capability evidence",
     8
    ],
    [
     "Size range and hardware",
     9
    ],
    [
     "Local footprint",
     10
    ],
    [
     "Availability",
     10
    ]
   ],
   "summary": "Qwen3 is an Apache 2.0 model family from 0.6B to 235B parameters, with a switchable thinking mode and 131K context.",
   "summaryRest": [],
   "whoFor": "Teams that want one license and one model family from laptop prototypes to multi-GPU servers.",
   "pricingDetail": "As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for your own hardware.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Qwen3 earns full marks on license, footprint and availability. The [model card](https://huggingface.co/Qwen/Qwen3-235B-A22B) is Apache 2.0, and the [Ollama library](https://ollama.com/library/qwen3) offers eight sizes from 0.6b to 235b."
    ],
    [
     "WHO IT'S FOR",
     "Teams that want one license and one model family from laptop prototypes to multi-GPU servers."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Thinking mode:** [\"By default, Qwen3 has thinking capabilities enabled\"](https://huggingface.co/Qwen/Qwen3-235B-A22B), and you can switch it off.",
      "**Long context:** [\"32,768 natively and 131,072 tokens with YaRN\"](https://huggingface.co/Qwen/Qwen3-235B-A22B) on the flagship card.",
      "**Mixture of experts:** the flagship has 235B total parameters with 22B activated.",
      "**Multilingual:** the card claims [\"Support of 100+ languages and dialects\"](https://huggingface.co/Qwen/Qwen3-235B-A22B)."
     ]
    ],
    [
     "INTEGRATIONS",
     "Hugging Face Transformers, vLLM, SGLang, Ollama, LMStudio, MLX-LM, llama.cpp and KTransformers, per the [Qwen3 model card](https://huggingface.co/Qwen/Qwen3-235B-A22B)."
    ],
    [
     "PRICING",
     "As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for your own hardware."
    ],
    [
     "PROS",
     [
      "Apache 2.0 across the family.",
      "Eight Ollama sizes, starting at 0.6B.",
      "Thinking mode toggles per request."
     ]
    ],
    [
     "CONS",
     [
      "The card doesn't state image input.",
      "Native context is 32K; 131K needs YaRN.",
      "The card doesn't state a GPU memory figure."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "gpt-oss",
   "name": "gpt-oss",
   "initial": "Go",
   "bestFor": "Best for reasoning on one GPU",
   "bestForShort": "Reasoning on one GPU",
   "score": 8.6,
   "price": "Free weights (Apache 2.0)",
   "priceSort": 0,
   "freeTier": true,
   "freeLabel": "Yes (open weights)",
   "deployment": "Self-hosted, 20B and 120B",
   "sso": false,
   "ssoLabel": "No",
   "site": "https://huggingface.co/openai/gpt-oss-120b",
   "scores": [
    [
     "License terms",
     10
    ],
    [
     "Capability evidence",
     6
    ],
    [
     "Size range and hardware",
     8
    ],
    [
     "Local footprint",
     10
    ],
    [
     "Availability",
     10
    ]
   ],
   "summary": "gpt-oss is an Apache 2.0 reasoning model pair from OpenAI, with a 120B model for one 80GB GPU and a 20B model.",
   "summaryRest": [],
   "whoFor": "Developers who want an adjustable reasoning model on one data-center GPU or a 16GB machine.",
   "pricingDetail": "As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for your own hardware.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "gpt-oss earns full marks on license, footprint and availability. The [model card](https://huggingface.co/openai/gpt-oss-120b) states the 120b fits a single 80GB GPU, and the [Ollama page](https://ollama.com/library/gpt-oss) lists the 20b at 14GB."
    ],
    [
     "WHO IT'S FOR",
     "Developers who want an adjustable reasoning model on one data-center GPU or a 16GB machine."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Configurable reasoning effort:** you can [\"adjust the reasoning effort (low, medium, high)\"](https://huggingface.co/openai/gpt-oss-120b) per use case.",
      "**Single-GPU fit:** the 120b runs [\"on a single 80GB GPU (like NVIDIA H100 or AMD MI300X)\"](https://huggingface.co/openai/gpt-oss-120b).",
      "**Sparse model:** 117B parameters with 5.1B active parameters.",
      "**Full chain-of-thought:** the card gives complete access to the model's reasoning for debugging."
     ]
    ],
    [
     "INTEGRATIONS",
     "Hugging Face Transformers, vLLM, PyTorch/Triton reference code, Ollama and LM Studio, per the [gpt-oss model card](https://huggingface.co/openai/gpt-oss-120b)."
    ],
    [
     "PRICING",
     "As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for your own hardware."
    ],
    [
     "PROS",
     [
      "Apache 2.0 with no copyleft terms.",
      "The 20b runs within 16GB of memory.",
      "Three reasoning effort levels."
     ]
    ],
    [
     "CONS",
     [
      "The card doesn't state a context length.",
      "The card doesn't state image input.",
      "Only two sizes, none under 10B."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "mistral-small-3-2",
   "name": "Mistral Small 3.2",
   "initial": "Mi",
   "bestFor": "Best for function calling with vision",
   "bestForShort": "Function calling with vision",
   "score": 8.6,
   "price": "Free weights (Apache 2.0)",
   "priceSort": 0,
   "freeTier": true,
   "freeLabel": "Yes (open weights)",
   "deployment": "Self-hosted, 24B",
   "sso": false,
   "ssoLabel": "No",
   "site": "https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506",
   "scores": [
    [
     "License terms",
     10
    ],
    [
     "Capability evidence",
     6
    ],
    [
     "Size range and hardware",
     8
    ],
    [
     "Local footprint",
     10
    ],
    [
     "Availability",
     10
    ]
   ],
   "summary": "Mistral Small 3.2 is a 24B Apache 2.0 model from Mistral AI with image input and a more robust function calling template.",
   "summaryRest": [],
   "whoFor": "Teams building tool-calling agents that also need to read images, on one model.",
   "pricingDetail": "As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for your own hardware.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Mistral Small 3.2 earns full marks on license, footprint and availability. The [model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) is Apache 2.0 with vision input, and the [Ollama page](https://ollama.com/library/mistral-small3.2) lists a 15GB download."
    ],
    [
     "WHO IT'S FOR",
     "Teams building tool-calling agents that also need to read images, on one model."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Function calling:** the card says its [\"function calling template is more robust\"](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) than 3.1.",
      "**Vision input:** the card shows how to [\"Leverage the vision capabilities\"](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506) of the model.",
      "**Fewer repetitions:** it [\"produces less infinite generations or repetitive answers\"](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506).",
      "**Stated memory figure:** it needs about 55 GB of GPU RAM in bf16 or fp16."
     ]
    ],
    [
     "INTEGRATIONS",
     "vLLM (recommended) and Hugging Face Transformers, per the [Mistral Small 3.2 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506), plus a 24B [Ollama library build](https://ollama.com/library/mistral-small3.2)."
    ],
    [
     "PRICING",
     "As of Nov 2026, the weights are free to download under Apache 2.0; you pay only for hardware. Mistral's API [deprecated it](https://docs.mistral.ai/models/mistral-small-3-2-25-06) for Mistral Small 4 on April 30, 2026."
    ],
    [
     "PROS",
     [
      "Apache 2.0 with image input.",
      "15GB Ollama download.",
      "Function calling examples on the card."
     ]
    ],
    [
     "CONS",
     [
      "Only one size, 24B.",
      "Deprecated on Mistral's API since April 30, 2026.",
      "The card doesn't state a context length."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "gemma-3",
   "name": "Gemma 3",
   "initial": "Ge",
   "bestFor": "Best for small multimodal models",
   "bestForShort": "Small multimodal models",
   "score": 8.5,
   "price": "Free weights (Gemma terms)",
   "priceSort": 0,
   "freeTier": true,
   "freeLabel": "Yes (open weights)",
   "deployment": "Self-hosted, 270M to 27B",
   "sso": false,
   "ssoLabel": "No",
   "site": "https://huggingface.co/google/gemma-3-27b-it",
   "scores": [
    [
     "License terms",
     6
    ],
    [
     "Capability evidence",
     8
    ],
    [
     "Size range and hardware",
     10
    ],
    [
     "Local footprint",
     10
    ],
    [
     "Availability",
     10
    ]
   ],
   "summary": "Gemma 3 is Google's multimodal open model family, from a 292MB 270M build to a 27B model that runs on one GPU.",
   "summaryRest": [],
   "whoFor": "Developers who need image input on laptops or a single GPU and accept a custom license.",
   "pricingDetail": "As of Nov 2026, weights are free under Google's Gemma usage license, which you must accept on Hugging Face.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Gemma 3 scores full marks on size range, footprint and availability. The [model card](https://huggingface.co/google/gemma-3-27b-it) lists a 128K context and image input, and Ollama lists five sizes from 270M to 27B."
    ],
    [
     "WHO IT'S FOR",
     "Developers who need image input on laptops or a single GPU and accept a custom license."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Image input:** the models handle [\"text and image input and generating text output\"](https://huggingface.co/google/gemma-3-27b-it).",
      "**Long context:** [\"Gemma 3 has a large, 128K context window\"](https://huggingface.co/google/gemma-3-27b-it), though the 1B build is shorter.",
      "**Many languages:** the card cites multilingual support in over 140 languages.",
      "**Single-GPU flagship:** Ollama calls 27B [\"the current, most capable model that runs on a single GPU.\"](https://ollama.com/library/gemma3)"
     ]
    ],
    [
     "INTEGRATIONS",
     "Hugging Face Transformers, Kaggle and Vertex AI Model Garden, per the [Gemma 3 model card](https://huggingface.co/google/gemma-3-27b-it), llama.cpp via Google's [QAT GGUF build](https://huggingface.co/google/gemma-3-27b-it-qat-q4_0-gguf), and the [Ollama library](https://ollama.com/library/gemma3) lists every size."
    ],
    [
     "PRICING",
     "As of Nov 2026, weights are free under Google's Gemma usage license, which you must accept on Hugging Face."
    ],
    [
     "PROS",
     [
      "Five sizes, from 270M to 27B.",
      "Smallest Ollama download is 292MB.",
      "Text and image input from 4B up."
     ]
    ],
    [
     "CONS",
     [
      "Custom license must be accepted before download.",
      "The card doesn't state a thinking mode.",
      "The 1B model's context is 32K, not 128K."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "phi-4",
   "name": "Phi-4",
   "initial": "Ph",
   "bestFor": "Best compact MIT-licensed model",
   "bestForShort": "Compact MIT model",
   "score": 8.4,
   "price": "Free weights (MIT)",
   "priceSort": 0,
   "freeTier": true,
   "freeLabel": "Yes (open weights)",
   "deployment": "Self-hosted, 14B",
   "sso": false,
   "ssoLabel": "No",
   "site": "https://huggingface.co/microsoft/phi-4",
   "scores": [
    [
     "License terms",
     10
    ],
    [
     "Capability evidence",
     6
    ],
    [
     "Size range and hardware",
     7
    ],
    [
     "Local footprint",
     10
    ],
    [
     "Availability",
     10
    ]
   ],
   "summary": "Phi-4 is Microsoft's 14B dense text model under the MIT license, trained heavily on synthetic data and shipped as a 9.1GB Ollama download.",
   "summaryRest": [],
   "whoFor": "Teams that want permissive terms and a mid-size model for memory-limited or latency-bound apps.",
   "pricingDetail": "As of Nov 2026, weights are free under the MIT license.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Phi-4 earns full marks on license, footprint and availability. The [model card](https://huggingface.co/microsoft/phi-4) lists MIT terms, and Ollama's single 14B build is 9.1GB."
    ],
    [
     "WHO IT'S FOR",
     "Teams that want permissive terms and a mid-size model for memory-limited or latency-bound apps."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Permissive license:** MIT, with no usage caps or acceptance gate on the card.",
      "**Dense 14B design:** [\"14B parameters, dense decoder-only Transformer model\"](https://huggingface.co/microsoft/phi-4).",
      "**Synthetic training data:** built on a [\"blend of synthetic datasets, data from filtered public domain websites\"](https://huggingface.co/microsoft/phi-4) and books.",
      "**Constrained targets:** the card names memory/compute constrained and latency-bound scenarios as primary uses."
     ]
    ],
    [
     "INTEGRATIONS",
     "Hugging Face Transformers, per the [model card](https://huggingface.co/microsoft/phi-4), llama.cpp via Microsoft's [GGUF build](https://huggingface.co/microsoft/phi-4-gguf), ONNX Runtime via its [ONNX build](https://huggingface.co/microsoft/phi-4-onnx), and a 14B build in the [Ollama library](https://ollama.com/library/phi4)."
    ],
    [
     "PRICING",
     "As of Nov 2026, weights are free under the MIT license."
    ],
    [
     "PROS",
     [
      "MIT license with no acceptance gate.",
      "Ollama download is only 9.1GB.",
      "Card lists reasoning and logic as a primary use."
     ]
    ],
    [
     "CONS",
     [
      "Context is 16K tokens, shortest in this list.",
      "Text only; the card lists no image input.",
      "Only one size, and no stated GPU figure."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "deepseek-v3-1",
   "name": "DeepSeek-V3.1",
   "initial": "De",
   "bestFor": "Best large MIT model for servers",
   "bestForShort": "Large MIT model for servers",
   "score": 8.3,
   "price": "Free weights (MIT)",
   "priceSort": 0,
   "freeTier": true,
   "freeLabel": "Yes (open weights)",
   "deployment": "Self-hosted, 671B",
   "sso": false,
   "ssoLabel": "No",
   "site": "https://huggingface.co/deepseek-ai/DeepSeek-V3.1",
   "scores": [
    [
     "License terms",
     10
    ],
    [
     "Capability evidence",
     8
    ],
    [
     "Size range and hardware",
     7
    ],
    [
     "Local footprint",
     6
    ],
    [
     "Availability",
     10
    ]
   ],
   "summary": "DeepSeek-V3.1 is an MIT-licensed 671B model with 37B active parameters that runs thinking and non-thinking modes in one checkpoint.",
   "summaryRest": [],
   "whoFor": "Teams with multi-GPU servers who want a permissively licensed model for coding and agent work.",
   "pricingDetail": "As of Nov 2026, the weights are free to download under the MIT License.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "It pairs a full-marks license with strong published results. The card states the weights are [\"licensed under the MIT License\"](https://huggingface.co/deepseek-ai/DeepSeek-V3.1) and reports 66.0 on SWE Verified in agent mode. Its size is the trade-off."
    ],
    [
     "WHO IT'S FOR",
     "Teams with multi-GPU servers who want a permissively licensed model for coding and agent work."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Hybrid thinking:** [\"One model supports both thinking mode and non-thinking mode\"](https://huggingface.co/deepseek-ai/DeepSeek-V3.1) by changing the chat template.",
      "**Tool calling:** the card says tool usage and agent tasks improved through post-training optimization.",
      "**128K context:** the model table lists 671B total, 37B activated and a 128K context length.",
      "**FP8 weights:** trained with the UE8M0 FP8 scale format on weights and activations."
     ]
    ],
    [
     "INTEGRATIONS",
     "Hugging Face Transformers, per the [model card's usage section](https://huggingface.co/deepseek-ai/DeepSeek-V3.1), an [Ollama library build](https://ollama.com/library/deepseek-v3.1), and SGLang, vLLM, LMDeploy and TensorRT-LLM, per the [DeepSeek-V3 model card](https://huggingface.co/deepseek-ai/DeepSeek-V3) for the shared architecture."
    ],
    [
     "PRICING",
     "As of Nov 2026, the weights are free to download under the MIT License."
    ],
    [
     "PROS",
     [
      "MIT license covers code and weights.",
      "One checkpoint handles thinking and non-thinking chat.",
      "Published agent coding scores beat DeepSeek R1 0528."
     ]
    ],
    [
     "CONS",
     [
      "The Ollama 671b download is 404GB.",
      "No small sizes ship in this family.",
      "The card doesn't state minimum GPU requirements."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "llama-4",
   "name": "Llama 4",
   "initial": "Ll",
   "bestFor": "Best for very long context",
   "bestForShort": "Very long context",
   "score": 7.8,
   "price": "Free weights (Llama 4 Community License)",
   "priceSort": 0,
   "freeTier": true,
   "freeLabel": "Yes (open weights)",
   "deployment": "Self-hosted, 16x17B and 128x17B",
   "sso": false,
   "ssoLabel": "No",
   "site": "https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct",
   "scores": [
    [
     "License terms",
     6
    ],
    [
     "Capability evidence",
     8
    ],
    [
     "Size range and hardware",
     8
    ],
    [
     "Local footprint",
     8
    ],
    [
     "Availability",
     10
    ]
   ],
   "summary": "Llama 4 is Meta's natively multimodal model family, with Scout offering a 10M-token context window and fitting one H100 at int4.",
   "summaryRest": [],
   "whoFor": "Developers who need long-document or multi-image input and can accept Meta's license terms.",
   "pricingDetail": "As of Nov 2026, the weights are free under the Llama 4 Community License Agreement.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Scout's 10M context is the longest on this list. The card says Scout [\"can fit within a single H100 GPU with on-the-fly int4 quantization\"](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct). Its custom license costs it points."
    ],
    [
     "WHO IT'S FOR",
     "Developers who need long-document or multi-image input and can accept Meta's license terms."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Two sizes:** Scout uses 16 experts and Maverick 128, both with 17B active parameters.",
      "**Native multimodality:** [\"natively multimodal AI models that enable text and multimodal experiences\"](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct).",
      "**12 languages:** the card lists Arabic, English, French, German, Hindi, Spanish, Thai and more.",
      "**Quantized releases:** Maverick ships as both BF16 and FP8 quantized weights."
     ]
    ],
    [
     "INTEGRATIONS",
     "Hugging Face Transformers, per the [model card](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct), and [Ollama builds](https://ollama.com/library/llama4) of both sizes."
    ],
    [
     "PRICING",
     "As of Nov 2026, the weights are free under the Llama 4 Community License Agreement."
    ],
    [
     "PROS",
     [
      "Scout offers a 10M-token context window.",
      "Scout fits one H100 with int4.",
      "Text and image input in both sizes."
     ]
    ],
    [
     "CONS",
     [
      "Services above 700M monthly users need Meta's license.",
      "Custom license, not Apache 2.0 or MIT.",
      "Smallest Ollama download is still 67GB."
     ]
    ]
   ],
   "more": []
  }
 ],
 "also": {
  "h2": "",
  "items": []
 },
 "choose": {
  "h2": "",
  "h2Muted": "",
  "steps": []
 },
 "faqs": [
  {
   "q": "What is an open source LLM?",
   "a": "An open source LLM is a language model whose weights the publisher releases for download, so you can run and fine-tune it yourself. Licenses vary: Qwen3, gpt-oss and Mistral Small 3.2 use Apache 2.0, Phi-4 and DeepSeek-V3.1 use MIT, and Gemma 3 and Llama 4 use custom terms."
  },
  {
   "q": "Which open source LLM runs on a laptop?",
   "a": "Gemma 3, Qwen3 and Phi-4 have the smallest local downloads on this list. Gemma 3's 270M build is 292MB on Ollama, Qwen3 starts at 0.6B, and Phi-4's single 14B build is 9.1GB."
  },
  {
   "q": "Can I use open source LLMs commercially?",
   "a": "Usually yes, but check each license. Apache 2.0 and MIT models carry few conditions, Gemma 3 requires accepting Google's terms on Hugging Face, and Llama 4 services above 700M monthly users need a license from Meta."
  },
  {
   "q": "Which open source LLM has the longest context window?",
   "a": "Llama 4 Scout has the longest, with a 10M-token context window. Qwen3 reaches 131K tokens with YaRN, while Gemma 3 and DeepSeek-V3.1 list 128K and Phi-4 lists 16K."
  },
  {
   "q": "Do I need a GPU to run an open source LLM?",
   "a": "Not for the smallest models, but larger ones need serious GPUs. gpt-oss-120b fits one 80GB GPU, Mistral Small 3.2 needs about 55 GB of GPU RAM in bf16, and DeepSeek-V3.1's Ollama download is 404GB."
  }
 ],
 "cta": {
  "title": "Built an open source LLM?",
  "body": "Send it in. We review every submission against the same rubric. Listing is free.",
  "label": "Get your tool listed",
  "href": "/submit-a-tool/"
 }
};
