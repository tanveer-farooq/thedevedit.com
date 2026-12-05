VERDICT: REVISE
CYCLE: 1 (group b: #4 iTerm2, #5 Rio)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 8, Trust 6). Trust goes back to 8+ once the Rio scoring is fixed.
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 34 (VERIFIED 30, NEEDS_SOURCE 1, OUTDATED 0, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

Scope: the iTerm2 and Rio review blocks, their comparison-table rows, their score-sheet rows in research.md, and AB5, AB6 and AB7. Evidence comes from cache/ pages fetched 2026-12-05 between 10:47 and 10:56 UTC, plus my own site searches.

## Blocking issues

1. **Rio, Terminal capability 9 (research.md score sheet; AB6 "Rio: true color not documented").** CONTRADICTED. Rio's docs do document true color. The writer searched for "true color" with a space and missed "truecolor":
   - https://rioterm.com/changelog: "xterm-rio advertises 256 colors and truecolor." The same entry adds "the Tc / setrgbf / setrgbb truecolor caps (the same values ghostty and kitty ship)". 0.5.26 also says "Per-cell truecolor styles no longer degrade over long sessions."
   - https://rioterm.com/docs/escape-sequence-support: "CSI m IMPLEMENTED Supported parameters: ... 27 - 49". That range covers SGR 38 and 48, the extended-color parameters.
   - Ligatures are covered by R8 (fonts.features "turns ligatures off").
   - Fix: Terminal capability 10. All six elements are documented.
2. **Rio, Privacy and security 6 (score sheet; AB7 "signed releases ... not documented").** CONTRADICTED. https://rioterm.com/changelog says "Rio stable versions are notarized now." Apple notarization needs a Developer ID code signature. Ghostty got this same credit from "signed and notarized" (G5), so the rule has to give it to Rio as well.
   - Fix: Privacy and security 7. These two still stand: no-account use and telemetry.
   - Paste protection also stands; see the ruling under Needs human input.
3. **The ranking changes, and the change reaches beyond group b.** Fixing issues 1 and 2 gives Rio 0.30·10 + 0.15·10 + 0.15·10 + 0.15·10 + 0.25·7 = **9.25**, which is above Ghostty (9.20). New order:
   - Rio 9.25
   - Ghostty 9.20
   - Warp 9.15
   - kitty 8.95
   - iTerm2 8.90
   - Windows Terminal 8.35
   - Alacritty 8.10

   If the user rules against the notarization credit, only issue 1 applies. Rio is then 9.00 and ranks #3, above kitty (8.95). Either way, the "ranks #N" lines, the order of the cards and the table, the jump_to_tool list and the "four tools above" wording all change for iTerm2 and Rio. The lead needs to send the same change to groups a and c, where the short answer, meta description and Ghostty/Warp/kitty "ranks #" lines sit.

## Revision instructions

- **R1 (research.md).** Add the two evidence rows below and change AB6 and AB7:
  - Add `R9 | True color | https://rioterm.com/changelog | "xterm-rio advertises 256 colors and truecolor."`
  - Add `R10 | Notarized stable builds | https://rioterm.com/changelog | "Rio stable versions are notarized now."`
  - AB6: change Result to "Found ('truecolor', changelog). No deduction."
  - AB7: drop "signed releases" from the row.
  - Rio score sheet row: `10: GPU R3, splits R4, tabs R5, ligatures R8 + truecolor R9, config R7, shell integration R6 | 10 | 10 | 10 | 7: open source R1, notarized R10; minus no-account, telemetry, paste protection (AB7) | 9.25 | 9.3`
  - Re-sort the score sheet.
- **R2 (Rio card).** Lead line: `**Best free cross-platform** · **9.3 /10**`. SCORE BREAKDOWN: `Terminal capability 10 · Host platforms 10 · Free and entry access 10 · Pricing clarity 10 · Privacy and security 7`. Comparison-table SCORE (INTERNAL): 9.3. Move the card and the table row to #1, with jump_to_tool updated to match.
- **R3 (Rio, WHY WE PICKED IT).** Replace it with: `It ranks #1 of 7 on our rubric. Its docs cover every terminal capability we check on all three desktop systems, including a [renderer](https://rioterm.com/docs/features/rio-is-fast) that uses WebGPU, and its [changelog](https://rioterm.com/changelog) says "Rio stable versions are notarized now." It has no paid edition.`
  - Fallback if the notarization credit is rejected: Rio sits at #3. Use `It ranks #3 of 7 on our rubric. Its docs cover every terminal capability we check on all three desktop systems, including a [renderer](https://rioterm.com/docs/features/rio-is-fast) that uses WebGPU, but they cover fewer of our privacy and security checks than Ghostty and Warp.`
- **R4 (iTerm2, WHY WE PICKED IT).** Change "It ranks #4 of 7" to "It ranks #5 of 7". Change "Running only on macOS holds it below Ghostty, Warp and kitty." to "Running only on macOS holds it below Rio, Ghostty, Warp and kitty." Fallback order: the same sentence with "#5" and "below Ghostty, Warp, Rio and kitty."
- **R5 (Rio, INTEGRATIONS; minor).** The zsh/fish claim cites /docs/features, which doesn't name either shell. Replace it with: `Integrations include zsh and fish 4 shell integration, per the [shell integration docs](https://rioterm.com/docs/features/shell-integration), plus Sixel, the iTerm2 image protocol, the Kitty graphics and keyboard protocols, and RetroArch shaders from Rio's [features list](https://rioterm.com/docs/features).`
- **R6 (for the lead, outside group b).** AB8 (Windows Terminal true color) used the same grep terms. Have the auditor for that group search for "truecolor" and "24-bit" without the space before the deduction is accepted.

## Needs human input

1. **Rubric ruling: what counts as "paste protection".** Rio's changelog describes bracketed paste that strips "ESC, ETX and the 8-bit CSI, so a malicious clipboard can never close the bracket early and inject keystrokes" (the shape "rioterm itself uses"). That is silent sanitizing, not a confirmation or warning.
   - I did not credit it. That keeps it in line with Warp (AB3: bracketed paste alone was not credited) and with how Ghostty, kitty and Windows Terminal earned the credit (confirmation or warning before a paste).
   - If the user wants sanitizing to count, amend `rubrics.md` once. Rio would then score 9.50.
2. **Confirm the notarization credit (issue 2).** The statement comes from an early (0.0.x-era) changelog entry and has not been withdrawn. I applied it as evenly as Ghostty's G5. If the user prefers a "current release" test, use the fallback text in R3 and R4.
3. **Screenshots** for the iTerm2 and Rio cards, already marked in the draft. These don't block the audit.

## Claim table
Rows for claims that are not VERIFIED:

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| AB6 | "Rio: true color not documented" (score input, TC 9) | CONTRADICTED | https://rioterm.com/changelog ; https://rioterm.com/docs/escape-sequence-support | skipped | R1, R2 |
| AB7 | "Rio: ... signed releases ... not documented" (PS 6) | CONTRADICTED | https://rioterm.com/changelog ("notarized") | skipped | R1, R2 |
| Rio-INT | "zsh and fish shell integration ... per Rio's features list" | NEEDS_SOURCE (wrong page cited) | https://rioterm.com/docs/features/shell-integration | skipped | R5 |
| Labels | "Best for macOS", "Best free cross-platform" | OPINION | rubric order | n/a | OK as labels |

Verified, among others:
- iTerm2 3.7.9: "Built on November 20, 2026", "This is a security update", macOS 13+, and a PGP-signed SHA256 message.
- iTerm2 GPU renderer and its energy caveat; the slower text-shaping API for ligatures; tmux -CC; Claude Code states; keychain; Advanced Paste.
- iTerm2 Dynamic Profiles; the six shells for shell integration; GPL v2; Secure Keyboard Entry.
- Rio 0.5.32 (2026-11-15) with the ConPTY from the Windows Terminal project; WebGPU; split panels on by default; tab modes.
- Rio OSC 133 with zsh and fish 4; image protocols; config.toml on all three systems; ligatures can be turned off; MSI and portable builds; "Many other features are in development"; FreeBSD.
- AB5 (iTerm2 no-account and telemetry): my own `site:iterm2.com` search found only the iTerm2 Buddy app's privacy policy, which doesn't cover iTerm2 itself. The deduction stands.

## Audit results
- 3 Sources ✓: all first-party (iterm2.com, rioterm.com).
- 4 Product claims ✗: Rio scoring inputs AB6 and AB7 are contradicted. All card text is accurate.
- 5 Competitor claims ✓
- 6 Technical ✓: OSC 133, ConPTY, tmux -CC and WebGPU are described correctly.
- 7 Outdated ✓: versions are dated Nov 2026.
- 8 E-E-A-T ⚠: docs-only basis disclosed, no fabricated testing. Trust is held down by the score error.
- 9 Intent ✓
- 10 SEO ✓ (group scope)
- 11 AEO ✓
- 12 GEO ✓: claims are dated and entities named.
- 13 Entities ✓: iTerm2, Rio, ConPTY, Kitty graphics protocol are named consistently.
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ✓: the two cards don't repeat each other.
- 18 Listicle ✗: the ranking is wrong because of the AB6 and AB7 errors (issue 3). The rubric was applied unevenly to Rio on the signed-releases check. The structure of both cards follows the Cards layout.
- 19-21: not in group scope.
- 22 Links ✓: per source-check (all OK); /claude-code-review/ is a written review.

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
