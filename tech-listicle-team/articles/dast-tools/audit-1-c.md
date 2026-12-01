VERDICT: REVISE

# Audit 1, group C: tools #6-#7 (Rapid7 InsightAppSec, Tenable Web App Scanning). 2026-11-15

Lint: 0 FAIL, 8 WARN. In scope: Rapid7 INTEGRATIONS names 1 item, Rapid7 has 176 words below the card, Tenable INTEGRATIONS names 2. These only reflect what the sources name, so we leave them.
Source check: all in-scope URLs fetched today and cached with no errors. Every quoted string is present on its cited page.
Exclusions: neither Rapid7 nor Tenable, nor a parent company, is on excluded-vendors.md.
Rubric math: Rapid7 .3*6+.15*8+.15*8+.15*9+.25*5 = 6.80, which matches. Tenable 1.8+1.2+0.9+1.35+1.5 = 6.75, which rounds to 6.8 and matches. Subscores fit the rubric: Rapid7 has no free tier and costs $175/mo, so 8. Tenable has a trial only and costs $3,578/yr, which is over $2,400, so 6. Admin floor is 5. Tenable gets 6 for RBAC.
Claims checked and OK: $175/mo per app billed annually; 95+ Attack Types; Cloud and On-Premises Scan Engines; Attack Replay quote; Scan scheduling and blackouts; Jira as the only named integration; no trial on the Rapid7 pricing page; Deploy as SaaS or on-prem; RBAC quote plus user groups and per-scan permissions; automated DAST and API scanning; weekly or monthly testing; FedRAMP quote; Security Center; a free trial that includes Tenable One Vulnerability Management.

## Fixes (find -> replace)

1. The Tenable pricing line overstates the source. The $6,790 card says only "1 year subscription". The "5 FQDNs" label appears only beside $3,578 in the buy form.
find: the [buy page](https://www.tenable.com/buy) shows both $6,790 and $3,578 for one year, 5 FQDNs, without explaining the gap.
replace: the [buy page](https://www.tenable.com/buy) lists a 1-year subscription at $6,790, while its buy form shows $3,578 for 5 FQDNs, without explaining the gap.
