VERDICT: PASS
CYCLE: final
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 9) (unchanged from audit-3; the two fixes remove an outdated claim and a repeat)
GEMINI LAYER: SKIPPED (lead instruction; quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 5 (VERIFIED 5, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

## Blocking issues
None.

## Revision instructions
None required.

Optional, Rio card length (lint WARN, 266 words against an aim of 180 to 260). This is a soft target, and the 6 extra words come from the citation that R1c required. It doesn't block. If the lead wants the card under 260, cut the INTEGRATIONS line, which repeats the image protocols already listed under STANDOUT FEATURES > Image protocols:
- Replace `plus Sixel, the iTerm2 image protocol, the Kitty graphics and keyboard protocols, and RetroArch shaders from Rio's [features list](https://rioterm.com/docs/features).`
- with `plus the Kitty keyboard protocol and RetroArch shaders from Rio's [features list](https://rioterm.com/docs/features).`
- That cuts 8 words (266 to 258) and adds no new claim: both items are on the features page and were verified in earlier cycles. If the lead applies it, a diff check is enough. No re-audit is needed.

## Needs human input
Same as audit-3: 7 screenshot markers, the submit page LINK PENDING, and the rubric notes for rubrics.md. None of them blocks.

## Claim table
All 5 claim-bearing changes are VERIFIED, so no rows.
- R1a Quick pick "GPU rendering, splits, tabs, free on all three systems.": matches audit-3 word for word. VERIFIED: the config docs list Metal, Vulkan and wgpu backends. Lint passes the 60-character cap.
- R1b Card intro "renders on the GPU and supports split panels": matches word for word. VERIFIED: same page. The wording is generic, so it is also true on Windows and FreeBSD (wgpu "default elsewhere").
- R1c WHY "GPU rendering through native Metal on macOS and Vulkan on Linux, per its [config docs](https://rioterm.com/docs/config)": matches word for word. VERIFIED against the cached page (fetched 2026-12-05 10:50 UTC): "Sugarloaf ships native backends for Metal (macOS) and Vulkan (Linux)"; "Metal (default on macOS)"; "Vulkan (default on Linux)". The link returns 200 with no redirect.
- R1d research.md row R3 (URL https://rioterm.com/docs/config, quote "Sugarloaf ships native backends for Metal (macOS) and Vulkan (Linux)", dated 2026-12-05) and the line 36 summary "GPU renderer (Metal/Vulkan native, wgpu on Windows)": both match audit-3 word for word, and the quote is on the page word for word. "wgpu on Windows" matches "Webgpu (default elsewhere)".
- R2 Windows Terminal WHY "It ranks #6 of 7 on our rubric. Its docs cover five of the six terminal capabilities we check, including shell integration command marks, but it runs on Windows only.": matches word for word. Its score sheet row (9 = all capabilities minus true color, AB8) and T3 back it. The PROS bullet keeps the "GPU accelerated text rendering engine" quote, so the word-for-word repeat is gone.

## Audit results
- 3 Sources ✓: R3 now cites the current config page instead of the older "Rio is Fast" page.
- 4 Product ✓: the outdated WebGPU claim is gone from all three places.
- 6 Technical ✓: the default backend for each OS is stated correctly.
- 17 Repetition ✓: the Windows Terminal WHY/PROS repeat is removed. The lint "say it once" WARN is about the SCORE BREAKDOWN line, which is internal and stripped from the page.
- 18 Listicle ⚠: the Rio card is 6 words over the soft cap. An optional cut is above.
- Nothing else changed (diff checked). All other sections keep their audit-3 rulings.

## Previous instructions check
- R1a fixed (exact text)
- R1b fixed (exact text)
- R1c fixed (exact text)
- R1d fixed (exact text; checked in research.md directly, because diff-final.txt contains only the draft.md hunks)
- R2 fixed (exact text)

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
