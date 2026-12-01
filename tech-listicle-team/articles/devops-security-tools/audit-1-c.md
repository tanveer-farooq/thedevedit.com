VERDICT: REVISE

# Audit 1, group C (tools #6-#7: Docker Scout, Amazon Inspector) - 2026-11-15

Lint: 0 FAIL, 3 WARN (none in scope). Source-check NO-TEXT rows DS2/DS2c re-fetched today: docs.docker.com/scout/ text contains all three Scout quotes verbatim (OK).

Verified against pages fetched today (docker.com/pricing, docs.docker.com/scout, aws.amazon.com/inspector/pricing, docs.aws.amazon.com/inspector/.../what-is-inspector.html): all prices ($0/$9/$11/$15/$16/$24; $0.09, $0.01, $0.30, $0.15 per SAST/SCA/IaC scan type), 15-day trial, SSO + Image and Registry Access Management on Business, Team audit logs + Hub RBAC, unlimited Scout repos on Team/Business, 1 Scout repo on Personal, rescans on new package/CVE, NVD risk adjustment incl. network reachability, single-click org activation, delegated admin, auto-close on remediation, suppression rules, CSV/JSON, EventBridge + Security Hub CSPM: all OK.

Excluded vendors: Docker and AWS not listed (AWS explicitly allowed; "Amazon Developer" row is Alexa/devices only). OK.

Rubric math: Docker 5/7/7/10/10/9 -> 7.55 -> 7.6 OK. Inspector 8/7/7/8/10/6 -> 7.55 -> 7.6 OK. Table matches.

## Issues
1. Docker Scout con is false: docker.com/pricing lists "SOC 2 Type 2 attestation for Docker Hub and Scout" (Security & Compliance section).

## Fixes (find -> replace)
- `  - We found no SOC 2 report on fetched pages.` -> `  - SSO and SCIM require Business at $24/user/mo.`
