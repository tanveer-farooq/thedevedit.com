---
title: "Cypress review 2026"
seo_title: "Cypress Review 2026: Pricing, Browsers and Verdict"
meta_description: "Cypress review 2026: browsers, component testing, Test Replay, Cypress Cloud pricing and limits, scored 7.6/10 from official docs. Checked Dec 2026."
slug: cypress-review
url: /cypress-review/
canonical: https://thedevedit.com/cypress-review/
category: testing
content_type: review
structure: page-structures.md section 2
rubric: playwright-review
author: Sameer Misger
tool: Cypress
visit_url: https://www.cypress.io/pricing
visit_label: cypress.io
primary_keyword: cypress review
secondary_keywords: is cypress free, cypress pricing, cypress cloud pricing, cypress alternatives
search_intent: commercial investigation (proposed)
target_audience: QA leads and frontend engineers evaluating an end-to-end test framework for a JavaScript web app (proposed)
last_updated: 2026-12-07
prices_checked: Dec 07, 2026
item_count: 1
word_count: 899
revision: 1
research: research.md
---

# Cypress review 2026

Cypress is a free JavaScript framework for end-to-end and component tests, with paid Cloud recording. We read its docs and pricing pages to judge who it suits and where it falls short.

`// AT A GLANCE`

| Row | Value |
|---|---|
| Best for | JavaScript teams wanting hosted replays |
| Pricing from | $0 app; Cloud Team $799/yr |
| Free tier | Cloud Starter, 500 results/month |
| Deployment | Local app plus Cypress Cloud (SaaS) |
| Languages | JavaScript and TypeScript only |

`// VERDICT`

Cypress suits JavaScript teams that want official component testing and hosted failure replays, if they accept Cloud-only parallel runs and experimental WebKit.

`// THE REVIEW`

### Why it scores well

The [retry-ability docs](https://docs.cypress.io/app/core-concepts/retry-ability) say "Cypress continues retrying until the timeout is reached," and Test Replay is on the free Starter plan. It lost points on beta authoring tools, experimental WebKit and Cloud-only parallel runs.

### Who it's for

Frontend teams writing tests in JavaScript or TypeScript who want a hosted dashboard for CI failures.

### Standout features

- [Test Replay](https://docs.cypress.io/cloud/features/test-replay) "captures every detail of a continuous integration test run."
- [Component testing](https://docs.cypress.io/app/component-testing/get-started) with official React, Angular, Vue and Svelte mounting libraries.
- [Cypress Studio](https://docs.cypress.io/app/guides/cypress-studio) records real interactions into tests (beta).
- [cy.prompt](https://docs.cypress.io/api/commands/prompt) "turns natural language test steps into executable Cypress commands" (beta).
- Official [Docker images](https://docs.cypress.io/app/continuous-integration/overview) for Linux amd64 and arm64.

### Integrations

[Cypress Cloud](https://docs.cypress.io/cloud/integrations/slack) connects to GitLab, Bitbucket, Jira, Slack and Microsoft Teams; [CI docs](https://docs.cypress.io/app/continuous-integration/overview) cover Azure Pipelines and AWS CodeBuild.

`// PRICING`

| Plan | Price | What you get |
|---|---|---|
| Cypress App | $0 | Its [docs](https://docs.cypress.io/app/get-started/why-cypress) say "The app is free and open source." |
| Cloud Starter | $0 | 10 users, 500 test results a month, 30-day retention, Parallelization and Test Replay |
| Cloud Team | $67/month, billed yearly | "Billed annually at $799" per the [pricing page](https://www.cypress.io/pricing); 50 users, 120k results a year, Flake Detection |
| Cloud Business | $267/month, billed yearly | "Billed annually at $3,199" per the [pricing page](https://www.cypress.io/pricing); adds SSO |
| Cloud Enterprise | Custom | 1.8M test results a year, unlimited users |

Prices as of December 2026, from Cypress's own pricing page with annual billing (monthly billing costs more; the page says annual saves 11%). Extra results cost $6 per 1,000 on Team and $5 per 1,000 on Business, per the plan table on the [pricing page](https://www.cypress.io/pricing).

`// PROS AND CONS`

**Pros**
- Commands and assertions retry automatically until a timeout.
- Free Starter plan includes Test Replay and parallelization.
- Component testing has an official framework support table.
- SOC 2 Type 2 audit for Cypress Cloud.

**Cons**
- WebKit support is marked experimental.
- Parallel runs require recording to Cypress Cloud.
- Tests are JavaScript or TypeScript only.
- One browser at a time, one superdomain per test.

`// SCORE BREAKDOWN`

| Criterion | Weight | Score |
|---|---|---|
| Stability | 30% | 10 |
| Authoring speed | 20% | 6.5 |
| Browser coverage | 20% | 7.5 |
| CI fit | 15% | 5 |
| Price at scale | 15% | 7 |
| Total | 100% | 7.6 |

- Rule: Stability: Documented auto-wait/retrying assertions = 5; failure replay or trace viewer usable with no paid plan = 5. Retries are documented, and Test Replay is "Included" on the free Starter plan per the [pricing page](https://www.cypress.io/pricing), so 10.
- Rule: Authoring speed: Recorder: GA 3, beta 1.5. AI/natural-language authoring: GA 2, beta 1. Languages: 4+ = 2, 1-2 = 1 (JS and TS count as one). Component testing: official framework support table = 3, documented without a table = 1.5 (max 10). Both tools beta.
- Rule: Browser coverage: Chromium, Firefox, WebKit: 3 each if documented as supported, 1.5 if marked experimental. Documented mobile device emulation = 1. The [browser docs](https://docs.cypress.io/app/references/launching-browsers) say "Cypress has experimental support for WebKit, Safari's browser engine," and cy.viewport presets set only width and height, so 7.5.
- Rule: CI fit: Parallel workers on one machine with no service = 4; multi-machine split with no hosted service = 3 (with a free hosted account = 2); official Docker image = 3. The [CI docs](https://docs.cypress.io/app/continuous-integration/overview) say "Parallelization requires recording to Cypress Cloud"; free Starter 2, Docker 3.
- Rule: Price at scale: No paid plan needed for parallel runs at any volume = 10; free tier capped, paid from up to $100/month = 7; above = 4. Starter stops at 500 results a month, and Team starts at $67/month billed yearly, so 7.

`// ALTERNATIVES`

- **[Playwright](/playwright-review/)**: Microsoft's free framework for Chromium, Firefox and WebKit, in four languages. See [Cypress vs Playwright](/cypress-vs-playwright/).
- **Selenium**: [W3C WebDriver tooling](https://www.selenium.dev/documentation/) for teams that write tests in Java, Python or C#.
- **Puppeteer**: a [JavaScript library](https://pptr.dev/) for scripting Chrome or Firefox, with no test dashboard. More in [Cypress alternatives](/cypress-alternatives/).

`// FAQ`

**Is Cypress free?**
Yes, the Cypress App is free and open source. Cypress Cloud has a free Starter plan with 500 test results a month, and paid Cloud plans start at $799 a year (as of December 2026).

**Does Cypress support Safari?**
Only through WebKit, Safari's engine, and that support is experimental. The [browser docs](https://docs.cypress.io/app/references/launching-browsers) say "Cypress currently supports Chrome-family browsers (including Edge and Chrome for Testing) and Firefox, plus experimental WebKit."

**Can Cypress test flows that open a new tab?**
Yes, with a plugin. The [trade-offs page](https://docs.cypress.io/app/references/trade-offs) says "To test a flow that opens a new tab or popup in the same browser, use the @cypress/puppeteer plugin."

**Which Node.js versions does Cypress need?**
Node.js 22, 24 or 26 and later. The [install docs](https://docs.cypress.io/app/get-started/install-cypress) list "Node.js 22.x, 24.x, >=26.x" and macOS 13.5 or later, recent Linux and Windows.

**Does Cypress Cloud offer single sign-on?**
Yes, on higher plans. Cypress's [security page](https://www.cypress.io/security) says "Enterprise SSO (SAML2) is available to Business and Enterprise customers." The Team plan has no SAML SSO.

**About the author**

Sameer Misger, Writer and reviewer, AI and developer tools. Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first.
