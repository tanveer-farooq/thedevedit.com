VERDICT: REVISE
CYCLE: 2 (group: integrations, delta audit of the 1 new INTEGRATIONS line only)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8). Unchanged from cycle 1.
GEMINI LAYER: SKIPPED (HTTP 429: free-tier quota limit 0 for gemini-3.1-pro; single attempt on 2026-12-01, claims in computer-security-software/gemini-claims-2-integrations.txt)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 2 (VERIFIED 2, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

The source pages were fetched on 2026-12-01 (partners page and MTD page).

## Blocking issues
1. **Zimperium > CONS**: "Its MTD page names no specific integration partners." This is still literally true; the MTD page fetched today names no partner. But the card now lists 8 named partners two fields above, so a reader sees the card contradict itself. The Con also describes a page, not a product limit. Fix: R1.

## Revision instructions
R1. Zimperium (#2), Con 3 (final.md and the HTML Cons row). Replace "Its MTD page names no specific integration partners." with:
`  - Its partners page shows logos only, with no integration details.`
This is 11 words, within the 12-word cap.
- Source: https://zimperium.com/partners (fetched 2026-12-01). Partner names appear only as logo images and link slugs under "SIEM & SOAR Integrations", "Zero Trust, Identity & Access Management" and "Enterprise Mobility Management (EMM)". There is no descriptive text.
- Score is unaffected. The Admin and integration 8 rationale (SIEM/SOAR/XDR export found; unified console and compliance policies not found) does not change.

## Needs human input
None.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C-I1 | Zimperium: "Integrations include Splunk, CrowdStrike, Okta, Microsoft Intune, BlackBerry, Jamf, Samsung and Citrix" | VERIFIED | https://zimperium.com/partners | skipped | See the evidence notes below the table. |
| C-ZI-con | Zimperium Con: "Its MTD page names no specific integration partners." | VERIFIED (literal) | https://www.zimperium.com/mobile-threat-defense/ (now redirects to zimperium.com/mtd/mobile-threat-defense) | skipped | Internally inconsistent with the new line. Fix: R1. |

Evidence for C-I1, from the partners page:
- **SIEM & SOAR Integrations:** Splunk (links to splunkbase app 4110) and CrowdStrike (links to /mtd/integration/crowdstrike).
- **Zero Trust, Identity & Access Management:** Okta (links to okta.com/integrations/zimperium/) and Samsung.
- **Enterprise Mobility Management (EMM):**
  - Microsoft Intune appears as a "Microsoft" logo linking to /partners/microsoft-intune/.
  - BlackBerry, Citrix, Jamf and Samsung also appear here.

The names are shown only as logos and alt text, with no visible text labels.

## Audit results
- 3 Source quality: ⚠ The source is first-party, but logo-only. The H1 is "The Zimperium Partner Ecosystem", while the page's `<title>` reads "Mobile Security Glossary | Zimperium" (a vendor template bug). This is acceptable.
- 4 Product claims: ✓ for the line, ✗ for the Con's consistency (see R1). The Pro "Feeds MDM, SIEM, SOAR and XDR platforms." is consistent with the line.
- 5-7: ✓
- 8 E-E-A-T: ✓
- 9-17: ✓ No change from cycle 1.
- 18 Listicle / page structure: ✓ with one ruling:
  - **Lint "INTEGRATIONS names 9 items" is a false positive.** The line names exactly 8. The counter appears to count the trailing "per [source]" clause.
  - The anchor "Zimperium's partners page" is 3 words ✓.
  - Lint's Microsoft Defender for Endpoint "3 items" flag is outside this group's scope.
- 22 Links: ✓
  - https://zimperium.com/partners returns 200 with no redirect, and its canonical URL is itself.
  - The HTML row matches final.md.
  - [4] goes to #src-4 (zimperium.com/partners), matching.
  - Outside scope: the card's cycle-1 MTD links (www.zimperium.com/mobile-threat-defense/) now redirect to zimperium.com/mtd/mobile-threat-defense. Source-check should flag this. Updating the URLs would be a good idea.
- Excluded vendors: ✓ All 8 names pass. Citrix is owned by Cloud Software Group, which is not listed. The same page also shows IBM, Oracle and Amazon logos; IBM and Oracle are excluded and correctly were not used.

## Previous instructions check
Not applicable (new line only).

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
