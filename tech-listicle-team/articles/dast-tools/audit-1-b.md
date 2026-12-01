VERDICT: REVISE

Scope: #4 Detectify, #5 ZAP. Lint 0 FAIL (ZAP 162 words below card, Detectify integrations 3 items: warnings only). Sources fetched 2026-11-15: detectify.com/pricing, zaproxy.org/docs/automate/, zaproxy.org/docs/desktop/addons/graphql-support/. No excluded vendors. Rubric math: Detectify 7.65 -> 7.7 OK; ZAP 7.25 -> 7.3 OK. Detectify prices, user and team limits and SSO providers match the source.

Fixes (find -> replace):
1. ZAP packaged scans: the source says "easiest", not "quickest".
FIND: [Docker Packaged Scans](https://www.zaproxy.org/docs/automate/) are the quickest way to start ZAP automation.
REPLACE: [Docker Packaged Scans](https://www.zaproxy.org/docs/automate/) are "the easiest way to get started with ZAP automation."
2. ZAP GraphQL con is false: the official GraphQL Support add-on imports definitions and sends generated queries.
FIND:   - We found no GraphQL scanning on the pages we checked.
REPLACE:   - GraphQL support needs a separate add-on.
3. ZAP API wording: the source says "comprehensive API".
FIND: run headless with full control through its full API.
REPLACE: run headless with ["full control over ZAP via a comprehensive API"](https://www.zaproxy.org/docs/automate/).
4. Detectify agents: the pricing page confirms the agent counts but not the CI/CD wording.
FIND: [dedicated local network agents](https://detectify.com/pricing) test internal CI/CD pipelines; Professional includes one.
REPLACE: [internal scanning agents](https://detectify.com/pricing) cover internal environments; Professional includes one and Enterprise three.
5. Detectify why-picked: the same unverified CI/CD claim.
FIND: and local network agents for internal CI/CD pipelines.
REPLACE: and internal scanning agents from Professional up.
