VERDICT: REVISE
CYCLE: 1 (group a: #1 Playwright, #2 Nightwatch, #3 Cypress + page-level sections + page-wide checks)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 9)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 74 (VERIFIED 72, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

Scripts trusted: lint.md (0 FAIL, 0 WARN), source-check.md (85 URLs OK, 54/54 draft quotes OK). Every claim below was checked against cache files written today (2026-12-05). Two cache files (Nightwatch CLI options, Ghost Inspector test settings) were missing from index.json but are on disk with today's timestamps, and I used them.

## Blocking issues

1. **Dek overstates what all 7 tools do.** Location: header dek, "These 7 regression testing tools rerun browser UI tests on every change, with retries, flaky-test handling and screenshot baselines." Read plainly, this says every tool has all three features. Cypress "does not perform image comparison itself" (https://docs.cypress.io/app/tooling/visual-testing). Selenium's card shows no built-in retries or baselines. TestCafe, Selenium and Katalon list no screenshot-baseline feature. The tools also do not "rerun on every change" by themselves; CI does that. Fix: R1.
2. **Copied wording from /automation-testing-tools/ (brief: "don't copy that page's wording").** I compared this page with articles/automation-testing-tools/final.md sentence by sentence. 81 of 191 segments are at least 80% similar. Most of those are template text (labels, How we rank, score lines, author box, image markers), and that overlap is acceptable. In group a, reader-facing free text is copied verbatim or near-verbatim in 6 places. Fix: R2 to R7. The same problem in group b is listed under Rulings for the group b auditor.

## Revision instructions

R1. Header dek. Replace the first sentence with: "These 7 tools run browser UI regression suites in CI or on a schedule; we compare their retries, flaky-test handling and screenshot baselines." Keep the second sentence. The total stays under 48 words. Source: the cards themselves (C19 Cypress has no image comparison).
R2. Playwright, Why we picked it, sentence 1 (96% match with the sibling). Replace it with: "It ranks #1 of 7 on our rubric; no other tool here beats it on any criterion." Source: research.md score sheet.
R3. Playwright, Standout features, Trace Viewer bullet (82% match). Replace it with: "**Trace Viewer:** traces are "a great way for debugging your tests when they fail on CI" ([trace docs](https://playwright.dev/docs/trace-viewer))." The quote is on the cached page, fetched today.
R4. Playwright overview line (82% match). Replace it with: "Our [Playwright review](/playwright-review/) covers the whole framework. Version 1.65 is current, and its [release notes](https://playwright.dev/docs/release-notes) say the test runner "now runs under Bun.""
R5. Nightwatch, Why we picked it, sentence 1 (identical to the sibling). Replace it with: "It ranks #2 of 7 on our rubric, level with Playwright on stability, browser coverage and price, but behind on CI fit." Source: score sheet (CI fit 4 vs 10).
R6. Nightwatch: two bullets copied from the sibling.
- The Assertion retries bullet (94% match). Replace it with: "**Assertion retries:** `retryAssertionTimeout` lets Nightwatch "automatically retry failed assertions" before failing the test ([test globals](https://nightwatchjs.org/guide/concepts/test-globals.html))."
- The Cons bullet "Device emulation "only works with Chromium based browsers"" (93% match). Replace it with: "`setDeviceDimensions()` is limited to "Chromium based browsers" ([emulation guide](https://nightwatchjs.org/guide/mobile-web-testing/override-device-dimensions.html))." Both quotes are verified on today's cache.
R7. Cypress Pros: two bullets identical to the sibling.
- Replace "Free Starter plan includes parallelization and Test Replay." with: "Test Replay for debugging CI failures is included on the free Starter plan." Source: the cypress.io/pricing table shows "Test Replay Included" in all four columns.
- Replace "Cypress Cloud is "SOC 2 Type 2 audited annually"" with: "Auto Cancellation stops a failed run after 1 failure by default." Source: run-cancellation docs, "a threshold you set (1 by default)". This fact is regression-specific. If R7 is applied, keep the SOC 2 fact out of the card, because the pros cap is 3.
R8. Short answer and the Playwright quick pick: "can rerun only changed or failed test files". `--last-failed` reruns failed tests ("Only re-run the failures"), not files. Change it to: "can run only changed test files or rerun the last failures". Source: https://playwright.dev/docs/test-cli.
R9. Comparison table, Katalon "Best for" cell "Low-code QA teams" is identical to the sibling. Change it to "Recorded regression suites". Source: K1, "Record & playback authoring" in the free edition.
R10. Cypress Cons, bullet 2: add the billing basis. Write "need the Business plan, from $267/month billed annually." Source: cypress.io/pricing, "Starting at $267 / month Billed annually at $3,199". The bullet must stay at 12 words or fewer, so cut other words if needed.
R11 (research.md only, not on the page). Under Rubric fit problems, record that Selenium's CDP page (https://www.selenium.dev/documentation/webdriver/bidi/cdp/) mentions "Chrome provides a great API for setting Mobile Emulation in the Options classes" but documents no emulation steps. The page keeps device emulation at 0. This matters because +1 there would make Selenium 6.90 and TestCafe 6.85, which would swap ranks #4 and #5. My ruling is to keep 0: it is a pointer to Chrome's API, not a documented Selenium feature. Write that down so a later audit doesn't reopen it.

## Rulings

- **Duplication / intent.** This page is not a near-duplicate. Overlap of 6 tools and the same order for #1 to #6 are expected, because the approved rubric is shared and research.md notes it. The page serves "regression testing tools" on its own:
  - the short answer, quick picks and best-for tags are regression-led
  - the Why lines and standout features cite regression features: toHaveScreenshot baselines, flaky labels, --only-changed and --last-failed, the VRT plugin, Flaky Test Management, Spec Prioritization, quarantine mode, and Ghost Inspector's baseline comparison and schedules
  - Ghost Inspector replaces Puppeteer
  - an FAQ explains how the two pages differ and links them

  It passes once the copied sentences are reworded (R2 to R7, R9, plus the group b items below). Facts that recur in fixed-format fields (Integrations, Pricing, the comparison table's price, deployment and SSO cells) may stay, because the facts are the same.
- **For the group b auditor:** these group b sentences are also identical or near-identical to the sibling, each ≥0.94 similar:
  - TestCafe: Why s1; the TestCafe Studio con; the "device mode" con
  - Selenium: the Implicit waits bullet; the Safari pro; the "all in one on a single machine" pro
  - Katalon Studio: Who it's for; the Smart Wait bullet; the Docker image bullet; the Enterprise pro
- **Ghost Inspector vs. excluded vendor "Ghost":** cleared.
  - The about page (cache d3c1e2a9be3cc89a.txt, today) says "Ghost Inspector is part of SureSwift Capital's portfolio."
  - Neither Ghost Inspector, ghostinspector.com nor SureSwift appears anywhere in excluded-vendors.md.
  - The listed "Ghost" is ghost.build, a separate product, so the lint exception is correct.
  - Every other name on the page is either not on the list or allowed by a ruling: BrowserStack, DevExpress, Katalon, Cypress.io, Sauce Labs, GitLab, Bitbucket, Slack, Docker, AppVeyor, Travis CI, Allure, TestLink, Bun and JIMP are not on the list; Microsoft, Google, AWS and Atlassian are allowed.
- **Rubric ranking (all 7):** the approved cypress-vs-playwright rubric is applied evenly; lint confirmed the math.
  - I spot-checked: Cypress Team $67 → Price 7; Ghost Inspector Starter $109 → Price 4; Nightwatch's DOM history counts as failure replay under the 2026-12-05 definition; Cypress WebKit is "experimental" → 1.5.
  - The order is robust except #4/#5 (see R11).
  - Ghost Inspector stays #7 under any plausible re-read; research.md covers its Safari conflict.

## Needs human input

- 7 image markers (logos and screenshots) and 1 LINK PENDING (submit page). These are for the user and don't block the audit.

## Claim table (non-VERIFIED only)

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| A1 | "These 7 regression testing tools rerun browser UI tests on every change, with retries, flaky-test handling and screenshot baselines." | CONTRADICTED (as a claim about all 7) | https://docs.cypress.io/app/tooling/visual-testing | skipped | R1 |
| A2 | "Playwright is the best regression testing tool for most web teams." | OPINION | research.md rubric | skipped | Acceptable: backed by the stated ranking method |

Verified today from cache (group a): Playwright P2–P8, P11, P16–P19 and the CLI flags; Nightwatch N1–N7, N11, N12 and the hooks text; Cypress C4, C5, C8, C10, C14–C20 (Team $67 and Business $267, both billed annually; flake detection on Team, with the pricing table showing "Not included" on Starter; Auto Cancellation and Spec Prioritization on Business and Enterprise; Starter includes Parallelization and Test Replay; SSO on Business). Page-level: Katalon $1,800/seat/yr for the first 5 seats, ≈$150/mo, the free edition's "Record & playback authoring", Enterprise SSO; Ghost Inspector $109/$125 and the $1,308 annual figure, the 14-day trial, the SSO add-on, recorder extensions, baseline comparison and every-minute schedules.

## Audit results

3 Sources ✓ tier-1 docs and pricing pages throughout.
4 Product ✓ (group a).
5 Competitor ✓ no manufactured weaknesses.
6 Technical ✗ dek generalisation (R1); ⚠ "failed test files" (R8).
7 Outdated ✓ Playwright 1.65; Cypress prices current.
8 E-E-A-T ✓ 8. The docs-only method is stated and there are no testing claims. Experience is capped by the lack of hands-on use.
9 Search intent ✓ commercial list with a regression-specific angle; see Rulings.
10 SEO ✓ title, seo_title, slug and meta follow section 1; internal links are live (lint).
11 AEO ✓ the short answer leads, and the FAQ answers real queries (free, codeless, changed-only, vs automation tools). ⚠ An optional FAQ, "Do I need a separate visual testing tool?", could answer the Percy/Applitools intent: Cypress "does not perform image comparison itself". Neither Percy nor Applitools is excluded.
12 GEO ✓ quoted, dated, entity-specific statements.
13 Entities ✓ consistent.
14 Fluff ✓
15 Directness ✓
16 Human writing ✓
17 Repetition ⚠ within the page it is fine. Against the sibling page it is not (Blocking 2).
18 Listicle and structure ✓ section order, H2 patterns, fields and caps (lint); 7 tools; ordering explained in "How we rank".
19 Intro ✗ dek accuracy (R1).
20 Conclusion ✓ none; correct for this layout.
21 FAQ ✓ all 5 are accurate and none duplicates a card.
22 Links ✓ (source-check); anchors are descriptive.

## Proposed additions to content.md

None.

## Google crawler check

NOT RUN (no live URL provided)
