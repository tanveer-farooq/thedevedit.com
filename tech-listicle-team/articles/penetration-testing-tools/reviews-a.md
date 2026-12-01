`#1` `Bu`

### Burp Suite

**Best for web app pentesting** · **8.5 /10** (editorial score) · [Visit Burp Suite ↗](https://portswigger.net/burp/pro)

Burp Suite is a web security testing toolkit with a free manual edition, a $499 Professional scanner and enterprise DAST.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Burp Suite homepage screenshot, caption "Burp Suite homepage, captured <date>", domain portswigger.net shown]

- **WHY WE PICKED IT:** Burp Suite scores highest on our rubric. It pairs a free Community Edition with a published Pro price, and Burp Suite DAST lists SAML SSO, RBAC, audit trails and a self-hosted option on its [enterprise page](https://portswigger.net/burp/enterprise).
- **WHO IT'S FOR:** Pentesters and AppSec teams testing web apps and APIs by hand, then scaling scans across many sites.
- **STANDOUT FEATURES:**
  - **Web vulnerability scanner:** Professional includes ["Burp Suite's web vulnerability scanner"](https://portswigger.net/burp/pro) alongside the manual tools.
  - **API scanning:** DAST can ["Scan APIs defined by Postman Collections, OpenAPI, SOAP, and GraphQL."](https://portswigger.net/burp/enterprise)
  - **CI step and API:** ["Plug Burp Suite DAST into your CI as a step"](https://portswigger.net/burp/enterprise), driven by a GraphQL API.
  - **Audit trails:** ["Audit trails on every scan and every issue change."](https://portswigger.net/burp/enterprise)
  - **BApp store:** a ["thriving BApp store"](https://portswigger.net/burp/pro) adds user-created extensions.
- **INTEGRATIONS:** Integrations include Jenkins, GitLab CI, Azure DevOps, Bitbucket Pipelines, Jira, ServiceNow, Okta, Microsoft Entra ID and HashiCorp Vault, per [PortSwigger's DAST page](https://portswigger.net/burp/enterprise).
- **PRICING:** As of Nov 2026, Community Edition is free and [Professional shows "$499"](https://portswigger.net/burp/pro) with no billing period stated; DAST is priced by quote.
- **PROS:**
  - Free Community Edition covers core manual testing.
  - DAST runs as managed cloud or self-hosted.
  - SAML SSO and RBAC are documented for DAST.
- **CONS:**
  - We found no network discovery or exploitation framework.
  - DAST pricing needs a sales conversation.
  - The Pro page doesn't state the billing period.
- **SCORE BREAKDOWN:** Testing coverage 7 · Automation 8 · Free and entry 10 · Pricing clarity 9 · Team and admin 9

`#2` `ZA`

### ZAP

**Best free web scanner** · **7.6 /10** (editorial score) · [Visit ZAP ↗](https://www.zaproxy.org/)

ZAP is a free, open-source web app scanner that runs in Docker and automates scans from a single YAML file.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: ZAP homepage screenshot, caption "ZAP homepage, captured <date>", domain zaproxy.org shown]

- **WHY WE PICKED IT:** ZAP is the strongest free option here. Its [Docker docs](https://www.zaproxy.org/docs/docker/about/) cover API scans for OpenAPI and GraphQL plus YAML-driven automation, and there is no paid edition to budget for.
- **WHO IT'S FOR:** Teams that want a no-cost web and API scanner they can run in their own pipelines.
- **STANDOUT FEATURES:**
  - **Web app scanner:** the site calls it ["The world's most widely used web app scanner."](https://www.zaproxy.org/)
  - **API scan:** runs ["an active scan against APIs defined by OpenAPI, or GraphQL"](https://www.zaproxy.org/docs/docker/about/).
  - **Automation Framework:** lets you ["control ZAP via a single YAML file."](https://www.zaproxy.org/docs/docker/about/)
  - **Docker images:** a ["Docker image with Zed Attack Proxy preinstalled"](https://www.zaproxy.org/docs/docker/about/), available on Docker Hub.
  - **Marketplace:** community-contributed add-ons extend scans through the [ZAP marketplace](https://www.zaproxy.org/).
- **PRICING:** As of Nov 2026, ZAP is ["Free and open source"](https://www.zaproxy.org/) with no paid edition.
- **PROS:**
  - Free and open source, no paid tier.
  - Ships as ready-to-run Docker images.
  - YAML automation fits file-based pipeline configs.
- **CONS:**
  - We found no SSO, RBAC or audit trail in its docs.
  - We found no known-CVE checks or exploitation features.
  - We found no API on the pages we checked.
- **SCORE BREAKDOWN:** Testing coverage 7 · Automation 8 · Free and entry 8 · Pricing clarity 10 · Team and admin 6

`#3` `PD`

### ProjectDiscovery

**Best for template-based scanning** · **7.2 /10** (editorial score) · [Visit ProjectDiscovery ↗](https://projectdiscovery.io/pricing)

ProjectDiscovery is a security platform from the team behind Nuclei, with a free tier and $200 per-seat monthly plans.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: ProjectDiscovery homepage screenshot, caption "ProjectDiscovery homepage, captured <date>", domain projectdiscovery.io shown]

- **WHY WE PICKED IT:** ProjectDiscovery earns full marks on entry access, with a free plan and a published paid price. Its [pricing page](https://projectdiscovery.io/pricing) lists SSO/SAML and on-prem or VPC deployment on Enterprise.
- **WHO IT'S FOR:** Security teams already using Nuclei templates who want a hosted platform around them.
- **STANDOUT FEATURES:**
  - **Nuclei lineage:** ["Built by the team behind"](https://projectdiscovery.io/pricing) nuclei, subfinder, httpx and 20+ open-source tools.
  - **On-prem option:** Enterprise offers ["On-prem or dedicated VPC deployment"](https://projectdiscovery.io/pricing).
  - **Bring your own key:** Enterprise supports ["Bring your own key (BYOK)"](https://projectdiscovery.io/pricing).
  - **Shared memory:** Pay as you go adds shared memory for up to 5 seats.
- **INTEGRATIONS:** Integrations include Jira and Slack, per [ProjectDiscovery's pricing page](https://projectdiscovery.io/pricing).
- **PRICING:** As of Nov 2026, Free is $0 with limited one-time usage, [Pay as you go is $200 per seat/month billed yearly](https://projectdiscovery.io/pricing), Enterprise is custom.
- **PROS:**
  - Free plan available to everyone.
  - Paid price is published per seat.
  - Enterprise adds SSO/SAML and on-prem deployment.
- **CONS:**
  - The free plan is limited one-time usage.
  - We found no RBAC or audit trail in its docs.
  - Pay as you go caps at 5 seats.
- **SCORE BREAKDOWN:** Testing coverage 6 · Automation 4 · Free and entry 10 · Pricing clarity 9 · Team and admin 7
