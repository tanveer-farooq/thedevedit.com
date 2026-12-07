---
title: "The 7 best APM tools for 2026"
seo_title: "Best APM tools | TheDevEdit"
meta_description: "The 7 best APM tools for 2026, ranked from official docs on coverage, deployment, free access, pricing and admin controls. Prices checked Dec 7, 2026."
slug: apm-tools
url: /apm-tools/
canonical: https://thedevedit.com/apm-tools/
robots: noindex (brief: ships noindex)
category: devops
content_type: tools
structure: page-structures.md section 1 (Cards layout of /ai-tools/; docs-based evaluation, no test sections, no reader-facing scores)
rubric: observability-tools
primary_keyword: APM tools
secondary_keywords:
  - application performance monitoring tools (proposed)
  - best APM tools (proposed)
  - open source APM (proposed)
search_intent: "commercial investigation (brief: commercial)"
target_audience: "(proposed) engineering leads, SREs and DevOps teams choosing an APM or observability platform for production services"
last_updated: 2026-12-07
item_count: 7
word_count: 3056
read_time: "14 min"
revision: 1
author: Sameer Misger
research: research.md
jump_to_tool:
  - "Grafana Cloud"
  - "SigNoz"
  - "Amazon CloudWatch"
  - "Azure Monitor"
  - "Datadog"
  - "Honeycomb"
  - "Splunk Observability Cloud"
---

<!-- 1.1 HEADER -->

`// BEST-OF LIST` · `UPDATED DEC 7, 2026`

# The 7 best APM tools for 2026

These 7 APM tools cover open-source, cloud-provider and SaaS options for tracing production apps. We ranked them on one rubric from vendor docs, pricing and trust pages, with no hands-on testing.

Sameer Misger · 14 min read · 7 tools ranked · prices checked Dec 7, 2026

<!-- 1.2 -->

`// THE SHORT ANSWER`

Grafana Cloud is the best APM tool for most teams. It covers every signal we check, runs as SaaS, self-managed or in your own cloud, and starts free.

Pick SigNoz for open-source APM you can self-host, or Amazon CloudWatch if your apps already run on AWS.

- **BEST OVERALL** · `Gc` **Grafana Cloud** · Free tier, plus self-managed and BYOC deployment. · [Visit site ↗](https://grafana.com/)
- **BEST OPEN SOURCE** · `Sz` **SigNoz** · Self-host for free, or use SigNoz Cloud from $49. · [Visit site ↗](https://signoz.io/)
- **BEST FOR AWS** · `Cw` **Amazon CloudWatch** · APM, RUM and canaries billed in your AWS account. · [Visit site ↗](https://aws.amazon.com/cloudwatch/)

<!-- 1.3 How we evaluated: not rendered on the page. It feeds the "How we rank" note. Rubric weights and every tool's scores stay in research.md (no weights or scores on the page). -->

<a id="how-we-evaluated"></a>

`// HOW WE EVALUATED`

## Seven APM tools, one rubric, every claim sourced.

On December 7, 2026 we read each tool's official docs, pricing pages and trust pages. We did not install or run any tool, and no vendor saw this article before publication.

Each tool needed a documented distributed tracing product, docs and pricing on its own site, and general availability. Error-tracking-only tools are left out.

The approved observability rubric orders the list on five criteria:

- **Observability coverage:** infrastructure metrics, logs, distributed tracing, real user monitoring, synthetic monitoring and native OTLP ingest
- **Deployment options:** managed cloud, self-hosted, and deployment in your own cloud account (BYOC)
- **Free and entry access:** a free tier or free ingest allowance, plus a published entry price
- **Pricing clarity:** public prices, published usage rates, and no quote-only or annual-only entry plan
- **Admin and compliance:** SSO, role-based access, audit logs, retention controls, data redaction and SOC 2 or ISO 27001

<!-- 1.4 -->

`// COMPARISON TABLE`

## Best APM tools compared

Filters: Free tier · Self-hosted option · Business plan with SSO. Sort: Our ranking · Price, low to high. Tick up to 3 tools to compare side by side.

<!-- The SCORE (INTERNAL) column exists only because final-to-content.mjs matches it against each lead line. It is never rendered (scores show only on review pages, user 2026-12-05). -->

| TOOL | BEST FOR | PRICING (as of Dec 2026) | FREE TIER | DEPLOYMENT | BUSINESS PLAN WITH SSO | SCORE (INTERNAL) | |
|---|---|---|---|---|---|---|---|
| #1 `Gc` Grafana Cloud | One stack, any deployment | Free; Pro from $19/mo + usage | Yes (usage limits) | Cloud, self-managed, BYOC (Enterprise) | Yes (stack-level SAML) | 9.9 | [Visit ↗](https://grafana.com/) |
| #2 `Sz` SigNoz | Open-source APM | Free self-hosted; Teams $49/mo incl. $49 usage | Yes (self-hosted Community Edition) | Cloud, self-hosted, BYOC (Enterprise) | Yes (SigNoz Cloud and Enterprise) | 9.6 | [Visit ↗](https://signoz.io/) |
| #3 `Cw` Amazon CloudWatch | Apps on AWS | Application Signals $0.35/GB or $1.50/1M signals (US East) | Yes (100,000 traces/mo) | Cloud (AWS) | Yes (IAM Identity Center) | 9.4 | [Visit ↗](https://aws.amazon.com/cloudwatch/) |
| #4 `Am` Azure Monitor | Apps on Azure | Analytics Logs $2.30/GB ingested (East US) | Yes (5 GB/mo per billing account) | Cloud (Azure) | Yes (Microsoft Entra ID) | 9.4 | [Visit ↗](https://azure.microsoft.com/en-us/products/monitor) |
| #5 `Dd` Datadog | All-in-one SaaS | APM $31/host/mo, billed yearly | No (free trial) | Cloud; BYOC for logs | Yes (SAML) | 9.4 | [Visit ↗](https://www.datadoghq.com/) |
| #6 `Hc` Honeycomb | High-cardinality debugging | Free; Pro from $150/mo | Yes (20M events/mo) | Cloud; Private Cloud on AWS (Enterprise) | Yes (Pro and up) | 9.3 | [Visit ↗](https://www.honeycomb.io/) |
| #7 `So` Splunk Observability Cloud | Host-based suites | APM $40/host/mo | Yes (up to 15 hosts) | Cloud | Yes (SAML) | 8.9 | [Visit ↗](https://www.splunk.com/en_us/products/observability-cloud.html) |

Prices checked by hand on Dec 7, 2026 from each vendor's pricing page or official price API, in USD. Usage rates are per region where the vendor sets them; AWS and Azure figures are US East list rates.

Azure and AWS fill their per-GB rates by script, so those two figures come from the Azure Retail Prices API and the AWS Price List API. Datadog's $31 needs a yearly commitment; on demand, APM is $36 per host.

**How we rank:** we compare observability coverage, deployment options, free and entry access, pricing clarity, and admin and compliance from official docs and pricing, not hands-on tests. "We found no" means we did not find it in the vendor's docs. Vendors can't pay for a ranking. Some links earn us a commission.

<!-- Empty filter state (template text): "No tools match this filter." -->

<!-- 1.5 Sponsored slot: optional, omitted -->

<!-- 1.4 cards. The lead-line score and SCORE BREAKDOWN are internal (lint reads them); the page never shows them. -->

`// THE REVIEWS`

## The 7 best APM tools, reviewed

`#1` `Gc`

### Grafana Cloud

**Best overall** · **9.9 /10** · [Visit Grafana Cloud ↗](https://grafana.com/)

Grafana Cloud is Grafana Labs' hosted observability platform, with Application Observability for APM plus logs, browser and synthetic checks.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Grafana Cloud pricing page screenshot, caption "Grafana Cloud page on grafana.com, captured <date>"]

Organizations onboarded after September 7, 2026 get a knowledge-graph version, per the [Application Observability docs](https://grafana.com/docs/grafana-cloud/observe-and-act/monitor-applications/application-observability/), which call it "an application performance monitoring (APM) solution."

- **WHY WE PICKED IT:** It ranks #1 of 7 on our rubric. It covers all six signals we check and offers managed cloud, self-managed Grafana Enterprise and Bring Your Own Cloud. Its one gap on our criteria is an Enterprise tier sold through sales.
- **WHO IT'S FOR:** Teams that want APM, logs, browser monitoring and synthetic checks from one vendor, with a path to self-managed or their own cloud.
- **STANDOUT FEATURES:**
  - **Frontend Observability:** real user monitoring "By collecting telemetry directly from the browser" ([frontend docs](https://grafana.com/docs/grafana-cloud/observe-and-act/monitor-applications/frontend-observability/)).
  - **Synthetic Monitoring:** checks run against your endpoints "from probe locations around the world" ([synthetics docs](https://grafana.com/docs/grafana-cloud/observe-and-act/testing/synthetic-monitoring/)).
  - **OTLP endpoint:** accepts OTLP data from Grafana Alloy or straight from an application.
  - **Audit logs:** "Available in Grafana Enterprise and Grafana Cloud" ([audit docs](https://grafana.com/docs/grafana/latest/setup-grafana/configure-security/audit-grafana/)).
- **INTEGRATIONS:** Integrations include OTLP, Grafana Alloy, Grafana k6, and Enterprise data source plugins for Splunk, ServiceNow and Datadog, per Grafana's [Enterprise page](https://grafana.com/products/grafana-enterprise/).
- **PRICING:** As of Dec 2026, [Grafana pricing](https://grafana.com/pricing/) lists a free tier and Pro "From $19 / month + usage"; Enterprise "Starts at $25,000 / year spend commit."
- **PROS:**
  - Pro keeps metrics 13 months, and logs and traces 30 days.
  - Stack sign-in supports SAML, OIDC, LDAP and SCIM provisioning.
  - ISO 27001 and SOC 2 Type 2, per its [security page](https://grafana.com/security/).
- **CONS:**
  - Enterprise and BYOC need a $25,000 yearly spend commit.
  - SAML for the Cloud Portal itself is in private preview.
  - Alloy's secret filter leaves personal data out of scope.
- **SCORE BREAKDOWN:** Observability coverage 10 · Deployment options 10 · Free and entry access 10 · Pricing clarity 9 · Admin and compliance 10

`#2` `Sz`

### SigNoz

**Best open source** · **9.6 /10** · [Visit SigNoz ↗](https://signoz.io/)

SigNoz is an open-source APM and observability tool for OTLP data that you can self-host for free or run as SigNoz Cloud.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: SigNoz homepage screenshot, caption "SigNoz homepage on signoz.io, captured <date>"]

- **WHY WE PICKED IT:** It ranks #2 of 7 on our rubric. It matches Grafana Cloud on deployment and admin controls, with self-hosted, cloud and BYOC options. It trails on coverage, because uptime checks run through a collector you operate, and on a sales-only Enterprise tier.
- **WHO IT'S FOR:** Teams that want open-source APM they can run themselves, with a managed cloud or BYOC path later.
- **STANDOUT FEATURES:**
  - **Frontend monitoring:** tracks web performance, errors and user experience in the browser ([frontend docs](https://signoz.io/docs/frontend-monitoring/)).
  - **Retention-based rates:** logs and traces cost $0.30 per GB at 15 days, up to $1.40 for 1 year.
  - **PII scrubbing:** a [scrubbing guide](https://signoz.io/docs/logs-management/guides/pii-scrubbing/) strips personal data in your collector pipeline before ingest.
  - **BYOC:** Enterprise can run SigNoz Cloud in your cloud account, managed by SigNoz.
- **INTEGRATIONS:** Integrations include Java, Python, Go, .NET, AWS, Azure, Google Cloud and PostgreSQL, per SigNoz's pricing page.
- **PRICING:** As of Dec 2026, [SigNoz pricing](https://signoz.io/pricing/) lists the free self-hosted Community Edition and Teams at "$49/month, including $49 of usage"; Enterprise starts at $4,000 a month.
- **PROS:**
  - No per-user or per-host fees on SigNoz Cloud.
  - SSO through SAML or OIDC on Cloud and Enterprise.
  - SOC 2 Type II and HIPAA on SigNoz Cloud.
- **CONS:**
  - Audit logs come only with Enterprise, through sales.
  - Uptime checks need your own [Collector setup](https://signoz.io/docs/monitor-http-endpoints).
  - Community Edition lacks fine-grained RBAC and SOC 2.
- **SCORE BREAKDOWN:** Observability coverage 9 · Deployment options 10 · Free and entry access 10 · Pricing clarity 9 · Admin and compliance 10

`#3` `Cw`

### Amazon CloudWatch

**Best for AWS** · **9.4 /10** · [Visit Amazon CloudWatch ↗](https://aws.amazon.com/cloudwatch/)

Amazon CloudWatch is the AWS monitoring service, and its Application Signals feature adds APM to metrics, logs, RUM and canaries.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Amazon CloudWatch product page screenshot, caption "Amazon CloudWatch page on aws.amazon.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #3 of 7 on our rubric, tied with Azure Monitor and Datadog and placed first alphabetically. It covers all six signals, publishes every rate, and meets every admin check through IAM, CloudTrail and log masking. It loses ground only on deployment, as a managed AWS service.
- **WHO IT'S FOR:** Teams running on Amazon EC2, Amazon ECS, Amazon EKS or AWS Lambda that want APM on the same AWS bill.
- **STANDOUT FEATURES:**
  - **Application Signals:** "automatically collects data from your applications" on Amazon EC2, Amazon ECS and AWS Lambda ([Application Signals](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Monitoring-Sections.html)).
  - **CloudWatch RUM:** client-side data "from actual user sessions in near real time" ([RUM docs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM.html)).
  - **Synthetics canaries:** "configurable scripts that run on a schedule" ([canary docs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html)).
  - **Log masking:** policies "audit and mask sensitive data that appears in log events" ([masking docs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html)).
- **INTEGRATIONS:** Integrations include Amazon EC2, Amazon ECS, Amazon EKS, AWS Lambda, Amazon EC2 Auto Scaling and AWS Service Catalog AppRegistry, per AWS docs.
- **PRICING:** As of Dec 2026, Application Signals with transaction search is $0.35 per GB (first 10 TB, US East); without span visibility, $1.50 per million signals, per the [AWS price list](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonCloudWatch/current/us-east-1/index.json).
- **PROS:**
  - "The first 100,000 traces recorded each month are free" ([CloudWatch pricing](https://aws.amazon.com/cloudwatch/pricing/)).
  - CloudTrail logs CloudWatch API and console operations.
  - Application Signals gets 3 months of free usage.
- **CONS:**
  - Application Signals supports Java, Python, Node.js and .NET only.
  - Synthetics and RUM bill as separate application events.
  - CloudWatch [OTLP endpoints](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLPEndpoint.html) are HTTP 1.1 only.
- **SCORE BREAKDOWN:** Observability coverage 10 · Deployment options 6 · Free and entry access 10 · Pricing clarity 10 · Admin and compliance 10

`#4` `Am`

### Azure Monitor

**Best for Azure** · **9.4 /10** · [Visit Azure Monitor ↗](https://azure.microsoft.com/en-us/products/monitor)

Azure Monitor is Microsoft's monitoring service, and its Application Insights feature adds APM, browser monitoring and availability tests.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Azure Monitor product page screenshot, caption "Azure Monitor page on azure.microsoft.com, captured <date>"]

Microsoft points new .NET, Node.js and Python apps to its own open-standard instrumentation distro, per its [setup guide](https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable).

- **WHY WE PICKED IT:** It ranks #4 of 7 on our rubric, tied with Amazon CloudWatch and Datadog and placed by alphabetical order. It covers all six signals, includes 5 GB of free ingestion a month, and documents every admin control we check. Like CloudWatch, it runs only as a managed service.
- **WHO IT'S FOR:** Teams with apps on Azure, or .NET shops, that want APM data in the same Log Analytics workspace as their logs.
- **STANDOUT FEATURES:**
  - **Availability tests:** recurring web tests check your site "from various points around the world" ([availability docs](https://learn.microsoft.com/en-us/azure/azure-monitor/app/availability)).
  - **Real User Monitoring:** the Application Insights [JavaScript SDK](https://learn.microsoft.com/en-us/azure/azure-monitor/app/javascript-sdk) collects browser usage data.
  - **Native OTLP:** Azure Monitor now ingests OTLP signals directly, including from a collector ([OTLP docs](https://learn.microsoft.com/en-us/azure/azure-monitor/containers/opentelemetry-protocol-ingestion)).
  - **Long retention:** Analytics Logs retention can be extended up to 12 years.
- **INTEGRATIONS:** Integrations include .NET, Node.js, Python, Java, Microsoft Entra ID, Azure Event Hubs and Azure Storage, per Microsoft Learn.
- **PRICING:** As of Dec 2026, the first 5 GB a month per billing account is free; Analytics Logs ingestion then costs $2.30 per GB in East US, per Azure's [retail prices](https://prices.azure.com/api/retail/prices?$filter=serviceName%20eq%20%27Log%20Analytics%27%20and%20armRegionName%20eq%20%27eastus%27).
- **PROS:**
  - [Entra authentication](https://learn.microsoft.com/en-us/azure/azure-monitor/app/azure-ad-authentication) limits ingestion to authenticated telemetry.
  - The activity log records management operations on Azure resources.
  - Covered by Microsoft's [SOC 2 Type 2](https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-soc-2) audits.
- **CONS:**
  - PII redaction in transformations is a signup-based preview.
  - The OTLP Collector path needs Collector 0.132.0 or later.
  - Sentinel-enabled workspaces bill some ingestion on Sentinel meters.
- **SCORE BREAKDOWN:** Observability coverage 10 · Deployment options 6 · Free and entry access 10 · Pricing clarity 10 · Admin and compliance 10

`#5` `Dd`

### Datadog

**Best all-in-one SaaS** · **9.4 /10** · [Visit Datadog ↗](https://www.datadoghq.com/)

Datadog is a SaaS monitoring platform whose APM traces requests from browser and mobile apps to backend services and databases.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Datadog APM product page screenshot, caption "Datadog page on datadoghq.com, captured <date>"]

Datadog's [BYOC Log Management](https://www.datadoghq.com/product/byoc-logs/) lets you "Store and search logs at scale in your own infrastructure"; APM itself stays SaaS.

- **WHY WE PICKED IT:** It ranks #5 of 7 on our rubric, tied with Amazon CloudWatch and Azure Monitor and placed by alphabetical order. It covers all six signals and every admin check, and prices each APM tier publicly. It drops on deployment, since BYOC covers logs only, and on entry access, since APM has a trial but no free tier.
- **WHO IT'S FOR:** Teams that want APM, RUM, synthetics, logs and security tools from one SaaS vendor, priced per host.
- **STANDOUT FEATURES:**
  - **Synthetic tests:** simulated requests and actions "from around the globe" ([Synthetics docs](https://docs.datadoghq.com/synthetics/)).
  - **RUM:** "end-to-end visibility into the real-time activity and experience of individual users" ([RUM docs](https://docs.datadoghq.com/real_user_monitoring/)).
  - **Sensitive Data Scanner:** discovers and classifies sensitive data, with optional redaction ([scanner docs](https://docs.datadoghq.com/security/sensitive_data_scanner/)).
  - **OTLP intake:** upstream open-source SDKs and collectors can "send OTLP to the Datadog OTLP intake" ([OTLP docs](https://docs.datadoghq.com/opentelemetry/)).
- **INTEGRATIONS:** Integrations include OTLP, AWS Lambda, AWS Step Functions, AWS Fargate, Azure App Service and Azure Container Apps, per Datadog's docs.
- **PRICING:** As of Dec 2026, [APM billing docs](https://docs.datadoghq.com/account_management/billing/apm_tracing_profiler/) list $31 per host per month, with 150 GB of ingested spans per host included.
- **PROS:**
  - APM Pro ($35) and Enterprise ($40) prices are public.
  - [Log indexes](https://docs.datadoghq.com/logs/log_configuration/indexes/) set different retention per data group.
  - Its [DPA](https://www.datadoghq.com/legal/data-processing-addendum/) cites ISO 27001 and SOC 2 Type 2 reports.
- **CONS:**
  - APM has no free tier, only a free trial.
  - BYOC Log Management covers logs, not traces.
  - Extra ingested spans bill at $0.10 per GB.
- **SCORE BREAKDOWN:** Observability coverage 10 · Deployment options 8 · Free and entry access 8 · Pricing clarity 10 · Admin and compliance 10

`#6` `Hc`

### Honeycomb

**Best for debugging** · **9.3 /10** · [Visit Honeycomb ↗](https://www.honeycomb.io/)

Honeycomb is an observability platform built around distributed tracing and event queries, with a free plan and unlimited seats.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Honeycomb homepage screenshot, caption "Honeycomb homepage on honeycomb.io, captured <date>"]

- **WHY WE PICKED IT:** It ranks #6 of 7 on our rubric. It offers SaaS plus a Private Cloud you can run in your own AWS account, and a free plan. It loses ground on fixed retention and on synthetics, which Honeycomb's [own blog](https://www.honeycomb.io/blog/how-to-replace-synthetics-httpcheck-receiver) handles with an httpcheck receiver in a collector you run.
- **WHO IT'S FOR:** Engineering teams that debug distributed systems by querying high-cardinality trace data across many services.
- **STANDOUT FEATURES:**
  - **BubbleUp:** "Identify what is driving unusual behavior" in a query result, per Honeycomb's pricing page.
  - **Frontend Observability:** "Trace frontend-to-backend, without blind spots" ([frontend page](https://www.honeycomb.io/platform/frontend-observability)).
  - **Private Cloud:** "Choose a Honeycomb-managed or self-managed deployment inside your AWS account" ([Private Cloud](https://www.honeycomb.io/platform/private-cloud)).
  - **Attribute redaction:** a [Collector guide](https://docs.honeycomb.io/send-data/opentelemetry/collector/handle-sensitive-information) covers redacting or hashing attribute values.
- **INTEGRATIONS:** Integrations include OTLP, Amazon Web Services, Microsoft Azure, Google Cloud and Honeycomb MCP, per Honeycomb's site.
- **PRICING:** As of Dec 2026, [Honeycomb pricing](https://www.honeycomb.io/pricing) lists Free up to 20M events a month and Pro "Starting at $150 per month", billed monthly or annually.
- **PROS:**
  - Unlimited seats and querying on every plan.
  - SSO is included from the Pro plan.
  - Annual SOC 2 Type II audit, per its [compliance docs](https://docs.honeycomb.io/security-compliance/compliance-data-privacy).
- **CONS:**
  - Events and logs have a [fixed 60-day retention](https://docs.honeycomb.io/get-started/manage-costs/how-honeycomb-calculates-usage).
  - The Activity Log needs the Enterprise plan.
  - Private Cloud runs on AWS only.
- **SCORE BREAKDOWN:** Observability coverage 9 · Deployment options 10 · Free and entry access 10 · Pricing clarity 9 · Admin and compliance 9

`#7` `So`

### Splunk Observability Cloud

**Best host-based suite** · **8.9 /10** · [Visit Splunk Observability Cloud ↗](https://www.splunk.com/en_us/products/observability-cloud.html)

Splunk Observability Cloud is Splunk's SaaS suite for APM, infrastructure, logs, RUM and synthetics, with a free edition for 15 hosts.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Splunk Observability Cloud product page screenshot, caption "Splunk Observability Cloud page on splunk.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #7 of 7 on our rubric. It covers all six signals and has a free edition with no time limit, but it runs only as SaaS and editions are sold by quote. Admins can pull an audit trail through its [Audit Events API](https://dev.splunk.com/observability/reference/api/audit_events/latest), but retention varies by product and contract.
- **WHO IT'S FOR:** Teams already on the Splunk platform, or those wanting host-based APM pricing with RUM and synthetics in one edition.
- **STANDOUT FEATURES:**
  - **Free Edition:** the full platform for up to 15 hosts, with no time limit.
  - **Visibility filters:** admins can "block specific span tags in Splunk APM" ([sensitive data docs](https://help.splunk.com/en/splunk-observability-cloud/manage-data/manage-sensitive-data/use-controls-for-sensitive-data-in-splunk-apm)).
  - **Premier Edition:** adds RUM, Synthetic Monitoring, Digital Experience Analytics and Database Monitoring.
  - **AI SRE:** included with every Observability Cloud price on the pricing page.
- **INTEGRATIONS:** Integrations include Splunk's own collector distribution, AWS, Azure and Google Cloud Platform, per Splunk's [service description](https://help.splunk.com/en/splunk-observability-cloud/get-started/service-description/splunk-observability-cloud-service-description).
- **PRICING:** As of Dec 2026, [Splunk pricing](https://www.splunk.com/en_us/products/pricing.html) lists APM at $40 per host per month; Essentials is $95 and Premier $150 per host.
- **PROS:**
  - APM captures no sensitive data by default.
  - SAML single sign-on, with roles assigned per user.
  - Annual SOC 2 Type II audit report.
- **CONS:**
  - Editions and Enterprise rates go through sales.
  - RUM and synthetics need Premier or a $30 add-on.
  - SaaS only; AppDynamics is Splunk's self-hosted line.
- **SCORE BREAKDOWN:** Observability coverage 10 · Deployment options 6 · Free and entry access 10 · Pricing clarity 8 · Admin and compliance 9

<!-- 1.5 -->

`// FAQ`

## FAQs about APM tools

**What is the difference between APM and observability?**
APM tracks how an application performs, mainly through traces, latency and errors. Observability platforms add logs, infrastructure metrics, real user monitoring and synthetic checks. Microsoft, for example, calls Application Insights an APM "feature of Azure Monitor" in its [overview](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview).

**Is there a free APM tool?**
Yes. SigNoz Community Edition is free to self-host, and Grafana Cloud, Honeycomb and Splunk Observability Cloud have free plans with usage or host limits. Amazon CloudWatch and Azure Monitor include free monthly allowances, while Datadog APM offers a trial.

**Do these APM tools accept OTLP data?**
Yes, all seven take data in the open OTLP format. Grafana Cloud, Amazon CloudWatch, Azure Monitor and Datadog document OTLP endpoints, and SigNoz builds its whole product on that standard. For load tests that feed APM data, see our [performance testing tools](/performance-testing-tools/) list.

**Which APM tools run in my own cloud account?**
SigNoz Enterprise and Grafana Cloud Enterprise offer BYOC, and Honeycomb Private Cloud runs inside your AWS account. Datadog's BYOC option covers logs only.

**Datadog or Grafana Cloud?**
Grafana Cloud has a free tier and self-managed and BYOC options; Datadog prices APM per host with no free tier. Both cover all six signals we check. For more options, see our [Datadog alternatives](/datadog-alternatives/) and [Splunk alternatives](/splunk-alternatives/).

<!-- 1.6 -->

**About the author**

Sameer Misger, Writer and reviewer, AI and developer tools. Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first.

**Built an APM tool? Send it in.** We review every submission against the same rubric. Listing is free. [Get your tool listed](/submit-a-tool/)
