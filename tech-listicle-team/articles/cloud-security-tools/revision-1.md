# Revision 1: cloud-security-tools (2026-11-15)

Backup: final-pre-fixes.md. Sources: audit-1-a.md, audit-1-b.md, audit-1-c.md.

## Fixes applied
- a: Prowler self-hosted quote link -> https://docs.prowler.com/introduction.
- b: AWS Security Hub admin 6 -> 8; total 7.8 -> 8.3 (card, table).
- b: Google SCC free and entry 8 -> 10, admin 6 -> 8; total 7.8 -> 8.6. Pricing line now cites $15,000 minimum annual Premium subscription (review + table). Con changed to "no SSO details" (API export exists).
- c: Sysdig admin 5 -> 8; total 7.4 -> 8.2 (raw 8.15). Con -> "no SSO or SIEM export details". Sysdig URLs -> /platform/secure.
- c: Upwind admin 6 -> 7; total 7.4 -> 7.6. Dropped "Slack via its RSS feed". Con -> "no SSO, SIEM export or compliance mapping details." (shortened to 12 words for lint).
- Deviation: audit-1-c asked to add "Oracle Cloud" to Upwind partners; Oracle is on the excluded-vendor list (lint FAIL, plan.md note), so not added. Upwind admin stays 7 (three clouds + remediation still found).

## Re-rank (raw totals)
1 Google SCC 8.60 · 2 Defender 8.55 (8.6) · 3 Prowler 8.40 · 4 AWS Security Hub 8.30 · 5 CrowdStrike 8.20 · 6 Sysdig 8.15 (8.2) · 7 Upwind 7.60.
Updated: #N tags, review block order, table rows, jump_to_tool, short answer (Google top, Defender + Prowler as alternatives), quick picks (Best overall Google, Best multicloud Defender, Best open source Prowler), Defender "why we picked" line (now ties for top admin score), plan.md table, revision: 1.

## Lint
final.md: 0 FAIL, 2 WARN (Google 161 and CrowdStrike 158 words below card).
