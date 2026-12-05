VERDICT: PASS
CYCLE: 3 (delta audit, whole page; final allowed cycle)
E-E-A-T: 8/10 (Experience 6, Expertise 9, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 55 (VERIFIED 53, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 0)

Scope: every changed line in diff-3.txt, every R-instruction and blocking item in audit-2.md, and an evenness check of lead ruling 7 across all 7 tools. Every page used below comes from tech-listicle-team/cache, fetched today (2026-12-05, 11:07 to 11:55 UTC). Unchanged sentences that audit-2 verified today keep their status. Lint: 0 FAIL. Source-check: 0 broken, 30/30 draft quotes OK. The two research-only MISSING rows (M3b, P9) were confirmed earlier today in a headless render and are not quoted on the page.

## Blocking issues
None.

## Revision instructions
**R1 (optional, polish only, no claim change; the formatter can apply it).** MuMu Player STANDOUT FEATURES, "Device settings" bullet. The quote stops inside an open parenthesis ("phone model (brand, device model" and more), so on the page it reads like a typo. Replace it with:
`**Device settings:** V5.3.3 lets you set "resolution settings (screen resolution, DPI)" and phone model for Android devices ([release notes](https://www.mumuplayer.com/update/)).`
Source: mumuplayer.com/update, 2025-08-07 Windows V5.3.3: "By setting the same performance settings (CPU cores, memory size), resolution settings (screen resolution, DPI), phone model (brand, device model, network access model), IMEI, and GPU Model for Android devices". If the formatter makes this change, it goes in format-log.md "Claim-bearing changes".

## Needs human input
1. **Record ruling 7 in rubrics.md.** It is currently a lead ruling in research.md only. Add it once to rubrics.md: the 2-year rule covers feature evidence, a legal page counts when it is the current in-force version, and undated feature pages that are live today count as current. That way later articles apply it the same way. This does not block the article.
2. **MEmu pricing-clarity reading** (carried from audit-2): a contact-only single paid tier scored 9. The rank doesn't change either way.
3. **Screenshots for all 7 cards** (7 NEEDS HUMAN INPUT markers; these are images, not test results or author details, so they don't block).

## Claim table (rows that aren't VERIFIED, plus changed claims)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| L-ME, L-BS | "Best for no-subscription Windows play", "Best for PC gaming" | OPINION | rubric plus docs | skipped | accepted |
| R3 | "A feature counts only when a vendor page published or updated in the last 2 years documents it; a privacy policy or terms page counts when it is the vendor's current version." | VERIFIED | research.md ruling 7; applied evenly (see below) | skipped | none |
| B-ADB | the Advanced tab lets you "Enable/disable Android debug bridge" | VERIFIED | support.bluestacks.com/.../360053245871 (dated "November 03, 2026") | skipped | none |
| M12 | instances take "resolution settings (screen resolution, DPI), phone model (brand, device model" | VERIFIED | mumuplayer.com/update, V5.3.3, 2025-08-07 (inside the 2-year window) | skipped | R1 (wording only) |
| M8 | "V6.7.1 fixed the Virtual Location page" | VERIFIED | same page, "2026-09-15 MuMuPlayer (Windows) V6.7.1 … Fixed an issue where the Virtual Location page failed to load." | skipped | none |
| E1 | "MEmu is free and may show ads" | VERIFIED | memuplay.com, "free software that may contain advertisements" | skipped | none |
| E8b | MEmu for Business "packages Android APKs as Windows software" | VERIFIED | memuplay.com/business, "Package your Android APK files into our powerful software" | skipped | none |
| E10/E11 | privacy policy "last updated Sep 2019, lists ad networks as recipients" | VERIFIED | memuplay.com/privacy.html, "Last Updated: Sep, 2019" and "… Ad networks …" | skipped | none |
| FAQ-ads | "MuMu Player and LDPlayer remove ads only with paid memberships, and BlueStacks Prime, which lists ad-free play, read 'Coming Soon' on Dec 5." | VERIFIED | MuMu membership-benefits ("Ad-Free Experience: Not Supported / Supported"); LDPlayer membership ("no ads on the emulator desktop" for subscribers); now.gg Prime ("Ad-Free Experience" … "Coming Soon") | skipped | none |
| S-BS, S-ME | BlueStacks and MEmu privacy credits (Security 7) | VERIFIED under ruling 7 | bluestacks.com/terms-and-privacy.html ("Effective Date: July 11, 2024", the live in-force version); memuplay.com/privacy.html (live, Sep 2019) | skipped | audit-2 S-BS/S-ME superseded |

**Ruling 7 evenness check.** Every tool's privacy credit rests on its current, live legal page, and each one is credited: Android Emulator (A11, SDK terms), Genymotion (G15), BlueStacks (B13, 2024), MuMu Player (M9, Nov 20, 2026), Appetize (P9), LDPlayer (L11) and MEmu (E6, 2019). No tool loses or gains a legal-page credit through a date test. On the feature side, the two pre-cutoff pages are now out of the score sheet: B10 (Feb 2024) was replaced by B9c (Nov 3, 2026), and M7 (Jun 2024) by M12 (Aug 2025). M6, MuMu's developer manual (ADB and APK credit), is dated "Jul 7, 2025", so it passes. Audit-2 checked every other feature credit today. Order and math: BlueStacks 3.00 + 1.20 + 1.50 + 1.50 + 1.75 = 8.95, the same as MuMu, so the tie breaks alphabetically. MEmu 2.40 + 0.90 + 1.20 + 1.35 + 1.75 = 7.60. These match the table, `jump_to_tool`, the tags, the WHY lines and the tie note. The research.md Gaps line "keeps it at #4" now matches the page.

**Absence rows.** I checked the MEmu for Business page again today: no price, "$", or "/month" anywhere on /business. The LDPlayer row is unchanged and was confirmed today.

## Audit results
- 3 Source quality: ✓ Vendor pages only. The stale B10 and M7 citations were replaced with pages from the last 2 years.
- 4 Product claims: ✓ MEmu ad wording now matches E1. The FAQ BlueStacks clause is corrected.
- 5 Competitor claims: ✓
- 6 Technical: ✓
- 7 Outdated: ✓ Ruling 7 is applied evenly and stated on the page. The 2019 MEmu policy date is disclosed in a con.
- 8 E-E-A-T: ✓ 8/10. Trust is up to 8 because the evidence-age rule is now visible to readers. Experience stays at 6 because the review is docs-based with no hands-on testing, and the page says so.
- 9 Intent: ✓
- 10 SEO: ✓ Title, slug, meta and H2s unchanged. Noindex is set.
- 11 AEO: ✓ The FAQ "without ads" answer is accurate.
- 12 GEO: ✓ The age-rule sentence stands alone and can be quoted.
- 13 Entities: ✓
- 14 Fluff: ✓
- 15 Directness: ✓
- 16 Human writing: ⚠ One unclosed parenthesis in a MuMu quote (R1, optional).
- 17 Repetition: ⚠ Lint flags the identical BlueStacks and MuMu breakdowns. That is expected for an exact tie, and the breakdown never renders. No change.
- 18 Listicle and structure: ✓ Order, tags, tie note and `jump_to_tool` are consistent. Genymotion at 261 words is accepted, as in audit-2.
- 19 Intro: ✓
- 20 Conclusion: ✓ None.
- 21 FAQ: ✓
- 22 Links: ✓ 0 broken. The developer.android.com redirects only add `?auto_signin=false`, so the canonical paths are kept.

## Previous instructions check (audit-2)
- Blocking 1 and 2: superseded by ruling 7. I accept this: the ruling is applied to all 7 tools and stated on the page.
- Blocking 3: fixed (R4).
- R1: partly superseded. The privacy re-scores are dropped under ruling 7. The B9/B10 ADB re-cite, the M12 re-cite, rows B13b and M12, the E9/M7 annotations and ruling 7 are all done.
- R2: superseded (no order swap).
- R3: fixed, reworded to match ruling 7.
- R4: fixed, verbatim.
- R5: fixed. PRO replaced with the /business APK packaging; CON now carries the policy link and the 2019 date.
- R6: fixed ("free and may show ads").
- R7: fixed (ADB cited to the settings guide dated Nov 3, 2026).

## Proposed additions to content.md
None

## Google crawler check
NOT RUN (no live URL provided)
