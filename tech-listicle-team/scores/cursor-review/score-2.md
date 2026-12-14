# Article score: Cursor review 2026

Source: cursor-review/index.html (local copy of https://thedevedit.com/cursor-review/) · Type: review · Primary query: cursor review (given) · Scored: 2026-12-14 · Rubric v1 · Cycle 2

## Overall: 89/100 (Strong)
No veto applies.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until that is removed. robots.txt allows every search and AI crawler; canonical points at itself.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 9.2 | 16.5 | G, H | normal | No source next to each fact (house Sources list instead) |
| 2 | Experience and originality | 14 | 7.5 | 10.5 | G | normal | No first-hand captures (house rule 1.4) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | normal | None |
| 4 | Reviews guidance (review set) | 12 | 8.1 | 9.8 | G | normal | Alternatives are one-liners, no evidence of use |
| 5 | Question coverage | 10 | 10.0 | 10.0 | S, G | normal | Cursor vs Copilot only partly answered |
| 6 | AI extractability | 10 | 8.3 | 8.3 | S, S? | normal | Pricing grid from divs; no citation per fact |
| 7 | Expertise and authorship | 8 | 9.0 | 7.2 | G | normal | Still shallow (835 words) |
| 8 | Writing and house style | 6 | 8.3 | 5.0 | H, G, O | normal | Alternatives punctuation; SSO and Bugbot repeated |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, S, H | normal | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | normal | None |
| | **Total** | 100 | | **89.3 → 89** | | | |

## Vetoes
None.
- V1: no testing claims; "reviewed from official docs and pricing".
- V5 (not applied, as in score-1): "editor, terminal, Slack and GitHub PRs" names GitHub as an integration surface, not as a listed vendor. Still awaiting a house-rule decision.

## 3 fastest wins
1. **Fix the Alternatives sentences (W3):** +0.5 pts · S · Cursor alternatives, replaces the Copilot line
   Paste-ready: "GitHub Copilot: an AI coding assistant for teams already on GitHub, covered in our AI coding assistants list."
   Also make the other two lines "Claude Code: ..." and "Open models: ...", and remove the space before each final period.
2. **Cut repeated points (W4):** +0.5 pts · S · Pros: delete "Bugbot adds PR review on Premium and above." (already in Standout features) and "SSO, SCIM and audit logs for larger teams." (already in Why it scores well and the SSO FAQ). Replace with:
   Paste-ready: "- Security page lists SOC 2 Type II, ISO/IEC 27001:2022 and ISO/IEC 42001:2023."
   Note: this is also in Standout features; if kept here, cut it there.
3. **State the Teams SSO source honestly (T1 risk, H4):** +0 pts now (claim is Unknown, not Wrong), S · FAQ "Does Cursor support SSO?", replaces the second sentence
   Paste-ready: "Grok's pricing page lists SSO and SCIM for Enterprise (grok.com/pricing, checked 2026-12-14). [NEEDS SOURCE: Teams-tab SSO wording, the tab renders by JavaScript]"

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | W3 | Colons and stray spaces in Alternatives | Cursor alternatives | 0.5 | S |
| 2 | W4 | Remove repeated Bugbot and SSO pros | Pros | 0.5 | S |
| 3 | Review: alternatives (R) | Short comparison per alternative: cheapest paid price and key difference [NEEDS SOURCE: Copilot and Claude Code prices, live pages] | Cursor alternatives | 0.75 | M |
| 4 | A3 | Technical depth: how cloud agents run (VMs, repo access), CLI install, team-enforced Privacy Mode [NEEDS SOURCE: docs.grok.com/build] | Cursor review: our verdict | 0.8 | M |
| 5 | E3 | First-hand backing for "Who it's for" [NEEDS HUMAN INPUT: real use only] | Who it's for | 1.2 | L |
| 6 | Review: evidence of use | Real captures of the product in use [NEEDS HUMAN INPUT] | Review | 1.5 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2, X5 | Each fact linked to its primary source in place | User rule 2026-12-14: Sources sentence plus nofollow `src-list`, no inline vendor links. Now names specific pages, so rated Partial not Fail | 1.5 + 0.8 |
| E1 | Own captures of the product in use | `page-structures.md` 1.4 (public page or homepage captures) | 2.3 |
| X2 | Pricing as a real `<table>` | Review template builds the grid from divs | 0.8 |
| V5 | n/a | `excluded-vendors.md` excludes GitHub except Copilot; "GitHub PRs" appears as an integration | veto risk (cap 59) |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 6 | 9 | 8.3 | Rename up front, good |
| Cursor review: our verdict | 9 | 8 | 7 | 8 | 8.0 | Names pages but no in-place links (house rule) |
| Cursor pricing | 9 | 9 | 7 | 9 | 8.5 | Teams honestly "Not listed"; div grid |
| Cursor pros and cons | 8 | 8 | 5 | 6 | 6.8 | Pros repeat earlier lists |
| Cursor score breakdown | 8 | 8 | 6 | 9 | 7.8 | No reason line per score |
| Cursor alternatives | 6 | 6 | 4 | 8 | 6.0 | One-liners, punctuation |
| FAQs about Cursor | 9 | 9 | 7 | 9 | 8.5 | Teams SSO unverified |
| Sources | 7 | 7 | 8 | 8 | 7.5 | Author bio sits inside it |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free $0 to Ultra $200 a month | "Free $ 0 Plus $ 8 Premium $ 30 Super $ 100 Ultra $ 200" | https://grok.com/pricing | Correct |
| 2 | Premium 4x, Super 15x, Ultra 50x Plus usage | "Usage Limited Basic 4x Plus 15x Plus 50x Plus" | grok.com/pricing | Correct |
| 3 | Third-party models billed separately | "Third-party models in Grok Build are billed separately" | grok.com/pricing | Correct |
| 4 | Cloud agents on Premium and up | "Cloud agents & automations Not included Not included Included" | grok.com/pricing | Correct |
| 5 | Usage refreshes weekly; top-offs | "Your allowance refreshes weekly"; "keep going with top-ups" | grok.com/pricing | Correct |
| 6 | Enterprise SSO and SCIM | "SSO & SCIM Bring your identity provider." | grok.com/pricing | Correct |
| 7 | Teams: SAML/OIDC SSO | Teams tab not in raw HTML | grok.com/pricing | Unknown |
| 8 | SOC 2 Type II, ISO 27001:2022, ISO 42001:2023 | "42001:2023 certifications, along with a SOC 2 Type II attestation" | https://cursor.com/security | Correct |
| 9 | Privacy mode: no training | "When enabled, we will not train on your data." | cursor.com/security | Correct |
| 10 | Bugbot $1.00 to $1.50 per review; runs on new PRs | "The average review costs $1.00–$1.50"; "runs AI code review in the background on new PRs" | https://cursor.com/bugbot | Correct |

Totals: 9 Correct / 0 Wrong / 0 Outdated / 0 Unsupported / 1 Unknown.

## Area details
### 1. Trust and accuracy: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 9 Correct, 1 Unknown; rename now covered ("Cursor is now sold as Grok Build", What changed) | G |
| T2 | Partial | Sources list names 6 pages (nofollow); 0 of 21 number blocks cite in place. House method, see decisions | G, H |
| T3 | Pass | "Plans mix in unrelated X and Grok perks." (Cons) | G |
| T4 | Pass | "No sponsored placements or affiliate links on this page." (house disclosure) | G, H |
| T5 | Pass | No superlatives | G |
| T6 | Pass | Updated 2026-12-14 = JSON-LD; real content changes (rename, FAQs, Teams row) | G |

### 2. Experience and originality: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Only logos and author photo | G |
| E2 | Pass | "official pricing page, security page, Bugbot product page, docs and changelog, checked on 2026-12-14. Scores are docs-based" | G |
| E3 | Partial | Doc-backed "Not for" reason, no first-hand evidence | G |
| E4 | Pass | What changed, "Not for" line, third-party billing trade-off | G |
| E5 | Pass | Carried from score-1 (no match); not re-run | G |
| E6 | Pass | Own weighted score breakdown | G |

### 3. Helpfulness and intent: 10.0/10
H1 Pass ("Cursor review 2026"), H2 Pass (verdict in intro), H3 Pass (86 words), H4 Pass (prices, not-for, limits, Teams honestly "Not listed"), H5 Pass, H6 Pass.

### 4. Reviews guidance (review): 8.1/10
| Item | Rating | Evidence |
|---|---|---|
| Verdict up front | Pass | "a strong agent-first editor for teams" |
| For and not for | Pass | "Not for: developers who only want Claude or OpenAI models" |
| Evidence of use | Fail | Docs-based |
| Pros and cons | Pass | 3 pros, 4 cons |
| Pricing with date | Pass | "checked on 2026-12-14" |
| How it changed | Pass | What changed H3 |
| Compared with alternatives | Partial | One-liners, now linked |
| Links to resources | Pass | Sources list of 6 vendor pages |

### 5. Question coverage: 10.0/10
Q1 Pass (5 H2s use "Cursor"), Q2 Pass (11/12 = 92%), Q3 Pass, Q4 Pass, Q5 Pass.

### 6. AI extractability: 8.3/10
X1 Pass (835 words raw), X2 Partial (divs), X3 Pass, X4 Pass, X5 Partial (no in-place citations), X6 Pass.

### 7. Expertise and authorship: 9.0/10
A1 Pass, A2 Pass (/authors/sameer-misger/), A3 Partial (3 min read), A4 Pass (modest bio), A5 Pass.

### 8. Writing and house style: 8.3/10
W1 Pass (2 over cap), W2 Pass, W3 Partial ("GitHub Copilot an AI coding assistant ... list ."), W4 Partial (SSO in 4 places, Bugbot in Pros and features), W5 Pass, W6 Pass.

### 9. Freshness: 10.0/10
F1 to F5 Pass (dateModified 2026-12-14 now present, prices checked same day).

### 10. On-page SEO: 10.0/10
S1 to S7 Pass (S7 now links /claude-code-review/ and two lists).

## Sub-questions
Fan-out from keyword memory (12, unchanged). Answered 1 each except Cursor vs GitHub Copilot (0.5) and Cursor alternatives (0.5). Bugbot cost, SOC 2 and rename are now answered (Standout features, What changed).

## Off-page (not scored)
Reputation searches not re-run (score-1: nothing found, neutral under 3.3.5). Rankings and AI citations cannot be measured while `noindex`. Ahrefs not called.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 7.0 | 9.2 | +2.2 |
| Experience | 5.8 | 7.5 | +1.7 |
| Helpfulness | 9.2 | 10.0 | +0.8 |
| Reviews guidance | 5.6 | 8.1 | +2.5 |
| Coverage | 8.0 | 10.0 | +2.0 |
| Extractability | 8.3 | 8.3 | 0 |
| Expertise | 9.0 | 9.0 | 0 |
| Writing | 9.2 | 8.3 | -0.9 |
| Freshness | 8.0 | 10.0 | +2.0 |
| SEO | 9.3 | 10.0 | +0.7 |
| Overall | 76 | 89 | +13 |

Done: rename note, Not-for line, Cursor in H2s, dateModified, Claude Code link, Teams price handled, SOC 2 and Bugbot cost, named sources. Partly: Alternatives (links, no comparison), W4 (Pros bullet cut, other repeats remain). Not done: A3 depth, captures.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
