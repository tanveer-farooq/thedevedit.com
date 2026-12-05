VERDICT: REVISE
CYCLE: 2 (group: integrations, delta audit of the 4 new INTEGRATIONS lines only)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8). Unchanged from cycle 1. Trust is held at 8 only if R1 and R2 land.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro; run once on 2026-12-01 with gemini-claims-2-integrations.txt, no output written)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 5 (VERIFIED 3, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

All source pages were fetched on 2026-12-01. Huntress returns 403 to curl, so I read it through WebFetch twice.

## Blocking issues
1. **Huntress > INTEGRATIONS**: "…ServiceNow, Slack, Okta and Microsoft 365, per Huntress integrations page". On https://www.huntress.com/integrations, Slack, Okta and Microsoft 365 appear only under "SAT Directory Integrations": "Huntress integrates with the following technologies to enable easy onboarding and offboarding of learners." Their links are Slack-Integration-for-Security-Awareness-Training, Okta-SSO-for-SAT and Sync-Learners-with-Microsoft-Graph. They belong to Managed SAT, not the Managed EDR product this card reviews, so the product scope is wrong. "Okta SSO for SAT" also clashes with this card's Con "We found no SSO, RBAC or SOC 2 on its pages." Fix: R1.
2. **CrowdStrike Falcon > CONS**: "We found no SSO, RBAC or API on its pages." The new INTEGRATIONS line cites a CrowdStrike page titled "Pre-Configured Apps and API-Led Integrations | CrowdStrike Marketplace". CrowdStrike also publishes a public API reference at https://developer.crowdstrike.com/api-reference/collections/oauth2/ (HTTP 200 today, with collections for API Clients, API Integrations, Alerts and more). The "no API" con, and the Admin −1 for API in research.md, are now CONTRADICTED. Fix: R2. This changes the score and the ranking.

## Revision instructions
R1. Huntress INTEGRATIONS (final.md line 223 and the matching `<h4>Integrations</h4>` row in computer-security-software/index.html). Replace the line with:
`- **INTEGRATIONS:** Integrations include HaloPSA, Autotask, Kaseya BMS, Kaseya VSA, Datto RMM, N-able, Hudu and ServiceNow, per [Huntress integrations page](https://www.huntress.com/integrations).`
Source, same page: PSA Technologies lists HaloPSA, Autotask and Kaseya BMS. RMM Technologies lists Kaseya VSA, Datto RMM and N-Able (the vendor's own brand is "N-able"). ITSM Technologies lists Hudu and ServiceNow. All 8 names pass excluded-vendors.md. Do not use ConnectWise, NinjaOne, 1Password, CloudFlare or Wiz from that page, because their vendors are excluded.

R2. CrowdStrike Falcon (#6). Change Con 3 from "We found no SSO, RBAC or API on its pages." to:
`  - We found no SSO or RBAC on its pages.`
Then apply rubric line 51 (Admin and compliance: minus 1 for each of SSO, RBAC, API, SOC 2 or ISO 27001 not found):
- Admin 7 → 8, so the unrounded score is 7.55 + 0.20 = 7.75, which rounds to **7.8**.
- New order: Huntress 7.80 stays #4, CrowdStrike 7.75 becomes #5, Sophos 7.65 becomes #6, Microsoft Defender 7.55 stays #7.
- Update the score sheet, research.md line 72 ("SSO, RBAC not found (-2); API: developer.crowdstrike.com"), the tie note on line 64 (the CrowdStrike/Microsoft tie is gone), the card's score badge and SCORE BREAKDOWN (Admin and compliance 8), and every rank or score reference in the page and HTML.
- Re-run lint for the rubric math.
Source: https://developer.crowdstrike.com/api-reference/collections/oauth2/ (add it to research.md as a claim source).

## Needs human input
None.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C-I1 | ESET PROTECT: "Integrations include Amazon Web Services, Microsoft Entra ID, Palo Alto Networks Firewall, Cisco XDR, Splunk, Wazuh, Microsoft Sentinel and Datto RMM" | VERIFIED | https://www.eset.com/us/business/partner/integration/ | skipped | All 8 are ESET PROTECT integration tiles on the page ("ESET Endpoint Management plugin for Datto RMM", "Integrate ESET's threat intelligence with Sentinel's…"). The Entra ID tile describes identity protection, not SSO, so there is no clash with the "no SSO" Con. |
| C-I2 | Huntress: "…ServiceNow, Slack, Okta and Microsoft 365" | CONTRADICTED (scope) | https://www.huntress.com/integrations | skipped | Slack, Okta and Microsoft 365 are Managed SAT learner-directory integrations, not Managed EDR. The other 5 names are VERIFIED (PSA/RMM/ITSM). Fix: R1. |
| C-I3 | Sophos: "Integrations include Acronis, Armis, Auth0, Barracuda, Check Point Quantum Firewall, Cisco Duo, Cisco Umbrella and CrowdStrike Falcon" | VERIFIED | Sophos docs Products page (cited URL) | skipped | All 8 are on the "Products you can integrate with Sophos Fusion" list (page dated Sep 14, 2026). Note: the Integration licenses page says "You need an integration license pack or packs to integrate products with Sophos Fusion" (MSP Flex wording). Not blocking. |
| C-I4 | CrowdStrike: "Integrations include Zscaler, Abnormal AI, Rubrik, Netskope, NVIDIA, Okta, Proofpoint and ServiceNow" | VERIFIED | https://marketplace.crowdstrike.com/listings/ | skipped | Each name has a Falcon listing: ZIA Data Connector, Abnormal AI Falcon Identity integration, Rubrik Security Cloud Data Connector, Netskope Data Connector, NVIDIA AI Enterprise, Okta Data Connector & Response Actions, Proofpoint Data Connector, ServiceNow CMDB Ingest. |
| C-CS-con | CrowdStrike Con: "We found no SSO, RBAC or API on its pages." | CONTRADICTED | https://developer.crowdstrike.com/api-reference/collections/oauth2/ ; marketplace page title | skipped | R2 |

## Audit results
- 3 Source quality: ✓ All 4 sources are the vendors' own integration pages or docs.
- 4 Product claims: ✗ Huntress scope (see blocking issue 1).
- 5 Competitor claims: ✓ CrowdStrike Falcon appears on the Sophos list as an integration, not as a competitive claim.
- 6 Technical: ✓
- 7 Outdated: ✓ Every page was live on 2026-12-01. The Sophos page is dated Sep 14, 2026.
- 8 E-E-A-T: ⚠ Trust depends on R1 and R2.
- 9-12 Intent, SEO, AEO, GEO: ✓ No change from cycle 1.
- 13 Entities: ⚠ "N-able" in R1 uses the vendor's own brand spelling. Huntress's page writes "N-Able".
- 14-17 Fluff, directness, human writing, repetition: ✓ The lines are one sentence in a consistent pattern.
- 18 Listicle / page structure: ✓ with one ruling:
  - **Lint "INTEGRATIONS names 9 items" is a false positive** on all 4 lines. Each line names exactly 8 products. The counter appears to treat the trailing "per [source]" clause as a 9th item.
  - Format "Integrations include A, B … and H" ✓.
  - Anchors of 3 words or fewer ✓ ("ESET's integrations page", "Huntress integrations page", "Sophos integration docs", "CrowdStrike Marketplace").
- 19-21 Intro, conclusion, FAQ: not in scope.
- 22 Links: ✓ with one note:
  - All 4 URLs return 200 with no redirect. Huntress returns 403 to non-browser clients only, and the page loads in WebFetch.
  - HTML rows match final.md text exactly.
  - ESET [3] goes to #src-3 (eset.com/us/business/partner/integration/) and CrowdStrike [16] goes to #src-16 (marketplace.crowdstrike.com/listings/), both matching.
  - Huntress and Sophos rows use inline links (same URLs as final.md) rather than [n] citations. That is acceptable, but this page now mixes both styles. Consider [n] entries for consistency (non-blocking).
- Excluded vendors: ✓ All 32 names pass. Datto, Autotask and Kaseya VSA are Kaseya-owned, and Kaseya is not listed. Splunk and Cisco are not listed. Auth0 is Okta-owned. ESET's page also lists ConnectWise and IBM QRadar, which correctly were not used.

## Previous instructions check
Not applicable. The integration lines are new in this cycle. Cycle 1 (audit-1-a/b/c) items were not re-audited per the group scope.

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
