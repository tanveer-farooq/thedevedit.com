VERDICT: REVISE

# Audit 1-a: endpoint-security-software (2026-11-15), scope #1-#3, dek, short answer, quick picks, table, FAQ, E-E-A-T, intent

- Lint: 0 FAIL, 4 WARN (Huntress 164 and Sophos 171 words below card are soft WARN; no action required).
- Exclusions: CrowdStrike, Huntress, Sophos, Microsoft, ESET, Wazuh, Bitdefender, SentinelOne, ThreatDown: none on excluded-vendors.md. OK.
- CrowdStrike claims (prices 7.99/14.99/19.99, 100-device cap, 15-day no-card trial, device control, host firewall, Win/Mac/Linux quote, MDR on Complete): verified in cache (pricing page, fetched today).
- Huntress (source-check NO-TEXT, 403): re-fetched today via WebFetch. $8.99/endpoint MSRP, 50-seat minimum direct and reseller, "same fully featured version ... 24/7 SOC support", "investigate threats and stage remediations", "fast, active remediation" all confirmed; no device control on page. OK.
- Sophos: all five quotes, 30-day trial, quote-only, per-user pricing confirmed; no host firewall management on page (only NGFW product). OK.
- Rubric math: CrowdStrike 8.80, Huntress 8.575 -> 8.6, Sophos 8.275 -> 8.3. Sub-scores consistent with rubric. OK.
- FAQ, short answer, quick picks, table: consistent with reviews and sources. E-E-A-T (method, no hands-on disclosure, affiliate note) and commercial intent OK.

## Fixes (house rule: cite the final URL of a redirect)

Apply each as replace-all of the exact string (each string is a unique URL token; replacements touch only that URL):

1. FIND `https://www.sophos.com/en-us/products/endpoint-antivirus/how-to-buy` -> REPLACE `https://www.sophos.com/en-us/products/endpoint-security/how-to-buy` (apply this first)
2. FIND `https://www.sophos.com/en-us/products/endpoint-antivirus)` -> REPLACE `https://www.sophos.com/en-us/products/endpoint-security)` (all occurrences: table row #3 and Sophos review)
3. FIND `https://www.bitdefender.com/en-us/business/products/gravityzone-business-security` -> REPLACE `https://www.bitdefender.com/en-us/business/smb-products/business-security` (all occurrences, table row #7 and review; confirm with the #4-#7 auditor)
