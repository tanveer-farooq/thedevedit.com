VERDICT: PASS

Scope: #4 Twingate, #5 OPNsense. Cycle 1, group mode. Pages fetched 2026-11-15.

Lint: 0 FAIL, 6 WARN (word counts below card; Twingate 168, OPNsense 162 are soft warns, not blocking).
source-check.md: OP2/OP2b "€149,00 / year" flagged MISSING; manual curl of shop.opnsense.com shows "€ 149,00 / year" (HTML entity) and JSON-LD price 149.00 EUR. Verified.

Twingate (twingate.com/pricing): Starter free up to 5 users; Teams $5/user/mo with "SSO via Google Workspace" and "Native device posture checks"; Business $10/user/mo with "User provisioning & management via IdP", "SSO via Okta, Entra ID"; DNS filtering* (add-on) on Business and Enterprise; "Audit logs for changes to Admin Console"; Okta/Entra ID/Google Workspace integrations listed; no SOC 2 on page. All verified.
OPNsense (opnsense.org, shop): Suricata inline IPS quote, IPsec/OpenVPN quote plus WireGuard, NetFlow "most active users..." quote, Business Edition €149/yr, OVA, GeoIP, OPNcentral, "valid for only one installation". All verified.

Rubric: Twingate 8*.30+6*.15+10*.15+8*.15+8*.25 = 8.0 OK. OPNsense 2.4+0.9+1.5+1.5+1.25 = 7.55 -> 7.6 OK. Table rows match reviews.
Exclusions: neither vendor (or parent) excluded. No claim stronger than source. House rules OK.

Fixes: none.
