VERDICT: REVISE

# Audit 1-b: tools #4 Huntress, #5 Sophos (2026-11-15)

Lint: 0 FAIL, 2 WARN (meta 182 chars; Huntress 179 words, near enough). Excluded vendors: Huntress and Sophos are not on the list, nor their parents.

Verified today: Huntress pricing and managed-edr pages fetched by hand despite the 403s. $8.99 EDR, $4.00 SIEM, 50-seat minimum for resellers and direct buyers, full-featured trial with 24/7 SOC, "No confusing tiers...", SOC included, the SOC quote, Canaries, Footholds and native agents all match. Sophos: CryptoGuard, Adaptive Attack Protection, one agent, "Sophos Endpoint is included in Sophos EDR", the MDR quote, 30-day trial, SE Labs link (selabs.uk), "per-user pricing" and quote-only all match.
Rubric math: Huntress 2.25+0.9+1.05+1.5+0.9+1.2=7.80 -> 7.8 OK. Sophos 2.5+1.2+1.05+1.2+0.7+1.0=7.65 -> 7.7 OK. Sub-scores match the rubric rules.

## Fixes
1. Sophos URLs redirect, so cite the final URLs. Replace every occurrence (replace_all, covering the table row and the #5 review):
https://www.sophos.com/en-us/products/endpoint-antivirus/how-to-buy -> https://www.sophos.com/en-us/products/endpoint-security/how-to-buy
then https://www.sophos.com/en-us/products/endpoint-antivirus) -> https://www.sophos.com/en-us/products/endpoint-security)
2. The Huntress quote is cut mid-sentence (the page goes on "— with dedicated threat researchers for each."), so take the closing period out of the quote:
  - **Native agents:** ["Native agents and native detections for Windows, macOS, and Linux."](https://www.huntress.com/platform/managed-edr) -> - **Native agents:** ["Native agents and native detections for Windows, macOS, and Linux"](https://www.huntress.com/platform/managed-edr), with dedicated threat researchers for each.
