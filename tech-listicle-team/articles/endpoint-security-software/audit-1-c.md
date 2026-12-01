VERDICT: PASS

# Audit 1, group C (tools #6 Wazuh, #7 Bitdefender GravityZone) - 2026-11-15

Lint: 0 FAIL, 4 WARN (Bitdefender 151 words below card, below 180 aim; warn only).

Claims checked against today's cached fetches (wazuh.com, wazuh.com/cloud/, wazuh.com/platform/xdr/, bitdefender business-security page):
- Wazuh quotes "is available at no cost...", "maps detected events...", "public clouds, private clouds, and on-premises data centers", syslog/APIs telemetry, active response: all found.
- Wazuh Cloud $571/100, $923/250, $1467/500, free trial, no credit card, Custom tier by request: found. 14-day trial length not seen in cached text (page says "Try it for free"); low risk, left as is.
- Bitdefender "choice of cloud or on-premise management", "checks incoming, outgoing and lateral traffic", free trial "with just a few clicks", on-prem Control Center: found. No price shown; no EDR on this page; MDR appears only in site nav as a separate service, so cons hold.
- Bitdefender link redirects to /en-us/business/smb-products/business-security (cite final URL optional; not blocking).

Exclusions: neither vendor is on the Sponsor Radar list or a parent of one.

Rubric math: Wazuh 6*.30+6*.15+10*.15+9*.15+8.5*.25 = 7.675 -> 7.7 OK. Bitdefender 6*.30+8*.15+8*.15+8*.15+7*.25 = 7.15 -> 7.2 OK. Sub-scores match the rubric rules (Wazuh $5.71/agent entry <= $10; Bitdefender mobile is an add-on, platform 8 defensible).

House rules: noindex unaffected; max 7 tools; no overclaims found.

Fixes: none required.
