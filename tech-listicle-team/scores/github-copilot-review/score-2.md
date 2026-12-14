# Article score: GitHub Copilot review 2026

Source: github-copilot-review/index.html (local copy of https://thedevedit.com/github-copilot-review/) · Type: review · Primary query: github copilot review (given) · Scored: 2026-12-14 · Rubric v1 · Cycle 2

## Overall: 86/100 (Strong)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 9.2 | 16.5 | G, H | normal | No source link sits next to a figure (house rule, see below) |
| 2 | Experience and originality | 14 | 6.7 | 9.3 | G | normal | No first-hand evidence (docs-based by design) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | normal | None |
| 4 | Reviews guidance fit | 12 | 6.9 | 8.3 | G | normal | No "what changed" section |
| 5 | Coverage | 10 | 9.0 | 9.0 | S, G | normal | No H2 uses "review" wording |
| 6 | AI extractability | 10 | 8.3 | 8.3 | S, S? | normal | Pricing grid built from divs |
| 7 | Expertise and authorship | 8 | 9.0 | 7.2 | G | normal | Thin admin depth |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, G, O | normal | Pro/Max labelled "per user" |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, S, H | normal | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | normal | None |
| | **Total** | 100 | | **86.1 -> 86** | | | |

## Vetoes
None. V5 signal "GitHub" is GitHub Copilot itself, which is allowed.

## 3 fastest wins
1. Add a "What changed recently" line on AI-credit billing: +1.5 pts (R: how it changed) · S · new H3 after "Integrations"
   Paste-ready: "### What changed recently\nCopilot now bills extra usage in AI credits, where 1 AI credit costs $0.01. Business includes 1,900 credits per user (GitHub plans page, checked 2026-12-14)."
2. Name JetBrains in Integrations and the editors FAQ: +1.17 pts (E4) · S · Integrations line and FAQ "Which editors..."
   Paste-ready (replaces the FAQ answer's first sentence): "The vendor lists agent mode in VS Code, Visual Studio, JetBrains, Eclipse and Xcode."
3. Use query wording in an H2: +1.0 pts (Q1) · S · replace H2 "The review" with "GitHub Copilot review: our verdict"

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | R change | AI-credit billing note (verified above) | new H3 | 1.5 | S |
| 2 | E4 | Add JetBrains (plans page: "Agent mode use in VS Code, Visual Studio, JetBrains, Eclipse, and Xcode") | Integrations, FAQ | 1.17 | S |
| 3 | Q1 | H2 with "GitHub Copilot review" | The review | 1.0 | S |
| 4 | W3 | Pro and Max say "per user per month"; vendor says "$10 per month" and "$100 per month" for individual plans | Pricing, FAQ 2 | 0.5 | S |
| 5 | R alternatives | Add "pick Cursor/Claude Code instead when..." with one doc fact each `[NEEDS SOURCE: vendor doc for each]` | Alternatives | 0.75 | M |
| 6 | A3 | Admin depth: content exclusion, audit logs, policies `[NEEDS SOURCE: Copilot policies docs]` | The review | 0.8 | M |
| 7 | E3 | "Who it's for" backed by first-hand evidence `[NEEDS HUMAN INPUT]` | Who it's for | 1.17 | L |
| 8 | E1 / R evidence | Dated captures of Copilot in use `[NEEDS HUMAN INPUT: screenshots the author takes]` | The review | 2.33 + 1.5 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 (and X5, see T2) | Source link next to each figure | 2026-12-14 rule: Sources sentence + nofollow `src-list`, no inline vendor links | 1.5 |
| X2 | Pricing as a `<table>` with header row | Review template builds pricing from divs | 0.83 |
| E1 | Captures of the product in use | page-structures.md 1.4 (images capture the public page) | 2.33 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 6 | 9 | 8.3 | None major |
| The review | 8 | 8 | 6 | 9 | 7.8 | JetBrains missing |
| Pricing | 9 | 9 | 7 | 9 | 8.5 | "per user" on individual plans |
| Pros and cons | 9 | 8 | 6 | 9 | 8.0 | None major |
| Score breakdown | 8 | 8 | 7 | 9 | 8.0 | No reason per score |
| Alternatives | 5 | 7 | 3 | 8 | 5.8 | One-liners, no when-to-switch |
| FAQs | 9 | 9 | 6 | 8 | 8.0 | Repeats pricing |
| Sources | 8 | 8 | 9 | 9 | 8.5 | None |

## Claims spot-checked
All from https://github.com/features/copilot/plans, fetched 2026-12-14.
| # | Claim (article) | Source says | Status |
|---|---|---|---|
| 1 | Free: 2,000 completions | "limited to 2,000 completions and access to entry level models per month" | Correct |
| 2 | Pro $10 | "$10 per month" | Correct (see W3 on "per user") |
| 3 | Pro+ $39, Opus | "$39 per user / month"; "Access to premium models, including Opus" | Correct |
| 4 | Max $100 | "$100 per month" | Correct |
| 5 | Business $19 | "$19 per user per month" | Correct |
| 6 | Enterprise $39 | "$39 per user per month" | Correct |
| 7 | No SAML SSO / IP indemnity on individual plans | comparison rows (cycle 1 check; rows still present) | Correct |
| 8 | Agent mode on all individual plans | "Agent mode use in VS Code, Visual Studio, JetBrains, Eclipse, and Xcode" | Correct |

Totals: 8 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown.

## Area details
### 1. Trust and accuracy: 9.2/10
T1 Pass (8 Correct) · T2 Partial (5 nofollow primary sources listed; 0 of 20 number blocks linked inline; house rule) · T3 Pass ("No IP indemnity on individual plans.") · T4 Pass ("No sponsored placements or affiliate links on this page.") · T5 Pass · T6 Pass (visible and JSON-LD 2026-12-14; real content changes in the working copy).
### 2. Experience and originality: 6.7/10
E1 Fail (logos and author photo only) · E2 Pass ("six weighted criteria, scored from the vendor's plans page, Copilot docs, policy docs and changelog, checked Dec 14, 2026. All scores are docs-based.") · E3 Partial · E4 Partial ("Not for: teams that need SAML SSO..." added; JetBrains and recent changes missing) · E5 Pass (carried from cycle 1; not rerun) · E6 Pass (own weighted breakdown).
### 3. Helpfulness: 10/10
H1-H6 Pass. H4 now has Business/Enterprise prices and a not-for line.
### 4. Reviews guidance: 6.9/10
Verdict Pass · For/not for Pass · Evidence of use Fail · Pros/cons Pass · Pricing with date Pass · How it changed Fail · Alternatives Partial · Links to resources Pass.
### 5. Coverage: 9.0/10
Q1 Partial (title/H1 yes, 0 H2s) · Q2 Pass (75%) · Q3 Pass · Q4 Pass · Q5 Pass.
### 6. AI extractability: 8.3/10
X1 Pass (735 words in raw HTML) · X2 Partial (div grid) · X3 Pass · X4 Pass · X5 Partial (see T2) · X6 Pass.
### 7. Expertise: 9.0/10
A1 Pass · A2 Pass · A3 Partial · A4 Pass · A5 Pass.
### 8. Writing: 9.2/10
W1 Pass (2 over cap: SSO FAQ 3 sentences, author bio) · W2 Pass · W3 Partial (per user on Pro/Max) · W4 Pass · W5 Pass · W6 Pass.
### 9. Freshness: 10/10. ### 10. On-page SEO: 10/10.

## Sub-questions
(fan-out from keyword memory)
Free yes · Pro price yes · Business/Enterprise yes · Editors partly (no JetBrains) · SSO yes · Models yes · Agent mode yes · Code review partly · vs Cursor partly · IP indemnity/privacy partly · Worth it yes · Usage limits/AI credits no. Score 9/12 = 75%.

## Off-page (not scored)
Not rerun; cycle 1 found no outside mentions, which is neutral under rater guidelines 3.3.5. Rankings and AI citations cannot be measured while noindex.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 6.0 | 9.2 | +3.2 |
| Experience | 5.8 | 6.7 | +0.9 |
| Helpfulness | 9.2 | 10.0 | +0.8 |
| Reviews guidance | 5.0 | 6.9 | +1.9 |
| Coverage | 8.0 | 9.0 | +1.0 |
| AI extractability | 8.3 | 8.3 | 0 |
| Expertise | 9.0 | 9.0 | 0 |
| Writing | 8.3 | 9.2 | +0.9 |
| Freshness | 8.0 | 10.0 | +2.0 |
| SEO | 10.0 | 10.0 | 0 |
| Overall | 59 (capped from 74) | 86 | +27 |

Done: wrong Business con fixed, $19/$39 added, Sources list, not-for line, dateModified, method statement, repetition trimmed. Not done: H2 wording, change history, JetBrains, alternatives depth, admin depth. Inline links replaced by house src-list rule.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
