# Article score: BigQuery vs Snowflake 2026

Source: bigquery-vs-snowflake/index.html · Type: compare · Primary query: bigquery vs snowflake (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 2

## Overall: 89/100 (Strong)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 8.0 | 14.4 | G | normal | No source links (T2, house rule) |
| 2 | Experience and originality | 14 | 7.0 | 9.8 | G | normal | No first-hand captures (E1, house rule) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,O | normal | None |
| 4 | Reviews guidance (compare) | 12 | 10.0 | 12.0 | G | normal | None |
| 5 | Coverage | 10 | 10.0 | 10.0 | S,G | normal | Performance not covered |
| 6 | AI extraction | 10 | 8.3 | 8.3 | S,S? | normal | Div grid, uncited facts |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | normal | Bio shows no data-warehouse background |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H,G,O | normal | 1 paragraph over cap (bio) |
| 9 | Freshness | 4 | 9.0 | 3.6 | G,S,H | normal | "Prices as of December 2026" has no day |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | normal | None |
| | Total | 100 | | 89.1 → 89 | | | |

## Vetoes
None. Snowflake is on the excluded list but this is a named comparison-page exception (excluded-vendors.md), so V5 does not apply. No testing claims (signals: none).

## 3 fastest wins
1. F4 exact prices-checked day: +0.4 pts · S · Pricing intro, replaces "Prices as of December 2026,"
   Paste-ready: "Prices checked December 17, 2026,"
2. E3 tie each criterion winner to its doc line: +0 rubric pts until first-hand evidence exists (Partial is the docs-based ceiling); skip unless author adds evidence. [NEEDS HUMAN INPUT]
3. A2 bio background: +1.0 pts · L · author page. [NEEDS HUMAN INPUT: real data-warehouse work in Sameer Misger's bio, only if true]
(Only one S fix remains; the other open items are L or blocked by house rules.)

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | F4 | "Prices checked December 17, 2026" | Pricing intro | 0.4 | S |
| 2 | A2 | [NEEDS HUMAN INPUT: relevant background in bio] | Author page | 1.0 | L |
| 3 | E3 | [NEEDS HUMAN INPUT: first-hand evidence behind criterion winners] | Feature by feature | 1.4 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Claims link to primary sources (0 external links) | Links rule: no inline vendor links, one Sources line | 3.6 |
| X5 | Each fact with a citation | Same links rule | 0.8 |
| X2 | Real `<table>` | Duel template uses a div grid | 0.8 |
| E1 | Own captures of products in use | page-structures.md 1.4 / docs-based method | 2.8 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 10 | 9 | 6 | 9 | 8.5 | Verdict backed below, not linked |
| At a glance | 9 | 9 | 5 | 10 | 8.3 | No source links |
| Overview | 8 | 9 | 7 | 8 | 8.0 | Quotes named, not linked |
| Feature by feature | 9 | 8 | 7 | 9 | 8.3 | Uncited numbers |
| Pricing | 9 | 9 | 7 | 9 | 8.5 | Month-only check date |
| Strengths and weaknesses | 9 | 9 | 5 | 10 | 8.3 | Bullets uncited |
| Who should choose which | 9 | 9 | 5 | 10 | 8.3 | "Neither" case added, no alternative named |
| FAQs | 10 | 10 | 7 | 9 | 9.0 | None major |
| Sources | 7 | 8 | 4 | 8 | 6.8 | Criteria and date now stated; no URLs |

## Claims spot-checked
Same-day re-score: the 11 checks from score-1 (run 2026-12-17) carry over. Claim 7 is now fixed.
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | BigQuery on-demand $6.25/TiB, first 1 TiB free | "The first 1 TiB of query data processed per month is free" | cloud.google.com/bigquery/pricing | Correct |
| 2 | 10 GiB storage free | "The first 10 GiB is free each month." | same | Correct |
| 3 | Slots $0.04 / $0.06 / $0.10 | "$0.04 / 1 hour", "$0.06", "$0.10" | same | Correct |
| 4 | Enterprise 1-yr $0.054 | "$0.054 / 1 hour" | same | Correct |
| 5 | 1 TiB month storage $23.552 | "you pay $23.552 USD" | same | Correct |
| 6 | Snowflake credits $2/$3/$4, VPS $6 + annual fee | "$2.00 $3.00 $4.00 $6.00" | snowflake.com/legal-files/CreditConsumptionTable.pdf | Correct |
| 7 | Consumption table "effective December 16, 2026" | "Effective: December 16, 2026" | same | Correct (fixed) |
| 8 | Snowflake storage $23.00/TB | "US East $23.00" | same | Correct |
| 9 | 30-day trial | "The trial continues for 30 days" | docs.snowflake.com/en/user-guide/admin-trial-account | Correct |
| 10 | Tri-Secret Secure needs Business Critical | "requires Business Critical (or higher)" | docs.snowflake.com/en/user-guide/security-encryption-tss | Correct |
| 11 | No BigQuery ML in Standard | "No access to BigQuery ML" | cloud.google.com/bigquery/docs/editions-intro | Correct |

## Area details
### 1. Trust and accuracy: 8.0/10
T1 Pass (all Correct); T2 Fail (0 external links, house conflict); T3 Pass; T4 N/A; T5 Pass; T6 Pass (visible and JSON-LD 2026-12-17, matching real content edits today).
### 2. Experience and originality: 7.0/10
E1 Fail; E2 Pass ("We compared the two on five criteria ... checked December 17, 2026"; dek "compared from official docs"); E3 Partial; E4 Pass; E5 Unknown (not run); E6 Pass.
### 3. Helpfulness: 10.0/10. All six Pass.
### 4. Reviews guidance (compare): 10.0/10. "Consider neither if your data is small and already sits in one transactional database" now Passes.
### 5. Coverage: 10.0/10. Q1 to Q5 Pass.
### 6. AI extraction: 8.3/10. X2 Partial, X5 Partial, others Pass.
### 7. Expertise: 8.8/10. A2 Partial, A4 Unknown, others Pass.
### 8. Writing: 10.0/10. 1 paragraph over cap (bio), 0 em dashes, 0 banned words.
### 9. Freshness: 9.0/10. F4 Partial.
### 10. On-page SEO: 10.0/10. S7 now Pass (links /snowflake-review/ and author page plus hub).

## Sub-questions
Fan-out from keyword memory used; all answered (pricing, free tier, AWS/Azure, security and SSO, AI features). Performance comparison still not covered (inferred).

## Off-page (not scored)
Reputation searches not run. Rankings and AI citations cannot be measured while the page is `noindex`.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 7.0 | 8.0 | +1.0 |
| Experience | 6.0 | 7.0 | +1.0 |
| Reviews guidance | 8.3 | 10.0 | +1.7 |
| On-page SEO | 9.3 | 10.0 | +0.7 |
| Overall | 84 | 89 | +5 |
Done: R6 "neither", T1 effective date, E2 method, S7 review link. Not done: F4 exact day, A2, E3.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
