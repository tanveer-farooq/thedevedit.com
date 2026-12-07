---
title: "The 7 best data replication software tools for 2026"
seo_title: "Best data replication software | TheDevEdit"
meta_description: "The 7 best data replication software tools for 2026, ranked from official docs on CDC, deployment, pricing and compliance. Prices checked Dec 8, 2026."
slug: data-replication-software
url: /data-replication-software/
canonical: https://thedevedit.com/data-replication-software/
robots: noindex (brief: ships noindex)
category: data
content_type: tools
structure: page-structures.md section 1 (Cards layout of /ai-tools/; docs-based evaluation, no test sections, no reader-facing scores)
rubric: data-replication-tools
primary_keyword: data replication software
secondary_keywords:
  - CDC tools (proposed)
  - database replication tools (proposed)
  - change data capture software (proposed)
search_intent: "commercial investigation (brief: commercial)"
target_audience: "(proposed) data and platform engineers who need to copy changes from production databases into a warehouse, lake or another database continuously"
last_updated: 2026-12-08
item_count: 7
word_count: 3013
read_time: "14 min"
revision: 1
author: Sameer Misger
research: research.md
jump_to_tool:
  - "Streamkap"
  - "Artie"
  - "Estuary"
  - "Airbyte"
  - "Striim"
  - "AWS Database Migration Service"
  - "Datastream"
---

<!-- 1.1 HEADER -->

`// BEST-OF LIST` · `UPDATED DEC 8, 2026`

# The 7 best data replication software tools for 2026

These 7 data replication tools copy database changes into warehouses, lakes and other databases using change data capture. We ranked them on one rubric from vendor docs, pricing and trust pages; general ETL tools are left out.

Sameer Misger · 14 min read · 7 tools ranked · prices checked Dec 8, 2026

<!-- 1.2 -->

`// THE SHORT ANSWER`

Streamkap is the best data replication software for most teams. It streams log-based changes continuously, has a free plan and a $250 monthly Starter plan, and offers a data plane in your own cloud.

Pick AWS DMS if your databases already run on AWS, or Airbyte for a free self-hosted option.

- **BEST OVERALL** · `Sk` **Streamkap** · Streaming CDC with a free plan and $250 Starter. · [Visit site ↗](https://streamkap.com/)
- **BEST ON AWS** · `Dm` **AWS Database Migration Service** · Hourly billing, no minimum fee, many sources. · [Visit site ↗](https://aws.amazon.com/dms/)
- **BEST SELF-HOSTED** · `Ab` **Airbyte** · Free self-hosted Core with CDC for six databases. · [Visit site ↗](https://airbyte.com/)

<!-- 1.3 How we evaluated: not rendered on the page. It feeds the "How we rank" note. Rubric weights and every tool's scores stay in research.md. -->

<a id="how-we-evaluated"></a>

`// HOW WE EVALUATED`

## Seven replication tools, one rubric, every claim sourced.

On December 8, 2026 we read each tool's official docs, pricing page and trust or security page. We did not install or run any tool, and no vendor saw this article before publication.

Each tool had to replicate database changes as its main job, be generally available, and offer a free tier, free edition or published price. Preview features and tools sold only through sales were left out.

The approved data replication rubric orders the list on five criteria:

- **Replication features:** log-based CDC, initial load, continuous streaming, schema changes, 10+ source databases, warehouse and database targets, lag alerts
- **Deployment options:** managed cloud, self-hosted, and a data plane in your own cloud or network
- **Free and entry access:** a free tier or free edition, and a published entry price
- **Pricing clarity:** published prices and usage rates, and no sales-only or annual-only entry plan
- **Admin and compliance:** SSO, role-based access, audit logs, private networking, region choice, SOC 2 or ISO 27001

<!-- 1.4 -->

`// COMPARISON TABLE`

## Best data replication software compared

Filters: Free tier · Self-hosted option · Business plan with SSO. Sort: Our ranking · Price, low to high. Tick up to 3 tools to compare side by side.

<!-- The SCORE (INTERNAL) column exists only because final-to-content.mjs matches it against each lead line. It is never rendered. -->

| TOOL | BEST FOR | PRICING (as of Dec 2026) | FREE TIER | DEPLOYMENT | BUSINESS PLAN WITH SSO | SCORE (INTERNAL) | |
|---|---|---|---|---|---|---|---|
| #1 `Sk` Streamkap | Streaming CDC | Free; Starter $250/mo | Yes (500 MB/mo) | Cloud, BYOC | Yes (Scale, $2,100/mo) | 9.6 | [Visit ↗](https://streamkap.com/) |
| #2 `Ar` Artie | Managed CDC to warehouses | Free; Growth $600/mo monthly | Yes (1M rows, 2 pipelines) | Cloud, BYOC | Yes (Growth and up) | 9.3 | [Visit ↗](https://www.artie.com/) |
| #3 `Es` Estuary | Pay-as-you-go CDC | $0.50/GB + $100/connector/mo | Yes (10 GB, 2 connectors) | Cloud, private, BYOC | Enterprise (annual contract) | 9.3 | [Visit ↗](https://estuary.dev/) |
| #4 `Ab` Airbyte | Open-source ELT with CDC | Free Core; Standard from $20/mo | Yes (self-hosted Core) | Cloud, self-hosted, hybrid | Yes (Plus and up) | 9.3 | [Visit ↗](https://airbyte.com/) |
| #5 `St` Striim | Enterprise streaming | Free Developer; paid plans via sales | Yes (25M events/mo) | Cloud, self-hosted, agent | Yes (SAML SSO) | 9.3 | [Visit ↗](https://www.striim.com/) |
| #6 `Dm` AWS Database Migration Service | AWS-based teams | $0.0186/hour (t3.micro) | No (credits only) | Cloud (AWS) | Yes (AWS IAM Identity Center) | 9.1 | [Visit ↗](https://aws.amazon.com/dms/) |
| #7 `Ds` Datastream | CDC into BigQuery | $2.00/GiB CDC, tiered | Yes (100 GiB/mo, two sources) | Cloud (Google Cloud) | Yes (Google Cloud IAM) | 8.7 | [Visit ↗](https://cloud.google.com/datastream) |

Prices checked by hand on Dec 8, 2026 from each vendor's pricing page, in USD. The AWS DMS rate is US East (N. Virginia), Single-AZ, from the AWS price list; Datastream shows its US region rates, and other regions differ.

Streamkap, Estuary, Airbyte and Artie bill monthly, with annual options. Striim, and the top tiers of the others, price by contract.

**How we rank:** we compare replication features, deployment options, free and entry access, pricing clarity, and admin and compliance from official docs and pricing, not hands-on tests. "We found no" means we did not find it in the vendor's docs. Vendors can't pay for a ranking. Some links earn us a commission.

<!-- Empty filter state (template text): "No tools match this filter." -->

<!-- 1.4 cards. The lead-line score and SCORE BREAKDOWN are internal (lint reads them); the page never shows them. -->

`// THE REVIEWS`

## The 7 best data replication software tools, reviewed

`#1` `Sk`

### Streamkap

**Best overall** · **9.6 /10** · [Visit Streamkap ↗](https://streamkap.com/)

Streamkap is a managed streaming CDC platform that moves database changes sub-second, with a free plan and a bring-your-own-cloud option.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Streamkap homepage screenshot, caption "Streamkap homepage on streamkap.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #1 of 7 on our rubric. It covers every replication feature we check and every admin control, and pairs a free plan with published monthly prices. Its only gaps on our criteria are no self-hosted edition and a sales-priced Enterprise tier.
- **WHO IT'S FOR:** Teams that want continuous CDC from production databases without running Kafka or Flink themselves.
- **STANDOUT FEATURES:**
  - **Log-based CDC:** "Log-based CDC leverages this feature to read changes from the log" ([CDC docs](https://docs.streamkap.com/what-is-cdc)).
  - **Latency alerts:** an alert fires when "Pipeline processing latency exceeds threshold" ([alert docs](https://docs.streamkap.com/alerts)).
  - **Snapshots:** "Streamkap Sources use snapshots to backfill historical data from your source tables" ([snapshot docs](https://docs.streamkap.com/snapshots)).
  - **BYOC:** Streamkap hosts the control plane "while the data plane is deployed within your virtual private cloud (VPC)" ([BYOC docs](https://docs.streamkap.com/bring-your-own-cloud-byoc)).
- **INTEGRATIONS:** Integrations include PostgreSQL, MySQL, SQL Server, MariaDB, Amazon DynamoDB, BigQuery, Amazon Redshift and Apache Iceberg, per Streamkap's docs.
- **PRICING:** As of Dec 2026, [Streamkap pricing](https://streamkap.com/pricing) says "Starter is $250/mo whether billed monthly or annually"; Free includes 500 MB a month.
- **PROS:**
  - [Audit logs](https://docs.streamkap.com/view-audit-logs) keep "a complete audit trail of all activity".
  - Destinations include other databases, not only warehouses.
  - Free plan pauses pipelines at its cap instead of billing.
- **CONS:**
  - SSO, PrivateLink and SOC 2 Type 2 start on Scale ($2,100/mo).
  - Extra data costs $1.50/GB on Starter and Scale.
  - No self-hosted edition.
- **SCORE BREAKDOWN:** Replication features 10 · Deployment options 8 · Free and entry access 10 · Pricing clarity 9 · Admin and compliance 10

`#2` `Ar`

### Artie

**Best managed CDC to warehouses** · **9.3 /10** · [Visit Artie ↗](https://www.artie.com/)

Artie is a managed CDC service that streams production database changes into warehouses and databases, priced on rows synced with free backfills.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Artie homepage screenshot, caption "Artie homepage on artie.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #2 of 7 on our rubric, tied with Estuary and listed first alphabetically. It covers every replication feature we check, keeps a free plan with no end date, and publishes its Growth price. It loses ground on audit logs, which we found no record of in its docs.
- **WHO IT'S FOR:** Product and data teams copying Postgres or MySQL changes into a warehouse with sub-minute latency.
- **STANDOUT FEATURES:**
  - **Log-based CDC:** "Artie connects to your source database and reads its transaction log to capture changes" ([architecture docs](https://www.artie.com/docs/concepts/architecture)).
  - **Lag monitors:** get alerted when a pipeline "falls behind on ingestion" ([monitor docs](https://www.artie.com/docs/monitoring/custom-monitors)).
  - **Free backfills:** initial snapshots don't count toward billable rows.
  - **BYOC:** the data plane runs in your cloud account or private network on Enterprise.
- **INTEGRATIONS:** Integrations include PostgreSQL, MySQL, MariaDB, SQL Server, Amazon DynamoDB, CockroachDB, BigQuery and Amazon Redshift, per Artie's docs.
- **PRICING:** As of Dec 2026, [Artie pricing](https://www.artie.com/pricing) lists Free at $0 and Growth "From $500/month annually, $600/month month-to-month".
- **PROS:**
  - "Backfills are free."
  - SOC 2 Type II on every plan, including Free.
  - Writes to PostgreSQL, MySQL and SQL Server destinations, too.
- **CONS:**
  - SSO and role-based access start on Growth.
  - PrivateLink on Growth costs $500 a month per connection.
  - Enterprise, with BYOC, is priced by contract.
- **SCORE BREAKDOWN:** Replication features 10 · Deployment options 8 · Free and entry access 10 · Pricing clarity 9 · Admin and compliance 9

`#3` `Es`

### Estuary

**Best pay-as-you-go CDC** · **9.3 /10** · [Visit Estuary ↗](https://estuary.dev/)

Estuary is a managed pipeline service built around real-time, log-based CDC, billed per GB moved plus a monthly fee per connector.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Estuary homepage screenshot, caption "Estuary homepage on estuary.dev, captured <date>"]

- **WHY WE PICKED IT:** It ranks #3 of 7 on our rubric, tied with Artie and listed second alphabetically. It covers every replication feature we check, has a free Developer tier, and bills monthly with no contract. It loses ground on admin controls: we found no customer audit log in Estuary's docs.
- **WHO IT'S FOR:** Teams that want sub-second database changes in a warehouse or database and prefer usage billing to a fixed plan.
- **STANDOUT FEATURES:**
  - **SQL CDC connectors:** shared features "from real-time CDC ingestion to extra backfill options" ([capture docs](https://docs.estuary.dev/reference/Connectors/capture-connectors/)).
  - **Schema inference:** "Estuary's continuous schema inference feature automatically picks up new fields and widens data types" ([evolution docs](https://docs.estuary.dev/concepts/advanced/evolutions/)).
  - **Stall alerts:** a "Data Movement Stalled" email fires when a task moves no data in your chosen interval ([alert docs](https://docs.estuary.dev/reference/notifications/)).
  - **BYOC:** "The data plane runs in a cloud account you own" on Enterprise ([security page](https://estuary.dev/security/)).
- **INTEGRATIONS:** Integrations include PostgreSQL, MySQL, SQL Server, MariaDB, AlloyDB, Amazon DynamoDB, Azure Cosmos DB and BigQuery, per Estuary's connector docs.
- **PRICING:** As of Dec 2026, [Estuary pricing](https://estuary.dev/pricing/) lists a free tier "Up to 10GB/month and 2 connectors" and Cloud at $0.50/GB plus $100 per connector monthly.
- **PROS:**
  - Cloud plan is "Pay monthly, stop anytime."
  - Role-based access control on every plan, including free.
  - SOC 2 Type II report, available under NDA.
- **CONS:**
  - SSO and private networking are Enterprise-only.
  - Data is billed when captured and again when delivered.
  - A two-connector Cloud pipeline costs at least $200 monthly.
- **SCORE BREAKDOWN:** Replication features 10 · Deployment options 8 · Free and entry access 10 · Pricing clarity 9 · Admin and compliance 9

`#4` `Ab`

### Airbyte

**Best self-hosted** · **9.3 /10** · [Visit Airbyte ↗](https://airbyte.com/)

Airbyte is an open-source data movement platform whose database connectors support CDC, sold as free self-hosted software and as a cloud.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Airbyte homepage screenshot, caption "Airbyte homepage on airbyte.com, captured <date>"]

The [pricing FAQ](https://airbyte.com/pricing) says "Airbyte Core is free to self-host." Our full [Airbyte review](/airbyte-review/) covers its connectors beyond databases.

- **WHY WE PICKED IT:** It ranks #4 of 7 on our rubric, tied with Striim and listed first alphabetically. It is one of two tools here that deploy three ways, and the only one that pairs a free self-hosted edition with a $20 monthly plan. It loses ground on replication: syncs run on a schedule, not as a continuous stream.
- **WHO IT'S FOR:** Teams that want to run replication on their own servers, or that also need SaaS connectors in the same tool.
- **STANDOUT FEATURES:**
  - **Log-based CDC:** "Many common databases support writing all record changes to log files for the purpose of replication" ([CDC docs](https://docs.airbyte.com/platform/understanding-airbyte/cdc)).
  - **Initial snapshot:** the first CDC sync takes a snapshot, then reads the logs.
  - **Schema changes:** connections detect source schema changes and can propagate them ([schema docs](https://docs.airbyte.com/platform/using-airbyte/schema-change-management)).
  - **Enterprise Flex:** a hybrid plan that runs in "Your VPC, on-prem, or multi-region."
- **INTEGRATIONS:** Integrations include PostgreSQL, MySQL, SQL Server, CockroachDB, Teradata, Amazon Redshift, BigQuery and Amazon DynamoDB, per Airbyte's source docs.
- **PRICING:** As of Dec 2026, Core is free to self-host; Cloud Standard starts at $20 a month with "5 credits included, about 1 GB of syncs."
- **PROS:**
  - [Data residency](https://docs.airbyte.com/platform/cloud/managing-airbyte-cloud/manage-data-residency) is set "by assigning a region to a workspace."
  - SOC 2 Type II and ISO/IEC 27001:2022, per its [security page](https://airbyte.com/security).
  - The same tool also covers SaaS sources.
- **CONS:**
  - Standard syncs run at most hourly; 5-minute syncs need Pro.
  - CDC needs primary keys for most sources.
  - Notifications cover failed syncs, not replication lag.
- **SCORE BREAKDOWN:** Replication features 8 · Deployment options 10 · Free and entry access 10 · Pricing clarity 9 · Admin and compliance 10

`#5` `St`

### Striim

**Best for enterprise streaming** · **9.3 /10** · [Visit Striim ↗](https://www.striim.com/)

Striim is a streaming integration platform for real-time CDC, sold as a managed cloud, as self-hosted software and as a free Developer tier.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Striim homepage screenshot, caption "Striim homepage on striim.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #5 of 7 on our rubric, tied with Airbyte. It covers every replication feature and every admin control we check, and deploys three ways. It loses ground on pricing: Cloud and Platform are "Contact us for pricing" on its [pricing page](https://www.striim.com/pricing/), and Cloud credits carry a monthly minimum.
- **WHO IT'S FOR:** Large organizations replicating many databases, including HP NonStop and other legacy systems, with strict network and compliance needs.
- **STANDOUT FEATURES:**
  - **Lag alerts:** a smart alert flags "an end-to-end lag greater than 10 minutes" ([alert docs](https://www.striim.com/docs/en/managing-smart-alerts.html)).
  - **Schema evolution:** "Striim can capture Supported DDL operations and propagate those changes to Targets" ([DDL docs](https://www.striim.com/docs/en/handling-schema-evolution.html)).
  - **Forwarding Agent:** "a reduced-footprint version of the Striim server" that runs sources on your own host ([agent docs](https://www.striim.com/docs/en/striim-forwarding-agent-installation-and-configuration.html)).
  - **Private links:** "Striim Cloud offers Private Link connection options for Azure, Google, and AWS."
- **INTEGRATIONS:** Integrations include Azure Cosmos DB, BigQuery, HP NonStop, Amazon S3, Azure Data Lake Storage, Google Cloud Storage and Microsoft Fabric, per Striim's docs.
- **PRICING:** As of Dec 2026, Striim Developer is free for "Up to 25 million events / month"; Cloud and Platform are priced by quote.
- **PROS:**
  - Striim Platform is "For self-hosted deployments on your infrastructure."
  - SOC 2 Type 2, per its [security page](https://www.striim.com/striim-cloud-security/).
  - [Audit logs](https://www.striim.com/docs/en/managing-activity-logs.html) "capture all user actions performed through the Striim Cloud UI."
- **CONS:**
  - Paid plans show "Contact us for pricing."
  - Cloud usage is metered in credits, with a monthly minimum.
  - Developer tier is serverless only, for learning and small use.
- **SCORE BREAKDOWN:** Replication features 10 · Deployment options 10 · Free and entry access 8 · Pricing clarity 7 · Admin and compliance 10

`#6` `Dm`

### AWS Database Migration Service

**Best on AWS** · **9.1 /10** · [Visit AWS DMS ↗](https://aws.amazon.com/dms/)

AWS Database Migration Service is Amazon's managed service for one-time migration and ongoing replication between databases, billed by the hour.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: AWS Database Migration Service product page screenshot, caption "AWS Database Migration Service product page on aws.amazon.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #6 of 7 on our rubric. It covers every replication feature we check, has the clearest pricing here, and inherits AWS identity, logging and compliance. It loses ground on deployment, since it runs only as an AWS-managed service.
- **WHO IT'S FOR:** Teams replicating databases into or within AWS, such as on-premises SQL Server to Amazon RDS or Amazon Redshift.
- **STANDOUT FEATURES:**
  - **Ongoing replication:** "AWS DMS uses engine-specific API actions to read changes from the source engine's transaction logs" ([CDC docs](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)).
  - **DDL handling:** task settings can drop, truncate or alter target tables when the source changes ([DDL docs](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.DDLHandling.html)).
  - **Latency metrics:** CloudWatch alarms can watch CDCLatencySource and CDCLatencyTarget ([monitoring docs](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Monitoring.html)).
  - **DMS Serverless:** capacity scales with transaction volume, up to a maximum you set.
- **INTEGRATIONS:** Integrations include SQL Server, MySQL, MariaDB, PostgreSQL, SAP ASE, Azure SQL Database, Amazon Redshift and Amazon Kinesis Data Streams, per the DMS endpoint docs.
- **PRICING:** As of Dec 2026, the [AWS price list](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSDatabaseMigrationSvc/current/us-east-1/index.json) shows "$0.0186 per On Demand DMS t3.micro Instance Hour" in US East.
- **PROS:**
  - [DMS pricing](https://aws.amazon.com/dms/pricing/) has "no minimum fees and no upfront commitments."
  - In scope for SOC, ISO, PCI and FedRAMP programs.
  - AWS IAM controls who manages replication tasks.
- **CONS:**
  - New accounts get credits, not a lasting free tier.
  - Replication instances bill by the hour, not by data moved.
  - No self-hosted or in-your-network edition.
- **SCORE BREAKDOWN:** Replication features 10 · Deployment options 6 · Free and entry access 8 · Pricing clarity 10 · Admin and compliance 10

`#7` `Ds`

### Datastream

**Best for BigQuery** · **8.7 /10** · [Visit Datastream ↗](https://cloud.google.com/datastream)

Datastream is Google Cloud's serverless CDC service, streaming database changes into BigQuery and Cloud Storage, billed per GiB.

<!-- END OF CARD -->

[NEEDS HUMAN INPUT: Datastream product page screenshot, caption "Datastream product page on cloud.google.com, captured <date>"]

- **WHY WE PICKED IT:** It ranks #7 of 7 on our rubric. It has a lasting free tier, published per-GiB rates and Google Cloud's identity and compliance. It loses ground on replication: it lists six source databases and writes only to BigQuery (including Iceberg tables) and Cloud Storage.
- **WHO IT'S FOR:** Google Cloud teams that want production database changes in BigQuery with nothing to provision.
- **STANDOUT FEATURES:**
  - **Serverless:** "Datastream is a serverless change data capture (CDC) and replication service" ([overview](https://docs.cloud.google.com/datastream/docs/overview)).
  - **New columns:** "Datastream detects new columns automatically" and adds them for new rows ([FAQ](https://docs.cloud.google.com/datastream/docs/faq)).
  - **Freshness metric:** the gap between a source write and Datastream reading it, with Cloud Monitoring alerts ([monitoring docs](https://docs.cloud.google.com/datastream/docs/monitor-a-stream)).
  - **Private connectivity:** connect through "an encrypted forward SSH tunnel , or private connectivity" ([network docs](https://docs.cloud.google.com/datastream/docs/network-connectivity-options)).
- **INTEGRATIONS:** Integrations include MySQL, PostgreSQL, SQL Server, AlloyDB for PostgreSQL, Spanner, Salesforce, BigQuery and Cloud Storage, per Google's source and destination docs.
- **PRICING:** As of Dec 2026, [Datastream pricing](https://cloud.google.com/datastream/pricing) lists CDC at "$2.00 / 1 gibibyte, per 1 month / account" for the first 2,500 GiB, falling with volume.
- **PROS:**
  - "100 GiB free every month" of CDC from AlloyDB and Spanner.
  - Backfill: "the first 500 GB each month is free."
  - Idle streams cost nothing.
- **CONS:**
  - Processed bytes can be "2-5 times larger than the actual data."
  - No database destination without extra Google services.
  - Pricing beyond 10 TB of CDC is through sales.
- **SCORE BREAKDOWN:** Replication features 8 · Deployment options 6 · Free and entry access 10 · Pricing clarity 9 · Admin and compliance 10

<!-- 1.5 -->

`// FAQ`

## FAQs about data replication software

**What is the difference between data replication and ETL?**
Replication copies database changes as they happen, usually by reading the transaction log, so the target mirrors the source. ETL tools move data in batches and reshape it on the way; see our [ETL tools](/etl-tools/) list for those.

**Is there free data replication software?**
Yes. Airbyte Core is free to self-host. Streamkap, Estuary, Striim, Artie and Datastream also have free tiers, each capped by data volume, rows, events or source type.

**What is log-based change data capture?**
It reads committed inserts, updates and deletes from the database's transaction log instead of querying tables. Streamkap's [CDC primer](https://docs.streamkap.com/batch-vs-streaming-data) contrasts this continuous flow with scheduled batch reloads.

**Should I use my cloud provider's replication service?**
Use it if your sources and targets live in that cloud. AWS DMS and Datastream bill by usage and inherit the provider's identity and compliance, but they run only as managed services, and Datastream writes only to BigQuery (including Iceberg tables) and Cloud Storage.

**Which tools can replicate into another database, not just a warehouse?**
Streamkap, Estuary, Airbyte, Striim, Artie and AWS DMS document PostgreSQL, MySQL or SQL Server targets. For broader app-to-warehouse pipelines, see our [data integration tools](/data-integration-tools/) list.

<!-- 1.6 -->

**About the author**

Sameer Misger, Writer and reviewer, AI and developer tools. Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first.

**Built a data replication tool? Send it in.** We review every submission against the same rubric. Listing is free. [Get your tool listed](/submit-a-tool/)
