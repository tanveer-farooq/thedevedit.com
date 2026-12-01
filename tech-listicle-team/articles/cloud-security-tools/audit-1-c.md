VERDICT: REVISE

# Audit 1-c: cloud-security-tools, tools #6-#7 (Sysdig Secure, Upwind), 2026-11-15

Lint: 0 FAIL, 2 WARN (not in scope). source-check: 0 broken; redirect sysdig.com/products/secure -> sysdig.com/platform/secure. Exclusions: neither vendor excluded. Quotes verified against today's cache (7abb3cbf430f155a, bb4934c71df745af, c448f4a2e73cb537): all present.

## Findings
1. Sysdig admin and compliance scored 5, but the pricing page lists "CSPM, CIEM, compliance, and IaC security", log detections for AWS, GCP, Azure, and "remediation steps". Found: compliance, three clouds, remediation; missing SSO, API/SIEM -> 8. New total 3.0+1.2+0.9+1.05+2.0 = 8.15 -> 8.2. This ties #3 CrowdStrike (8.2); lead must re-rank (tie-break by rubric order) and update the table, verdict line and any "top 5" text.
2. Sysdig con "no SSO or compliance details" contradicts the source (compliance is listed).
3. Upwind admin scored 6, but the homepage shows AWS, Google Cloud, Azure (and Oracle Cloud) partners and remediation workflow ("build a plan to fix them", "remediation"). Found: clouds, remediation; missing compliance mapping, SSO, API/SIEM -> 7. New total 3.0+0.9+0.9+1.05+1.75 = 7.6.
4. Upwind "Slack via its RSS feed" is the threat-news RSS feed, not a product integration. Overstates sources.
5. Sysdig product-page links point to the redirecting URL; cite the final URL.

## Fixes (find -> replace)
- `Security coverage 10 · Deployment options 8 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 5` -> `Security coverage 10 · Deployment options 8 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 8`
- `**Best for containers and Kubernetes** · **7.4 /10**` -> `**Best for containers and Kubernetes** · **8.2 /10**`
- `| Not documented | 7.4 | [Visit ↗](https://www.sysdig.com/pricing) |` -> `| Not documented | 8.2 | [Visit ↗](https://www.sysdig.com/pricing) |`
- `  - We found no SSO or compliance details on fetched pages.
- **SCORE BREAKDOWN:** Security coverage 10 · Deployment options 8` -> `  - We found no SSO or SIEM export details on fetched pages.
- **SCORE BREAKDOWN:** Security coverage 10 · Deployment options 8`
- `Security coverage 10 · Deployment options 6 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 6` -> `Security coverage 10 · Deployment options 6 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 7`
- `**Best for eBPF runtime context** · **7.4 /10**` -> `**Best for eBPF runtime context** · **7.6 /10**`
- `| Not documented | 7.4 | [Visit ↗](https://www.upwind.io/) |` -> `| Not documented | 7.6 | [Visit ↗](https://www.upwind.io/) |`
- `Upwind lists Amazon Web Services, Google Cloud and Microsoft Azure as cloud partners, and Slack via its RSS feed, per` -> `Upwind lists Amazon Web Services, Google Cloud, Microsoft Azure and Oracle Cloud as cloud partners, per`
- `  - We found no SSO or compliance details on fetched pages.
- **SCORE BREAKDOWN:** Security coverage 10 · Deployment options 6` -> `  - We found no SSO, SIEM export or compliance mapping details on fetched pages.
- **SCORE BREAKDOWN:** Security coverage 10 · Deployment options 6`
- replace_all `https://www.sysdig.com/products/secure` -> `https://www.sysdig.com/platform/secure`

## Lead follow-up
Re-rank: Sysdig 8.2 (ties CrowdStrike), Upwind 7.6 now above AWS/Google at 7.8? No: 7.6 < 7.8, Upwind stays #7. Sysdig moves from #6 to #3/#4; renumber `#N` tags, table order and any ranking text.
