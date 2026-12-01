VERDICT: PASS

# Audit 1, group C (tools #6 Wazuh, #7 Splunk Enterprise Security), 2026-11-15

- Lint: 0 FAIL, 3 WARN (Splunk card body 171 words, aim 180 to 260; WARN only, not blocking). 7 NEEDS HUMAN INPUT and 1 LINK PENDING markers, as expected.
- Source check: 0 broken links. S2 PARTIAL ("cloud and for self-managed or on-prem") is on the cached splunk.com/en_us/products/pricing.html (fetched 2026-11-14T23:59Z), which backs the Splunk pro "Runs in the cloud, self-managed or on-prem".
- Wazuh: all claims match cache. Cloud $571/$923/$1467 per month, Custom tier, no credit card; 14-day trial (docs); "free and open source security platform that unifies XDR and SIEM capabilities"; "integrates threat intelligence feeds"; PCI DSS, NIST 800-53, GDPR, TSC SOC2, HIPAA; SaaS wording. Con "no active response details on its SIEM page" is true: the phrase is missing from the cached SIEM page.
- Splunk ES: Detection Studio, UEBA and SOAR quotes match word for word. Essentials and Premier editions are both "Get a quote". UEBA and SOAR are ticked only for Premier. The AI assistant covers natural language queries, summaries and automated reports. The pricing page says "Activity-based, ingest, workload, and entity pricing".
- Exclusions: neither Wazuh nor Splunk (or its parent, Cisco) is in excluded-vendors.md.
- Rubric math: Wazuh 1.8+1.2+1.5+1.35+1.5 = 7.35, so 7.4. Splunk 3.0+1.2+0.9+1.05+1.0 = 7.15, so 7.2. The table matches both.
- Nothing is stated more strongly than the sources. House rules met: dated pricing, editorial-score label, max 7 tools.

Fixes: none.
