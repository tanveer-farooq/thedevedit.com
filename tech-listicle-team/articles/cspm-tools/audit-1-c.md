VERDICT: REVISE

Audit cycle 1, group C, scope #6 Google Security Command Center, #7 Powerpipe. Pages fetched 2026-11-15: docs.cloud.google.com/security-command-center/docs/service-tiers, powerpipe.io, turbot.com/pipes/pricing. Lint: 0 FAIL, 4 WARN (none blocking in scope). No excluded vendors in scope. Rubric math as written: GSC 7.2 OK, Powerpipe 7.15 -> 7.2 OK.

## Blocking

1. Powerpipe cloud coverage is wrong. powerpipe.io names AWS, Azure, GCP, plus OCI and Alicloud. Rubric gives 10 (three plus another), not 4.
2. Powerpipe workflow score 7 breaks the rubric. It has ticketing (Jira, ServiceNow) and SSO (Turbot Pipes; SAML on Enterprise). At most SIEM export and remediation are missing, so the score is 8.
3. The new Powerpipe total is 1.8+2.0+1.0+1.5+1.0+1.2 = 8.5. That puts it at #3, below Defender (8.7) and above Datadog (7.5). LEAD: re-rank the comparison table, the review order, the `#N` badges and any summary or FAQ that cites the ranking. That change is outside find/replace scope.
4. Turbot Pipes marks directory sync as "Planned" for Enterprise. "adds SAML and directory sync" overstates it.
5. Not every GSC tier exports to Cloud Logging, and Google SecOps comes with Enterprise only.
6. Today's fetch did not confirm the GSC attack path quote ("helps you to identify and prioritize..."). Use the verified wording.

## Fixes (find -> replace)

- `  - Enterprise adds SAML and directory sync.` -> `  - Enterprise adds SAML 2.0 single sign-on.`
- `  - We found no named cloud list on its homepage.` -> `  - Most controls are compliance checks, not risk prioritization.`
- `- **SCORE BREAKDOWN:** Posture coverage 6 · Cloud coverage 4 · Deployment options 10 · Free and entry 10 · Pricing clarity 10 · Workflow and admin 7` -> `- **SCORE BREAKDOWN:** Posture coverage 6 · Cloud coverage 10 · Deployment options 10 · Free and entry 10 · Pricing clarity 10 · Workflow and admin 8`
- `**Best for compliance benchmarks as code** · **7.2 /10**` -> `**Best for compliance benchmarks as code** · **8.5 /10**`
- `| Yes (Developer) | Cloud + self-hosted | Yes (Enterprise) | 7.2 |` -> `| Yes (Developer) | Cloud + self-hosted | Yes (Enterprise) | 8.5 |`
- `- **INTEGRATIONS:** Findings export to BigQuery, Pub/Sub and Cloud Logging, and Google SecOps integrates for SIEM and SOAR, per` -> `- **INTEGRATIONS:** Findings export to BigQuery and Pub/Sub on every tier, Cloud Logging on Premium and Enterprise, and Enterprise adds Google SecOps SIEM and SOAR, per`
- `  - **Attack path simulation:** it ["helps you to identify and prioritize vulnerability and misconfiguration findings"](https://docs.cloud.google.com/security-command-center/docs/service-tiers).` -> `  - **Attack path simulation:** it maps ["the paths that a potential attacker could take to reach your high-value resources."](https://docs.cloud.google.com/security-command-center/docs/service-tiers)`

## Non-blocking note
- GSC posture coverage 7: the tier docs document vulnerability scanning, Kubernetes policy and IaC validation on Premium and Enterprise, though not on new Standard activations. The 7 holds only if Standard is the tier being scored. State which tier is scored, or rescore.
