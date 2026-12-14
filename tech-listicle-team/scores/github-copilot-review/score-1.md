# Article score: GitHub Copilot review 2026

Source: https://thedevedit.com/github-copilot-review/ · Type: review · Primary query: github copilot review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 59/100 (Needs work)
Capped from 74 by V2.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 6.0 | 10.8 | G | normal | Wrong Business-price claim; no outbound source links |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | normal | No first-hand evidence (docs-based by design) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | normal | No "not for" and no Business/Enterprise prices |
| 4 | Reviews guidance fit | 12 | 5.0 | 6.0 | G | normal | No resource links, no change history |
| 5 | Coverage | 10 | 8.0 | 8.0 | S, G | normal | Sub-questions 67% answered |
| 6 | AI extractability | 10 | 8.3 | 8.3 | S, S? | normal | Pricing grid is divs, not a table |
| 7 | Expertise and authorship | 8 | 9.0 | 7.2 | G | normal | Thin depth for IT/security buyers |
| 8 | Writing and house style | 6 | 8.3 | 5.0 | H, G, O | normal | Pro $10 fact repeated 4 times |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | normal | No JSON-LD dateModified |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | normal | None |
| | **Total** | 100 | | **73.5 -> 74 (capped 59)** | | | |

## Vetoes
- **V2 Wrong buyer fact.** Cons: "Business plan prices are not shown in page text." The live plans page shows Business "$19 per user / month" and Enterprise "$39 per user / month" in its rendered HTML (https://github.com/features/copilot/plans). An absence claim about a price, so it counts.

## 3 fastest wins
1. Replace the wrong con and fill the Business/Enterprise pricing row: +3.6 pts (T1) + 15 cap lift · S · Cons list (4th bullet) and Pricing row "Business and Enterprise"
   Paste-ready con: "Business ($19) and Enterprise ($39) are billed per user, so team costs scale with seats."
   Paste-ready pricing row: "Business $19 per user per month · Enterprise $39 per user per month (GitHub plans page, checked 2026-12-11)."
2. Link the plans page inline where facts sit: +3.6 pts (T2) · S · Pricing note, the SSO FAQ, the free-plan FAQ
   Paste-ready (replaces "Prices checked on the vendor's plans page on Nov 15, 2026."): "Prices checked on [GitHub's Copilot plans page](https://github.com/features/copilot/plans) on Dec 11, 2026."
3. List real source URLs under Sources: +1.5 pts (R: links to resources) · S · replaces "We built this page from each vendor's official pricing pages, checked on the date in the byline."
   Paste-ready: "We built this review from [GitHub Copilot plans](https://github.com/features/copilot/plans) and [Copilot plan docs](https://docs.github.com/en/copilot/get-started/plans), checked Dec 11, 2026."

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 | Fix wrong Business-price con, add $19/$39 | Cons, Pricing | 3.6 (+15) | S |
| 2 | T2 | Inline links to plans page and docs | Pricing, FAQs, Pros/Cons | 3.6 | S |
| 3 | R links | Real URLs in Sources | Sources | 1.5 | S |
| 4 | H4 | Add a "Who it's not for" line, e.g. "Teams that need SAML SSO or IP indemnity must buy Business or Enterprise." | Who it's for | 1.17 | S |
| 5 | Q1 | Use query wording in an H2, e.g. "GitHub Copilot review: verdict" for "The review" | H2 | 1.0 | S |
| 6 | F2 | Add `dateModified` to the Article JSON-LD matching the visible date | head JSON-LD | 0.8 | S |
| 7 | R who-for | Same "not for" line also clears R (count once with H4; see H4) | Who it's for | 0.75 | S |
| 8 | W3 | "each vendor's official pricing pages" is wrong for a single-vendor review; Pro is "$10 per month", not per user | Sources, Pricing | 0.5 | S |
| 9 | W4 | Drop one of the four "$10, unlimited completions" repeats (Pros bullet 2 or FAQ 2) | Pros / FAQ | 0.5 | S |
| 10 | E2 | State check dates, sources and that scores are docs-based in "How we score" | Score breakdown | 1.17 | S |
| 11 | R change | Add "What changed recently": AI-credit billing (1 credit = $0.01), Max plan, Copilot Fusion `[NEEDS SOURCE: changelog dates]` | new H3 | 1.5 | M |
| 12 | Q2 | Answer usage/AI-credit limits and data/training policy `[NEEDS SOURCE: Copilot trust/privacy docs]` | Pricing, FAQ | 1.0 | M |
| 13 | E4 | Mention JetBrains, Eclipse, Xcode support (plans page lists "Agent mode use in VS Code, Visual Studio, JetBrains, Eclipse, and Xcode") and trade-offs | Who it's for, Integrations | 1.17 | M |
| 14 | R alternatives | Short "pick Cursor/Claude Code instead when..." with a doc fact each | Alternatives | 0.75 | M |
| 15 | A3 | Add admin depth: content exclusion, audit logs, policy controls `[NEEDS SOURCE]` | The review | 0.8 | M |
| 16 | E1 / R evidence | Real dated captures of Copilot in use `[NEEDS HUMAN INPUT: screenshots the author takes]` | The review | 2.33 + 1.5 | L |
| 17 | E3 | "Who it's for" backed by first-hand evidence `[NEEDS HUMAN INPUT]` | Who it's for | 1.17 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| X2 | Pricing as a real `<table>` with header row | Review template builds the pricing grid from divs | 0.83 |
| E1 | Captures of the product in use | page-structures.md 1.4 (images capture public product page / homepage) | 2.33 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 3 | 9 | 7.5 | Verdict has no source link |
| The review | 7 | 8 | 2 | 8 | 6.3 | Editor list incomplete (no JetBrains) |
| Pricing | 8 | 8 | 5 | 9 | 7.5 | Business/Enterprise prices missing |
| Pros and cons | 8 | 7 | 2 | 8 | 6.3 | One con is wrong |
| Score breakdown | 7 | 7 | 3 | 8 | 6.3 | No reason per score |
| Alternatives | 5 | 7 | 1 | 8 | 5.3 | One-liners, no when-to-switch |
| FAQs | 9 | 9 | 3 | 7 | 7.0 | Repeats Pricing |
| Sources | 3 | 5 | 1 | 6 | 3.8 | No URLs listed |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free: 2,000 completions, Haiku 4.5, GPT-5 mini | "2,000 completions per month"; "Access to Haiku 4.5, GPT-5 mini, and more" | github.com/features/copilot/plans | Correct |
| 2 | Pro $10/month | "$10 per month" | same | Correct (page says per month, not per user) |
| 3 | Pro includes Claude Code and Codex agents | "Access to 3rd party agents (Claude Code and Codex)" | same | Correct |
| 4 | Pro+ $39, premium models incl. Opus | "$39 per user / month"; "premium models, like Opus and GPT 5.5" | same | Correct |
| 5 | Max $100, priority access | "$100 per month"; "Priority access to new models and features" | same | Correct |
| 6 | Agent mode on every individual plan incl. Free | Agent mode row: Free Enabled ... Max Enabled | same | Correct |
| 7 | No SAML SSO on individual plans | SAML SSO: Free/Pro/Pro+/Max Disabled, Business/Enterprise Enabled | same | Correct |
| 8 | No IP indemnity on individual plans | IP indemnity: individual Disabled, Business/Enterprise Enabled | same | Correct |
| 9 | Third-party agent delegation needs Pro+ or Max | "Delegate tasks to third-party agents": Free/Pro Disabled, Pro+/Max Enabled | same | Correct |
| 10 | "Business plan prices are not shown in page text" | Business "$19 per user / month"; Enterprise "$39 per user per month" | same | **Wrong** (V2) |

## Area details
### 1. Trust and accuracy: 6.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Fail | Claim 10 Wrong buyer fact | G |
| T2 | Fail | signals: external links 0; 17 number blocks, 0 sourced | G |
| T3 | Pass | Cons: "No SAML SSO on individual plans." real limits (wrong con counted in T1) | G |
| T4 | N/A | No affiliate or sponsored links; no paid placement | G,H |
| T5 | Pass | No superlatives found | G |
| T6 | Pass | Visible 2026-11-15, 26 days old; JSON-LD gap counted at F2 | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Only logos and author photo; "reviewed from official docs and pricing" | G |
| E2 | Partial | "six weighted criteria, each scored from vendor documentation" - no sources list/dates | G |
| E3 | Partial | "Who it's for" gives a reason, no cited fact | G |
| E4 | Partial | SSO/indemnity trade-offs; omits JetBrains/Eclipse/Xcode, no not-for | G |
| E5 | Pass | Exact-phrase search on the intro verdict: no match elsewhere (1 of 2 tests run) | G |
| E6 | Pass | Own weighted score breakdown against stated criteria | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "GitHub Copilot review 2026" | G |
| H2 | Pass | Verdict in intro at ~10% | S |
| H3 | Pass | 72 words before first H2, verdict included | O |
| H4 | Partial | Business: "See vendor pricing page"; no not-for | G |
| H5 | Pass | Verdict, score, pros/cons | G |
| H6 | Pass | Submission CTA only after Sources | G |

### 4. Reviews guidance (review set): 5.0/10
| Item | Rating | Evidence |
|---|---|---|
| Verdict up front | Pass | "a low-cost coding assistant whose paid tiers add wide model choice" |
| For / not for | Partial | Only "Who it's for" |
| Evidence of use | Fail | Docs only |
| Pros and cons | Pass | 4 + 4 |
| Pricing with date | Pass | "Prices checked ... on Nov 15, 2026" |
| How it changed | Fail | None |
| Alternatives comparison | Partial | Two one-liners |
| Links to resources | Fail | 0 external links |

### 5. Coverage: 8.0/10
Q1 Partial (title/H1 yes, 0 H2s) · Q2 Partial (67%) · Q3 Pass (FAQ headings) · Q4 Pass · Q5 Pass.

### 6. AI extractability: 8.3/10
X1 Pass (663 words in raw HTML) · X2 Partial (div grid; house decision) · X3 Pass (no pronoun openers) · X4 Pass ("GitHub Copilot is an AI coding assistant...") · X5 Partial (specifics present, citations missing: see T2) · X6 Pass (no hype words).

### 7. Expertise and authorship: 9.0/10
A1 Pass (Sameer Misger) · A2 Pass (/authors/sameer-misger/ exists; "Java developer since 2012") · A3 Partial (no content exclusion, audit, policy depth) · A4 Pass (modest bio) · A5 Pass.

### 8. Writing and house style: 8.3/10
W1 Pass (2 over cap) · W2 Pass · W3 Partial ("each vendor's official pricing pages" in a single-vendor review) · W4 Partial (Pro $10/unlimited repeated 4x) · W5 Pass · W6 Pass.

### 9. Freshness: 8.0/10
F1 Pass · F2 Fail (no dateModified in JSON-LD) · F3 Pass (26 days) · F4 Pass · F5 Pass.

### 10. On-page SEO: 10/10
S1-S7 Pass (JSON-LD date gap counted at F2; decorative logos have empty alt).

## Sub-questions
(inferred, plus search: results were dominated by Copilot code review docs and G2 reviews)
| Sub-question | Answered? | Where |
|---|---|---|
| Is GitHub Copilot free / free limits? | Yes | FAQ |
| How much is Pro? | Yes | Pricing, FAQ |
| Business / Enterprise price? | No (wrongly said not shown) | Pricing |
| Which editors/IDEs? | Partly | FAQ (no JetBrains) |
| SSO and admin controls? | Yes | FAQ, Cons |
| Which models? | Yes | Pricing |
| Agent mode / cloud agents? | Yes | Standout features |
| Does it do code review? (search) | Partly | Standout features |
| Copilot vs Cursor? | Partly | Alternatives |
| IP indemnity and data privacy? | Partly | Cons |
| Is it worth it? | Yes | Intro verdict |
| Usage limits / AI-credit billing? | No | - |

## Off-page (not scored)
- `"thedevedit" -site:thedevedit.com`: no mentions found. Per rater guidelines 3.3.5, no reputation info for a small site is neutral. Author+site search not run.
- Rankings and AI citations cannot be measured while the page is noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
