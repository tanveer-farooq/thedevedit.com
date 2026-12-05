VERDICT: REVISE
CYCLE: 3 (delta audit, whole page; final allowed cycle)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 8, Trust 7). It goes back to 8 once R1 lands.
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 16 (VERIFIED 13, NEEDS_SOURCE 0, OUTDATED 3, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0). Unchanged sentences verified today keep their status, except the two Rio renderer sentences. I reopened those because the quick-pick check showed they were wrong.

Scope: every line in diff-3.txt, R1-R3 and the optional item from audit-2, and the claim "WebGPU rendering" for Rio wherever it appears. Evidence comes from cache pages fetched 2026-12-05 between 10:46 and 11:59 UTC (index.json). Both fixes are word swaps. They don't change any score or the ranking: the rubric credits Rio for "GPU rendering", not for WebGPU, and Rio still renders on the GPU.

## Blocking issues
1. **Rio renderer claim (3 places).** The quick pick says "WebGPU rendering", the card intro says "renders through WebGPU", and WHY WE PICKED IT says "a [renderer](https://rioterm.com/docs/features/rio-is-fast) that uses WebGPU".
   - Rio's current config reference, cached today, says otherwise: "Sugarloaf ships native backends for Metal (macOS) and Vulkan (Linux); the Webgpu backend goes through wgpu and requires Rio to be built with the wgpu Cargo feature". It also lists "Metal (default on macOS)", "Vulkan (default on Linux)" and "Webgpu (default elsewhere)" ([config docs](https://rioterm.com/docs/config), renderer.backend).
   - The changelog for 0.5.27 adds: "Windows defaults now take the wgpu path".
   - So the default build uses WebGPU only on Windows. The "Rio is Fast" page still has the older general sentence. The config reference is the specific, current source.
   - This is the #1 pick's headline feature, and it is the claim answer engines are most likely to quote. Status: OUTDATED. Fix: R1.

## Revision instructions
- **R1 (Rio renderer).** Make all three edits:
  - (a) **Quick pick, line 56:** replace `WebGPU rendering, splits, tabs, free on all three systems.` with `GPU rendering, splits, tabs, free on all three systems.` (55 characters, under the 60 cap).
  - (b) **Card intro, line 122:** replace `that renders through WebGPU and supports split panels.` with `that renders on the GPU and supports split panels.`
  - (c) **WHY WE PICKED IT, line 130:** replace `including a [renderer](https://rioterm.com/docs/features/rio-is-fast) that uses WebGPU,` with `including GPU rendering through native Metal on macOS and Vulkan on Linux, per its [config docs](https://rioterm.com/docs/config),`
  - (d) **research.md, row R3:** change the URL to https://rioterm.com/docs/config and the quote to `"Sugarloaf ships native backends for Metal (macOS) and Vulkan (Linux)"`. In the line 36 summary, change "WebGPU renderer" to "GPU renderer (Metal/Vulkan native, wgpu on Windows)".
  - Source: https://rioterm.com/docs/config (cached 11:59 UTC today), with https://rioterm.com/changelog 0.5.27 for Windows.
- **R2 (Windows Terminal card: repeat created by audit-2 R2).** The new first PROS bullet, `Its overview lists "a GPU accelerated text rendering engine."`, repeats WHY WE PICKED IT word for word ("The [overview] lists 'a GPU accelerated text rendering engine,'"). Keep the PROS bullet. Change WHY WE PICKED IT to: `It ranks #6 of 7 on our rubric. Its docs cover five of the six terminal capabilities we check, including shell integration command marks, but it runs on Windows only.` Source: research.md score sheet row "Windows Terminal | 9: ... minus true color (AB8)" and T3. This removes the repeat and doesn't change the rubric.

## Needs human input
- Screenshots for all 7 cards are still `[NEEDS HUMAN INPUT]`. Per the brief, they don't block the audit.
- The rubric notes from cycles 1 and 2 (Rio's paste sanitizing; vendors whose docs are on excluded domains) stand. They belong in rubrics.md if the user wants them.
- The submit page is still `LINK PENDING`. The converter leaves that sentence off the page.
- This is the final allowed cycle. R1 and R2 are mechanical swaps with the exact text above. The lead can apply them and confirm with a regression check, so a fourth writer cycle isn't needed.

## Claim table (rows not VERIFIED)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| QP-Rio | "WebGPU rendering, splits, tabs, free on all three systems." | OUTDATED (WebGPU is the default only on Windows) | https://rioterm.com/docs/config | skipped | R1a |
| Rio-intro | "renders through WebGPU" | OUTDATED | https://rioterm.com/docs/config | skipped | R1b |
| Rio-why | "a renderer that uses WebGPU" | OUTDATED (cites the older "Rio is Fast" page) | https://rioterm.com/docs/config; https://rioterm.com/changelog (0.5.27) | skipped | R1c |

Verified today among the changed lines:
- **Short answer:**
  - Ghostty "native tabs, splits" (about page: "Ghostty supports native tabs, splits"; AppKit/SwiftUI and GTK4).
  - kitty "Scriptable" and "Programmable tabs, splits and multiple layouts" (homepage, 11:59 UTC).
  - The Warp and Windows Terminal clauses are unchanged from cycle 2.
- **Rio quick pick:**
  - Splits: "Rio supports split feature and it is enabled by default".
  - Tabs: "Tab (default)".
  - Free and three systems: homepage installers for macOS, Windows and Linux, "Open source". "All three systems" is fine because the short answer just above names Windows, macOS and Linux.
- **Windows Terminal card:**
  - PRICING: the FAQ links its repo ("Windows Terminal open-source repo"). The Store link is canonical; source-check shows only the locale redirect.
  - PROS: the overview quote "a GPU accelerated text rendering engine" is right.
- **FAQ:** the Windows list now runs Rio, Warp, Windows Terminal, Alacritty, which matches ranks #1, #4, #6 and #7.

## Audit results
- 3 Sources ⚠: R3 relies on an older general docs page when a specific current one exists (R1d).
- 4 Product claims ✗: the Rio renderer (R1).
- 5 Competitor claims ✓
- 6 Technical ✗: "renders through WebGPU" is wrong for the macOS and Linux defaults (R1).
- 7 Outdated ✗: same issue (R1). Everything else is current.
- 8 E-E-A-T ⚠: 7/10 until R1 lands. Docs-only method disclosed, no testing claims, Sameer byline.
- 9 Intent ✓
- 10 SEO ✓: meta unchanged, one H1.
- 11 AEO ✓: the short answer is now exact for Ghostty and kitty (audit-2 R1 fixed).
- 12 GEO ⚠: the quotable Rio quick pick carries the outdated claim (R1a).
- 13 Entities ✓
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ⚠: the Windows Terminal WHY line and PROS bullet repeat each other (R2).
- 18 Listicle and structure ✓:
  - Order, labels, 3 quick picks and the tie disclosure are unchanged.
  - Lint shows 0 FAIL. Its WARN is the identical internal SCORE BREAKDOWN for the Ghostty/kitty tie, which doesn't render. Accepted.
  - Lead-line scores are internal. build-cards-page.mjs strips them.
- 19 Intro ✓
- 20 Conclusion ✓ (none)
- 21 FAQ ✓: the list is in page order.
- 22 Links ✓: 0 broken, and all 35 draft quotes are OK.

## Previous instructions check
- **audit-2 R1 (short answer):** fixed, with the exact text.
- **audit-2 R2 (Windows Terminal PRICING and PROS):** fixed as instructed, with the FAQ linked and the PROS bullet swapped. The swapped bullet now repeats the WHY line, which audit-2 missed (R2 above).
- **audit-2 R3 (Rio quick pick):** fixed. "All three systems" is in place within the cap. The WebGPU part of the same line is now flagged under R1a.
- **audit-2 optional (FAQ order):** done.

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
