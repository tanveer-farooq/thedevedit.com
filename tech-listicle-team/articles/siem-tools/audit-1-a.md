VERDICT: PASS

# Audit 1-a: siem-tools (2026-11-15, group mode, speed)
Scope: dek, short answer, quick picks, rubric, table, tools #1-#3 (Graylog, Blumira, Datadog Cloud SIEM), FAQ, E-E-A-T, intent.

- Lint: 0 FAIL, 3 WARN (Blumira 166, Datadog 175 words below card; short of 180 aim, not blocking).
- Source check: 0 broken; 2 PARTIAL rows (M2 Sentinel, S2 Splunk) are outside this group's scope.
- Sources: cached pages fetched 2026-11-15 (graylog.org/pricing, blumira.com/pricing, datadoghq.com/product/cloud-siem, datadoghq.com/pricing).
  - Graylog: Enterprise $15,000/yr, Security $18,000/yr, from 10 GB/day; annual-only licenses; SSO, LDAP RBAC, user audit logs; Cloud plus AWS Marketplace: all confirmed.
  - Blumira: $12/$16/$21 per employee/month, 30-day trial, SAML under Additional Functionality: confirmed.
  - Datadog: 14-day trial; SAML SSO and SOC 2 on pricing page; no Cloud SIEM dollar price found on pricing page: confirmed.
- Exclusions: Graylog, Blumira, Datadog, Microsoft, Fortinet, Wazuh, Splunk/Cisco, Google, Rapid7, CrowdStrike not in excluded-vendors.md. Elastic (excluded) is not mentioned.
- Rubric math: Graylog 8.20, Blumira 7.75 -> 7.8, Datadog 7.55 -> 7.6; matches table and cards.
- Claims no stronger than sources; docs-based method stated, no hands-on claims; noindex kept; 7 tools; commercial-investigation intent served by short answer, table and FAQ.

Fixes: none required.
