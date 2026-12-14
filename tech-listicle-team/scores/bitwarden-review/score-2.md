# Article score: Bitwarden Review 2026: Pricing, SSO, Self-Hosting and Score

Source: bitwarden-review/index.html (local copy of https://thedevedit.com/bitwarden-review/) · Type: review · Primary query: bitwarden review (given) · Scored: 2026-12-14 · Rubric v1 · Cycle 2

## Overall: 87/100 (Strong)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until the house `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 9.2 | 16.5 | G, H | high | Source list covers 4 pages; Directory Connector, CLI and Secrets Manager claims have no listed source |
| 2 | Experience and originality | 14 | 6.7 | 9.3 | G | high | No first-hand captures (house conflict) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | high | No side-by-side numbers against alternatives |
| 4 | Reviews guidance fit | 12 | 6.9 | 8.3 | G | high | No evidence of use; nothing on how Bitwarden changed |
| 5 | Question coverage | 10 | 10.0 | 10.0 | S, G | high | None |
| 6 | AI extraction | 10 | 8.3 | 8.3 | S, S? | high | Grids from divs; sources not per section |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | medium (A4 Unknown) | Bio claims not checkable |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H, G, O | high | None |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, S, H | high | None |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | high | Few internal links |
| | **Total** | 100 | | **86.9 → 87** | | | |

## Vetoes
None. Testing claims: none (signals). 9/9 spot-checked buyer facts Correct. No commercial links; house disclosure present. Title honest. No excluded vendors. Author page exists.

## 3 fastest wins
1. T2: add three source links to the src-list: +1.5 pts (also lifts X5, see T2) · S · Sources H2, after "Linux self-host install guide"
   Paste-ready (nofollow, house format): "Directory Connector (help docs)" https://bitwarden.com/help/directory-sync/ ; "Bitwarden CLI (help docs)" [NEEDS SOURCE: Bitwarden CLI help page URL, fetch and check] ; "Secrets Manager pricing" https://bitwarden.com/pricing/business/ (already listed as business pricing; label it to cover Secrets Manager).
2. S7: link related pages: +0.29 pts · S · Alternatives, after "For secrets in pipelines, see our DevOps security tools list."
   Paste-ready: "For more options, see our [password managers list](/password-managers/)." [NEEDS SOURCE: confirm the hub URL exists]
3. W/R: no other S fixes remain; see ranked list.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T2 (+X5) | Add Directory Connector and CLI help pages to the src-list | Sources | +1.5 (+0.83 X5) | S |
| 2 | S7 | Link password managers hub and related reviews | Alternatives | +0.29 | S |
| 3 | R "how it changed" (+E4) | Short dated "What changed recently" from Bitwarden release notes [NEEDS SOURCE: bitwarden.com release notes] | After Pricing | +1.5 (+1.17 E4) | M |
| 4 | H4 (+R comparison) | Business-tier price row vs Keeper, Dashlane, LastPass [NEEDS SOURCE: each vendor's pricing page, USD only] | Alternatives | +1.17 (+0.75) | M |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1, E3, R evidence of use | Own dated captures of Bitwarden in use [NEEDS HUMAN INPUT: real screenshots from a free org or trial] | page-structures.md 1.4; docs-based method | 2.33 + 1.17 + 1.5 |
| X2 | Pricing and score grids as `<table>` | Review template builds grids from divs | 0.83 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 6 | 9 | 8.3 | Prices sourced only via end list |
| Verdict and features | 9 | 9 | 5 | 9 | 8.0 | CLI, Send, Directory Connector unsourced |
| Pricing | 10 | 9 | 8 | 10 | 9.3 | Div grid |
| Pros and cons | 9 | 8 | 6 | 9 | 8.0 | Bare bullets |
| Score breakdown | 9 | 8 | 7 | 9 | 8.3 | Fine |
| Alternatives | 5 | 6 | 2 | 7 | 5.0 | One-liners, no numbers |
| FAQs | 10 | 10 | 7 | 9 | 9.0 | Fine |
| Sources | 9 | 9 | 9 | 9 | 9.0 | Missing 2 doc pages |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Teams $4/user/month | "$ 4 per month / per user billed annually" | https://bitwarden.com/pricing/business/ | Correct |
| 2 | Enterprise $6/user/month | "$ 6 per month / per user billed annually" | same | Correct |
| 3 | Premium $1.65/month ($19.80/year) | "$ 1.65 per month Billed annually at $19.80" | https://bitwarden.com/pricing/ | Correct |
| 4 | Families $3.99 ($47.88/year), 6 accounts | "$ 3.99 per month Up to 6 users Billed annually at $47.88" | same | Correct |
| 5 | Secrets Manager Teams $6/user | "$6.00/User/Month" | business pricing | Correct |
| 6 | 20 machine accounts, $1 each extra | "20 machine accounts, $1 per additional machine account" | business pricing | Correct |
| 7 | ISO 27001, SOC 2 Type II, SOC 3 | "ISO 27001, SOC 2 Type II, and" (SOC 3) | business pricing | Correct |
| 8 | SSO via SAML 2.0 or OIDC | "SAML 2.0 and OIDC configuration options" | https://bitwarden.com/help/about-sso/ | Correct |
| 9 | Self-host with Docker Compose | "Docker Compose" in install steps | https://bitwarden.com/help/install-on-premise-linux/ | Correct |

Totals: 9 Correct / 0 Wrong / 0 Outdated / 0 Unsupported / 0 Unknown.

## Area details
### 1. Trust and accuracy: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 9/9 Correct | G |
| T2 | Partial | src-list has 4 nofollow bitwarden.com links (house method); Directory Connector, CLI, Send, Secrets Manager integrations not covered | G, H |
| T3 | Pass | "Self-hosting needs staff for maintenance, security and updates." | G |
| T4 | Pass | "No sponsored placements or affiliate links on this page." (house disclosure) | G, H |
| T5 | Pass | Intro now "a strong value pick… SCIM starts on the $4 Teams plan" | G |
| T6 | Pass | Visible and JSON-LD 2026-12-14; prices re-checked same date | G |

### 2. Experience and originality: 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | 4 logos + avatar, no product captures | G |
| E2 | Pass | "How we score: this review is docs-based. We rated each criterion from 0 to 10…" | G |
| E3 | Partial | Verdict backed by doc prices, no first-hand evidence | G |
| E4 | Partial | "Not for: teams that need SSO on the $4 Teams plan…"; nothing on recent changes | G |
| E5 | Pass | Cycle 1 paraphrase test clean; no copied text found | G |
| E6 | Pass | Own weighted score breakdown | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | Title matches content | G |
| H2 | Pass | Verdict in intro | S |
| H3 | Pass | 87 words before first H2 | O |
| H4 | Partial | No comparison numbers vs alternatives | G |
| H5 | Pass | Verdict, pros/cons, score | G |
| H6 | Pass | Submission CTA at end only | G |

### 4. Reviews guidance fit: 6.9/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Verdict up front | Pass | Intro | G |
| For / not for | Pass | "Not for: …" | G |
| Evidence of use | Fail | None (house conflict) | G |
| Pros and cons | Pass | 4 + 4 | G |
| Pricing with date | Pass | "Prices checked on Dec 14, 2026" | G |
| How it changed | Fail | No release or plan history | G |
| Comparison with alternatives | Partial | "Keeper a business password manager to compare…" | G |
| Links to resources | Pass | Sources list | G |

### 5. Coverage: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | H2 "Bitwarden review: verdict and features" | S |
| Q2 | Pass | 9.5/12 = 79% | S |
| Q3 | Pass | FAQ H3s, pricing grid | S |
| Q4 | Pass | On intent | G |
| Q5 | Pass | /bitwarden-review/ | S |

### 6. AI extraction: 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 793 words in raw HTML | S |
| X2 | Partial | "comparison built from divs" | S |
| X3 | Pass | No pronoun openers | S |
| X4 | Pass | "An open source password manager with a free plan…" | S |
| X5 | Partial | Numbers sourced only via end list (see T2) | S? |
| X6 | Pass | Hype words none | S |

### 7. Expertise: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Zaid Bin Ashraf Updated DEC 14, 2026" | G |
| A2 | Pass | /authors/zaid-bin-ashraf/ | G |
| A3 | Pass | SCIM, SAML 2.0/OIDC, machine accounts | G |
| A4 | Unknown | "11 years and 100+ penetration tests" not checkable | G |
| A5 | Pass | Security tooling | G |

### 8. Writing: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 2 of 19 over cap | H |
| W2 | Pass | 0 em dashes, no banned words | H |
| W3 | Pass | Sources line fixed | G |
| W4 | Pass | No repeats | H |
| W5 | Pass | Labelled review fields | H |
| W6 | Pass | 0 invisible chars | O |

### 9. Freshness: 10.0/10
F1 Pass (Dec 14), F2 Pass (match), F3 Pass (0 days), F4 Pass, F5 Pass.

### 10. On-page SEO: 9.3/10
S1-S6 Pass (title 59 chars, meta 144, 1 H1, canonical self, JSON-LD parses with dateModified, decorative empty alts); S7 Partial (only DevOps list and author page linked).

## Sub-questions
Fan-out from keyword memory (12). Answered: free, business cost, SSO, self-host, SOC 2, Families, Secrets Manager pricing (7). Partly: alternatives, ease of use, platforms, open source/audited, zero knowledge (5). 9.5/12.

## Off-page (not scored)
Reputation searches not rerun this cycle (cycle 1: none found, neutral per rater guidelines 3.3.5). Rankings and AI citations not measurable while noindex.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 7.0 | 9.2 | +2.2 |
| Experience | 5.8 | 6.7 | +0.9 |
| Helpfulness | 9.2 | 9.2 | 0 |
| Reviews fit | 5.7 | 6.9 | +1.2 |
| Coverage | 9.0 | 10.0 | +1.0 |
| AI extraction | 8.3 | 8.3 | 0 |
| Expertise | 10.0 | 10.0 | 0 |
| Writing | 9.2 | 10.0 | +0.8 |
| Freshness | 8.0 | 10.0 | +2.0 |
| SEO | 9.3 | 9.3 | 0 |
| Overall | 78 | 87 | +9 |

Done: source links, softened superlative, method sentence, Q1 H2 rename, dateModified, "Not for" line, W3 wording. Partly: E3 (cited prices, no first-hand), X5. Not done: what changed, comparison row, internal links.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
