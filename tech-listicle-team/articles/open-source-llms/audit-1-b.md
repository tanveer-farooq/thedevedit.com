VERDICT: REVISE

Scope: #4 Gemma 3, #5 Phi-4. Lint 0 FAIL (WARNs are word/integration counts only). Sources checked 2026-11-15: HF gemma-3-27b-it (cache 6b14ee4b49db57e9), ollama.com/library/gemma3, HF microsoft/phi-4, ollama.com/library/phi4. No excluded vendors (Google, Microsoft allowed). Rubric math OK: Gemma 1.5+2.0+2.0+1.5+1.5=8.5; Phi-4 2.5+1.5+1.4+1.5+1.5=8.4; sub-scores match rubric rules.

All quotes found (128K window, 32K for 1B, 140 languages, single-GPU line, dense decoder-only, synthetic blend, 16K, 9.1GB, 292MB, five Ollama sizes).

## Fixes
1. [claim] Ollama lists gemma3:270m and gemma3:1b as Text only; image input starts at 4B.
FIND:   - Text and image input across the family.
REPLACE:   - Text and image input from 4B up.
