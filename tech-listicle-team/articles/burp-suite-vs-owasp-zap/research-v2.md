# Research v2: Burp Suite vs OWASP ZAP

Docs-based. All sources fetched 2026-11-15. ZAP site footer reads "ZAP by Checkmarx"; Checkmarx and PortSwigger are not on excluded-vendors.md.

| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| B1 | Burp Suite Professional lists a $499 buy price | https://portswigger.net/burp/pro | 2026-11-15 | "BUY NOW - $499" |
| B2 | Community Edition is a free manual toolkit | https://portswigger.net/burp/communitydownload | 2026-11-15 | "Start your web security testing journey for free - download our essential manual toolkit." |
| B3 | Community includes Repeater, Decoder, Sequencer, Comparer | https://portswigger.net/burp/communitydownload | 2026-11-15 | "Essential tools - Repeater, Decoder, Sequencer, and Comparer." |
| B4 | Community has only an Intruder demo | https://portswigger.net/burp/communitydownload | 2026-11-15 | "Burp Intruder (demo)." |
| B5 | Pro adds full Intruder and Pro-only BApps | https://portswigger.net/burp/communitydownload | 2026-11-15 | "Pro-exclusive BApp extensions." |
| B6 | Burp Suite DAST has SAML SSO | https://portswigger.net/burp/enterprise | 2026-11-15 | "SAML SSO into your identity provider." |
| B7 | DAST triggers scans from CI/CD such as Jenkins and GitLab CI | https://portswigger.net/burp/enterprise | 2026-11-15 | "CI/CD pipelines Jenkins GitHub Actions GitLab CI Azure DevOps" |
| B8 | DAST uses a Chromium crawler for JavaScript SPAs | https://portswigger.net/burp/enterprise | 2026-11-15 | "Browser-powered Chromium crawler that handles modern JavaScript SPAs." |
| B9 | DAST has role-based access control and audit trails | https://portswigger.net/burp/enterprise | 2026-11-15 | "Role-based access control." |
| B10 | DAST is cloud-hosted or self-hosted, including Kubernetes | https://portswigger.net/burp/dast/hosting-options | 2026-11-15 | "Self-hosted - Kubernetes deployment" |
| Z1 | ZAP is free and open source | https://www.zaproxy.org/ | 2026-11-15 | "Free and open source." |
| Z2 | ZAP has a community add-on marketplace | https://www.zaproxy.org/ | 2026-11-15 | "ZAP marketplace contains add-ons that have been contributed by the community." |
| Z3 | ZAP Automation Framework is controlled by one YAML file | https://www.zaproxy.org/docs/automate/automation-framework/ | 2026-11-15 | "It allows you to control ZAP via one YAML file" |
| Z4 | Framework has openapi, soap and graphql jobs | https://www.zaproxy.org/docs/automate/automation-framework/ | 2026-11-15 | "Details on the openapi, soap, and graphql jobs" |
| Z5 | Framework supports browser and oauth2 authentication | https://www.zaproxy.org/docs/automate/automation-framework/ | 2026-11-15 | "oauth2 authentication" |
| Z6 | ZAP ships a bare Docker image for CI | https://www.zaproxy.org/docs/docker/about/ | 2026-11-15 | "ideal for CI environments" |
| Z7 | Current release is ZAP 2.17.0 | https://www.zaproxy.org/download/ | 2026-11-15 | "ZAP 2.17.0" |
| Z8 | Windows and Linux builds need Java 17+ | https://www.zaproxy.org/download/ | 2026-11-15 | "The Windows and Linux versions require Java 17 or higher to run." |
| Z9 | ZAP releases are unsigned | https://www.zaproxy.org/download/ | 2026-11-15 | "ZAP releases are currently unsigned." |
| Z10 | Framework has spider and spiderAjax jobs | https://www.zaproxy.org/docs/automate/automation-framework/ | 2026-11-15 | "Details on the spider job and spiderAjax job" |

Uncertain: B1 billing term (per year or per user) not stated in fetched text. DAST price not shown on fetched pages. No SSO found in ZAP docs.
