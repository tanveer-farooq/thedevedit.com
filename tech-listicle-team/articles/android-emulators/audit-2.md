VERDICT: REVISE
CYCLE: 2 (delta audit, whole page)
E-E-A-T: 8/10 (Experience 6, Expertise 9, Authoritativeness 9, Trust 7)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 52 (VERIFIED 45, NEEDS_SOURCE 1, OUTDATED 2, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 0)

Scope: every changed line in diff-2.txt, every R-instruction from audit-1-a/b/c, and the full score sheet checked again against lead ruling 2 (a credit needs a vendor page published or updated in the last 2 years, so the cutoff is 2024-12-05). Every page was read from a cache fetched today (2026-12-05, 11:07 to 11:55 UTC). I applied ruling 2 this way: a page with a visible date older than the cutoff fails, and an undated page that is live today counts as current. That is also how the lead applied it to Appetize.

## Blocking issues

1. **Ruling 2 is not applied to BlueStacks' privacy credit, and fixing it changes the order of #3 and #4.** The score sheet credits BlueStacks with "privacy policy (B13)". The policy on https://www.bluestacks.com/terms-and-privacy.html reads "Bluestacks Privacy Policy Privacy Policy Effective Date: July 11, 2024", which is before the cutoff. A site search turned up no newer BlueStacks or now.gg policy (now.gg/privacy-policy returns 404).
   - Security and maintenance goes from 7 to 6.
   - New total: 3.00 + 1.20 + 1.50 + 1.50 + 1.50 = **8.70**.
   - MuMu Player stays at 8.95, because its policy reads "Last Updated: Nov 20, 2026". MuMu moves to **#3** and BlueStacks to **#4**.
   - The tie and the alphabetical tie-break go away.
   - Fix in R1 and R2.
2. **Ruling 2 is not applied to MEmu's privacy credit.** The score sheet credits "privacy policy (E6)", but research row E10 and the page itself say "Last Updated: Sep, 2019".
   - Security and maintenance goes from 7 to 6.
   - New total: 2.40 + 0.90 + 1.20 + 1.35 + 1.50 = **7.35** (shown as 7.4). MEmu stays #7.
   - The business-licence point still stands on E8 (/business is undated and live today). E9 is from the same 2019 policy, so it can't carry the credit.
   - Fix in R1 and R5.
3. **The FAQ "free without ads" answer is contradicted for BlueStacks.** It says "BlueStacks, MuMu Player and LDPlayer remove ads only with paid memberships." BlueStacks has no membership you can buy: the Prime page shows "Then $7.99/month, billed monthly. Coming Soon". This sentence came from audit-1-a R4, but it no longer matches the card the writer corrected. Fix in R4.

## Revision instructions

**R1 (blocking 1 and 2): research.md.**
- **Score sheet, BlueStacks row.**
  - Emulation cell: replace "ADB (B10)" with "ADB toggle in Advanced tab (B9, page dated Nov 3, 2026)". B10 is dated "February 07, 2024".
  - Security cell: "6: Android 16 beta (B1), release Nov 4 2026 (B2); privacy policy effective July 11, 2024 (B13b, fails ruling 2); free edition has ads (B11); no business licence; no vendor checksum or signing statement".
  - Unrounded 8.70, Score 8.7.
- **Score sheet, MuMu Player row.** In the Emulation cell, replace "phone/tablet type + Android 15/12 (M1, M7)" with "resolution, DPI and device-model settings (M12, V5.3.3 dated 2025-08-07) + Android 15/12 (M1)". M7 is dated "Jun 3, 2024". The score doesn't change.
- **Score sheet, MEmu row.**
  - Security cell: "6: release notes 2026-11-19 (E3), business licence via /business (E8); privacy policy last updated Sep 2019 (E10, fails ruling 2); newest image Android 12 (E3, E4); free edition may contain ads (E1); no checksum".
  - Unrounded 7.35, Score 7.4.
- **Add claim rows:**
  - `| B13b | BlueStacks privacy policy date | https://www.bluestacks.com/terms-and-privacy.html | 2 | 2026-12-05 | "Privacy Policy Effective Date: July 11, 2024" |`
  - `| M12 | Resolution and device-model settings | https://www.mumuplayer.com/update/ | 3 | 2026-12-05 | "resolution settings (screen resolution, DPI), phone model (brand, device model" |`
- **Change these existing rows:**
  - E9: append "(2019 page: page fact only, not a rubric credit)".
  - M7: append "(dated Jun 3, 2024: page fact only)".
- **Rulings:** add item 7: "Ruling 2 applied to privacy credits: BlueStacks (July 11, 2024) and MEmu (Sep 2019) lose the privacy point. Undated pages that are live today count as current." Change the Final order line to: `Android Emulator 9.75, Genymotion 9.40, MuMu Player 8.95, BlueStacks 8.70, Appetize 8.40, LDPlayer 8.20, MEmu 7.35.`
- **Methodology:** delete "Tie (BlueStacks and MuMu Player, same unrounded total) broken alphabetically."
- **Gaps, MuMu bullet:** replace "which keeps it at #4" with "below BlueStacks (8.70), so the two would swap back".

**R2 (blocking 1): draft.md, order everywhere.**
- `jump_to_tool`: put "MuMu Player" before "BlueStacks".
- Comparison table:
  - Row #3 becomes `#3 \`Mu\` MuMu Player`, with every other cell unchanged.
  - Row #4 becomes `#4 \`Bs\` BlueStacks`, with SCORE (INTERNAL) `8.7`.
  - MEmu row: SCORE (INTERNAL) `7.4`.
- Delete the line "BlueStacks and MuMu Player tie exactly on our rubric, so they are listed alphabetically."
- Move the whole MuMu Player card above BlueStacks and swap the tags: MuMu `#3` `Mu`, BlueStacks `#4` `Bs`.
- MuMu Player WHY WE PICKED IT, first sentence: `It ranks #3 of 7 on our rubric: it documents every emulation feature we check, its [privacy policy](https://www.mumuplayer.com/privacy-policy.html) was updated Nov 20, 2026, and Premium costs $10.00 a month during a promotion.` Keep the developer-manual sentence after it. Source: the policy page, "Last Updated: Nov 20, 2026".
- BlueStacks WHY WE PICKED IT: `It ranks #4 of 7 on our rubric: it documents every emulation feature we check and is free on Windows and Apple silicon Macs, but its [privacy policy](https://www.bluestacks.com/terms-and-privacy.html) dates from July 11, 2024.` Source: B13b.
- BlueStacks lead line: `9.0 /10` becomes `8.7 /10`. SCORE BREAKDOWN: "Security and maintenance 7" becomes "Security and maintenance 6". This also clears lint's duplicate-breakdown WARN.
- MEmu lead line: `7.6 /10` becomes `7.4 /10`. SCORE BREAKDOWN: "Security and maintenance 7" becomes "Security and maintenance 6".
- No change to the quick-pick "BEST FOR PC GAMING · BlueStacks" or to the short answer. These are use-case labels: BlueStacks Air is free on Mac (B5b), while MuMu's Mac app needs SVIP. The page already says the rank weighs developer features.

**R3 (blocking 1, so the reader can see the reason): "How we evaluated".** After the criteria table, before "The rubric weighs developer features…", add: `A feature or policy counts only when a vendor page published or updated in the last 2 years documents it.` Without this line, the page names a BlueStacks privacy policy but ranks BlueStacks below MuMu partly because of it, with no rule the reader can see.

**R4 (blocking 3): FAQ "Is there a free Android emulator without ads?"** Replace the last sentence with: `MuMu Player and LDPlayer remove ads only with paid memberships, and BlueStacks Prime, which lists ad-free play, read "Coming Soon" on Dec 5.` Source: https://now.gg/myaccount/nowbux?tab=prime&source=bluestacks_website ("Ad-Free Experience", "Coming Soon").

**R5 (blocking 2): MEmu PROS and CONS.**
- PROS, bullet 3: replace it with `[MEmu for Business](https://www.memuplay.com/business) packages Android APKs as Windows software.` Source: /business, "Package your Android APK files into our powerful software to run anything natively". A 2019 policy no longer counts as a strength under ruling 2.
- CONS, bullet 1: `Its [privacy policy](https://www.memuplay.com/privacy.html), last updated Sep 2019, lists ad networks as recipients.` This is 12 words. Source: E10 and E11.

**R6: MEmu PRICING wording.** "MEmu is free with ads" overstates the source. Change it to `MEmu is free and may show ads`. Source: E1, "MEmu Play is a free software that may contain advertisements." The table cell "Yes (may contain ads)" already matches.

**R7 (optional): BlueStacks ADB bullet.** Its link goes to an article dated Feb 7, 2024. To cite a current page instead, use: `**ADB access:** the Advanced tab lets you "Enable/disable Android debug bridge" ([settings guide](https://support.bluestacks.com/hc/en-us/articles/360053245871-How-to-use-the-BlueStacks-5-Settings-menu)).` The page is dated Nov 3, 2026.

**Genymotion length WARN (261 words against an aim of 260): no cut needed.** The extra word comes from the billing-terms clause that audit-1-a R6 asked for, and every sentence in the card carries a sourced fact.

## Needs human input
1. **The evidence-age rule is a lead ruling and is not yet in rubrics.md.** It moves #3 and #4 here because of a privacy policy's effective date.
   - Please add it to rubrics.md once, and say whether undated live pages count as current (I applied it that way).
   - If the user would rather exempt legal and policy pages from the age limit, BlueStacks goes back to 8.95, ties with MuMu, and takes #3 alphabetically. MEmu goes back to 7.60.
   - This doesn't block the article.
2. **Pricing clarity for a single paid tier that is contact-only (MEmu).** The lead scored this 9, one deduction for "sales-only". Read literally, the rule could also take off "no published entry price", which gives 8 and a total of 7.20. The rank doesn't change. A one-line clarification in rubrics.md would settle it.
3. **Exact-tie rule for rubrics.md** (carried from audit-1-a). It is moot on this page after R1.
4. **Screenshots for all 7 cards** (marked in the draft; they don't block).

## Claim table (rows that aren't VERIFIED)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| S-BS | score sheet: BlueStacks "privacy policy (B13)" credit | OUTDATED | https://www.bluestacks.com/terms-and-privacy.html ("Effective Date: July 11, 2024") | skipped | R1 |
| S-ME | score sheet: MEmu "privacy policy (E6)" credit | OUTDATED | https://www.memuplay.com/privacy.html ("Last Updated: Sep, 2019") | skipped | R1, R5 |
| RK | "#3 BlueStacks … tied with MuMu Player" / "#4 MuMu Player" | CONTRADICTED | as above; MuMu policy "Last Updated: Nov 20, 2026" | skipped | R2 |
| FAQ-ads | "BlueStacks, MuMu Player and LDPlayer remove ads only with paid memberships." | CONTRADICTED (BlueStacks) | now.gg Prime page, "Coming Soon" | skipped | R4 |
| ME-P | "MEmu is free with ads" | NEEDS_SOURCE (overstated) | memuplay.com, "may contain advertisements" | skipped | R6 |
| L-ME, L-BS | "Best for no-subscription Windows play", "Best for PC gaming" | OPINION | rubric plus docs | skipped | accepted |

Changed claims I verified in today's cache:
- BlueStacks:
  - Prime "$7.99/month … Coming Soon"
  - 4K "3840 x 2160"
  - Air "completely free"
- MuMu Player:
  - annual price "(standard price: $144.00)"
  - billing every 30, 90 and 365 days
  - "cancel your subscription at any time"
- Appetize:
  - changelog "August 2026 … Android 17 and Pixel 11", with a November 2026 entry
  - `setLocation` "Sets the simulated location of the device." (updated 1 month ago)
- LDPlayer:
  - six 14.x builds dated Oct 10 to Nov 26, 2026 (14.0.29.2 to 14.0.39.0)
  - "Based on Android 9 aka Pie OS"
  - homepage "LDPlayer 14 Beta"
  - port-5555 con
- MEmu:
  - /business ad removal and contact form
  - "Ad networks" among recipients
  - 9.5.9 Google Drive download link
  - release notes dated 2026-11-19

I recomputed all seven totals. Android 9.75, Genymotion 9.40, Appetize 8.40 and LDPlayer 8.20 are correct. BlueStacks and MEmu change under R1. Every other credit's evidence page is either dated after 2024-12-05 (Android pages from Mar to Dec 2026; Genymotion changelogs 2026; LDPlayer guides Aug to Oct 2026; Appetize docs from 9 days to 1 year old) or undated and live today.

## Audit results
- 3 Source quality: ✓ Vendor pages only. Two stale pages are re-cited in R1 and R7.
- 4 Product claims: ⚠ the BlueStacks ad removal in the FAQ (R4) and the MEmu "with ads" wording (R6).
- 5 Competitor claims: ✓
- 6 Technical: ✓ ADB port and SDK `setLocation` wording is correct.
- 7 Outdated: ✗ Two credits rest on pages older than 2 years (R1).
- 8 E-E-A-T: ⚠ Trust stays at 7 until the order is fixed and the age rule is stated on the page (R3).
- 9 Intent: ✓
- 10 SEO: ✓ Title, slug, meta and H2s unchanged. Noindex is set.
- 11 AEO: ⚠ FAQ (R4).
- 12 GEO: ✓
- 13 Entities: ✓
- 14 Fluff: ✓
- 15 Directness: ✓
- 16 Human writing: ✓
- 17 Repetition: ✓ The duplicate-breakdown WARN clears after R2.
- 18 Listicle and structure: ✗ The #3/#4 order is wrong in the table, `jump_to_tool`, the tags and the WHY lines (R2). The Genymotion WARN needs no cut.
- 19 Intro: ✓
- 20 Conclusion: ✓ None.
- 21 FAQ: ⚠ R4.
- 22 Links: ✓ 0 broken. M3b and P9 were confirmed by audit-1-b's headless render.

## Previous instructions check
- **audit-1-a**
  - R1 (MEmu re-score): superseded by lead ruling 2. I accept this: the 2020 post fails the age rule, and /business has only the heading "Customize the device profiles".
  - R2: fixed.
  - R3: fixed (all five replacements).
  - R4: fixed as written, but its BlueStacks clause is now wrong (R4 above).
  - R5: fixed.
  - R6: fixed.
- **audit-1-b**
  - R1: fixed (P13, P13b, 8.40, Security 9).
  - R2: fixed.
  - R3: fixed (shortened, accurate).
  - R4: fixed.
- **audit-1-c**
  - R1: fixed. LDPlayer is 8.20. Keeping it at #6 is correct because Appetize is 8.40.
  - R2: fixed, then adjusted by R1 above.
  - R3: fixed.
  - R4: fixed. The SSO cell reads "No", per lead ruling 6.
  - R5: fixed.
  - R6: fixed (shortened, accurate).
  - R7: fixed.
  - R8: fixed.
  - R9: fixed, but the privacy pro is replaced in R5.
  - R10: fixed (L1c).

## Proposed additions to content.md
None

## Google crawler check
NOT RUN (no live URL provided)
