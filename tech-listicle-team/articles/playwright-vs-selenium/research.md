# Research: Playwright vs Selenium
Date: 2026-12-05

## Inputs
| Field | Value |
|---|---|
| slug | playwright-vs-selenium (alphabetical, page-structures.md section 0) |
| content_type / structure | compare / page-structures.md section 3, drafted in tech-listicle-team/compare-shape.md (Duel layout) |
| tools_covered | Playwright (tool_a), Selenium (tool_b); both pass excluded-vendors.md |
| test_data | not provided: docs-based page, no test sections, no testing claims |
| rubric | playwright-review (rubrics.md "Browser test frameworks"); internal only, no score on the page |
| author | Sameer Misger (testing = "everything else", queue.md rule 3) |
| category | testing |
| primary_keyword | playwright vs selenium (proposed: the exact head-to-head query; Ahrefs not available this session) |
| secondary_keywords | selenium vs playwright, playwright or selenium, is playwright better than selenium, playwright vs selenium for testing (proposed: natural variants of the head term) |
| target_audience | QA leads, SDETs and engineering managers choosing a browser test framework for a web app (proposed: B2B default for testing pages) |
| search_intent | commercial investigation (proposed: "X vs Y" queries compare before adopting) |
| item_count | 2 |
| live_url | none (placeholder page only); no crawler check |

## Search intent and SERP notes
- Top results for "playwright vs selenium" are vendor guides (cloud-grid and monitoring vendors) and many scraping-focused posts. None used as evidence.
- Readers expect: languages, browsers (Safari), waiting and flakiness, debugging, parallel runs and CI, cost, a pick per team type.
- Gaps and stale points in current results: Playwright Test Agents; Playwright's new story-based component testing (experimental CT packages removed, stay on 1.62 to keep them); Selenium IDE now described as a standalone application (docs change Oct 9, 2026); Selenium's "AI Agents" docs page; Playwright not supporting branded Safari or Firefox; Selenium Manager handling drivers since 4.6; Microsoft Playwright Testing replaced by Playwright Workspaces in Azure App Testing.

## Methodology
- Docs-based only: official docs, Microsoft Learn and the Azure pricing page, all fetched 2026-12-05. No hands-on testing; the dek and About line say so.
- Rubric `playwright-review` copied word for word below, with the literal rules it was built from (articles/cypress-vs-playwright/research.md, same rubric id per rubrics.md "Pick by category"). Applied to both tools with the same rules.
- Feature by feature: one feature per rubric criterion (5 features). Each Winner line is the higher criterion score; equal scores are "Tie".
- Currency checked: Playwright release notes (Version 1.65 at top), Selenium homepage news (4.54 released Nov 23, 2026), Selenium downloads (4.54.0), Selenium IDE docs (changed Oct 9, 2026 to "standalone application"), Microsoft Playwright Testing meters in the Azure retail API (zero-priced since 2026-03-01, service replaced by Playwright Workspaces).

## Item dossiers
- **Playwright** (Microsoft, playwright.dev): end-to-end test framework with its own runner; Chromium, Firefox, WebKit builds plus branded Chrome and Edge; TypeScript/JavaScript, Python, Java, .NET. Codegen, Trace Viewer, Test Agents, story-based component tests, workers and sharding, Docker image. Free and open source; optional paid Azure Playwright Workspaces.
- **Selenium** (Software Freedom Conservancy, selenium.dev): WebDriver bindings (Java, Python, C#, Ruby, JavaScript, Kotlin via Java), self-hosted Grid, Selenium IDE. Drives Chrome, Edge, Firefox, Safari. Apache 2.0. Brings its own test runner per language. Latest 4.54.0.

## Rubric
rubric: playwright-review

Copied word for word from rubrics.md `## playwright-review` (Status: approved (passed audit; live at /playwright-review/); Source page type: review):

| Criterion | Weight | Score | Rule applied | Evidence |
|---|---|---|---|---|
| Stability | 30% | 10 | auto-wait 5; Trace Viewer free 5 | P4, P6 |
| Authoring speed | 20% | 8.5 | codegen GA 3; Test Agents no beta notice 2; 4 languages 2; CT without table 1.5 | P7, P8, P3, P9 |
| Browser coverage | 20% | 10 | Chromium, Firefox, WebKit 3 each; emulation 1 | P2, P10 |
| CI fit | 15% | 10 | workers 4; sharding 3; Docker 3 | P5, P11 |
| Price at scale | 15% | 10 | no paid plan listed | P5, P12 |

(Evidence IDs in that copied table refer to the playwright-review article's own claim rows, not this file.)

Literal rules behind those scores, copied word for word from articles/cypress-vs-playwright/research.md "Rubric (docs-based, literal)", the source of this rubric:

| Criterion | Weight | Rule |
|---|---|---|
| Stability | 30% | Documented auto-wait/retrying assertions = 5; failure replay or trace viewer usable with no paid plan = 5 |
| Authoring speed | 20% | Recorder: GA 3, beta 1.5. AI/natural-language authoring: GA 2, beta 1. Languages: 4+ = 2, 1-2 = 1 (JS and TS count as one). Component testing: official framework support table = 3, documented without a table = 1.5 (max 10) |
| Browser coverage | 20% | Chromium, Firefox, WebKit: 3 each if documented as supported, 1.5 if marked experimental. Documented mobile device emulation = 1 |
| CI fit | 15% | Parallel workers on one machine with no service = 4; multi-machine split with no hosted service = 3 (with a free hosted account = 2); official Docker image = 3 |
| Price at scale | 15% | No paid plan needed for parallel runs at any volume = 10; free tier capped, paid from up to $100/month = 7; above = 4 |

### Score sheet (internal; never on the page)
| Criterion | Playwright (rule applied) | Evidence | Selenium (rule applied) | Evidence | Winner line |
|---|---|---|---|---|---|
| Stability | 10 (auto-wait documented 5; Trace Viewer free 5) | P5, P6 | 10 (implicit wait documented as "a built-in way to automatically wait for elements" 5, opt-in, default 0; project Docker images list "video recording", free 5) | S4, S5 | Tie |
| Authoring speed | 8.5 (codegen, no beta notice 3; Test Agents, no beta notice 2; 4 languages 2; component testing documented without a framework table 1.5) | P7, P8, P10, P9 | 5 (Selenium IDE recorder, no beta notice 3; AI authoring 0: docs say MCP servers are third-party; 6 languages 2; component testing 0, see absence checks) | S7, S8, S1 | Playwright |
| Browser coverage | 10 (Chromium 3, Firefox 3, WebKit 3; device emulation 1) | P2, P17 | 10 (Chrome and Edge, Chromium-based, 3; Firefox 3; Safari, WebKit-based, 3; Chrome Mobile Emulation through Options documented 1) | S1, S13, S12 | Tie |
| CI fit | 10 (parallel workers, no service 4; sharding 3; Docker image 3) | P11, P11b, P12 | 10 (standalone Grid runs concurrent sessions on one machine, self-hosted 4; Hub and Node across machines, self-hosted 3; project Docker images 3) | S10, S11, S9, S5 | Tie |
| Price at scale | 10 (open source; parallel and sharding built in; Workspaces optional) | M1, P11 | 10 (Apache 2.0; Grid self-hosted at no licence cost) | S14, S9 | Tie |

Math (weights 0.30, 0.20, 0.20, 0.15, 0.15):
- Playwright: 3.00 + 1.70 + 2.00 + 1.50 + 1.50 = 9.70 (internal; matches the live review)
- Selenium: 3.00 + 1.00 + 2.00 + 1.50 + 1.50 = 9.00 (internal)
- Order: Playwright ahead. Feature wins on the page: 1 Playwright, 4 tied, 0 Selenium.

Judgment calls for the auditor:
- Selenium Stability credit for auto-wait rests on the waits page wording "automatically wait" for the implicit wait, which is opt-in ("The default value is 0"). The rule says "documented", not "on by default", so it scores 5.
- Selenium failure-replay credit rests on the Docker and Grid guide listing "video recording" in the project's own Docker images. It is a screen recording, not a DOM trace; the rule says "failure replay or trace viewer usable with no paid plan", so it scores 5. Scoring 0 here would need an absence claim that this guide contradicts.
- Selenium WebKit credit: Safari is WebKit-based (Playwright's own browsers page names "Apple Safari and other WebKit-based browsers").

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| P1 | Playwright Test definition; what it bundles | https://playwright.dev/docs/intro | 1 official docs | 2026-12-05 | "Playwright Test is an end-to-end test framework for modern web apps." / "It bundles test runner, assertions, isolation, parallelization and rich tooling." |
| P2 | Browsers, OS, mobile emulation | https://playwright.dev/docs/intro | 1 | 2026-12-05 | "Playwright supports Chromium, WebKit and Firefox on Windows, Linux and macOS" / "native mobile emulation for Chrome (Android) and Mobile Safari" |
| P3 | Downloads browser binaries | https://playwright.dev/docs/intro | 1 | 2026-12-05 | "Playwright downloads required browser binaries" |
| P4 | Microsoft project; test isolation | https://playwright.dev/ | 1 | 2026-12-05 | "Copyright © 2026 Microsoft" / "Each test gets a fresh browser context" |
| P5 | Auto-wait | https://playwright.dev/docs/actionability | 1 | 2026-12-05 | "It auto-waits for all the relevant checks to pass and only then performs the requested action." |
| P6 | Trace Viewer | https://playwright.dev/docs/trace-viewer | 1 | 2026-12-05 | "Playwright Trace Viewer is a GUI tool that helps you explore recorded Playwright traces after the script has run." |
| P6b | Trace contents | https://playwright.dev/ | 1 | 2026-12-05 | "Full timeline of test execution with DOM snapshots, network requests, console logs, and screenshots at every step" |
| P7 | Codegen (no beta or experimental notice on page) | https://playwright.dev/docs/codegen | 1 | 2026-12-05 | "Playwright comes with the ability to generate tests for you as you perform actions in the browser" |
| P8 | Test Agents (no beta notice); run through an AI tool | https://playwright.dev/docs/test-agents | 1 | 2026-12-05 | "Playwright comes with three Playwright Test Agents out of the box" / "you can use your AI tool of choice to command these agents" |
| P9 | Component testing, story gallery you own | https://playwright.dev/docs/test-components | 1 | 2026-12-05 | "Playwright Test can test the components of your web application in isolation." / "The only framework-specific piece is the gallery page" |
| P9b | Old experimental CT packages removed | https://playwright.dev/docs/test-components | 1 | 2026-12-05 | "have been removed and are no longer published" |
| P10 | Languages (JavaScript and TypeScript, Python, Java, .NET) | https://playwright.dev/docs/languages | 1 | 2026-12-05 | "Playwright is available in multiple languages that share the same underlying implementation." |
| P11 | Parallel workers by default | https://playwright.dev/docs/test-parallel | 1 | 2026-12-05 | "Playwright Test runs tests in parallel." / "By default, test files are run in parallel." |
| P11b | Sharding across machines | https://playwright.dev/docs/test-parallel | 1 | 2026-12-05 | "Playwright Test can shard a test suite, so that it can be executed on multiple machines." |
| P12 | Docker image | https://playwright.dev/docs/docker | 1 | 2026-12-05 | "Dockerfile.noble can be used to run Playwright scripts in Docker environment." / "This Docker image is published to Microsoft Artifact Registry" |
| P13 | No branded Safari or Firefox | https://playwright.dev/docs/browsers | 1 | 2026-12-05 | "Playwright doesn't work with the branded version of Safari since it relies on patches." / "Playwright doesn't work with the branded version of Firefox since it relies on patches." |
| P13b | Branded Chrome and Edge | https://playwright.dev/docs/browsers | 1 | 2026-12-05 | "it can operate against the branded Google Chrome and Microsoft Edge browsers available on the machine" |
| P14 | Selenium Grid connection is experimental | https://playwright.dev/docs/selenium-grid | 1 | 2026-12-05 | "Playwright can connect to Selenium Grid Hub that runs Selenium 4 to launch Google Chrome or Microsoft Edge browser" / "Note this feature is experimental and is prioritized accordingly." / "There is a risk of Playwright integration with Selenium Grid Hub breaking in the future." |
| P16 | Current release (currency) | https://playwright.dev/docs/release-notes | 1 | 2026-12-05 | "Version 1.65" |
| P17 | Device emulation (rubric) | https://playwright.dev/docs/emulation | 1 | 2026-12-05 | "emulate a real device such as a mobile phone or tablet" |
| M1 | Playwright is open source | https://learn.microsoft.com/en-us/training/modules/build-with-playwright/2-introduction-to-playwright | 2 official company docs | 2026-12-05 | "Playwright is an open-source browser automation framework for testing modern web apps." |
| M2 | Playwright Workspaces definition | https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/overview-what-is-microsoft-playwright-workspaces | 2 | 2026-12-05 | "Playwright Workspaces is a fully managed cloud browser platform for testing applications" |
| M3 | Workspaces sign-in with Entra ID | https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/overview-what-is-microsoft-playwright-workspaces | 2 | 2026-12-05 | "Playwright Workspaces integrates with Microsoft Entra ID to provide secure, enterprise-grade authentication and authorization." |
| M4 | Workspaces trial and per-second billing of test minutes (per-minute rates render only per region; not cited) | https://azure.microsoft.com/en-us/pricing/details/app-testing/ | 3 pricing page | 2026-12-05 | "30 Day free trial (First 100 test minutes)" / "We bill this time by the second" |
| S1 | Browsers and languages | https://www.selenium.dev/ | 1 | 2026-12-05 | "Selenium is a browser automation tool that gives you full control over Chrome, Firefox, Edge and Safari." / "Write your scripts in Java, Python, C#, Ruby, JavaScript or Kotlin using the official W3C WebDriver standard" |
| S2 | Selenium definition | https://www.selenium.dev/documentation/ | 1 | 2026-12-05 | "Selenium is an umbrella project for a range of tools and libraries that enable and support the automation of web browsers." |
| S3 | Several tools (WebDriver, IDE, Grid) | https://www.selenium.dev/documentation/overview/ | 1 | 2026-12-05 | "Selenium is not just one tool or API; it comprises many tools." |
| S4 | Implicit wait, default 0, do not mix | https://www.selenium.dev/documentation/webdriver/waits/ | 1 | 2026-12-05 | "Selenium has a built-in way to automatically wait for elements called an implicit wait" / "The default value is 0" / "Do not mix implicit and explicit waits." |
| S5 | Project Docker images; video recording and VNC | https://www.selenium.dev/documentation/guides/docker_and_grid/ | 1 | 2026-12-05 | "the project's own Docker images" / "video recording, and VNC for watching a session" |
| S6 | Failure screenshots need your own hook | https://www.selenium.dev/documentation/guides/debugging/ | 1 | 2026-12-05 | "Add a hook to your test framework that, on failure, saves a screenshot alongside the Selenium log." |
| S7 | Selenium IDE, standalone app (no beta notice) | https://www.selenium.dev/documentation/ide/ | 1 | 2026-12-05 | "is an easy-to-use standalone application that records a user's actions in the browser" |
| S8 | AI agent tooling is third-party | https://www.selenium.dev/documentation/ai_agents/ | 1 | 2026-12-05 | "There are also community-maintained Model Context Protocol servers that expose Selenium as a set of tools an agent can call directly" / "These are third-party projects rather than part of the Selenium project" |
| S9 | Grid runs suites in parallel across machines | https://www.selenium.dev/documentation/grid/applicability/ | 1 | 2026-12-05 | "Selenium Grid runs test suites in parallel against multiple machines (called Nodes)." |
| S10 | Concurrent sessions per machine | https://www.selenium.dev/documentation/grid/configuration/cli_options/ | 1 | 2026-12-05 | "Maximum number of concurrent sessions. Default value is the number of available processors." |
| S11 | Standalone and Hub and Node modes | https://www.selenium.dev/documentation/guides/docker_and_grid/ | 1 | 2026-12-05 | "Standalone mode runs the whole Grid in one process" / "Hub and Node spreads browsers across several machines" |
| S12 | Chrome Mobile Emulation through Options (rubric) | https://www.selenium.dev/documentation/webdriver/bidi/cdp/ | 1 | 2026-12-05 | "Chrome provides a great API for setting Mobile Emulation in the Options classes" |
| S13 | Safari driver ships with the OS; iOS points elsewhere | https://www.selenium.dev/documentation/webdriver/browsers/safari/ | 1 | 2026-12-05 | "the safaridriver is installed with the Operating System" / "Those looking to automate Safari on iOS should look to the" |
| S14 | Apache 2.0 licence | https://www.selenium.dev/documentation/about/copyright/ | 1 | 2026-12-05 | "All code and documentation originating from the Selenium project is licensed under the Apache 2.0 license" |
| S15 | Drivers managed since 4.6; test runner role | https://www.selenium.dev/documentation/webdriver/getting_started/ | 1 | 2026-12-05 | "From Selenium 4.6 onwards you no longer need to download or manage browser drivers." / "A test runner gives you before and after hooks, assertions, and reporting, and lets you run tests in groups or in parallel." |
| S16 | W3C Recommendation | https://www.selenium.dev/documentation/webdriver/ | 1 | 2026-12-05 | "Selenium WebDriver is a W3C Recommendation" |
| S17 | Commercial support from third parties | https://www.selenium.dev/support/ | 1 | 2026-12-05 | "many commercial services have sprouted up to support it, some of which offer professional support" |
| S18 | Current release (currency) | https://www.selenium.dev/downloads/ | 1 | 2026-12-05 | "Latest stable version 4.54.0" |
| S19 | Grid definition | https://www.selenium.dev/documentation/grid/ | 1 | 2026-12-05 | "Selenium Grid allows the execution of WebDriver scripts on remote machines by routing commands sent by the client to remote browser instances." |

## Absence checks
| Claim on the page | Pages checked (docs, pricing, help, trust, changelog) | Site search used | Result |
|---|---|---|---|
| Playwright's framework has no paid tier ("Same $0 framework" pricing cells; "Parallel runs need no paid plan on either side") | https://playwright.dev/ , https://playwright.dev/docs/intro , https://playwright.dev/docs/test-parallel , https://playwright.dev/docs/release-notes (changelog), https://learn.microsoft.com/en-us/training/modules/build-with-playwright/2-introduction-to-playwright ; playwright.dev has no pricing, help-center or trust page (sitemap of 359 URLs has none) | WebSearch "site:playwright.dev pricing paid plan" (operator ignored; only third-party and Azure results); grep of https://playwright.dev/sitemap.xml for pric, plan, enterprise, sso, cloud: 0 hits | Confirmed: no paid Playwright tier. The only paid line is the separate Azure service, Playwright Workspaces, shown on the page as optional |
| Selenium has no paid plan from the project ("Same $0 project" cells; "Parallel runs need no paid plan on either side") | https://www.selenium.dev/ , https://www.selenium.dev/downloads/ , https://www.selenium.dev/support/ (help), https://www.selenium.dev/documentation/about/copyright/ , https://www.selenium.dev/blog/ (changelog: release posts) ; no trust or pricing page exists | WebSearch "site:selenium.dev pricing paid plan commercial support" (operator ignored; third-party results only); grep of https://www.selenium.dev/en/sitemap.xml (750 URLs) for pric, plan, sso, saml, cloud: 0 hits | Confirmed for the project itself. The support page says third parties sell commercial support, so the Enterprise cells read "Third-party commercial support" |
| Selenium SSO "Not applicable (no accounts)" | Same Selenium pages as above, plus https://www.selenium.dev/documentation/grid/configuration/cli_options/ | Sitemap grep for sso, single-sign, saml: 0 hits | Confirmed: Selenium is a library and self-hosted server with no user accounts to sign in to |
| Playwright lists no Ruby binding (verdict and Choose Selenium line) | https://playwright.dev/docs/languages , https://playwright.dev/ , https://playwright.dev/docs/intro , https://playwright.dev/docs/release-notes | WebSearch "site:playwright.dev ruby" (operator ignored; only third-party community gem pages); sitemap grep for ruby, kotlin: 0 hits | Confirmed: official languages are JavaScript and TypeScript, Python, Java, .NET. A community Ruby gem exists outside playwright.dev and is not an official binding. Kotlin dropped from the page: Selenium's Kotlin support is its Java bindings, and Playwright for Java is callable from Kotlin the same way. |
| Selenium ships no AI test-authoring feature (rubric 0; page quotes the docs saying MCP servers are third-party) | https://www.selenium.dev/documentation/ai_agents/ , https://www.selenium.dev/documentation/ , https://www.selenium.dev/blog/ , https://www.selenium.dev/llms.txt | Sitemap grep for mcp, ai_agent: only the AI Agents guide and its "outdated patterns" subpage | Confirmed: the AI Agents page is guidance for outside coding agents and says MCP servers "are third-party projects rather than part of the Selenium project" |
| Selenium has no component-testing mode (rubric 0; not stated on the page, implied by the authoring Winner and FAQ 1 crediting Playwright) | https://www.selenium.dev/documentation/ , https://www.selenium.dev/documentation/overview/ , https://www.selenium.dev/documentation/test_practices/ , https://www.selenium.dev/llms.txt , https://www.selenium.dev/blog/ | WebSearch "site:selenium.dev component testing" (operator ignored; no selenium.dev page on the topic); sitemap grep for component: only Grid/overview "components" pages and the legacy LoadableComponent page | Confirmed: no component-testing feature documented |

## Excluded-vendor check
| Name on page | Company | Listed? | Note |
|---|---|---|---|
| Playwright, Playwright Workspaces, Azure, Entra ID, Edge, .NET, C#, TypeScript | Microsoft | No | allowed |
| Chrome, Chromium | Google | No | |
| Firefox | Mozilla | No | |
| Safari, WebKit, macOS | Apple | No | |
| Selenium | Software Freedom Conservancy | No | |
| Docker | Docker Inc. | No | |
| Cypress (internal link title only) | Cypress.io | No | |
| Java, Python, Ruby, Kotlin, JavaScript | languages | No | |
| GitHub | GitHub | Yes | Not named. Selenium IDE downloads and docker-selenium live there; the page cites selenium.dev only |
| Appium | OpenJS Foundation (Linux Foundation) | Unsure | Left out. Safari page row S13 quotes only up to "look to the"; the FAQ says "a separate project" |
| npm | GitHub (Microsoft) | Yes (GitHub-owned) | Not cited; Playwright's open-source status comes from Microsoft Learn instead |

## Gaps and open questions
- Playwright's licence is not on playwright.dev. PyPI lists "Apache-2.0" for the Python package and NuGet lists MIT for the .NET package, so the page says only "open source" (Microsoft Learn), not a licence name.
- Playwright Workspaces per-minute rates: the static Azure page shows "$-" placeholders and the rendered page shows "N/A" for the default region. The Azure retail prices API lists $0.01 (Linux) and $0.02 (Windows) per test minute in East US, but the page cites only the trial and billing basis.
- The Selenium docs overview page still calls Selenium IDE a "Chrome and Firefox extension", while the IDE page (changed Oct 9, 2026) calls it a "standalone application". The page follows the newer IDE page.
- Docker image tags differ: Playwright's Docker page shows v1.64.1 while release notes lead with 1.65. No version number is on the page.
- Screenshots for the duel card are marked for the user; nothing blocks the audit.

## Internal link candidates
- /playwright-review/ (anchor "Playwright review")
- /cypress-vs-playwright/ (anchor "Cypress vs Playwright")
- /testing/ (anchor "testing hub", Compare more; no testing tools list is live yet)
