# Revision 1 (response to audit-1-a.md, audit-1-b.md, audit-1-c.md)

Only instructions applied partly, or applied in a different form, are listed. Every other instruction was applied as written (see diff against draft-v1.md).

| Instruction | Action taken | Status | Evidence or reason |
|---|---|---|---|
| audit-1-b R1 (Selenium criterion 2) | Option (b), per lead ruling 1. Selenium moved to Also considered (research.md only). Page-structures section 1 lists "Also considered" under "Not on the page". SeleniumBase promoted to #4 and TestCafe moved to #5 (exact tie at 6.85, listed alphabetically). Updated the table, jump list, FAQ, How we evaluated and both Why lines. | done (option b) | No current selenium.dev page documents a criterion-2 feature (research.md S12, S14, Rulings 1). SeleniumBase evidence: SB1 to SB10, all fetched 2026-12-05. Groups a and c sections changed: table, jump_to_tool, FAQ "free" answer, How we evaluated tie sentence. |
| audit-1-b R2 (TestCafe release currency) | The con now reads "[Release notes](https://testcafe.io/release-notes) stop at v3.7.0; npm shows patch 3.7.8 (Nov 2026)." It is shortened to fit the 12-word Cons cap, and npmjs.com is not linked. | partly | npmjs.com returned HTTP 403 to source-check. npm is GitHub-owned, and the user ruling of 2026-12-05 says npm is never linked to an excluded vendor's site. The fact is recorded as T13 (registry.npmjs.org, research only). |
| audit-1-b R3 (Grid sizing wording) | Not applied. | moot | The Selenium card was removed (R1, option b). |
| audit-1-b R5 (TestCafe SSO cell) | Applied: "No SSO plan (runner free)". | done | Lint and the converter accept the cell. |
| audit-1-a R7 (Cypress pros) | Applied both. The Auto Cancellation bullet was removed from Standout features so the fact appears once. The pro quotes "1 by default" with a link. The Test Replay pro is shortened to "Test Replay for CI failures is included on free Starter." | done (wording trimmed) | Pros cap of 12 words. |
| audit-1-a R10 (Cypress Business billing) | "Failed-first runs need Business, from $267/month billed annually." | done (reworded) | Kept within 12 words, and covers Spec Prioritization ("failed-first runs"). |
| audit-1-c R1 (Katalon 10 suites) | "Free projects allow "up to 10 Test Suites" since v11.7.0 ([release notes](…))." The pricing-table-still-says-40 clause is dropped from the page. | partly | Cons cap of 12 words. The 40 vs 10 conflict is recorded in research.md (K1, K10, dossier). |
| audit-1-c R5 (Ghost Inspector browsers) | "Runs offer "Google Chrome and Mozilla Firefox options" on Linux ([FAQ](…))." The headless-Firefox clause is dropped. | partly | Cons cap of 12 words (lint FAIL at 13). The FAQ was added to the absence row and to Rubric fit problems 2. |
| audit-1-a R4 (Playwright overview) | "Our Playwright review covers the whole framework. Version 1.65's release notes say the test runner "now runs under Bun."" | done (trimmed) | Keeps the card under the 260-word guide. |
