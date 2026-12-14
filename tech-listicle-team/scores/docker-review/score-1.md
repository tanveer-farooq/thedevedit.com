# Article score: Docker Review 2026: Desktop Plans, Pricing and Verdict

Source: https://thedevedit.com/docker-review/ · Type: review · Primary query: docker review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 82/100 (Good)
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 8.0 | 14.4 | G | high | Zero external source links (T2) |
| 2 | Experience and originality | 14 | 6.7 | 9.3 | G | high | No first-hand captures (E1, strict) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G,S,O | high | No "not for" line |
| 4 | Reviews guidance (review) | 12 | 5.8 | 7.0 | G | high | No evidence of use, no "what changed" |
| 5 | Coverage | 10 | 9.0 | 9.0 | S,G | medium | Docker vs Podman, Mac performance not answered |
| 6 | AI extractability | 10 | 9.0 | 9.0 | S | high | Price grid is divs, not `<table>` |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | medium (A4 Unknown) | Bio claims unverifiable |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H,G,O | high | Sources sentence promises links that are not there |
| 9 | Freshness | 4 | 9.0 | 3.6 | G,S,H | high | No exact "prices checked" date |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | high | Few internal links |
| | Total | 100 | | 82.3 → 82 | | | |

## Vetoes
None. All 10 spot-checked buyer facts are Correct; no testing claims; no excluded vendors; no commercial links.

## 3 fastest wins
1. Add a "Who it's not for" line (H4): +1.2 pts · S · The review > after "### Who it's for" paragraph
   Paste-ready: "Not for: larger companies that want a free desktop app, since the license page limits free use to firms under 250 employees and $10 million revenue."
2. Fix the Sources sentence so it matches the page (W3), and link it (part of T2): +0.5 pts · S · Sources, replace "We built this page from each vendor's official pricing pages, checked on the date in the byline."
   Paste-ready: "Sources, checked 2026-12-07: Docker pricing (docker.com/pricing), the Docker Desktop license page, the SSO docs and the Docker Engine docs."
3. State an exact prices-checked date (F4): +0.4 pts · S · Pricing, replace "Prices per user per month as of December 2026"
   Paste-ready: "Prices per user per month, checked 2026-12-07 on Docker's pricing page, which says \"Custom and Enterprise agreements are annual by default.\""
   [NEEDS HUMAN INPUT: confirm the actual check date; 2026-12-07 is the visible updated date, and prices were re-verified correct on 2026-12-11.]

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | H4 | Add "Not for" line (win 1) | The review | 1.2 | S |
| 2 | W3 | Sources sentence (win 2) | Sources | 0.5 | S |
| 3 | F4 | Exact check date (win 3) | Pricing | 0.4 | S |
| 4 | T2 | Link every quoted doc to its primary URL: pricing, desktop-license, SSO docs, Engine docs, activity logs, Scout integrations, compliance page, Windows install page. All are quoted but none linked (0 external links). | Every section | 3.6 | M |
| 5 | R "how it changed" | Add 2 lines from Docker release notes / pricing changes (e.g. Windows on Arm early access status, plan changes) `[NEEDS SOURCE: Docker release notes / changelog]` | after Pricing | 1.7 | M |
| 6 | E2 | Expand "How we score" with sources list and check date per criterion | Score breakdown | 1.2 | S-M |
| 7 | E3 / R alternatives | Give each alternative a "pick it instead when" reason with a cited fact | Alternatives | 1.2 + 1.0 | M |
| 8 | Q2 | Answer "Docker vs Podman" and "is Docker Desktop slow on Mac" in FAQ, sourced | FAQs | 1.0 | M |
| 9 | S7 | Link /docker-vs-podman/ and /podman-review/ from Alternatives | Alternatives | 0.3 | S |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 / R evidence of use | Publisher's own captures of Docker Desktop in use | page-structures.md 1.4 (images capture public pages), docs-based method | 2.3 + 1.7 |
| X2 | Price comparison as a real `<table>` | Template builds grids from divs | 0.8 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro/verdict | 9 | 9 | 5 | 9 | 8.0 | Verdict unlinked |
| The review | 8 | 8 | 6 | 9 | 7.8 | Quotes docs but no links |
| Pricing | 10 | 9 | 6 | 10 | 8.8 | No link, month-only date |
| Pros and cons | 9 | 8 | 4 | 9 | 7.5 | No citations |
| Score breakdown | 9 | 8 | 6 | 8 | 7.8 | Strong rubric; unlinked |
| Alternatives | 6 | 7 | 3 | 8 | 6.0 | Thin, no reasons to switch |
| FAQs | 10 | 10 | 7 | 10 | 9.3 | Quotes unlinked |
| Sources | 3 | 6 | 0 | 6 | 3.8 | Lists no actual sources |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Personal $0, "100 Docker Hub pulls/hr", 1 private repo | "1 user 100 Docker Hub pulls/hr 1 private Docker Hub repo" | docker.com/pricing | Correct |
| 2 | Pro $9 yearly, $11 monthly, 5-business-day support | "$11 ... $9 ... 5 business days (all severity levels)" | docker.com/pricing | Correct |
| 3 | Team $15/$16, up to 100 users, audit logs | "Add users in bulk (up to 100) Audit logs" | docker.com/pricing | Correct |
| 4 | Business $24, yearly only | monthly "– Not included"; annual "$24" | docker.com/pricing | Correct |
| 5 | SOC 2 and ISO 27001 cover Pro and up | SOC 2 Type 2: Not included / Included / Included / Included | docker.com/pricing | Correct |
| 6 | Free for <250 employees and <$10M | "Small businesses (fewer than 250 employees AND less than $10 million..." | docs.docker.com/subscription/desktop-license/ | Correct |
| 7 | SSO needs Business | "SSO requires a Docker Business subscription" | docs.docker.com/enterprise/security/single-sign-on/ | Correct |
| 8 | Engine is Apache 2.0 | "Apache License, Version 2.0" | docs.docker.com/engine/ | Correct |
| 9 | Windows on Arm still early access | "Docker Desktop for Windows - Arm (Early Access)" | docs.docker.com/desktop/setup/install/windows-install/ | Correct |
| 10 | OrbStack Pro $8 per user monthly, yearly | "$8 per user per month $96 billed annually" | orbstack.dev/pricing | Correct |

## Area details
### 1. Trust and accuracy: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 10/10 Correct | G |
| T2 | Fail | signals: external links 0; 22 number blocks, 0 sourced | G |
| T3 | Pass | Cons: "Larger companies must buy a Docker Desktop subscription." | G |
| T4 | N/A | No affiliate or sponsored links found | G,H |
| T5 | Pass | "covers every ... admin check we score" is scoped to the rubric | G |
| T6 | Pass | Visible 2026-12-07 = dateModified | G |

### 2. Experience and originality: 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Only logos and avatar images | G |
| E2 | Partial | "each criterion is rated 1 to 10 from vendor docs and pricing pages" (no source list) | G |
| E3 | Partial | Verdict backed by doc facts, not use | G |
| E4 | Pass | FAQ: Engine via Desktop "at larger enterprises still needs a paid subscription" | G |
| E5 | Pass | Exact-phrase search: no match elsewhere | G |
| E6 | Pass | Own weighted score against published rubric | G |

### 3. Helpfulness: 9.2/10
H1 Pass, H2 Pass (verdict at ~5%), H3 Pass (75 words intro), H4 Partial (no "not for"), H5 Pass (verdict review), H6 Pass.

### 4. Reviews guidance: 5.8/10
Verdict up front Pass; for/not for: see H4; evidence of use Fail; pros/cons Pass; pricing with date Pass; how it changed Fail; comparison with alternatives Partial (3 one-liners); links to resources: see T2.

### 5. Coverage: 9.0/10
Q1 Pass, Q2 Partial (~70%), Q3 Pass, Q4 Pass, Q5 Pass.

### 6. AI extractability: 9.0/10
X1 Pass (854 words raw), X2 Partial (div grid), X3 Pass, X4 Pass, X5: see T2, X6 Pass.

### 7. Authorship: 10.0/10
A1 Pass, A2 Pass (/authors/sameer-misger/), A3 Pass, A4 Unknown (employer/role unverifiable), A5 Pass.

### 8. Writing: 9.2/10
W1 Pass (1 over cap, author bio), W2 Pass, W3 Partial (Sources sentence claims sources not shown; "each vendor's" on a single-vendor review), W4 Pass, W5 Pass, W6 Pass.

### 9. Freshness: 9.0/10
F1 Pass, F2 Pass, F3 Pass (4 days), F4 Partial ("as of December 2026"), F5 Pass.

### 10. SEO: 9.3/10
S1-S6 Pass (decorative logos empty alt), S7 Partial (4 internal links).

## Sub-questions (inferred; memory Fan-out was empty)
| Sub-question | Answered? | Where |
|---|---|---|
| Is Docker Desktop free? | Yes | FAQ |
| How much does Docker cost? | Yes | Pricing, FAQ |
| What does the Business plan add? | Yes | Pricing |
| Docker Desktop license rules | Yes | FAQ |
| Is Docker Engine open source? | Yes | FAQ |
| Does Docker support SSO/SCIM? | Yes | FAQ |
| Security and compliance | Yes | Score breakdown |
| Docker alternatives | Partly | Alternatives |
| Docker vs Podman | No | - |
| Docker Desktop performance on Mac | No | - |

## Off-page (not scored)
Search for "thedevedit" off-site found nothing; per rater guidelines 3.3.5, no reputation info for a small site is neutral. Rankings and AI citations not measurable while noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
