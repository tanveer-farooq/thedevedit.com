VERDICT: REVISE
CYCLE: 1 (group b: #4 MuMu Player, #5 Appetize)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 7)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 32 (VERIFIED 28, NEEDS_SOURCE 0, OUTDATED 1, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

Scope: MuMu Player and Appetize review blocks (draft.md lines 215-277), their comparison-table rows (97-98), the price note (102), FAQ mentions (354, 357, 360, 362-363), research.md scoring rows 73-74, notes 62-63 and 208-209, sources M1-M11 and P1-P12.

## Blocking issues

1. **Appetize internal score uses a contradicted absence finding.** research.md line 74 and note line 209 say "no dated release found in 6 months" / "Appetize publishes no dated changelog we could find". Appetize does publish a dated changelog: https://docs.appetize.io/changelog (fetched 2026-12-05) has a "November 2026" entry ("New Automation Commands, Add Media and Network Intercept Updates") and entries for each month back to early 2026. The docs left nav on the cached SSO page (cache b6948cfdd1ec597b.txt) also links "Changelog". Under the approved rule ("From 10, minus 1 each missing: ... a release in the last 6 months ..."), Appetize earns that point. Security and maintenance goes from 8 to 9. Weighted total: 2.7 + 0.9 + 1.2 + 1.35 + 2.25 = 8.40, so 8.4. Rank stays #5 (BlueStacks and MuMu 9.0 > 8.4 > LDPlayer 8.0). This one tool was scored against its own evidence, so the internal numbers lint reads are wrong. Fix: see R1.

2. **MuMu Player's quarterly and annual prices are shown as permanent discounts but are promotional.** The membership page (cache d21f152b8c91797d.txt, fetched today) says: "The following Premium plans are currently available at promotional prices: Monthly: $10.00 every 30 days (standard price: $12.00) ... Quarterly: $27.00 every 90 days (standard price: $36.00) ... Annual: $72.00 every 365 days (standard price: $144.00)" and "Promotional prices apply during the current promotional period and may change afterward." At standard prices every term works out to $12 a month, so there is no lasting multi-term discount. The draft discloses the promotion only for the monthly price:
   - PRICING: "... or $72.00 a year." (no promo note)
   - PROS: "Quarterly and annual plans cut the monthly equivalent to $9 and $6." (presented as a standing advantage)
   Fix: see R2 and R3.

## Revision instructions

R1. research.md line 74 (Appetize scoring row), Security and maintenance cell: replace "no dated release found in 6 months" with "changelog entry Nov 2026 (docs.appetize.io/changelog)". Set the cell to 9, unrounded total 8.40, rounded 8.4. Add a source row, e.g. `| P13 | Dated changelog | https://docs.appetize.io/changelog | 1 | 2026-12-05 | "November 2026" |`. Delete note line 209. In draft.md change Appetize's internal score from 8.2 to 8.4 in three places: table row #5 SCORE (INTERNAL), lead line "**Best in the browser** · **8.2 /10**", and SCORE BREAKDOWN "Security and maintenance 8" to "Security and maintenance 9". No reader-facing text changes; "ranks #5 of 7" stays. Re-run lint.

R2. draft.md MuMu PRICING bullet. Replace:
`... [Premium](https://www.mumuplayer.com/help/win/membership-benefits.html) is "$10.00 every 30 days (standard price: $12.00)" or $72.00 a year.`
with:
`... [Premium](https://www.mumuplayer.com/help/win/membership-benefits.html) is "$10.00 every 30 days (standard price: $12.00)" or $72.00 a year (standard $144.00), both promotional prices.`
Source: same page, quote above. Fix research.md line 143 (M5b) as well so the row notes "(standard price: $144.00)".

R3. draft.md MuMu PROS. Replace "Quarterly and annual plans cut the monthly equivalent to $9 and $6." with "Paid plans are billed every 30, 90 or 365 days and can be cancelled anytime." Source: same page ("Monthly ... Quarterly ... Annual ..."; "You can cancel your subscription at any time."). Alternative: keep the numbers but add "at current promotional prices". The replacement is cleaner because CONS already covers the promotion.

R4 (non-blocking, accuracy upgrade). Appetize WHY WE PICKED IT: the device-list page still tops out at Android 16, but the changelog says "Added support for Android 17 and the Pixel 11 Pro and Pixel 11 Pro XL devices" (August 2026). Optional replacement for the last sentence: `Its [changelog](https://docs.appetize.io/changelog) added Android 17 and the Pixel 11 Pro in August 2026.` If you keep the current sentence, it is still true per https://docs.appetize.io/features/devices-and-os-versions ("Pixel 9 Pro pixel9pro 15.0, 16.0"). Also update research.md line 41 "Android up to 16" to "Android up to 17 (changelog, Aug 2026)".

## Rulings

- **MuMu promotional price and the "$10/month" rule.** The page labels $10.00 as promotional and gives "equivalent to $10.00 per month", which meets "at or below $10/month". research.md note 62 (promo prices that meet the threshold on the day checked count) is a reasonable literal reading, and the draft discloses the promotion in the table note, PRICING and CONS. Accepted. The note 208 fallback (Free and entry access 8, total 8.65, still #4) is correct.
- **Rubric applied evenly.** MuMu (10/8/10/10/7) matches BlueStacks line for line: both credited Apple silicon as acceleration, both docked for ads in the free edition, no business licence and no vendor signing or checksum statement. My site search found no checksum or signing page on mumuplayer.com, only third-party scanner pages, so the deduction stands. Appetize: Emulation 9 (no host acceleration documented; a cloud service can't show one, and the rule is applied literally), Host 6 (cloud browser only), Free and entry 8, Pricing clarity 9 (Enterprise is sales-only; Starter is sold monthly, so there's no annual-only deduction), Security 9 after R1 (docked only for having no download). All consistent.
- **Appetize privacy policy credit.** The policy (rendered https://appetize.io/legal) lists collected data ("IP address, Browser's user agent, Name/Surname, Email address") but is framed around "when you use our website". Because the product runs on that website and the DPA on the same page covers "Customer Personal Data ... processed by Appetize.io for the purpose of providing the Software", the credit is accepted. Without it Appetize would fall below LDPlayer, so the ruling matters and is recorded here.
- **Headless checks.** M3b confirmed in a headless-Chrome render (30 s budget) of https://www.mumuplayer.com/download/: "Latest update: Dec 3, 2026 Current version: V 6.8.20". The same render shows "Requires Apple Silicon Mac" and Windows ARM "V 1.8.5 Beta". P9 confirmed: "What data do we collect?" on https://appetize.io/legal. The release-notes page lists V6.8.16 (2026-11-20) as its newest entry, so the draft correctly cites the download page for V6.8.20.
- **Excluded vendors.** NetEase (the MuMu footer says "©1997- 2026 NetEase, Inc."; privacy entity "Hong Kong NetEase Interactive Entertainment Limited") and Appetize.io LLC (legal page: "a duly registered company in the United States") are not in excluded-vendors.md. Integration lines name no excluded vendor (no GitHub, no Stripe).
- **Internal scores in the draft.** The 9.0 and 8.2 lead lines, SCORE BREAKDOWN and SCORE (INTERNAL) column sit inside the converter's internal markup and lint passes the no-score check. Not raised.

## Needs human input
- Screenshots for MuMu Player and Appetize (marked; these don't block the audit).

## Claim table (non-VERIFIED only)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C-Ap-S | research.md: "no dated release found in 6 months" (Appetize Security 8) | CONTRADICTED | https://docs.appetize.io/changelog ("November 2026") | skipped | R1 |
| C-Mu-P | "Quarterly and annual plans cut the monthly equivalent to $9 and $6." / "or $72.00 a year" | CONTRADICTED (promo shown as standing) | https://www.mumuplayer.com/help/win/membership-benefits.html | skipped | R2, R3 |
| C-Ap-OS | research.md: "Android up to 16" | OUTDATED | https://docs.appetize.io/changelog (Android 17, Aug 2026) | skipped | R4 |
| C-Best | "Best for Windows and Mac play" / "Best in the browser" | OPINION | rubric plus docs | skipped | Acceptable; ranking method is stated |

Verified with sources fetched today (cache or live) include: MuMu homepage claims (unlimited instances, Android 15/12, Windows/ARM/macOS, joysticks and touchpad gestures, Windows ARM Beta), ADB 127.0.0.1:7555, Mac CLI phone/tablet devices, V6.7.1 Virtual Location fix, membership benefits (remote control, booster, translation, skins, ad-free, SVIP for macOS), privacy policy content. Appetize: pricing ($59 annual / $89 monthly, $708/$1068, 500 min then $0.06/min, Free 2 devices / 30 min / 3-minute sessions, Playwright, embed, sharable links), ADB tunnel with Android Studio, mock location, hosting options, SSO only on Enterprise with OIDC/SAML/Azure AD/Google Workspace, SOC 2 Type 2 and ISO 27001, .apk/.apks only.

## Audit results
3 Source quality ✓ vendor docs and pricing pages, tier 1-3
4 Product claims ⚠ MuMu promo framing (B2)
5 Competitor claims ✓ (no comparative put-downs; FAQ BlueStacks vs MuMu is sourced)
6 Technical accuracy ✓ ADB tunnel, APK/AAB conversion and VT/Apple silicon described correctly
7 Outdated info ⚠ Appetize Android 17 not reflected (R4); internal changelog absence wrong (B1)
8 E-E-A-T ⚠ docs-based, honestly disclosed; Trust held at 7 until B1/B2 are fixed
9 Search intent ✓ each card says who it is for and why
10 SEO ✓ (for these blocks)
11 AEO ✓ FAQ answers on MuMu Mac/SVIP and BlueStacks vs MuMu are direct
12 GEO ✓ dated, attributed, standalone facts
13 Entities ✓ MuMu Player / MuMuPlayer branding explained; NetEase, Appetize named correctly
14 Fluff ✓
15 Directness ✓
16 Human writing ✓
17 Repetition ✓ the MuMu promo is stated in the table note, PRICING and CONS: acceptable, each with a distinct purpose
18 Listicle / structure ✓ fields and order per lint; tie with BlueStacks broken alphabetically and disclosed on both cards
19-21 Intro/Conclusion/FAQ ✓ (for group mentions)
22 Links ✓ source-check all OK; MISSING rows resolved by headless render

## Previous instructions check
N/A (cycle 1)

## Proposed additions to content.md
None

## Google crawler check
NOT RUN (no live URL provided)
