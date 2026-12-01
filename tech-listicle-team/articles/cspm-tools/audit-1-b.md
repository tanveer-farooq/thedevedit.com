VERDICT: REVISE

# Audit 1-b: cspm-tools, tools #4-#5 (2026-11-15)

Lint: 0 FAIL, 4 WARN. In scope: AWS Security Hub INTEGRATIONS (8 named; lint counts "Jira Cloud" split, acceptable), Sysdig card lead not a definition (fix 1).
Excluded vendors: AWS is explicitly not excluded (excluded-vendors.md line 7); Sysdig not listed. Partner names in integrations (CrowdStrike, SentinelOne, Okta, Zscaler, Proofpoint, Splunk, Checkmarx) checked against cache; none trigger exclusion beyond what the writer already filtered (SY3 note).

## Claims checked (cache of 2026-11-15)
- AWS features page: "chain together vulnerabilities", "automatically generates exposure findings", "CIS Azure Foundations Benchmark", "Jira Cloud and ServiceNow", and all 8 integration names found. Only GCP mention is in SentinelOne partner text, so "no Google Cloud support" con holds.
- AWS pricing page: $3.75 worked example, 30-day trial, Lambda 1/12 resource unit found.
- Sysdig CSPM page: all four quotes found verbatim; no cloud names on the page. Pricing page: "Request a quote", "based on the number of hosts ... (compute instances for CSPM)", no trial. Integrations page: AWS, Google Cloud, Microsoft Azure, Checkmarx found.

## Rubric math
- AWS: 2.4+1.2+0.6+1.2+1.0+1.05 = 7.45 -> 7.5. OK (tie-break note in research.md).
- Sysdig: 3.0+0.8+0.6+0.9+0.7+1.2 = 7.2. OK. Cloud 4 ("not stated") is kept: the integrations page lists clouds as partners, not as documented CSPM coverage. The con is reworded so it does not read as contradicting the INTEGRATIONS line (fix 2).

## Fixes (exact, unique find -> replace)
1. `Sysdig Secure pairs CSPM with Kubernetes security, attack path analysis and automated remediation in one platform.` -> `Sysdig Secure is a cloud security platform that pairs CSPM with Kubernetes security, attack path analysis and automated remediation.`
2. `  - Supported clouds are not listed on its CSPM page.` -> `  - Its CSPM page does not name the clouds it scans.`
