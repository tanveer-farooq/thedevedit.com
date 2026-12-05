# Brief: /browserstack-alternatives/ research (Dec 5, 2026)

Page: "The 7 best BrowserStack alternatives for 2026", category Testing & QA, author Sameer Misger.
Evaluation is **docs-based only**: official product pages, docs, pricing pages, trust/security pages. No hands-on test claims.
Every fact must come from a page you fetched today (Dec 5, 2026). If a page did not load, say so and make no claim about it.

## Excluded vendors (never mention, not even as integrations)
See `tech-listicle-team/excluded-vendors.md`. In this category that includes: TestMu AI (formerly LambdaTest), SmartBear (BitBar, CrossBrowserTesting, TestComplete), Tricentis, TestGrid, Pcloudy, Testsigma, Digital.ai, Mabl, ACCELQ, Functionize, BugBug, QA Wolf, QA.tech, Kualitee, TestRail, PractiTest, Zebrunner, testomat.io, aqua cloud, Testiny, Tuskr, Testpad, Testuff, Apptim, Bitrise, CircleCI, Buildkite, Semaphore, Jam, JetBrains, Sentry, Perforce products (BlazeMeter; leave Perfecto out too). GitHub is EXCLUDED (except GitHub Copilot), so "GitHub Actions" may NOT be named.
Allowed: Jenkins, Azure DevOps, GitLab, Bitbucket, Jira, Slack, Microsoft Teams, AWS, Google, Microsoft.
If an integrations list names an excluded vendor, drop that name silently in your notes (mark it "dropped: excluded").

## Rubric (record evidence for every item, found or not found)
1. **Test coverage (30%)**, five items: (a) cloud desktop browsers on Windows and macOS; (b) real iOS devices; (c) real Android devices; (d) iOS simulators or Android emulators; (e) testing local, staging or private apps through a tunnel or private connection.
2. **Framework support (15%)**, five items: Selenium, Playwright, Cypress, Appium, native mobile frameworks (Espresso or XCUITest).
3. **Free and entry access (15%)**: is there a free plan or free trial (what limits)? What is the cheapest published paid plan, per month, and is that monthly or annual billing?
4. **Pricing clarity (15%)**: is the top tier sales-only? Is an entry price published? Is a price per parallel session / per device minute / per user published? Is the entry price shown only with annual billing?
5. **Admin and data controls (25%)**, six items: SSO (SAML), roles / team management (RBAC), audit logs, IP allowlisting or private / dedicated devices, data retention or data residency controls, SOC 2 report (or ISO 27001).

## What to record per tool (write to `research-<group>.md` in this folder)
For each tool, a section with:
- Official name, one-line "what it is", vendor homepage URL, pricing page URL (final URL after redirects).
- Rubric evidence: for each of the items above: FOUND / NOT FOUND, the URL, and a short **verbatim quote** in straight double quotes (copy exactly; keep quotes under 20 words).
- Pricing: every plan name and price exactly as shown (currency, monthly vs annual, what unit: per parallel, per user, per device minute), free tier/trial limits.
- 4 standout features, each with a verbatim quote + URL.
- Integrations: CI/CD, issue trackers, frameworks the vendor's own docs list (URL), excluded vendors removed.
- 3 facts usable as pros and 3 as cons (limitations, gaps, plan gates), each with URL.
- Anything that changed recently (rebrands, retirements, product merges) with URL and date.
Keep notes factual and terse. Do not write article prose.
