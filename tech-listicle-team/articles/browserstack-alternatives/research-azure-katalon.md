# Research: Azure App Testing (Playwright Workspaces) and Katalon TestCloud

All pages fetched 2026-12-05. Quotes are verbatim and under 20 words. Where a page did not load, the notes say so, and no claim is made from it.

---

## 1. Azure App Testing: Playwright Workspaces (Microsoft)

**Official name and status (Dec 2026):** "Playwright Workspaces", the end-to-end testing part of **Azure App Testing**. Azure App Testing also includes Azure Load Testing and the Playwright Cloud Browsers MCP server. The older **Microsoft Playwright Testing** service is retired.
- Retirement banner (learn.microsoft.com, updated 2025-12-18): "Microsoft Playwright Testing will be retired on March 8, 2026." It continues: "create a new Playwright Workspace in Azure App Testing, now generally available." URL: https://learn.microsoft.com/en-us/rest/api/playwright/includes/retirement-banner
- The old product page https://azure.microsoft.com/en-us/products/playwright-testing still loads. Its banner says: "Playwright Testing is now part of Azure App Testing—a unified service for functional and performance tests."
- Azure Retail Prices API (prices.azure.com, Microsoft's official price feed): the old "Microsoft Playwright Testing" meters (Linux, Windows, MacOS, Reporting) are all listed at $0.00, effective 2026-03-01. Playwright Workspaces bills under the "Azure App Testing" service instead.
- Migration guide: https://aka.ms/mpt/migration-guidance redirects to a github.com repo, which is an excluded domain. **Not fetched and not cited.**

**What it is:** A managed cloud browser service. You run Playwright tests from your own machine or CI, and the browsers run remotely in Azure.
- Definition: "Playwright Workspaces is a fully managed cloud browser platform for testing applications, automating browser workflows, and powering AI agents" (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/overview-what-is-microsoft-playwright-workspaces, updated 2026-11-20).
- Homepage: https://azure.microsoft.com/en-us/products/app-testing (found in search, **not fetched**).
- Docs: https://learn.microsoft.com/en-us/azure/app-testing/
- Pricing page: https://azure.microsoft.com/pricing/details/app-testing/ The page loaded, but the price cells render through JavaScript and showed "$-/minute". The Apify fetch timed out twice. **Prices were taken from the Azure Retail Prices API instead** (see Pricing).

### Rubric evidence

**1. Test coverage**
- (a) Cloud desktop browsers on Windows and macOS: **PARTIAL.** Windows and Linux only, no macOS. "validate your web app across major browsers on both Linux and Windows" (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/overview-run-playwright-tests-at-scale). Same page: "Run tests simultaneously across all modern browsers on Windows, Linux, and mobile emulation". The price API has meters for Linux and Windows test minutes only. The retired Playwright Testing service had a "MacOS Test" meter; Playwright Workspaces has none. Score as Windows FOUND, macOS NOT FOUND.
- (b) Real iOS devices: **NOT FOUND.** The docs describe only "mobile emulation of Google Chrome for Android and Mobile Safari" (same URL).
- (c) Real Android devices: **NOT FOUND.** Same evidence.
- (d) iOS simulators / Android emulators: **NOT FOUND** as device simulators or emulators. The service offers only Playwright browser mobile emulation, quoted in (b). Do not score this as an emulator.
- (e) Local, staging or private apps: **FOUND.**
  - "You can use the service to run tests for apps on localhost, or that you host on your infrastructure." This uses Playwright's `exposeNetwork` option, for example `<loopback>` (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/how-to-test-local-applications).
  - VNet private access is in preview: "Private website access is in preview." It lets "browser automation against applications in a virtual network without exposing those applications" run (https://learn.microsoft.com/en-us/azure/app-testing/playwright-cloud-browsers/capabilities/private-website-access).

**2. Framework support**
- Selenium: **NOT FOUND.**
- Playwright: **FOUND.** "Run Playwright tests by using the Playwright Test Runner or connect directly to cloud browsers through the Chrome DevTools Protocol" (overview URL). Two test runners are documented: Playwright Test (Node, `@azure/playwright`) and NUnit (.NET, `Azure.Developer.Playwright.NUnit`) (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/quickstart-run-end-to-end-tests).
- Cypress: **NOT FOUND.**
- Appium: **NOT FOUND.**
- Espresso / XCUITest: **NOT FOUND.**

**3. Free and entry access**
- Free trial: **FOUND.** "try Playwright Workspaces for free for 30 days and 100 browser minutes."
  - Limits table: 30 days, 100 minutes, 1 workspace. The trial applies only to the *first* workspace in a subscription.
  - "If you exceed any of these limits, the workspace is automatically converted to the pay-as-you-go billing model."
  - Source: https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/how-to-try-playwright-workspaces-free
  - The pricing page's static text also lists "30 Day free trial (First 100 test minutes)" as "Free".
- Cheapest paid option: pay-as-you-go, with no plan or subscription tier. **$0.01 per test minute, Linux browsers** (US East, USD) per the Azure Retail Prices API. There is no monthly plan and no annual commitment. See Pricing.

**4. Pricing clarity**
- Top tier sales-only? **No tiers.** It is pure consumption billing, and no sales-only tier was found.
- Entry price published? **Yes, via the Azure price feed (meter "Playwright Linux Test Minutes", $0.01 / 1 Minute).** The pricing page renders it with JavaScript, and the static fetch showed "$-/minute".
- Unit: **per test minute (browser minute), by OS.** "With Playwright Workspaces, you get charged based on the number of total test minutes" (quickstart URL).
- Annual-only? **No.** Pay-as-you-go.

**5. Admin and data controls**
- SSO (SAML): **FOUND (via Microsoft Entra ID).** "Playwright Workspaces integrates with Microsoft Entra ID to provide secure, enterprise-grade authentication and authorization" (overview URL). The docs also say "Microsoft Entra ID is the default and recommended authentication for the service" (quickstart URL). SAML is not named on these pages: sign-in goes through the customer's Entra tenant.
- RBAC: **FOUND.** "The service uses Azure role-based access control (Azure RBAC) to authorize access rights to your workspace." The roles are Playwright Workspace Reader, Contributor and Owner, plus custom roles and Entra security groups (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/how-to-manage-workspace-access).
- Audit logs: **PARTIAL / weak.** The only service-doc mention is: "Deleting a workspace is an irreversible action. The workspace and the activity log can't be recovered" (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/how-to-manage-playwright-workspace). For the MCP browser sessions, the portal's "Browser activity log" lists sessions with their creator (observability quickstart, below). No dedicated audit-log page for Playwright Workspaces was found. Score as weak or partial.
- IP allowlisting / private or dedicated devices: **PARTIAL.** VNet private access (preview) uses a delegated subnet (private-website-access URL). Access-token auth is "disabled by default" (quickstart). No IP allowlist and no dedicated devices were found.
- Data retention / residency: **FOUND.**
  - "Playwright Workspaces doesn't store or process customer data outside the region you deploy the workspace in" (overview URL).
  - Seven regions: Australia East, East Asia, East US, Japan East, Switzerland North, West Europe, West US 3.
  - Reports and recordings go to a storage account the customer owns: "You own and control this storage account, including its region, access, network settings, and data retention" (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/quickstart-observability-with-playwright-workspaces).
  - Caveat: regional affinity is on by default. "By default, when you create a new workspace, the service runs tests in an Azure region closest to the client machine." You can disable it (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/how-to-optimize-regional-latency).
- SOC 2 / ISO 27001: **NOT FOUND for this service.**
  - The Playwright Workspaces docs say nothing on SOC 2 or ISO.
  - The Azure ISO 27001 and SOC 2 offering pages (learn.microsoft.com/en-us/azure/compliance/offerings/offering-iso-27001 and offering-soc-2) do not name App Testing, Playwright or Load Testing in their fetched HTML.
  - The FedRAMP audit-scope page lists "Azure Load Testing" but not Playwright Workspaces.
  - Do not claim service-level SOC 2.

### Pricing (exact)
Source: Azure Retail Prices API, https://prices.azure.com/api/retail/prices (serviceName "Azure App Testing"), fetched 2026-12-05. Prices are in USD.

| Meter | Price | Unit | Regions |
|---|---|---|---|
| Playwright Linux Test Minutes | $0.01 | 1 Minute | US East, West US 3, West Europe, East Asia, Switzerland North, Israel Central |
| Playwright Linux Test Minutes | $0.0145 | 1 Minute | Japan East, Australia East (effective 2026-07-01) |
| Playwright Windows Test Minutes | $0.02 | 1 Minute | US East, West US 3, West Europe, East Asia, Switzerland North, Israel Central |
| Playwright Windows Test Minutes | $0.029 | 1 Minute | Japan East, Australia East |
| Playwright Free Test Minutes | $0.00 | 1 Minute | all |

- The pricing page lists two rows: "Cloud browsers hosted on Linux operating system" and "Cloud browsers hosted on Windows operating system", both shown "/minute". The rates were not rendered in the fetch. Its currency note: "Prices are calculated based on US dollars and converted using London closing spot rates."
- Observability (reports and recordings) storage is billed through the customer's Azure Storage: "Storage costs are determined based on your storage account's data-retention settings."
- Parallelism: "With Playwright Workspaces, you can run with up to 50 parallel workers" (quickstart URL).

### 4 standout features
1. Per-minute consumption billing with no seat or parallel fee. "With Playwright Workspaces, you get charged based on the number of total test minutes" (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/quickstart-run-end-to-end-tests).
2. No test rewrite needed. "Integrate your existing Playwright test suite without changing your test code" (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/overview-run-playwright-tests-at-scale).
3. Live debugging. "Take Control enables you to interact directly with the running browser" (overview URL).
4. Remote MCP server for AI agents. "Playwright Workspaces includes a remote Model Context Protocol (MCP) server that enables AI tools and agents" (overview URL).

### Integrations (vendor docs)
- CI/CD: Azure Pipelines, documented in the CI quickstart (https://learn.microsoft.com/en-us/azure/app-testing/playwright-workspaces/quickstart-automate-end-to-end-testing). Dropped: GitHub Actions (excluded).
- IDE: Playwright Test extension for Visual Studio Code (quickstart).
- Frameworks: Playwright Test (Node.js) and NUnit (.NET). The observability and reporting feature supports only the Playwright runner with the JS SDK: "NUnit and other runners aren't currently supported" (observability quickstart).
- Agents: Microsoft Foundry browser automation tool (overview).

### Pros (factual)
1. 30-day trial with 100 browser minutes, and no plan purchase needed (free-trial URL).
2. In-region data residency across 7 Azure regions, with artifacts stored in a storage account the customer controls (overview and observability URLs).
3. Azure RBAC with three built-in Playwright roles, plus Entra ID sign-in (manage-workspace-access URL).

### Cons (factual)
1. No macOS, Safari-on-macOS or real mobile devices. "major browsers on both Linux and Windows" only, plus mobile emulation (overview-run-at-scale URL).
2. Playwright only. Selenium, Cypress and Appium are not mentioned anywhere in the docs.
3. Private VNet access is preview-only. "Preview features don't have a service-level agreement and aren't recommended for production workloads" (private-website-access URL). Reporting needs a storage account on a public endpoint: "Storage accounts configured for private-endpoint-only access aren't supported" (observability URL).

### Recent changes
- Microsoft Playwright Testing retired 2026-03-08, replaced by Playwright Workspaces in Azure App Testing (retirement banner URL above).
- Playwright Workspaces price meters have been effective since 2025-09-01. Japan East and Australia East pricing started 2026-07-01 (Retail Prices API).
- Private website access (preview) and session recording docs were updated 2026-11-20.

### Pages that failed or were not used
- https://azure.microsoft.com/pricing/details/app-testing/ : loaded, but prices are rendered with JavaScript ("$-/minute"). Apify fetch timed out twice.
- https://aka.ms/mpt/migration-guidance : redirects to github.com (excluded). Not fetched.

---

## 2. Katalon (TestCloud, now labelled "Test Execution - Cloud" in docs)

**Excluded-vendor check:** Katalon, Inc. (katalon.com, 1720 Peachtree Street NW, Atlanta, GA) is **not** on tech-listicle-team/excluded-vendors.md, and I found no parent company on that list. OK to include.

**Official name and status:** The cloud grid is **Katalon TestCloud**. The docs now title it "Katalon Test Execution - Cloud" (for example, "Supported environments for Katalon Test Execution - Cloud"). It is an add-on within **Katalon True**, the platform that bundles Studio, TestOps, TestCloud, Runtime Engine and TrueTest.
- Homepage: https://katalon.com/ ; TestCloud page: https://katalon.com/testcloud
- Pricing: https://katalon.com/pricing (final URL https://katalon.com/pricing/)
- Docs: https://docs.katalon.com/katalon-testcloud/...
- What it is: "Run suites in parallel on real browsers, devices and your own CI runners" (pricing page nav).

### Rubric evidence

**1. Test coverage**
- (a) Cloud desktop browsers on Windows and macOS: **FOUND.** "Cross-browser test execution against Chrome, Firefox, Safari and Edge on Windows and macOS" (https://katalon.com/testcloud).
  - The docs list Windows, Linux and macOS for web testing. Safari is "10-26" on macOS (https://docs.katalon.com/katalon-testcloud/supported-environments-for-katalon-testcloud, updated September 2026).
  - Caveat: the feature-comparison doc's table still says "Windows and Linux" with "Chrome, Firefox, and Edge" (https://docs.katalon.com/katalon-testcloud/testcloud-feature-comparison, updated October 2026). The newer supported-environments page and the release notes ("Added Safari version 18 and 19 compatibilities on macOS") confirm macOS.
- (b) Real iOS devices: **FOUND.** "The following are the supported iOS and Android real devices" (supported-environments URL). The list runs from iOS 15 to iOS 26 and includes iPhone 17 Pro Max.
- (c) Real Android devices: **FOUND.** Same page, Android 17 down to older versions. Devices include Pixel 9, Galaxy S26 and more.
- (d) iOS simulators / Android emulators: **NOT FOUND.** The docs list real devices only.
- (e) Local / private apps: **FOUND.**
  - "Private and local site testing lets TestCloud reach internal environments" (testcloud FAQ).
  - The Playwright integration doc lists two options. Katalon Tunnel ("a tunnel client runs on a machine that can reach the application") and IP whitelisting ("Your network team allowlists the Cloud Execution IP addresses") (https://docs.katalon.com/katalon-platform/integrations/testing-framework/playwright-integration).

**2. Framework support**
- Selenium: **FOUND (Katalon Studio-based, plus a marketing claim).**
  - "Bring the test automation you already have: Katalon Studio, Playwright, Selenium, Appium, and more" (https://katalon.com/testcloud).
  - Release notes (2025-02-26): "Test Execution - Cloud Automation Hub (Beta), a faster and more reliable solution for running Selenium tests".
  - No docs page was found for pointing a raw, non-Katalon Selenium project at TestCloud.
- Playwright: **FOUND, with limits.** "Katalon True works with your existing Playwright project in two ways" (playwright-integration URL, updated December 2026). Limits from the same page:
  - Platform-triggered runs offer only "Chrome and Chrome (headless) on Windows and Linux".
  - The project must use TypeScript ("Playwright projects written in JavaScript are not parsed").
- Cypress: **NOT FOUND as execution.** The integrations page offers result upload only: "Submit test results from the Cypress framework to Katalon True" (https://docs.katalon.com/katalon-studio/integrations/integrations-in-katalon-platform).
- Appium: **FOUND.** The testcloud page quote above names Appium. The release notes also state: "Users can configure Appium version in the Cloud Execution desired capabilities settings" (https://docs.katalon.com/katalon-testcloud/katalon-testcloud-release-notes).
- Espresso / XCUITest: **NOT FOUND.**

**3. Free and entry access**
- Free plan: **FOUND** (Katalon Studio Free, $0). It covers local authoring and execution only and excludes cloud execution. "Author and run tests locally". In the feature table, Cloud execution is "Not included" on Free (https://katalon.com/pricing).
- Free trial: **FOUND.** "No credit card is needed." "Every new account gets 30 days" with "3 TestCloud Cross-Browser sessions" (pricing FAQ, from the page's structured FAQ text). The docs agree: "a free trial of 3 cloud sessions for Desktop Browser Testing, valid for 30 days" (feature-comparison URL). The sign-up trial "does not include TestOps, TestCloud Mobile Devices"; a True trial is available by request.
- Cheapest published paid option:
  - Cheapest product overall: Katalon TestOps (monthly) at $80 per seat per month, billed monthly.
  - Cheapest way to get a TestCloud automation grid: a TestCloud session needs a Studio or TestOps seat. "They extend a Studio or TestOps seat and are not sold on their own." The cheapest combination is a TestOps seat plus a TestCloud Cross Browser session at $1,519 per session per year.
  - Cheapest bundle that includes a session: **True Manual, $900 per seat per year**, "plus 1 TestCloud Cross Browser session per 5 seats. Billed annually only."
  - Studio Professional: **$1,800 per seat per year** (annual), or **$180 per seat per month billed monthly**.

**4. Pricing clarity**
- Top tier sales-only? **Yes.** Studio Enterprise is "Custom", "Talk to sales". Katalon True Enterprise is "Custom pricing".
- Entry price published? **Yes.**
- Per-parallel price published? **Yes.** TestCloud is priced per session, and "one session is one concurrent slot for a specific session type". The page also says: "There are no per-run or usage fees" (pricing FAQ).
- Annual-only entry? **Mixed.** Studio Professional and TestOps both offer monthly billing ($180 and $80 per seat per month). True Manual, True Automation and TestCloud sessions are priced per year: "Billed annually only" applies to the True bundles, and the TestCloud prices are "per session per year".

**5. Admin and data controls**
- SSO (SAML): **FOUND, Enterprise only.** "Katalon True supports SAML 2.0 Single Sign-On (SSO)" and requires "a True Enterprise subscription" (https://docs.katalon.com/katalon-platform/administer/administration-and-licensing-alternate/manage-systems/general/general-setting/sso-and-scim). Pricing table: "SSO & SCIM user provisioning" is "Not included" on Professional.
- RBAC: **FOUND.**
  - "Roles determine what a user can see and do, whether at the Account level ... or the Project level" (https://docs.katalon.com/katalon-platform/administer/administration-and-licensing-alternate/about-administration).
  - The pricing page lists "Role-based access control and audit logs" under Enterprise.
- Audit logs: **FOUND (Enterprise).** Pricing lists "Role-based access control and audit logs" for Enterprise. The security page says: "Available product activity and audit records support security review, compliance evidence, and investigation workflows" (https://katalon.com/security).
- IP allowlisting / private devices: **FOUND.**
  - IP allowlisting: quoted in 1(e).
  - Private devices: "Private Device Testing: Perform mobile tests on private devices where you can have more control" (feature-comparison URL).
  - Pricing also lists "Private SaaS / dedicated environment" for Enterprise.
- Data retention / residency: **FOUND (residency).** "Regional hosting options are available in the United States and Europe; availability depends on the product and deployment model" (https://katalon.com/security). No TestCloud data-retention control was found.
- SOC 2 / ISO 27001: **FOUND.**
  - "SOC 2 Type II - examination completed against the American Institute of Certified Public Accountants (AICPA) Trust Services Criteria."
  - "ISO/IEC 27001:2022 - recertified for Katalon's Information Security Management System."
  - The audit concluded August 2026. Source: https://trust.katalon.com/ (2026 audit post).
  - "The SOC 2 Type II report is released under a non-disclosure agreement" (same page).
  - The security page also lists ISO/IEC 27017 and ISO/IEC 42001 as "Certified".

### Pricing (exact, USD; from https://katalon.com/pricing visible text plus the page's structured offer data and FAQ)
- **Katalon Studio Free:** $0. "Author and run tests locally". Limited to "Up to 40, static" test suites. No parallel, CI/CD or cloud execution.
- **Katalon Studio Professional:** "$1,800 / seat / year". "Billed annually". "For your first 5 seats". List price $2,199 ("Save 20%"), "≈ $150 / seat / month". A monthly option is shown only in the FAQ and structured data: "$180/seat/month billed monthly".
- **Katalon Studio Enterprise:** "Custom". "Annual contract, tailored to your seats, deployment and compliance needs". "Talk to sales".
- **True Manual:** "$900 per seat per year: TestOps for every seat, plus 1 TestCloud Cross Browser session per 5 seats. Billed annually only."
- **True Automation:** "$2,500 per seat per year: Katalon Studio and TestOps for every seat, plus 1 TestCloud Cross Browser session per 5 seats. Billed annually only."
- **Katalon True Enterprise:** "Custom pricing."
- **Katalon TestOps:** $800 per seat per year for the first 5 seats bought online, then the $1,000 list price. Monthly: $80 per seat per month.
- **TestCloud Cross Browser** (add-on): "$1,519 per session per year for the first 5 sessions bought online, then the $1,899 list price". Covers "Automated runs and live sessions on cloud desktop and mobile browsers."
- **TestCloud Mobile Devices** (add-on): $1,519 per session per year, then $1,899 list. "Real iOS and Android devices for automated runs and live testing."
- **TestCloud Live Testing** (add-on): $300 per session per year, then $372 list. "Manual live sessions on cloud desktop browsers, with no automation runs."
- **Katalon Runtime Engine:** $1,399 per license per year, then $1,749 list.
- **TrueTest:** custom, sold through sales.
- Unit definition: "one session is one concurrent slot ... Runs and testing duration are unlimited within your purchased capacity."
- Note: the "Katalon True" pricing tab did not render in the static fetch. The True, TestOps and TestCloud prices come from the page's embedded structured data (JSON-LD offers) and FAQ answers, both served on https://katalon.com/pricing. The Studio prices are in the visible text.

### 4 standout features
1. Real devices plus sensor-style testing. "Set device location by IP or GPS, and simulate fingerprint scans" (https://katalon.com/testcloud).
2. Camera injection. "Test QR, barcode and document-scan flows by feeding images straight to the camera" (https://katalon.com/testcloud).
3. Flat session pricing with unlimited minutes. "There are no per-run or usage fees" (https://katalon.com/pricing FAQ).
4. Private database testing through the tunnel. "allows users to connect to their private resources (e.g., databases, SSH services, internal APIs)" (release notes URL).

### Integrations (vendor docs: https://docs.katalon.com/katalon-studio/integrations/integrations-in-katalon-platform and the pricing page)
- CI/CD: Jenkins, Azure DevOps, GitLab CI/CD, Bitbucket, AWS CodeBuild, Travis CI, CodeShip, Docker. Dropped (excluded): GitHub Actions, CircleCI, BuildKite.
- Issue trackers / ALM: Jira (Cloud and Data Center), Azure DevOps Test Plans, TestLink. Dropped (excluded): TestRail, qTest (Tricentis), Zephyr Scale (SmartBear). Rally was dropped as a precaution because of possible Broadcom ownership; this is unverified.
- Chat: Slack, Email.
- Frameworks (result upload into Katalon True): Mocha, Jest, Pytest, Cypress, Playwright. Execution on TestCloud is available for Katalon Studio (Selenium/Appium-based) and for Playwright in the limited mode described above.
- Source control: GitLab, Bitbucket, Azure Repos. Dropped: GitHub (excluded).
- Dropped (excluded): the TestMu Selenium Grid integration.

### Pros (factual)
1. Real iOS and Android devices plus Windows, Linux and macOS desktop browsers in one add-on family (supported-environments URL).
2. Published per-session prices with unlimited minutes. "Runs and testing duration are unlimited within your purchased capacity" (pricing FAQ).
3. SOC 2 Type II and ISO/IEC 27001:2022, with the audit completed August 2026 (https://trust.katalon.com/).

### Cons (factual)
1. SSO/SAML and SCIM are Enterprise-only. "SSO & SCIM user provisioning" is "Not included" on Professional (pricing table), and the SSO doc requires "a True Enterprise subscription".
2. TestCloud is not sold standalone. "They extend a Studio or TestOps seat and are not sold on their own" (pricing FAQ). Session prices are annual.
3. Playwright support is narrow: "Chrome and Chrome (headless) on Windows and Linux"; JavaScript projects are "not parsed" (playwright-integration URL). Cypress is limited to result upload. No Espresso or XCUITest.

### Recent changes
- TestCloud's docs now use the name "Test Execution - Cloud". The release-notes page is titled "Katalon Test Execution Cloud Release Notes", and its latest entry is dated November 5, 2026.
- The platform is branded "Katalon True" (the pricing title is "Katalon Pricing: Studio & Katalon True Plans").
- Private site testing for Live Testing via tunnel or IP whitelisting was added 2025-11-26 (release notes).
- The Playwright integration doc was updated December 2026.
- The 2026 SOC 2 Type II and ISO audit concluded August 2026 (trust.katalon.com).

### Pages that failed
- https://docs.katalon.com/katalon-platform/plans/testcloud : 404, not used.
- The katalon.com/pricing "Katalon True" tab did not render in the static fetch. Its data came from structured data and FAQ text on the same URL.
