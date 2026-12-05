VERDICT: REVISE
CYCLE: 1 (group c: #6 Windows Terminal, #7 Alacritty)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 8, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 34 (VERIFIED 31, NEEDS_SOURCE 1, OUTDATED 1, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

Scope: the Windows Terminal and Alacritty cards, their comparison-table rows, the "BEST FOR WINDOWS" short-answer line, the FAQ answers that name them, their score-sheet rows in research.md, and AB8 to AB11. Lint (0 FAIL) and source-check (all draft quotes OK) are trusted for what they cover. Cached pages used were all fetched 2026-12-05 (10:46 to 11:03 UTC).

## Blocking issues
1. **Windows Terminal card, version line:** "Microsoft moved the stable channel to 1.24 in its March 5, 2026 release post". The sentence is true as history, but readers will take 1.24 as the current stable version, and that is out of date. Microsoft's own GitHub release notes, reported by issoh.co.jp, show stable 1.25.2733.0 and Preview 1.26.2734.0, both released 2026-10-02 (https://www.issoh.co.jp/md/tech/11320). github.com is an excluded vendor and Microsoft Learn gives no version number, so the writer can't cite the current version. Fix: R1.

## Revision instructions
R1. **Windows Terminal card:** replace the sentence `Microsoft moved the stable channel to 1.24 in its March 5, 2026 [release post](...): "We are also updating Windows Terminal stable to version 1.24."` with:
`Microsoft ships Stable, Preview and Canary builds. Per the [FAQ](https://learn.microsoft.com/en-us/windows/terminal/faq), "New features go into Windows Terminal Preview first, then typically a month after they've been in Preview, those features move into Windows Terminal."`
Source: the FAQ (cached today); the quote is verbatim. Keep T8 in research.md as eligibility evidence (a release dated in the last 12 months), and add a note: "stable 1.25 since 2026-10-02 per third-party reports of the GitHub release; not citable."

R2. **Alacritty card, PRICING line and one-liner ("a free OpenGL terminal"):** alacritty.org never says "free" or names a license. The "open source" credit in the score sheet rests on the homepage's Build Instructions link, and that link goes to github.com. Add a non-GitHub source. Change the PRICING line to:
`As of Dec 2026, Alacritty is free, Apache-2.0-licensed software with no paid edition ([crates.io](https://crates.io/crates/alacritty)); the homepage links v0.17.0 installers for macOS and Windows.`
Add a research.md row, A4: https://crates.io/crates/alacritty, "license": "Apache-2.0", max_stable_version 0.17.0 (checked through the crates.io API today). Point the Alacritty score-sheet cells "Free and entry access" and "open source" at A4.

R3. **Microsoft Store link, minor:** source-check marks T7 NO-TEXT. I re-fetched it, and the page gives only its title, "Windows Terminal - Free download and install on Windows". That title supports "free download". To add a second source for "no paid edition", add the open-source FAQ citation (T6) to the PRICING line: `...with no paid edition; Microsoft's [FAQ](https://learn.microsoft.com/en-us/windows/terminal/faq) links its open-source repo.` Keep the canonical Store URL without the `?hl=en-US&gl=IN` redirect parameters.

## Needs human input
- Screenshots for both cards are already marked `[NEEDS HUMAN INPUT]`. They don't block this group. Captures must not show GitHub branding.
- Rubric note (non-blocking): Alacritty's feature docs are on github.com (docs/features.md), which this site can't cite. The "documented on the vendor's own site" rule therefore costs Alacritty points for features that may be documented there. The draft already discloses this ("a tool can lose ground for a feature it has but doesn't describe on its own site"). If the user wants a rubric amendment for vendors whose docs live on excluded domains, it goes in rubrics.md, not this article.

## Claim table (rows not VERIFIED)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| T8 | "Microsoft moved the stable channel to 1.24 in its March 5, 2026 release post" | OUTDATED (as a current fact) | https://www.issoh.co.jp/md/tech/11320 (stable 1.25.2733.0, 2026-10-02) | n/a | R1 |
| A-price | "Alacritty is free with no paid edition" / "a free OpenGL terminal emulator" | NEEDS_SOURCE (true: Apache-2.0) | https://crates.io/crates/alacritty | n/a | R2 |
| WT-who | "Windows developers and admins who switch between PowerShell, Command Prompt and WSL..." | OPINION | n/a | n/a | Acceptable |

Verified (sample): WT overview quotes (GPU engine, tabs, panes, host application); panes quote; shell-integration quotes, plus per-shell setup ("varies from shell to shell"); multiLinePasteWarning default true; WSL auto-profiles; settings UI and settings.json; Stable/Preview/Canary settings paths; mixed admin tabs "not supported due to security concerns"; FAQ shell list including Azure Cloud Shell and Git Bash; the VS Code xtermjs answer. Alacritty: homepage quotes (beta, platforms, Vi mode, Search, Regex Hints, Multi-Window, integrating rather than reimplementing); 0.17.0 dated Apr 06, 2026 (also the latest on crates.io); TOML; import; no default config file; CreateNewTab/SelectTab only under "macOS exclusive"; ipc_socket "(unix only)"; position "(has no effect on Wayland)"; osc52 OnlyCopy/OnlyPaste; OSC 8 hyperlinks in hints; PowerShell as the Windows default shell.

## Absence checks (my own searches)
- **AB8, Windows Terminal true color: stands.** I searched "true color", "truecolor", "24-bit", "24 bit", "16 million", "38;2", "RGB" and "256 color" on 15 Learn pages: overview, rendering, profile-appearance, FAQ, install, interaction, startup, panes, shell-integration, color-schemes, themes, appearance, actions, tips-and-tricks, troubleshooting, cascadia-code, profile-advanced and custom-schemes. I also ran a `site:learn.microsoft.com` search. Every "RGB" hit is a hex settings input ("#rgb" or "#rrggbb" for tab, mark and scheme colors, or the RGB/HSV picker in tips-and-tricks). None documents 24-bit SGR rendering. The only true-color sources are the 2016 Windows Console devblog and the PowerShell about_ANSI_Terminals page, and neither is Windows Terminal documentation. Ligatures are documented (cascadia-code: "Includes Ligatures"; profile-appearance: "disables ligatures"), but the element needs both features, so the deduction stays. Rio (AB6) is treated the same way, so the rule is applied evenly.
- **AB9, WT no-account, telemetry and signed releases: stands.** No hits for telemetry, diagnostic data, signed or signature, or account on any of the pages above. The site search returns only general Windows privacy pages.
- **AB10, Alacritty splits, ligatures and shell integration: stands.** I searched the homepage, config reference, changelog index and all 19 per-version changelogs. The only hit is a bracketed-paste bug fix in 0.12.0.
- **AB11, Alacritty no-account, telemetry, signed releases and paste protection: stands.** The same search found nothing. OSC 52 controls are clipboard settings, not paste protection.

## Rubric application (approved `terminal-emulators`, not re-argued)
- **Windows Terminal, 8.35 → 8.4:** Terminal capability 9 (5 of 6 elements; true color + ligatures not both documented). Host platforms 6 (Windows only). Free and entry access 10. Pricing clarity 10 (no paid product). Privacy and security 7 (open source and paste warning credited; no-account, telemetry and signed releases deducted; no team plan, so no admin-controls deduction). Correct.
- **Alacritty, 8.10 → 8.1:** Terminal capability 7 (GPU/OpenGL, tabs as macOS actions and config credited; splits, true color + ligatures and shell integration deducted). Host platforms 10 (BSD, Linux, macOS, Windows covers all three). Free and entry access 10. Pricing clarity 10. Privacy and security 6. Correct and consistent with the other five tools. R2 replaces the open-source evidence; the score doesn't change.
- Order: #6 is above #7. The score breakdowns and table SCORE column are internal comments and are not rendered, which lint confirms.

## Audit results
3 Sources ⚠: Learn docs are primary sources. Alacritty's "free" claim needs a non-GitHub source (R2). T7 is title-only (R3).
4 Product claims ⚠: one implied-current version claim is outdated (R1).
5 Competitor claims ✓
6 Technical accuracy ✓: emulator vs shell, ConPTY context and the xterm.js answer are correct.
7 Outdated ✗: the WT stable version (R1).
8 E-E-A-T ✓: docs-only method disclosed, no testing claims, Sameer byline.
9 Search intent ✓: the WT "Best for Windows" and Alacritty "minimal" angles are distinct and useful.
10 SEO ✓
11 AEO ✓: the FAQ answers on Windows support and VS Code are direct.
12 GEO ✓: claims are dated and attributed.
13 Entities ✓: "Windows Terminal", "Alacritty" and "alacritty msg" are used consistently.
14 Fluff ✓
15 Directness ✓
16 Human writing ✓
17 Repetition ✓: the cards don't repeat each other.
18 Listicle and structure ✓: fields in order, rank stated in words, "Also considered" outside this group.
19 to 21 (intro, conclusion, FAQ) ✓ for the group-c mentions.
22 Links ✓: no github.com link anywhere in draft.md (0 matches). All WT and Alacritty links resolve. Store redirect noted in R3.

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
