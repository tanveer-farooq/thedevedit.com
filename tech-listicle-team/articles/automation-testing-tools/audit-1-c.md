VERDICT: REVISE
CYCLE: 1 (group c: #6 Katalon Studio, #7 Puppeteer)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 7). Trust reaches 8 once R1 and R2 are applied.
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 37 (VERIFIED 36, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Scope: the review blocks for #6 and #7, their comparison-table rows, their internal rubric scores, the excluded-vendor check and the Puppeteer absence claim. Every page cited in these blocks was fetched today (cache index 2026-12-05 09:32 to 09:45 UTC). I fetched pptr.dev, Katalon's edition comparison docs, Microsoft Learn and the pptr.dev sitemap again myself.

## Blocking issues
1. **Puppeteer, CONS bullet 1:** "Drives only Chrome or Firefox, per [pptr.dev](https://pptr.dev/)." This is CONTRADICTED. "Only" is stronger than the source supports. Microsoft documents driving Edge with Puppeteer: "control Chromium-based browsers, including Microsoft Edge" (https://learn.microsoft.com/en-us/microsoft-edge/puppeteer/, updated 2026-09-02). pptr.dev says Puppeteer can control Chrome or Firefox. It never says those are the only browsers it can drive. Fix: R1.
2. **Puppeteer names npm** in the PRICING line ("installs with `npm i puppeteer`") and in table row #7 ("Free npm package", "Yes (npm package)"). npm, Inc. and the npm registry belong to GitHub, and GitHub is excluded. excluded-vendors.md also excludes "products the company makes or owns". This house ruling was already applied in devops-security-tools audit-2-integrations (R1, npm removed). The 2026-12-05 exception covers runtimes and operating systems only. npm is neither. Fix: R2.

## Revision instructions
- **R1 (blocking), Puppeteer CONS bullet 1.** Replace the line with:
  `- Official support covers "both Chrome and Firefox" ([FAQ](https://pptr.dev/faq)); Safari and WebKit aren't on that list.`
  Source: pptr.dev/faq, which says "From Puppeteer v23.0.0 onwards Puppeteer provides support for both Chrome and Firefox." Add the quote to research.md as U11.
- **R2 (blocking), remove npm from Puppeteer.**
  - PRICING line: `- **PRICING:** As of Dec 2026, Puppeteer installs with one package command ([install guide](https://pptr.dev/guides/installation)), and we found no paid plan or price on pptr.dev.`
  - Table row #7: set PRICING to `No price on pptr.dev` and FREE TIER to `Yes (free install)`.
  - research.md: update the claim text in the `## Absence checks` row to match the new sentence. Add `npm | GitHub | Yes | Not named` to the excluded-vendor table.
  - **Same problem outside group c:** the lead should send these to the right auditors. They are the TestCafe lede (line 219, "one npm package"), the TestCafe WHO IT'S FOR (line 226, "single npm package") and the FAQ (line 345, `npm init playwright@latest`).
- **R3, Katalon PROS bullet 2.** Change it to `- On paid plans, AI self-healing "retries alternative locators automatically when the UI changes."` On https://katalon.com/pricing, the "AI self-healing" row reads Free "Not included", Professional "Included" and Enterprise "Included". The block already says "paid plans" for AI agents, so the two bullets should match.
- **R4 (optional), Katalon PROS bullet 1.** Katalon's own pages disagree. The pricing page marks "Desktop testing Windows desktop applications" as "Not included" on Free. The product page FAQ says "Studio Free covers web, mobile, API, and desktop authoring". The current bullet makes no claim about plans, so it is accurate. If you add a qualifier, cite the pricing page: "Windows desktop testing is listed for paid plans."
- **R5, research.md score sheet only (nothing changes on the page).**
  - Katalon Stability: record the free features that were considered and why each earns 0. "Time Capsule (free per the edition comparison docs) is a single HTML snapshot of the app's state at failure, not a step-by-step replay: 0. Screenshots and GUI-browser videos (free) are not counted, as for TestCafe and Selenium (fit note 3)."
  - Puppeteer Authoring, row U7: note that Chrome's Recorder tutorial still carries "Note: This is a preview feature in Chrome 97". This is treated as historical. The current Recorder reference page has no preview or beta label, so GA 3 stands. At beta (1.5), Puppeteer would total 5.35 and stay #7.

## Needs human input
- **Interpretation of the "failure replay" rule (rubrics.md cypress-vs-playwright, Stability).** Katalon Studio Free includes Time Capsule ("an HTML snapshot that restores the state of application under test when the test fails") and failure screenshots and videos for GUI browsers (https://docs.katalon.com/katalon-studio/katalon-studio-enterprise-and-katalon-runtime-engine-license/katalon-studio-vs-katalon-studio-enterprise-features, updated Nov 2026).
  - The writer's reading in research.md fit note 3 is a step-by-step replay of the failed run. That reading is the closer literal match, and it is applied the same way to every tool. I accept it, so this does not block the article.
  - The ranking depends on it. If snapshots or videos count, Katalon gains 5 Stability points: 6.15 becomes 7.65, which moves it to #3 above Cypress (7.6). TestCafe and Selenium would also move.
  - Please add a one-line definition of "failure replay" to rubrics.md so future pages don't reopen the question.
- Image markers in these blocks (not testing claims): the Katalon Studio product page screenshot and the Puppeteer logo.

## Claim table
Rows only for claims that are not VERIFIED:

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C33 | "Drives only Chrome or Firefox, per pptr.dev." | CONTRADICTED | https://learn.microsoft.com/en-us/microsoft-edge/puppeteer/ ; https://pptr.dev/faq | skipped | R1 |

Verified claims whose wording needs a fix:
- C29 and C36 (the Puppeteer PRICING line and table row) are factually right but fail the excluded-vendor check because they name npm: R2.
- C13 (Katalon self-healing) is verified, but the block doesn't say it is paid-only: R3.

## Audit results
- 3 Source quality ✓ All sources are tier 1 (pptr.dev, katalon.com/pricing, docs.katalon.com) plus Google's own Chrome docs for the Recorder.
- 4 Product claims ⚠ Katalon: the self-healing plan is unstated (R3); the vendor contradicts itself on Free desktop testing (R4, optional).
- 5 Competitor claims ✗ Puppeteer's "only Chrome or Firefox" is contradicted (R1).
- 6 Technical accuracy ✓ CDP and WebDriver BiDi, locator auto-wait, page.emulate, KDI and Runtime Engine are described correctly.
- 7 Currency ✓ Puppeteer 26.0.0 and Katalon Studio 11.7 are the current versions. Prices were checked today.
- 8 E-E-A-T ⚠ No hands-on claims and sourcing is transparent. Trust is held back by C33.
- 9 Search intent ✓ The "Who it's for" lines and the rubric-fit caveat tell readers when the rank understates fit.
- 10 SEO ✓ Within scope.
- 11 AEO ✓ The lede sentences work as standalone definitions.
- 12 GEO ✓ Dated pricing, named entities and quotable sentences.
- 13 Entities ✓ "Katalon Runtime Engine", "Chrome for Testing", "WebDriver BiDi" and "Chrome Browser Automation team" match vendor usage.
- 14 to 16 Fluff, directness, human writing ✓ No filler or banned phrasing in either block.
- 17 Repetition ✓ The Puppeteer cons repeat no points from the pros or the rank line.
- 18 Listicle, structure and rubric ✓ Fields are in order and lint passes.
  - Rubric rulings, as the lead asked:
    - Katalon's mobile, API and desktop coverage earns no credit. That is correct: Browser coverage counts only Chromium, Firefox, WebKit and "documented mobile device emulation", and native app testing is not emulation. Katalon docs show no mobile emulation; it appears only on forum.katalon.com, which is not vendor documentation.
    - Puppeteer's runner credit of 0 is correct. "Parallel workers" and "multi-machine split" are runner features. The pptr.dev FAQ says orchestration "is beyond Puppeteer's scope".
  - Score math checked:
    - Katalon: 5/6/9/7/4 gives 6.15, shown as 6.2.
    - Puppeteer: 5/4/7/3/10 gives 5.65, shown as 5.7.
    - #6 and #7 sit below Selenium (6.7), so the order is right.
  - No score appears in reader-facing text in these blocks. The lead-line "6.2 /10" and "5.7 /10" and the SCORE (INTERNAL) column are internal, and the build must strip them, as research.md says.
- 19 to 21 Intro, conclusion, FAQ: outside group c, except the npm item passed on to the lead in R2.
- 22 Links ✓ All 16 links in the blocks return 200 with no redirects. Each quote appears on its cited page and is used with the meaning, plan and scope of the source.
- Absence check ✓ Puppeteer "no paid plan or price on pptr.dev" holds.
  - I grepped all 14 cached pptr.dev pages (fetched today).
  - I filtered the live pptr.dev sitemap (1,515 URLs) for price, licence, paid, plan, enterprise and commercial, with no matches.
  - A site:pptr.dev web search returned only third-party pages.
  - The pptr.dev homepage fetched today has no price or licence text, only "Copyright © 2026 Google, Inc."
- Excluded vendors ✗ npm (GitHub) appears in the Puppeteer PRICING line and table row (R2). Everything else is clear:
  - Katalon names GitLab, Bitbucket, Azure, Jira, Slack and TestLink. GitHub, Jenkins, TestRail, qTest and Rally were correctly left out.
  - Puppeteer names Angular, Jasmine and Docker. Jest and Mocha (OpenJS) and the GitHub Container Registry were correctly left out.

## Previous instructions check
Not applicable (cycle 1).

## Proposed additions to content.md
- "npm package" or `npm i ...` → "JavaScript package" or a link to the vendor's install guide. npm belongs to GitHub, which is excluded. Add npm to the excluded-vendors notes, since it keeps coming back.

## Google crawler check
NOT RUN (no live URL provided)
