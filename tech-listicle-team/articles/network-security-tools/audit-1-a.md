VERDICT: REVISE

# Audit 1-a: network-security-tools (2026-11-15, group mode, scope #1-#3 + dek, short answer, quick picks, table, FAQ, E-E-A-T, intent)

Lint: 0 FAIL, 6 WARN (Tailscale INTEGRATIONS 11 items is in scope). source-check: 0 broken links; OP2/OP2b (OPNsense €149) out of scope for this group.

Verified against pages fetched today: NetBird pricing (€0 up to 5 users/100 machines, Team €6 with SSO+SCIM+audit logs, Business €12 with posture checks + traffic events + SIEM streaming, Enterprise "Contact us"), NetBird BSD-3/WireGuard quotes; Tailscale $0 "Free forever" up to 6 users, non-commercial only, $8/$18/Custom, flow logs on Premium, SOC 2 Type II and ACL quote on /security, integrations page names CrowdStrike, Jamf, Intune, Splunk, Datadog, Terraform, Kubernetes; pfSense CE "No Charge", TAC Lite $129/yr, $399/$799 higher tiers, "appliance, bare metal / virtual machine software, and cloud software", "Select from AWS/Azure Marketplace".
Rubric math: NetBird 8.95 -> 9.0, Tailscale 8.65 -> 8.7, pfSense 8.15 -> 8.2. All correct.
Excluded vendors: none named in scope (Microsoft/Google/AWS allowed per excluded-vendors.md). Intent (commercial investigation) and E-E-A-T (method, no hands-on claim, dated prices, disclosure) OK.

## Fixes
1. Dek implies pfSense, Twingate and OPNsense are #2-#4, but Tailscale is #2.
FIND: NetBird ranks first; pfSense, Twingate and OPNsense follow with free tiers.
REPLACE: NetBird ranks first, and four of the other six have a free tier.

2. Tailscale INTEGRATIONS lists 10 names (cap 4 to 8).
FIND: CrowdStrike, Jamf, Intune, Kubernetes, Terraform, Datadog and Splunk, per
REPLACE: CrowdStrike, Jamf, Intune and Splunk, per
