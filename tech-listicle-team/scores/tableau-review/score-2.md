# Article score: Tableau Review 2026: Pricing, Features and Verdict

Source: tableau-review/index.html (local copy of https://thedevedit.com/tableau-review/) · Type: review · Primary query: tableau review (given) · Scored: 2026-12-14 · Rubric v1 · Cycle 2

## Overall: 88/100 (Strong)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until the house `noindex` is removed. Repo robots.txt allows every search and AI crawler; canonical points at the page.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 9.2 | 16.5 | G, H | normal | Src-list covers 5 sources; RLS, Pulse, alerts, embedding, connectors, Server install unlinked (T2) |
| 2 | Experience and originality | 14 | 7.5 | 10.5 | G | normal | No first-hand captures (E1, house-rule) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | normal | Only "from" prices, no per-role price (H4) |
| 4 | Reviews guidance fit | 12 | 7.5 | 9.0 | G | normal | No evidence of use; thin change history and comparison |
| 5 | Coverage | 10 | 10.0 | 10.0 | S, G | normal | Learning curve, large data not answered (still 75%) |
| 6 | AI extractability | 10 | 9.2 | 9.2 | S | normal | Grids built from divs (X2) |
| 7 | Expertise and authorship | 8 | 8.0 | 6.4 | G | normal | Author background not BI |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, G, O | normal | 4 paragraphs over cap |
| 9 | Freshness | 4 | 10.0 | 4.0 | G, S, H | normal | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | normal | None |
| | Total | 100 | | 87.9 → 88 | | | |

## Vetoes
None. Signals: "Testing claims: none", "Excluded vendors: none"; no wrong buyer fact in checks; house disclosure "No sponsored placements or affiliate links on this page." visible; title year and H1 honest; author page exists.

## 3 fastest wins
1. T2: add the remaining doc sources to the src-list: +1.5 pts · S · Sources, append to the `<ul class="src-list">` (nofollow, house method)
   Paste-ready list items: "Tableau row-level security overview" (docs.salesforce.com/tableau/current/en-us/online/rls_options_overview.md, checked 2026-12-14) · "Tableau Server install docs" (docs.salesforce.com/tableau/current/en-us/server/install.md, research.md) · "Tableau Pulse docs" (docs.salesforce.com/tableau/current/en-us/online/pulse_intro.md, research.md) · "Tableau Cloud site roles" (docs.salesforce.com/tableau/current/en-us/online/users_site_roles.md, research.md) · [NEEDS SOURCE: URLs for data-driven alerts, Embedding API, connector list]
2. W1: split the 4 over-cap paragraphs: +0.5 pts · S · FAQs "Is Tableau free?", "Does Tableau support row-level security?", "Does Tableau support SSO and SOC 2?", author bio
   Paste-ready (SSO FAQ): "Yes, Tableau Cloud docs cover SAML single sign-on for a site. Salesforce's compliance portal lists a SOC 2 report and an ISO/IEC 27001:2022 certificate for Tableau Cloud." (same pattern: merge "Partly."/"Yes." into the next sentence for the other two; bio: join first two sentences with "and".)
3. R (comparison): one comparison line in Alternatives: +0.75 pts · S · Alternatives, after the Power BI entry
   Paste-ready: "On entry price, Tableau Cloud starts at $15 per user a month and Power BI Pro at $14, both paid yearly, while Metabase can be self-hosted free."

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T2 | Add remaining doc links to src-list (win 1) | Sources | 1.5 | S |
| 2 | R comparison | One-line cross-tool comparison (win 3) | Alternatives | 0.75 | S |
| 3 | W1 | Split 4 over-cap paragraphs (win 2) | FAQs, bio | 0.5 | S |
| 4 | X5 | Same as T2 (see T2): sourced facts per section | Sources | see T2 | S |
| 5 | H4 | Price per site role (Creator, Explorer, Viewer) [NEEDS SOURCE: role-level pricing; pricing page shows only "Starting at"] | Pricing | 1.17 | M |
| 6 | R changes | "What changed recently": Data Cloud renamed Data 360, Tableau Next launched [NEEDS SOURCE: dates] | after Pricing | 0.75 | M |
| 7 | A3 | Technical depth: Hyper extracts vs live connections, Server topology [NEEDS SOURCE] | Review | 0.8 | M |
| 8 | Q2 (headroom) | FAQs on learning curve and large datasets [NEEDS SOURCE] | FAQs | 0 (at Pass) | M |
| 9 | E3 | First-hand backing for "who it's for" [NEEDS HUMAN INPUT: real use] | Who Tableau is for | 1.17 | L |
| 10 | A2 | Reviewer with real BI background, if true [NEEDS HUMAN INPUT] | byline/author page | 0.8 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 / R evidence of use | Own captures of Tableau in use | page-structures.md 1.4; docs-based method | 2.33 + 1.5 |
| X2 | Pricing and score grids as `<table>` | Review layout builds grids from divs | 0.83 |
| T2 / X5 inline | Citation at each claim | 2026-12-14 house rule: Sources sentence + nofollow src-list, no inline vendor links | partial within rule |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 9 | 9 | 6 | 9 | 8.3 | Verdict scoped to rubric only |
| Our verdict (H3s) | 9 | 9 | 6 | 9 | 8.3 | Pulse, alerts, embedding sources not listed |
| Pricing | 8 | 8 | 8 | 9 | 8.3 | Only "from" prices |
| Pros and cons | 8 | 8 | 6 | 9 | 7.8 | No learning-curve or cost-per-role con |
| Score breakdown | 8 | 8 | 7 | 8 | 7.8 | 10 on 4 of 5 criteria, little spread |
| Alternatives | 7 | 7 | 4 | 9 | 6.8 | No cross-tool numbers |
| FAQs | 9 | 9 | 7 | 9 | 8.5 | 3 paragraphs over cap |
| Sources | 8 | 8 | 8 | 9 | 8.3 | 5 links, several cited docs missing |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Cloud from $15/user/mo, billed annually | price "amount":"15", "/User/Month", "Starting at" | salesforce.com/analytics/pricing/ | Correct |
| 2 | Next from $40/user/mo | "amount":"40" | same | Correct |
| 3 | "These editions requires an annual contract." | "These editions requires an annual contract." | same | Correct |
| 4 | Cloud includes "Tableau Desktop and Prep Builder" | "Tableau Desktop and Prep Builder" | same | Correct |
| 5 | Next includes Tableau Semantics | "Tableau Semantics" listed | same | Correct |
| 6 | Public vizzes "accessible by anyone on the internet" | "accessible by anyone on the internet (with some re…" | docs.salesforce.com/.../pro/desktop/public_faq.md | Correct |
| 7 | Admin Insights is Cloud-only | "Cloud-only" | docs.salesforce.com/.../online/adminview_insights.md | Correct |
| 8 | RLS quote | "is called row-level security" | docs.salesforce.com/.../online/rls_options_overview.md | Correct |
| 9 | SOC 2 report and ISO/IEC 27001:2022 cert for Tableau Cloud | "SOC 2 Report - Tableau Cloud"; "ISO/IEC 27001:2022 Certificate" | compliance.salesforce.com/en/services/tableau-cloud | Correct |
| 10 | Power BI Pro $14 per user a month, paid yearly | page rendered by JavaScript, price not in HTML | microsoft.com/.../power-bi/pricing | Unknown (Correct in cycle 1) |

## Area details
### 1. Trust and accuracy: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 9 Correct, 1 Unknown | G |
| T2 | Partial | signals: 5 nofollow source links; RLS, Pulse, alerts, embedding, connectors, Server install cited in text but not listed | G |
| T3 | Pass | Cons: "Tableau Semantics models live in Salesforce Data 360."; "Admin Insights is a Tableau Cloud-only project" | G |
| T4 | Pass | "No sponsored placements or affiliate links on this page." (house disclosure) | G, H |
| T5 | Pass | "covers every analytics and admin feature we check" scoped to rubric | G |
| T6 | Pass | Visible 2026-12-14 = dateModified; content changed this cycle (FAQ, cons, sources) | G |

### 2. Experience and originality: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Images: logos and author photo (4 empty alt) | G |
| E2 | Pass | "each criterion is rated 1 to 10 from Tableau's docs, pricing page and compliance portal, checked 2026-12-14… Scores are docs-based." | G |
| E3 | Partial | Specific reason plus doc facts, no first-hand | G |
| E4 | Pass | "Skip Tableau if": annual contract, public vizzes; doc limits in cons | G |
| E5 | Pass | Not re-searched; cycle 1 found no matches and sentences are largely unchanged | G |
| E6 | Pass | Own weighted rubric score 9.9/10 | G |

### 3. Helpfulness and intent: 9.2/10
H1 Pass (G) · H2 Pass, verdict at 0-10% (S) · H3 Pass, 88 words intro (O) · H4 Partial, only "From $15/user/mo" (G) · H5 Pass (G) · H6 Pass, no ad slots in main content (G)

### 4. Reviews guidance fit: 7.5/10
Verdict up front Pass · For/not for Pass ("Skip Tableau if") · Evidence of use Fail (house-rule) · Pros/cons Pass · Pricing with date Pass ("Prices as of December 2026") · How it changed Partial ("Data 360 (formerly Data Cloud)") · Comparison with alternatives Partial (one-liners) · Links to resources Pass (src-list)

### 5. Coverage: 10/10
Q1 Pass (title, H1, H2 "Tableau review: our verdict") · Q2 Pass (9/12 = 75%) · Q3 Pass (FAQ headings) · Q4 Pass · Q5 Pass

### 6. AI extractability: 9.2/10
X1 Pass (917 words in raw HTML) · X2 Partial (signals: "comparison built from divs") · X3 Pass (H3s now name Tableau; no pronoun openers) · X4 Pass ("Tableau is a Salesforce visual analytics platform…") · X5 Partial (facts present, citations only in src-list) · X6 Pass (hype words none)

### 7. Expertise and authorship: 8.0/10
A1 Pass · A2 Partial (author page exists; background "omnichannel customer experience systems", not BI) · A3 Partial (correct terms: RLS, SAML, site roles; no Hyper/extract depth) · A4 Pass (modest claims) · A5 Pass

### 8. Writing and house style: 9.2/10
W1 Partial (4 of 22 over cap) · W2 Pass (0 em dashes, no banned words) · W3 Pass ("$14 per user a month, paid yearly" fixed) · W4 Pass · W5 Pass · W6 Pass

### 9. Freshness: 10/10
F1-F5 Pass (updated 2026-12-14, matches JSON-LD, prices checked 2026-12-14, no stale year)

### 10. On-page SEO and schema: 10/10
S1-S7 Pass (title 50 chars, meta 153 chars, one H1, no skips, canonical self, JSON-LD Article+FAQPage, 4 internal links)

## Sub-questions
From keyword memory Fan-out (unchanged).
| Sub-question | Answered? | Where |
|---|---|---|
| how much does tableau cost | Yes | Pricing, FAQ |
| is tableau free | Yes | FAQ |
| tableau cloud vs tableau server | Partly | Verdict, FAQ self-host |
| tableau pros and cons | Yes | Pros and cons |
| tableau alternatives | Yes | Alternatives |
| is tableau hard to learn | No | - |
| does tableau handle large datasets | No | - |
| tableau vs power bi | Partly | Alternatives |
| tableau sso security and compliance | Yes | FAQ |
| who is tableau for | Yes | Verdict, FAQ |
| can tableau be self-hosted | Yes | FAQ |
| what ai features does tableau have | Yes | Standout features (Pulse, Agent) |

## Off-page (not scored)
Reputation not re-searched this cycle; cycle 1 found none, which rater guidelines 3.3.5 treat as neutral for a small site. Rankings and AI citations cannot be measured while the page is `noindex`.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 7.0 | 9.2 | +2.2 |
| Experience | 5.8 | 7.5 | +1.7 |
| Helpfulness | 9.2 | 9.2 | 0 |
| Reviews fit | 7.5 | 7.5 | 0 |
| Coverage | 8.0 | 10.0 | +2.0 |
| AI extractability | 8.0 | 9.2 | +1.2 |
| Authorship | 7.5 | 8.0 | +0.5 |
| Writing | 8.3 | 9.2 | +0.9 |
| Freshness | 10 | 10 | 0 |
| SEO | 10 | 10 | 0 |
| Overall | 78 | 88 | +10 |

Done: Sources link list (partly: 5 of ~12 sources), method line, "Skip Tableau if", SSO/SOC 2 FAQ, Tableau-named H3s, Power BI price wording, Admin Insights and Data 360 cons, self-host FAQ. Partly: W1 (4 over cap, was 3). Not done: role pricing, change history, cross-tool comparison, technical depth, E1/X2 (house rules).

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
