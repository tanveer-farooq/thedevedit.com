# Research: Playwright review
Date: 2026-11-15

## Inputs
| Field | Value |
|---|---|
| slug | playwright-review |
| content_type / structure | review / page-structures.md section 2 |
| tools_covered | Playwright (Microsoft; allowed) |
| test_data | not provided. Brief: docs-based only; Our test tab kept as structure note |
| primary_keyword | playwright review (proposed: exact review query; Ahrefs limited to demo keywords) |
| secondary_keywords | is playwright free; playwright pricing; playwright alternatives (proposed) |
| target_audience | QA leads and frontend engineers evaluating an E2E framework (proposed) |
| search_intent | commercial investigation (proposed) |
| byline | TheDevEdit Editorial Team (About block from cypress-vs-playwright/draft.md) |

## Methodology
- Docs-based only: official docs. No hands-on testing, stated on page.
- Same rubric, weights and rules as articles/cypress-vs-playwright/research.md (category standard, page-structures.md 2.3), so scores compare.
- Claim rows P1-P13 located via cypress-vs-playwright/research.md (source map only); quotes confirmed by source-check.mjs fresh fetch on 2026-11-15.
- Alternatives: Cypress (scored 7.6 in the comparison, same rubric), Selenium, Puppeteer, TestCafe (not scored).

### Score sheet (Playwright)
| Criterion | Weight | Score | Rule applied | Evidence |
|---|---|---|---|---|
| Stability | 30% | 10 | auto-wait 5; Trace Viewer free 5 | P4, P6 |
| Authoring speed | 20% | 8.5 | codegen GA 3; Test Agents no beta notice 2; 4 languages 2; CT without table 1.5 | P7, P8, P3, P9 |
| Browser coverage | 20% | 10 | Chromium, Firefox, WebKit 3 each; emulation 1 | P2, P10 |
| CI fit | 15% | 10 | workers 4; sharding 3; Docker 3 | P5, P11 |
| Price at scale | 15% | 10 | no paid plan listed | P5, P12 |

Math: 3.00 + 1.70 + 2.00 + 1.50 + 1.50 = 9.70 → 9.7

## Item dossier
- **Playwright** (playwright.dev, Microsoft copyright): E2E framework for Chromium, Firefox, WebKit on Windows/Linux/macOS; Node.js, Python, Java, .NET; parallel workers, sharding, Trace Viewer, codegen, Test Agents, Docker. No paid plan listed.

## Excluded-vendor check
| Name on page | Company | Listed? | Note |
|---|---|---|---|
| Playwright, .NET | Microsoft | No | allowed |
| Chromium, Chrome, Puppeteer | Google | No | |
| Firefox | Mozilla | No | |
| WebKit, Safari | Apple | No | |
| Cypress | Cypress.io | No | |
| Selenium | Software Freedom Conservancy | No | |
| TestCafe | DevExpress | No | |
| MSTest, NUnit, xUnit | test frameworks (MS / .NET Foundation) | No | quoted from Playwright docs |
| GitHub | GitHub | Yes | not named; licence (code-host only) left out, "open source" not claimed |
| WebdriverIO | OpenJS / Linux Foundation | unsure | left out |

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| P1 | Playwright Test definition | https://playwright.dev/docs/intro | 1 official docs | 2026-11-15 | "Playwright Test is an end-to-end test framework for modern web apps." |
| P2 | Browsers and OS | https://playwright.dev/docs/intro | 1 | 2026-11-15 | "Playwright supports Chromium, WebKit and Firefox on Windows, Linux and macOS" |
| P3 | Languages | https://playwright.dev/docs/languages | 1 | 2026-11-15 | "available in multiple languages that share the same underlying implementation" |
| P3b | .NET base classes | https://playwright.dev/docs/languages | 1 | 2026-11-15 | "Playwright for .NET comes with MSTest, NUnit, xUnit, and xUnit v3 base classes for writing end-to-end tests." |
| P4 | Auto-wait | https://playwright.dev/ | 1 | 2026-11-15 | "Auto-wait and web-first assertions" |
| P5 | Parallel and sharding | https://playwright.dev/docs/test-parallel | 1 | 2026-11-15 | "Playwright Test runs tests in parallel." / "Playwright Test can shard a test suite, so that it can be executed on multiple machines." |
| P6 | Trace Viewer | https://playwright.dev/docs/trace-viewer | 1 | 2026-11-15 | "is a GUI tool that helps you explore recorded Playwright traces after the script has run." |
| P7 | Codegen | https://playwright.dev/docs/codegen | 1 | 2026-11-15 | "the ability to generate tests for you as you perform actions in the browser" |
| P8 | Test Agents | https://playwright.dev/docs/test-agents | 1 | 2026-11-15 | "Playwright comes with three Playwright Test Agents out of the box" |
| P9 | Component testing | https://playwright.dev/docs/test-components | 1 | 2026-11-15 | "Playwright Test can test the components of your web application in isolation." |
| P10 | Device emulation | https://playwright.dev/docs/emulation | 1 | 2026-11-15 | "emulate a real device such as a mobile phone or tablet" |
| P11 | Docker | https://playwright.dev/docs/docker | 1 | 2026-11-15 | "Dockerfile.noble can be used to run Playwright scripts in Docker environment." |
| P12 | Microsoft copyright; no paid plan listed | https://playwright.dev/ | 1 | 2026-11-15 | "Copyright © 2026 Microsoft" |
| P13 | Tagline | https://playwright.dev/ | 1 | 2026-11-15 | "Playwright enables reliable web automation for testing, scripting, and AI agents." |
| A0 | Cypress definition | https://docs.cypress.io/app/get-started/why-cypress | 1 | 2026-11-15 | "Cypress is a quality platform for teams shipping modern web applications." |
| A1 | Selenium | https://www.selenium.dev/documentation/ | 1 | 2026-11-15 | "is an umbrella project for a range of tools and libraries that enable and support the automation of web browsers." |
| A2 | Puppeteer | https://pptr.dev/ | 1 | 2026-11-15 | "is a JavaScript library which provides a high-level API to control Chrome or Firefox over the DevTools Protocol" |
| A3 | TestCafe | https://testcafe.io/documentation/402635/guides/overview/getting-started | 1 | 2026-11-15 | "is an end-to-end testing framework for web applications." |

## Gaps and open questions
- Licence (Apache 2.0) and first release year only on the code host (excluded): left out of At a glance; sidebar keys adapted.
- Planner/generator/healer names come from the Test Agents page (cypress-vs-playwright used the same); confirm in audit if source-check can't match.
- Screenshots marked for the user. No test data, so Our test tab is a structure note.
- Hosted Playwright services not researched; page says none listed on playwright.dev.
| P14 | Old experimental CT packages removed | https://playwright.dev/docs/test-components | 1 | 2026-11-15 | "have been removed and are no longer published" / "stay on Playwright 1.62" |
