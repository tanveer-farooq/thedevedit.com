# Revision 1: application-security-tools (2026-11-15)

Backup: final-pre-fixes.md. All find/replace fixes from audit-1-a, audit-1-b, audit-1-c applied (each matched once).

## Score changes (rubric recomputed)
- Checkmarx One: remediation 4 -> 6. 7.45 -> 7.65 (7.7). (1-a)
- Mend.io: remediation 6 -> 8. 7.05 -> 7.25 (7.3). (1-b)
- GitGuardian: clarity 8 -> 7, remediation 4 -> 8. 7.00 -> 7.25 (7.3). (1-c)
- StackHawk: coverage 4 -> 5, clarity 9 -> 8, admin 6 -> 8, remediation 6 -> 10. 6.30 -> 7.15 (7.2); SSO cell -> "Yes (Scale)". (1-c)

## Text fixes
- GitLab short answer and pro softened on Self-Managed (1-a).
- Detectify API-scanning pro corrected; Mend pro replaced with AI fixes/Renovate PRs (1-b).
- GitGuardian integrations trimmed to 7; StackHawk price-link period removed; Wingman con notes unpriced extra scans (1-c).

## Re-rank
Conflict: 1-b's swap (Mend #4, Detectify #5) and 1-c's order were each computed in isolation. Combined order by research.md rule (score, then unrounded, then admin):
1 GitLab 8.6 · 2 DeepSource 8.2 · 3 Checkmarx One 7.7 · 4 GitGuardian 7.3 (7.25, admin 10) · 5 Mend.io 7.3 (7.25, admin 4) · 6 StackHawk 7.2 · 7 Detectify 7.1.
Updated: table rows, review block order and #n tags, jump_to_tool, plan.md, research.md score sheet and tie-break line. Top 3 unchanged, so short answer and quick picks keep their picks. FAQ names no ranks.
