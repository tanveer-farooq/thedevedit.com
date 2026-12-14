# Article score: Warp Review 2026: Terminal, AI Agents, Pricing and Verdict

Source: https://thedevedit.com/warp-review/ · Type: review · Primary query: warp review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 80/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. The house `noindex` is on the page, so no search engine or AI answer engine can show or cite it until that tag is removed. robots.txt allows every crawler, HTTP 200, the canonical matches the page, and 808 words of main text are in the raw HTML.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G,G,G,G/H,G,G | normal | No links to sources in the body (0 external links) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G x6 | normal | No first-hand captures (blocked by house rule 1.4) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G,S,G/O,G,G,G | normal | Prices for alternatives missing, so the reader can't compare |
| 4 | Reviews guidance (review) | 12 | 6.4 | 7.7 | G x7 | normal | Doesn't cover how Warp changed (new Start/Scale "factory" plans) |
| 5 | Sub-question coverage | 10 | 10.0 | 10.0 | S,S,S,G,S | normal | None |
| 6 | AI extractability | 10 | 8.3 | 8.3 | S x5, S? | normal | Grid built from divs; facts have no inline citation |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G x4 (A4 Unknown) | normal | Score breakdown is too terse to read as expert |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H,H,G,H,H,O | normal | Sentence fragments in the score breakdown |
| 9 | Freshness | 4 | 9.0 | 3.6 | G,G,S,H,G | normal | "Prices checked" gives only a month |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G x7 | normal | Few internal links to hubs |
| | **Total** | 100 | | **80.4 → 80** | | | |

## Vetoes
None. No testing claims (signals: "Testing claims: none"), no wrong buyer facts, no affiliate or sponsored links, the title matches the page, no excluded vendors, and the author page exists.

## 3 fastest wins
1. R2 "who it's not for": +0.86 pts · S · The review > "Who it's for", after its only sentence.
   Paste-ready: "Not for Windows users who rely on Command Prompt, since the shells docs say cmd.exe "is not currently supported." Skip it too if you want a paid plan under $15 a month."
   (Source: docs.warp.dev Supported Shells; warp.dev/pricing, both checked 2026-12-11.)
2. W3 fix the fragments in Score breakdown: +0.5 pts · S · Score breakdown > Terminal capability / Free and entry access / Pricing clarity / Privacy and security, the first fragment of each.
   Paste-ready (Terminal capability): "We check six terminal elements and subtract 1 for each one missing, with a floor of 5." (Pricing clarity): "The score starts at 10 and loses 1 for each unpublished price." (Privacy and security): "The score starts at 10 and loses 1 for each missing control."
3. F4 exact prices-checked date: +0.4 pts · S · Pricing, replace "Prices as of December 2026 from the pricing page," with:
   Paste-ready: "Prices checked [NEEDS HUMAN INPUT: exact check date, e.g. 2026-12-07] on warp.dev/pricing."

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T2 | Link each quoted doc to its URL: Blocks, panes, settings, shells, install, SSO, security, pricing pages. The text names them but no links point to them | Every "per the ... docs" mention; Sources section should list URLs | +3.0 | M |
| 2 | R2 | Add a "Not for" line (paste above) | Who it's for | +0.86 | S |
| 3 | W3 | Rewrite rubric fragments as full sentences | Score breakdown | +0.5 | S |
| 4 | F4 | Exact prices-checked date | Pricing | +0.4 | S |
| 5 | R5 | Add a "What changed" line: the pricing page now also sells Start ($0 + usage, up to 10 seats) and Scale ($250/month per team + usage, up to 50 seats) for "software factory" workflows | New H3 under The review or after Pricing | +1.71 | M |
| 6 | E4 | Add trade-offs: account needed for AI features, pay-as-you-go add-on has no rate, Free caps 30 cloud conversations (warp.dev/pricing, 2026-12-11) | Cons / The review | +1.17 | M |
| 7 | E3 | Back the "Best for" (sidebar: "Developers pairing a terminal with agents") with a cited doc fact in the body | The review > Why it scores well | +1.17 | S |
| 8 | H4 | Give each alternative its price and one difference vs Warp | Alternatives | +1.17 | M |
| 9 | R7 | Same fix as H4 makes the alternatives comparison count (see H4) | Alternatives | +0.86 | (with #8) |
| 10 | R8 | Make links to resources visible in text (docs, pricing, download) | Sources | +0.86 | (with #1) |
| 11 | X5 | Inline citations on numeric facts (21 number blocks, 0 sourced) | Pricing, FAQs | +0.83 | (with #1) |
| 12 | A3 | Explain what the "six elements" are | Terminal capability | +1.0 | S |
| 13 | S7 | Link to the terminal or developer-tools hub and related reviews | The review, Alternatives | +0.29 | S |
| 14 | Pricing clarity | State which figure is monthly and which annual: the page lists $20 first under "Monthly", then $18; the comparison table shows "Build $20/mo". [NEEDS SOURCE: confirm $18 = annual billing] | Pricing, FAQ "How much does Warp cost?" | (accuracy polish, 0 pts) | S |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | The publisher's own captures of Warp in use | page-structures.md 1.4 (review images capture the public product page) and the docs-based method | 2.33 |
| T4 | A visible disclosure, with a line saying sponsors never change the score | Banned policy phrases (no pay-for-rank, commission or hands-on disclaimers) | 1.5 |
| E2 | How many sources and pages were checked, and on what dates | page-structures.md review layout publishes only the rubric line | 1.17 |
| X2 | Score breakdown and pricing as a real `<table>` | Review template builds its grids from divs | 0.83 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 5 | 9 | 8.0 | Verdict is clear; no source link |
| The review | 8 | 8 | 6 | 9 | 7.8 | Docs named but not linked; no "not for" |
| Pricing | 8 | 8 | 6 | 8 | 7.5 | Hedged Monthly/Annual wording |
| Pros and cons | 8 | 9 | 4 | 8 | 7.3 | Cons have no sources |
| Score breakdown | 7 | 5 | 5 | 7 | 6.0 | Fragments like "from 10, minus 1 each." |
| Alternatives | 6 | 7 | 5 | 8 | 6.5 | No price or contrast with Warp |
| FAQs about Warp | 9 | 9 | 7 | 9 | 8.5 | Good; quotes need links |
| Sources | 4 | 6 | 2 | 6 | 4.5 | Lists no URLs; says "each vendor" on a one-vendor page |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free $0 "Includes core terminal features" | "$0 /month Download Now Includes core terminal features" | https://www.warp.dev/pricing | Correct |
| 2 | Build $20 or $18/month, $20 agent usage | "$20 /month ... $20 of agent usage included each m[onth]"; annual view "$18 /month" | https://www.warp.dev/pricing | Correct |
| 3 | Max $200 or $180/month | "$200 /month ... $200 of agent usage included"; "$180 /month" | https://www.warp.dev/pricing | Correct |
| 4 | Business $50 or $45/user/month, up to 25 seats, SAML SSO | "(up to 25 seats) Pay as you go, starting at: $50 /user /month" ... "SAML-based SSO" | https://www.warp.dev/pricing | Correct |
| 5 | Enterprise unlimited seats, "Contact Sales" | "Custom Contact Sales Everything in Business, plus: Unlimited seats" | https://www.warp.dev/pricing | Correct |
| 6 | Open-source terminal | "An open-source terminal built for AI-assisted software development." | https://www.warp.dev/ | Correct |
| 7 | SOC 2 Type 2 attestation | "Yes, Warp has obtained a SOC 2 Type 2 [attestation]" | https://www.warp.dev/security | Correct |
| 8 | Windows Command Prompt not supported | "Windows Command Prompt (cmd.exe) is not currently supported." | https://docs.warp.dev/getting-started/supported-shells | Correct |
| 9 | Add-on AI usage has no published rate | "Additional agent usage at pay-as-you-go rates" (no figure shown) | https://www.warp.dev/pricing | Correct |
| 10 | SSO works with Okta, Microsoft Entra ID and Google Workspace | SSO docs page did not return readable text | docs.warp.dev SSO page | Unknown |

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 | Pass | 9 Correct, 1 Unknown, 0 Wrong | G |
| T2 | Fail | signals: external links 0; 21 number blocks, 0 sourced. Quotes say "per the panes docs" but nothing links there | G |
| T3 | Pass | Cons: "Windows Command Prompt is not supported", "Add-on AI usage has no published rate" | G |
| T4 | Partial | No disclosure found (signals); CTA is rel="nofollow", no affiliate links. Fix blocked, see house-rule table | G,H |
| T5 | Pass | No superlatives; signals hype words: none | G |
| T6 | Pass | Visible 2026-12-07 = JSON-LD dateModified; edits since are site-wide template changes | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Byline: "reviewed from official docs and pricing"; images are logos | G |
| E2 | Partial | "How we score: each criterion is rated 1 to 10 from vendor docs and pricing pages, then weighted." No sources count or dates | G |
| E3 | Partial | "Warp suits developers who want a modern, open-source terminal with AI agents built in" (backed by docs quotes, no first-hand evidence) | G |
| E4 | Partial | Cons and rubric deductions go beyond marketing; no "not for", nothing on recent changes | G |
| E5 | Pass | Exact-phrase search of "shows the two figures for each plan under a Monthly/Annual toggle": no match | G |
| E6 | Pass | Own weighted score breakdown against a published rubric (Total 9.2) | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "Warp review 2026", current year | G |
| H2 | Pass | Verdict in intro at under 10% | S |
| H3 | Pass | 76 words before first H2, verdict in them | G/O |
| H4 | Partial | Price and who it suits are there; alternatives have no prices | G |
| H5 | Pass | Verdict, score, pros/cons, FAQ | G |
| H6 | Pass | No ad slots in content | G |

### 4. Reviews guidance (review): 6.4/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Verdict up front | Pass | Intro verdict line | G |
| For and not for | Partial | "Who it's for" only | G |
| Evidence of use | N/A | see E1 | G |
| Pros and cons | Pass | 4 + 4 | G |
| Pricing with a date | Pass | "Prices as of December 2026" | G |
| How it has changed | Fail | Nothing; pricing page now also shows Start/Scale factory plans | G |
| Comparison with alternatives | Partial | Three one-line alternatives, no contrast | G |
| Links to resources | Partial | Only the "Visit warp.dev" button | G |

### 5. Coverage: 10/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Title "Warp Review 2026" | S |
| Q2 | Pass | 10 of 12 = 83% | S |
| Q3 | Pass | FAQ H3s, Pricing H2 | S |
| Q4 | Pass | No off-topic sections | G |
| Q5 | Pass | /warp-review/ | S |

### 6. AI extractability: 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 808 words in raw HTML | S |
| X2 | Partial | "comparison built from divs" (house rule, see table) | S |
| X3 | Pass | Opens with pronoun: none | S |
| X4 | Pass | "Warp is an open-source terminal with built-in AI agents..." | S |
| X5 | Partial | Specific facts, no citations | S? |
| X6 | Pass | Hype words: none | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | Byline "Sameer Misger" | G |
| A2 | Pass | /authors/sameer-misger/ exists | G |
| A3 | Partial | Correct terms (SAML SSO, pwsh, GPU rendering) but "six elements" never listed | G |
| A4 | Unknown | Bio claims a role in Saudi Arabia, can't verify | G |
| A5 | Pass | Developer tools fit the site | G |

### 8. Writing and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 1 of 20 over cap (author bio) | H |
| W2 | Pass | 0 em dashes, 0 banned words | H |
| W3 | Partial | "from 10, minus 1 each."; Sources says "each vendor's" on a one-vendor page | G |
| W4 | Pass | Repeated sentences: none | H |
| W5 | Pass | Review layout with labelled sections | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness: 9.0/10
F1 Pass (Updated DEC 07, 2026, G) · F2 Pass (match: yes, G) · F3 Pass (4 days, S) · F4 Partial (month only, H) · F5 Pass (G)

### 10. On-page SEO: 9.3/10
S1 Pass · S2 Pass (148 chars, specific) · S3 Pass (one H1, no skips) · S4 Pass · S5 Pass (Article, Person, FAQPage parse; dates match) · S6 Pass (4 empty-alt logos are decorative) · S7 Partial (3 internal links, all to the author page)

## Sub-questions
Source: inferred plus one WebSearch for "warp review terminal" (titles; reviews raise the account requirement, closed source vs open source, Windows support, iTerm2 comparison).
| Sub-question | Answered? | Where |
|---|---|---|
| Is Warp free? | Yes | FAQ |
| How much does Warp cost? | Yes | Pricing, FAQ |
| Is Warp open source? | Yes | FAQ |
| Does Warp support SSO? | Yes | FAQ |
| Does Warp require an account/login? | Yes | Standout features |
| Which platforms does it run on? | Yes | Host platforms |
| Which shells does it support? | Yes | Integrations |
| Is Warp worth it for teams? | Yes | FAQ |
| What do the AI agents do? | Partly | Pricing only |
| Privacy and telemetry | Partly | Privacy and security |
| Warp alternatives | Partly | Alternatives, one line each |
| Warp vs iTerm2 | Partly | Alternatives |

## Off-page (not scored)
- Reputation: "thedevedit" -site:thedevedit.com returned only lookalike domains. Rater guidelines 3.3.5: no reputation information for a small site is neutral.
- Rankings and AI citations can't be measured while the page is noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
