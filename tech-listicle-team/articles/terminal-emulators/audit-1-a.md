VERDICT: REVISE
CYCLE: 1 (group a: #1 Ghostty, #2 Warp, #3 kitty, plus page-level sections and page-wide checks)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 8, Trust 6). Trust returns to 8+ once the ranking and meta errors are fixed.
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 46 (VERIFIED 38, NEEDS_SOURCE 3, OUTDATED 0, CONTRADICTED 3, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 0)

Evidence: cache/ pages fetched 2026-12-05 10:46-10:56 UTC, plus my own site search (`site:ghostty.org telemetry`). I read audit-1-b.md and agree with its Rio rulings: I confirmed "xterm-rio advertises 256 colors and truecolor" and "Rio stable versions are notarized now" on https://rioterm.com/changelog. Applying the notarization credit evenly also changes kitty (issue 1).

## Blocking issues

1. **kitty, Privacy and security 7 (research.md score sheet; AB4 "signed releases not documented").** CONTRADICTED. https://sw.kovidgoyal.net/kitty/changelog/ says "macOS: Notarize the kitty application bundle (#2040)". It also says the new notification framework "only allows notifications from signed and notarized applications, so people using kitty from homebrew/source are out of luck." The writer dismissed the "signature" hits as the file-transfer protocol and missed these lines. This is the same kind of evidence as Rio's old-changelog notarization line, and audit-1-b credits Rio for it. Fix: kitty Privacy and security 8, unrounded total **9.20**.
2. **The ranking across all 7 changes.** With audit-1-b's Rio fixes and issue 1, the totals are: Rio 9.25, Ghostty 9.20, kitty 9.20, Warp 9.15, iTerm2 8.90, Windows Terminal 8.35, Alacritty 8.10. Ghostty and kitty have identical breakdowns (10 · 8 · 10 · 10 · 8), so they tie exactly. rubrics.md rule 6 breaks ties at one decimal by the unrounded total and has no rule for an exact tie. Default: list them alphabetically (Ghostty #2, kitty #3), say so on the page, and get the user's confirmation (Needs human input 1). This order makes these texts wrong: the short answer, the quick picks, the meta description, the table order, jump_to_tool, and the "ranks #N" lines on Ghostty, Warp and kitty.
   - Fallback if the user rejects old-changelog notarization for both Rio and kitty: Ghostty 9.20, Warp 9.15, Rio 9.00, kitty 8.95. Ghostty and Warp then keep their current text, and only the Rio and kitty texts change.
3. **Meta description: "Ghostty to Windows Terminal".** CONTRADICTED: #7 is Alacritty, and Ghostty is no longer #1. See R3.

## Revision instructions

- **R1 (research.md).**
  - Add `K9 | macOS bundle notarized | https://sw.kovidgoyal.net/kitty/changelog/ | 1 | 2026-12-05 | "macOS: Notarize the kitty application bundle"`.
  - AB4: drop "signed releases"; Result "no-account, telemetry not found; notarization found (K9)".
  - kitty score row Privacy and security: `8: open source K7, paste confirm K5, notarized K9; minus no-account, telemetry (AB4)`, unrounded 9.20, score 9.2.
  - AB1: record the Ghostty auto-update passage from https://ghostty.org/docs/config/reference ("Checking or downloading an update does not send any information to the project beyond standard network information") and say it was not credited because it covers updates only (Needs human input 2).
  - Apply audit-1-b R1 for Rio.
  - Re-sort the score sheet and add the line "Ghostty and kitty tie at 9.20; tied tools are listed alphabetically."
  - Optional: replace W9's evidence with https://docs.warp.dev/_llms-txt/terminal.txt "Warp is a modern terminal built in Rust with GPU rendering". The current W9 snippet is only an integrated-GPU setting.
- **R2 (order).** Cards, comparison-table rows and jump_to_tool go in this order: Rio, Ghostty, kitty, Warp, iTerm2, Windows Terminal, Alacritty. Renumber the `#n` tags. Change the internal table scores to Rio 9.3 and kitty 9.2, and kitty's lead line to `**9.2 /10**`. kitty's SCORE BREAKDOWN becomes `... · Privacy and security 8`.
- **R3 (meta_description).** `The 7 best terminal emulators for 2026, including Rio, Ghostty, kitty and Warp, ranked from official docs on features, platforms, price and privacy. Checked Dec 5, 2026.`
- **R4 (short answer).** Replace both paragraphs:
  - `Rio is the best terminal emulator for most developers on our rubric: it is free, open source, runs on Windows, macOS and Linux, and its docs cover every terminal feature we check.`
  - `Pick Ghostty or kitty for a native macOS or Linux app, Warp for an AI agent and team SSO, or Windows Terminal on Windows.`
- **R5 (quick picks).** Use these three:
  - `- **BEST OVERALL** · \`Ri\` **Rio** · WebGPU rendering, splits and tabs, free on all three systems. · [Visit site ↗](https://rioterm.com/)`
  - `- **BEST NATIVE APP** · \`Gh\` **Ghostty** · Native tabs, splits and GPU rendering on macOS and Linux. · [Visit site ↗](https://ghostty.org/)`
  - Keep the Warp line unchanged.
  - Card lead labels must match: Rio `**Best overall**` (this overrides audit-1-b R2's "Best free cross-platform") and Ghostty `**Best native app**`.
- **R6 (How we rank note).** After "Vendors can't pay for a ranking." add `Tools that tie on our rubric are listed alphabetically.`
- **R7 (Ghostty, WHY WE PICKED IT).** `It ranks #2 of 7, tied with kitty on our rubric: its docs cover every terminal capability we check, and its [macOS binaries](https://ghostty.org/docs/install/binary) "are signed and notarized by the Ghostty project." It sits below Rio because it has no Windows build; Windows support "is planned for the future" ([features](https://ghostty.org/docs/features)).`
- **R8 (kitty, WHY WE PICKED IT).** `It ranks #3 of 7, tied with Ghostty on our rubric, and matches it on terminal capability: the [homepage](https://sw.kovidgoyal.net/kitty/) lists "Programmable tabs, splits and multiple layouts to manage windows." Its [changelog](https://sw.kovidgoyal.net/kitty/changelog/) notes a notarized macOS app bundle, and it sits below Rio because it has no Windows build.`
- **R9 (Warp, WHY WE PICKED IT).** `It ranks #4 of 7 on our rubric and is the only tool here with a team plan and SAML SSO. Signing in is optional, per the [install guide](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/): "Optionally, you can skip this step." Paid plans above $15 a month and metered AI usage hold it below Rio, Ghostty and kitty.`
- **R10 (Warp pricing wording).** The pricing page's Monthly/Annual toggle shows Build at $20 and $18 and Business at $50 and $45. The text doesn't say which price is monthly and which is annual. Warp's plan comparison table lists "Build $20/mo" and "Business $50/mo".
  - "$20/month" is accurate as the listed price. Keep it.
  - "from $50" and "starts at $50" read as a floor, but $45 also appears. Change the PRICING field to `As of Dec 2026, Warp's Free plan "Includes core terminal features"; its plan table lists Build at $20/month with $20 of agent usage and Business at $50/user/month.`
  - Change the table cell to `Yes (Business, $50/user/mo)`.
  - Source: https://www.warp.dev/pricing.
  - The rubric result doesn't change: $18 is still above $15, and the entry plan has a monthly option.
- **R11 (Ghostty, INTEGRATIONS; minor).** AppleScript isn't on the shell integration page, which only has a nav link. Change to `Integrations include automatic shell integration for bash, elvish, fish, nushell and zsh, per the [shell integration docs](https://ghostty.org/docs/features/shell-integration), plus a built-in AppleScript dictionary on macOS ([features](https://ghostty.org/docs/features)).`

## Needs human input

1. **Exact tie, Ghostty vs kitty (9.20 each, identical breakdowns).** rubrics.md has no rule for an exact tie. I propose alphabetical order, disclosed on the page (R6). The user should confirm or set a different tie-break once in rubrics.md rule 6.
2. **Does Ghostty's "no tracking in the update process" statement count as "telemetry off documented"?** I did not credit it because it covers updates only. My site search found no ghostty.org page stating an app-wide no-telemetry policy; third-party pages and GitHub can't be cited. If the user credits it, Ghostty scores 9.45 and is #1. kitty's update check only says it can be disabled, not what it sends, so kitty would not get the credit.
3. **Free and entry access wording (rubric clarification, not a design dispute).** The writer read "free for commercial use with core features" as the fully-free branch for tools with no paid edition. That matches the house pattern ("or fully free" in android-emulators and password-managers), so I accept Warp = 8. Read literally, Warp's $0 plan could take that branch and score 10 (total 9.45, #1). Suggested amendment: "10 = no paid edition and free for commercial use, or a free tier plus a paid plan at or below $15/user/month."
4. **Notarization from old changelog entries (Rio and kitty).** This is the same question as audit-1-b item 2. Rule on both tools together; the fallback order is in issue 2.
5. Screenshots for the Ghostty, Warp and kitty cards are already marked in the draft. They don't block the audit.

## Claim table (rows not VERIFIED)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| AB4 | "kitty: ... signed releases not documented" (PS 7) | CONTRADICTED | https://sw.kovidgoyal.net/kitty/changelog/ | skipped | R1, R2 |
| Rank | "Ghostty is the best terminal emulator for most macOS and Linux developers", "ranks #1/#2/#3 of 7", BEST OVERALL Ghostty | CONTRADICTED (after AB4, AB6, AB7 fixes) | score sheet math | skipped | R2, R4, R5, R7-R9 |
| Meta | "Ghostty to Windows Terminal" | CONTRADICTED | draft order (#7 Alacritty) | skipped | R3 |
| W-price | "Business starts at $50/user/month" / "from $50/user/mo" | NEEDS_SOURCE (floor not supported; $45 also shown) | https://www.warp.dev/pricing | skipped | R10 |
| G-int | AppleScript "per the shell integration docs" | NEEDS_SOURCE (wrong page) | https://ghostty.org/docs/features | skipped | R11 |
| W9 | GPU rendering evidence (integrated-GPU setting) | NEEDS_SOURCE (weak snippet; claim true) | https://docs.warp.dev/_llms-txt/terminal.txt | skipped | R1 optional |
| Labels | "Best for teams", "Best for scripting" | OPINION | rubric order | n/a | OK |

Verified, among others:
- **Ghostty:** 1.4.0 released Oct 27, 2026; MIT licence; Hack Club ownership and fiscal sponsorship; signed and notarized; Windows "planned"; Metal/OpenGL; Quick Terminal; themes; paste confirmation; macos-auto-secure-input; config file only; grapheme clustering; bash/elvish/fish/nushell/zsh.
- **Warp:** "open-source" (homepage; AGPL v3 on the privacy page); login optional; production code-signing; telemetry opt-out; SAML SSO on Business/Enterprise; Blocks; settings.toml; split panes; tabs; ligatures and 24-bit; zsh/Bash/fish/PowerShell; "Use any harness in the cloud (beta)"; BYOK limited to 10 or fewer employees; "metered at API rates"; Enterprise "Contact Sales".
- **AB2 and AB3 stand:** no per-unit add-on rate in the support docs; only bracketed paste in the Warp docs.
- **kitty:** 0.51.1 [2026-11-23]; seven layouts (Fat, Grid, Horizontal, Splits, Stack, Tall, Vertical); macOS and Linux binaries; run from source; live reload; restart caveat; paste confirm; zsh/fish/bash; less pager.
- **FAQ:** the Windows split (4 of 7) and the VS Code answer ("No, Visual Studio Code is xtermjs...") are verified.
- **Rubric math:** Ghostty 9.20 vs Warp 9.15 is correct on the writer's breakdowns. Both Ghostty deductions (no-account, telemetry) and Warp's PS 9 and PC 8 are applied correctly.
- **Also considered (research.md only; page-structures section 1 keeps it off the page):** WezTerm's newest tagged release is 20240203, with only untagged nightlies since, so it fails criterion 2. Tabby links "Latest app release" only to GitHub (excluded), so it has no dated release on a vendor page. Both exclusions stand.
- **Windows Terminal and Alacritty:** their cached Microsoft Learn and alacritty.org pages show no truecolor or signing text. Even with +1 on either criterion, they stay at #6 and #7.

## Audit results
- 3 Sources ✓: first-party throughout. The W9 snippet is weak (R1).
- 4 Product claims ⚠: card text is accurate apart from R10 and R11. The kitty scoring input is contradicted.
- 5 Competitor claims ✓: no manufactured weaknesses.
- 6 Technical ✓: Blocks, OSC-based shell integration, notarization and GPU backends are described correctly.
- 7 Outdated ✓: releases are dated Oct-Nov 2026; the Warp Factories repositioning is noted.
- 8 E-E-A-T ⚠: docs-only basis disclosed, no fabricated testing, Sameer byline. Trust is held down by the ranking error.
- 9 Intent ✓: commercial comparison with platforms, price and a ranked list.
- 10 SEO ✗: the meta description names the wrong tools (R3). Title, H1 and slug match the patterns; one H1.
- 11 AEO ✓: early answer; FAQs are real questions. The answer text changes with R4.
- 12 GEO ✓: dated, quotable, entities named.
- 13 Entities ✓: Ghostty/Hack Club, Warp, kitty (lowercase), Oz.
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ✓
- 18 Listicle ✗: the order is wrong (issues 1-2). Structure, field order and no reader-facing scores pass per lint. Excluded vendors: none named or linked (GitHub, JetBrains and Sentry were correctly left out).
- 19 Intro ✓: the dek states scope and exclusions.
- 20 Conclusion ✓: none, as the structure requires.
- 21 FAQ ✓
- 22 Links ✓: per source-check. /vs-code-review/ and /claude-code-review/ are written reviews; /warp-review/ is a placeholder and correctly not linked.

## Previous instructions check
N/A (cycle 1).

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
