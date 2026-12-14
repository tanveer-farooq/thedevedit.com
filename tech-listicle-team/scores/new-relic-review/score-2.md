# Article score: New Relic Review 2026: Pricing, Free Tier and Verdict

Source: new-relic-review/index.html (local copy of https://thedevedit.com/new-relic-review/) · Type: review · Primary query: new relic review (given) · Scored: 2026-12-14 · Rubric v1 · Cycle 2

## Overall: 90/100 (Strong)
No veto applies (cycle 1 cap from V2 is cleared).
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed. robots.txt allows every listed crawler; canonical is self.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 10.0 | 18.0 | G, H | high | None |
| 2 | Experience and originality | 14 | 6.7 | 9.3 | G | high | No captures of use (house rule) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | high | Alternatives carry no numbers |
| 4 | Reviews guidance (review) | 12 | 7.9 | 9.4 | G | high | No "how it has changed" |
| 5 | Coverage of sub-questions | 10 | 10.0 | 10.0 | S, G | high | None |
| 6 | AI extraction | 10 | 9.2 | 9.2 | S, S? | high | Grids built from divs |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | medium (A4 Unknown) | Bio shows no observability background |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H, G, O | high | 1 bio paragraph over the cap (within Pass) |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, S, H | high | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | high | None |
| | Total | 100 | | 89.7 | | | |

## Vetoes
None. V2 cleared: the con now reads "Advanced log obfuscation rules that mask or hash values need Data Plus; every plan masks card and SSN patterns by default." which matches the pricing page. V5 not triggered: /new-relic-review/ is a listed review-page exception in `excluded-vendors.md`.

## 3 fastest wins
No S-effort fixes remain; all open items need sourcing (M) or the author (L). The three highest-value M fixes:
1. Add "What changed recently" (R how it changed, also lifts E4): +1.7 pts · M · after the Pricing grid.
   Paste-ready: "[NEEDS SOURCE: name and date of New Relic's most recent edition or pricing change, from newrelic.com or docs.newrelic.com release notes]"
2. Give each alternative one sourced price or free-tier figure (H4; also lifts the review "comparison" item, see H4): +1.2 pts · M · Alternatives, one clause per entry.
   Paste-ready: "Datadog: [NEEDS SOURCE: Datadog infrastructure per-host price, datadoghq.com/pricing]. Grafana Cloud: [NEEDS SOURCE: free tier limits]. SigNoz: [NEEDS SOURCE: cloud plan entry price]."
3. Name the recent product state in the verdict (E4 residual): covered by fix 1, no separate points.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | R how it changed (+E4) | Dated "What changed recently" line | After Pricing | 1.7 (+1.2 E4) | M |
| 2 | H4 (+R comparison) | One sourced figure per alternative | Alternatives | 1.2 (+0.9) | M |
| 3 | E3 | First-hand backing for the verdict [NEEDS HUMAN INPUT: real free-tier captures] | Verdict | 1.2 | L |
| 4 | A2 | Bio states real observability work, only if true [NEEDS HUMAN INPUT] | Author page | 1.0 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Captures of the product in use | page-structures.md 1.4; docs-based method | 2.3 |
| X2 | Pricing and score grids as a `<table>` | Template builds grids from divs | 0.8 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 9 | 9 | 7 | 9 | 8.5 | Quotes rely on the end source list |
| Our verdict | 9 | 8 | 7 | 9 | 8.3 | Integrations claim has no listed source |
| Pricing | 9 | 9 | 8 | 9 | 8.8 | Div grid |
| Pros and cons | 9 | 8 | 7 | 9 | 8.3 | None major |
| Score breakdown | 9 | 8 | 7 | 8 | 8.0 | Rubric dense |
| Alternatives | 6 | 7 | 2 | 8 | 5.8 | No numbers or sources |
| FAQs | 9 | 9 | 8 | 9 | 8.8 | None |
| Sources | 8 | 8 | 9 | 8 | 8.3 | None |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free: 100 GB ingest, one full user | "100 GB data ingest ... One free full platform user" | newrelic.com/pricing (2026-12-14) | Correct |
| 2 | Standard $10 first, $99 additional, max 5 | "$10/first user $99/additional user (maximum of 5)" | newrelic.com/pricing | Correct |
| 3 | Pro $349 annual, $418.80 monthly | "$349/user (for annual commitments) $418.80/user (for monthly pay as you go)" | newrelic.com/pricing | Correct |
| 4 | Ingest $0.40/GB, Data Plus $0.60/GB | "$0.40/GB beyond free 100 GB limit" ... "$0.60/GB beyond free 100 GB" | newrelic.com/pricing | Correct |
| 5 | SAML SSO on Standard | Standard block lists "SAML single sign-on" | newrelic.com/pricing | Correct |
| 6 | Synthetic checks $0.005 each | "available at $0.005 per check" | newrelic.com/pricing | Correct |
| 7 | Default obfuscation on all plans; advanced rules need Data Plus | "Default logs obfuscation (automatically masks known credit-card and Social-Security-..."; "Advanced logs obfuscation" under Data Plus | newrelic.com/pricing | Correct |
| 8 | SOC 2 and ISO 27001 | "ISO 27001 ... SOC 2" | docs.newrelic.com regulatory-audits (checked 2026-12-11, cycle 1) | Correct |
| 9 | US, EU, JP regions; EU +$0.05/GB | "the European Union (EU) region, and the Japan (JP) region" | docs.newrelic.com choose-your-data-center (cycle 1) | Correct |
| 10 | Extra 30 days retention $0.05/GB | "30 days of additional data retention ... costs $0.05 per GB ingested per month" | docs.newrelic.com manage-data-retention (cycle 1) | Correct |

## Area details
### 1. Trust and accuracy: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 10 of 10 Correct | G |
| T2 | Pass | House src-list method (user decision 2026-12-14): 6 nofollow links to pricing and docs covering pricing, retention, regions, compliance, RUM, obfuscation | G, H |
| T3 | Pass | "No self-hosted edition." "Standard caps you at 5 full users." | G |
| T4 | Pass | "No sponsored placements or affiliate links on this page." (house disclosure) | G, H |
| T5 | Pass | "covers every observability signal we check" scoped to rubric | G |
| T6 | Pass | Updated 2026-12-14 = dateModified; real content changes since cycle 1 | G |

### 2. Experience and originality: 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Only logos and author photo | G |
| E2 | Pass | "each criterion is rated 1 to 10 from New Relic's pricing page, product docs and compliance docs, checked 2026-12-14 ... Scores are docs-based." | G |
| E3 | Partial | Reasons with doc facts, no first-hand evidence | G |
| E4 | Partial | "Skip it if you need more than 5 full users"; "Federated Logs is still in preview"; no recent changes | G |
| E5 | Pass | Carried from cycle 1 (no match found) | G |
| E6 | Pass | Own weighted rubric scores | G |

### 3. Helpfulness and intent: 9.2/10
H1 Pass, H2 Pass (verdict before 10.5%), H3 Pass (90 words), H4 Partial (alternatives: "Datadog SaaS observability priced per host" with no figure), H5 Pass, H6 Pass.

### 4. Reviews guidance (review): 7.9/10
Verdict up front Pass; for and not for Pass ("Who it's not for"); evidence of use N/A (see E1); pros/cons Pass; pricing with date Pass ("Prices as of December 2026"); how it has changed Fail; comparison with alternatives Partial (see H4); links to resources Pass.

### 5. Coverage: 10.0/10
Q1 to Q5 Pass.

### 6. AI extraction: 9.2/10
X1 Pass (898 words in raw HTML), X2 Partial (div grids), X3 to X6 Pass.

### 7. Expertise and authorship: 8.8/10
A1 Pass, A2 Partial (bio: Java and CX systems, no observability), A3 Pass, A4 Unknown, A5 Pass.

### 8. Writing: 10.0/10
W1 Pass (1 over cap, author bio), W2 to W6 Pass.

### 9. Freshness: 10.0/10 · ### 10. SEO and schema: 10.0/10
All items Pass; logo alts empty are decorative.

## Sub-questions
The 12 Fan-out queries from keywords.md, all answered (verdict, pricing, pros/cons, alternatives, FAQs, score breakdown). Unchanged from cycle 1.

## Off-page (not scored)
Reputation and paraphrase searches carried from cycle 1; no reputation information is neutral (rater guidelines 3.3.5). Rankings and AI citations cannot be measured while noindex.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 6.0 | 10.0 | +4.0 |
| Experience | 5.8 | 6.7 | +0.9 |
| Helpfulness | 9.2 | 9.2 | 0 |
| Reviews guidance | 6.7 | 7.9 | +1.2 |
| Others | same | same | 0 |
| Overall | 59 (capped from 80) | 90 | +31 |

Done: obfuscation con fixed (V2 cleared); dated linked source list; "Who it's not for"; T2 met by house src-list. Not done: what changed recently; alternative figures; first-hand evidence; author background.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
