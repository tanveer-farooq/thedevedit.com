# Research: Kobiton + HeadSpin (fetched Dec 5, 2026)

Method: WebFetch, curl (raw HTML stripped to text) and Apify web-fetch on vendor pages only; Claude in Chrome used only to render two JS-only pages (Kobiton sign-up page, HeadSpin docs). Quotes marked [raw] were copied from raw page text; others come from WebFetch quoting the page. Third-party sites were used only to locate vendor pages, never as a fact source. Docs-based only, no hands-on claims.

Excluded vendors dropped from integration lists below are marked "dropped: excluded".

---

## 0. Ownership / independence check

**Kobiton**: independent private company. No parent company stated on any Kobiton page fetched. https://kobiton.com/about/ shows only "© 2026 Kobiton, All Rights Reserved." and leadership (CEO Frank Moyer). Kobiton is itself an acquirer: https://kobiton.com/blog/kobiton-acquires-mobilelabs (Nov 5, 2020): "Kobiton is acquiring the best-in-class on-premises mobile testing platform, Mobile Labs, Inc." Privacy policy: "Kobiton is headquartered in the United States" [raw] (https://kobiton.com/privacy-policy/). Not on excluded-vendors.md. OK to use.

**HeadSpin**: owned by PartnerOne (private equity). https://www.headspin.io/company (redirect target of /our-leadership-team): "HeadSpin, a PartnerOne portfolio company, is a global digital experience intelligence and omnichannel testing platform" [raw]. PartnerOne is not on excluded-vendors.md; HeadSpin is not listed either. OK to use. (Deal date July 2024 is from news coverage only, not from a vendor page; do not state the date or price in the article.)
- Note: https://www.headspin.io/about-us returned 404.

---

## 1. Kobiton

- Official name: Kobiton
- What it is: real-device mobile app testing cloud (iOS and Android) with manual, Appium-based automation, scriptless automation and device lab management (cloud, hybrid, on-prem / air-gapped). Mobile only; no cloud desktop browsers.
- Homepage: https://kobiton.com
- Pricing page (final URL): https://kobiton.com/pricing/
- Docs: https://docs.kobiton.com
- Trust center: https://kobiton.com/trust-center/

### Rubric evidence

**1. Test coverage**
- (a) Cloud desktop browsers on Windows and macOS: NOT FOUND. Kobiton offers mobile devices only. The docs page https://docs.kobiton.com/supported-platforms/desktop-software lists macOS/Windows only as the tester's own machine requirements: "The following desktop software is supported for Kobiton Cloud and Standalone." and "Chrome is the recommended web browser for Kobiton Cloud." [raw]. Not a desktop-browser cloud; do not claim it.
- (b) Real iOS devices: FOUND. https://portal.kobiton.com/register (rendered in browser): "Instant access to real iOS & Android devices". Also https://kobiton.com/framework/xcuitest/: "you gain the capability to test your iOS applications on actual physical devices" [raw].
- (c) Real Android devices: FOUND. Same register-page quote as (b). Pricing cards: "Manual Testing on Real Devices" [raw] (https://kobiton.com/pricing/).
- (d) Simulators / emulators: FOUND, with setup caveat. https://docs.kobiton.com/manual-testing/start-a-virtual-session: "Sessions on iOS simulators and Android emulators display a Virtual Device badge in the session header." [raw]. Caveats on same page: "Virtual devices must be enabled by your organization's admin before you can start a session." and "Virtual devices are available for Cloud and Hybrid deployments only." [raw]; admin needs "A dedicated server for virtual devices — a separate Linux server with at least 32 GB of RAM" [raw]. Release notes Oct 9, 2026 (https://docs.kobiton.com/release-notes/all-releases/2026-10-09): "Kobiton Android emulators now work across more Kobiton workflows" [raw].
- (e) Tunnel / private connection: PARTIAL. No built-in tunnel client found. https://docs.kobiton.com/devices/local-devices/connect-to-a-private-network: "connect a Kobiton device to your private network so you can access services behind your firewall during a test session" [raw]; requires "a public static IP address" [raw] and a firewall rule or DNS subdomain; otherwise "you can try tunneling into your local machine using third-party software like ngrok or Localtunnel" and "Tunnel into your local machine at your own risk" [raw]. Pricing compare table: "VPN Access" ticked for Enterprise only [raw, tick/cross icons parsed from HTML].

**2. Framework support**
- Selenium: FOUND (mobile browsers; Kobiton has no desktop browsers). https://kobiton.com/pricing/ compare row: "Scripted Appium, Selenium, Espresso, XCUITest, and more" [raw], ticked on all four plans. Release notes Nov 13, 2026: "Xium automation sessions started with Selenium 3 or Selenium 4 Java clients" [raw] (https://docs.kobiton.com/release-notes/all-releases/2026-11-13).
- Playwright: NOT FOUND (no docs page, not on pricing page or integrations page).
- Cypress: NOT FOUND.
- Appium: FOUND. https://docs.kobiton.com/automation-testing/supported-client-libraries: "Kobiton utilizes XIUM, Kobiton's high-speed reimplementation of Appium Server, to support mobile automation." [raw]. Docs pages for Appium 2 and Appium 3 sessions exist (docs nav).
- Espresso / XCUITest: FOUND. Pricing row above ("Espresso, XCUITest"). https://kobiton.com/framework/xcuitest/: "Kobiton's parallel testing capabilities extend to XCUITest" [raw]. No dedicated Espresso/XCUITest how-to page found in docs.kobiton.com nav.

**3. Free and entry access**
- Free trial: FOUND. https://portal.kobiton.com/register (rendered): "Create Your Free Account", "300 testing minutes", "No credit card required". Trial length: https://kobiton.com/service-subscription-agreement/ (last updated June 21, 2025): "for a period of thirty (30) days or such other period granted by Kobiton (the "Trial Period")" [raw]; also "Trial Subscriptions may not include all functionality and features accessible as part of a paid Subscription." [raw]
- Free plan: NOT FOUND (trial only).
- Cheapest paid plan: Startup, "Starting at $83 /month", "500 mins / month" [raw] (https://kobiton.com/pricing/). Pricing page does not state whether $83 is billed monthly or annually. Docs say both terms exist: "Select Monthly Plans or Annual Plans ." [raw] (https://docs.kobiton.com/organization/manage-your-subscription). Do not claim which term $83 applies to.

**4. Pricing clarity**
- Top tier sales-only: YES. Enterprise: "FOR MORE DETAILS", "Let's Talk", "Request Pricing" [raw]; "For teams of 10 or more that need continuous testing for mobile" [raw].
- Entry price published: YES ($83).
- Per parallel / per device minute / per user: NOT FOUND as a unit price. Plans are minute buckets per month (500 / 3,000 / 7,500); no per-minute or per-parallel price shown. "Kobiton Hosted Private Device Slots" row says "5 device minimum" [raw], no price.
- Entry price only with annual billing? UNCLEAR for Startup/Accelerate (term not shown). Scale is "Annual Only" [raw].

**5. Admin and data controls**
- SSO (SAML): FOUND, Enterprise only. https://docs.kobiton.com/organization/sso-authentication/use-okta: "Use Okta for single sign-on (SSO) authentication with SAML 2.0" [raw]. IdP guides: Entra ID, Google Workspace, Okta, OneLogin, Ping Identity (docs nav). SSO enforcement: "Enforce users to login to Kobiton only through SSO" [raw] (https://docs.kobiton.com/organization/sso-authentication/sso-enforcement-guide). Pricing compare row "SSO": cross on Startup/Accelerate/Scale, tick on Enterprise [raw HTML icons].
- Roles / team management (RBAC): FOUND. https://docs.kobiton.com/organization/about-role-based-access-control: "In Kobiton, RBAC consists of roles , users , and teams" [raw]; "define which devices and/or actions your users have access to" [raw]. Roles/teams can be passed from the IdP: "Pass role / team assignments to users in the SAML validations" [raw] (sso-enforcement-guide). Pricing row "Organization Management" ticked on all plans.
- Audit logs: PARTIAL / no page called "audit log". Closest: https://docs.kobiton.com/organization/users/use-the-user-history-report: "review all events associated with a specific user in your organization" [raw]; events include login/logout, removed/disabled user, device retained/released, app installed. Per-user report, not an org-wide audit log export. Score as NOT FOUND for "audit logs" unless the rubric accepts a per-user event history.
- IP allowlisting / private or dedicated devices: FOUND.
  - Fixed IPs to allowlist: https://docs.kobiton.com/devices/device-ip-addresses: "These are the allowlist requirements for Public and Kobiton-hosted devices for connecting devices to your private network" [raw].
  - Dedicated/private devices: Enterprise card "Dedicated devices & fully on-prem devices" [raw]; compare row "Kobiton Hosted Private Device Slots" "5 device minimum" [raw]. Device retention (exclusive hold): https://docs.kobiton.com/manual-testing/retain-a-device: "Retaining a device reserves it for exclusive use for a set duration." [raw]
  - On-prem: https://kobiton.com/trust-center/: "deploying Kobiton entirely on-premises, even in air-gapped environments" [raw].
- Data retention / residency controls: NOT FOUND as a customer setting. Trust center only says "clear data retention policies to safeguard your information" [raw]. Privacy policy: "Retention periods vary depending on the type of information" [raw]. No region selection found. Related controls that exist: device cleanup policies, https://docs.kobiton.com/devices/local-devices/cleanup-policy/manage-device-cleanup-policies: "A cleanup policy defines the steps performed on a device at the end of a session to remove test data" [raw]; on-prem / air-gapped deployment (above).
- SOC 2 / ISO 27001: SOC 2 FOUND; ISO 27001 not for the Kobiton platform itself. https://kobiton.com/trust-center/: "Kobiton has been awarded SOC 2 Type 2 compliance" [raw]. ISO line refers to a development facility and AWS only: "Our Facilities Development Center, co-located at KMS Technology, strictly follows ISO 27001:2013." [raw] Do not claim Kobiton is ISO 27001 certified.

### Pricing (https://kobiton.com/pricing/, all USD as shown)
| Plan | Price as shown | Usage | Notes |
|---|---|---|---|
| Startup | "Starting at $83 /month" | "500 mins / month" | "For small teams that need quick access to devices"; Start A Free Trial |
| Accelerate | "Starting at $399 /month" | "3,000 mins / month" | "For small teams that want to ramp automation" |
| Scale | "Annual Only"; compare header "STARTING AT $9000 Year" | "7,500 mins / month" | "For intermediate teams that want to automate tests on more parallel devices" |
| Enterprise | no price; "Let's Talk" / "Request Pricing" | not stated | "Unlimited users", "Unlimited appium script generation", "Dedicated devices & fully on-prem devices", "Priority support & more!" |

Compare-table gates (tick/cross parsed from HTML): Enterprise only for No-code Automation (Scriptless), Performance Validations, Accessibility Validations, Network Throttling, SSO, Slack Channel Support, VPN Access. All plans: Manual Testing, scripted Appium/Selenium/Espresso/XCUITest, Test Case Management, Public Cloud real devices, Organization Management, Email Support. Appium Script Generation: "Limited Limited Limited Custom".
Not stated: parallel session count per plan, overage price, per-minute rate, users per plan below Enterprise.
Free trial: 300 testing minutes, no credit card (register page); 30 days per subscription agreement.

### 4 standout features
1. XIUM Appium server: "XIUM is designed to be more stable, faster than Appium, and is compatible with multiple versions of Appium" [raw] https://docs.kobiton.com/automation-testing/supported-client-libraries
2. On-prem / air-gapped deployment: "Install Kobiton fully on-premises, even in air-gapped environments." [raw] https://kobiton.com/platform/devices/
3. Configurable device cleanup policies (org or team level): "Policies can be assigned at the organization level or the team level." [raw] https://docs.kobiton.com/devices/local-devices/cleanup-policy/manage-device-cleanup-policies
4. virtualUSB, dedicated cloud devices exposed to local tools: "virtualUSB connects dedicated Kobiton devices to your local development environment" [raw] https://docs.kobiton.com/release-notes/all-releases/2026-10-09 (also AI-assisted debugging via the Kobiton MCP server, same page).

### Integrations (vendor's own lists)
- Docs list https://docs.kobiton.com/integrations/: Appdome, Applitools Eyes, Azure DevOps, GitLab, Jenkins, Jira (Cloud and Data Center), Katalon, TestFlight, UiPath, Webhooks. Dropped: excluded: Bitrise, Buildkite, CircleCI, Deque, GitHub Actions, TeamCity (JetBrains product), TestRail, Tosca (Tricentis product).
- Docs page also says: "Figma integration is no longer supported." [raw]
- Marketing page https://kobiton.com/integrations/ additionally lists Travis CI, HockeyApp (in intro). Dropped: excluded: "Digital.ai, formerly XebiaLabs" (also shown as "Xebia Labs" on pricing page), Bitrise, CircleCI, TeamCity.
- Pricing page list (all plans): Jira, Figma, Visual Studio, Travis CI, Azure DevOps, Jenkins. Dropped: excluded: Jetbrains, Team City, Xebia Labs (Digital.ai), Circle CI, Bitrise, Buildkite, Github Actions, TestRail. Note Figma conflicts with the docs statement above.
- Frameworks: Appium (XIUM), Selenium, Espresso, XCUITest, Appium Flutter driver (docs nav).

### Pros (with URL)
1. Published self-serve prices from $83/month with a no-credit-card trial of 300 minutes. https://kobiton.com/pricing/ , https://portal.kobiton.com/register
2. Full on-prem and air-gapped deployment option plus hosted private device slots. https://kobiton.com/trust-center/ , https://kobiton.com/pricing/
3. SAML 2.0 SSO with five IdP guides, SSO enforcement and role/team passthrough from the IdP. https://docs.kobiton.com/organization/sso-authentication/sso-enforcement-guide

### Cons (with URL)
1. Mobile only: no cloud desktop browsers on Windows/macOS. https://docs.kobiton.com/supported-platforms/desktop-software (local machine requirements only)
2. SSO, VPN access, scriptless automation, performance/accessibility validations and network throttling are Enterprise-only (sales-only tier). https://kobiton.com/pricing/
3. No built-in tunnel: private-network access needs a public static IP and firewall/DNS changes, or third-party tunnels "at your own risk". https://docs.kobiton.com/devices/local-devices/connect-to-a-private-network
- Also: no Playwright or Cypress support found; ISO 27001 only claimed for a development facility, not the platform; iOS simulators/Android emulators need an admin-run Linux server and are not on Standalone (on-prem).

### Recent changes
- Oct 9, 2026 release notes: expanded Android emulator support, virtualUSB Linux CLI, SSO-only sign-in change. https://docs.kobiton.com/release-notes/all-releases/2026-10-09
- Oct 30, 2026: Linux hosts for Android devices ("an alternative to Mac mini hosts for Android device testing" [raw]). https://docs.kobiton.com/release-notes/all-releases/2026-10-30
- Nov 13, 2026: W3C errors for Selenium 3/4 Java clients in Xium sessions. https://docs.kobiton.com/release-notes/all-releases/2026-11-13
- Release notes moved to date-based versioning (YYMM.DD) in 2026 (seen in Sept 2026 notes).
- Figma integration retired (docs integrations page; no date given).
- "Legacy Kobiton (deprecated)" built on Appium 1.17.1 [raw]. https://docs.kobiton.com/automation-testing/supported-client-libraries
- Planned maintenance banner on the register page: Dec 5, 2026, 8:00 PM ET, "up to 10 minutes" (not article-relevant).

---

## 2. HeadSpin

- Official name: HeadSpin (product packages: CloudTest Lite, CloudTest Go, CloudTest Pro; also ACE, TEM)
- What it is: real-device testing and performance-monitoring platform for mobile, web and OTT/smart-TV apps, with real SIM devices in 50+ locations, public cloud, dedicated cloud, on-prem and air-gapped deployments.
- Homepage: https://www.headspin.io/
- Pricing page (final URL): https://www.headspin.io/pricing
- Docs: https://ui.headspin.io/docs (www.headspin.io/docs/* redirects here). **FAILED TO LOAD as public content**: JS app that redirected to https://ui.headspin.io/login in a real browser ("Login to access your HeadSpin account"). No claims below come from HeadSpin docs; facts come from public headspin.io pages and blog posts.
- Trust/security page: none found. https://www.headspin.io/security and https://www.headspin.io/trust return 404. SOC 2 info comes from a blog post and FAQ text.

### Rubric evidence

**1. Test coverage**
- (a) Desktop browsers on Windows and macOS: FOUND, thin detail. https://www.headspin.io/solutions/cross-browser-testing: "Access real mobile and desktop browser devices across 50+ global locations." [raw] and "Test user experiences across desktop and mobile browsers, including Chrome, Safari, Firefox, and others" [raw]. OS names only in an overview PDF (PDF last modified 2024-10-17): "Perform cross browser testing with Windows, MacOS, and Linux" [raw] https://info.headspin.io/hubfs/HeadSpin%20Event%20Resources/HeadSpin%20Overview.pdf. macOS Safari: https://www.headspin.io/integrations: "real-device Safari coverage on iOS and macOS" [raw]. No published desktop OS/browser version matrix found.
- (b) Real iOS devices: FOUND. https://www.headspin.io/global-device-infrastructure: "Testing teams gain remote access to a wide range of Android and iOS devices" [raw].
- (c) Real Android devices: FOUND. Same quote/URL as (b).
- (d) Simulators / emulators: NOT FOUND. HeadSpin positions against emulators: "HeadSpin uses real devices and web browsers" [raw] (cross-browser-testing FAQ). Do not claim emulator support.
- (e) Tunnel / private connection: FOUND (public blog only; docs page login-gated). https://www.headspin.io/blog/a-step-by-step-guide-to-the-hs-tunnel-tool (May 2024): "This feature enables secure connections between HeadSpin devices and local or staging environments" [raw]; HS CLI "available for MAC, Linux, and Windows" [raw]. Also dedicated / on-prem / VPC deployments (see 5).

**2. Framework support**
- Selenium: FOUND. https://www.headspin.io/integrations: "Run Selenium WebDriver scripts on HeadSpin" [raw]. https://www.headspin.io/solutions/appium-selenium-test-automation: "Web Browsers: Chrome, Firefox, Safari, Opera, Edge across desktop/mobile." [raw]
- Playwright: FOUND (thin). https://www.headspin.io/integrations: "Playwright Automate cross-browser testing (Chromium, Firefox, WebKit) on HeadSpin's infrastructure." [raw] Card CTA is "Get in Touch", not a docs link.
- Cypress: WEAK / effectively NOT FOUND. Not on the integrations page. Only mention: https://www.headspin.io/headspin-vs-browserstack table: "Supports Playwright along with Selenium, Appium, Cypress, and other frameworks" [raw]. No Cypress how-to page found. Treat as unverified.
- Appium: FOUND. https://www.headspin.io/pricing FAQ (JSON-LD): "We fully support Android and iOS automation through Appium" [raw]
- Espresso / XCUITest: FOUND. Same FAQ: "in addition to the respective native frameworks such as UI Automator 2, Espresso, and XCUITest" [raw]. Integrations page: "Execute native XCTest suites on real iOS hardware" and "Run Espresso UI tests on real Android devices at scale" [raw].

**3. Free and entry access**
- Free trial: FOUND, no limits published. "Book Free Trial" button in site header (https://www.headspin.io/pricing, https://www.headspin.io/); it is a form, no trial length, minutes or limits stated.
- Free plan: NOT FOUND.
- Cheapest paid plan: NO PRICE PUBLISHED. Pricing page has a "MONTHLY / YEARLY" toggle but no figures, even when rendered in a browser (Apify with JS wait). Every plan's CTA is "Contact Sales" [raw]. Lowest tier by features: CloudTest Lite, "1" user, "40 hrs/month" [raw]. Billing terms in the Contact Sales modal text: Lite "Monthly and annual plans"; Go "Monthly, annual, and hourly plans" [raw].
- Launch-era prices exist only in third-party press-wire copies (not used; not on any HeadSpin page fetched today). The HeadSpin blog launch post (https://www.headspin.io/blog/introducing-hs-cloudtest-lite-affordable-testing-for-emerging-teams, Mar 2025) shows no price.

**4. Pricing clarity**
- Top tier sales-only: YES (all three tiers are "Contact Sales").
- Entry price published: NO.
- Per parallel / per device minute / per user: NOT FOUND. Only usage caps (Lite "40 hrs/month"; Go/Pro "Unlimited") and user counts (Lite 1; Go/Pro "Unlimited").
- Entry price only with annual billing? N/A (no price shown).

**5. Admin and data controls**
- SSO (SAML): FOUND, dated source. https://www.headspin.io/blog/effective-use-of-iam-to-prevent-data-breaches-in-testing-and-automation-okta-and-headspin (published March 2022): "HeadSpin supports modern authentication protocols such as OAuth/OIDC and SAML." [raw] No current docs or plan gating visible (docs login-gated).
- Roles / team management (RBAC): WEAK FOUND. Same 2022 blog: Okta integration benefits include "multiple role assignment, and deletion" [raw]. No current public page on roles. Pricing: Lite "1" user; Go/Pro "Unlimited" users.
- Audit logs: NOT FOUND. Only IdP-side logging: "you can centrally monitor access logs to the HeadSpin platform" [raw] via the identity provider (same 2022 blog). No HeadSpin audit-log feature found.
- IP allowlisting / private or dedicated devices: FOUND (dedicated devices; IP allowlisting NOT FOUND).
  - https://www.headspin.io/global-device-infrastructure: "HeadSpin's Dedicated Cloud provides teams with dedicated real devices" [raw]; "Devices are deployed using the HeadSpin PBox with no external connections" [raw] (air-gapped); cloud-connected on-prem (VPC) option.
  - https://www.headspin.io/pricing: Pro deployment "Private, On-Premise, Air-Gapped(Dedicated Devices)" [raw]; Lite and Go "Public Cloud" [raw].
- Data retention / residency: FOUND (retention by plan; residency via on-prem only).
  - https://www.headspin.io/pricing "Test Data Retention": Lite "30 Days", Go "60 Days", Pro "180 Days(1 year via Experience+ add-on)" [raw]. Inconsistency: Go modal text says "Test data retention for 90 days" [raw].
  - Pricing FAQ: "CloudTest performs automatic data wipes after each session" [raw]; Pro "on-premise, private cloud, or air-gapped environments" for "strict data governance" [raw].
  - No cloud region-selection (residency) control found.
- SOC 2 / ISO 27001: SOC 2 FOUND; ISO 27001 NOT FOUND. https://www.headspin.io/blog/soc-2-type-ii-compliance-headspin (June 5, 2025): "HeadSpin has successfully completed its annual SOC 2® Type II audit for our Cloud Testing Platform" and "conducted by Coalfire" [WebFetch]. https://www.headspin.io/integrations FAQ: "HeadSpin is SOC 2 Type II certified" [raw]. vs-BrowserStack FAQ adds "SOC 2 Type II and FSQS certification" [raw].

### Pricing (https://www.headspin.io/pricing)
No prices, currency or units on the page. Plans as shown:
| Plan | CTA | Users | Usage | Devices | Deployment | Automation | Test data retention |
|---|---|---|---|---|---|---|---|
| CloudTest Lite | Contact Sales | 1 | 40 hrs/month | iOS, Android, Tablets, Web Browsers | Public Cloud | No (manual only) | 30 Days |
| CloudTest Go | Contact Sales | Unlimited | Unlimited | + Set-top Boxes | Public Cloud | via Automation+ add-on | 60 Days (modal says 90) |
| CloudTest Pro | Contact Sales | Unlimited | Unlimited | + POS, OTT, Smart TVs, Smart Speakers | Private, On-Premise, Air-Gapped (Dedicated Devices) | Yes | 180 Days (1 year via Experience+) |
Other gates: Geolocation "17 locations" (Lite, Go) vs "50+ locations" (Pro); Biometric testing Pro only; CI/CD integration: Lite no, Go via Automation+ add-on, Pro yes. Add-ons named: Automation+, Experience+, Performance+, Media+, Monitoring+.
Inconsistency: pricing FAQ says "All CloudTest packages support manual testing, and both Go and Pro include support for 60+ automation frameworks" [raw] (Lite excluded), while https://www.headspin.io/faqs says Lite is for teams "that need real-device access for manual and automated testing" [raw].

### 4 standout features
1. Real devices with real SIMs in many locations: "With real devices and real SIMs deployed" [raw] https://www.headspin.io/company ; FAQ "test, monitor, and analyze applications on real devices across 50+ global locations" [raw] https://www.headspin.io/faqs
2. Performance KPIs during functional tests: "HeadSpin captures over 130 performance KPIs automatically during functional testing on real devices and networks." [raw] https://www.headspin.io/faqs
3. Air-gapped on-prem via PBox: "designed for environments that demand complete isolation and strict control over devices and test data" [raw] https://www.headspin.io/global-device-infrastructure
4. OTT / smart TV and media testing (Roku, Tizen, LG webOS, Apple TV; DRM via AVBox): "HeadSpin supports DRM testing through AVBox" [raw] https://www.headspin.io/faqs

### Integrations (https://www.headspin.io/integrations)
- Frameworks: Appium, Selenium, XCTest, Espresso, Playwright, Calabash, Katalon, KIF, Flutter, FitNesse, Maestro ("Coming Soon"), JUnit, Detox, TestNG, UiPath Test Studio, Cucumber, WebDriverIO, TestCafe, UFT, AltTester Unity SDK, Puppeteer. Dropped: excluded: TestComplete (SmartBear), ACCELQ.
- Dev tools: Xcode, Safari.
- CI/CD: Jenkins. Dropped: excluded: GitHub Actions. Cross-browser page also names "Jenkins, GitLab, and CircleCI" (dropped: excluded: CircleCI).
- Issue tracking / collaboration: Jira, Slack. Data: Grafana.
- Devices/OTT: Tizen, Roku, LG webOS.
- Accessibility: dropped: excluded: Deque / axe DevTools.
- Integrations FAQ caveat: "private or on-prem deployments may have limitations depending on network configuration" [raw].
- Most integration cards say "Get in Touch" rather than linking to docs.

### Pros (with URL)
1. Unlimited users on Go and Pro. https://www.headspin.io/pricing
2. Widest deployment range found: shared cloud, dedicated cloud, cloud-connected on-prem (VPC), air-gapped on-prem. https://www.headspin.io/global-device-infrastructure
3. Published per-plan test data retention (30/60/180 days, 1 year via add-on) plus automatic wipes after each session. https://www.headspin.io/pricing

### Cons (with URL)
1. No prices published; every tier is "Contact Sales". https://www.headspin.io/pricing
2. Entry tier (Lite) is 1 user, 40 hrs/month, public cloud, no automated testing or CI/CD; automation on Go needs a paid add-on. https://www.headspin.io/pricing
3. Docs are behind a login and there is no public trust/security page; SSO/SAML evidence is a 2022 blog post. https://ui.headspin.io/docs (redirects to login), https://www.headspin.io/security (404)
- Also: no emulators/simulators; no audit log found; Cypress only claimed on a comparison page; Go retention stated as both 60 and 90 days on the same pricing page.

### Recent changes
- Ownership: "a PartnerOne portfolio company" (https://www.headspin.io/company). Date not on vendor page.
- CloudTest Lite introduced on HeadSpin blog, published March 25, 2025. https://www.headspin.io/blog/introducing-hs-cloudtest-lite-affordable-testing-for-emerging-teams
- Nav marks ACE ("AI that executes, validates, and self heals"), CloudTest Lite/Go/Pro, TEM, Accessibility Testing and Image Injection as "New" [raw] (https://www.headspin.io/). No dates on those pages.
- SOC 2 Type II annual audit post June 5, 2025. https://www.headspin.io/blog/soc-2-type-ii-compliance-headspin
- Pricing page HTTP header last-modified: Thu, 03 Dec 2026.

---

## Pages that failed or were not usable
- https://ui.headspin.io/docs and all www.headspin.io/docs/* pages: JS app; in a real browser it redirects to the login page. No content read.
- https://www.headspin.io/about-us, /security, /trust, /docs, /deployment-models, /solutions/real-device-cloud-testing: 404.
- https://www.headspin.io/pricing: loads, but no prices rendered (plain fetch and JS-rendered fetch).
- https://kobiton.com/try-kobiton/ and https://info.kobiton.com/trial redirect to https://portal.kobiton.com/register (JS page; read in browser).
- https://docs.kobiton.com/automation-testing (no trailing path) and /supported-platforms: 404.
