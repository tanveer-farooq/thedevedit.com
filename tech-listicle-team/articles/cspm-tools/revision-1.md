# Revision 1: cspm-tools (2026-11-15)

Backup: final-pre-fixes.md. Applied every find/replace in audit-1-a.md, audit-1-b.md, audit-1-c.md.

## Score changes (rubric recomputed)
- Prowler: Workflow and admin 7 -> 9 (Jira, SIEM export, SAML SSO documented). 9.15 -> 9.45 = 9.5. INTEGRATIONS adds custom SIEM export.
- Datadog: Posture coverage 8 -> 9 (KSPM on pricing page). 7.50 -> 7.80 = 7.8.
- Powerpipe: Cloud coverage 4 -> 10 (AWS, Azure, GCP plus another environment on powerpipe.io); Workflow and admin 7 -> 8. 7.15 -> 8.50 = 8.5.

## Re-rank
Old: Prowler, Defender, Datadog, AWS Security Hub, Sysdig, Google SCC, Powerpipe.
New: 1 Prowler 9.5, 2 Defender 8.7, 3 Powerpipe 8.5, 4 Datadog 7.8, 5 AWS Security Hub 7.5, 6 Sysdig 7.2, 7 Google SCC 7.2 (Sysdig wins tie on Workflow 8 vs 6).
Updated: table rows and #N, review block order and badges, jump_to_tool, plan.md, research.md score rows. Dek, short answer and quick picks reference Prowler/Defender/AWS by tag and score; still accurate (Prowler figure updated to 9.5).

## Text fixes
- Sysdig lead now a definition; Sysdig cloud con reworded (audit b).
- Powerpipe: SAML 2.0 SSO pro (no directory sync claim); cloud-list con replaced; WHY line adds cloud coverage full marks with named clouds (lead).
- GSC: INTEGRATIONS tiered correctly; attack path quote replaced with verified wording; WHY line states the Standard tier is scored (non-blocking note).
- FAQ multicloud answer adds Powerpipe.
- Excluded vendors: none named. Oracle/OCI (excluded) deliberately left out of the Powerpipe cloud list.
