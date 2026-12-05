# Research: BrowserStack (the tool readers are leaving)

All pages fetched Dec 5, 2026 (curl of page HTML, converted to text locally; WebFetch used as a cross-check on /pricing). Quotes are copied from page text. Where a fact comes from HTML attributes rather than visible text, it is flagged.

- Official name: BrowserStack (products: Live, Automate, App Live, App Automate, Percy, App Percy, Test Reporting & Analytics, others)
- What it is: cloud testing platform with real desktop browsers and real iOS/Android devices for manual and automated web and app testing.
- Homepage: https://www.browserstack.com/
- Pricing page: https://www.browserstack.com/pricing (final URL, no redirect). `?product=automate`, `?product=live`, `?product=app-automate`, `?product=app-live` all return the same single page (HTTP 200, same content; product tabs switch client-side). Page title: "BrowserStack Pricing | Plans Starting From Just $12.50 A Month"
- Security page: https://www.browserstack.com/security
- Enterprise page: https://www.browserstack.com/enterprise

## Rubric evidence

### 1. Test coverage
| Item | Status | URL | Verbatim quote |
|---|---|---|---|
| (a) Cloud desktop browsers, Windows + macOS | FOUND | https://www.browserstack.com/pricing | "Check cross browser compatibility on 11 MacOS and 5 Windows versions" |
| (a) supporting | FOUND | https://www.browserstack.com/list-of-browsers-and-platforms/live | OS picker lists "Win 11", "Win 10" and macOS "Tahoe", "Sequoia", "Sonoma" (labels, not a sentence) |
| (b) Real iOS devices | FOUND | https://www.browserstack.com/pricing | "Real device cloud of 35,000+ real iOS & Android devices, instantly accessible" (Live menu blurb) |
| (c) Real Android devices | FOUND | https://www.browserstack.com/pricing | "30,000+ Real iOS & Android Device Units" (App Live / App Automate plan cards) |
| (d) iOS simulators / Android emulators | NOT FOUND | https://www.browserstack.com/pricing | No emulator/simulator product found. Pricing positions real devices instead: "Get more accurate results than emulators/simulators." |
| (e) Local / staging / private apps via tunnel | FOUND | https://www.browserstack.com/docs/local-testing | "Local Testing connects BrowserStack to websites and apps hosted on your localhost, staging, or private network" |
| (e) supporting | FOUND | https://www.browserstack.com/docs/local-testing | "Local Testing also works behind a proxy, firewall, or VPN." |

Note: device counts differ on the same pricing page: Live/Automate cards say "35,000+ real devices", App Live/App Automate cards say "30,000+ Real iOS & Android Device Units".

### 2. Framework support
| Item | Status | URL | Verbatim quote |
|---|---|---|---|
| Selenium | FOUND | https://www.browserstack.com/docs/automate/selenium | "Use BrowserStack Automate to run your Selenium tests on an extensive list of browsers and mobile devices" |
| Playwright | FOUND | https://www.browserstack.com/docs/automate/playwright | "Use BrowserStack Automate to run your Playwright tests on an extensive list of browsers and mobile devices" |
| Cypress | FOUND | https://www.browserstack.com/docs/automate/cypress | "Use BrowserStack Automate to run your Cypress tests on an extensive list of browsers and mobile devices" |
| Appium | FOUND | https://www.browserstack.com/docs/app-automate/appium | "Run your Appium tests for native and hybrid apps on real devices in the cloud" |
| Espresso / XCUITest | FOUND | https://www.browserstack.com/pricing | "Integrate with testing Frameworks like Espresso, XCUITest, Maestro and Flutter" (App Automate Device Cloud card) |
| Espresso (docs) | FOUND | https://www.browserstack.com/docs/app-automate/espresso | "Run your Espresso tests for native and hybrid apps on real devices in the cloud" |
| XCUITest (docs) | FOUND | https://www.browserstack.com/docs/app-automate/xcuitest | "Run your XCUITest tests for native and hybrid apps on real devices in the cloud" |

Extra: App Automate comparison table lists frameworks "Appium", "Espresso", "XCUITest", "Maestro", "Flutter", "Detox" (https://www.browserstack.com/pricing). Playwright docs also list "Playwright on iOS" and "Playwright on Android" guides (https://www.browserstack.com/docs/automate/playwright).

### 3. Free and entry access
- Free trial: FOUND. https://www.browserstack.com/support/faq/plans-pricing/plans/what-do-i-get-with-a-free-trial
  - "Live: 30 minutes of cross-browser testing for website and web application"
  - "App Live: 30 minutes of testing of mobile application on different mobile devices"
  - "Automate: 60 minutes of automated cross-browser testing for website and web applications."
  - "App Automate: 100 minutes of automated mobile application testing on different mobile devices."
  - "Percy: 5000 screenshots per month, which lets you access Percy's core features."
- Free plan: Percy only. https://www.browserstack.com/pricing: Percy "Free" "$ 0 / month", "Unlimited users and 5000 free monthly screenshots for comprehensive visual testing", "1 month build history". No free plan found for Live, Automate, App Live, App Automate.
- Cheapest paid plan: "Freelancer Plan*" "$ 12.50 / month" "Billed Annually. $19 month-to-month." Limits: "100 minutes of Live - Desktop & Mobile. Only 1 user/account." "*Screenshots not included." (https://www.browserstack.com/pricing)
- Cheapest unlimited-minute plan: Live "Desktop" "$ 29 / month" "(billed annually)" "Single User Plan", "Unlimited Testing Minutes" (https://www.browserstack.com/pricing)
- Billing: headline prices are annual. Page toggle: "Annually (Save upto 25%)" / "Monthly".

### 4. Pricing clarity
| Question | Answer | URL | Verbatim quote |
|---|---|---|---|
| Top tier sales-only? | YES | https://www.browserstack.com/pricing | Enterprise add-on: "Inquire for Pricing" "Contact Sales"; Live "Volume": "Inquire for pricing" |
| Entry price published? | YES | https://www.browserstack.com/pricing | "$ 12.50 / month" (Freelancer); Live Desktop "$ 29 / month" |
| Per-parallel price published? | YES (Automate, App Automate) | https://www.browserstack.com/pricing | "Parallel tests indicate the number of automated tests that can be run simultaneously." |
| Per-user price published? | YES (Live, App Live) | https://www.browserstack.com/pricing | Team "$ 150 / month" with "5 users" selector |
| Entry price shown only with annual billing? | YES as headline | https://www.browserstack.com/pricing | "(billed annually)" under every headline price; Freelancer "Billed Annually. $19 month-to-month." |

### 5. Admin and data controls
Source for gating: Enterprise comparison table, columns "Standard*" vs "Enterprise". Check/cross marks are images; read from their alt text ("yes"/"no") in page HTML. Footnote: "* Standard: Non-Enterprise plans e.g. Live Desktop, Live Desktop & Mobile, Live Team, Pro plans etc." (https://www.browserstack.com/enterprise)

| Item | Status | Gate | URL | Verbatim quote |
|---|---|---|---|---|
| SSO (SAML) | FOUND | Enterprise only (Standard = no) | https://www.browserstack.com/enterprise | "SAML 2.0 based Single sign-on (SSO)" |
| SSO docs | FOUND | | https://www.browserstack.com/docs/enterprise/single-sign-on | "We support both IdP-initiated as well as SP-initiated SSO" |
| Roles / team mgmt (RBAC) | FOUND | Enterprise only (Standard = no for "Team management" and "Custom Permissions") | https://www.browserstack.com/enterprise | "Customise permissions for role-based access depending on your organization’s needs." |
| RBAC docs | FOUND | | https://www.browserstack.com/docs/enterprise/custom-permissions | "every user can have 2 levels of roles: an IAM role and a Product role." |
| Audit logs | FOUND | Enterprise only (Standard = no) | https://www.browserstack.com/enterprise | "Audit logs (Monitor key activities)" |
| Audit log retention | FOUND | | https://www.browserstack.com/docs/enterprise/audit-logs | "The audit log includes activities for up to 180 days." |
| IP allowlisting | FOUND | Enterprise only (Standard = no) on enterprise table; also listed under Enterprise add-on on pricing | https://www.browserstack.com/enterprise | "IP Whitelisting (inbound & outbound)" |
| IP allowlisting docs | FOUND | | https://www.browserstack.com/docs/enterprise/setup-network-controls | "Organizations can whitelist a range of BrowserStack IPs for all inbound and outbound traffic" |
| Private / dedicated devices | FOUND | Enterprise add-on, extra cost | https://www.browserstack.com/enterprise | "Test on real devices reserved solely for your team." / "*Offered as an optional add-on with Enterprise plans." |
| Private devices (pricing) | FOUND | | https://www.browserstack.com/pricing | "Exclusive devices for custom testing needs at an additional cost." (Custom Device Lab) |
| Data residency | FOUND | Enterprise only (Standard = no) | https://www.browserstack.com/enterprise | "Data residency - US & EU region" |
| Data retention | FOUND | Opt-in, contact sales | https://www.browserstack.com/enterprise | "Extended Data Retention Access your Data for up to 2 years" ; footnote "** Features are Opt-in. Contact Sales to learn more." |
| SOC 2 | FOUND | Standard = yes, Enterprise = yes ("SOC2 Type 2 Report") | https://www.browserstack.com/security | "BrowserStack is SOC2 Type 2 compliant." |
| ISO 27001 | NOT FOUND | | https://www.browserstack.com/security | not mentioned on security or enterprise page |

Note: the pricing page comparison tables list "Single Sign On (SSO)" and "IP Whitelisting" rows but marks are icons; the enterprise page table is the clearer source for gating. Network controls doc carries the note "Teams is an Enterprise feature." (https://www.browserstack.com/docs/enterprise/setup-network-controls).

## Pricing (exactly as shown, https://www.browserstack.com/pricing, USD)
Visible headline prices are all "(billed annually)". Monthly-billing figures below are from the page's HTML option data (`data-monthly-plan-price`), which the "Monthly" toggle displays; they are NOT in the default visible text. Treat them as "page source" values. Only the Freelancer $19 month-to-month figure is visible text.

Live (per user)
- Freelancer Plan*: "$ 12.50 / month" "Billed Annually. $19 month-to-month." 100 min Live, 1 user, no screenshots
- Desktop: "$ 29 / month" "(billed annually)" "Single User Plan" (page source monthly: $39)
- Desktop & Mobile: "$ 39 / month" "(billed annually)" "Single User Plan" (page source monthly: $49)
- Team: "$ 150 / month" "(billed annually)", "5 users" (10-user option $300 annual; page source monthly 5 users $175)
- Team Pro: "$ 249 / month" "(billed annually)", 5 users (page source monthly $289)
- Team Ultimate (Testing Toolkit Pack, "15 Product Pack | Save >80%"): "$ 375 / month" "(billed annually)", 5 users default; 3 users $225 (page source monthly 5 users $445)
- Volume: "Inquire for pricing"; "Pay up to 80% less per user with volume-based pricing"; comparison table "Users ... Starting from 25"

Automate (per parallel test; "Unlimited Automate Users & testing minutes")
- Desktop: "$ 99 / month" "(billed annually)" for "1 parallel test" (2 parallels $199, 5 parallels $499 annual; page source monthly 1 parallel $129)
- Desktop & Mobile: "$ 175 / month" "(billed annually)" 1 parallel (page source monthly $225)
- Desktop & Mobile Pro: "$ 225 / month" "(billed annually)" 1 parallel (page source monthly $275); includes AI agents (Self-healing, Test Failure Analysis, Test Selection)
- "Volume Discounts Available" "Lower price per parallel with higher volume"
- Add-ons: "Enterprise" and "Reporting for external tests": "Inquire for Pricing"

App Live (per user)
- Individual: "$ 39 / month" "(billed annually)" "Single User Plan"
- Team: "$ 150 / month" "(billed annually)" 5 users (page source monthly $175)
- Team Pro: "$ 249 / month" "(billed annually)" 5 users (page source monthly $289)

App Automate (per parallel test)
- Device Cloud: "$ 199 / month" "(billed annually)" 1 parallel (2 parallels $399, 5 parallels $999 annual; page source monthly 1 parallel $249)
- Device Cloud Pro: "$ 249 / month" "(billed annually)" 1 parallel (page source monthly $299)

Percy (brief)
- Free: "$ 0 / month", 5000 screenshots/month, unlimited users
- Desktop: "$ 199 / month" "(billed annually)", "10,000 screenshots/month", "Each additional screenshot at $0.036"
- Desktop & Mobile: "$ 599 / month" "(billed annually)", "25,000 screenshots/month", "Each additional screenshot at $0.048"

Enterprise: "Enterprise-grade testing for large teams" "Inquire for Pricing". Add-on features listed: "Advanced Access Control", "Single Sign-On", "IP Whitelisting", "Advanced Local Testing", "Usage Analytics", "Priority Support".

Automate promo: "Free 3-Months Live Team - 5 Users Access (New Customer only)"

## Why teams look for an alternative (documented facts, verbatim)
1. Separate products, separate prices: Live, Automate, App Live, App Automate, Percy each have their own plan cards on https://www.browserstack.com/pricing. Bundling is a separate "15 Product Pack" at "$ 375 / month" (Team Ultimate).
2. Automation is priced per parallel: "Parallel tests indicate the number of automated tests that can be run simultaneously." (https://www.browserstack.com/pricing) and "The number of parallels would still be limited based on the plan you purchase." (https://www.browserstack.com/support/faq/plans-pricing/plans/i-work-in-a-team-do-i-need-to-buy-licenses-for-each-user)
3. Admin controls gated to Enterprise: SAML SSO, audit logs, IP whitelisting, data residency, team management all marked "no" for "Standard*", where "* Standard: Non-Enterprise plans e.g. Live Desktop, Live Desktop & Mobile, Live Team, Pro plans etc." (https://www.browserstack.com/enterprise). Enterprise price: "Inquire for Pricing" (https://www.browserstack.com/pricing)
4. Headline prices are annual: every plan card says "(billed annually)"; toggle reads "Annually (Save upto 25%)"; Freelancer "Billed Annually. $19 month-to-month." (https://www.browserstack.com/pricing)
5. No pay-as-you-go: "No. We only provide monthly and annual subscriptions." (https://www.browserstack.com/support/faq/plans-pricing/usage-plans-pricing/i-dont-require-to-test-frequently-do-you-have-a-pay-per-use-option)
6. Short trial and per-seat Live licences: "Live: 30 minutes of cross-browser testing for website and web application" (https://www.browserstack.com/support/faq/plans-pricing/plans/what-do-i-get-with-a-free-trial); "Sharing user licenses violates our Terms of Service." (https://www.browserstack.com/support/faq/plans-pricing/plans/i-work-in-a-team-do-i-need-to-buy-licenses-for-each-user)
7. (extra) One billing cycle per account: "BrowserStack allows only one billing cycle per account." (https://www.browserstack.com/support/faq/plans-pricing/billing/can-i-have-monthly-and-annual-billing-cycles-on-the-same-account)
8. (extra) Private devices cost extra: "Exclusive devices for custom testing needs at an additional cost." (https://www.browserstack.com/pricing)

## 4 standout features
1. Local Testing tunnel across all products: "The same secure tunnel works across automated, manual, and low-code testing, on web and mobile." (https://www.browserstack.com/docs/local-testing)
2. SIM-enabled real devices: "2FA with OTP/ SMS & Interrupt testing with SIM-enabled device" (Automate Desktop & Mobile Pro / Device Cloud Pro, https://www.browserstack.com/pricing)
3. Self-healing AI agent (Pro tiers): "Automatically remediate broken locators and heal tests in runtime to reduce maintenance overhead" (https://www.browserstack.com/pricing)
4. Test reporting built into Automate: "Instantly access the history of last 10 runs for each test case" (Automate Desktop card, https://www.browserstack.com/pricing); comparison table lists "Automatic Flaky test Detection".

## Integrations (vendor's own list, https://www.browserstack.com/integrations)
- CI/CD: Jenkins plugin, Travis CI add-on, TeamCity plugin, Bamboo plugin, Azure Pipelines plugin, Bitbucket Pipelines, GitLab, AWS CodePipeline, GoCD, Drone, Concourse, AppVeyor, Harness, Google Cloud Build, Netlify. Dropped: excluded (CircleCI, GitHub Actions, Bitrise, Semaphore, BuildKite).
- Issue tracking / collaboration: Jira, Trello, Slack, Microsoft Teams, Azure. Dropped: excluded (GitHub).
- SCM: GitLab, GitLab (Self-managed), Bitbucket Cloud, Bitbucket Server, Azure DevOps. Dropped: excluded (GitHub, GitHub Enterprise Server).
- Frameworks: Selenium, Playwright, Cypress, Puppeteer, Appium, Espresso, XCUITest, Flutter, Maestro, WebdriverIO, Nightwatch, TestCafe, Cucumber, TestNG, JUnit, NUnit, PyTest, Robot, Jest, Mocha.
- Record and playback list included excluded vendors. Dropped: excluded (Tricentis Tosca, TestSigma, ACCELQ, qTest).
- Page counts shown: "CI/CD" (46), "Automation Framework" (77), "All Products" (304).

## Pros (with URL)
1. Unlimited users on automation plans: "All Automate and App Automate plans include unlimited users for automation testing." (https://www.browserstack.com/support/faq/plans-pricing/plans/i-work-in-a-team-do-i-need-to-buy-licenses-for-each-user)
2. Broad native mobile framework list: "Appium", "Espresso", "XCUITest", "Maestro", "Flutter", "Detox" (App Automate comparison table, https://www.browserstack.com/pricing)
3. SOC 2 report on all plans: "SOC2 Type 2 Report" marked yes for Standard and Enterprise (https://www.browserstack.com/enterprise); "BrowserStack is SOC2 Type 2 compliant." (https://www.browserstack.com/security)
4. (extra) Data wiped after sessions: "We wipe out all browsing data as soon as a user’s session ends." (https://www.browserstack.com/security)

## Cons (with URL)
1. SSO, audit logs, IP whitelisting, data residency need Enterprise ("Standard" column = no) (https://www.browserstack.com/enterprise); Enterprise is "Inquire for Pricing" (https://www.browserstack.com/pricing)
2. No emulators/simulators offered; real devices only ("Get more accurate results than emulators/simulators.", https://www.browserstack.com/pricing). Relevant only if a team wants cheap emulator runs.
3. Short trials: "Automate: 60 minutes of automated cross-browser testing" (https://www.browserstack.com/support/faq/plans-pricing/plans/what-do-i-get-with-a-free-trial); no free plan except Percy.
4. (extra) Audit log window: "The audit log includes activities for up to 180 days." (https://www.browserstack.com/docs/enterprise/audit-logs)

## Recent changes
- Test Observability now sold as "Test Reporting & Analytics": https://www.browserstack.com/test-observability redirects to https://www.browserstack.com/test-reporting-and-analytics (checked Dec 5, 2026). Pricing nav still shows "Test Observability" with a "New" label. No dated announcement found.
- No other dated rebrand/retirement verified. Release notes page (https://www.browserstack.com/release-notes/en) loads its entries via JavaScript; no dated entries were readable, so no claims from it.

## Pages that failed or were not usable
- 404 (guessed URLs, no claims made): /docs/enterprise/data-retention, /docs/enterprise/data-residency, /docs/enterprise/ip-whitelisting, /docs/enterprise/user-management, /docs/automate/selenium/ci-cd-integrations, /docs/enterprise/ip-whitelisting-guide, /docs/enterprise/data-retention-policy, /docs/enterprise/manage-users. Correct pages found instead (enterprise page, /docs/enterprise/setup-network-controls).
- /release-notes/en: JS-rendered, no entries readable.
- `?product=` pricing variants: loaded but identical to /pricing.
- Pricing/enterprise comparison-table check marks are images; status read from image alt text in HTML, not from visible text.
