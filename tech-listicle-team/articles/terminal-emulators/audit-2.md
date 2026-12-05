VERDICT: REVISE
CYCLE: 2 (delta audit, whole page)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 8, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 24 changed or added (VERIFIED 21, NEEDS_SOURCE 2, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0). Unchanged sentences verified today in cycle 1 keep their status.

Scope: every line in diff-2.txt, every R-instruction in audit-1-a/b/c, and the ranking wherever it appears. Evidence comes from cache pages fetched 2026-12-05 between 10:46 and 11:55 UTC (index.json), checked by grep for this audit. The three fixes below are one-line edits. Nothing in the ranking or the scoring needs to change.

## Blocking issues
1. **Short answer, second paragraph:** "Pick Ghostty or kitty for a native macOS or Linux app". The next line is Ghostty's "BEST NATIVE APP" pick, which cites "Native tabs", so readers will take "native" to mean native OS UI. kitty doesn't use native OS UI. Its [changelog](https://sw.kovidgoyal.net/kitty/changelog/) says "macOS: Disable the native operating system tabs as they are non-functional", and kitty draws its own tab bar. Ghostty's "native" claim is sourced (AppKit/SwiftUI and GTK4). kitty's isn't. This is the sentence answer engines are most likely to quote, so it has to be exact. Fix: R1.

## Revision instructions
- **R1 (short answer, paragraph 2).** Replace it with: `Pick Ghostty for native tabs and splits on macOS or Linux, kitty for scripting and layouts, Warp for an AI agent and team SSO, or Windows Terminal on Windows.` Sources: the Ghostty card (G1, native UI) and the kitty homepage ("Programmable tabs, splits and multiple layouts"). Both are already cited on the page.
- **R2 (Windows Terminal card, PRICING).** The new clause "; Microsoft's FAQ links its open-source repo." repeats the first PROS bullet ("Microsoft's FAQ points to its open-source repo."). Audit-1-c R3 asked for the FAQ as a linked citation, and the clause has no link. Change PRICING to: `As of Dec 2026, Windows Terminal is a free download from the [Microsoft Store](https://apps.microsoft.com/detail/9n0dx20hk701) with no paid edition, and Microsoft's [FAQ](https://learn.microsoft.com/en-us/windows/terminal/faq) links its open-source repo.` Then replace the first PROS bullet with this verified line: `- Its overview lists "a GPU accelerated text rendering engine."` If you'd rather not, delete the PRICING clause and keep the PROS bullet as it is. Source: the FAQ (cached today: "Learn more in the Windows Terminal open-source repo").
- **R3 (quick pick, Rio).** "free on all systems" claims more than the docs support: Rio documents Windows, macOS, Linux and FreeBSD, not every system. Use `free on all three systems` (the audit-1-a R5 wording). If the length cap fails, use `free on Windows, macOS, Linux`. Source: https://rioterm.com/docs/install.
- Optional: the FAQ answer "Warp, Rio, Windows Terminal and Alacritty" can follow the page order (Rio, Warp, Windows Terminal, Alacritty). It's not a ranking claim, so this isn't required.

## Writer departures (judged)
- **"for 2026" dropped from the meta description: accepted.** The description is exactly 160 characters. It still has what page-structures section 1 asks for: the count (7), what was ranked, how ("from official docs on features, platforms, price and privacy") and when ("Checked Dec 5, 2026"). The year is already in the title and the H1.
- **Windows Terminal quick pick dropped: accepted.** Audit-1-a R5 named these three picks, and section 1.2 calls for 3 quick picks. Windows Terminal is still in the short answer ("or Windows Terminal on Windows") and keeps its "Best for Windows" card label.

## Rulings check (research.md "## Rulings", applied evenly)
- **Order:** Rio 9.25, Ghostty 9.20, kitty 9.20, Warp 9.15, iTerm2 8.90, Windows Terminal 8.35, Alacritty 8.10. The order is the same in the score sheet, jump_to_tool, table rows #1-#7, card tags #1-#7, the "ranks #N" lines, the short answer and the meta description. Lint confirms the math.
- **Truecolor:** credited to Rio (R9), Ghostty (G4), kitty (K2), iTerm2 (I2) and Warp (W7). Not credited to Windows Terminal (AB8) or Alacritty (AB10). Even.
- **Signed or notarized releases:** credited to Ghostty (G5), kitty (K9, confirmed in today's cache: "macOS: Notarize the kitty application bundle (#2040)"), Rio (R10), Warp (W3) and iTerm2 (I2). Not credited to Windows Terminal or Alacritty (AB9 and AB11, which audit-1-c searched today). Even.
- **Tie:** "Tools that tie on our rubric are listed alphabetically." is on the page. The Ghostty and kitty "tied with" lines match.
- **Ghostty telemetry:** not credited (AB1 records the update-check line). **Free and entry access:** Warp = 8, as Methodology reads it. **Warp price:** no "from" or "starts at" wording is left anywhere.
- **Reasons given in each card match the math:** Ghostty and kitty trail Rio only on host platforms (−0.30) and lead it on privacy and security (+0.25), so "below Rio because it has no Windows build" is right. Warp's "Paid plans above $15 a month and metered AI usage" matches its free-and-entry 8 and pricing-clarity 8. iTerm2 is "below Rio, Ghostty, kitty and Warp".
- **Lint WARN** (identical SCORE BREAKDOWN for Ghostty and kitty): expected for an exact tie. The line is internal and isn't rendered. Accepted.

## Needs human input
- Screenshots for all 7 cards are still marked `[NEEDS HUMAN INPUT]`. Per the brief, they don't block the audit.
- Rubric notes carried over from cycle 1. They don't block this article and belong in rubrics.md if the user wants them: Rio's paste sanitizing is not counted as paste protection (audit-1-b), and vendors whose docs sit on excluded domains lose points (audit-1-c).
- The submit page is still `LINK PENDING`. The converter leaves that sentence off the page.

## Claim table (rows not VERIFIED)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| SA-2 | "Pick Ghostty or kitty for a native macOS or Linux app" | NEEDS_SOURCE (native UI not supported for kitty) | https://sw.kovidgoyal.net/kitty/changelog/ ("Disable the native operating system tabs") | skipped | R1 |
| QP-Rio | "free on all systems" | NEEDS_SOURCE (broader than the docs) | https://rioterm.com/docs/install | skipped | R3 |
| Labels | "Best overall", "Best native app" | OPINION (rubric order and G1 native UI) | research.md score sheet | n/a | OK |

Verified today among the changed lines: Rio's shell integration ("Rio's zsh integration sends them, and so does fish 4"), Ghostty's features ("Built-in AppleScript dictionary"), kitty's notarized bundle (K9), Rio's "notarized now" (R10), the Windows Terminal FAQ quote ("New features go into Windows Terminal Preview first...") and its open-source repo link, the Alacritty licence on crates.io ("Alacritty is released under the Apache License, Version 2.0", cached 11:55 UTC, matching the A4 API row), the Warp plan table at $20 and $50, and the Warp Business table cell.

## Audit results
- 3 Sources ✓: first-party throughout. crates.io replaces the GitHub-only basis for Alacritty.
- 4 Product claims ⚠: the kitty "native" wording (R1).
- 5 Competitor claims ✓
- 6 Technical ✓
- 7 Outdated ✓: the Windows Terminal 1.24 line is gone; T8 keeps the 1.25 note.
- 8 E-E-A-T ✓: docs-only method disclosed, no testing claims, Sameer byline. Trust is back to 8 now that the ranking is right.
- 9 Intent ✓
- 10 SEO ✓: meta is 160 characters and names the right top 4. One H1.
- 11 AEO ⚠: the short-answer precision (R1).
- 12 GEO ✓
- 13 Entities ✓
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ⚠: the Windows Terminal PRICING and PROS lines repeat each other (R2).
- 18 Listicle and structure ✓: order, labels, 3 picks, tie disclosure. Lint shows 0 FAIL and no scores rendered.
- 19 Intro ✓
- 20 Conclusion ✓ (none)
- 21 FAQ ✓
- 22 Links ✓: 0 broken. The Store link stays canonical, without the redirect parameters.

## Previous instructions check
- **audit-1-a:**
  - Fixed: R1 (K9, AB4, AB1, re-sort and tie line; the optional W9 swap was not made, which is acceptable), R2, R4, R6, R7, R8, R9, R10, R11.
  - R3: fixed with the accepted departure.
  - R5: fixed, except "all three systems" became "all systems" (R3 above).
- **audit-1-b:** fixed: R1 (R9, R10, AB6, AB7), R2 (label overridden by 1-a R5, as intended), R3, R4 (order wording follows the final order), R5 and R6 (AB8 stands per audit-1-c).
- **audit-1-c:**
  - Fixed: R1 (and the T8 note) and R2 (A4 row, PRICING).
  - R3: partly fixed. The canonical Store URL is kept, but the FAQ clause has no link and repeats PROS (R2 above).

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
