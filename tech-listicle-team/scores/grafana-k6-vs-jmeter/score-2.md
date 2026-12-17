# Article score: Grafana k6 vs JMeter 2026

Source: grafana-k6-vs-jmeter/index.html · Type: compare · Primary query: k6 vs jmeter (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 2

## Overall: 88/100 (Strong)
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 8.0 | 14.4 | G | high | T2: 0 external links; 19 number blocks, 0 sourced |
| 2 | Experience and originality | 14 | 5.0 | 7.0 | G | medium (E5 Unknown) | No first-hand captures (house rule) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,O | high | None |
| 4 | Reviews guidance (compare) | 12 | 10.0 | 12.0 | G | high | None |
| 5 | Coverage | 10 | 10.0 | 10.0 | S,G | high | Resource use and JMX migration unanswered (Q2 still 79%) |
| 6 | AI extraction | 10 | 9.2 | 9.2 | S | high | Comparison built from divs |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | medium (A4 Unknown) | None |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H,G,O | high | 2 paragraphs over cap (Sources, bio) |
| 9 | Freshness | 4 | 10.0 | 4.0 | G,S,H | high | None |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | high | S7: few internal links |
| | Total | 100 | | 88.3 -> 88 | | | |

## Vetoes
None. The only "test" string flagged is the hub link "Testing & QA hub", not a testing claim.

## 3 fastest wins
1. Add internal links to related load-testing and CI pages: +0.3 pts · S · Sources, after "Compare more options in our Testing & QA hub."
   Paste-ready: "For browser test frameworks, read Playwright vs Selenium. For CI runners, read GitHub Actions vs GitLab CI."
2. Split the 48-word method paragraph (W1 hygiene, 0 pts now; protects W1) · S · Sources, replaces "We compared 2 tools on 6 criteria..."
   Paste-ready: "We compared 2 tools on 6 criteria, each worth one win: scripting, checks and reports, distributed runs and CI, free use, pricing clarity, and admin.\n\nSources are each vendor's official pricing pages, docs, trust centers and product pages, checked on the date in the byline."
3. Add a resource-use FAQ (Q2 margin, 0 pts now) · S/M · FAQs, after "Which Java version does JMeter need?"
   Paste-ready: "### Which uses fewer resources per virtual user?\n[NEEDS SOURCE: k6 docs and JMeter docs on memory per VU or load-generator sizing]"
Only fix 1 recovers points; the large gains (T2, E4, E6) are M effort.

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | S7 | Two more internal links | Sources | 0.3 | S |
| 2 | T2 | Link each quoted fact to its vendor page (grafana.com/pricing, k6 protocols docs, grafana.com/security, jmeter.apache.org get-started, learn.microsoft.com Azure Load Testing) | Feature by feature H3s, Pricing, FAQs | 3.6 | M |
| 3 | E4 | "What changed recently" line per tool (k6 release versions, JMeter 5.6.3 release date) | after Pricing | 1.4 | M |
| 4 | E6 | Cost at one scenario, e.g. 1,000 VUh a month: $19 + 500 x $0.15 = $94 [NEEDS SOURCE: confirm tier rate at 1,000 VUh on grafana.com/pricing] | Pricing | 1.4 | M |
| 5 | W1 | Split method paragraph | Sources | 0 | S |
| 6 | Q2 | FAQs on resource use and JMX-to-k6 migration | FAQs | 0 | M |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Own captures of k6/JMeter in use [NEEDS HUMAN INPUT] | page-structures.md 1.4 (public-page captures; docs-based method) | 2.8 |
| E3 | First-hand evidence behind each pick | docs-based method | 1.4 |
| X2 | Real `<table>` comparison | Compare template builds grids from divs | 0.8 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 5 | 9 | 8.0 | Verdict not linked |
| At a glance | 9 | 9 | 4 | 10 | 8.0 | No links, div grid |
| Overview | 8 | 9 | 7 | 9 | 8.3 | Quotes without links |
| Feature by feature | 9 | 8 | 7 | 9 | 8.3 | Quotes without links |
| Pricing | 9 | 9 | 7 | 9 | 8.5 | No worked cost example |
| Strengths and weaknesses | 8 | 8 | 4 | 10 | 7.5 | Bullets carry no sources |
| Who should choose which | 9 | 8 | 5 | 10 | 8.0 | Azure case unlinked |
| FAQs | 9 | 9 | 7 | 9 | 8.5 | No resource or migration question |
| Sources | 7 | 8 | 2 | 8 | 6.3 | Lists no URLs |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | k6 license AGPL-3.0 | "GNU AFFERO GENERAL PUBLIC LICENSE Version 3" | https://github.com/grafana/k6/blob/master/LICENSE.md | Correct |
| 2 | Cloud Free 500 VUh a month | "500 virtual user hours per month" | https://grafana.com/pricing/ | Correct |
| 3 | Pro $19/month platform fee | "Platform fee of $19 per month" | https://grafana.com/pricing/ | Correct |
| 4 | VUh from $0.15 | "$0.15" on k6 usage | https://grafana.com/pricing/ | Correct |
| 5 | Enterprise $25,000/year commit | "Minimum commit of $25,000 per year" | https://grafana.com/pricing/ | Correct |
| 6 | JMeter 5.6.3 current | "apache-jmeter-5.6.3.zip" | https://jmeter.apache.org/download_jmeter.cgi | Correct |
| 7 | Azure Load Testing is a managed JMeter runner | "fully managed load-testing service" (JMeter phrase not matched by grep) | https://learn.microsoft.com/en-us/azure/load-testing/overview-what-is-azure-load-testing | Correct (core claim) |
| 8 | k6 converts Playwright scripts | quote not found at the guessed docs URL | https://grafana.com/docs/k6/latest/using-k6-browser/migrating-to-k6/ | Unknown |
| 9 | SOC 2 Type 2 and ISO 27001 | "audit for SOC 2 Type 2"; "ISO 27001 Certified" (checked cycle 1, same day) | https://grafana.com/security/ | Correct |
| 10 | Java 8 or higher | "JMeter is compatible with Java 8 or higher." (checked cycle 1, same day) | https://jmeter.apache.org/usermanual/get-started.html | Correct |

## Area details
### 1. Trust and accuracy: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 9 Correct, 1 Unknown | G |
| T2 | Fail | signals: external links 0; 19 number blocks, 0 sourced | G |
| T3 | Pass | "Enterprise needs a $25,000 yearly commit"; "CI plugins come from third parties" | G |
| T4 | N/A | rel=sponsored 0, no affiliate URLs | G,H |
| T5 | Pass | no superlatives | G |
| T6 | Pass | dateModified 2026-12-17 = visible; git diff shows real changes (License row, Pick neither, method line) | G |
### 2. Experience: 5.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | 7 empty-alt logos; no product-in-use captures | G |
| E2 | Pass | "We compared 2 tools on 6 criteria, each worth one win" + sources and dates (Sources) | G |
| E3 | Partial | "Winner Grafana k6 , links its own CI guides." doc-based reasons | G |
| E4 | Partial | cons, per-criterion winners, Pick neither; nothing on recent changes | G |
| E5 | Unknown | paraphrase test not run (cycle kept lean) | G |
| E6 | Partial | own 4-1-1 tally; prices copied per vendor | G |
### 3. Helpfulness: 10/10
H1 Pass, H2 Pass (verdict in intro), H3 Pass (92 words), H4 Pass (License row added: "License AGPL-3.0 Apache License 2.0"), H5 Pass, H6 Pass.
### 4. Reviews guidance (compare): 10/10
Winner by use case up front Pass; criteria side by side Pass; winner per criterion Pass; cons for both Pass; pricing at equivalent tier Pass; when to pick neither Pass ("Pick neither if you want a managed Azure service...").
### 5. Coverage: 10/10
Q1 Pass, Q2 Pass (9.5/12 = 79%), Q3 Pass, Q4 Pass, Q5 Pass.
### 6. AI extraction: 9.2/10
X1 Pass (1165 words raw), X2 Partial (div grid), X3 Pass, X4 Pass, X5 Pass (links counted under T2), X6 Pass.
### 7. Authorship: 10/10
A1 Pass, A2 Pass, A3 Pass, A4 Unknown, A5 Pass.
### 8. Writing: 10/10
W1 Pass (2 over cap: Sources 48 words, author bio), W2-W6 Pass (0 em dashes, 0 banned words).
### 9. Freshness: 10/10
F1-F5 Pass (updated Dec 17, 2026; prices checked Dec 5, 2026).
### 10. SEO: 9.3/10
S1-S6 Pass; S7 Partial (5 internal links, 1 to a related comparison).

## Sub-questions
Source: Fan-out from keyword memory, plus cycle 1 inferred list.
| Sub-question | Answered? | Where |
|---|---|---|
| Pricing | Yes | Pricing |
| Free tier | Yes | Free use and entry plans |
| Scripting style | Yes | At a glance |
| Protocols | Yes | Scripting, protocols |
| Browser testing | Yes | Scripting, FAQ |
| CI/CD | Yes | Distributed runs and CI |
| Distributed/cloud runs | Yes | Distributed runs, FAQ |
| Codeless | Yes | FAQ k6 Studio |
| k6 license | Yes | At a glance License row |
| Learning curve | Partly | Who should choose which |
| Resource usage | No | none |
| Migrate JMeter to k6 | No | Playwright migration only |

## Off-page (not scored)
Reputation searches not run this cycle. Rankings and AI citations cannot be measured while the page is noindex.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 8.0 | 8.0 | 0 |
| Experience | 4.0 | 5.0 | +1.0 |
| Helpfulness | 9.2 | 10.0 | +0.8 |
| Reviews guidance | 8.3 | 10.0 | +1.7 |
| Coverage | 9.0 | 10.0 | +1.0 |
| AI extraction | 9.2 | 9.2 | 0 |
| Authorship | 10.0 | 10.0 | 0 |
| Writing | 10.0 | 10.0 | 0 |
| Freshness | 10.0 | 10.0 | 0 |
| SEO | 9.3 | 9.3 | 0 |
| Overall | 83 | 88 | +5 |

Done: Pick neither, method line, License row. Partly done: S7 (one related link in FAQ). Not done: T2 source links, E4 recent changes, E6 cost scenario, resource/migration FAQs.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
