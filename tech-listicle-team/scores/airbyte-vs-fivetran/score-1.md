# Article score: Airbyte vs Fivetran 2026

Source: airbyte-vs-fivetran/index.html · Type: compare · Primary query: airbyte vs fivetran (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 1

## Overall: 81/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 8.0 | 14.4 | G | high | No source links at all (0 external links) |
| 2 | Experience and originality | 14 | 5.0 | 7.0 | G | medium (E5 Unknown) | No captures of either product in use |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G,S,O | high | Fivetran cost never shown as a dollar example |
| 4 | Reviews guidance (compare) | 12 | 6.7 | 8.0 | G | high | No "pick neither"; four ties without a reason |
| 5 | Coverage | 10 | 9.0 | 9.0 | S,G | high | Cost-at-volume, migration and other options unanswered |
| 6 | AI extractability | 10 | 9.2 | 9.2 | S | high | Comparison built from divs |
| 7 | Expertise and authorship | 8 | 9.0 | 7.2 | G | high | Bio background is CX app dev, not data pipelines |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H,G,O | high | "Winner Tie ." stray space |
| 9 | Freshness | 4 | 10.0 | 4.0 | G,S,H | high | None |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | high | Only one internal link (hub) |
| | Total | 100 | | 80.8 → 81 | | | |

## Vetoes
None. Fivetran appears, but `excluded-vendors.md` line 15 allows it on /airbyte-vs-fivetran/ only. No testing claims; author is real (A4 Pass).

## 3 fastest wins
1. Add "when to pick neither" (compare item 6): +2.0 pts · S · "Who should choose which", after the "Choose Fivetran if" paragraph.
   Paste-ready: "### Choose neither if\nyou need a fixed monthly price on a managed plan above Airbyte Plus, or you only move a few small tables. [NEEDS SOURCE: the lighter option you would name, from an allowed vendor]"
2. Give each tie a one-line reason (compare item 3): +1.0 pts · S · the four "Winner Tie ." lines in "Feature by feature".
   Paste-ready (Admin and compliance): "Winner Tie, because both list SSO, audit logs, SOC 2 Type II and ISO 27001; Fivetran opens role-based access one plan lower."
3. Fix "Winner Tie ." and "Winner Airbyte ," spacing (W3): +0.5 pts · S · all five Winner lines in "Feature by feature".
   Paste-ready: "Winner: Tie." / "Winner: Airbyte, free self-hosting plus a $20 plan."

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | Compare 6 | Add "Choose neither if" | Who should choose which | 2.0 | S |
| 2 | T2 | Put the 8 to 10 vendor URLs in the Sources line (house links rule allows one Sources line, nofollow). Verified: airbyte.com/pricing, fivetran.com/pricing, fivetran.com/docs/usage-based-pricing, docs.airbyte.com/platform/access-management/rbac | Sources | 3.6 | M |
| 3 | Compare 3 | Reason on each tie | Feature by feature | 1.0 | S |
| 4 | W3 | Winner-line spacing | Feature by feature | 0.5 | S |
| 5 | Compare 5 | Fivetran $ at an equal tier: worked example (e.g. 1M MAR on Standard) | Pricing | 1.0 | M |
| 6 | H4 | Same worked example lets the reader estimate Fivetran cost (see compare 5; one edit) | Pricing | 1.17 | M |
| 7 | Q2 | Short FAQ on switching between the two, and cost at a set volume | FAQs | 1.0 | M |
| 8 | E6 | Dated table of both prices at one volume, from vendor pages (raises E6/E4, not E1) | Pricing | 1.4 | M |
| 9 | E3 | Back the "Choose X if" lines with cited doc facts plus [NEEDS HUMAN INPUT: real use] | Who should choose which | 1.4 | L |
| 10 | S7 | Link /fivetran-review/ and related Airbyte/Fivetran pages | Overview or FAQs | 0.29 | S |
| 11 | A2 | Bio: add real data-pipeline work, only if true [NEEDS HUMAN INPUT] | Author page | 0.8 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Captures of the products in use | page-structures.md 1.4 (public pages/logos only); docs-based method | 2.8 |
| E2 | Weights and number of options considered | Page structure does not publish rubric weights | 1.4 |
| X2 | Real `<table>` for "At a glance" and Pricing | Duel template builds grids from divs | 0.83 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro/verdict | 9 | 9 | 5 | 9 | 8.0 | No links behind $20 or 1-minute claims |
| At a glance | 9 | 8 | 4 | 10 | 7.8 | Div grid, no citations |
| Overview | 8 | 9 | 6 | 8 | 7.8 | Quotes attributed but unlinked |
| Feature by feature | 8 | 8 | 7 | 8 | 7.8 | Ties without reasons |
| Pricing | 7 | 8 | 6 | 9 | 7.5 | Fivetran has no dollar figure |
| Strengths and weaknesses | 9 | 8 | 4 | 10 | 7.8 | Bullets unsourced |
| Who should choose which | 9 | 7 | 4 | 9 | 7.3 | No "neither" case |
| FAQs | 9 | 9 | 7 | 9 | 8.5 | One paragraph 3 sentences / 50 words |
| Sources | 5 | 8 | 2 | 8 | 5.8 | No URLs listed |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Airbyte Standard from $20/mo, 5 credits | "Starts at $20 /month 5 credits included" | https://airbyte.com/pricing | Correct |
| 2 | Plus from $189/mo (40 credits) | "40 credits · $189/mo" | https://airbyte.com/pricing | Correct |
| 3 | Plus $4,999/mo (2,000 credits) | "2,000 credits · $4,999/mo" | https://airbyte.com/pricing | Correct |
| 4 | Airbyte Core free to self-host | "Airbyte Core is free to self-host." | https://airbyte.com/pricing | Correct |
| 5 | Pro syncs every 5 min; Standard hourly; SSO from Plus | "Syncs as often as every 5 minutes"; "every hour"; Plus "SSO" | https://airbyte.com/pricing | Correct |
| 6 | Airbyte RBAC on Pro and Enterprise Flex | "RBAC is available on Pro and Enterprise Flex." | https://docs.airbyte.com/platform/access-management/rbac | Correct |
| 7 | Fivetran Free plan 500,000 MAR | "500,000 monthly active rows (MAR) for connections" | https://www.fivetran.com/pricing | Correct |
| 8 | Fivetran RBAC on Standard | Standard lists "Role-based access control" | https://www.fivetran.com/pricing | Correct |
| 9 | 1-minute syncs on Enterprise | "All Standard features, plus: 1-minute syncs" | https://www.fivetran.com/pricing | Correct |
| 10 | $5 base charge, 1 to 1M MAR | "We apply a $5 base charge to all connections that have a monthly usage between 1 MAR and 1M MAR." | https://fivetran.com/docs/usage-based-pricing | Correct |

10 Correct / 0 Wrong / 0 Outdated / 0 Unsupported / 0 Unknown.

## Area details
### 1. Trust and accuracy: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 10 of 10 correct | G |
| T2 | Fail | signals: external links 0; 20 number blocks, 0 sourced; Sources: "We built this page from each vendor's official pricing pages" with no URLs | G |
| T3 | Pass | "Deletes count toward paid MAR from 2026"; "No SSO on the Standard plan" | G |
| T4 | N/A | No affiliate or sponsored links on the page (signals: rel=sponsored 0, affiliate URLs none) | G,H |
| T5 | Pass | No superlatives; signals hype words none | G |
| T6 | Pass | Visible and JSON-LD 2026-12-06; later commits are og/meta/link changes, not content | G |

### 2. Experience and originality: 5.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Images are logos (7 empty alt); no product captures | G |
| E2 | Partial | "reviewed from official docs and pricing"; criteria named by H3s; no weights | G |
| E3 | Partial | "Choose Fivetran if you need a hosted free plan, 1-minute syncs" (doc facts, no use) | G |
| E4 | Pass | "Airbyte no longer sells Self-Managed Enterprise"; deletes-count change; merger | G |
| E5 | Unknown | Paraphrase searches not run this cycle | G |
| E6 | Partial | Pricing grid aligns tiers, but Fivetran side is "usage-based" only | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "Airbyte vs Fivetran 2026", current year | G |
| H2 | Pass | Verdict "Pick Airbyte if..." before 10% | S |
| H3 | Pass | Intro 91 words | O |
| H4 | Partial | Fivetran: "usage-based, $5 base per connection"; no cost example | G |
| H5 | Pass | Winner by criterion and use case | G |
| H6 | Pass | No ad slots | G |

### 4. Reviews guidance (compare): 6.7/10
| Item | Rating | Evidence |
|---|---|---|
| Winner by use case up front | Pass | Intro verdict |
| Criteria side by side | Pass | At a glance, 9 rows |
| Winner per criterion with reason | Partial | "Winner Tie ." x4 without reasons |
| Cons for both | Pass | 3 each |
| Pricing at equivalent tier | Partial | Fivetran rows have no dollar figure |
| When to pick neither | Fail | Absent |

### 5. Coverage: 9.0/10
| Item | Rating | Evidence |
|---|---|---|
| Q1 | Pass | Title, H1, FAQ H2 |
| Q2 | Partial | 8 of 12 = 67% (below) |
| Q3 | Pass | Under H3s and FAQ |
| Q4 | Pass | No off-intent sections |
| Q5 | Pass | /airbyte-vs-fivetran/ |

### 6. AI extractability: 9.2/10
| Item | Rating | Evidence |
|---|---|---|
| X1 | Pass | 950 words in raw HTML, 1 script |
| X2 | Partial | "comparison built from divs" |
| X3 | Pass | No pronoun openers |
| X4 | Pass | "Fivetran is a cloud data integration platform..." |
| X5 | Pass | Specific versions/prices in each section; missing citations counted once under T2 (see T2) |
| X6 | Pass | No hype words |

### 7. Expertise: 9.0/10
| Item | Rating | Evidence |
|---|---|---|
| A1 | Pass | "Sameer Misger Updated DEC 06, 2026" |
| A2 | Partial | /authors/sameer-misger/ exists; bio "Leads application development for omnichannel customer experience systems", not data integration |
| A3 | Pass | MAR, CDC, RBAC, hybrid data planes used correctly |
| A4 | Pass | Modest claims |
| A5 | Pass | Data & Databases hub |

### 8. Writing: 9.2/10
W1 Pass (2 over cap) · W2 Pass (0 em dashes, no banned words) · W3 Partial ("Winner Tie .") · W4 Pass · W5 Pass · W6 Pass.

### 9. Freshness: 10/10
F1-F5 Pass (updated 2026-12-06, matches JSON-LD, 11 days, "Prices checked Dec 6, 2026", year current).

### 10. On-page SEO: 9.3/10
S1-S6 Pass (37-char title, 157-char meta, 1 H1, self canonical, JSON-LD Article+FAQPage, logos empty alt). S7 Partial: only /data/ and author links.

## Sub-questions (inferred; memory had no Fan-out)
| Sub-question | Answered? | Where |
|---|---|---|
| Airbyte vs Fivetran pricing | Yes | Pricing |
| Free tier | Yes | Free and entry plans |
| Self-hosting | Yes | Deployment |
| Connectors count/custom | Yes | Connectors |
| Security, SSO, compliance | Yes | Admin and compliance |
| Sync frequency | Yes | At a glance |
| Reverse ETL | Yes | At a glance |
| dbt / transformations | Partly | FAQ merger |
| Is Airbyte open source / license | Partly | "Airbyte Core" only |
| Cost at a given volume | No | |
| Migrating between them | No | |
| Other options | No | |

## Off-page (not scored)
Reputation searches not run this cycle. Rankings and AI citations cannot be measured while the page is `noindex`. Search for the primary query shows vendor pages (airbyte.com, fivetran.com) and G2/Gartner dominate.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
