VERDICT: REVISE
CYCLE: 1 (group a: tools #1-#3 Playwright, Nightwatch, Cypress + all page-level sections and page-wide checks)
E-E-A-T: 7.5/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 7). Should reach 8 once R1-R3 are done.
GEMINI LAYER: SKIPPED (quota 0, layer off)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 72 (VERIFIED 66, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 3, MARKETING_CLAIM 1)

Every cited page in this group was checked against cache files fetched today (2026-12-05, 09:32-09:52 UTC). I also fetched the Nightwatch Angular CT page, the Selenium CDP page and npm registry dist-tags myself today.

## Blocking issues

1. **Quick picks, Katalon Studio**: "Record, replay and AI help in a free desktop edition." This is CONTRADICTED. The feature table on https://katalon.com/pricing marks "AI automation script generation ... Not included" for Free, and AI self-healing and AI root-cause analysis are also "Not included" for Free. The docs at https://docs.katalon.com/katalon-studio/studioassist/studioassist-overview require a "KSE License" for every AI key type. Fix: R1.
2. **Nightwatch card, CONS bullet 1**: "[Component testing] needs 'projects that are using Vite.'" This is CONTRADICTED. Nightwatch's Angular component testing "uses the Webpack DevServer under the hood" (https://nightwatchjs.org/guide/component-testing/testing-angular-components.html), and the CT menu also lists a Storybook integration. The quoted Vite sentence covers only vite-plugin-nightwatch. Fix: R2.
3. **Excluded vendor: npm (owned by GitHub, which is excluded except for Copilot).** The page names npm in the FAQ ("`npm init playwright@latest`") and in the Puppeteer table row ("Free npm package", "Yes (npm package)"). excluded-vendors.md bars products a listed company "makes or owns". The 2026-12-05 ruling covers runtimes and operating systems (Node.js, Linux), not a GitHub-owned package manager. No live page uses "npm" (checked /playwright-review/ and /cypress-vs-playwright/). Fix: R3. The same issue appears outside group a: the TestCafe lead ("installs as one npm package"), TestCafe WHO IT'S FOR ("single npm package") and Puppeteer PRICING ("installs with `npm i puppeteer`"). The group b and c auditors or the lead should apply the same fix there.

## Revision instructions

- **R1 (blocking 1).** In 1.2 quick picks, change the Katalon why line to: `Record-and-playback tests in a free desktop edition.` (52 characters). Source: katalon.com/pricing, Free column: "Author and run tests locally Record & playback authoring Local execution".
- **R2 (blocking 2).** In the Nightwatch CONS, replace bullet 1 with: `- Component tests run "a bit slower than the JSDom renderer" ([component docs](https://nightwatchjs.org/guide/component-testing/introduction.html)).` The source is the same page, "Drawbacks" section: "it's going to be a bit slower than the JSDom renderer".
- **R3 (blocking 3).**
  - FAQ "What is the best automation testing tool for beginners?": change the second sentence to `Developers can scaffold a Playwright project with one init command ([homepage](https://playwright.dev/)).`
  - Comparison table, Puppeteer row: change PRICING `Free npm package` to `Free (no paid plan)` and FREE TIER `Yes (npm package)` to `Yes (free library)`.
  - Use no other npm wording anywhere on the page. The npm registry dates may stay in research.md.
- **R4 (say it once).** Nightwatch PROS bullet 3 ("DOM snapshots let you 'inspect element' at any step") repeats the DOM-history point already made in WHY WE PICKED IT. Replace it with: `- Visual testing compares "screenshots against baselines" ([homepage](https://nightwatchjs.org/)).` Source: nightwatchjs.org, "Visual testing Compare screenshots against baselines".
- **R5 (precision).** Table, Katalon PRICING cell: "billed $1,800/yr" reads as a plan total, but the price is per seat. Change it to `Professional $1,800/seat/yr (about $150/mo), first 5 seats`. Source: katalon.com/pricing: "$1,800 / seat / year", "For your first 5 seats", "≈ $150 / seat / month".
- **R6 (trust, recommended).** The rubric-fit caveat ("Katalon Studio's mobile, API and desktop coverage and Puppeteer's wider scripting use earn nothing on it") sits only in the unrendered HOW WE EVALUATED block, so readers never see it. Put one short clause where readers will see it, for example at the end of Katalon's WHY WE PICKED IT (group b): `The ranking criteria don't credit its mobile, API or desktop testing.`
- **Build notes for the lead (not draft edits):**
  - `build-tools-page.mjs` still renders score pills, the score breakdown, and a "How we score" line with weights built from `method.rubric`. The draft feeds it a HOW WE EVALUATED block. Build from a copy of the /ai-tools/ folder as page-structures section 1 says. Then confirm the built page has no score, weights, "How we evaluated" section or "Editorial scores" text.
  - The CTA `[LINK PENDING]` still needs the submit URL.

## Needs human input
(None of these block a REVISE verdict.)
- **npm and programming-language names (excluded-vendor scope).** Should npm be added to the runtimes/OS exception as a plain technical fact? Until the user decides, R3 removes it.
  - Java (Oracle is listed) already appears on two pages that passed audit, so I left it.
  - Kotlin, in the Selenium card (group b), was created by JetBrains, which is listed. Under the "when unsure, leave it out" rule I recommend dropping it there. That doesn't change the score: 5 languages still earn "4+ = 2".
- **Rubric clarification, `cypress-vs-playwright` (non-blocking).** The #4/#5 order (TestCafe 6.85 vs Selenium 6.7) depends on two readings that each move Selenium up:
  - (a) Does a self-run Selenium Grid standalone count as "parallel workers on one machine with no service"? Crediting it would add 0.6.
  - (b) Does a docs pointer count as "documented mobile device emulation"? Selenium's CDP page says "Chrome provides a great API for setting Mobile Emulation in the Options classes" and links out to ChromeDriver without documenting it. Crediting it would add 0.2.
  - I ruled no on both (see Rulings), so the page order stands. A one-line note in rubrics.md would settle it for future pages.
- Image markers (Playwright and Nightwatch logos, Cypress screenshot) are asset tasks for capture or the lead. They are not test, score or author inputs.

## Rulings on the writer's rubric-fit questions
1. **Katalon Studio's low-code fit:** accepted. The approved rubric is applied as written, and R6 makes the caveat visible to readers.
2. **Puppeteer as a library:** accepted. Puppeteer gets 0 for workers and split. The card says why.
3. **"Failure replay or trace viewer":** accepted as step-level replay or trace. That credits Playwright Trace Viewer, Cypress Test Replay (included in free Starter, per the pricing page) and Nightwatch DOM history (a DOM snapshot "after every step" with inspect element, via `--trace`). It excludes screenshots and video. This was applied evenly to all 7.
4. **Safari counted as WebKit:** accepted. This was applied evenly to Nightwatch, TestCafe, Selenium and Katalon. Cypress gets 1.5 (experimental WebKit) and Puppeteer gets 0.
5. **Recorders:** accepted.
   - docs.cypress.io/app/guides/chrome-recorder returns 404 today, so Cypress Studio (beta) stays at 1.5.
   - Nightwatch has its own Chrome DevTools Recorder guide, so it gets GA 3.
   - cy.prompt "moves to beta" (15.13.0), so it gets 1.
6. **Selenium Grid one-machine:** 0 accepted. Selenium, like Puppeteer, is a library: its parallel workers come from the language test runner. Grid earns the multi-machine 3.
7. **Selenium device emulation:** 0 accepted. Its docs only point to ChromeDriver's API.
8. **Playwright 9.4 vs 9.7:** resolved. The review now reads 9.7.

**Ranking check:**
- Sheet math matches across all 7 tools.
- Nightwatch over Cypress (+0.6) and Cypress over TestCafe (+0.75) hold under any plausible re-reading: I tested an extra Nightwatch AI or Docker credit and a Cypress Chrome Recorder or GA AI credit.
- The only sensitive gap is #4 vs #5 (above).

## Claim table (non-VERIFIED rows only)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| A9 | Katalon quick pick: "Record, replay and AI help in a free desktop edition." | CONTRADICTED | https://katalon.com/pricing ; https://docs.katalon.com/katalon-studio/studioassist/studioassist-overview | n/a | R1 |
| N14 | Nightwatch con: "[Component testing] needs 'projects that are using Vite.'" | CONTRADICTED | https://nightwatchjs.org/guide/component-testing/testing-angular-components.html | n/a | R2 |
| A4 | "Playwright is the best automation testing tool for most web teams" | OPINION | rubric in research.md | n/a | Keep: the method is stated in How we rank |
| A6-A7 | Quick-pick tags BEST WEB + MOBILE / BEST LOW-CODE | OPINION | documented capabilities | n/a | Keep |
| N12 | Nightwatch "No-code automation using Chrome recorder" | MARKETING_CLAIM | https://nightwatchjs.org/ | n/a | Keep: attributed ("lists ... as a capability"), and a docs guide exists |

Spot results:
- Cypress pricing on cypress.io/pricing: Starter "500 test results / month" with Parallelization and Test Replay; Team "Starting at $67 / month", "Billed annually at $799"; "Team Authentication (SSO)" on Business. All OK.
- Playwright 1.65.2 is the npm latest (Dec 1). The release notes say "Version 1.65 ... The test runner now runs under Bun." OK.
- Test Agents carry no beta or experimental label. OK.
- Nightwatch 3.16.0 (May 25, 2026), MIT, `--trace`. OK.
- Cypress CT table lists React, Angular, Vue and Svelte. OK.
- The four price-placeholder flags are code samples (`${{ matrix.shardIndex }}`, `{{ count }}`, `// NaN`, `{{password}}`). Confirmed.

## Audit results
- 3 Sources ✓ Tier-1 vendor docs and pricing throughout, all fetched today.
- 4 Product claims ✗ Katalon free-edition AI (R1).
- 5 Competitor claims ✗ Nightwatch CT/Vite (R2). Everything else in group a is accurate and scoped.
- 6 Technical ✓
- 7 Currency ✓ Versions and prices are current today.
- 8 E-E-A-T ⚠ 7.5. Docs-only method is disclosed honestly. Trust is held back by the two contradictions.
- 9 Intent ✓ Commercial investigation: early answer, table, pros and cons, prices. Scope (web UI only) is stated in the dek.
- 10 SEO ✓ Title, H1, slug, meta (no score) and keyword-led H2s all fine. Internal links /playwright-review/, /cypress-vs-playwright/ and /browserstack-alternatives/ are all live. No placeholder links.
- 11 AEO ✓ The short answer names the #1 and gives two "Pick X if" lines. FAQ answers open direct.
- 12 GEO ✓ Dated, attributed, standalone statements.
- 13 Entities ✓ Consistent. Kotlin and npm noted above.
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ⚠ Nightwatch DOM history appears twice (R4). The FAQ on paid parallel overlaps the Cypress and Katalon cards, but it adds the cross-tool answer, so it's acceptable.
- 18 Listicle and structure ✓ with notes:
  - Section order follows section 1. The HOW WE EVALUATED block is unrendered (build note).
  - 7 tools. No reader-facing score: lead-line scores, SCORE BREAKDOWN and the SCORE (INTERNAL) column are internal per 1.4.
  - No test claims.
  - Excluded vendors: only npm (R3).
- 19 Intro ✓ Dek within scope.
- 20 Conclusion ✓ None, and none needed.
- 21 FAQ ✓ 5 questions, all relevant.
- 22 Links ✓ 0 broken. Anchors over 3 words are converted to citations by cite-cards-page.mjs.

## Previous instructions check
N/A (cycle 1).

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
