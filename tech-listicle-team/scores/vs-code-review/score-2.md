# Article score: VS Code Review 2026: Extensions, AI and Cost

Source: vs-code-review/index.html (local copy of https://thedevedit.com/vs-code-review/) · Type: review · Primary query: vs code review (given) · Scored: 2026-12-14 · Rubric v1 · Cycle 2

## Overall: 87/100 (Strong)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 10.0 | 18.0 | G,H | normal | None |
| 2 | Experience and originality | 14 | 6.0 | 8.4 | G | normal | No first-hand captures (house rule 1.4) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,O | normal | None |
| 4 | Reviews guidance fit | 12 | 7.5 | 9.0 | G | normal | Evidence of use; alternatives lack "pick it if" |
| 5 | Coverage | 10 | 9.0 | 9.0 | S,G | normal | Beginners, performance, vs Visual Studio unanswered |
| 6 | AI extractability | 10 | 8.3 | 8.3 | S,S? | normal | Div grids; facts cited by doc name, not per claim |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | normal | Thin admin depth (783 words) |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H,G,O | normal | None (1 over-cap paragraph is the author bio) |
| 9 | Freshness | 4 | 10.0 | 4.0 | G,S,H | normal | None |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G,O | normal | Only 3 internal links |
| | Total | 100 | | 87.4 | | | |

## Vetoes
None. Signals: "Testing claims: none", "Excluded vendors: none", no affiliate URLs, house disclosure present, title delivers.

## 3 fastest wins
1. S7: link related pages: +0.3 pts · S · VS Code alternatives, after the Cursor line.
   Paste-ready: "Read our full Cursor review for a side-by-side view." (link to /cursor-review/; add /code-editors/ hub link if that page exists [NEEDS HUMAN INPUT: confirm hub URL])
2. R (alternatives): add a "pick it if" clause per alternative: +0.75 pts · S-M · VS Code alternatives.
   Paste-ready (Zed): "Pick Zed if you want AI kept optional in an open source editor, per its home page."
3. R (how it changed): one more release line: +0.75 pts · M · Latest release, after the 1.150 sentence.
   Paste-ready: "[NEEDS SOURCE: one headline change in 1.150 and 1.149 from code.visualstudio.com/updates]"

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | S7 | Link /cursor-review/ and the editors hub | Alternatives | 0.3 | S |
| 2 | R7 alternatives | "Pick it if" reason per alternative | Alternatives | 0.75 | S |
| 3 | Q2 | FAQs: beginners, VS Code vs Visual Studio, large projects [NEEDS SOURCE each] | FAQs | 1.0 | M |
| 4 | R5 | Short change history, last 2-3 releases [NEEDS SOURCE] | Latest release | 0.75 | M |
| 5 | E4 | A docs-found trade-off beyond the vendor pitch (e.g. Copilot Free cap undocumented in VS Code docs) | Cons | 1.4 | M |
| 6 | E3 | First-hand backing for "Who it's for" [NEEDS HUMAN INPUT] | Who it's for | 1.4 | L |
| 7 | A3 | Settings Sync, profiles, policy keys [NEEDS SOURCE] | Standout features | 0.8 | M |
| 8 | X5 | Per-claim attribution in pricing rows | Pricing | 0.8 | S |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Own captures of VS Code in use | page-structures.md 1.4 | 2.8 |
| X2 | Pricing and score breakdown as `<table>` | Review template builds grids from divs | 0.8 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 8 | 6 | 9 | 8.0 | Fine |
| Verdict | 9 | 8 | 7 | 9 | 8.3 | "Who it's for" one line |
| Pricing | 8 | 8 | 7 | 8 | 7.8 | Paid AI not priced (by design) |
| Pros and cons | 8 | 7 | 6 | 9 | 7.5 | Bare bullets |
| Score breakdown | 7 | 6 | 6 | 9 | 7.0 | No per-row reason |
| Alternatives | 6 | 7 | 6 | 8 | 6.8 | No "pick it if" |
| FAQs | 9 | 9 | 8 | 9 | 8.8 | Good |
| Sources | 8 | 8 | 9 | 8 | 8.3 | Good |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Latest release 1.150 | Updates page heading "Visual Studio Code 1.150" | code.visualstudio.com/updates (fetched 2026-12-14) | Correct |
| 2-9 | Free use; <200 MB / <500 MB / 1.6 GHz / 1 GB; extensions.allowed; signed extensions; Insiders nightly; web no terminal/debugger; Copilot Free enrolment; policies override | Verified verbatim in cycle 1 (2026-12-11); wording unchanged | VS Code docs | Correct (carried from cycle 1, not re-fetched) |

Totals: 9 Correct / 0 Wrong / 0 Outdated / 0 Unsupported / 0 Unknown. Not checked: the "December 9, 2026" date of 1.150.

## Area details
1. Trust 10.0: T1 Pass (1.150 now current) · T2 Pass (house Sources list, 7 nofollow code.visualstudio.com links) · T3 Pass · T4 Pass ("No sponsored placements or affiliate links on this page.") · T5 Pass · T6 Pass (visible and JSON-LD 2026-12-14; real content changes since cycle 1).
2. Experience 6.0: E1 Fail · E2 Pass ("scores are docs-based... checked 2026-12-14, then weighted") · E3 Partial · E4 Partial ("Skip it if" added) · E5 Unknown (not run) · E6 Pass.
3. Helpfulness 10.0: H1-H6 Pass; H4 now Pass via "Skip it if you plan to work only in the browser".
4. Reviews 7.5: verdict P · for/not for P · evidence of use F · pros/cons P · pricing date P · change Partial · alternatives Partial · links P.
5. Coverage 9.0: Q2 Partial (same 11 fan-out queries, about 59%); rest Pass.
6. Extractability 8.3: X2 Partial (divs) · X5 Partial; rest Pass.
7. Expertise 8.8: A3 Partial · A4 Unknown; rest Pass.
8. Writing 10.0: W1 Pass (1 over cap, bio) · W3 Pass (Sources now single-vendor).
9. Freshness 10.0: F2 now Pass.
10. SEO 9.3: S7 Partial.

## Sub-questions
Same fan-out list as keywords.md (11). Unchanged answers vs cycle 1: beginners, large-project performance, vs Visual Studio still missing.

## Off-page (not scored)
Reputation searches not run. No reputation information for a small site is neutral (rater guidelines 3.3.5). Rankings and AI citations cannot be measured while noindex.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 6.7 | 10.0 | +3.3 |
| Experience | 5.0 | 6.0 | +1.0 |
| Helpfulness | 9.2 | 10.0 | +0.8 |
| Reviews | 6.3 | 7.5 | +1.2 |
| Coverage | 9.0 | 9.0 | 0 |
| Extractability | 8.3 | 8.3 | 0 |
| Expertise | 8.8 | 8.8 | 0 |
| Writing | 9.2 | 10.0 | +0.8 |
| Freshness | 8.0 | 10.0 | +2.0 |
| SEO | 9.3 | 9.3 | 0 |
| Overall | 76 | 87 | +11 |

Done: Sources links (T2/R8), 1.150 update (T1), disclosure (T4), "Skip it if" (H4), dateModified (F2), Sources wording (W3), method line (E2). Partly: E4. Not done: Q2 FAQs, R5 history, alternatives reasons, A3 depth, S7 links.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
