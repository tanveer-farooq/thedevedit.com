VERDICT: REVISE

Audit cycle 1, group A (dek, short answer, quick picks, rubric, table, tools #1-#3, FAQ, E-E-A-T, intent). 2026-11-15.

Lint: 0 FAIL, 2 WARN (meta_description 182 chars; Huntress review 179 words, out of scope for group A).

Verified today (cache fetched 2026-11-14/15 plus WebFetch of huntress.com/pricing, which curl gets 403 on):
- ESET: $216.00 Premium with MDR, Core named with no price, "No credit card required", SE Labs AAA 100%, 24/7 MDR quote, Inspect Win/macOS/Linux, on-prem or cloudbased, Public REST API to SIEM/SOAR/ticketing. OK.
- Wazuh: $571/$923/$1467 for 100/250/500, Custom, 14-day trial, PCI DSS and SOC 2, "unifying XDR and SIEM", agents incl. Solaris/HP UX/AIX, AWS/Azure/GCP/M365, Docker, "available at no cost", SSO + RBAC docs. OK.
- Bitdefender: AV-TEST Award 2023, MITRE 2023 100%, AV-Comparatives, cloud or on-premise, Office365/Gmail/Exchange, Hyper-V, free trial, no price figure. OK (URL redirects to /smb-products/business-security, so cite the final URL in a later pass).
- Huntress (quick pick + FAQ): $8.99/month per endpoint, 24/7 SOC included, 50-seat minimum, trial quote, no-tiers quote. OK.
- Rubric math: ESET 8.5, Wazuh 8.35 -> 8.4, Bitdefender 7.85 -> 7.9. All match.
- Exclusions: no Sponsor Radar vendors or parents found in scope. Intent (commercial investigation) and E-E-A-T (method, no hands-on disclosure, no pay-for-rank) are fine.

Fixes (exact, unique find -> replace):
1. Overstated, since the source only shows that it cites the most labs:
"with the best independent test record in this list." -> "and it cites more independent test labs than any other tool in this list."
2. The quick pick price is missing its unit:
"Managed EDR plus a 24/7 SOC at $8.99 a month." -> "Managed EDR plus a 24/7 SOC at $8.99 per endpoint a month."
3. The meta_description is 182 chars (aim 120-160):
"scored from vendor docs on protection, test evidence, deployment, pricing and admin controls. Prices checked Nov 15, 2026." -> "scored from vendor docs on protection, tests, deployment, pricing and admin controls."
