VERDICT: REVISE
CYCLE: 2 (group: integrations, delta audit of the 3 new INTEGRATIONS lines only)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8). Unchanged from cycle 1, provided R1 lands.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro; single attempt on 2026-12-01, claims in computer-security-software/gemini-claims-2-integrations.txt)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 4 (VERIFIED 3, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

All source pages were fetched on 2026-12-01.

## Blocking issues
1. **Zscaler > SCORE BREAKDOWN, "Admin and compliance 5"** (research.md: "Admin 5 (floor): compliance resource linked but not named on fetched pages").
   - The new INTEGRATIONS line cites https://www.zscaler.com/partners/technology.
   - That page states: "Identity SAML and SCIM integrations with identity providers for SSO and zero trust user access" and "Okta integrates with Zscaler via SAML and SCIM to deliver seamless, authenticated and secure access to applications."
   - The rubric deducts for missing "SSO, IdP user provisioning (SCIM or group sync)". Both are now documented on a page this card cites, so the Admin score of 5 is CONTRADICTED.
   - The line itself is correct. The score rationale must change (R1).

## Revision instructions
R1. Zscaler (#6) score.
- Admin and compliance 5 → **7**: SSO and SCIM are now found. Admin audit logs, traffic or flow logs and SOC 2/ISO 27001 are still not named on the fetched pages.
- New unrounded score: 0.30×9 + 0.15×6 + 0.15×6 + 0.15×7 + 0.25×7 = **7.30**, which rounds to **7.3** (was 6.9).
- Rank is unchanged: #6, below OPNsense 7.55 and above Tenable Nessus 6.20.
- Update the score sheet and the Zscaler reasoning in research.md to: "Admin 7: SSO and SCIM via IdP integrations (partners/technology page); audit logs, flow logs, SOC 2/ISO not named (-3)". Add the partners URL as a claim source.
- Update the card's score badge, the SCORE BREAKDOWN ("Admin and compliance 7"), the WHY WE PICKED IT line only if it cites the score, and every 6.9 reference in final.md and the HTML.
- Re-run lint for the rubric math.
- Optional (writer's call, not required): the page also says partners are "ingesting Zscaler's logs" (Varonis, Chronicle). I did not count that as documented traffic or flow logs.

## Needs human input
None.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C-I1 | pfSense: "Integrations include BIND, FreeRADIUS, FRR, HAProxy, Avahi and apcupsd" | VERIFIED | https://docs.netgate.com/pfsense/en/latest/packages/list.html | skipped | All 6 are rows in the package list ("BIND Provides a GUI for BIND DNS server", "FRR A GUI for the FRR routing daemon…", "apcupsd Controls all APC UPS models"). |
| C-I2 | OPNsense: "Integrations include FRR, BIND, ZeroTier, ClamAV, nginx, Caddy, FreeRADIUS and ntopng" | VERIFIED | https://docs.opnsense.org/plugins.html | skipped | All 8 are community plugin entries (Dynamic Routing (FRR), BIND Plugin, Zerotier, ClamAV, nginx, Caddy, FreeRADIUS, ntopng). The page spells it "Zerotier"; "ZeroTier" is the vendor's own brand, so it is fine. |
| C-I3 | Zscaler: "Integrations include Microsoft, CrowdStrike, AWS, Okta, Rubrik, SAP, Zoom and Box" | VERIFIED | https://www.zscaler.com/partners/technology | skipped | All 8 are partner cards with integration copy (for example, the card titled "Microsoft" links to the Azure identity deployment guide, and "SAP … secure, scalable access with ZPA"). The integrations are platform-wide, while the card leads on ZPA. That is acceptable because the card is titled "Zscaler". |
| C-ZS-admin | Zscaler score "Admin and compliance 5" | CONTRADICTED | same partners page (SAML and SCIM for SSO) | skipped | R1 |

## Audit results
- 3 Source quality: ✓ All are first-party docs or partner pages.
- 4 Product claims: ⚠ Line scope ✓. Zscaler score rationale ✗ (see R1).
- Cons checks:
  - pfSense Cons ("no SSO or SCIM", "no device posture") are not contradicted. FreeRADIUS is a RADIUS server package, not SSO.
  - OPNsense Cons ("no SSO or audit log features") are not contradicted.
  - Zscaler Con "no device posture checks on fetched pages" still holds. "Posture" on the partners page appears only as "security posture" in a Qualys card.
- 5-7 Competitor, technical, outdated: ✓ The pfSense docs page was last updated Dec 19 2025 and is current for the package list.
- 8 E-E-A-T: ⚠ Trust depends on R1.
- 9-17: ✓ No change from cycle 1.
- 18 Listicle / page structure: ✓ with one ruling:
  - **Lint "INTEGRATIONS names 9 items" is a false positive** for OPNsense and Zscaler. Each names exactly 8. pfSense names 6, which is within the 4 to 8 range.
  - Anchors of 3 words or fewer ✓ ("pfSense package list", "OPNsense plugin docs", "Zscaler's technology partners").
- 22 Links: ✓
  - All 3 URLs return 200 with no redirect.
  - HTML rows match final.md.
  - OPNsense [10] goes to #src-10 (docs.opnsense.org/plugins.html) and Zscaler [13] goes to #src-13 (zscaler.com/partners/technology), both matching.
  - pfSense uses an inline link to the same URL rather than [n]. That is acceptable, but this page now mixes both styles (non-blocking).
- Excluded vendors: ✓ All 22 names pass. ClamAV is Cisco-owned and nginx is F5-owned; neither parent is listed. The OPNsense page also lists "Cloudflare Tunnel" (excluded), which correctly was not used.

## Previous instructions check
Not applicable (new lines only).

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
