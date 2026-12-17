# Article score: Microsoft Entra ID vs Okta 2026

Source: microsoft-entra-id-vs-okta/index.html · Type: compare · Primary query: microsoft entra id vs okta (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 2

## Overall: 89/100 (Strong)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until the house `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 8.3 | 15.0 | G, H | High | No disclosure line; numbers not tied to a source in the same block |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | High | No first-hand captures; no derived data |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | High | None |
| 4 | Reviews guidance (compare) | 12 | 10.0 | 12.0 | G | High | None |
| 5 | Coverage | 10 | 9.0 | 9.0 | S, G | High | Migration, SCIM, compliance not covered |
| 6 | AI extraction | 10 | 8.3 | 8.3 | S, S? | High | Div grids; facts without per-section citations |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | Medium | None |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H, G, O | High | None |
| 9 | Freshness | 4 | 10.0 | 4.0 | G, S, H | High | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | High | None |
| | **Total** | 100 | | **88.5 → 89** | | | |

## Vetoes
None. Signals: "Testing claims: none", "Excluded vendors: none", rel=sponsored 0, affiliate URLs none. No Wrong buyer facts.

## 3 fastest wins
1. Visible disclosure line (T4): +1.5 pts · S · below the byline "reviewed from official docs and pricing".
   Paste-ready: "[NEEDS HUMAN INPUT: house-approved disclosure sentence; this page has no sponsored or affiliate links]"
2. Add a SCIM / provisioning FAQ (Q2, 1 of 3 sub-questions): +0.33 pts · M · FAQs, after "Which has more prebuilt app integrations?".
   Paste-ready: "### Do Microsoft Entra ID and Okta support SCIM provisioning?\n[NEEDS SOURCE: Entra and Okta SCIM provisioning docs pages, checked date]"
3. Add a migration FAQ (Q2, 1 of 3): +0.33 pts · M · FAQs, after the SCIM FAQ.
   Paste-ready: "### Can you migrate from Okta to Microsoft Entra ID?\n[NEEDS SOURCE: Microsoft Learn migration guide for Okta federation]"
(Only one S fix with points remains.)

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T4 | Visible disclosure line | Below byline | 1.5 | S |
| 2 | E6 | Derived annual cost at 10/50/200 users, P1 vs Starter with the $1,500 minimum (10 users: Entra $840 vs Okta $1,500 floor) | After pricing grid | 1.17 | M |
| 3 | E3 | Link each "Winner" reason to its doc (Sources-line links now exist; add Entra Connect and Okta Adaptive MFA docs to Sources) | Sources | 1.17 | M |
| 4 | Q2 | FAQs on SCIM, migration, compliance (SOC 2, FedRAMP), 1 of 3 each | FAQs | 1.0 | M |
| 5 | T2 | Add Entra Connect / Cloud Sync and Okta Universal Directory docs to Sources (directory claims uncovered) | Sources | 1.5 | M |
| 6 | X5 | Per-section sourcing (see T2) | Feature comparison | 0.83 | M |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Publisher's own captures of each product in use | page-structures.md 1.4 (images capture public pages) | 2.33 |
| E2 | Rubric weights and how "3 / 1 tied / 1" was scored | Page structure method block | 1.17 |
| X2 | Comparison in a real `<table>` | Template builds grids from divs | 0.83 |
| T2/X5 | Citation in the same block as each number | 2026-12-11 links rule: one Sources line, no inline vendor links | part of T2/X5 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro / verdict | 9 | 9 | 6 | 9 | 8.3 | Verdict unlinked |
| At a glance | 9 | 9 | 6 | 10 | 8.5 | Div grid |
| What they do | 8 | 9 | 7 | 9 | 8.3 | Quotes rely on Sources list |
| Feature comparison | 9 | 9 | 7 | 9 | 8.5 | Directory claims not in Sources |
| Pricing | 10 | 9 | 8 | 10 | 9.3 | None |
| Strengths and weaknesses | 8 | 8 | 5 | 9 | 7.5 | Bullets unsourced |
| Who should choose which | 9 | 8 | 5 | 9 | 7.8 | "Neither" case general, no named alternative |
| FAQs | 9 | 9 | 6 | 9 | 8.3 | Only 4 questions |
| Sources | 8 | 8 | 9 | 8 | 8.3 | 4 links, no directory docs |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Okta Starter $6/user/month | "$6 per user/month*" | okta.com/pricing | Correct |
| 2 | Okta Essentials $17 | "$17 per user/month*" | okta.com/pricing | Correct |
| 3 | Core Essentials $14 | "$14 per user/month*" | okta.com/pricing | Correct |
| 4 | $1,500 annual minimum | "$1,500 annual contract minimum required for Okta Workforce Identity" | okta.com/pricing | Correct |
| 5 | Integrator Free Plan, 10 MAU | "explore our APIs and SDKs for up to 10 monthly active users" | okta.com/pricing | Correct |
| 6 | Conditional Access needs P1 | "requires Microsoft Entra ID P1 licenses" | learn.microsoft.com/.../conditional-access/overview | Correct |
| 7 | Risk-based policies need P2 | "...a Microsoft Entra ID P2 feature" | same | Correct |
| 8 | P1 $7.00, P2 $10.00 user/month | fetch returned a 148-byte stub (blocked) | microsoft.com/.../microsoft-entra-pricing | Unknown (Correct in score-1, same day) |

## Area details
### 1. Trust and accuracy: 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 7 Correct, 1 Unknown, 0 Wrong | G |
| T2 | Partial | Sources now links 4 primary pages; directory and integration-feature claims not covered; "Blocks with numbers: 34, with a citation: 0" | G |
| T3 | Pass | Okta cons carry the $1,500 minimum; Entra cons note P2 cost | G |
| T4 | Partial | Signals: "Disclosure text: none found"; no commercial links | G, H |
| T5 | Pass | "We did not find a published gallery count in the Microsoft Entra docs we checked." | G |
| T6 | Pass | Updated Dec 17 backed by real change (new "Choose neither if" section, Sources links) | G |

### 2. Experience and originality: 5.8/10
E1 Fail (logos only, empty alt); E2 Partial ("same documentation rubric covering SSO, access policy, directory sync, price and free tiers", no weights or count); E3 Partial (doc reasons, no first-hand evidence); E4 Pass; E5 Pass (score-1 paraphrase test, text unchanged); E6 Partial (vendor prices copied into one grid).

### 3. Helpfulness and intent: 10/10
H1-H6 Pass. Verdict at intro (<10%), intro 102 words, no ad slots.

### 4. Reviews guidance (compare): 10/10
C1-C5 Pass; C6 Pass now: "Choose neither if you only need sign-in for a handful of SaaS apps that already offer built-in SSO and MFA."

### 5. Coverage: 9.0/10
Q1 Pass; Q2 Partial (62.5%); Q3 Pass; Q4 Pass; Q5 Pass.

### 6. AI extraction: 8.3/10
X1 Pass (1204 words in raw HTML); X2 Partial (div grid); X3 Pass; X4 Pass; X5 Partial; X6 Pass.

### 7. Expertise and authorship: 10/10
A1-A5 Pass (byline links /authors/zaid-bin-ashraf/).

### 8. Writing and house style: 10/10
W1 Pass (1 over cap, the bio); W2 Pass; W3 Pass ("Pick Microsoft Entra ID if" now capitalised); W4-W6 Pass.

### 9. Freshness: 10/10
F1 Pass; F2 Pass (dateModified 2026-12-17 matches); F3 Pass (0 days); F4 Pass ("Prices checked by hand on Dec 17, 2026"); F5 Pass.

### 10. On-page SEO and schema: 10/10
S1-S7 Pass.

## Sub-questions (from keyword-memory fan-out plus score-1 inferred list)
Same 12 as score-1: answered 7, partly 1 (governance), missing 4 (migration, compliance, SCIM, CIAM). 7.5/12 = 62.5%.

## Off-page (not scored)
Reputation searches not rerun; no information for a small site is neutral (rater guidelines 3.3.5). Rankings and AI citations not measurable while `noindex`. Ahrefs not called.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust and accuracy | 7.5 | 8.3 | +0.8 |
| Reviews guidance | 8.3 | 10.0 | +1.7 |
| Writing and style | 9.2 | 10.0 | +0.8 |
| Freshness | 8.0 | 10.0 | +2.0 |
| Others | unchanged | | 0 |
| Overall | 84 | 89 | +5 |

Done: C6 "Choose neither if", F2 dateModified, W3 capitalisation, T2 Sources-line URLs (partly). Not done: T4 disclosure, E6 cost table, Q2 FAQs.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
