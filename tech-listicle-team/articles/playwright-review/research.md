# Research: Playwright review (rebuild)
Date: 2026-12-05

## Inputs
| Field | Value |
|---|---|
| slug | playwright-review (URL /playwright-review/, unchanged) |
| content_type / structure | review / page-structures.md section 2 (Split layout, reference /ollama-review/) |
| tools_covered | Playwright (Microsoft; allowed) |
| test_data | not provided. Docs-based only, stated in the byline and the "How we score" line |
| primary_keyword | playwright review (proposed: exact review query) |
| secondary_keywords | is playwright free; playwright pricing; playwright alternatives (proposed) |
| target_audience | QA leads and frontend engineers evaluating an end-to-end test framework for a web app (proposed) |
| search_intent | commercial investigation (proposed) |
| author | Sameer Misger (developer tools; queue.md rule 3), card text from AUTHORS in content.js |
| rubric | playwright-review (rules from cypress-vs-playwright, word for word) |
| rebuild instructions | brief.md "## Rebuild 2026-12-05": start from final-pre-rebuild.md, re-verify every fact today, re-score, no other tool's score, no test claims, placeholder alternatives not described as reviewed |

## Methodology
- Docs-based only: playwright.dev docs and release notes, the PyPI package page, and Microsoft's Azure App Testing pricing page and docs. No hands-on testing.
- Every quote below was re-read on 2026-12-05 from pages fetched that day by `source-check.mjs` (cache files dated 2026-12-05). No row is copied from the Nov 15 research without a fresh fetch.
- Alternatives: Cypress, Selenium, Puppeteer (all allowed vendors). /cypress-review/ and /selenium-review/ are placeholder pages ("coming soon"), so the page doesn't link them or call them reviewed. The one cross-link is to the live /cypress-vs-playwright/ comparison. No scores for other tools anywhere on the page.

## Rubric
rubric: playwright-review (rubrics.md, Status: approved). Its criteria and weights, copied from rubrics.md:

| Criterion | Weight | Score | Rule applied | Evidence |
|---|---|---|---|---|
| Stability | 30% | 10 | auto-wait 5; Trace Viewer free 5 | P4, P4b, P6 |
| Authoring speed | 20% | 8.5 | codegen GA 3; Test Agents no beta notice 2; 4 languages 2; CT without table 1.5 | P7, P8, P3, P9 |
| Browser coverage | 20% | 10 | Chromium, Firefox, WebKit 3 each; emulation 1 | P2, P10 |
| CI fit | 15% | 10 | workers 4; sharding 3; Docker 3 | P5, P5b, P11 |
| Price at scale | 15% | 10 | no paid plan listed | P5, P5b, P12 |

Literal rules, copied word for word from rubrics.md `cypress-vs-playwright` (shown as `Rule:` lines on the page):

| Criterion | Weight | Rule |
|---|---|---|
| Stability | 30% | Documented auto-wait/retrying assertions = 5; failure replay or trace viewer usable with no paid plan = 5 |
| Authoring speed | 20% | Recorder: GA 3, beta 1.5. AI/natural-language authoring: GA 2, beta 1. Languages: 4+ = 2, 1-2 = 1 (JS and TS count as one). Component testing: official framework support table = 3, documented without a table = 1.5 (max 10) |
| Browser coverage | 20% | Chromium, Firefox, WebKit: 3 each if documented as supported, 1.5 if marked experimental. Documented mobile device emulation = 1 |
| CI fit | 15% | Parallel workers on one machine with no service = 4; multi-machine split with no hosted service = 3 (with a free hosted account = 2); official Docker image = 3 |
| Price at scale | 15% | No paid plan needed for parallel runs at any volume = 10; free tier capped, paid from up to $100/month = 7; above = 4 |

### Score sheet (re-scored 2026-12-05)
| Criterion | Weight | Rule applied today | Unrounded | Score |
|---|---|---|---|---|
| Stability | 30% | auto-wait and auto-retrying assertions documented (P4, P4b) 5; Trace Viewer part of the Apache-2.0 runner, no plan (P6, P12) 5 | 10 | 10 |
| Authoring speed | 20% | codegen, no beta or preview label on the page (P7) 3; Test Agents, no beta, experimental or preview label on the page (P8) 2; Node.js, Python, Java, .NET (P3) 2; component testing documented, framework names in prose, no support table (P9, absence row 1) 1.5 | 8.5 | 8.5 |
| Browser coverage | 20% | Chromium, WebKit, Firefox documented as supported, none marked experimental (P2) 9; device emulation (P10) 1 | 10 | 10 |
| CI fit | 15% | workers (P5) 4; sharding with a CLI flag, no hosted service (P5b) 3; Docker image on Microsoft Artifact Registry (P11) 3 | 10 | 10 |
| Price at scale | 15% | Apache-2.0 package (P12); workers and shards are runner options (P5, P5b); Azure Playwright Workspaces is optional (P15) | 10 | 10 |

Math: 0.30 x 10 + 0.20 x 8.5 + 0.20 x 10 + 0.15 x 10 + 0.15 x 10 = 3.00 + 1.70 + 2.00 + 1.50 + 1.50 = 9.70, rounds to 9.7.

Change from the Nov 15 docs-based score (9.7): none. Every criterion lands on the same points. The component-testing docs were rewritten for the 1.62 stories model and now name "React, Vue, Svelte, Solid or anything else", but still in prose with no support table, so the 1.5 stands. The live page's 9.4 came from the old hands-on version; content.js `rating` should move from 9.4 to 9.7.

## Item dossier
- **Playwright** (playwright.dev, "Copyright © 2026 Microsoft"; PyPI author Microsoft, Apache-2.0): end-to-end test framework for Chromium, Firefox and WebKit on Windows, Linux and macOS; Node.js, Python, Java, .NET. Latest release notes section: Version 1.65 (Bun runner, failures reporter, Node.js 20 dropped). Python package 1.65.3 released Dec 1, 2026.
- **Hosted option:** Microsoft's Playwright Workspaces (Azure App Testing) sells cloud browsers per test minute, with a 30-day trial of 100 test minutes. Optional; the framework does not need it.
- **Currency checks (last 90 days):** 1.62 moved component testing to a stories model; the experimental-ct packages were removed; 1.65 dropped Node.js 20 testing and added Bun. Microsoft Playwright Testing (Preview) was replaced by Playwright Workspaces (announced for March 8, 2026, so outside the 90 days; current pricing page lists only Playwright Workspaces).

## Excluded-vendor check
| Name on page | Company | Listed? | Note |
|---|---|---|---|
| Playwright, Playwright Workspaces, Azure, Azure Pipelines, VS Code, .NET | Microsoft | No | allowed |
| Chromium, Chrome, Puppeteer, Google Cloud Build | Google | No | allowed |
| Firefox | Mozilla | No | |
| WebKit | Apple | No | |
| Bitbucket Pipelines | Atlassian | No | allowed |
| GitLab CI | GitLab | No | |
| Drone | Harness | No | |
| Cypress | Cypress.io | No | |
| Selenium | Software Freedom Conservancy | No | |
| Python (PyPI) | Python Software Foundation | No | |
| Bun | Oven | No | |
| MCP | Anthropic (open protocol) | No | |
| GitHub Actions, CircleCI | GitHub, CircleCI | Yes | both appear in Playwright's CI guide; left off the page |
| Jenkins | CD Foundation (Linux Foundation) | Yes, by parent | in the CI guide; left off the page |
| Cursor, Claude Code, Windsurf | various | Cursor allowed exception | MCP client names left off the page to keep the line short |

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| P1 | Playwright Test definition | https://playwright.dev/docs/intro | 1 official docs | 2026-12-05 | "Playwright Test is an end-to-end test framework for modern web apps." |
| P2 | Browsers, OS, mobile emulation | https://playwright.dev/docs/intro | 1 | 2026-12-05 | "Playwright supports Chromium, WebKit and Firefox on Windows, Linux and macOS" |
| P2b | System requirements | https://playwright.dev/docs/intro | 1 | 2026-12-05 | "Node.js: latest 22.x, 24.x or 26.x." / "macOS 14 (Sonoma) or later." / "Windows 11+, Windows Server 2019+ or Windows Subsystem for Linux (WSL)." |
| P3 | Languages share one implementation | https://playwright.dev/docs/languages | 1 | 2026-12-05 | "Playwright is available in multiple languages that share the same underlying implementation." |
| P3b | Home page language list | https://playwright.dev/ | 1 | 2026-12-05 | "Available for TypeScript , Python , .NET , and Java ." |
| P4 | Auto-wait (home) | https://playwright.dev/ | 1 | 2026-12-05 | "Auto-wait and web-first assertions" |
| P4b | Auto-wait (docs) | https://playwright.dev/docs/actionability | 1 | 2026-12-05 | "It auto-waits for all the relevant checks to pass and only then performs the requested action." |
| P5 | Parallel workers | https://playwright.dev/docs/test-parallel | 1 | 2026-12-05 | "Playwright Test runs tests in parallel." / "Playwright Test can shard a test suite, so that it can be executed on multiple machines." |
| P5b | Sharding across machines | https://playwright.dev/docs/test-sharding | 1 | 2026-12-05 | "running tests on multiple machines simultaneously" |
| P5c | CI worker advice | https://playwright.dev/docs/ci | 1 | 2026-12-05 | "We recommend setting workers to "1" in CI environments to prioritize stability and reproducibility." / "For wider parallelization, consider sharding" |
| P5d | CI sample configs | https://playwright.dev/docs/ci | 1 | 2026-12-05 | "We have created sample configurations for common CI providers." / "Azure Pipelines" / "Bitbucket Pipelines GitLab CI Google Cloud Build Drone" |
| P6 | Trace Viewer | https://playwright.dev/docs/trace-viewer | 1 | 2026-12-05 | "Playwright Trace Viewer is a GUI tool that helps you explore recorded Playwright traces after the script has run." / "Traces are a great way for debugging your tests when they fail on CI." |
| P7 | Codegen | https://playwright.dev/docs/codegen | 1 | 2026-12-05 | "Playwright comes with the ability to generate tests for you as you perform actions in the browser" |
| P8 | Test Agents | https://playwright.dev/docs/test-agents | 1 | 2026-12-05 | "Playwright comes with three Playwright Test Agents out of the box" / "planner" / "generator" / "healer" |
| P9 | Component testing, framework-agnostic | https://playwright.dev/docs/test-components | 1 | 2026-12-05 | "Playwright Test can test the components of your web application in isolation." / "React, Vue, Svelte, Solid or anything else: if your dev server can render it, Playwright can test it." |
| P9b | Old experimental CT packages removed | https://playwright.dev/docs/test-components | 1 | 2026-12-05 | "have been removed and are no longer published" / "stay on Playwright 1.62 until you have followed the migration guide" |
| P9c | 1.62 stories model | https://playwright.dev/docs/release-notes | 1 | 2026-12-05 | "Component testing moves to a stories and galleries model." |
| P10 | Device emulation | https://playwright.dev/docs/emulation | 1 | 2026-12-05 | "emulate a real device such as a mobile phone or tablet" |
| P11 | Docker image | https://playwright.dev/docs/docker | 1 | 2026-12-05 | "Dockerfile.noble can be used to run Playwright scripts in Docker environment." / "This Docker image is published to Microsoft Artifact Registry" / "This Docker image is intended to be used for testing and development purposes only." |
| P12 | Licence | https://pypi.org/project/playwright/ | 3 official package registry page | 2026-12-05 | "License expression Apache-2.0" / "Released: Dec 1, 2026" / "playwright 1.65.3" |
| P12b | Microsoft copyright | https://playwright.dev/ | 1 | 2026-12-05 | "Copyright © 2026 Microsoft" |
| P13 | Release 1.65: Bun | https://playwright.dev/docs/release-notes | 1 | 2026-12-05 | "Version 1.65" / "The test runner now runs under Bun ." / "There is no watch mode." / "Pass the --bun flag, because without it bunx playwright test runs on Node.js" |
| P13b | Release 1.65: Node.js 20 | https://playwright.dev/docs/release-notes | 1 | 2026-12-05 | "Playwright no longer tests on Node.js 20. Use Node.js 22, 24 or 26" |
| P14 | MCP server | https://playwright.dev/docs/getting-started-mcp | 1 | 2026-12-05 | "The Playwright MCP server provides browser automation capabilities through the Model Context Protocol" / "enabling LLMs to interact with web pages using structured accessibility snapshots" / "no vision models required" |
| P14b | VS Code extension | https://playwright.dev/docs/getting-started-vscode | 1 | 2026-12-05 | "allowing you to run, debug, and generate tests" |
| P15 | Playwright Workspaces trial and billing | https://azure.microsoft.com/en-us/pricing/details/app-testing/ | 3 official pricing page | 2026-12-05 | "30 Day free trial (First 100 test minutes)" / "We bill this time by the second" / "Cloud browsers hosted on Linux operating system" |
| P15b | Playwright Workspaces definition | https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/overview-what-is-microsoft-playwright-workspaces | 1 official docs | 2026-12-05 | "Playwright Workspaces is a fully managed cloud browser platform for testing applications" |
| P16 | Branded Safari not supported | https://playwright.dev/docs/browsers | 1 | 2026-12-05 | "Playwright doesn't work with the branded version of Safari since it relies on patches." |
| P16b | Branded Firefox not supported | https://playwright.dev/docs/browsers | 1 | 2026-12-05 | "Playwright doesn't work with the branded version of Firefox since it relies on patches." |
| P0 | One API, three engines (dek) | https://playwright.dev/ | 1 | 2026-12-05 | "One API to drive Chromium, Firefox, and WebKit" |
| P8b | Test Agents are definitions that guide an AI agent (R2) | https://playwright.dev/docs/release-notes | 1 | 2026-12-05 | "three custom agent definitions designed to guide LLMs" |
| P8c | Agent definitions added with init-agents (R2) | https://playwright.dev/docs/test-agents | 1 | 2026-12-05 | "Start with adding Playwright Test Agent definitions to your project using the init-agents command." |
| P2c | Locally or in CI, headless or headed (R4) | https://playwright.dev/docs/intro | 1 | 2026-12-05 | "locally or in CI, headless or headed" |
| P15c | Cloud browsers priced per minute, billed by the second (R1) | https://azure.microsoft.com/en-us/pricing/details/app-testing/ | 3 | 2026-12-05 | "We bill this time by the second, so you only pay for the exact duration used" / "Test minutes" |
| A0 | Cypress definition | https://docs.cypress.io/app/get-started/why-cypress | 1 | 2026-12-05 | "Cypress is a quality platform for teams shipping modern web applications." |
| A1 | Selenium | https://www.selenium.dev/documentation/ | 1 | 2026-12-05 | "a distribution server for scaling browser allocation" / "W3C WebDriver specification" |
| A2 | Puppeteer (changed: now WebDriver BiDi too) | https://pptr.dev/ | 1 | 2026-12-05 | "Puppeteer is a JavaScript library which provides a high-level API to control Chrome or Firefox over the DevTools Protocol or WebDriver BiDi" |

Azure per-minute rates: the pricing page fills them with JavaScript and the fetched copy shows "$-" placeholders, so no rate is quoted on the page. Context only (not on the page): Microsoft's Azure Retail Prices API listed Playwright Linux Test Minutes at 0.01 and Windows at 0.02 USD per minute in eastus on 2026-12-05.

## Absence checks
| Claim on the page | Pages checked (docs, pricing, help, trust, changelog) | Site search used | Result |
|---|---|---|---|
| Component testing is documented "without a framework support table" (Why it scores well; Authoring speed deduction) | https://playwright.dev/docs/test-components (full page: frameworks named only in prose); https://playwright.dev/docs/release-notes (1.62 stories model, 1.63 announcements); https://playwright.dev/docs/intro (sidebar lists no CT support page); pricing, help and trust pages: none exist for the open-source framework; changelog = release notes | `site:playwright.dev component testing supported frameworks` (results: test-components, testing-library, languages pages only) | No support table found. The docs call the approach "framework-agnostic" and name React, Vue, Svelte and Solid in one sentence. Claim kept, worded as documented in prose. |
| Codegen and Test Agents: "neither page carries a beta label" (Authoring speed) | https://playwright.dev/docs/codegen and https://playwright.dev/docs/codegen-intro (searched "beta", "experimental", "preview": no match); https://playwright.dev/docs/test-agents (same search: no match); https://playwright.dev/docs/release-notes (1.56 "Introducing Playwright Test Agents", no beta or experimental wording near it); pricing, help and trust pages: none exist for the open-source framework | `site:playwright.dev "test agents" beta OR experimental OR preview` (2026-12-05: only the test-agents page itself, no label in its text); full-text search of the cached pages above; the only "experimental" items found on playwright.dev are Selenium Grid and the removed experimental-ct packages | No beta, experimental or preview label on either feature. Claim kept. |

## Gaps and open questions
- Azure per-minute rates are not quoted (JavaScript-filled page). The pricing row says "See Azure pricing".
- The Docker page still shows the image tag v1.64.1 while release notes lead with 1.65; no version number is stated on the page for that reason.
- content.js `rating` for Playwright is 9.4 (old hands-on score); the lead should set it to 9.7 when the page is built.
- Screenshots: none (section 2 has no screenshots).
- /cypress-review/ and /selenium-review/ are placeholders; the Alternatives cards don't link them. /playwright-alternatives/ has no page, so no "More options" card.

## Internal link candidates
- https://thedevedit.com/cypress-vs-playwright/ (live): "Cypress vs Playwright"
