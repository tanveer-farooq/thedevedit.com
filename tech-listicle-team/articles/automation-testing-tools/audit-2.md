VERDICT: PASS
CYCLE: 2 (delta; whole page: tools #1-#7 and all page sections)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 9). Experience is 6 because the page is docs-only, and it says so plainly ("We did not install, run or benchmark any tool"). Nothing is fabricated.
GEMINI LAYER: SKIPPED (queue.md: quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 148 (VERIFIED 144, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 3, MARKETING_CLAIM 1)

Scope:
- Every line in diff-2.txt, the new and updated research rows (S8, T14, N11, N12, U11, T10, K4, notes 9-12, the npm and Kotlin rows in the excluded-vendor table), every cycle-1 R-instruction and the ranking under the two new rubric definitions.
- Unchanged sentences keep their VERIFIED status from cycle 1. That audit ran today against pages fetched today, 09:32-10:09 UTC per cache/index.json.
- I re-checked every changed line against those same cached pages.

## Blocking issues
None.

## Revision instructions
None required. One optional precision edit; it does not affect the verdict.
- **R1 (optional), TestCafe PRICING, sentence 2.** The DevExpress licensing FAQ says the per-user subscription applies to "for profit" or "commercial" use: "If you are using TestCafe to test "for profit" or "commercial" websites or applications, you must purchase a 12 month subscription ... for each user/tester". The draft leaves out that condition.
  - Optional replacement: `The separate TestCafe Studio desktop app needs a 12-month subscription for commercial use, "for each user/tester", per [DevExpress](https://www.devexpress.com/products/testcafestudio/).`
  - Source: https://www.devexpress.com/products/testcafestudio/ (cached today).
  - As written, the sentence is accurate for this page's audience: teams choosing tools for work.
  - If the edit is applied, it is claim-bearing, so log it in format-log.md for the regression audit.

## Needs human input
Nothing blocks the verdict. These are asset or setup tasks, not test, score or author inputs:
- 7 image markers (`[NEEDS HUMAN INPUT]`): 3 logos and 4 screenshots.
- The CTA `[LINK PENDING: submit page]`. Lint confirms the sentence is left off the page until the URL is set.
- **Note for the lead on wording.** Your brief paraphrased ruling 2 as "'no service' includes a self-hosted server such as Selenium Grid". rubrics.md states it unambiguously: "no service of any kind, including a server you host yourself (for example Selenium Grid)".
  - So Grid counts as a service, and Selenium earns 0 for "parallel workers on one machine with no service".
  - research.md note 6 applies it the same way, so Selenium stays at #5. I audited against the rubrics.md text.

## Rulings
1. **Skipped npm instructions (a R3, b R1, c R2): acceptable under user ruling 1** (excluded-vendors.md, 2026-12-05). npm appears 5 times:
   - the Puppeteer table row
   - the TestCafe lede
   - TestCafe WHO IT'S FOR
   - Puppeteer PRICING
   - the FAQ

   Every mention is a plain install or package fact, not a list item. A grep of draft.md for link targets containing npmjs or github returns nothing. research.md now lists npm in the excluded-vendor table with the condition.
   - b R1's accuracy part is still covered: the card's "runs in common browsers" matches the testcafe.io homepage, "Works with common browsers out of the box", and "one npm package" matches "Just one npm package." (T2).
2. **Kotlin:** removed from the Selenium language list for accuracy (b R2). Java stays under ruling 1.
3. **c R4 skipped (optional Katalon desktop qualifier): acceptable.** "Covers web, mobile, API and Windows desktop tests in one IDE" says nothing about plans, and the product itself does cover all four.
   - Katalon's own pages disagree on whether Free includes desktop testing. The pricing table marks "Desktop testing ... Not included" for Free, while the product FAQ says Free covers desktop authoring.
   - The page never says desktop testing is free. The free-edition claims on the page (quick pick, FAQ) name only record-and-playback and local runs, which the Free column lists word for word ("Record & playback authoring Local execution").
4. **Failure replay (user ruling 3), applied evenly.** The definition is "each command or action with its DOM or page state".
   - Credited:
     - Playwright: Trace Viewer.
     - Cypress: Test Replay, free on Starter.
     - Nightwatch: DOM history. The page says "captures HTML DOM snapshots after every step ... You can even inspect element when a particular step was executed" (https://nightwatchjs.org/guide/reporters/dom-history.html, cached today). That is per-step state, not a single snapshot.
   - Scored 0: TestCafe, Selenium, Katalon (Time Capsule is one snapshot at failure; note 10) and Puppeteer.
5. **"No service" (user ruling 2), applied evenly.**
   - Selenium gets 0 for one-machine parallel because Grid is a self-hosted service. It keeps 3 for the multi-machine split, because a self-hosted Grid is not vendor-hosted.
   - Cypress gets 2 for multi-machine with a free hosted account.
   - TestCafe (concurrency), Nightwatch (child-process workers), Playwright (workers) and Katalon (local parallel suites, licence-gated) earn 4 with no service.
   - Puppeteer gets 0, because it is a library.
6. **Rank order.** The internal totals are 9.7 > 8.2 > 7.6 > 6.85 > 6.70 > 6.15 > 5.65, which matches cards #1-#7, the table and the jump list. Lint's rubric math passes. Neither ruling changes a score. Ruling 2 settles the only gap that was close (#4 TestCafe vs #5 Selenium) in favour of the current order.

## Claim table
Counts: 148. Cycle 1 had 147 (a 72, b 38, c 37). This cycle removes 1 (the Selenium "Grid images for Docker" clause) and adds 2: the Katalon rubric caveat, and TestCafe PRICING now split into a FAQ claim and a Studio claim. The Nightwatch PROS bullet was replaced one for one. Only rows that are not VERIFIED are shown below. Every claim that was CONTRADICTED or NEEDS_SOURCE in cycle 1 is now VERIFIED:

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| A4 | "Playwright is the best automation testing tool for most web teams" | OPINION | rubric (research.md); How we rank | n/a | Keep: method stated |
| A6-A7 | Quick-pick tags BEST WEB + MOBILE / BEST LOW-CODE | OPINION | documented capabilities | n/a | Keep |
| N12 (cycle 1) | Nightwatch "No-code automation using Chrome recorder" | MARKETING_CLAIM | https://nightwatchjs.org/ | n/a | Keep: attributed as a homepage capability |

Re-verified changed lines (all against cached pages fetched 2026-12-05):

| Line | Quote on page | Source | Result |
|---|---|---|---|
| Quick pick Katalon | "Record-and-playback tests in a free desktop edition." | katalon.com/pricing: Free "Record & playback authoring Local execution" | OK (fixes A9) |
| Table Katalon | "Professional $1,800/seat/yr (about $150/mo), first 5 seats" | "$1,800 / seat / year ... For your first 5 seats ... ≈ $150 / seat / month" | OK |
| Nightwatch PRO 3 | "screenshots against baselines" | nightwatchjs.org: "Visual testing Compare screenshots against baselines" | OK |
| Nightwatch CON 1 | "a bit slower than the JSDom renderer" | CT intro, Drawbacks: "it's going to be a bit slower than the JSDom renderer" | OK (fixes N14) |
| TestCafe PRICING | "TestCafe is free and open-source." | testcafe.io FAQ (T14), verbatim | OK |
| TestCafe PRICING | 12-month subscription "for each user/tester" | devexpress.com/products/testcafestudio/ (T10) | OK; optional R1 |
| Selenium WHY | core bindings Java, Python, C#, Ruby, JavaScript | selenium.dev/downloads: "these are the core ones ... .NET/C# ... Ruby ... Java ... Python ... JavaScript" | OK |
| Selenium INTEGRATIONS | five drivers, Docker clause removed | browser docs | OK (fixes C30) |
| Selenium CON 2 | Grid docs suggest "1CPU/1GB RAM per browser" as default sizing | Grid guide: "default values (1CPU/1GB RAM per browser) are a recommendation" | OK (fixes C36) |
| Katalon WHY | "ranking criteria don't credit its mobile, API or desktop testing" | rubrics.md criteria | OK |
| Katalon PRO 2 | "Paid AI self-healing ..." | pricing: "AI self-healing ... Not included Included Included" | OK |
| Puppeteer CON 1 | support covers "both Chrome and Firefox" ... not Safari | pptr.dev/faq (U11): "From Puppeteer v23.0.0 onwards Puppeteer provides support for both Chrome and Firefox." | OK (fixes C33); no "only" claim remains |

## Audit results
- 3 Sources ✓ Tier-1 vendor pages, all fetched today. source-check: 72 URLs, 0 broken, 0 redirects. 83/83 research quotes OK and 68/68 draft quotes OK. The 4 placeholder flags are code samples (confirmed in cycle 1).
- 4 Product claims ✓ The Katalon plan scoping is fixed (quick pick, self-healing, table cell). The TestCafe licence is now sourced.
- 5 Competitor claims ✓ Puppeteer "only" removed. Nightwatch Vite claim removed.
- 6 Technical ✓
- 7 Currency ✓ Prices and versions are dated Dec 5, 2026.
- 8 E-E-A-T ✓ 8/10. Docs-only method disclosed. No hands-on, test-result or "we tested" claims: line 68 explicitly denies testing, and lint's testing-claims check passes.
- 9 Intent ✓ Commercial investigation: answer first, table, per-tool fit lines.
- 10 SEO ✓ Title, H1, slug and meta unchanged and fine. The meta has no score. The internal links /playwright-review/, /cypress-vs-playwright/ and /browserstack-alternatives/ go to live pages.
- 11 AEO ✓
- 12 GEO ✓
- 13 Entities ✓ Kotlin removed. Names consistent.
- 14-16 Fluff, directness, human writing ✓ The new lines are plain.
- 17 Repetition ✓ The duplicated Nightwatch DOM-history point is gone.
- 18 Listicle and structure ✓
  - 7 tools, with the order matching the rubric (Rulings 4-6).
  - No reader-facing score. The visible text (dek, short answer, quick picks, How we rank, cards, FAQ, meta) carries no score.
  - The SCORE (INTERNAL) column, the lead-line "x /10", the SCORE BREAKDOWN lines and the HOW WE EVALUATED block are internal and dropped by build-cards-page.mjs, per the lead.
  - The Katalon rubric-fit caveat is now visible to readers (a R6). Puppeteer's caveat is visible in its WHY line.
- 19 Intro ✓
- 20 Conclusion ✓ None, and none needed.
- 21 FAQ ✓ 5 relevant questions. The npm command is allowed (Ruling 1).
- 22 Links ✓ No links to npmjs.com or github.com.
- Absence check (Puppeteer "no paid plan or price on pptr.dev") ✓. I ran it again myself:
  - All 14 pptr.dev pages cached today (home, what-is-puppeteer, installation, faq, contributing, supported-browsers, docker, page-interactions, knowndevices, webdriver-bidi, getting-started, page.emulate, page.screencast, ng-schematics) have 0 hits for price, paid, subscription, enterprise, commercial or $[0-9].
  - A site:pptr.dev web search returned only third-party pages.
- Excluded vendors ✓ npm and Java are named as plain facts under ruling 1, with no links to excluded sites. Lint passes the excluded-vendor check.

## Previous instructions check
| Instruction | Status |
|---|---|
| a R1 Katalon quick pick | fixed |
| a R2 Nightwatch CON 1 | fixed |
| a R3 npm removal | skipped: user ruling 1. Accepted, no linked npm mentions. |
| a R4 Nightwatch PRO 3 | fixed |
| a R5 Katalon table cell | fixed (verbatim) |
| a R6 visible rubric caveat | fixed (Katalon WHY) |
| a build notes | out of scope: the lead confirms build-cards-page.mjs drops internal blocks. The CTA link is still pending (tracked). |
| b R1 TestCafe card/WHO without npm | skipped: user ruling 1. Accepted. The card wording is accurate. |
| b R2 Selenium languages | fixed (draft, S8, score sheet "5 core bindings") |
| b R3 Grid sizing | fixed (variant wording, accurate to the source) |
| b R4 TestCafe PRICING | fixed (verbatim; T14 added) |
| b R5 Selenium INTEGRATIONS | fixed |
| b R6 research note on Selenium AI | fixed (note 9) |
| c R1 Puppeteer CON 1 | fixed (variant wording, accurate; U11 added) |
| c R2 Puppeteer npm | skipped: user ruling 1. Accepted. The absence row is still valid (sentence unchanged). npm row added. |
| c R3 Katalon self-healing paid | fixed |
| c R4 (optional) Katalon desktop qualifier | skipped. Accepted (Ruling 3). |
| c R5 research notes | fixed (notes 10, 11) |
| Cycle-1 human-input items (npm/Kotlin scope, "no service", failure replay) | resolved by user rulings 2026-12-05 and recorded in excluded-vendors.md and rubrics.md |

## Proposed additions to content.md
None. The cycle-1 group-c proposal (replace "npm package") is withdrawn because of user ruling 1.

## Google crawler check
NOT RUN (no live URL provided)
