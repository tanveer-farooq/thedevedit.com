# Article score: dbt Review 2026: Pricing, Features, Pros and Cons

Source: https://thedevedit.com/dbt-review/ · Type: review · Primary query: dbt review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 84/100 (Good)
No veto. Uncapped.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until the house `noindex` is removed. Robots.txt allows every search and AI crawler, and HTTP is 200.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, H | High | Live page has 0 external links; Sources line names no URL |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | High | No first-hand captures (docs-based by design) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | High | None |
| 4 | Reviews guidance (review set) | 12 | 7.5 | 9.0 | G | High | Thin alternatives, "not for" and "what changed" |
| 5 | Coverage | 10 | 10.0 | 10.0 | S, G | High | Setup/learning curve not covered |
| 6 | AI extraction | 10 | 9.0 | 9.0 | S | High | Pricing and score grids are divs, not `<table>` |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Medium (A4 Unknown) | Bio shows Java/contact-centre work, not data modelling |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, G, O | High | Score-breakdown bodies open as lowercase fragments |
| 9 | Freshness | 4 | 10.0 | 4.0 | G, S, H | High | None |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | High | Only 3 internal links; alternatives not linked |
| | **Total** | 100 | | **83.9 → 84** | | | |

## Vetoes
None. No testing claims (signals: "Testing claims: none"), no wrong buyer fact, no affiliate or sponsored links, title count-free and delivered, no excluded vendor, author page exists.

## 3 fastest wins
1. T2: put the source URLs on the live Sources line: +3.0 pts · S (if the 2026-12-11 local "one Sources line" commit already holds them, it is just a deploy; otherwise M) · Sources section, replacing "We built this page from each vendor's official pricing pages, checked on the date in the byline."
   Paste-ready: "Sources, checked December 2026: dbt pricing (getdbt.com/pricing), SSO docs (docs.getdbt.com/docs/cloud/manage-access/sso-overview), audit log docs (docs.getdbt.com/docs/cloud/manage-access/audit-log), trust center (getdbt.com/security), adapters (docs.getdbt.com/docs/trusted-adapters)."
2. R2 "who it's for and not for": +1.0 pt · S · "Who it's for", after the existing sentence.
   Paste-ready: "It is a weaker fit for teams that want a visual builder, or need SSO and audit logs without an Enterprise contract."
3. R6 "how it has changed": +1.0 pt · S · "Why it scores well", after the second sentence.
   Paste-ready: "The biggest recent change is dbt v2, the Rust-based engine, which the release notes now call \"generally available\". [NEEDS SOURCE: GA date from the dbt release notes]"

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | T2 | Link every source on one Sources line (deploy local version or add URLs above) | Sources | 3.0 | S |
| 2 | R (for / not for) | Add a "not for" sentence | Who it's for | 1.0 | S |
| 3 | R (how it changed) | One dated line on dbt v2 GA and recent plan changes | Why it scores well | 1.0 | S |
| 4 | W3 | Rewrite score-breakdown bodies as full sentences ("Six named elements are scored: 10 minus 1 for each missing, floor 5.") | Score breakdown H3s | 0.5 | S |
| 5 | R (alternatives) | Give each alternative a price or one deciding difference vs dbt, with source | Alternatives | 1.0 | M |
| 6 | E3 | Back "strong default" with a cited fact in the verdict line (e.g. Apache 2.0 engine, tests and docs per docs) | Intro verdict | 1.17 | M |
| 7 | E4 | Add a trade-off paragraph: SQL-only transforms, no loading (needs an EL tool), dbt State billing per DATT | Cons or new H3 | 1.17 | M |
| 8 | E2 | State check dates per source and that the score uses docs only, in a short method note | Score breakdown "How we score" | 1.17 | S |
| 9 | A2 | [NEEDS HUMAN INPUT: author's real data/SQL work, if any] in bio, or assign a reviewer with data-engineering background | Author box / bio | 1.0 | L |
| 10 | S7 | Link Dataform/Coalesce/Matillion to their reviews or the data-integration hub, and to /airbyte-vs-fivetran/ style related pages | Alternatives | 0.29 | S |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Own captures of dbt in use (signed-in IDE, a run log) | page-structures.md 1.4: review images capture public product page; docs-based method | 2.33 |
| X2 | Pricing and score grids as real `<table>` with header row | Review/Split template builds grids from divs | 1.0 |
| T4 | Visible disclosure near top stating commercial relationships and that they do not affect the score | Banned policy phrases (no pay-for-rank / commission disclaimers). The page has no affiliate links; a neutral "no paid relationship with dbt Labs" line may be acceptable, user to decide | 1.5 |
| T2 / R links | Inline links beside each claim | 2026-12-11 links rule: no inline vendor links, one Sources line. A complete Sources line recovers T2 without breaking it | (counted in fix 1) |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 9 | 9 | 4 | 9 | 7.8 | Verdict has no cited reason |
| The review | 8 | 8 | 5 | 9 | 7.5 | Quotes docs but links none |
| Pricing | 9 | 9 | 5 | 9 | 8.0 | Exact and correct, but no URL on page |
| Pros and cons | 8 | 8 | 4 | 9 | 7.3 | Pros generic ("Runs on many warehouses") |
| Score breakdown | 8 | 6 | 5 | 7 | 6.5 | Lowercase fragments; rubric jargon ("DATT") unexplained |
| Alternatives | 6 | 7 | 2 | 8 | 5.8 | One line each, no price or source |
| FAQs about dbt | 9 | 9 | 6 | 9 | 8.3 | Good; quotes but no links |
| Sources | 4 | 5 | 1 | 6 | 4.0 | Names no source |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Developer $0, 1 seat, "3,000 successful models built per month" | "Free One Developer seat 3,000 successful models built per month 1 project" | getdbt.com/pricing | Correct |
| 2 | Starter $100/user/mo, 5 seats, 15,000 models | "$100 per user/month Five developer seats 15,000 successful models built per month" | getdbt.com/pricing | Correct |
| 3 | Enterprise: 30 projects, "SSO, Role-Based Access Control, and SCIM provisioning" | "30 projects ... SSO, Role-Based Access Control, and SCIM provisioning" | getdbt.com/pricing | Correct |
| 4 | Enterprise+: unlimited projects, PrivateLink, IP restrictions | "Unlimited projects ... PrivateLink IP Restrictions" | getdbt.com/pricing | Correct |
| 5 | dbt State $0.094 per DATT | "Pay-as-you-go: $0.094 / DATT" | getdbt.com/pricing | Correct |
| 6 | SSO on Enterprise and Enterprise+ only | "You have a dbt Enterprise or Enterprise+ plan." | docs.getdbt.com/.../sso-overview | Correct |
| 7 | Audit logs need Enterprise | "this feature is only available on Enterprise plans" | docs.getdbt.com/.../audit-log | Correct |
| 8 | SOC 2 Type 2 and ISO 27001:2022 | "dbt completed a SOC 2 Type II examination"; "ISO 27001:2022 certification" | getdbt.com/security | Correct |
| 9 | Adapters list BigQuery, Redshift, Apache Spark, DuckDB | All four named | docs.getdbt.com/docs/trusted-adapters | Correct |
| 10 | Billing docs: Starter pays "monthly via credit card"; Enterprise "annually via invoice" | Billing page did not return the text to curl | docs.getdbt.com/docs/cloud/billing | Unknown |

Totals: 9 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 1 Unknown.

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 9 of 9 checkable claims Correct | G |
| T2 | Fail | Signals: "Links: 3 (internal 3, external 0)"; 21 number blocks, 0 sourced. Sources: "We built this page from each vendor's official pricing pages" | G |
| T3 | Pass | Cons: "SSO, RBAC and audit logs need Enterprise." "Starter overage rate not shown on pricing page." | G |
| T4 | Partial | Signals: "Disclosure text: none found"; no sponsored links; "Listing is free." in footer CTA only | G, H |
| T5 | Pass | No superlatives; verdict "a strong default for teams that model data in SQL" is scoped | G |
| T6 | Pass | Visible 2026-12-07 = JSON-LD dateModified; publish commit 2026-12-07; later commits are link/logo changes, date not bumped | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | "We read its docs and pricing pages"; no product captures (house conflict) | G |
| E2 | Partial | "How we score: each criterion is rated 1 to 10 from vendor docs and pricing pages, then weighted." Weights shown; per-source dates missing | G |
| E3 | Partial | "Who it's for: Analytics engineers and data teams who write SQL" with doc-quoted features, no first-hand evidence | G |
| E4 | Partial | Found overage gap: "the rate card prices dbt State at $0.094 per DATT and gives no per-model rate". Few other trade-offs | G |
| E5 | Pass | Exact-quote search for the verdict sentence: no other site | G |
| E6 | Pass | Own weighted scores against a published rubric (Score breakdown) | G |

### 3. Helpfulness and intent: 10/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "dbt Review 2026: Pricing, Features, Pros and Cons" all delivered | G |
| H2 | Pass | Verdict in intro at under 10% | S |
| H3 | Pass | Intro 79 words | G/O |
| H4 | Pass | Price table, who for, limits (model caps), alternatives | G |
| H5 | Pass | Verdict, pros/cons, score | G |
| H6 | Pass | Only a submission CTA after Sources | G |

### 4. Reviews guidance (review): 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Verdict up front | Pass | "dbt is a strong default for teams that model data in SQL..." | G |
| For and not for | Partial | "not for" only in FAQ: "Teams that prefer a visual builder may lean toward an alternative." | G |
| Evidence of use | N/A | see E1 | G |
| Pros and cons | Pass | 4 pros, 4 cons | G |
| Pricing with a date | Pass | "Prices as of December 2026 from the pricing page" | G |
| How it has changed | Partial | Only "dbt v2, the Rust engine, is 'generally available'" | G |
| Comparison with alternatives | Partial | Three one-line alternatives, no prices or criteria | G |
| Links to resources | N/A | see T2 | G |

### 5. Coverage: 10/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Title and H1 "dbt review" | S |
| Q2 | Pass | 9 of 12 = 75% | S |
| Q3 | Pass | Answers in H3s and FAQ | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /dbt-review/ | S |

### 6. AI extraction: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 858 main words in raw HTML, 1 script | S |
| X2 | Partial | "comparison built from divs, not <table>" (house conflict) | S |
| X3 | Pass | No section opens with a pronoun | S |
| X4 | Pass | "dbt turns SQL select statements into tested, documented data models..." | S |
| X5 | N/A | Specific facts present; missing citations counted at T2 | S? |
| X6 | Pass | Only "transform x1", a literal product term | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Sameer Misger Updated DEC 07, 2026" | G |
| A2 | Partial | /authors/sameer-misger/ exists; bio: "Leads application development for omnichannel customer experience systems", Java, Genesys; no data/SQL background | G |
| A3 | Pass | Correct terms: incremental models, SCIM, PrivateLink, adapters | G |
| A4 | Unknown | Titles and certifications (IST Networks, Oracle Java) not checkable; LinkedIn blocks fetch | G |
| A5 | Pass | Dev/data tool review on a tech review site | G |

### 8. Writing and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 1 of 20 over cap (author bio) | H |
| W2 | Pass | 0 em dashes, no banned words | H |
| W3 | Partial | "six named elements, 10 minus 1 for each missing, floor 5." fragments in each scoring H3 | G |
| W4 | Pass | No repeats beyond FAQ restating price | H |
| W5 | Pass | Labelled review layout | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness: 10/10
F1 Pass (updated 2026-12-07), F2 Pass (match), F3 Pass (4 days), F4 Pass ("Prices as of December 2026"), F5 Pass (2026 is current).

### 10. On-page SEO and schema: 9.3/10
S1 Pass, S2 Pass (147 chars, specific), S3 Pass (1 H1, no skips), S4 Pass (self canonical), S5 Pass (Article + FAQPage, 5 Q/A match), S6 Pass (4 empty-alt logos, decorative), S7 Partial (3 internal links; alternatives unlinked).

## Sub-questions
Source: WebSearch "dbt review 2026" (search) plus inferred. Heading fetch of competitors skipped; marked accordingly.
| Sub-question | Answered? | Where |
|---|---|---|
| Is dbt free? (search) | 1 | FAQ |
| How much does dbt cost? (search) | 1 | Pricing, FAQ |
| dbt Core vs dbt platform (inferred) | 0.5 | Pricing table row only |
| Key features (search) | 1 | Standout features |
| What is the Semantic Layer and which plan? (inferred) | 0.5 | One bullet |
| Does dbt support SSO / security certs? (inferred) | 1 | FAQ, Admin and compliance |
| Who is dbt for? (search) | 1 | Who it's for, FAQ |
| Alternatives to dbt (search) | 0.5 | Alternatives, thin |
| Worth it for small teams? (inferred) | 1 | FAQ |
| Which warehouses are supported? (inferred) | 1 | Integrations |
| Is it hard to set up / learning curve? (search: reviewer complaints) | 0 | Not covered |
| What changed recently (Rust engine / v2)? (inferred) | 0.5 | One bullet |
Total 9/12 = 75%.

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` returned no matching mentions. Under rater guidelines 3.3.5, no reputation information for a small site is neutral. Author-plus-site search not run separately.
- Rankings and AI citations can't be measured while the page is noindex. Ahrefs not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.

Note: the local working copy of dbt-review/index.html has uncommitted changes and 3 https links; this score is of the live URL.
