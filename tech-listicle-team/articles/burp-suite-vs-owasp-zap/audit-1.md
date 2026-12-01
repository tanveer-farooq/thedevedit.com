VERDICT: REVISE

# Audit 1: burp-suite-vs-owasp-zap (2026-11-15, speed mode)

Checked: research-v2.md quotes (fetched today), live recheck of portswigger.net/burp/pro ("$499") and /burp/communitydownload ("Intruder (demo)", "Intruder - full version"). Rubric math OK (Burp 8.8, ZAP 8.3). No excluded vendors (Checkmarx, PortSwigger clear). No em dashes; paragraphs within limits. Pricing table cells all supported by B1/B2/Z1; DAST "price not listed" matches research.
Links (curl): /application-security-tools/ 200, /penetration-testing-tools/ 200, /burp-suite-review/ 404, /owasp-zap-review/ 404.

## Fixes (exact, unique find -> replace)

1. [claim] Active scan not in sources (Z10 lists spider and spiderAjax only).
FIND: ZAP offers spider, AJAX spider and active scan jobs at no cost.
REPLACE: ZAP's Automation Framework offers spider and AJAX spider jobs at no cost.

2. [claim] Postman import unsourced for DAST.
FIND: Burp Suite DAST imports Postman collections, OpenAPI and SOAP definitions.
REPLACE: Burp Suite DAST covers API scanning, though we did not confirm its import formats in the fetched docs.

3. [claim] Table cell with Postman unsourced.
FIND: | API scanning | Postman, OpenAPI, SOAP in DAST | OpenAPI, SOAP, GraphQL jobs |
REPLACE: | API scanning | API scanning in DAST | OpenAPI, SOAP, GraphQL jobs |

4. [claim] Docker stable/weekly/nightly unsourced (Z6 supports bare image for CI only).
FIND: - Docker images for stable, weekly and nightly builds
REPLACE: - Bare Docker image built for CI environments

5. [claim] Maintainer unsourced; site footer reads "ZAP by Checkmarx".
FIND: **OWASP ZAP** is a free, open source web app scanner maintained by the ZAP Dev Team.
REPLACE: **OWASP ZAP** is a free, open source web app scanner, and its site footer reads "ZAP by Checkmarx".

6. [claim] "Proxy-based desktop UI" unsourced.
FIND: | Manual tools | Repeater, Decoder, Sequencer, Comparer, Intruder | Proxy-based desktop UI |
REPLACE: | Manual tools | Repeater, Decoder, Sequencer, Comparer, Intruder | Desktop app |

7. [claim] Stronger than sources.
FIND: For automated scans in CI, ZAP covers most needs for free.
REPLACE: For automated scans in CI, ZAP's docs list a YAML-driven framework and a CI Docker image at no cost.

8. [copy] Broken link markup; review pages return 404.
FIND: [Burp Suite review] [LINK PENDING: /burp-suite-review/] (https://thedevedit.com/burp-suite-review/) · [OWASP ZAP review] [LINK PENDING: /owasp-zap-review/] (https://thedevedit.com/owasp-zap-review/)
REPLACE: Burp Suite review [LINK PENDING] · OWASP ZAP review [LINK PENDING]
