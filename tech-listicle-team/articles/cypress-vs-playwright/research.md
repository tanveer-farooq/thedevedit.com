# Research: Cypress vs Playwright
Date: 2026-11-15

## Inputs
| Field | Value |
|---|---|
| slug | cypress-vs-playwright (alphabetical, page-structures.md section 0) |
| content_type / structure | compare / page-structures.md section 3 |
| tools_covered | Cypress, Playwright (both allowed per excluded-vendors.md) |
| test_data | not provided. Brief: docs-based only, drop every "our test" section |
| primary_keyword | cypress vs playwright (proposed: the exact head-to-head query; Ahrefs not called, account limited to demo keywords per MEMORY) |
| secondary_keywords | playwright vs cypress; cypress or playwright; cypress vs playwright pricing (proposed: natural variants) |
| target_audience | QA leads and frontend engineers choosing an end-to-end test framework for a web app (proposed: B2B default) |
| search_intent | commercial investigation (proposed: "X vs Y" queries compare before adopting) |
| byline | TheDevEdit Editorial Team (queue.md standing rule 3) |
| item_count | 2 |
| category | testing |

## Search intent and SERP notes
- Readers want: browser coverage (WebKit/Safari), languages, speed/parallelism, debugging, cost of Cypress Cloud, a verdict per team type.
- Gaps to fill: many comparisons predate Playwright Test Agents, cy.prompt (beta), Cypress WebKit status and current Cypress Cloud prices. Prices here checked Nov 15, 2026.

## Methodology
- Docs-based only: official docs, pricing and security pages. No hands-on testing. OUR TEST section kept as a structure note.
- Rubric uses the category's standard criteria and weights (page-structures.md 3.5), each with a literal docs rule. Weights sum to 100%.
- Alternatives: Selenium, Puppeteer, TestCafe; vendors not on excluded-vendors.md; not scored. WebdriverIO left out (OpenJS Foundation sits under the Linux Foundation, which is excluded; unsure, so dropped).

### Rubric (docs-based, literal)
| Criterion | Weight | Rule |
|---|---|---|
| Stability | 30% | Documented auto-wait/retrying assertions = 5; failure replay or trace viewer usable with no paid plan = 5 |
| Authoring speed | 20% | Recorder: GA 3, beta 1.5. AI/natural-language authoring: GA 2, beta 1. Languages: 4+ = 2, 1-2 = 1 (JS and TS count as one). Component testing: official framework support table = 3, documented without a table = 1.5 (max 10) |
| Browser coverage | 20% | Chromium, Firefox, WebKit: 3 each if documented as supported, 1.5 if marked experimental. Documented mobile device emulation = 1 |
| CI fit | 15% | Parallel workers on one machine with no service = 4; multi-machine split with no hosted service = 3 (with a free hosted account = 2); official Docker image = 3 |
| Price at scale | 15% | No paid plan needed for parallel runs at any volume = 10; free tier capped, paid from up to $100/month = 7; above = 4 |

### Score sheet
| Criterion | Cypress | Evidence | Playwright | Evidence |
|---|---|---|---|---|
| Stability | 10 (retry-ability 5; Test Replay on free Starter 5) | C7, C4, C10 | 10 (auto-wait 5; Trace Viewer 5) | P4, P6 |
| Authoring speed | 6.5 (Studio beta 1.5; cy.prompt beta 1; JS/TS 1; CT table 3) | C11, C12, C8, C13 | 8.5 (codegen 3; Test Agents, no beta notice, 2; 4 languages 2; CT documented without table 1.5) | P7, P8, P3, P9 |
| Browser coverage | 7.5 (Chrome-family 3, Firefox 3, WebKit experimental 1.5; no device emulation found 0) | C5 | 10 (Chromium, Firefox, WebKit 9; emulation 1) | P2, P10 |
| CI fit | 5 (one-machine parallel not found 0; multi-machine needs Cloud recording, free Starter 2; Docker images 3) | C9, C14, C4 | 10 (workers 4; sharding 3; Docker 3) | P5, P11 |
| Price at scale | 7 (Starter 500 results/month; Team $67/month billed annually) | C4 | 10 (no paid plan listed on playwright.dev; parallel and sharding built in) | P5, P12 |

Math (weights 0.30, 0.20, 0.20, 0.15, 0.15):
- Cypress: 3.00 + 1.30 + 1.50 + 0.75 + 1.05 = 7.60 → 7.6
- Playwright: 3.00 + 1.70 + 2.00 + 1.50 + 1.50 = 9.70 → 9.7

## Item dossiers
- **Cypress** (Cypress.io): free open-source App for E2E and component tests, plus paid Cypress Cloud (recording, parallelization, Test Replay, analytics). JS/TS. Chrome-family, Firefox, WebKit experimental.
- **Playwright** (Microsoft): E2E framework for Chromium, Firefox, WebKit; Node.js, Python, Java, .NET. Built-in parallel workers, sharding, Trace Viewer, codegen, Test Agents. No paid plan listed on playwright.dev.

## Excluded-vendor check
| Name on page | Company | Listed? | Note |
|---|---|---|---|
| Cypress | Cypress.io | No | |
| Playwright | Microsoft | No | Microsoft allowed |
| Chrome, Chromium, Puppeteer | Google | No | |
| Firefox | Mozilla | No | |
| WebKit, Safari | Apple | No | |
| Edge, VS Code, .NET | Microsoft | No | |
| React, Vue, Angular, Svelte, Next.js | various | No | Next.js is Vercel (not listed) |
| Selenium | Software Freedom Conservancy | No | Alternative |
| TestCafe | DevExpress | No | Alternative |
| GitHub (login, Actions) | GitHub | **Yes, excluded** | Appears in Cypress security page and CI docs; NOT named on page |
| WebdriverIO | OpenJS Foundation | Unsure (Linux Foundation) | Left out |

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| C1 | Cypress definition | https://docs.cypress.io/app/get-started/why-cypress | 1 official docs | 2026-11-15 | "Cypress is a quality platform for teams shipping modern web applications." |
| C2 | Cypress App is free, open source | https://docs.cypress.io/app/get-started/why-cypress | 1 | 2026-11-15 | "The app is free and open source." |
| C3 | Cypress Cloud is paid | https://docs.cypress.io/app/get-started/why-cypress | 1 | 2026-11-15 | "a paid service for recording tests, surfacing test results, and providing test analytics." |
| C4 | Cloud plans: Starter free 500 results/month, 10 users, parallelization and Test Replay on all plans; Team $67/month billed annually at $799, 120k results/year; Business $267/month billed annually at $3,199, SSO; Enterprise custom; Flake Detection from Team; UI Coverage and Accessibility add-ons | https://www.cypress.io/pricing | 1 pricing | 2026-11-15 | "Billed annually at $799" / "Billed annually at $3,199" / "Custom pricing" |
| C5 | Cypress browsers incl. WebKit experimental | https://docs.cypress.io/app/references/launching-browsers | 1 | 2026-11-15 | "Cypress has experimental support for WebKit, Safari's browser engine." |
| C6 | One browser at a time | https://docs.cypress.io/app/references/trade-offs | 1 | 2026-11-15 | "You cannot use Cypress to drive two browsers at the same time." |
| C6b | Single superdomain per test | https://docs.cypress.io/app/references/trade-offs | 1 | 2026-11-15 | "Each test is bound to a single superdomain." |
| C6c | New tabs need plugin | https://docs.cypress.io/app/references/trade-offs | 1 | 2026-11-15 | "To test a flow that opens a new tab or popup in the same browser, use the @cypress/puppeteer plugin" |
| C7 | Retry-ability | https://docs.cypress.io/app/core-concepts/retry-ability | 1 | 2026-11-15 | "Often a Cypress command has built-in assertions that will cause the command to be retried until they pass." |
| C8 | TypeScript | https://docs.cypress.io/app/tooling/typescript-support | 1 | 2026-11-15 | "Cypress ships with official type declarations for TypeScript." |
| C9 | Parallel needs Cloud recording | https://docs.cypress.io/app/continuous-integration/overview | 1 | 2026-11-15 | "Parallelization requires recording to Cypress Cloud" |
| C10 | Test Replay | https://docs.cypress.io/cloud/features/test-replay | 1 | 2026-11-15 | "Test Replay in Cypress Cloud allows developers to accurately and efficiently debug failed and flaky" |
| C11 | Studio beta | https://docs.cypress.io/app/guides/cypress-studio | 1 | 2026-11-15 | "Cypress Studio lets you generate and extend E2E tests by recording real interactions in your app." / "Studio is in beta" |
| C12 | cy.prompt beta, needs Cloud | https://docs.cypress.io/api/commands/prompt | 1 | 2026-11-15 | "turns natural language test steps into executable Cypress commands." / "Requires Cypress Cloud account and/or valid record key." |
| C13 | Component testing frameworks | https://docs.cypress.io/app/component-testing/get-started | 1 | 2026-11-15 | "Cypress Component Testing mounts your components directly in a real browser" (table: React, Next.js, Vue, Angular, Svelte Alpha) |
| C14 | Docker images | https://docs.cypress.io/app/continuous-integration/overview | 1 | 2026-11-15 | "Cypress supports the use of Docker through the provisioning of official Cypress Docker images." |
| C15 | SOC 2 Type 2 | https://www.cypress.io/security | 1 trust page | 2026-11-15 | "SOC 2 Type 2 audited annually" |
| C16 | SAML SSO on Business/Enterprise | https://www.cypress.io/security | 1 | 2026-11-15 | "Enterprise SSO (SAML2) is available to Business and Enterprise customers." |
| P1 | Playwright Test definition | https://playwright.dev/docs/intro | 1 | 2026-11-15 | "Playwright Test is an end-to-end test framework for modern web apps." |
| P2 | Browsers and OS | https://playwright.dev/docs/intro | 1 | 2026-11-15 | "Playwright supports Chromium, WebKit and Firefox on Windows, Linux and macOS" |
| P3 | Languages | https://playwright.dev/docs/languages | 1 | 2026-11-15 | "Playwright is available in multiple languages that share the same underlying implementation." (Node.js, Python, Java, .NET) |
| P3b | .NET base classes | https://playwright.dev/docs/languages | 1 | 2026-11-15 | "Playwright for .NET comes with MSTest, NUnit, xUnit, and xUnit v3 base classes for writing end-to-end tests." |
| P4 | Auto-wait | https://playwright.dev/ | 1 | 2026-11-15 | "Auto-wait and web-first assertions" |
| P5 | Parallel workers and sharding | https://playwright.dev/docs/test-parallel | 1 | 2026-11-15 | "Playwright Test runs tests in parallel." / "Playwright Test can shard a test suite, so that it can be executed on multiple machines." |
| P6 | Trace Viewer | https://playwright.dev/docs/trace-viewer | 1 | 2026-11-15 | "Playwright Trace Viewer is a GUI tool that helps you explore recorded Playwright traces after the script has run." |
| P7 | Codegen | https://playwright.dev/docs/codegen | 1 | 2026-11-15 | "Playwright comes with the ability to generate tests for you as you perform actions in the browser" |
| P8 | Test Agents | https://playwright.dev/docs/test-agents | 1 | 2026-11-15 | "Playwright comes with three Playwright Test Agents out of the box" |
| P9 | Component testing | https://playwright.dev/docs/test-components | 1 | 2026-11-15 | "Playwright Test can test the components of your web application in isolation." |
| P10 | Device emulation | https://playwright.dev/docs/emulation | 1 | 2026-11-15 | "emulate a real device such as a mobile phone or tablet." |
| P11 | Docker | https://playwright.dev/docs/docker | 1 | 2026-11-15 | "Dockerfile.noble can be used to run Playwright scripts in Docker environment." |
| P12 | Made by Microsoft; no paid plan listed | https://playwright.dev/ | 1 | 2026-11-15 | "Copyright © 2026 Microsoft" |
| P13 | Tagline | https://playwright.dev/ | 1 | 2026-11-15 | "Playwright enables reliable web automation for testing, scripting, and AI agents." |
| A1 | Selenium | https://www.selenium.dev/documentation/ | 1 | 2026-11-15 | "Selenium is an umbrella project for a range of tools and libraries that enable and support the automation of web browsers." |
| A2 | Puppeteer | https://pptr.dev/ | 1 | 2026-11-15 | "Puppeteer is a JavaScript library which provides a high-level API to control Chrome or Firefox over the DevTools Protocol" |
| A3 | TestCafe | https://testcafe.io/documentation/402635/guides/overview/getting-started | 1 | 2026-11-15 | "TestCafe is an end-to-end testing framework for web applications." |

## Gaps and open questions
- No sibling claim rows existed for these tools; all rows fetched fresh 2026-11-15. Cache had no entries.
- Cypress Cloud monthly-billing prices not shown on the pricing page (annual toggle only); page lists annual.
- Playwright license (Apache 2.0) is stated on its code-host repo, which is an excluded vendor, so the page says only that playwright.dev lists no paid plan.
- Hosted Playwright services (for example on Azure) not researched; not on the page.
- Final URLs after redirects: WebFetch did not report redirects for these URLs; source-check.mjs should confirm. The TestCafe getting-started URL redirects; the final URL is used.
- Scores, author bio and screenshots: house byline per queue.md; `{{author_bio}}` left.
