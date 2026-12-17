# Article score: Datadog vs New Relic 2026

Source: datadog-vs-new-relic/index.html · Type: compare · Primary query: datadog vs new relic (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 2

## Overall: 86/100 (Strong)
No veto applies. New Relic is named under the user's comparison-page exception (excluded-vendors.md, 2026-12-06), so V5 does not apply.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page; no search engine or AI answer engine can show or cite it until it is removed. robots.txt allows every search and AI crawler.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G,G,G,G/H,G,G | High | Still 0 external source links |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G x6 | High | No first-hand evidence (docs-based by design) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,G/O,G,G,G | High | None |
| 4 | Reviews guidance (compare) | 12 | 9.2 | 11.0 | G x6 | High | No equivalent-tier pricing scenario |
| 5 | Coverage | 10 | 9.0 | 9.0 | S,S,S,G,S | High | Integrations, OpenTelemetry, alternatives, ease of use |
| 6 | AI extraction | 10 | 9.2 | 9.2 | S,S,S,S,S?,S | High | Comparison built from divs |
| 7 | Expertise and authorship | 8 | 9.0 | 7.2 | G x5 | Medium | Bio not observability-specific |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H,H,G,H,H,O | High | None |
| 9 | Freshness | 4 | 10.0 | 4.0 | G,G,S,H,G | High | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G x7 | High | None |
| | **Total** | 100 | | **86.0 → 86** | | | |

## Vetoes
None. Signals: "Testing claims: none"; 10/10 spot-checked buyer facts Correct; no commercial links; author page exists.

## 3 fastest wins
1. T2 Link the vendor sources: +3.0 pts · S (URLs already known from cycle 1) · "Sources" section, replace the plain-name list.
   Paste-ready: "Sources: Datadog pricing (datadoghq.com/pricing/), New Relic pricing (newrelic.com/pricing), New Relic data retention docs, New Relic data center regions docs, Datadog sites docs, Datadog Audit Trail docs. Checked Dec 17, 2026." (one nofollow link per name, per the house links rule)
2. R5 Price one shared scenario: +1.0 pt · S · "Pricing", after the table note.
   Paste-ready: "Example: 10 hosts with 200 GB of logs a month costs $170 on Datadog Infrastructure Pro plus log ingest, before APM or log indexing. Three Standard users on New Relic with the same 200 GB costs $248."
   (Sums from on-page rates: 10 x $15 + 200 x $0.10; $10 + 2 x $99 + 100 GB x $0.40. Verified datadoghq.com/pricing and newrelic.com/pricing, 2026-12-17.)
3. Q2 Add an OpenTelemetry FAQ: +0.5 pt (1 of 2 fixes for Q2) · M · FAQs, after "Can I keep my data in the EU?".
   Paste-ready: "### Do Datadog and New Relic support OpenTelemetry?" / "Both accept OpenTelemetry data. [NEEDS SOURCE: Datadog OTel docs and New Relic OTLP endpoint docs]"
Only two S fixes remain; the third is M.

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | T2 | Link vendor URLs in Sources (text above) | Sources | 3.0 | S |
| 2 | R5 | Shared scenario priced on both (text above); also lifts E6 toward Pass | Pricing | 1.0 (+E6 1.2) | S |
| 3 | Q2 | FAQs on OpenTelemetry and integrations [NEEDS SOURCE] | FAQs | 1.0 (2 fixes) | M |
| 4 | E3 | First-hand backing for picks [NEEDS HUMAN INPUT: real trial captures] | Who should choose which | 1.2 | L |
| 5 | A2 | Bio line on real observability work, only if true [NEEDS HUMAN INPUT] | Author page | 0.8 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Own captures of both products in use | Docs-based method; page-structures.md 1.4 | 2.3 |
| E2 | Count of options considered, criteria weights | Page structure method line | 1.2 |
| X2 | Real `<table>` | Duel template builds grids from divs | 0.8 |
| T4 | Visible disclosure | Banned policy phrases; no disclosure text on page | 1.5 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro / verdict | 9 | 9 | 5 | 9 | 8.0 | No source link |
| At a glance | 9 | 8 | 4 | 10 | 7.8 | Div grid, no citations |
| Overview | 7 | 9 | 6 | 7 | 7.3 | Vendor taglines |
| Feature by feature | 9 | 9 | 7 | 9 | 8.5 | Quotes attributed, not linked |
| Pricing | 9 | 8 | 6 | 9 | 8.0 | No shared scenario |
| Strengths and weaknesses | 9 | 7 | 4 | 10 | 7.5 | Bullets unsourced |
| Who should choose which | 9 | 6 | 4 | 10 | 7.3 | Bodies start mid-sentence ("you budget…") |
| FAQs | 9 | 9 | 7 | 9 | 8.5 | No OTel or integrations answer |
| Sources | 4 | 6 | 1 | 7 | 4.5 | Names no URLs |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | DD Infra Pro $15/host yearly, $18 monthly | HOSTS-PRO annual_cost '15', month_to_month_cost '18' | datadoghq.com/pricing/ | Correct |
| 2 | DD Infra Enterprise $23/host/mo | HOSTS-ENTERP annual 23 (cycle 1, same day) | datadoghq.com/pricing/ | Correct |
| 3 | DD free: 5 Basic hosts, 1-day metrics | "up to five Basic hosts with 1-day metric retention, at no cost" | datadoghq.com/pricing/ | Correct |
| 4 | DD logs $0.10/GB ingest | LOG-INGEST annual_cost '0.10' | datadoghq.com/pricing/ | Correct |
| 5 | DD RUM $0.15 per 1,000 sessions | RUM-INGESTED annual_cost '0.15' | datadoghq.com/pricing/ | Correct |
| 6 | DD Synthetics $5 per 10K API runs | SYNTHETICS-10K annual_cost '5' | datadoghq.com/pricing/ | Correct |
| 7 | NR Standard $10 first user, $99 more, max 5 | "$10/first user $99/additional user (maximum of 5)" | newrelic.com/pricing | Correct |
| 8 | NR Pro $349 annual, $418.80 pay as you go | "$349/user (for annual commitments) $418.80/u[ser]" | newrelic.com/pricing | Correct |
| 9 | NR 100 GB free, $0.40/GB beyond | "Standard $0.40/GB beyond free 100 GB" | newrelic.com/pricing | Correct |
| 10 | NR EU data center +$0.05/GB | "EU data center for an additional $0.05/GB per month" | newrelic.com/pricing | Correct |

Totals: 10 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown.

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 10/10 Correct | G |
| T2 | Fail | Signals: external links 0; "Blocks with numbers: 26, with a citation or link: 0" | G |
| T3 | Pass | "Standard caps full platform users at five" | G |
| T4 | Partial | No commercial links; "Disclosure text: none found" | G/H |
| T5 | Pass | Hype words none | G |
| T6 | Pass | Updated 2026-12-17 = dateModified; real changes (ties reasoned, "Choose neither if", Pro price cell) | G |

### 2. Experience and originality: 5.8/10
E1 Fail (logos only) · E2 Partial (no count or weights) · E3 Partial (doc-backed picks) · E4 Pass · E5 Pass (cycle 1 test; own sentences unchanged) · E6 Partial (copied list rates).

### 3. Helpfulness and intent: 10/10
H1-H6 Pass (verdict before 10%, intro 91 words, no ad slots).

### 4. Reviews guidance (compare): 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 | Pass | "Pick Datadog if you budget by host…" | G |
| R2 | Pass | At a glance grid | G |
| R3 | Pass | "Winner Tie, both document SAML SSO, audit logs, SOC 2 and ISO 27001." (Feature by feature) | G |
| R4 | Pass | Cons for both | G |
| R5 | Partial | Per-host vs per-user, no shared scenario | G |
| R6 | Pass | "Choose neither if you want one flat price for every product…" | G |

### 5. Coverage: 9.0/10
Q1 Pass · Q2 Partial (8/12 = 67%) · Q3 Pass · Q4 Pass · Q5 Pass.

### 6. AI extraction: 9.2/10
X1 Pass (1073 words raw HTML) · X2 Partial (div grid) · X3 Pass · X4 Pass · X5 Pass (see T2) · X6 Pass.

### 7. Expertise and authorship: 9.0/10
A1 Pass · A2 Partial (bio is Java/app dev) · A3 Pass · A4 Pass · A5 Pass.

### 8. Writing and house style: 10/10
W1 Pass (1 of 28 over cap, author bio) · W2 Pass · W3 Pass (Pro cell now "$349/user/mo on annual commitment ($418.80 pay as you go)") · W4 Pass · W5 Pass · W6 Pass.

### 9. Freshness: 10/10
F1-F5 Pass (updated and prices checked 2026-12-17).

### 10. On-page SEO and schema: 10/10
S1-S6 Pass · S7 Pass (now links /datadog-review/ and /new-relic-review/).

## Sub-questions
Fan-out from keyword memory (unchanged).
| Sub-question | Answered? | Where |
|---|---|---|
| pricing | 1 | Pricing |
| free tier | 1 | Free and entry plans |
| is datadog better | 1 | FAQ |
| apm | 0.5 | APM price for Datadog only |
| log pricing | 1 | Pricing |
| integrations | 0 | none |
| opentelemetry | 0.5 | "native open-standard telemetry ingest" |
| sso compliance | 1 | Admin and compliance |
| eu data residency | 1 | FAQ |
| data retention | 1 | FAQ |
| alternatives | 0 | "Choose neither" names none |
| ease of use | 0 | none |
8/12 = 67%.

## Off-page (not scored)
Reputation: carried from cycle 1, nothing found; per rater guidelines 3.3.5 that is neutral. Rankings and AI citations cannot be measured while noindex. Ahrefs not called.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 7.5 | 7.5 | 0 |
| Experience | 5.8 | 5.8 | 0 |
| Helpfulness | 10.0 | 10.0 | 0 |
| Reviews guidance | 6.7 | 9.2 | +2.5 |
| Coverage | 9.0 | 9.0 | 0 |
| AI extraction | 9.2 | 9.2 | 0 |
| Authorship | 9.0 | 9.0 | 0 |
| Writing | 8.3 | 10.0 | +1.7 |
| Freshness | 10.0 | 10.0 | 0 |
| SEO | 9.3 | 10.0 | +0.7 |
| Overall | 82 | 86 | +4 |

Done: R6, R3, W3, W1, S7. Not done: T2, R5, Q2, E3, A2.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
