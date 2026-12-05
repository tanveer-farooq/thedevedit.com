# Research: AWS Device Farm and Firebase Test Lab (fetched Dec 5, 2026)

All quotes copied from pages fetched Dec 5, 2026. Docs-based only. Excluded vendors removed (GitHub links on AWS/Firebase pages for sample apps and templates: dropped: excluded).

---

## 1. AWS Device Farm

- **Official name:** AWS Device Farm
- **What it is:** AWS-hosted service for running tests on real Android/iOS devices and on Selenium desktop browsers (Windows only).
- **Homepage:** https://aws.amazon.com/device-farm/
- **Pricing page:** https://aws.amazon.com/device-farm/pricing/ (no redirect)
- **Docs:** https://docs.aws.amazon.com/devicefarm/ (developer guide plus a separate desktop browser testing guide under /devicefarm/latest/testgrid/)
- Homepage: "AWS Device Farm is an application testing service that lets you improve the quality of your web and mobile applications"

### Rubric evidence

**1. Test coverage**
- (a) Cloud desktop browsers on Windows and macOS: **PARTIAL (Windows FOUND, macOS NOT FOUND)**
  - https://docs.aws.amazon.com/devicefarm/latest/testgrid/techref-support.html : supported platforms table lists only "Microsoft Windows | windows". Browsers: Chrome, Firefox, Microsoft Edge (Chromium), each with "Supported platforms: windows".
  - Same page: "Device Farm desktop browser testing does not support requesting specific releases of browsers." (only `latest`, `latest-1`, `latest-2`)
  - Same page: "AWS Device Farm no longer supports Microsoft Internet Explorer"
  - Homepage: "Run your tests on multiple desktop browsers, including Chrome and Firefox"
  - Desktop browser testing is still offered (homepage, pricing page and testgrid docs all live on Dec 5, 2026).
- (b) Real iOS devices: **FOUND**
  - https://aws.amazon.com/device-farm/faqs/ : "interacting with real Android and iOS devices in the AWS Cloud"
- (c) Real Android devices: **FOUND**
  - Same FAQ quote as (b). Homepage: "Device Farm offers 2,500+ devices for you to test your application on"
- (d) iOS simulators / Android emulators: **NOT FOUND**
  - https://aws.amazon.com/device-farm/faqs/ : "Does AWS Device Farm use simulators or emulators?" answer: "AWS Device Farm tests are run on real devices."
- (e) Local / staging / private apps via tunnel or private connection: **FOUND (Amazon VPC, not a tunnel)**
  - Desktop browsers: https://docs.aws.amazon.com/devicefarm/latest/testgrid/what-is-testgrid.html : "Device Farm desktop browser testing supports using Amazon VPC to test applications in an isolated environment."
  - Desktop browsers: https://docs.aws.amazon.com/devicefarm/latest/testgrid/techref-vpc.html : "Device Farm can connect to VPCs only within the `us-west-2` AWS Region."
  - Mobile devices: https://docs.aws.amazon.com/devicefarm/latest/developerguide/vpc-eni.html : "This feature is only available on private devices." and "connect to their private endpoints hosted on AWS, on-premise software, or another cloud provider"
  - VPC-ENI page: "Device Farm doesn't charge anything for creating ENIs in a customer's VPC in `us-west-2`."
  - Note: no local tunnel product found; private connectivity for mobile requires private devices.

**2. Framework support**
- Selenium: **FOUND (desktop browsers)** – https://docs.aws.amazon.com/devicefarm/latest/testgrid/what-is-testgrid.html : "This guide shows you how to run your Selenium tests on multiple desktop browsers hosted on AWS."
- Playwright: **NOT FOUND** (not named on homepage, pricing, FAQ, testgrid or test-types pages)
- Cypress: **NOT FOUND** (same pages)
- Appium: **FOUND** – https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-types.html : lists "Automatic Appium tests" for Android and iOS; "Device Farm supports Appium versions 1, 2, and 3." (custom environment). Client-side Appium via remote access: https://docs.aws.amazon.com/devicefarm/latest/developerguide/appium-endpoint.html : "you can run Appium tests from your local environment, targeting the session's device using a managed Appium endpoint."
- Native (Espresso / XCUITest): **FOUND**
  - https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-types-android-instrumentation.html : "Device Farm provides support for Instrumentation (JUnit, Espresso, Robotium, or any Instrumentation-based tests) for Android."
  - test-types.html iOS list: "XCTest" and "XCTest UI"
  - test-types.html: "Device Farm does not provide support for customizing the test environment for the XCTest framework."
  - Web apps on mobile: test-types.html: "Web applications are supported using Appium."
  - Discrepancy: homepage still names "Appium, Calabash, and Espresso"; the docs framework list does not include Calabash. Do not claim Calabash.

**3. Free and entry access**
- Free trial: **FOUND** – pricing page: "Device Farm comes with a one-time free trial of 1,000 device minutes." Footnote: "For a limited time, get a one-time trial of 1,000 free device minutes instead of the standard 250 device minutes."
  - Pricing page does not say whether the trial covers desktop browser testing; no desktop free tier stated.
- Cheapest paid option: pay as you go, no monthly fee.
  - Real devices: "$0.17 / DEVICE MINUTE"
  - Desktop browsers: "$0.005 / instance minute"
  - Cheapest monthly plan: Unmetered "STARTS AT $250.00/MONTH" ("priced at $250.00 per slot per month"), billed monthly; "You can cancel your subscription for one or more device slots at any time" (effective at next renewal date). No annual billing stated.

**4. Pricing clarity**
- Top tier sales-only? **Partially.** Private devices: "STARTS AT $200/MONTH." with a "Contact us" button; docs: "If you're interested in using a fleet of private devices, contact us." (https://docs.aws.amazon.com/devicefarm/latest/developerguide/working-with-private-devices.html). Unmetered slots are self-serve with a published price.
- Entry price published: **YES** ($0.17/device minute; $0.005/instance minute).
- Per-unit price published: **YES** – per device minute, per desktop instance minute, per device slot per month ("Device slots correspond to concurrency.").
- Entry price only with annual billing: **NO** (pay as you go; slots monthly).
- Slot unit detail: "Unmetered pricing is based on the number of device slots you purchase for each usage type (automated test or remote access) and device family (Android or iOS)"
- Desktop example on pricing page: "You will be charged $1.50 (300 instance minutes * $0.005 per instance minute)"

**5. Admin and data controls**
- SSO (SAML): **FOUND (via AWS sign-in; SAML not named on the Device Farm page)** – https://docs.aws.amazon.com/devicefarm/latest/developerguide/security-iam.html : "You can sign in as a federated identity using credentials from an identity source like AWS IAM Identity Center"
- Roles / RBAC: **FOUND** – same page: "Using policies, administrators specify who has access to what"; managed policy "AWSDeviceFarmFullAccess" ("Provides full access to all AWS Device Farm operations.")
- Audit logs: **FOUND** – https://docs.aws.amazon.com/devicefarm/latest/developerguide/logging-using-cloudtrail.html : "AWS Device Farm is integrated with AWS CloudTrail" and "CloudTrail captures all API calls for AWS Device Farm as events."
- IP allowlisting / private or dedicated devices: **FOUND (private devices)** – working-with-private-devices.html: "This device is exclusive to your AWS account." FAQ: "A private device is a physical instance of a phone or tablet that is exclusive to your account." Note: "Currently, private devices are available only in the AWS US West (Oregon) Region (`us-west-2`)."
- Data retention / residency: **FOUND (retention, fixed policy + manual delete); residency NOT FOUND (us-west-2 only for private devices and VPC)**
  - FAQ: "Apps and test packages are automatically removed after 30 days."
  - FAQ: "Logs, video recordings, and other artifacts are stored for 400 days."
  - FAQ: "You can also choose to delete files and results at any time through the AWS Device Farm console or API."
  - FAQ (device cleanup caveat): "it is possible for data to persist between sessions in some cases"
- SOC 2 / ISO 27001: **SOC 2 NOT FOUND; ISO 27001 FOUND**
  - https://aws.amazon.com/compliance/services-in-scope/SOC/ ("Last updated: November 24, 2026"): Device Farm is not in the SOC 1,2,3 list.
  - https://aws.amazon.com/compliance/iso-certified/ ("Last updated: September 1, 2026"): "AWS Device Farm" appears in the list under "AWS services that are covered under the certifications are listed below." Certifications named on that page: "ISO/IEC 27001:2022, 27017:2015, 27018:2019, 27701:2019, 22301:2019, 20000-1:2018, 9001:2015, and CSA STAR CCM v4.0."

### Pricing (exact, from https://aws.amazon.com/device-farm/pricing/)
| Option | Price as shown | Unit / billing |
|---|---|---|
| Real devices, pay as you go | "$0.17 / DEVICE MINUTE" | per device minute; after free trial |
| Real devices, Unmetered | "STARTS AT $250.00/MONTH" | "$250.00 per slot per month", per usage type (automated or remote access) and per device family (Android or iOS); monthly, cancel anytime |
| Private devices | "STARTS AT $200/MONTH." | contact us; "Test on dedicated devices deployed exclusively for your account" |
| Desktop browser testing, pay as you go | "$0.005 / instance minute" | per browser instance minute |
| Free trial | "one-time free trial of 1,000 device minutes" | limited-time; standard is 250 device minutes |

### 4 standout features
1. Desktop Selenium grid billed per minute – "$0.005 / instance minute" – https://aws.amazon.com/device-farm/pricing/
2. Private VPC access for desktop browser sessions – "enabling testing of isolated, non-internet-facing services and apps" – https://docs.aws.amazon.com/devicefarm/latest/testgrid/techref-vpc.html
3. Client-side Appium against a remote device – "connect to a Device Farm device from any Appium client environment of your choice" – https://docs.aws.amazon.com/devicefarm/latest/developerguide/appium-endpoint.html
4. Private device lab with custom OS images – "Private devices can have custom, static configurations and run custom OS images." – https://aws.amazon.com/device-farm/faqs/

### Integrations
- CI/CD: Jenkins – https://docs.aws.amazon.com/devicefarm/latest/developerguide/continuous-integration-jenkins-plugin.html : "The Jenkins CI plugin provides AWS Device Farm functionality from your own Jenkins continuous integration (CI) server."
- IDE/CI (homepage): "continuous integration environments like Android Studio and Jenkins" – https://aws.amazon.com/device-farm/
- Access: AWS SDK, AWS CLI, console (testgrid docs: "You access this feature through the AWS SDK.")
- Issue trackers: none found on fetched pages.
- Frameworks: Selenium (desktop), Appium, Android Instrumentation (JUnit, Espresso, Robotium), XCTest, XCTest UI, built-in fuzz.

### Pros (with URL)
1. Published, low per-minute pricing for both devices and desktop browsers; no subscription needed – https://aws.amazon.com/device-farm/pricing/
2. AWS-native controls documented by Device Farm docs: IAM policies and CloudTrail logging of all API calls – security-iam.html, logging-using-cloudtrail.html
3. Built-in fuzz test needs no scripts: "Built-in: fuzz (Android and iOS)" – https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-types.html

### Cons (with URL)
1. Desktop browsers are Windows-only (Chrome, Firefox, Edge); no macOS or Safari – https://docs.aws.amazon.com/devicefarm/latest/testgrid/techref-support.html
2. No Playwright or Cypress support named; no emulators/simulators ("tests are run on real devices") – https://aws.amazon.com/device-farm/faqs/
3. Mobile VPC connectivity and private devices are private-device-only, sales-assisted, us-west-2 only – https://docs.aws.amazon.com/devicefarm/latest/developerguide/vpc-eni.html
4. (extra) Not listed on AWS SOC services-in-scope page – https://aws.amazon.com/compliance/services-in-scope/SOC/

### Recent changes
- Free trial temporarily raised from 250 to 1,000 device minutes ("For a limited time"), no date given – pricing page.
- Legacy VPC endpoint services method labeled "Legacy (not recommended)"; VPC-ENI recommended – vpc-eni.html.
- Internet Explorer support dropped – techref-support.html (no date given).
- No retirement notice for Device Farm or its desktop browser testing found on homepage, pricing, FAQ or docs fetched today.

---

## 2. Firebase Test Lab

- **Official name:** Firebase Test Lab
- **What it is:** Google-hosted Android and iOS app testing on physical devices and Android virtual devices, run from the Firebase console, Android Studio or gcloud CLI.
- **Homepage/docs:** https://firebase.google.com/docs/test-lab
- **Pricing page:** https://firebase.google.com/pricing (no redirect); detailed quotas: https://firebase.google.com/docs/test-lab/usage-quotas-pricing
- Docs: "Firebase Test Lab is a cloud-based app testing infrastructure"

### IMPORTANT: deprecated, shuts down September 30, 2027
- https://firebase.google.com/docs/test-lab/migrate-faq : "we are deprecating Firebase Test Lab" and "Your test executions will be supported in Firebase Test Lab until September 30, 2027."
- Same page: "you won't be able to run any workflows after September 30, 2027. The Firebase Test Lab console and API will be shut down."
- Replacement: "Firebase Test Lab is being replaced by Google Cloud's Developer Device Platform."
- https://firebase.google.com/docs/test-lab/migrate : "The Developer Device Platform is in preview."
- Pricing change (migrate-faq): "Developer Device Platform will match Firebase Test Lab rates for all customers through April 30, 2027." After that: "pay-per-use and per-device slot subscription pricing". Also: "the Developer Device Platform requires your project to have billing enabled."
- Android Device Streaming is NOT deprecated (migrate-faq): "Android Device Streaming is not being deprecated."
- DDP migration doc (https://docs.cloud.google.com/developer-device-platform/migrate, redirected from .../device-run/migrate): "In the Preview release, Android Instrumentation and iOS XCTest are supported."
- Note: the Test Lab overview page (https://firebase.google.com/docs/test-lab) and the pricing page show no deprecation notice; the notice is on the migrate/migrate-faq pages.
- Developer Device Platform product/pricing page (https://cloud.google.com/products/developer-device-platform) FAILED to load (WebFetch returned title only; Apify 415). No claims about DDP prices.

### Rubric evidence

**1. Test coverage**
- (a) Cloud desktop browsers on Windows and macOS: **NOT FOUND** (overview lists only Android and iOS app test types)
- (b) Real iOS devices: **FOUND** – https://firebase.google.com/docs/test-lab/ios/get-started : "a wide range of iOS devices and models hosted in a Google data center". iOS device list (https://firebase.google.com/docs/test-lab/ios/available-testing-devices) shows 4 models, all "Physical" (iPad 10th gen, iPhone 11 Pro, iPhone 14 Pro, iPhone 8; iOS 16.6 shown). Note on that page: "iOS 18+ devices don't support videos in the results."
- (c) Real Android devices: **FOUND** – overview: "Test Lab uses real, production devices running in a Google data center"
- (d) Emulators/simulators: **FOUND (Android only)** – overview: "virtual Android test devices that run on faster Arm hosts"; https://firebase.google.com/docs/test-lab/android/avds : "Test Lab AVDs with an .arm or (Arm) suffix are advanced emulators". No iOS simulators in Test Lab (iOS get-started mentions simulators only for local runs).
- (e) Private/staging apps via tunnel or private connection: **PARTIAL (IP allowlisting only, no tunnel/VPC)** – https://firebase.google.com/docs/test-lab/android/get-started : "If your backend servers are protected by firewall rules, you can allow access for Test Lab's physical and virtual devices" using published IP blocks. "All network traffic generated by Test Lab devices originates from the following IP address blocks."

**2. Framework support**
- Selenium: **NOT FOUND**
- Playwright: **NOT FOUND**
- Cypress: **NOT FOUND**
- Appium: **NOT FOUND** – https://firebase.google.com/docs/test-lab/troubleshooting : "Does Test Lab support Appium, Flutter/FlutterDriver, ReactNative/Jest, or Cucumber?" answer: "we're currently unable to provide commitment to supporting these testing and app development platforms."
- Native (Espresso / XCUITest): **FOUND**
  - https://firebase.google.com/docs/test-lab/android/instrumentation-test : instrumentation test "that uses the Espresso or UI Automator Android test frameworks"
  - Same page: "Test Lab no longer supports the Robotium Android test framework."
  - iOS get-started: "XCTest (including XCUITests)"
  - Also: Robo test (Android; iOS in beta: "Robo for iOS+ is a beta release." – https://firebase.google.com/docs/test-lab/ios/robo-ux-test), Game Loop (iOS and Android), Flutter integration tests (docs index lists "Integration Testing with Flutter").

**3. Free and entry access**
- Free plan: **FOUND** – Spark (no-cost). https://firebase.google.com/docs/test-lab/usage-quotas-pricing : "10 test runs per day on virtual devices" and "5 test runs per day on physical devices"
- Blaze free allowance: "30 minutes of test time per day on physical devices" and "60 minutes of test time per day on virtual devices"
- Cheapest paid: Blaze pay as you go, no monthly fee. "$1 per hour for each virtual device"; "$5 per hour for each physical device". "Charges are calculated on a per-minute basis, rounded up to the nearest minute." No monthly or annual plan.
- Pricing page wording (https://firebase.google.com/pricing): Blaze virtual "No-cost up to 60 min/day" / "Then $1/device/hour"; physical "No-cost up to 30 min/day" / "Then $5/device/hour". Plan labels: "No-cost (Spark plan)" and "Pay as you go (Blaze plan)".
- Android Device Streaming (pricing page): "30 no-cost minutes per project, per month", then "15 cents for each additional minute" (Blaze).

**4. Pricing clarity**
- Top tier sales-only? **NO** – only Spark and Blaze; no enterprise/sales tier for Test Lab.
- Entry price published: **YES** ($1/device/hour virtual, $5/device/hour physical).
- Per-unit price published: **YES** – per device per hour, billed per minute.
- Entry price only annual: **NO**.
- Caveat: after migration, DDP pricing changes after April 30, 2027 (migrate-faq).

**5. Admin and data controls**
- SSO (SAML): **NOT FOUND** in Test Lab docs.
- Roles / RBAC: **FOUND** – https://firebase.google.com/docs/test-lab/android/iam-permissions-reference : "assign both: Firebase Test Lab Admin (`roles/cloudtestservice.testAdmin`) and Firebase Analytics Viewer"; viewer role "Firebase Test Lab Viewer (`roles/cloudtestservice.testViewer`)". Caution on same page: "Users assigned these predefined roles can access all Cloud Storage buckets associated with the Firebase project".
- Audit logs: **PARTIAL (Android Device Streaming only)** – https://firebase.google.com/docs/test-lab/android/android-device-streaming/cloud-audit-logs : "Cloud Audit Logs for Android Device Streaming let you track administrative and data-access operations". No Test Lab doc found saying test runs are audit-logged.
- IP allowlisting / private devices: **FOUND (published device IP blocks for firewall allowlisting); private/dedicated devices NOT FOUND** – get-started (Android): "You can also access this list by using the `gcloud beta firebase test ip-blocks list`". "The list is updated on average once a year."
- Data retention / residency: **Retention FOUND; residency NOT FOUND**
  - https://firebase.google.com/docs/test-lab/android/analyzing-results : "Detailed test results are available for 90 days after you run a test."; results can go to "a Cloud Storage bucket that you own" via `--results-bucket`.
  - https://firebase.google.com/support/privacy : Test Lab is listed under "Global services": "They could process data at any of the Google Cloud Platform locations or Google data center locations".
- SOC 2 / ISO 27001: **FOUND** – https://firebase.google.com/support/privacy : row "Firebase Test Lab" has checks in all six columns (ISO 27001, ISO 27017, ISO 27018, SOC 1, SOC 2, SOC 3). Page text: "All Firebase services have successfully completed the ISO 27001 and SOC 1, SOC 2, and SOC 3 evaluation process"

### Pricing (exact)
| Plan | Virtual devices | Physical devices | Unit / billing |
|---|---|---|---|
| Spark (no-cost) | "10 test runs per day" | "5 test runs per day" | free |
| Blaze (pay as you go) | "No-cost up to 60 min/day", "Then $1/device/hour" | "No-cost up to 30 min/day", "Then $5/device/hour" | per device hour, "rounded up to the nearest minute" |
| Android Device Streaming | "30 no-cost minutes per project, per month" | then "15 cents for each additional minute" (Blaze) | per minute |

### 4 standout features
1. Robo test needs no written test: Robo test "(does not require a pre-written test)" – https://firebase.google.com/docs/test-lab
2. Android virtual devices allow longer runs: "Virtual devices support a test duration of up to 60 minutes." – https://firebase.google.com/docs/test-lab/android/avds
3. Performance metrics on physical devices: "Tests run on physical devices also return performance metrics." – https://firebase.google.com/docs/test-lab/android/analyzing-results
4. Game Loop tests for games: "A test that uses a "demo mode" to simulate player actions in gaming apps." – https://firebase.google.com/docs/test-lab/ios/get-started

### Integrations
- Overview: "Test Lab is integrated with the Firebase console, Android Studio, and the gcloud CLI." – https://firebase.google.com/docs/test-lab
- CI: Jenkins – https://firebase.google.com/docs/test-lab/android/continuous ("Using Firebase Test Lab with Jenkins CI")
- Gradle Managed Devices, Testing API – iam-permissions-reference page
- Issue trackers: none found.
- Frameworks: Espresso, UI Automator, XCTest/XCUITest, Robo, Game Loop, Flutter integration tests.

### Pros (with URL)
1. Free Spark tier and daily free minutes on Blaze – https://firebase.google.com/docs/test-lab/usage-quotas-pricing
2. SOC 2 and ISO 27001 listed for Firebase Test Lab by name – https://firebase.google.com/support/privacy
3. Both physical devices and Arm-based Android emulators at published hourly rates – https://firebase.google.com/docs/test-lab/android/avds

### Cons (with URL)
1. Deprecated; console and API shut down September 30, 2027 – https://firebase.google.com/docs/test-lab/migrate-faq
2. No Appium, Selenium, Playwright or Cypress; no desktop browsers – https://firebase.google.com/docs/test-lab/troubleshooting
3. No tunnel/VPC to private apps (only firewall allowlisting by IP), no dedicated devices, no SSO documented – https://firebase.google.com/docs/test-lab/android/get-started
4. (extra) Small iOS device list (4 physical models shown) – https://firebase.google.com/docs/test-lab/ios/available-testing-devices

### Recent changes
- Deprecation announced; shutdown September 30, 2027; replacement Developer Device Platform (preview); price match through April 30, 2027 – https://firebase.google.com/docs/test-lab/migrate-faq and https://firebase.google.com/docs/test-lab/migrate (announcement date not shown on page).
- Robotium no longer supported – instrumentation-test page.

---

## Pages that failed or returned no usable content (no claims made from them)
- https://docs.aws.amazon.com/devicefarm/latest/developerguide/compliance.html – title only
- https://docs.aws.amazon.com/devicefarm/latest/developerguide/compliance-validation.html – JS redirect to docs welcome page, no content
- https://docs.aws.amazon.com/devicefarm/latest/developerguide/continuous-integration.html and .../aws-device-farm-gradle-plugin.html – JS redirect to welcome, no content (Gradle plugin not claimed)
- https://aws.amazon.com/compliance/services-in-scope/ISO/ – 404 (used https://aws.amazon.com/compliance/iso-certified/ instead)
- https://firebase.google.com/docs/test-lab/android/available-ip-addresses and .../test-lab-iam-permissions – 404 (guessed URLs; correct pages found and used)
- https://cloud.google.com/products/developer-device-platform – failed (WebFetch truncated; Apify 415)
