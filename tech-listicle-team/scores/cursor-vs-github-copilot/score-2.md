# Article score: Cursor vs GitHub Copilot 2026

Source: cursor-vs-github-copilot/index.html · Type: compare · Primary query: cursor vs github copilot (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 2

## Overall: 83/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed (robots.txt allows every listed crawler).

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G x5, G/H | normal | Still no external source links (0 of 15 number blocks cited) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G x6 | normal | No first-hand captures (by design) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, G/O, G, G, G | normal | No "not for" lines |
| 4 | Reviews guidance (compare) | 12 | 8.3 | 10.0 | G x6 | normal | No "pick neither" case |
| 5 | Coverage | 10 | 9.0 | 9.0 | S, S, S, G, S | normal | Editors, models, benchmarks only partly answered |
| 6 | AI extraction | 10 | 9.2 | 9.2 | S x5, S? | normal | Comparison built from divs |
| 7 | Expertise and authorship | 8 | 9.0 | 7.2 | G x5 | normal | Thin depth (842 words) |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, H, G, H, H, O | normal | "Winner Tie ," spacing; FAQ says "as of November 2026" |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, G, S, H, G | normal | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G/O, G x6 | normal | None |
| | **Total** | 100 | | **83.4 -> 83** | | | |

## Vetoes
None. Signals: "Testing claims: none". The "GitHub" excluded-vendor flag is the allowed GitHub Copilot vendor, so V5 does not apply. No commercial links (rel=sponsored 0, no affiliate URLs), so V3 does not apply.

## 3 fastest wins
1. Add a "pick neither" case (compare item 6): +2.0 pts · S · "Who should choose which", new H3 after "Choose GitHub Copilot if"
   Paste-ready: "### Choose neither if\nyou need the assistant to run fully on your own servers. [NEEDS SOURCE: each vendor's self-hosting or on-premises deployment docs, or another verified deal-breaker]"
2. Add "Skip it if" lines (H4): +1.17 pts · S · "Who should choose which", after each "Choose ... if" line
   Paste-ready (Cursor): "Skip Cursor if your team needs SAML SSO on a seat under $30 a month."
   Paste-ready (Copilot): "Skip GitHub Copilot if you want cloud agents in isolated VMs with full development environments."
3. Fix stray spacing and the old date (W3): +0.5 pts · S · Feature by feature verdicts and FAQ "Which is cheaper for teams?"
   Paste-ready: "Winner: Tie, as both suggest code as you type." (same pattern for the other four verdicts) and replace "as of November 2026" with "as of 2026-12-17".

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | Compare 6 | Add "Choose neither if" with a sourced deal-breaker | Who should choose which | 2.0 | S |
| 2 | H4 | One "Skip it if" line per tool | Who should choose which | 1.17 | S |
| 3 | W3 | "Winner Tie ," spacing; FAQ "as of November 2026" contradicts "Prices checked 2026-12-17" | Feature by feature; FAQ | 0.5 | S |
| 4 | T2 | Link each vendor page used (grok.com/pricing, cursor.com/docs/account/teams/pricing, cursor.com/security, cursor.com/docs/bugbot, docs.github.com/en/copilot/get-started/plans, github.com/features/copilot/plans) inline or in Sources | Whole page; Sources | 3.0 | M |
| 5 | E2 | Expand Sources into a short method: criteria (agents, review, SSO, privacy, price), sources, check date, docs-based | Sources | 1.17 | M |
| 6 | E4 | Explain that cursor.com/pricing now redirects to grok.com/pricing and plans are sold under "Grok Build" [NEEDS SOURCE: announcement with date] | Overview, Cursor | 1.17 | M |
| 7 | Q2 | Sourced line on supported editors and models per plan | Overview or At a glance | 1.0 | M |
| 8 | A3 | Add depth on Copilot AI credit pools per plan vs Cursor usage pools | Pricing | 0.8 | M |
| 9 | E3 | First-hand evidence behind each winner | Feature by feature | 1.17 | L [NEEDS HUMAN INPUT] |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Own captures of each product in use | page-structures.md 1.4: images capture the public product page | 2.33 |
| X2 | Comparison as a real `<table>` | Template builds comparison grids from divs | 0.83 |
| T4 | A visible line on commercial relationships | Banned policy phrases; page has no commercial links | 1.5 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro / verdict | 9 | 8 | 4 | 9 | 7.5 | No source link |
| At a glance | 9 | 9 | 3 | 9 | 7.5 | Div grid, no citations |
| Overview | 6 | 8 | 6 | 6 | 6.5 | Tagline quotes; no Grok Build context |
| Feature by feature | 9 | 8 | 6 | 8 | 7.8 | Quotes not linked |
| Pricing | 9 | 9 | 6 | 9 | 8.3 | Opening quote not found on live page |
| Strengths and weaknesses | 9 | 8 | 4 | 8 | 7.3 | No links behind cons |
| Who should choose which | 8 | 6 | 3 | 9 | 6.5 | No "neither", no "skip if" |
| FAQs | 9 | 7 | 4 | 8 | 7.0 | "It depends" opener; stale "November" |
| Sources | 5 | 7 | 2 | 8 | 5.5 | No links, no criteria |

## Claims spot-checked
Claims 2, 4, 6 to 10 were verified against live pages earlier today in cycle 1 (2026-12-17) and the text is unchanged; claims 1, 3, 5 re-fetched this run.
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Cursor Plus $8, Premium $30 | "$8 /month" ... "$30 /month" | https://grok.com/pricing | Correct |
| 2 | Cursor Teams $30+ per user, SAML/OIDC SSO | "each seat is Premium ($30/user/mo)"; "SAML/OIDC SSO" | https://cursor.com/docs/account/teams/pricing | Correct |
| 3 | "Third-party models in Grok Build are billed separately" (new) | "Third-party models in Grok Build are billed separately" | https://grok.com/pricing | Correct |
| 3b | Quote "Third Party model usage in Cursor is not included in the monthly prices shown..." | Not found in fetched pricing page | https://grok.com/pricing | Unsupported (meaning matches claim 3) |
| 4 | SOC 2 Type II attestation | "along with a SOC 2 Type II attestation" | https://cursor.com/security | Correct |
| 5 | Privacy Mode enabled by default for teams | Teams docs: "Team-wide privacy mode enforcement"; "by default" not in raw HTML (JS-rendered) | cursor.com/docs/account/teams/pricing; cursor.com/security | Unknown |
| 6 | Bugbot reviews PRs, Premium and up | "Bugbot reviews pull requests and identifies bugs" | https://cursor.com/docs/bugbot | Correct |
| 7 | Copilot Pro $10, Pro+ $39, Max $100 | "Copilot Pro $10 USD per month" | https://docs.github.com/en/copilot/get-started/plans | Correct |
| 8 | Business $19, Enterprise $39 | "Copilot Business $19 USD per granted seat per month" | same | Correct |
| 9 | No SAML SSO on individual plans | "SAML SSO authentication Free plan Not included" | https://github.com/features/copilot/plans | Correct |
| 10 | Code review not on Copilot Free (new con) | Code review "Free plan Not included" | same | Correct |

Totals: 8 Correct / 0 Wrong / 0 Outdated / 1 Unsupported / 1 Unknown.

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | No Wrong or Outdated; Plus "Grok-only" claim removed | G |
| T2 | Fail | signals: "Links: 6 (internal 6, external 0)"; "Blocks with numbers: 15, with a citation: 0" | G |
| T3 | Pass | Copilot con now "Code review not included on Copilot Free" | G |
| T4 | Partial | "Disclosure text: none found"; no commercial links | G/H |
| T5 | Pass | No superlatives | G |
| T6 | Pass | Updated DEC 17, 2026 = dateModified; diff shows real changes (pricing note, cons, verdict reasons) | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Logos and public captures only (house rule) | G |
| E2 | Partial | "reviewed from official docs and pricing"; no criteria | G |
| E3 | Partial | "Winner Cursor , for full VM environments." doc fact only | G |
| E4 | Partial | Trade-offs present; Grok Build move unexplained | G |
| E5 | Pass | Cycle 1 paraphrase test found no copy; text unchanged | G |
| E6 | Pass | Pricing aligned by tier (Entry/Mid/High use/Team/Enterprise) | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "Cursor vs GitHub Copilot 2026" | G |
| H2 | Pass | Verdict in intro before "At a glance" @12% | S |
| H3 | Pass | 96 words before first H2 | G/O |
| H4 | Partial | No "not for" lines | G |
| H5 | Pass | Winner per feature and use case | G |
| H6 | Pass | No ad slots | G |

### 4. Reviews guidance (compare): 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Winner by use case up front | Pass | "Pick Cursor if you want an agent-first editor..." | G |
| Criteria side by side | Pass | At a glance, 9 rows | G |
| Winner per criterion with reason | Pass | "Winner Tie , as both keep SAML SSO to team plans." | G |
| Cons for both | Pass | 3 cons each | G |
| Pricing at equivalent tier | Pass | Tier grid | G |
| When to pick neither | Fail | Not present | G |

### 5. Coverage: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Title, H1, FAQ H2 | S |
| Q2 | Partial | 8 of 12 = 67% | S |
| Q3 | Pass | Under H3s, grids, FAQ | S |
| Q4 | Pass | On intent | G |
| Q5 | Pass | /cursor-vs-github-copilot/ | S |

### 6. AI extraction: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 842 words in raw HTML | S |
| X2 | Partial | "comparison built from divs" | S |
| X3 | Pass | Headings name tools | S |
| X4 | Pass | "GitHub Copilot is an AI assistant..." | S |
| X5 | Pass | Prices and limits per section; citations counted at T2 | S? |
| X6 | Pass | Hype words: none | S |

### 7. Expertise and authorship: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Sameer Misger Updated DEC 17, 2026" | G |
| A2 | Pass | /authors/sameer-misger/ exists | G |
| A3 | Partial | Correct terms, shallow depth | G |
| A4 | Pass | Modest bio | G |
| A5 | Pass | Fits site | G |

### 8. Writing and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 1 over cap (author bio) | H |
| W2 | Pass | 0 em dashes, no banned words | H |
| W3 | Partial | "Winner Tie , as"; FAQ "as of November 2026" vs "Prices checked 2026-12-17" | G |
| W4 | Pass | No repeats | H |
| W5 | Pass | Compare layout | H |
| W6 | Pass | 0 invisible chars | O |

### 9. Freshness and dates: 10/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 | Pass | "Updated DEC 17, 2026" | G |
| F2 | Pass | dateModified 2026-12-17 matches | G |
| F3 | Pass | 0 days | S |
| F4 | Pass | "Prices checked 2026-12-17." | H |
| F5 | Pass | 2026 | G |

### 10. On-page SEO and schema: 10/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 | Pass | 42 chars | G/O |
| S2 | Pass | 154 chars | G |
| S3 | Pass | One H1, no skips | G |
| S4 | Pass | Self-canonical | G |
| S5 | Pass | Article, Person, FAQPage parse; dates match | G |
| S6 | Pass | Empty alt on logos only | G |
| S7 | Pass | Links to both reviews and the hub | G |

## Sub-questions
Source: keyword-memory Fan-out (unchanged from cycle 1).
| Sub-question | Answered? | Where |
|---|---|---|
| Cost | 1 | Pricing |
| Free plan | 1 | FAQ |
| Cheaper for teams | 1 | FAQ |
| SSO and admin | 1 | Admin and SSO |
| Privacy and compliance | 0.5 | Cursor only |
| Editors supported | 0.5 | At a glance row |
| Agent mode / multi-file | 0.5 | Cloud agents |
| PR review | 1 | FAQ |
| Models | 0.5 | Third-party billing note |
| Alternatives | 0.5 | Hub link |
| Benchmarks | 0 | Not covered |
| Better overall | 1 | Intro, FAQ |

## Off-page (not scored)
- Reputation: cycle 1 (same day) found nothing outside the domain; rater guidelines 3.3.5 treat that as neutral. Not re-run.
- Rankings and AI citations cannot be measured while noindex. Ahrefs not called.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust and accuracy | 5.8 | 7.5 | +1.7 |
| Experience | 5.8 | 5.8 | 0 |
| Helpfulness | 9.2 | 9.2 | 0 |
| Reviews guidance | 7.5 | 8.3 | +0.8 |
| Coverage | 9.0 | 9.0 | 0 |
| AI extraction | 9.2 | 9.2 | 0 |
| Expertise | 9.0 | 9.0 | 0 |
| Writing | 9.2 | 9.2 | 0 |
| Freshness | 7.0 | 10.0 | +3.0 |
| SEO and schema | 10.0 | 10.0 | 0 |
| **Overall** | 78 | 83 | +5 |

Done: Plus model claim (T1), Copilot con (T3), tie reasons (compare 3), dateModified (F2), exact price check date (F4). Partly done: W3 (capital "Pick" fixed; spacing remains). Not done: pick neither, "skip if" lines, source links (T2), method (E2), Grok Build note (E4), editors/models (Q2), depth (A3).

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
