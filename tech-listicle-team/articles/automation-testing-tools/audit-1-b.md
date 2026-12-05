VERDICT: REVISE
CYCLE: 1 (group b: #4 TestCafe, #5 Selenium)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8). Experience is low because the evaluation is docs-only, and the page says so. That is disclosed, not fabricated. Trust stays at 8 only once B1 to B3 are fixed.
GEMINI LAYER: SKIPPED (queue.md: quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 38 (VERIFIED 35, NEEDS_SOURCE 2, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Every page below was fetched 2026-12-05 (cache index shows 09:32 to 09:45 UTC), or fetched by me today where marked.

## Blocking issues

1. **Excluded vendor: npm (owned by GitHub).** TestCafe card line: "installs as one npm package". WHO IT'S FOR: "from a single npm package". npm, Inc. and the npm registry belong to GitHub. GitHub is excluded, and the only exception is Copilot. The 2026-12-05 ruling covers runtimes and operating systems, not package managers. The earlier audit devops-security-tools/audit-2-integrations.md already ruled npm excluded. Fix: R1. Also for the lead: npm appears outside my group too, at draft lines 100, 327 and 345 (Puppeteer row, Puppeteer PRICING, FAQ).
2. **Kotlin (made by JetBrains, which is excluded) and an inaccurate binding list.** Selenium WHY WE PICKED IT: "docs examples in Java, Python, C#, Ruby, JavaScript and Kotlin". Selenium's core bindings are five: "these are the core ones that are supported by the main project … .NET/C# … Ruby … Java … Python … JavaScript" (https://www.selenium.dev/downloads/). Kotlin appears only as a docs example tab. excluded-vendors.md says: "When unsure whether a product belongs to a listed company, leave it out." Fix: R2. The rubric score does not change, because 5 languages still meets "4+ = 2".
3. **CONTRADICTED: Grid sizing.** Selenium CONS: Grid sizing starts at "1CPU/1GB RAM per browser". The Grid guide says the opposite of a floor: "the default values (1CPU/1GB RAM per browser) are a recommendation and they could not apply to your context" (https://www.selenium.dev/documentation/grid/getting_started/). Fix: R3.

## Revision instructions

- **R1 (TestCafe card + WHO IT'S FOR).**
  - Replace the card line with: "TestCafe is DevExpress's free, open-source end-to-end framework for web apps. It installs as a single package and works with common browsers out of the box."
    - Source: the testcafe.io homepage says "Works with common browsers out of the box."
  - Replace the WHO IT'S FOR line with: "JavaScript and TypeScript teams that want built-in waits and concurrent runs from a single package install."
- **R2 (Selenium WHY WE PICKED IT, first sentence).** Replace with: "It ranks #5 of 7 on our rubric and offers the widest language choice here: the [downloads page](https://www.selenium.dev/downloads/) lists core bindings for Java, Python, C#, Ruby and JavaScript."
  - Update the research.md S8 row to the downloads-page quote: "these are the core ones that are supported by the main project".
  - In the score sheet, change "6 languages" to "5 core bindings".
- **R3 (Selenium CONS, 2nd bullet).** Replace with: "Grid's docs give "1CPU/1GB RAM per browser" as a default sizing reference ([Grid guide](https://www.selenium.dev/documentation/grid/getting_started/))."
- **R4 (TestCafe PRICING; claim NEEDS_SOURCE).** The homepage says "Free and open-source test runner. Powerful desktop app." It does not say the app is paid, so the current citation does not support "paid".
  - Replace the line with: "As of Dec 2026, TestCafe's [FAQ](https://testcafe.io/documentation/402636/faq/general-info) says "TestCafe is free and open-source." The separate TestCafe Studio desktop app needs a 12-month subscription "for each user/tester", per [DevExpress](https://www.devexpress.com/products/testcafestudio/)."
  - Both quotes are verbatim. I fetched the FAQ URL today (HTTP 200).
  - Add it to research.md as a new T-row so source-check covers it.
- **R5 (Selenium INTEGRATIONS; claim NEEDS_SOURCE).** "plus Grid images for Docker, per the browser docs": the browser docs page has no Docker content. Docker is already covered in STANDOUT FEATURES, so delete the clause.
  - The line becomes: "Integrations include drivers for Chrome, Edge, Firefox, Safari and Internet Explorer, per the [browser docs](https://www.selenium.dev/documentation/webdriver/browsers/)."
  - The line still names 5 items, which meets the 4-item floor.
- **R6 (research.md score sheet, Selenium Authoring note; no score change).** Add: "Selenium docs' AI Agents page (https://www.selenium.dev/documentation/ai_agents/) covers third-party coding agents and community MCP servers, 'third-party projects rather than part of the Selenium project'. No Selenium AI authoring feature, so 0."
  - This records why the 0 stands for a reader who finds that page.

## Rulings

- **TestCafe licensing (writer's reading confirmed).** The "you must purchase a 12 month subscription" FAQ sits on the TestCafe Studio product page and licenses "our testing products" per user/tester. TestCafe's own FAQ (fetched today) answers "Can I use TestCafe for free? Yes!" and says "TestCafe is free and open-source", and the npm registry lists testcafe 3.7.8 as MIT. So the free runner reading is correct, and Price at scale 10 stands.
- **Selenium one-machine parallel = 0 (writer upheld, on two grounds).**
  - (a) Selenium documents no test workers of its own. Grid "allows the execution of WebDriver scripts on remote machines by routing commands sent by the client to remote browser instances", so test-level parallelism comes from the language's test runner. That is the same reason Puppeteer gets 0 ("library: no workers").
  - (b) Even on one machine, Grid Standalone is the Selenium Server, "needed in order to run Remote Selenium WebDriver (Grid)". That is a service you run.
  - Multi-machine 3: the Grid docs say "run tests in parallel across multiple machines", self-hosted. Docker 3: the official downloads page links the docker-selenium repository. Both stand.
  - CI fit 6 confirmed.
- **Selenium device emulation = 0 confirmed.** The current docs offer only BiDi `setViewport` (width, height, device pixel ratio), which is viewport sizing, not device emulation. That matches Cypress's "viewport presets are not device emulation 0". The "Emulations" page is Selenium 2 legacy.
- **Selenium stability 5 confirmed.** The rule reads "documented auto-wait". The docs say "Selenium has a built-in way to automatically wait for elements called an implicit wait". It is off by default, which the page discloses as a Con.
- **Selenium IDE = GA 3 confirmed.** The docs (modified Oct 9, 2026) call it "a standalone application" with no beta label.
- **TestCafe recorder = GA 3 confirmed.** The Studio Visual Test Recorder is in maintenance mode, which is not beta. TestCafe's documented Chrome Recorder replay would also earn the credit, the same way Puppeteer and Nightwatch earn it.
- **No replay/trace credit for TestCafe or Selenium confirmed.** TestCafe offers videos and screenshots only, and the writer's note 3 applies evenly.
- **Safari counted as WebKit confirmed.** It is applied the same way to both tools.
- **Math (lint verified, not recomputed):** TestCafe 6.85 and Selenium 6.70, so #4 and #5 are in the right order.
- **Excluded vendors otherwise clean.** DevExpress and the Software Freedom Conservancy are not listed. Azure DevOps, Bitbucket, GitLab, AppVeyor, Travis CI, BrowserStack, Sauce Labs, Docker, Edge and IE are fine. Java is accepted on house precedent (passed /playwright-review/ and /cypress-vs-playwright/). No GitHub, LambdaTest, CircleCI or TeamCity names appear in my blocks.

## Needs human input

1. **Package-manager and language names (non-blocking once R1 and R2 are applied).** Please confirm whether the 2026-12-05 runtime ruling also covers npm (GitHub-owned) and language names such as Kotlin (JetBrains) or Java (Oracle) as plain technical facts. If yes, R1 and R2's exclusion grounds fall away, though R2's accuracy fix still applies. Until then I follow the earlier npm ruling and the "when unsure, leave it out" rule.
2. **Rubric wording, optional.** The CI fit clause "Parallel workers on one machine with no service" does not say whether a self-hosted server such as Selenium Grid counts as a "service". The multi-machine clause says "hosted service". I ruled 0 on the grounds above. If the user meant "no hosted service", Selenium rises to 7.3 and ranks #4 above TestCafe (6.85). A one-word amendment to rubrics.md would settle it for every future page.
3. Screenshots for TestCafe and Selenium are still `[NEEDS HUMAN INPUT]`. This is already tracked.

## Claim table

Counts: 38 claims across both blocks, both table rows and both score-sheet rows. Only rows that are not VERIFIED are shown.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C14 | "the TestCafe homepage offers … the separate, paid TestCafe Studio desktop app" | NEEDS_SOURCE | https://testcafe.io/ (no "paid"); https://www.devexpress.com/products/testcafestudio/ ("12 month subscription … for each user/tester") | skipped | R4 |
| C30 | "plus Grid images for Docker, per the browser docs" | NEEDS_SOURCE | https://www.selenium.dev/documentation/webdriver/browsers/ (no Docker) | skipped | R5 |
| C36 | Grid sizing starts at "1CPU/1GB RAM per browser" | CONTRADICTED | https://www.selenium.dev/documentation/grid/getting_started/ ("a recommendation and they could not apply to your context") | skipped | R3 |

Rows that are verified but must still change: C2 (npm, exclusion, R1) and C25 (Kotlin, exclusion and accuracy, R2).

## Audit results

3. Sources ✓: all primary (testcafe.io, devexpress.com, selenium.dev). Two attribution slips (R4, R5).
4. Product claims ⚠: R3 overstated; the rest match the docs, including Studio maintenance until Dec 2027, concurrency, Chromium-only device mode and "limited" Chrome replay.
5. Competitor claims ✓: "ties Playwright on browser coverage" holds on the rubric (both 10).
6. Technical accuracy ⚠: the Kotlin "binding" listing (R2); everything else is correct.
7. Outdated ✓: TestCafe 3.7.8 (Nov 26) and selenium-webdriver 4.54.0 (Nov 23) on npm today; the IDE docs were updated Oct 2026.
8. E-E-A-T ✓: 8 once fixed. No hands-on or testing claims in either block.
9. Search intent ✓: both blocks say who the tool is for and why it is ranked where it is.
10. SEO ✓: within the blocks.
11. AEO ✓: the card lines answer "what is it" directly.
12. GEO ✓: quotes are attributed and dated "As of Dec 2026".
13. Entities ✓: DevExpress, TestCafe Studio, Selenium Grid, Selenium IDE and Selenium Manager are named consistently.
14. Fluff ✓
15. Directness ✓
16. Human writing ✓
17. Repetition ⚠: Selenium Grid appears 5 times in one block. R5 removes one.
18. Listicle/structure ✓: fields are in order and both table rows match the cards.
    - Score check ⚠: the lead-line scores "6.9 /10" and "6.7 /10" and the SCORE BREAKDOWN lines are internal by design (lint passes, draft comment). research.md says the build scripts still render score pills. The lead must confirm in regression that the final HTML for #4 and #5 shows no score.
19 to 22. Intro, conclusion, FAQ, links: n/a for this group. All of my links return 200 per source-check.

## Previous instructions check
n/a (cycle 1)

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
