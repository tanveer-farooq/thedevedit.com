# Revision 1 (2026-11-15)

Backup: final-pre-fixes.md. All fixes from audit-1-a, audit-1-b and audit-1-c applied.

- A1: Bitwarden con now reads "no threat detection or automated response" (the pricing page documents the Public API and ISO 27001/SOC 2). Core 7->8, Admin 7->8. Score 7.9 -> 8.5 (8.45).
- A2: Wazuh con now reads "no audit log details" (the docs cover SSO via Okta/Entra ID, RBAC, the server API and SOC 2). Core 7->9, Admin 6->9. Score 7.4 -> 8.7. Table SSO cell set to "Yes (docs: Okta, Entra ID)".
- A3: Removed the unsourced "trial needs a credit card" from the Defender cons.
- A fix 1: meta_description shortened.
- B: Okta add-ons line now names only Adaptive MFA and Device Access.
- C1: Nessus WHY line now says "claims the most CVE coverage in the industry".
- C2: Burp pricing now links /buy/pro for the per-user rule and the 1-, 3- and 10-year terms.

Re-rank: 1 Wazuh 8.7 · 2 Bitwarden 8.5 · 3 Defender 8.0 · 4 CrowdStrike Falcon 7.1 · 5 Okta 7.1 · 6 Tenable Nessus 7.1 · 7 Burp Suite 6.4.
Updated: rank tags, review block order, table rows/order/scores, score badges, short answer (Wazuh is best overall), quick picks (Defender is now BEST FOR M365 SHOPS), FAQ small-business answer, jump_to_tool, revision field, plan.md. Defender's "only tool with all five core elements" line still holds because Wazuh's core is 9. No excluded vendors added.
