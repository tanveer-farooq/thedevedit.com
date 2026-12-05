VERDICT: REVISE
CYCLE: 1 (group b: #4 TestCafe, #5 Selenium)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 8, Trust 6). Rises to about 8.5 once R1 and R2 are done.
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 34 (VERIFIED 33, NEEDS_SOURCE 0, OUTDATED 1, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0). One VERIFIED claim (C14) is literally true but leaves out a key fact (R2).

Scope: TestCafe and Selenium review blocks, their table rows, score-sheet rows 4 and 5 and rubric fit notes in research.md, the TestCafe absence row, and the FAQ mention of both tools. Evidence comes from cache pages fetched 2026-12-05 (09:32 to 10:37 UTC) plus my own fetches today: registry.npmjs.org/testcafe, the selenium-ide README on the trunk branch, and selenium.dev/selenium-ide/docs pages.

## Blocking issues

1. **Selenium › WHY WE PICKED IT**: "[Selenium IDE](https://www.selenium.dev/selenium-ide/) "records multiple locators for each element," trying the others when one fails."
   - **Problem:** the claim is OUTDATED. The cited page carries a "Copyright © 2019" footer and describes the old browser extension ("installing the extension on your browser", "Download Selenium IDE for either Chrome or Firefox").
   - **Current product:** the current IDE docs (https://www.selenium.dev/documentation/ide/, "v4.0", last modified Oct 9, 2026) describe "a standalone application" downloaded from the releases page. They do not mention locator fallback.
   - **Planned, not shipped:** the current app's README (SeleniumHQ/selenium-ide, trunk) lists selector fallback under "a draft of the general tasks ahead": "Selectors accuracy … The most likely properties will be used for the selectors, with fallback to the others." For v4, the feature is planned.
   - **Older IDE docs:** I found no fallback statement in the getting-started, commands or control-flow pages at selenium.dev/selenium-ide/docs/en/.
   - **Effect on inclusion:** this sentence is Selenium's only evidence for inclusion criterion (2) in research.md (dossier line 62). Without it, Selenium does not meet the page's own criterion (2).
   - **Fix:** see R1.

## Revision instructions

**R1 (blocking): Selenium IDE locator fallback.** In `### Selenium` › WHY WE PICKED IT, replace the whole bullet with:
`- **WHY WE PICKED IT:** It ranks #5 of 7 on our rubric. [Selenium Grid](https://www.selenium.dev/documentation/grid/) runs suites "in parallel across multiple machines" that you host.`
Then do one of the following:
- **(a)** Cite a current official selenium.dev page (the /documentation/ tree, or any page dated 2025 or later) that documents a feature on the criterion (2) list for current Selenium or IDE v4: screenshot baseline, retries or flaky handling, locator fallback, or running only changed or failed tests. Add it to research.md with a quote, rerun source-check, and put one sentence citing it in WHY WE PICKED IT.
- **(b)** If no such page exists, move Selenium to "Also considered" with this reason: "no current official doc for a criterion-2 regression feature; IDE locator fallback appears only on a 2019 page for the retired browser extension". Then promote the next eligible candidate. Option (b) also changes groups a and c: the table, jump_to_tool, the FAQ "free" answer and the item counts. The lead should re-audit those sections.

In both cases, update research.md: S12 (status: outdated, with the README evidence), dossier line 62 (drop "with multiple-locator fallback") and Gaps line 192.

**R2: TestCafe release currency.** CONS bullet "The site's [release notes](https://testcafe.io/release-notes) end at v3.7.0, from Nov 2024."
- **Problem:** the sentence is literally true but misleads by leaving out a fact. A reader concludes the project stopped shipping in 2024. That also clashes with "show a release in the last 12 months" in How we evaluated.
- **npm evidence** (registry.npmjs.org/testcafe, read today): latest is 3.7.8, published 2026-11-26T13:49Z. Patch releases 3.7.3 to 3.7.8 shipped between Dec 2025 and Nov 2026. There has been no minor release since 3.7.0 (2024-11-04).
- **Replace with:** `- No feature release since v3.7.0 (Nov 2024): [npm](https://www.npmjs.com/package/testcafe?activeTab=versions) lists patch 3.7.8 from Nov 26, 2026, but the site's [release notes](https://testcafe.io/release-notes) stop at v3.7.0.`
- **Research rows:** add a row for the npm page with a quote. If source-check can't read npmjs.com, use the registry URL as the research evidence and keep the npm link on the page. Update the `## Absence checks` row to match. My site search confirms that testcafe.io does not list 3.7.8.

**R3: Selenium Grid sizing wording.** CONS: "Grid sizing starts at "1CPU/1GB RAM per browser" on hardware you run."
- **Problem:** the source says these are defaults and "a recommendation", not a minimum: "the default values (1CPU/1GB RAM per browser) are a recommendation and they could not apply to your context" (https://www.selenium.dev/documentation/grid/getting_started/).
- **Replace with:** `- Grid's docs recommend "1CPU/1GB RAM per browser" by default, on hardware you run.`

**R4: Record two rubric calls in research.md.** Add both under "Rubric fit problems". Neither changes a score, but each was close.
- **Selenium device emulation (stays 0).** Current docs page https://www.selenium.dev/documentation/webdriver/bidi/cdp/ says "Chrome provides a great API for setting Mobile Emulation in the Options classes". The Chrome options page (https://www.selenium.dev/documentation/webdriver/browsers/chrome/) documents no mobile emulation. That is a passing mention, not documentation, so 0 stands. Nightwatch earned its 1 from a dedicated guide (N11). Note that a score of 1 would make Selenium 6.90 against TestCafe's 6.85 and swap ranks #4 and #5.
- **Selenium AI authoring (stays 0).** https://www.selenium.dev/documentation/ai_agents/ explains how to steer third-party coding agents to write Selenium code. It is not a Selenium authoring feature, so 0 stands. Playwright's 2 comes from its own Test Agents.

**R5 (optional): TestCafe table cell.** In the TestCafe row, the cell "No paid plan" under BUSINESS PLAN WITH SSO is true for the runner, but TestCafe Studio is sold per user. Consider `No SSO plan (runner free)` if the converter allows it. This is not blocking.

## Needs human input

- **Selenium's place on the list (only if R1 leads to option b):** if the user wants Selenium kept anyway, because it is a name searchers expect, the user must approve the exception. How we evaluated must then state it ("Selenium is included as the baseline WebDriver framework although its current docs list no criterion-2 feature"). The writer should not change criterion (2) to fit one tool.
- **Screenshots:** two [NEEDS HUMAN INPUT] homepage screenshots, for TestCafe and Selenium. They do not block the audit.
- **Rubric design:** no issue to raise. The approved rubric and its 2026-12-05 definitions were applied evenly to both tools.

## Claim table

Counts: 34 claims. Rows below cover only the claims that are not VERIFIED, plus C14.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C21 | Selenium IDE "records multiple locators for each element," trying the others when one fails | OUTDATED | https://www.selenium.dev/selenium-ide/ (© 2019, extension era); https://www.selenium.dev/documentation/ide/ (v4 standalone, no fallback); selenium-ide README trunk ("tasks ahead": selector fallback) | skipped | R1 |
| C14 | "The site's release notes end at v3.7.0, from Nov 2024" | VERIFIED (literal), incomplete | https://testcafe.io/release-notes; registry.npmjs.org/testcafe (3.7.8, 2026-11-26) | skipped | R2 |

Verified without change:
- **TestCafe:** DevExpress, free and open source; quarantine purpose and default threshold 3; concurrency; selector waits; Docker image; CI guides list (Azure DevOps, AppVeyor, Bitbucket, GitLab, Travis CI, BrowserStack, Sauce Labs); Studio per-user 12-month subscription; Studio maintenance mode until Dec 2027; browsers; device mode Chromium-only and predefined list; multi-window.
- **Selenium:** five core bindings; 4.54.0 (Nov 23, 2026) on all five; Grid; Manager; IDE standalone recorder; implicit wait and its default 0; driver guides; free source; Safari driver ships with the OS; Grid all-in-one; separate test runner.
- **Comparison table rows:** both match the card text.

## Audit results

3. **Source quality ✓**: tier-1 vendor docs throughout. The exception is S12, a 2019 product page (R1).
4. **Product claims ✗**: C21 is outdated (R1). Everything else matches the source's meaning, plan and scope.
5. **Competitor claims ✓**: "matches Playwright on browser coverage and price" matches the score sheet (10 and 10 for both).
6. **Technical accuracy ⚠**: the Grid sizing wording overstates the source (R3).
7. **Outdated information ✗**: the IDE fallback describes the retired extension (R1), and the TestCafe currency line leaves out 2026 releases (R2).
8. **E-E-A-T ⚠**: honest docs-only framing with no fabricated testing. Trust is held down by R1 and R2.
9. **Search intent ✓**: both cards tie the tool to regression jobs (quarantine, Grid parallelism).
10. **SEO ✓**: lint passes; anchors are descriptive.
11. **AEO ✓**: the one-line summaries answer "what is it" directly.
12. **GEO ✓**: dated version facts (4.54.0, Nov 23, 2026) and named entities.
13. **Entities ✓**: DevExpress, TestCafe Studio, Software Freedom Conservancy, Selenium Grid, IDE and Manager are named correctly.
14. **Fluff ✓**.
15. **Directness ✓**.
16. **Human writing ✓**.
17. **Repetition ✓**: implicit wait appears as a standout and again as a con, but the con adds the default-0 caveat. Acceptable.
18. **Listicle and structure ⚠**:
    - Fields, order and the internal score lines pass lint.
    - **Rubric scores:**
      - TestCafe 6.85: wait 5, Studio recorder GA 3, JS/TS 1, three engines 9 plus device mode 1, concurrency 4, Docker 3, free 10.
      - Selenium 6.70: implicit wait 5, IDE GA 3, five bindings 2, 9 browsers, Grid one-machine 0 per the "no service" definition, multi-machine self-hosted 3, docker-selenium 3, free 10.
      - Both apply the rules correctly, and replay is 0 for both per the 2026-12-05 definition.
    - **Selenium inclusion:** depends on R1.
19. **Introduction:** n/a for this group.
20. **Conclusion:** n/a.
21. **FAQ ✓**: "Playwright, Nightwatch, TestCafe and Selenium are free and open source" is verified for both tools. If R1 takes option (b), update this answer.
22. **Links ✓**: source-check shows 0 broken links and every quote OK. The /playwright-vs-selenium/ link points to a live page (lint).

## Previous instructions check

Not applicable (cycle 1).

## Proposed additions to content.md

None.

## Google crawler check

NOT RUN (no live URL provided)
