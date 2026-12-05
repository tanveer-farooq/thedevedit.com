VERDICT: REVISE
CYCLE: 1
E-E-A-T: 8/10 (Experience 5, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided; /playwright-vs-selenium/ is a "coming soon" placeholder)
CLAIMS AUDITED: 62 (VERIFIED 60, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

All 41 cited pages were read from the cache fetched today (2026-12-05, all under 2.1 h old). I also fetched the Azure retail prices API, Selenium's Chrome page, Google's ChromeDriver mobile-emulation page and Kotlin's Java-interop page myself.

## Blocking issues

1. **Kotlin given as a reason to pick Selenium (makes up a Playwright weakness).** Two places: in `// VERDICT`, "Pick Selenium if you need branded Safari, Ruby or Kotlin scripts, or a self-hosted Grid.", and in `// WHO SHOULD CHOOSE WHICH`, "write tests in Ruby or Kotlin". Selenium's own homepage says "Kotlin: Kotlin uses the Java bindings." (https://www.selenium.dev/), and Kotlin's docs say "Existing Java code can be called from Kotlin in a natural way" (https://kotlinlang.org/docs/java-interop.html). Playwright for Java is an official binding (https://playwright.dev/docs/languages), so a Kotlin team can use either tool the same way. Ruby is a real gap (your absence check holds), but Kotlin isn't. Fix: R1.
2. **FAQ 1 puts codegen in the "gap".** "the gap is test authoring: codegen, Test Agents and component testing come with it." Your score sheet gives both tools the same recorder credit (codegen 3, Selenium IDE 3). The whole 8.5 vs 5 gap comes from AI authoring (2 vs 0) and component testing (1.5 vs 0); languages are 2 each. So the FAQ contradicts the rubric it reports. Fix: R2.

## Revision instructions

**R1 (blocking 1).** Make these edits:
- `// VERDICT`, find: `Pick Selenium if you need branded Safari, Ruby or Kotlin scripts, or a self-hosted Grid.`
  Replace with: `Pick Selenium if you need branded Safari, Ruby scripts or a self-hosted Grid.` The paragraph becomes 32 words, inside the 28 to 36 cap.
- `// WHO SHOULD CHOOSE WHICH`, find: `you must test branded Safari, write tests in Ruby or Kotlin, or already run a Selenium Grid.`
  Replace with: `you must test branded Safari, write tests in Ruby, or already run a Selenium Grid.` (15 words)
- research.md `## Absence checks`, row 4: change the claim text to "Playwright lists no Ruby binding (verdict and Choose Selenium line)". Add to the Result cell: "Kotlin dropped from the page: Selenium's Kotlin support is its Java bindings, and Playwright for Java is callable from Kotlin the same way."
- Leave the At a glance `Languages` row alone. It lists what each project documents, and Selenium's homepage names Kotlin.

**R2 (blocking 2).** In `// FAQ`, "Is Playwright better than Selenium?", find: `Playwright ranks ahead on our rubric, and the gap is test authoring: codegen, Test Agents and component testing come with it.`
Replace with: `Playwright ranks ahead on our rubric, and the gap is test authoring: Test Agents and component testing come with Playwright.`
Source: research.md score sheet, Authoring speed row.

**R3 (Winner line must follow from the evidence shown).** In `### Waiting and debugging`, the Selenium sentence shows only the limits ("opt-in", "mentions"). It leaves out the documented capability that earns Selenium its auto-wait credit, so the reader can't see why the result is a Tie. Find:
`Selenium's [implicit wait](https://www.selenium.dev/documentation/webdriver/waits/) is opt-in ("The default value is 0"), and its [Docker guide](https://www.selenium.dev/documentation/guides/docker_and_grid/) mentions "video recording".`
Replace with:
`Selenium's [implicit wait](https://www.selenium.dev/documentation/webdriver/waits/) is "a built-in way to automatically wait for elements" (off by default), and its [Docker guide](https://www.selenium.dev/documentation/guides/docker_and_grid/) lists "video recording".`
The paragraph becomes 44 words in 2 sentences, under the 45-word cap. The waits page has the quote verbatim and says "The default value is 0, which means that if the element is not found, it will immediately return an error."

**R4 (lint WARN: the dek's single sentence is 35 words; page-structures section 0 allows 30 at most).** Find the dek:
`Playwright vs Selenium compared from official docs and pricing pages, with no hands-on testing: waiting and debugging, test authoring, browser coverage, parallel runs and cost, so you can pick the right tool for your team.`
Replace with:
`Playwright vs Selenium compared from official docs and pricing pages: waits and debugging, test authoring, browsers, parallel runs and cost, so you can pick the right tool for your team.`
That is 30 words and still inside the 28 to 36 dek range. The docs-only method stays in the byline ("reviewed from official docs and pricing") and in the About line ("with no hands-on testing").

**R5 (pricing note wording).** Above the pricing table, "the only paid option here is Microsoft's Playwright Workspaces" clashes with the table's Selenium Enterprise cell, "Third-party commercial support", which is also paid. Find:
`Both frameworks cost $0 to use; the only paid option here is Microsoft's Playwright Workspaces, an Azure service billed per test minute.`
Replace with:
`Both frameworks cost $0 to use; Microsoft's optional Playwright Workspaces, an Azure service, bills per test minute.`
The Azure pricing page lists Linux and Windows cloud browsers per "/minute" and says "We bill this time by the second".

After the edits, update `word_count` and `revision: 1` in the frontmatter and rerun lint.

## Rulings on the writer's flagged points

1. **Stability (Selenium given 10): ACCEPTED; the Tie stands.** The approved rule reads "Documented auto-wait/retrying assertions = 5; failure replay or trace viewer usable with no paid plan = 5".
   - The waits page documents the implicit wait as "a built-in way to automatically wait for elements", and the rule doesn't require it to be on by default.
   - The Docker and Grid guide says the project's own docker-selenium images include "video recording". That is a free replay of the browser session, which meets "failure replay" read literally.
   - This is a pass on the rule as written. R3 puts that evidence on the page. The rubric design point is under Needs human input.
2. **Workspaces per-minute rates: ACCEPTED to leave off.** I checked the Azure retail prices API (prices.azure.com) myself: Playwright Linux Test Minutes cost $0.01 and Windows $0.02 per minute in East US (effective 2025-09-01).
   - The public pricing page shows "N/A /minute" and "Pricing is not available in the selected region", so readers can't check a rate there.
   - Workspaces is optional and doesn't change Price at scale.
   - Stating the billing basis, the trial and the per-second billing meets content.md section 10. Don't add the old "Microsoft Playwright Testing" meters: they are $0 since 2026-03-01 and belong to the retired service.
3. **No license named for Playwright: ACCEPTED.** "Open source", quoted from Microsoft Learn, is accurate. The package licenses differ, so naming one would be wrong for some bindings.
4. **Selenium IDE as a standalone application: ACCEPTED.** The IDE page was last modified October 9, 2026, by the commit "Describe Selenium IDE as a standalone application". The overview page is older (September 16, 2026). The draft names neither form; it only quotes "a user's actions in the browser", so the page has no conflict.

## Needs human input

- **Optional rubrics.md amendment (doesn't block this page).** The binary Stability rule gives the same 5 to Selenium's opt-in implicit wait (element lookup only) as to Playwright's default actionability auto-wait. It also gives the same 5 to a Docker screen video as to a DOM-snapshot trace.
  - A tiered rule would separate them, for example "auto-wait on by default 5, opt-in 3; step-level trace or DOM replay 5, video only 3".
  - Under that rule, Stability becomes a Playwright win: 2 wins, 3 tied.
  - If you amend it, the change applies to every page using `playwright-review` and `cypress-vs-playwright`, including the live /playwright-review/ score. Until then, the Tie follows the approved rule.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C48 | "Pick Selenium if you need … Ruby or Kotlin scripts" / "write tests in Ruby or Kotlin" | CONTRADICTED | https://www.selenium.dev/ ("Kotlin uses the Java bindings."); https://kotlinlang.org/docs/java-interop.html; https://playwright.dev/docs/languages | skipped | R1: drop Kotlin |
| C51 | "the gap is test authoring: codegen, Test Agents and component testing come with it" | CONTRADICTED | research.md score sheet (recorder 3 vs 3); https://www.selenium.dev/documentation/ide/ | skipped | R2: drop codegen |

The other 60 claims are VERIFIED against today's pages, with meaning, scope and qualifiers checked: every quote in context, the Workspaces trial, billing and Entra ID, Apache 2.0, the 4.6 driver change, the experimental Grid support, and all 12 pros and cons. My own sitemap greps of playwright.dev (359 URLs) and selenium.dev (750 URLs) confirmed all 6 absence rows.

## Audit results
- 3 Source quality ✓ All official docs, Microsoft Learn or Azure pages. No listicles.
- 4 Product claims ✓ Playwright claims match the docs. Test Agents and codegen pages carry no beta or experimental notice.
- 5 Competitor claims ✗ Kotlin (R1). The rest is factual and attributed.
- 6 Technical accuracy ✗ Kotlin/JVM interop (R1). Waits, Grid, sharding, channels and emulation are correct.
- 7 Outdated info ✓ Playwright 1.65 and Selenium 4.54.0 are current. Workspaces replaces Microsoft Playwright Testing. The old CT packages are removed.
- 8 E-E-A-T ⚠ 8/10. Experience is capped because the page is docs-based (stated honestly). Trust rises after R1 and R2.
- 9 Search intent ✓ Commercial "X vs Y" intent is met: verdict first, a glance table, 5 features, pricing, picks by team.
- 10 SEO ✓ Title, H1 and slug are alphabetical. Meta description is 152 chars. Keyword is in the H1 and dek. 3 internal links, all live.
- 11 AEO ✓ The verdict answers in the first 60 words. The 4 FAQs aren't answered in the body.
- 12 GEO ✓ Entity-named, dated, quote-linked statements.
- 13 Entities ✓ Playwright Workspaces, Azure App Testing, Entra ID, Selenium Grid and Selenium IDE are named consistently.
- 14 Fluff ✓ None found.
- 15 Directness ⚠ The dek sentence runs 35 words (R4).
- 16 Human writing ✓ No banned words or em dashes.
- 17 Repetition ⚠ "AI test agents" appears in the verdict, a feature, a Winner line, Choose and FAQ 1. That matches the reference page's verdict-to-Choose pattern, so it's acceptable.
- 18 Listicle / page structure ✓ Duel order is right. At a glance has 9 rows, 5 features and 6 pricing tiers. Each pros/cons box has 3 bullets of 8 words or fewer. FAQ has 4 questions. No scores anywhere. Feature wins: 1 Playwright · 4 tied · 0 Selenium, which matches the score sheet. Rubric math checked: Playwright 9.70, Selenium 9.00.
- 19 Introduction ✓ After R4.
- 20 Conclusion ✓ None. The Choose block covers it.
- 21 FAQ ✗ FAQ 1 contradicts the rubric (R2). The other 3 are accurate. Advisory, not required: FAQ 4 cites Selenium's CDP page, which says "The Chrome DevTools Protocol pages are being phased out". If that link breaks, Google's ChromeDriver page (https://developer.chrome.com/docs/chromedriver/mobile-emulation) documents `mobileEmulation` with Selenium code.
- 22 Links ✓ 23 draft links return 200 with no redirects. Anchors are 3 words or fewer.

## Previous instructions check
Not applicable (cycle 1).

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided).
