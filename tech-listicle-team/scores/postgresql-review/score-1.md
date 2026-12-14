# Article score: PostgreSQL Review 2026: Features, Cost and Limits

Source: https://thedevedit.com/postgresql-review/ · Type: review · Primary query: postgresql review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 84/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed. Status 200, canonical self, robots.txt allows every search and AI crawler.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.0 | 12.6 | G | normal | No outbound source links at all (0 of 14 number blocks cited) |
| 2 | Experience and originality | 14 | 6.7 | 9.3 | G | normal | No first-hand captures (strict, expected under docs method) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | normal | Integrations says "Not on fetched pages"; no side-by-side vs alternatives |
| 4 | Reviews guidance (review) | 12 | 8.3 | 10.0 | G | normal | No "not for" line; alternatives are one-liners |
| 5 | Coverage | 10 | 10.0 | 10.0 | S, G | normal | None material (PostgreSQL vs MySQL not covered) |
| 6 | AI extraction | 10 | 9.0 | 9.0 | S | normal | Pricing/score grid built from divs |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | normal | None |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, G, O | normal | Sloppy boilerplate in Sources and Integrations |
| 9 | Freshness | 4 | 8.0 | 3.2 | G, S, H | normal | No JSON-LD dateModified |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | normal | Few contextual internal links |
| | Total | 100 | | 84.1 → 84 | | | |

## Vetoes
None. No testing claims (signals: "Testing claims: none"), no wrong buyer fact (one Outdated only), no commercial links, title count/year fine, no excluded vendors, author page exists.

## 3 fastest wins
1. T1 Outdated latest version: +1.8 pts · S · FAQ "What is the latest PostgreSQL version?", replace the whole answer.
   Paste-ready: "PostgreSQL 19.0, released November 19, 2026, per the versioning policy (checked Dec 11, 2026). PostgreSQL 18.7 is the latest 18.x release and is supported until November 14, 2030."
   Source: https://www.postgresql.org/support/versioning/ (fetched 2026-12-11). Also reword the "PostgreSQL 18" H3 lead or add a line that 19 is out, and update the visible updated date only after this real change.
2. Reviews "who it's for and not for": +1.0 pts · S · "Who it's for", after "...who can plan major upgrades."
   Paste-ready: "Not for teams that cannot schedule a major upgrade within each version's 5-year support window, or that want a connection pooler built in, since PostgreSQL runs one server process per connection."
3. F2 dateModified: +0.8 pts · S · Article JSON-LD block, add next to datePublished.
   Paste-ready: `"dateModified": "2026-11-15"` (or the new date once fix 1 ships).

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 | Update latest version to 19.0 (Outdated) | FAQ latest version; PostgreSQL 18 H3 | 1.8 | S |
| 2 | R (for/not for) | Add a "Not for" sentence | Who it's for | 1.0 | S |
| 3 | F2 | Add JSON-LD dateModified matching the visible date | JSON-LD | 0.8 | S |
| 4 | W3 | Replace "We built this page from each vendor's official pricing pages" with a real source list; replace "Not on fetched pages." with real integrations or drop the H3 | Sources; Integrations | 0.5 | S |
| 5 | T2 (also covers R links, X5) | Link each fact to its postgresql.org page: about, license, versioning, limits, pgupgrade, PG18 release notes, Azure overview | Every section; Sources | 3.6 | M |
| 6 | S7 | Link to /database-software/ and related reviews from Alternatives | Alternatives | 0.3 | S |
| 7 | H4 | Add a short real integrations line (drivers, ORMs, cloud services) with sources, and a small vs-alternatives grid | Integrations; Alternatives | 1.2 | M |
| 8 | R (alternatives) | Give each alternative one "pick it instead when" reason with a source | Alternatives | 1.0 | M |
| 9 | E3 | Back the verdict with first-hand evidence [NEEDS HUMAN INPUT: real use] | Why it scores well | 1.2 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Own captures of PostgreSQL in use (psql session, config, EXPLAIN output) | page-structures.md 1.4: review images capture the public product page | 2.3 |
| E2 | Method with sources and dates; already has weights, missing sources list and "docs-based" clarity in the method line itself | Page structure decides what the method block publishes | 1.2 |
| X2 | Pricing and score breakdown as a real `<table>` | Template builds grids from divs | 0.8 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 5 | 9 | 8.0 | Verdict clear, no links |
| The review | 8 | 8 | 6 | 7 | 7.3 | Quotes docs but never links them; "Not on fetched pages" |
| Pricing | 9 | 9 | 5 | 9 | 8.0 | Azure quote unlinked |
| Pros and cons | 9 | 8 | 4 | 10 | 7.8 | Fine; unsourced bullets |
| Score breakdown | 8 | 8 | 4 | 9 | 7.3 | Four 10.0 scores look generous with no reasoning per row |
| Alternatives | 6 | 7 | 3 | 8 | 6.0 | One-liners, "per its docs" with no link |
| FAQs | 9 | 9 | 6 | 9 | 8.3 | Latest-version answer outdated |
| Sources | 2 | 3 | 1 | 4 | 2.5 | Lists no sources; says "each vendor's pricing pages" |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free under PostgreSQL License, "liberal Open Source license" | "liberal Open Source license, similar to the BSD or MIT licenses"; "for any purpose, without fee" | https://www.postgresql.org/about/licence/ | Correct |
| 2 | Latest is 18.7, 19 still RC (checked Nov 15) | "19 19.0 Yes November 19, 2026"; "November 19, 2026: PostgreSQL 19 Released!" | https://www.postgresql.org/support/versioning/ | Outdated |
| 3 | Each major version supported 5 years | "supports a major version for 5 years" | versioning page | Correct |
| 4 | PG14 final Nov 12, 2026; PG18 Nov 14, 2030 | "14 14.25 No ... November 12, 2026"; "18 18.7 Yes ... November 14, 2030" | versioning page | Correct |
| 5 | Field 1 GB, relation 32 TB, 1,600 columns | "32 TB", "1 GB", "columns per table 1,600" | https://www.postgresql.org/docs/current/limits.html | Correct |
| 6 | PG18 async I/O "up to 3x" | "performance gains of up to 3x in certain scenarios" | https://www.postgresql.org/about/news/postgresql-18-released-3142/ | Correct |
| 7 | PG18 adds uuidv7() | "UUIDv7 generation through the uuidv7()" | PG18 release news | Correct |
| 8 | Procedural languages "PL/pgSQL, Perl, Python, and Tcl" | "Procedural Languages: PL/pgSQL, Perl, Python, and Tcl." | https://www.postgresql.org/about/ | Correct |
| 9 | "Column and row-level security" | "Column and row-level security" | about page | Correct |
| 10 | pg_upgrade "can be performed in minutes, particularly with --link mode" | Exact phrase not found by text match on the fetched page | https://www.postgresql.org/docs/current/pgupgrade.html | Unknown |

Totals: 8 Correct / 0 Wrong / 1 Outdated / 0 Unsupported / 1 Unknown.

## Area details
### 1. Trust and accuracy: 7.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Partial | Claim 2 Outdated: "PostgreSQL 19 was still a release candidate when we checked." (FAQs) | G |
| T2 | Fail | signals: external links 0, footnote citations 0, 14 number blocks with 0 cited | G |
| T3 | Pass | "One server process per connection; no built-in pooler listed." (Cons) | G |
| T4 | N/A | No commercial or affiliate links (signals: rel=sponsored 0, affiliate URLs none) | G, H |
| T5 | Pass | No superlatives; signals hype words none | G |
| T6 | Pass | Visible 2026-11-15; git commits after are site-wide template edits, date not bumped | G |

### 2. Experience and originality: 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | "reviewed from official docs and pricing"; 4 logo images, no product captures | G |
| E2 | Partial | "each criterion is rated 1 to 10 from vendor docs and pricing pages, then weighted." No source list | G |
| E3 | Partial | "suits teams that want one free, general-purpose SQL database..." backed by doc facts only | G |
| E4 | Pass | "Self-hosting trades a lower bill for upgrade, backup and failover work" (Pricing) | G |
| E5 | Pass | Quoted search for that sentence: no match elsewhere | G |
| E6 | Pass | Own weighted score breakdown against a published rubric | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "PostgreSQL review 2026", current year | G |
| H2 | Pass | Verdict in intro at 0-8% | S |
| H3 | Pass | 62 words before first H2 | O |
| H4 | Partial | "Integrations: Not on fetched pages."; no comparison grid vs alternatives | G |
| H5 | Pass | Verdict, pros/cons, pricing, score | G |
| H6 | Pass | Only a submission box at the end | G |

### 4. Reviews guidance (review): 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Verdict up front | Pass | Intro verdict line | G |
| For and not for | Partial | "Who it's for" only; no not-for | G |
| Evidence of use | see E1 | dropped to count once | G |
| Pros and cons | Pass | 4 pros, 3 real cons | G |
| Pricing with date | Pass | "Checked Nov 15, 2026." | G |
| How it has changed | Pass | PostgreSQL 18 H3 (now one release behind, see T1) | G |
| Comparison with alternatives | Partial | Three one-line alternatives, no trade-off | G |
| Links to resources | see T2 | dropped to count once | G |

### 5. Coverage: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Title and H1 contain "PostgreSQL review" | S |
| Q2 | Pass | 10 of 12 sub-questions (83%) | S |
| Q3 | Pass | Answers under H3s and FAQ | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /postgresql-review/ | S |

### 6. AI extraction: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 736 main words in raw HTML | S |
| X2 | Partial | signals: "comparison built from divs" | S |
| X3 | Pass | No pronoun openers | S |
| X4 | Pass | "PostgreSQL is a free, open source object-relational database..." | S |
| X5 | see T2 | facts present, citations missing | S? |
| X6 | Pass | hype words none | S |

### 7. Expertise and authorship: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | Byline Sameer Misger | G |
| A2 | Pass | /authors/sameer-misger/ exists locally | G |
| A3 | Pass | PITR, logical replication, FDW, SCRAM-SHA-256, pg_upgrade --link | G |
| A4 | Pass | Modest bio: "Java developer since 2012" | G |
| A5 | Pass | Tech reviews site | G |

### 8. Writing and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 2 paragraphs over cap (FAQ support answer; author bio) | H |
| W2 | Pass | 0 em dashes, no banned words | H |
| W3 | Partial | "We built this page from each vendor's official pricing pages" on a single-product review; "Not on fetched pages." | G |
| W4 | Pass | none repeated | H |
| W5 | Pass | Labelled review fields, pricing, score, alternatives, FAQ | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 | Pass | "Updated NOV 15, 2026" | G |
| F2 | Fail | JSON-LD dateModified n/a | G |
| F3 | Pass | 26 days | S |
| F4 | Pass | "Checked Nov 15, 2026." | H |
| F5 | Pass | 2026 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 | Pass | 49 chars, topic first | G |
| S2 | Pass | 156 chars, specific | G |
| S3 | Pass | One H1, no skips | G |
| S4 | Pass | Canonical matches | G |
| S5 | Pass | Article, Person, FAQPage parse; dateModified gap counted under F2 | G |
| S6 | Pass | Empty alt only on logos | G |
| S7 | Partial | 3 internal links total, none contextual to hub/related reviews | G |

## Sub-questions
Source: inferred (memory Fan-out empty; quoted-sentence search done, no SERP heading fetch this run).
| Sub-question | Answered? | Where |
|---|---|---|
| Is PostgreSQL free for commercial use? | Yes | FAQ |
| What does it cost to run? | Yes | Pricing |
| What are its main features? | Yes | Standout features |
| PostgreSQL pros and cons | Yes | Pros and cons |
| What is the latest version? | Partly (outdated) | FAQ |
| How long is a version supported? | Yes | FAQ |
| How hard are upgrades? | Yes | Upgrades and limits |
| What are its size limits? | Yes | Upgrades and limits |
| Security features? | Yes | Standout features |
| Who should use it? | Yes | Who it's for |
| Managed PostgreSQL options? | Partly | Pricing (Azure only) |
| PostgreSQL vs MySQL? | No | none |

## Off-page (not scored)
- "thedevedit" -site:thedevedit.com: no mentions found. Per rater guidelines 3.3.5, no reputation info for a small site is neutral.
- Rankings and AI citations cannot be measured while the page is noindex. Ahrefs not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
