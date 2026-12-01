# Research: PostgreSQL review
Date: 2026-11-15

## Inputs
- slug: postgresql-review · content_type: review · structure: page-structures.md section 2 · tools_covered: PostgreSQL · item_count: 1
- test_data: not provided (user decision 2026-11-15: docs-based only, no "our test" content)
- primary_keyword: postgresql review (proposed; the review slug and H1 pattern use it)
- secondary_keywords: postgresql pros and cons, is postgresql free, postgresql features (proposed; common review-intent modifiers)
- search_intent: commercial investigation (proposed; reader is deciding whether to adopt PostgreSQL)
- target_audience: engineering leads, backend developers and platform teams choosing a primary database (proposed)
- byline: TheDevEdit Editorial Team (queue.md standing rule)
- site: thedevedit.com · product/competitors: not provided (no commercial relationship)

## Search intent and SERP notes
Ahrefs keyword and SERP calls skipped: the plan only allows demo keywords. Review-intent readers want: what PostgreSQL is, cost (free vs managed), strengths, drawbacks, version support and alternatives. Common gap in ranking pages: stale version info; PostgreSQL 18 (Sep 2025) and its async I/O are often missing, and support-window dates are rarely given.

## Methodology and rubric
Docs-based review of postgresql.org pages (about, licence, versioning, download, release notes, docs). No hands-on testing, no benchmarks run. Database-category rubric (first database review, so these weights become the category standard):

| Criterion | Weight | Literal rule | Evidence | Score |
|---|---|---|---|---|
| Data model and SQL features | 30% | 2 pts each documented: JSON/JSONB, full-text search, table partitioning, Serializable isolation, geometry types | C4 (all 5) | 10 |
| Reliability and recovery | 20% | 2 pts each documented: WAL, synchronous replication, logical replication, PITR, active standbys | C5 (all 5) | 10 |
| Extensibility | 20% | 2 pts each documented: custom types, procedural languages, foreign data wrappers, extensions, custom table storage | C6 (all 5) | 10 |
| Operations and upgrades | 15% | 2 pts each documented: 5-year support, at-least-quarterly minor releases, in-place major upgrade tool, minor-release storage compatibility, built-in connection pooler | C8, C9, C11, C12 (4 of 5; no pooler listed in docs checked) | 8 |
| Cost and licensing | 15% | 5 pts $0 license fee, 5 pts permissive license | C2, C3 | 10 |

Total = 0.30×10 + 0.20×10 + 0.20×10 + 0.15×8 + 0.15×10 = 3.0 + 2.0 + 2.0 + 1.2 + 1.5 = **9.7**

Alternatives (SQLite, Microsoft SQL Server, CockroachDB, Azure Database for PostgreSQL) are not scored.

## Excluded-vendor check
- Dropped from alternatives: MySQL (Oracle), MariaDB (its own description is tied to MySQL), EDB, pgEdge, Tiger Data, ParadeDB, Neon (Databricks acquisition), Crunchy Data (Snowflake acquisition) — the last two left out under the "when unsure" rule.
- Download page lists Red Hat, SUSE and Solaris (Oracle): not named; draft lists only Linux, macOS, Windows, BSD.
- Professional support page lists excluded vendors: not linked.
- pgvector not mentioned (project hosted on GitHub). "GitHub" does not appear in the draft.

## Item dossier (PostgreSQL)
Open source object-relational database, PostgreSQL Global Development Group; PostgreSQL License; current 18.7 (Nov 12, 2026), 19 at RC 2.
Strengths: broad types (JSONB, ranges, geometry), WAL/replication/PITR, extensions (PostGIS), $0 license.
Limits: major upgrades need dump/restore or pg_upgrade; process-per-user model; 5-year version support; 1 GB field / 32 TB relation limits.

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| C1 | Definition | https://www.postgresql.org/about/ | 1 | 2026-11-15 | "open source object-relational database system that uses and extends the SQL language" |
| C2 | Free and open source, extensible | https://www.postgresql.org/about/ | 1 | 2026-11-15 | "PostgreSQL is highly extensible" |
| C3 | License | https://www.postgresql.org/about/licence/ | 1 | 2026-11-15 | "a liberal Open Source license, similar to the BSD or MIT licenses" |
| C4 | Data features: JSON/JSONB, full-text search, partitioning, Serializable, geometry types | https://www.postgresql.org/about/ | 1 | 2026-11-15 | "All transaction isolation levels defined in the SQL standard, including Serializable" |
| C5 | Reliability: WAL, replication (async, sync, logical), PITR, active standbys | https://www.postgresql.org/about/ | 1 | 2026-11-15 | "Point-in-time-recovery (PITR), active standbys" |
| C6 | Extensibility: custom types, procedural languages, FDWs, extensions incl. PostGIS, custom table storage | https://www.postgresql.org/about/ | 1 | 2026-11-15 | "Foreign data wrappers: connect to other databases or streams with a standard SQL interface" |
| C6b | Procedural languages | https://www.postgresql.org/about/ | 1 | 2026-11-15 | "Procedural Languages: PL/pgSQL, Perl, Python, and Tcl" |
| C7 | ACID since 2001, all major OS, PostGIS | https://www.postgresql.org/about/ | 1 | 2026-11-15 | "PostgreSQL runs on all major operating systems" |
| C7b | Origins 1986 | https://www.postgresql.org/about/ | 1 | 2026-11-15 | "The origins of PostgreSQL date back to 1986 as part of the POSTGRES project at the University of California at Berkeley" |
| C7c | Security: auth methods, row-level security | https://www.postgresql.org/about/ | 1 | 2026-11-15 | "Column and row-level security" |
| C8 | 5-year support per major version | https://www.postgresql.org/support/versioning/ | 1 | 2026-11-15 | "The PostgreSQL Global Development Group supports a major version for 5 years after its initial release." |
| C9 | Minor releases at least quarterly | https://www.postgresql.org/support/versioning/ | 1 | 2026-11-15 | "released at least once every three months" |
| C10 | Current minor 18.7; PG 18 first release Sep 25, 2025, final Nov 14, 2030; 14 final Nov 12, 2026 | https://www.postgresql.org/support/versioning/ | 1 | 2026-11-15 | table row "18 | 18.7 | September 25, 2025 | November 14, 2030" |
| C10b | 18.7 and 19 RC 2 released Nov 12, 2026 | https://www.postgresql.org/docs/release/ | 1 | 2026-11-15 | "PostgreSQL 18.7, 17.12, 16.16, 15.20, 14.25, and 19 RC 2 Released!" |
| C11 | Major upgrades: storage format may change; dump/restore or pg_upgrade | https://www.postgresql.org/docs/current/upgrading.html | 1 | 2026-11-15 | "the internal data storage format is subject to change, thus complicating upgrades" |
| C11b | pg_upgrade in minutes with --link | https://www.postgresql.org/docs/current/upgrading.html | 1 | 2026-11-15 | "Upgrades can be performed in minutes, particularly with --link mode." |
| C12 | Minor releases keep storage format | https://www.postgresql.org/docs/current/upgrading.html | 1 | 2026-11-15 | "Minor releases never change the internal storage format" |
| C13 | Process per user | https://www.postgresql.org/docs/current/connect-estab.html | 1 | 2026-11-15 | "PostgreSQL implements a "process per user" client/server model." |
| C14 | Limits: field 1 GB, relation 32 TB, 1,600 columns | https://www.postgresql.org/docs/current/limits.html | 1 | 2026-11-15 | table rows "field size | 1 GB" and "relation size | 32 TB" |
| C15 | Packages, installers, source | https://www.postgresql.org/download/ | 1 | 2026-11-15 | "available for download as ready-to-use packages or installers for various platforms, as well as a source code archive" |
| C15b | Platforms: Linux, macOS, Windows, BSD | https://www.postgresql.org/download/ | 1 | 2026-11-15 | page headings list Linux, macOS, Windows, BSD (excluded-vendor entries omitted) |
| C16 | PG 18 async I/O, up to 3x | https://www.postgresql.org/about/news/postgresql-18-released-3142/ | 1 | 2026-11-15 | "Benchmarking has demonstrated performance gains of up to 3x in certain scenarios." |
| C17 | PG 18 uuidv7() | https://www.postgresql.org/about/news/postgresql-18-released-3142/ | 1 | 2026-11-15 | "PostgreSQL 18 also adds UUIDv7 generation through the uuidv7() function" |
| C18 | PG 18 keeps planner stats through upgrade | https://www.postgresql.org/about/news/postgresql-18-released-3142/ | 1 | 2026-11-15 | "PostgreSQL 18 introduces the ability to keep planner statistics through a major version upgrade" |
| C19 | PG 18 OAuth | https://www.postgresql.org/about/news/postgresql-18-released-3142/ | 1 | 2026-11-15 | "PostgreSQL 18 introduces oauth authentication" |
| A1 | SQLite definition | https://www.sqlite.org/about.html | 1 | 2026-11-15 | "SQLite is an in-process library" and "transactional SQL database engine" |
| A2 | SQL Server definition | https://learn.microsoft.com/en-us/sql/sql-server/what-is-sql-server?view=sql-server-ver17 | 1 | 2026-11-15 | "Microsoft SQL Server is a relational database management system (RDBMS)." |
| A3 | CockroachDB compatibility | https://docs.cockroachlabs.com/docs/stable/postgresql-compatibility | 1 | 2026-11-15 | "CockroachDB supports the PostgreSQL wire protocol and the majority of PostgreSQL syntax." |
| A4 | Azure Database for PostgreSQL definition | https://learn.microsoft.com/en-us/azure/postgresql/overview | 1 | 2026-11-15 | "Azure Database for PostgreSQL is a fully managed database service" |
| A4b | Azure small-server cost | https://learn.microsoft.com/en-us/azure/postgresql/overview | 1 | 2026-11-15 | "You can build your first application on a small database for a few dollars a month" |
| A4c | Azure built-in PgBouncer | https://learn.microsoft.com/en-us/azure/postgresql/overview | 1 | 2026-11-15 | "has a built-in PgBouncer and a connection pooler" |

## Gaps and open questions
- Screenshots (Fig 1 to 3) need capture by the user.
- No list on thedevedit.com ranks PostgreSQL yet, so hero rank and APPEARS IN are structure notes.
- No /postgresql-alternatives/ page exists yet.
- Section 2 has no "short answer" block; the lead's 35 to 58 word short answer is written as OUR VERDICT (50 words).
- Absence of a built-in connection pooler is phrased as "not listed on the pages we checked", not as a hard claim.

## Revision 1 notes
- Rubric description on page corrected (Cost and licensing = 5 + 5 pts), checklist items shown per criterion, plus a note that the checklist does not measure performance or operational difficulty. No new external claims.
