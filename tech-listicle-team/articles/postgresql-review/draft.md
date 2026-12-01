---
title: "PostgreSQL review"
seo_title: "PostgreSQL review (2026): features, cost, limits | TheDevEdit"
meta_description: "PostgreSQL review from the official docs: features, reliability, extensions, version support and real cost, plus where it falls short. Scored 9.7. Nov 2026."
slug: postgresql-review
url: /postgresql-review/
canonical: https://thedevedit.com/postgresql-review/
category: data
content_type: review
structure: page-structures.md section 2 (docs-based per brief: Our test section removed, no test data)
primary_keyword: postgresql review (proposed)
secondary_keywords:
  - postgresql pros and cons (proposed)
  - is postgresql free (proposed)
  - postgresql features (proposed)
search_intent: commercial investigation (proposed)
target_audience: engineering leads, backend developers and platform teams choosing a primary database (proposed)
last_updated: 2026-11-15
item_count: 1
word_count: 1340
author: TheDevEdit Editorial Team
revision: 1
research: research.md
---

<!-- 2.1 HERO -->

`// TOOL REVIEW` · `UPDATED NOV 15, 2026`

[STRUCTURE NOTE: no TheDevEdit list ranks PostgreSQL yet, so the hero shows no "#n IN" rank.]

# PostgreSQL review

Free, open source object-relational database from the PostgreSQL Global Development Group. This review is docs-based: we scored it from postgresql.org's documentation and release notes, with no hands-on testing.

**9.7 /10 our score (docs-based)**

`Visit postgresql.org ↗` · `Compare with others`

By TheDevEdit Editorial Team · Docs-based review, no hands-on testing · Prices checked Nov 15, 2026

Vendors cannot pay for a score or a verdict. Some links may earn us a commission.

<!-- 2.2 TABS: Overview · Pricing · Alternatives -->

<!-- 2.3 OVERVIEW TAB -->

`// OVERVIEW`

[SCREENSHOT FOR USER: Fig 1: PostgreSQL homepage, first viewport (https://www.postgresql.org/)]

[SCREENSHOT FOR USER: Fig 2: JSON types docs (https://www.postgresql.org/docs/current/datatype-json.html)]

[SCREENSHOT FOR USER: Fig 3: Logical replication docs (https://www.postgresql.org/docs/current/logical-replication.html)]

`// OUR VERDICT`

PostgreSQL is a free, open source database that fits teams needing one general-purpose SQL store for transactions, JSON and full-text search. It scores 9.7 on our docs rubric, and the main costs are planned major upgrades and a 5-year support window per version.

[PostgreSQL's about page](https://www.postgresql.org/about/) calls it an "open source object-relational database system that uses and extends the SQL language." The same page says it has been ACID-compliant since 2001 and "runs on all major operating systems".

`WHAT WE LIKED`

- \+ Document, range, geometry and custom types sit beside standard SQL types, with JSON/JSONB and full-text search built in
- \+ Write-ahead logging, synchronous and logical replication, and point-in-time recovery are all core features
- \+ Extensions, foreign data wrappers and procedural languages let you add features without forking the database
- \+ PostgreSQL 18 added asynchronous I/O, which the project says benchmarks showed "performance gains of up to 3x in certain scenarios"

`WHAT HELD IT BACK`

- – Major-version upgrades need a dump and restore, pg_upgrade or logical replication
- – Each client connection gets its own server process, and no built-in pooler is listed on the pages we checked
- – Each major version is supported for 5 years, so long-lived systems must plan upgrades

`// SCORE BREAKDOWN`

Scores come from a documentation rubric, not hands-on tests. Four criteria award 2 points for each of 5 documented capabilities; cost and licensing awards 5 points for a $0 license and 5 for a permissive license. The full sheet with sources is in our research notes.

| Criterion | Weight | Score |
|---|---|---|
| Data model and SQL features | 30% | 10 |
| Reliability and recovery | 20% | 10 |
| Extensibility | 20% | 10 |
| Operations and upgrades | 15% | 8 |
| Cost and licensing | 15% | 10 |
| **Overall** | 100% | **9.7** |

This is a capability checklist from documentation; it does not measure performance or operational difficulty.

- **Data model and SQL features (5 of 5):** JSON/JSONB, full-text search, partitioning, geometry types and "All transaction isolation levels defined in the SQL standard, including Serializable," per the [feature list](https://www.postgresql.org/about/).
- **Reliability and recovery (5 of 5):** WAL, sync replication, logical replication and "Point-in-time-recovery (PITR), active standbys."
- **Extensibility (5 of 5):** custom types, procedural languages, FDWs, extensions and custom table storage.
- **Operations and upgrades (4 of 5):** 5-year support, quarterly minors, pg_upgrade and minor-release storage compatibility pass; no built-in pooler on the pages we checked.
- **Cost and licensing:** $0 to use, under a permissive license.

### What PostgreSQL does well

**Data types.** The [about page](https://www.postgresql.org/about/) lists JSON/JSONB, XML, Hstore key-value, arrays, ranges, UUIDs and geometric types. You can also define composite and custom types.

**Extensions and other languages.** The about page says you can "define your own data types, build out custom functions, even write code from different programming languages without recompiling your database." Core procedural languages are "PL/pgSQL, Perl, Python, and Tcl."

**Foreign data.** [PostgreSQL's foreign data wrappers](https://www.postgresql.org/about/) "connect to other databases or streams with a standard SQL interface."

**Security.** The feature list names SCRAM-SHA-256, LDAP, certificate and OAuth 2.0 authentication, plus "Column and row-level security." [PostgreSQL 18's release notes](https://www.postgresql.org/about/news/postgresql-18-released-3142/) say it "introduces oauth authentication."

### What's new in PostgreSQL 18

- **Asynchronous I/O:** a new AIO subsystem aimed at faster reads from storage.
- **uuidv7():** [PostgreSQL 18 also adds UUIDv7 generation through the uuidv7() function](https://www.postgresql.org/about/news/postgresql-18-released-3142/), giving timestamp-ordered UUIDs.
- **Upgrade statistics:** PostgreSQL 18 can "keep planner statistics through a major version upgrade," so queries recover speed sooner after upgrading.

### Where it falls short

**Upgrades.** [PostgreSQL's upgrade docs](https://www.postgresql.org/docs/current/upgrading.html) say "the internal data storage format is subject to change, thus complicating upgrades" for major releases. For pg_upgrade, the same page says "Upgrades can be performed in minutes, particularly with --link mode."

**Connections.** The [connection docs](https://www.postgresql.org/docs/current/connect-estab.html) state "PostgreSQL implements a "process per user" client/server model." The core pages we checked list no built-in connection pooler, while Azure's managed service ships one.

**Hard limits.** The [limits table](https://www.postgresql.org/docs/current/limits.html) caps a field at 1 GB and a relation at 32 TB with the default block size. A table holds at most 1,600 columns.

<!-- 2.4 PRICING TAB -->

`// PRICING`

## Pricing, checked Nov 15, 2026

**COMMUNITY POSTGRESQL · $0**
Free to download and use. The [PostgreSQL License](https://www.postgresql.org/about/licence/) is "a liberal Open Source license, similar to the BSD or MIT licenses."

**SELF-HOSTED · your infrastructure cost**
Packages and installers for Linux, macOS, Windows and BSD on the [download page](https://www.postgresql.org/download/). You pay only for servers, storage, backups and staff time, so we give no fixed figure.

**MANAGED CLOUD · billed by the provider**
[Azure Database for PostgreSQL](https://learn.microsoft.com/en-us/azure/postgresql/overview) says "You can build your first application on a small database for a few dollars a month." Larger compute tiers cost more.

The license never costs money, so your real cost is compute, storage and operations. Self-hosting trades a lower bill for upgrade, backup and failover work; a managed service charges to take that work on.

<!-- 2.6 ALTERNATIVES TAB -->

`// ALTERNATIVES`

## PostgreSQL alternatives

[STRUCTURE NOTE: alternatives are not scored. We did not run the rubric on them, so no score is shown. No /postgresql-alternatives/ page exists yet.]

| Tool | Best for | Score | Review |
|---|---|---|---|
| Sq · SQLite | An embedded database inside one application | not scored | [LINK PENDING] |
| Ms · Microsoft SQL Server | Teams standardized on Microsoft and T-SQL | not scored | [LINK PENDING] |
| Cr · CockroachDB | Distributed SQL that speaks the PostgreSQL protocol | not scored | [LINK PENDING] |
| Az · Azure Database for PostgreSQL | PostgreSQL without running your own servers | not scored | [LINK PENDING] |

- [SQLite's about page](https://www.sqlite.org/about.html) says "SQLite is an in-process library" that implements a serverless, "transactional SQL database engine."
- [Microsoft's docs](https://learn.microsoft.com/en-us/sql/sql-server/what-is-sql-server?view=sql-server-ver17) say "Microsoft SQL Server is a relational database management system (RDBMS)."
- [CockroachDB's compatibility docs](https://docs.cockroachlabs.com/docs/stable/postgresql-compatibility) say "CockroachDB supports the PostgreSQL wire protocol and the majority of PostgreSQL syntax."
- [Azure Database for PostgreSQL](https://learn.microsoft.com/en-us/azure/postgresql/overview) "is a fully managed database service," and it "has a built-in PgBouncer and a connection pooler."

<!-- FAQ -->

`// FAQ`

## FAQs about PostgreSQL

**Is PostgreSQL free for commercial use?**
Yes. The [PostgreSQL License](https://www.postgresql.org/about/licence/) grants permission to "use, copy, modify, and distribute this software and its documentation for any purpose, without fee," as long as the copyright notice is kept.

**What is the latest PostgreSQL version?**
PostgreSQL 18.7, released November 12, 2026, alongside [19 RC 2](https://www.postgresql.org/docs/release/). PostgreSQL 19 was still a release candidate when we checked.

**How long is a PostgreSQL version supported?**
Five years. [The versioning policy](https://www.postgresql.org/support/versioning/) says "The PostgreSQL Global Development Group supports a major version for 5 years after its initial release." PostgreSQL 14 reaches its final release on November 12, 2026, and PostgreSQL 18 on November 14, 2030.

**How often does PostgreSQL ship fixes?**
At least quarterly. Minor releases carrying bug and security fixes are "released at least once every three months," per [the versioning policy](https://www.postgresql.org/support/versioning/), and they never change the storage format.

<!-- 2.7 SIDEBAR: AT A GLANCE -->

`// AT A GLANCE`

| Key | Value |
|---|---|
| Pricing | Free, open source |
| License | PostgreSQL License |
| Deployment | Self-hosted or managed cloud |
| Latest release | 18.7 (Nov 12, 2026) |
| Platforms | Linux, macOS, Windows, BSD |
| Maintainer | PostgreSQL Global Development Group |
| Origins | 1986, POSTGRES project at UC Berkeley |

`APPEARS IN`

[STRUCTURE NOTE: no TheDevEdit list ranks PostgreSQL yet.]

Reviewed from documentation by TheDevEdit Editorial Team. Updated Nov 15, 2026.

**About the author**

TheDevEdit Editorial Team. TheDevEdit's editorial team researches developer and AI tools from vendor documentation, pricing pages and changelogs, and updates each page when prices or plans change.
