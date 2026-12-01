# Revision 1: devops-security-tools (2026-11-15)

Backup: final-pre-fixes.md. Sources: audit-1-a.md, audit-1-b.md, audit-1-c.md. All find/replace fixes applied (each matched exactly once).

| Fix | Change | Status |
|---|---|---|
| A1 | JFrog pipeline fit 6 -> 10 (CI/CD, IDE plugins, CLI, FrogBot on all tiers) | done |
| A2 | JFrog admin 6 -> 9 (SAML/SCIM, RBAC, audit log, enforced policies) | done |
| A3 | JFrog Pro price wording: lists $150, shown discounted at $50 (review + table) | done |
| A-meta | Meta description shortened | done |
| A-pro | JFrog pro added: IDE plugins, CLI, FrogBot | done |
| B1 | Infisical admin 8 -> 9 (SOC 2 Type II stated); con replaced with paid scanning add-on | done |
| B2 | "Free to self-host" softened everywhere (lead line, WHY, pro, FAQ, quick pick, short answer) | done |
| B3 | "built-in" secret scanning removed | done |
| C1 | Docker Scout false SOC 2 con replaced with SSO/SCIM on Business | done (score unchanged; admin already 9) |
| Re-rank | GitLab 9.3, JFrog 9.0, Doppler 7.9, Infisical 7.9, GitGuardian 7.8, Docker Scout 7.6, Amazon Inspector 7.6. Rank labels, review block order, table rows, jump_to_tool, plan.md updated. | done |
| Tie-break | Stated on page: "Ties break on admin and compliance, then name (A to Z)". Doppler/Infisical identical breakdowns -> name; Docker Scout (admin 9) over Inspector (admin 6). | done |
| Short answer | Adds JFrog (9.0) as runner-up. Quick picks unchanged (GitLab, Doppler, Infisical still the best-for winners). | done |

Math: JFrog 2.7+1.5+1.0+1.2+0.8+1.8 = 9.0. Infisical 1.5+1.2+1.0+1.5+0.9+1.8 = 7.9.
Exclusions: no excluded vendor named.
| Lint | JFrog new pro merged into first pro to keep 3 bullets | done |
