VERDICT: REVISE
CYCLE: 1 (group c: #6 LDPlayer, #7 MEmu)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 8, Trust 6)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 36 (VERIFIED 27, NEEDS_SOURCE 2, OUTDATED 0, CONTRADICTED 4, UNVERIFIABLE 1, OPINION 2, MARKETING_CLAIM 0)

Scope: LDPlayer and MEmu review blocks, their comparison-table rows, their score-sheet rows and Absence checks rows in research.md, and the FAQ sentence that names LDPlayer. Sources were the cache pages fetched 2026-12-05 11:07 UTC and fresh WebFetch/WebSearch calls made today. Direct curl to ldplayer.net returns Akamai "Access Denied", so LDPlayer pages were read through WebFetch.

## Blocking issues

1. **LDPlayer score sheet: "no vendor-dated release in 6 months" is CONTRADICTED, and the rank changes.** LDPlayer publishes a [version history](https://www.ldplayer.net/other/version-history-and-release-notes.html) page. Its newest entries are "Version: 14.0.39.0" dated "262026-11" (26 Nov 2026), 14.0.36.0 (13 Nov), 14.0.34.1 (2 Nov), 14.0.32.0 (20 Oct), 14.0.30.0 (13 Oct) and 14.0.29.2 (10 Oct). The research.md Absence checks row also says "no changelog page found", but the page is linked from the site's "Updates" nav. Under the approved rule, Security and maintenance goes from 6 to 7. The unrounded total becomes 3.00 + 0.90 + 1.20 + 1.35 + 1.75 = **8.20 (8.2)**, which is above Appetize's 8.15 (also shown as 8.2). LDPlayer therefore ranks **#5** and Appetize **#6**. Fix in R1.
2. **MEmu PRICING absence sentence is CONTRADICTED.** The draft says "we found no paid plan or ad-free tier on memuplay.com". But every memuplay.com footer links to "MEmu for Business" at https://www.memuplay.com/business, not /business.html, which is the URL research.md tried and found 404. That page offers "Say no to the annoying pop up ads: Remove all the advertisements to enjoy a faster loading speed and a better viewing experience", plus custom builds through a contact form ("or contact us now", business@microvirt.com). MEmu's own [privacy policy](https://www.memuplay.com/privacy.html) also refers to "the inquiry process of enterprise license". The table cell "No paid plan" and the score-sheet readings "fully free", "no paid product found" and "no business licence" are wrong for the same reason. Fix in R2.

## Revision instructions

**R1 (blocking 1). Move LDPlayer to #5.**
- research.md score sheet, LDPlayer row: Security and maintenance "7: Android 14 (L1), release 14.0.39.0 dated 26 Nov 2026 (L10), privacy policy lists collected data (L11); ads in free edition (L6, L8); no business licence; no checksum". Unrounded 8.20, Score 8.2.
- Add claim row L10: `https://www.ldplayer.net/other/version-history-and-release-notes.html | 2 | 2026-12-05 | "Version: 14.0.39.0"` (date shown as "262026-11").
- Add claim row L11: `https://www.ldplayer.net/other/privacy_policy.html | 2 | 2026-12-05 | "App activity such as app installation, app uninstallation"`.
- Remove the Gaps bullet "LDPlayer 14's release date comes only from press coverage…".
- draft.md: swap the #5 and #6 blocks, the table rows and the `jump_to_tool` order so LDPlayer is #5 and Appetize is #6.
  - LDPlayer lead line: "8.2 /10". SCORE BREAKDOWN: "Security and maintenance 7". Table SCORE (INTERNAL): 8.2.
  - LDPlayer WHY WE PICKED IT: "It ranks #5 of 7 on our rubric: it documents every emulation feature we check and posts dated releases every few weeks, but runs only on Windows and shows ads unless you pay."
  - Appetize's card must say "ranks #6 of 7". This is outside group c, so the lead should pass it to the group-b writer.
- Optional PROS swap (replaces "The ADB guide was updated in September 2026 for LDPlayer 14."): "Its [version history](https://www.ldplayer.net/other/version-history-and-release-notes.html) lists six LDPlayer 14 builds between Oct 10 and Nov 26, 2026."

**R2 (blocking 2). Correct MEmu's pricing everywhere.**
- PRICING line: "**PRICING:** As of Dec 2026, MEmu is free with ads; [MEmu for Business](https://www.memuplay.com/business) offers ad removal and custom builds through a contact form, with no public price."
- Table row #7: PRICING "Free; Business by contact form" · BUSINESS PLAN WITH SSO "No (no SSO listed)".
- Score sheet, MEmu row:
  - Free and entry access 8: free edition; the paid business licence is unpriced, so not "fully free".
  - Pricing clarity 9: business tier is sales-only.
  - Security and maintenance 7: business licence via /business and the privacy policy's "enterprise license".
  - Unrounded 2.40 + 0.90 + 1.20 + 1.35 + 1.75 = 7.60. Score 7.6, still #7. Update the lead line, SCORE BREAKDOWN and table score to match.
- Add claim rows:
  - E8: `https://www.memuplay.com/business` "Remove all the advertisements to enjoy a faster loading speed and a better viewing experience"
  - E9: `https://www.memuplay.com/privacy.html` "During the inquiry process of enterprise license"
- Replace the MEmu Absence checks row with:
  - Claim: "MEmu for Business: no public price".
  - Pages: https://www.memuplay.com/ (home), https://www.memuplay.com/business (business/pricing), https://www.memuplay.com/support.html (help), https://www.memuplay.com/blog/release-archive.html (changelog), https://www.memuplay.com/privacy.html (trust).
  - Search: `"MEmu for Business" OR "MEmu enterprise" license Microvirt`.
  - Result: business page offers ad removal and customisation via a contact form; no price on any page checked. Auditor confirmed on 2026-12-05.

**R3. LDPlayer Absence checks row (the absence claim itself holds: VERIFIED).** Replace "(blog; no changelog page found)" with "https://www.ldplayer.net/other/version-history-and-release-notes.html (changelog)". Add "https://www.ldshop.gg?platformChannel=ldplayer-web (the site's 'Sale' link; game top-ups only, no LD Premium listing)". Auditor confirmed on 2026-12-05 that there is no LD Premium price on the home, membership help, ADB/ldconsole docs, privacy policy, version history or LDShop pages.

**R4. LDPlayer table row.**
- PRICING "LD Premium (price at checkout)": the "at checkout" part is UNVERIFIABLE. The membership page only says to "choose the monthly or yearly plan" after sign-in. Change it to "LD Premium (no public price)".
- BUSINESS PLAN WITH SSO "LD Premium (consumer)": this lists a consumer plan under a column the reader reads as "business plan with SSO", and no SSO is documented. Change it to "No (consumer LD Premium only)".

**R5. MEmu label "Best free Windows player" contradicts the page's own ranking.** LDPlayer, MuMu Player and BlueStacks are also free on Windows and rank higher. Replace the lead line with "**Best for no-subscription Windows play**" and the table BEST FOR with "No-subscription play". This holds because MEmu sells no consumer membership. Source: homepage "MEmu Play is a free software that may contain advertisements."

**R6. LDPlayer CONS, port clash.** Replace it with "Instance 0 of LDPlayer 9 and 14 both claim ADB port 5555 when run together." Source: the [ADB guide](https://www.ldplayer.net/support/ldplayer-adb-command-usage-guide.html), "If Instance 0 of both LDPlayer 9 and LDPlayer 14 run simultaneously… both will attempt to seize 5555".

**R7. LDPlayer CONS, beta.** Replace it with "The homepage still labels LDPlayer 14 'Beta'." The version history does not use the word, so the label is the only evidence.

**R8. MEmu CONS, download.** Replace it with "Release notes link the 9.5.9 download to a Google Drive file." The main DOWNLOAD button goes to memuplay.com/download.html, so the current wording overstates the point.

**R9. MEmu dates.**
- Opening sentence: "MEmu's 9.5.9 release notes, dated Nov 19, 2026, fix a bug that…". The homepage shows "Version 9.5.9 2026.11.27", so "shipped on Nov 19" is ambiguous.
- PROS privacy line: "A [privacy policy](https://www.memuplay.com/privacy.html), last updated Sep 2019, lists the data MEmu collects."
- Recommended new CON, sourced to the same vendor policy: "Its privacy policy names ad networks among the parties it shares personal data with."

**R10. LDPlayer 9 = Android 9 has no claim row (NEEDS_SOURCE).** Fetch and quote LDPlayer's own LDPlayer 9 post (https://www.ldplayer.net/blog/ldplayer9-faster-higher-smother-android-emulator.html), which describes it as Android 9 (Pie) based, and add it as row L1c.

## Rulings
- **The rubric is applied evenly to #6 and #7 apart from blocking items 1 and 2.**
  - VT guides count as hardware acceleration for both tools, matching the rule-reading note.
  - LDPlayer's "Business Inquiry" mailto link is not a business licence: no credit.
  - Both privacy policies list collected data, so both get credit.
  - Both lose the signed-download point; neither publishes a checksum or signing statement.
- **MEmu Emulation capability stays at 8 unless the writer finds vendor documentation.** The /business page has only the heading "Customize the device profiles", with no screen size or Android-version detail. memuplay.com GPS pages point to third-party fake-GPS apps. So screen-size profiles and sensor simulation stay uncredited. If the writer finds a memuplay.com page documenting both, Emulation becomes 10 and the total 8.20, which ties LDPlayer; record the search in research.md either way.
- **Ads and data statements are sourced correctly.**
  - LDPlayer's ad line quotes LDPlayer's own blog.
  - MEmu's "may contain advertisements" quotes its homepage.
  - MEmu's data claim cites its own privacy policy.
  - No third-party adware reports are used.

## Needs human input
- Screenshots for LDPlayer and MEmu (non-blocking, per brief).
- No rubric design issue.

## Claim table (non-VERIFIED only)
| ID | Claim | Status | Evidence | Gemini | Resolution |
|---|---|---|---|---|---|
| C21 | score sheet: LDPlayer "no vendor-dated release in 6 months" | CONTRADICTED | ldplayer.net/other/version-history-and-release-notes.html (14.0.39.0, 26 Nov 2026) | skipped | R1 |
| C29 | "we found no paid plan or ad-free tier on memuplay.com" | CONTRADICTED | memuplay.com/business; memuplay.com/privacy.html | skipped | R2 |
| C33 | table: MEmu "No paid plan" | CONTRADICTED | same | skipped | R2 |
| C34 | score sheet: MEmu "fully free", "no paid product", "no business licence" | CONTRADICTED | same | skipped | R2 |
| C18 | table: "LD Premium (price at checkout)" | UNVERIFIABLE | membership-system-introduction.html | skipped | R4 |
| C19 | table SSO column: "LD Premium (consumer)" | NEEDS_SOURCE | no SSO documented | skipped | R4 |
| C2 | "LDPlayer 9 on Android 9" | NEEDS_SOURCE | vendor blog (not in research) | skipped | R10 |
| C35 | "Best free Windows player" | OPINION | contradicted by own ranking | skipped | R5 |
| C36 | "Best for Windows multi-instance" | OPINION | backed by ldconsole multi-instance docs and synchronizer | skipped | accepted |

## Audit results
3 Sources ✓ vendor pages only; one URL error (/business.html vs /business).
4 Product claims ✗ MEmu pricing/business (R2).
5 Competitor claims ✓.
6 Technical ✓ ADB ports, ldconsole commands, VT; port-clash scope narrowed (R6).
7 Outdated ⚠ MEmu privacy policy is dated 2019 (R9); LDPlayer "beta" wording (R7).
8 E-E-A-T ⚠ 7: two contradicted claims about these tools' own sites; 8+ after R1 and R2.
9 Intent ✓.
10 SEO ✓ (not in group scope beyond the rows).
11 AEO ✓.
12 GEO ✓ dated, quotable statements.
13 Entities ✓ JUST OKAY/XUANZHI and Microvirt correct.
14 Fluff ✓.
15 Directness ✓.
16 Human writing ✓.
17 Repetition ✓.
18 Listicle/structure ✗ ranking order (R1); MEmu "best" label (R5); SSO column (R4).
19 Intro: n/a for group.
20 Conclusion: n/a.
21 FAQ ✓ "LDPlayer remove ads only on paid memberships" verified.
22 Links ✓ all OK per source-check; add the /business and version-history links.

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
