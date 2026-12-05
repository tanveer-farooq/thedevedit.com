# Research: Sauce Labs + TestingBot (fetched Dec 5, 2026)

Method: WebFetch plus Apify web-fetch (raw markdown) on vendor pages only. Quotes marked [raw] were checked against raw page markdown; others come from WebFetch quoting the page. No third-party sources. Docs-based only, no hands-on claims.

Excluded vendors dropped from integration lists below are marked "dropped: excluded".

---

## 1. Sauce Labs

- Official name: Sauce Labs
- What it is: cloud testing platform for web and mobile apps (virtual browsers, emulators/simulators, real devices). The pricing page brands it as "AURA: the AI-Unified Release Assurance platform" [raw] (https://saucelabs.com/pricing)
- Homepage: https://saucelabs.com
- Pricing page (final URL): https://saucelabs.com/pricing
- Docs: https://docs.saucelabs.com
- Trust center: https://trust.saucelabs.com/

### Rubric evidence

**1. Test coverage**
- (a) Desktop browsers on Windows and macOS: FOUND. https://docs.saucelabs.com/web-apps/automated-testing/cypress/ table rows "**Windows:** 10, 11" and "**macOS:** 13, 14\*, 15\*†, 26\*†" [raw]. Also https://saucelabs.com/platform/supported-browsers-devices lists "Desktop - Mac Desktop - Windows Desktop - Linux" (version fields on that page did not render: "Loading supported systems...").
- (b) Real iOS devices: FOUND. https://saucelabs.com/platform/supported-browsers-devices: "including 1700+ emulators and simulators, and 7500+ iOS and Android real devices"
- (c) Real Android devices: FOUND. Same quote/URL as (b).
- (d) Simulators/emulators: FOUND. https://docs.saucelabs.com/mobile-apps/automated-testing/appium/: "Whether you plan to test on virtual devices (Android Emulator or iOS Simulator) or real devices"
- (e) Tunnel/private connection: FOUND. https://docs.saucelabs.com/secure-connections/sauce-connect-5/: "Sauce Connect 5 is a secure tunneling solution that enables you to safely test applications behind firewalls". Live testing: https://docs.saucelabs.com/web-apps/live-testing/live-cross-browser-testing/: "Select a Sauce Connect Proxy if your website is hosted on a private network, localhost, or behind a firewall." Pricing page "Every plan includes" list: "Secure local tunneling" [raw].

**2. Framework support**
- Selenium: FOUND. https://docs.saucelabs.com/web-apps/automated-testing/selenium/: "The Selenium browser automation tool allows you to write test code that runs through all the possible actions in your web app"
- Playwright: FOUND. https://docs.saucelabs.com/web-apps/automated-testing/playwright/: "Playwright is a testing framework that you can use to test your web apps remotely on Sauce Labs Cloud using the saucectl CLI"
- Cypress: FOUND. https://docs.saucelabs.com/web-apps/automated-testing/cypress/: "is an end-to-end JavaScript testing framework that you can use to test your web apps remotely on Sauce Labs cloud" [raw]
- Appium: FOUND. https://docs.saucelabs.com/mobile-apps/automated-testing/appium/: "Whether you are using Appium, Espresso, or XCUITest to run your mobile automation test scripts,"
- Espresso / XCUITest: FOUND. https://docs.saucelabs.com/mobile-apps/automated-testing/espresso-xcuitest/: "Sauce Labs uses its framework agnostic test orchestrator saucectl to execute Espresso and XCUITest tests". Gap: "automated tests for simulators are not supported at this time" (XCUITest).
- Also listed on https://docs.saucelabs.com/overview/: TestCafe, AltTester.

**3. Free and entry access**
- Free trial: FOUND. https://saucelabs.com/sign-up: "Your free 28-day trial includes" / "60 Automated and Live Testing minutes" / "3 Virtual Machines in parallel" / "No credit card required". No permanent free plan found.
- Cheapest paid plan: "Live Testing" on "Virtual & Real Devices": "$39" "per month, billed annually"; "$49 month-to-month" [raw]. https://saucelabs.com/pricing
- Unit ambiguity: card shows "Parallel tests" stepper defaulting to 5, "Min 1 · max 5" [raw]. Page does not state whether $39 is per parallel test or total. Do not claim either.

**4. Pricing clarity**
- Top tier sales-only: YES. "Enterprise & high volume" -> "Request a demo"; "Enterprise plans are built around your team's needs." [raw]
- Entry price published: YES ($39 annual / $49 monthly).
- Per-parallel / per-minute / per-user price: NOT FOUND as an explicit unit. Every plan includes "Unlimited users" and "Unlimited testing minutes" [raw]; parallel count is a stepper with no per-unit label.
- Entry price only with annual billing? NO. Monthly price also shown ("$49 month-to-month"). "Save up to 25% with annual billing" [raw].
- Web / Mobile App / Web & Mobile App tabs exist on the page but the fetched content shows the same Live Testing card for all.

**5. Admin and data controls**
- SSO (SAML): FOUND, Enterprise only. https://docs.saucelabs.com/basics/sso/setting-up-sso/: "Single Sign-On (SSO) via SAML 2.0 protocol"; page labeled "Enterprise Plans only". IdPs with preconfigured apps: Auth0, Google, Microsoft Azure AD, Okta, OneLogin, PingOne. JIT: "New users can sign up via SP or IdP-initiated SSO and the new accounts at Sauce Labs will be created automatically." Pricing page Enterprise: "SSO: Okta, AD, OneLogin, Ping" [raw].
- Roles / team management: FOUND, Enterprise only. https://docs.saucelabs.com/basics/acct-team-mgmt/managing-user-info/: "Only organization admins can change any user's role, while team admins can change roles for users within their own team." Roles: Organization Admin, Team Admin, Team Member. Page labeled "Enterprise Plans only". Pricing Enterprise: "Team & concurrency management" [raw].
- Audit logs: NOT FOUND for the testing cloud. Only: https://docs.saucelabs.com/basics/acct-team-mgmt/org-settings/: "Mode changes are logged with timestamp and actor for auditability." [raw] (concurrency mode only). A full audit log exists only for the separate App Distribution product: https://docs.saucelabs.com/app-distribution/organization/audit-log/: "The Audit Log records significant actions performed within your organization." Trust center does not mention audit logs.
- IP allowlisting / private devices: FOUND (private devices + IP ranges; no customer-configurable login IP allowlist found).
  - Private devices: https://docs.saucelabs.com/mobile-apps/supported-devices/: "a dedicated pool of devices just for your organization", labeled "Enterprise Only". Pricing Enterprise: "Private device cloud" [raw].
  - IP ranges for allowlisting outgoing traffic: https://docs.saucelabs.com/basics/data-center-endpoints/ (lists per-region IP ranges; WebFetch paraphrase, no verbatim quote captured).
  - IPSec: https://docs.saucelabs.com/secure-connections/ipsec-vpn/: "Sauce IPSec Proxy is available as an add-on for Enterprise plans only."
  - Org security setting "Require Sauce Connect Proxy/VPN" (Enterprise only) [raw], https://docs.saucelabs.com/basics/acct-team-mgmt/org-settings/
- Data retention / residency: FOUND (residency); retention controls NOT FOUND.
  - Residency: https://docs.saucelabs.com/basics/data-center-endpoints/ lists "US West 1", "US East 4", "EU Central 1", "Asia South 2"; data center determines "The location of the servers where your tests are run." Note: "Virtual Device Testing is not available in US East 4 and Asia South 2." Pricing Enterprise: "US & EU data centers" [raw].
  - Retention: trust center lists only control statements "Data retention procedures established." and "Customer data deleted upon leaving." (https://trust.saucelabs.com/). No customer-configurable retention setting found in org settings docs.
- SOC 2 / ISO 27001: FOUND. https://saucelabs.com/pricing: "Independently audited. Reports available in our Trust Center" with badges "SOC 2 Type II", "ISO 27001", "ISO 27701", "ISO 42001", "CSA STAR L1" [raw]. Trust center lists "ISO/IEC 27001: 2022"; scope note: "New products; not in scope for 2025 certifications."

### Pricing (exact, https://saucelabs.com/pricing) [raw]
- Live Testing (Virtual & Real Devices): "$39" "per month, billed annually"; "$49 month-to-month"; "Parallel tests" "Min 1 · max 5". Includes Sauce AI "Included", Sauce Visual "Included".
- Every plan includes: "Unlimited users", "Unlimited testing minutes", "Debugging tools & device logs", "Videos & screenshots of tests", "Secure local tunneling", "Secure, single-use sessions", "Unified analytics & insights", "REST API access".
- Enterprise & high volume: no price; "Request a demo". Includes "Any number of parallel tests", "Private device cloud", "Thousands of VMs & real devices", "US & EU data centers", "SOC 2, ISO 27001 and more", "SSO: Okta, AD, OneLogin, Ping", "Sauce IPSec Proxy", "AI Test Authoring Agent", "Dedicated CSM + monthly QBRs".
- Sauce Visual: "Included: 500 snapshots / mo. Upgrade: 10,000 / mo for $79."
- Sauce Mobile App Distribution: "Available as a standalone product. Contact sales for pricing."
- Sauce Error Reporting: "Available as a standalone product. Included with Enterprise."
- Billing: "Monthly renews automatically and can be cancelled anytime; annual is discounted and charged up front."
- Currency shown only as "$" (USD not spelled out).
- Trial: 28 days, 60 minutes, 3 VMs in parallel, no card (https://saucelabs.com/sign-up).

### Standout features
1. Large device/emulator pool: "including 1700+ emulators and simulators, and 7500+ iOS and Android real devices" (https://saucelabs.com/platform/supported-browsers-devices)
2. Visual testing bundled: "Included: 500 snapshots / mo." [raw] (https://saucelabs.com/pricing)
3. Admin-enforced tunneling: "All network traffic from real devices, virtual platforms (browsers, emulators, and simulators) MUST go through a Sauce Connect Proxy or IPSec VPN tunnel." [raw] (https://docs.saucelabs.com/basics/acct-team-mgmt/org-settings/) Enterprise only.
4. Regional data centers: "US West 1", "US East 4", "EU Central 1", "Asia South 2" (https://docs.saucelabs.com/basics/data-center-endpoints/)

### Integrations (vendor docs)
- CI/CD: Jenkins, Azure (DevOps), Bitbucket, GitLab, Travis CI (https://docs.saucelabs.com/ci/ ; https://docs.saucelabs.com/basics/integrations/jenkins/ , /azure/ , /bitbucket/ , /gitlab/). Dropped: excluded (CircleCI, TeamCity, GitHub Actions).
- Issue tracking / chat: Jira ("The Sauce Labs integration with Jira lets you create Jira tickets directly from your Sauce Labs test results", https://docs.saucelabs.com/basics/integrations/jira/), Slack (https://docs.saucelabs.com/basics/integrations/slack/), webhooks.
- Other listed in docs sitemap: Appdome, Eggplant, Evinced, UiPath, WonderProxy. Dropped: excluded (TestRail, Tosca, Deque, Sumo Logic).
- Frameworks: Selenium, Appium, Espresso, XCUITest, Cypress, TestCafe, Playwright, AltTester (https://docs.saucelabs.com/overview/).

### Pros (facts)
1. Monthly billing available for the entry plan, not annual-only: "$49 month-to-month" [raw] (https://saucelabs.com/pricing)
2. Unlimited users and minutes on every plan: "Unlimited users", "Unlimited testing minutes" [raw] (https://saucelabs.com/pricing)
3. Independent certifications: "SOC 2 Type II", "ISO 27001" badges with reports in Trust Center [raw] (https://saucelabs.com/pricing)

### Cons (facts)
1. Self-serve plan caps parallelism: "Min 1 · max 5" [raw]; more needs "Need more? Contact sales" (https://saucelabs.com/pricing)
2. SSO, roles/team management and security settings are "Enterprise Plans only" (https://docs.saucelabs.com/basics/sso/setting-up-sso/ ; https://docs.saucelabs.com/basics/acct-team-mgmt/managing-user-info/ ; https://docs.saucelabs.com/basics/acct-team-mgmt/org-settings/)
3. No XCUITest on simulators: "automated tests for simulators are not supported at this time" (https://docs.saucelabs.com/mobile-apps/automated-testing/espresso-xcuitest/). Also: "*macOS 14+ requires an appropriate subscription." [raw] (https://docs.saucelabs.com/web-apps/automated-testing/cypress/)

### Recent changes
- Sauce Connect 4 retired: "After July 31, 2026, Sauce Labs will no longer accept traffic from Sauce Connect 4." End of Support Jan 31, 2026; End of Life Jul 31, 2026. (https://docs.saucelabs.com/secure-connections/sauce-connect-4/) Sauce Connect 5 is current.
- Old SSO flow deprecated: "This SSO flow has been `deprecated`." [raw]; migration guide at https://docs.saucelabs.com/basics/sso/migration-from-deprecated-sso/ (no date stated).
- Platform branding on pricing page: "AURA: the AI-Unified Release Assurance platform" [raw] (no date stated).

### Pages that failed / partial
- https://saucelabs.com/platform/supported-browsers-devices: loaded but OS/browser version fields did not render ("Loading supported systems..."). Counts quoted above came from static text.
- Apify rendered fetch (wait) of https://saucelabs.com/pricing timed out; static fetch worked. Per-tab (Web / Mobile) prices could not be confirmed.
- Direct curl to docs.saucelabs.com failed (network), Apify worked.

---

## 2. TestingBot

- Official name: TestingBot
- What it is: cloud grid for cross-browser and mobile app testing (desktop browsers, real iOS/Android devices, simulators/emulators). "TestingBot powers cross-browser, mobile and AI-driven testing for global engineering teams." [raw] (https://testingbot.com/enterprise)
- Homepage: https://testingbot.com
- Pricing page (final URL): https://testingbot.com/pricing
- Docs: https://testingbot.com/support
- Trust center: https://trust.testingbot.com/

### Rubric evidence

**1. Test coverage**
- (a) Desktop browsers on Windows and macOS: FOUND. https://testingbot.com/pricing: "Real Browsers on Windows, macOS and Linux" [raw]. https://testingbot.com/support/web-automate/browsers lists Windows 11/10/8.1/8/7 and macOS Tahoe, Sequoia, Sonoma, etc.; intro "Below is a list of 7027 combinations available for testing."
- (b) Real iOS devices: FOUND. https://testingbot.com/support/app-automate/xcuitest: "TestingBot provides a grid of physical iOS devices in the cloud, ready to run your XCUITests."
- (c) Real Android devices: FOUND. https://testingbot.com/support/app-automate/devices: "Run Appium, Espresso and XCUITest automation on our farm of real Android and iOS devices."
- (d) Simulators/emulators: FOUND. https://testingbot.com/support/app-automate/appium: "alongside iOS simulators and Android emulators for fast iteration." Pricing PAYG: "iOS & Android devices + sim/emu" [raw].
- (e) Tunnel: FOUND. https://testingbot.com/support/tunnel: "A free, open-source secure proxy that lets you run Selenium, Cypress, Playwright, Puppeteer and Appium tests against" (localhost, staging, behind firewall/VPN). Pricing "All plans include": "Local testing" [raw].

**2. Framework support**
- Selenium: FOUND. https://testingbot.com/support/web-automate/selenium: "TestingBot is a Selenium testing cloud that runs your WebDriver tests on 6100+ real desktop browsers"
- Playwright: FOUND. https://testingbot.com/support/web-automate/playwright: "Run your Playwright suite on real browsers, in parallel."
- Cypress: FOUND. https://testingbot.com/support/web-automate/cypress: "TestingBot has a CLI tool that will run your Cypress tests on the TestingBot browser grid."
- Appium: FOUND. https://testingbot.com/support/app-automate/appium: "Appium is the open-source W3C WebDriver framework for native, hybrid and mobile-web applications."
- Espresso / XCUITest: FOUND. https://testingbot.com/support/app-automate/espresso: "TestingBot provides access to Android physical devices and Android emulators, capable of running your Android Espresso tests." XCUITest: see (b).

**3. Free and entry access**
- Free plan: FOUND. https://testingbot.com/pricing FAQ: "Our free plan includes 100 testing minutes, so you can try the service without paying anything." [raw]; "No, you do not need a credit card." [raw]. No duration stated. Open-source: "open-source projects can apply for a free TestingBot plan." [raw]
- Cheapest paid plan: "Live" — "$20/month" "Billed annually"; "Or $30 month-to-month" [raw]. Manual testing only, 1 user at that price (seat selector "1 User 2 Users 4 Users 10 Users 25 Users").
- Cheapest automated plan: "Automated" — "$50/month" "Billed annually"; "Or $70 month-to-month"; "1000 minutes Automated / month" [raw].
- PAYG alternative: "1,000 minutes - $60" one-time, "Cost per Minute $0.06", "Parallel Sessions 1", "Never Expires" [raw].
- CURRENCY NOTE: currency appears to vary by visitor location. Apify fetch showed "$20/month" / "Checkout charges $30/month today, billed monthly." WebFetch (same day) showed "€20/month" / "Checkout charges €30/month today, billed monthly. Cancel anytime." Numbers identical. Page also says: "Prices exclude VAT. EU customers pay 21% VAT unless they enter a valid VAT number from another EU country at checkout." [raw]. Article should state the number with the currency caveat or say "20 per month (USD or EUR depending on region)".

**4. Pricing clarity**
- Top tier sales-only: YES. "Enterprise" — "For Premium features & Enterprise-grade security", "10+ Parallel Tests", "Contact us" [raw].
- Entry price published: YES.
- Per-unit price: YES. Per user (Live seat selector), per parallel/minute tiers (Automated "1 Parallel Test - 1,000 minutes" ... "24 Parallel Tests - 20,000 minutes"), per minute on PAYG ("$0.06") [raw]. Note: the page shows the 1-parallel / 1-user headline; prices for higher tiers sit behind selectors not shown in the fetched text.
- Entry price only with annual billing? NO. Monthly price shown alongside ("Or $30 month-to-month").

**5. Admin and data controls**
- SSO (SAML): FOUND, Enterprise. https://testingbot.com/support/team/sso: "TestingBot supports Identity Provider (IdP)-initiated and Service Provider (SP)-initiated Single Sign-On" (SAML 2.0; preconfigured Microsoft Entra and Okta; custom IdP via metadata). Plan gate: pricing table row "SAML 2.0 Single sign-on (SSO)" shows only TWO "—" cells across Live/Automated/Pro [raw], so one non-Enterprise plan may tick it (ambiguous; do not claim). Enterprise card lists "Single Sign On" [raw]; trust center: "Enterprise plans support SAML 2.0 SSO with Okta, Azure AD, OneLogin". SCIM: "SCIM (System for Cross-domain Identity Management, version 2.0) lets your identity provider manage who is on your TestingBot team." (https://testingbot.com/support/team/scim; requires SAML SSO + paid plan).
- Roles / RBAC: FOUND, Enterprise. https://testingbot.com/support/team/rbac: "Role-based access control (RBAC) lets you control what each member of your team can see and do." / "Role-based access control is available on the Enterprise plan." Roles: IAM "Owner, Admin, and User"; RBAC "Admin, User, and Viewer, plus any custom roles". Basic "Team management" listed under "All plans include" [raw] (pricing).
- Audit logs: FOUND. https://testingbot.com/support/team/audit-logs: "Audit logs provide a comprehensive record of all activities performed by team members in your TestingBot organization." / "Audit logs are retained for 400 days." / "You can export all audit logs in `.CSV` format." No plan gate stated on page (org admins only).
- IP allowlisting / private devices: FOUND.
  - https://testingbot.com/support/team/ip-allowlist: "The IP allowlist lets the owner of a team account limit where the team can use TestingBot from." / "It is available on paid plans." (dashboard + REST API; grid sessions not checked).
  - Pricing table "IP Whitelisting (inbound & outbound)" shows "—" for Live/Automated/Pro [raw]; enterprise page: "IP whitelisting (inbound and outbound) and the encrypted TestingBot Tunnel keep test traffic..." [raw]. So network-level inbound/outbound whitelisting = Enterprise; dashboard/API allowlist = paid plans.
  - Private devices: https://testingbot.com/enterprise/private-device-cloud: "Private Real Device Cloud, dedicated to your team." Pricing: "Our Enterprise plan supports private cloud. We do not yet support on-premise deployments." [raw]
- Data retention / residency: FOUND.
  - Retention: https://trust.testingbot.com/: "Default retention is 30 days for test logs, video recordings and screenshots." Enterprise: "Pick exact data retention windows per asset type." [raw] and "Disable logging or recording per test." [raw] (https://testingbot.com/enterprise)
  - Residency: trust center: "TestingBot is built and hosted exclusively in Europe." Enterprise page: "All test artefacts stay on European-hosted infrastructure." [raw]. Caveat in trust center: AI features send certain data to US-based subprocessors.
- SOC 2 / ISO 27001: NOT FOUND (explicitly absent). https://trust.testingbot.com/: "TestingBot is not certified to ISO/IEC 27001 or SOC 2"; "our control set is modelled on ISO/IEC 27001:2022 Annex A." Enterprise page badge "ISO 27001" captioned "Aligned controls" [raw]. Has CSA STAR Level 1: "registered with the Cloud Security Alliance STAR Level 1 program" (self-assessment). Do not call TestingBot ISO 27001 certified.

### Pricing (exact, https://testingbot.com/pricing) [raw; currency see note]
- Live: "$20/month" Billed annually; "Or $30 month-to-month"; seats "1 User 2 Users 4 Users 10 Users 25 Users"; "Unlimited Live Testing", "Unlimited Visual Testing", "Real iOS & Android devices", "24x7 Active Support via Email, Chat & Slack". No automated testing.
- Automated: "$50/month" Billed annually; "Or $70 month-to-month"; "1 Parallel Test - 1,000 minutes 2 Parallel Tests - 2,000 minutes 4 Parallel Tests - 4,000 minutes 8 Parallel Tests - 6,000 minutes 16 Parallel Tests - 10,000 minutes 24 Parallel Tests - 20,000 minutes".
- Automated Pro ("MOST POPULAR"): "$90/month" Billed annually; "Or $120 month-to-month"; 1 to 24 parallel, all "Unlimited".
- Enterprise: no price; "10+ Parallel Tests", "Unlimited Testing", "Single Sign On", "Priority Support"; "Contact us".
- Pay As You Go: "1,000 minutes - $60 2,000 minutes - $120 5,000 minutes - $250 15,000 minutes - $600"; one parallel; never expires; optional auto-renew.
- Free plan: 100 testing minutes, no credit card. Open-source free plan on application.
- Overage: "Once you reach your monthly testing time you can no longer run tests until your next billing month, or you can upgrade to a larger plan." [raw]
- High volume: "custom high-volume packages with discounted per-minute rates" [raw].
- VAT excluded; EU customers 21% VAT unless valid VAT number.

### Standout features
1. Pay-as-you-go minutes that do not expire: "Buy testing minutes once, use them whenever you need. No subscription required." [raw] (https://testingbot.com/pricing)
2. Open-source tunnel: "A free, open-source secure proxy that lets you run Selenium, Cypress, Playwright, Puppeteer and Appium tests against" (https://testingbot.com/support/tunnel)
3. EU-only hosting: "TestingBot is built and hosted exclusively in Europe." (https://trust.testingbot.com/)
4. Long audit trail: "Audit logs are retained for 400 days." (https://testingbot.com/support/team/audit-logs)

### Integrations (vendor docs)
- CI/CD (https://testingbot.com/support/integrations/ci-cd): AWS CodePipeline, Azure DevOps (VSTS), Bitbucket Pipelines, GitLab CI, Travis CI, Jenkins CI, Bamboo, Gradle. Dropped: excluded (Bitrise, Buildkite, CircleCI, GitHub Actions, GitHub PR Checks, TeamCity).
- Issue trackers / chat (https://testingbot.com/support/integrations): Jira, Slack, Azure DevOps issue tracker, GitLab issue tracker, Linear, Trello, Asana; webhooks to Microsoft Teams, Discord, Opsgenie. Dropped: excluded (Zebrunner, Tricentis Tosca, Bugsnag (SmartBear), PagerDuty, incident.io). Pricing comparison also lists "Slack", "JIRA" [raw]; "GitHub" dropped: excluded.
- Frameworks: Selenium, Playwright, Cypress, Puppeteer, Appium, Espresso, XCUITest, Maestro (sitemap path /support/app-automate/maestro/tunnel).

### Pros (facts)
1. Lowest published entry price in this pair and monthly option: Live "$20/month" annual, "Or $30 month-to-month" [raw] (https://testingbot.com/pricing)
2. Free plan with no card: "Our free plan includes 100 testing minutes" [raw] (https://testingbot.com/pricing)
3. Audit logs and dashboard IP allowlist not limited to Enterprise per their doc pages: IP allowlist "It is available on paid plans." (https://testingbot.com/support/team/ip-allowlist); audit log page states no plan gate (https://testingbot.com/support/team/audit-logs)

### Cons (facts)
1. No SOC 2 or ISO 27001 certification: "TestingBot is not certified to ISO/IEC 27001 or SOC 2" (https://trust.testingbot.com/)
2. Automated plan has a hard monthly minute cap: "1000 minutes Automated / month"; "you can no longer run tests until your next billing month" [raw] (https://testingbot.com/pricing)
3. SSO, RBAC, inbound/outbound IP whitelisting are Enterprise-only: "Role-based access control is available on the Enterprise plan." (https://testingbot.com/support/team/rbac); pricing table shows "—" for "IP Whitelisting (inbound & outbound)" on Live/Automated/Pro [raw]; SSO is listed on the Enterprise card (pricing table SSO row is ambiguous, see above). Also: "We do not yet support on-premise deployments." [raw]

### Recent changes
- None found on fetched pages (no rebrand/retirement notice). Tunnel has its own changelog at https://testingbot.com/support/tunnel/changelog (not fetched).

### Pages that failed / partial
- https://testingbot.com/support/web-automate/browsers: very long; WebFetch read first 100,000 of 114,073 chars (Linux section not read).
- https://testingbot.com/support/web-automate/playwright: environment list loads dynamically ("Loading environments..."); full browser/OS list not captured.
- Pricing comparison table check marks did not survive text extraction; only "—" (absent) cells are reliable. Plan-by-plan presence of features marked with ticks is not confirmed beyond the "—" cells.
