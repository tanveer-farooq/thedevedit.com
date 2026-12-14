# Article score: GitHub Actions Review 2026: Pricing, Runners and Verdict

Source: https://thedevedit.com/github-actions-review/ · Type: review · Primary query: GitHub Actions review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 83/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, G, G, G/H, G, G | High | No source links anywhere on the page (0 external links) |
| 2 | Experience and originality | 14 | 5.0 | 7.0 | G x5 (E5 Unknown) | Medium | No first-hand captures (by design, docs method) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, G/O, G, G, G | High | None |
| 4 | Reviews guidance (review set) | 12 | 6.7 | 8.0 | G x6 | High | Nothing on how Actions changed recently |
| 5 | Coverage | 10 | 10.0 | 10.0 | S, S, S, G, S | High | Concurrency and job-time limits not covered |
| 6 | AI extraction | 10 | 9.0 | 9.0 | S x4 (X5 see T2) | High | Pricing and score grids built from divs |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G x5 | Medium | None |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H, H, G, H, H, O | High | None |
| 9 | Freshness | 4 | 9.0 | 3.6 | G, G, S, H, G | High | "Prices as of December 2026" has no day |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G x7 | High | Few internal links |
| | **Total** | 100 | | **82.8 → 83** | | | |

## Vetoes
None. V5 check: the signals flag "GitHub" as excluded, but `excluded-vendors.md` (Review-page exceptions, 2026-12-06) allows GitHub Actions on /github-actions-review/. No testing claims (V1), no affiliate links (V3), title count/year honest (V4).

## 3 fastest wins
1. T2: put the source URLs in the Sources line: +3.0 pts · S · Sources, replaces "We built this page from each vendor's official pricing pages, checked on the date in the byline."
   Paste-ready: "Sources: [GitHub pricing](https://github.com/pricing), [Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [runner rates](https://docs.github.com/en/billing/reference/actions-runner-pricing) and [deployment environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments). Checked [NEEDS HUMAN INPUT: exact check date]."
2. T4: add a short relationship line: +1.5 pts · S · after the byline line, or before Sources
   Paste-ready: "TheDevEdit has no paid relationship with GitHub, and nothing on this page is sponsored."
3. E2: state the exact check date and scope of the method: +1.4 pts · S · end of "How we score: …" line
   Paste-ready: "We scored GitHub Actions against five weighted criteria, using GitHub's pricing page and docs as checked on [NEEDS HUMAN INPUT: exact check date]."

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | T2 | Linked Sources line (allowed by the one-Sources-line rule) | Sources | 3.0 | S |
| 2 | T4 | Relationship line | Below byline | 1.5 | S |
| 3 | E2 | Exact check date in the method line | Score breakdown | 1.4 | S |
| 4 | R (for and not for) | Add a "Not for" line: teams on GitLab/Bitbucket, private-repo teams needing approval gates without Enterprise (both already in the article) | The review > Who it's for | 1.0 | S |
| 5 | F4 | Make "Prices as of December 2026" a full date | Pricing | 0.4 | S |
| 6 | S7 | Link the GitHub review and the GitHub Actions vs GitLab CI page | Alternatives | 0.3 | S |
| 7 | R (how it changed) | Short "What changed" note, e.g. included compute now expressed as money, not minutes [NEEDS SOURCE: GitHub changelog date] | Pricing | 2.0 | M |
| 8 | R (comparison) | One line per alternative with a price or limit vs Actions [NEEDS SOURCE: each vendor's pricing] | Alternatives | 1.0 | M |
| 9 | E4 | Add a docs-found limit beyond pricing (job timeout, concurrency caps) [NEEDS SOURCE: Actions limits doc] | Cons | 1.4 | M |
| 10 | E3 | First-hand backing for "Who it's for" | Who it's for | 1.4 | L [NEEDS HUMAN INPUT] |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 (and review "evidence of use", see E1) | Publisher's own captures of the product in use | page-structures.md 1.4 (images are public page captures); docs-based method | 2.8 |
| X2 | Pricing and score breakdown as real `<table>` | Template builds grids from divs | 1.0 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 5 | 9 | 8.0 | Verdict has no linked source |
| The review | 8 | 8 | 6 | 9 | 7.8 | Quotes attributed to docs but unlinked |
| Pricing | 9 | 9 | 6 | 9 | 8.3 | Month-only date, no link |
| Pros and cons | 9 | 7 | 5 | 9 | 7.5 | First pro is price, not a strength vs rivals |
| Score breakdown | 8 | 7 | 5 | 7 | 6.8 | All 10.0 reads as uncritical; rubric is terse |
| Alternatives | 6 | 7 | 3 | 8 | 6.0 | One-liners, no comparison facts |
| FAQs | 10 | 10 | 6 | 9 | 8.8 | Unlinked quotes |
| Sources | 4 | 6 | 1 | 6 | 4.3 | Names no URLs |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free: 2,000 CI/CD minutes/month | "2,000 CI/CD minutes/month" | github.com/pricing | Correct |
| 2 | Team $4/user/mo, 3,000 minutes | "$4 USD per user/month" … "3,000 CI/CD minutes/month" | github.com/pricing | Correct |
| 3 | Enterprise $21/user/mo, 50,000 minutes, SAML SSO | "$21 USD per user/month" … "SAML single sign-on" … "50,000 CI/CD minutes/month" | github.com/pricing | Correct |
| 4 | Included compute $12 / $18 / $300 | "GitHub Free for organizations 500 MB $12 USD … GitHub Team 2 GB $18 USD … Enterprise Cloud 50 GB $300 USD" | docs.github.com billing/github-actions | Correct |
| 5 | Linux 2-core $0.006, 1-core $0.002, Windows $0.010, macOS $0.062 | "Linux 1-core … $0.002 Linux 2-core … $0.006 … Windows 2-core … $0.010 … macOS … $0.062" | docs.github.com actions-runner-pricing | Correct |
| 6 | Standard hosted runners free in public repos; self-hosted free | "usage is free for standard GitHub-hosted runners in public repositories, and for self-hosted runners" | docs.github.com actions billing | Correct |
| 7 | SOC1, SOC2 reports on pricing page | "SOC1, SOC2, type 2 reports annually" | github.com/pricing | Correct |
| 8 | Private-repo required reviewers need Enterprise | "If you are on a GitHub Free, GitHub Pro, or GitHub Team plan, required reviewers are only available for public repositories." | docs.github.com deployments-and-environments | Correct |
| 9 | Usage blocked without card once included compute is used | "usage is blocked once you consume the included compute usage" | docs.github.com billing/github-actions | Correct |
| 10 | macOS about 10 times Linux | $0.062 vs $0.006 (10.3x) | runner pricing doc | Correct |

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 10 of 10 claims Correct | G |
| T2 | Fail | Signals: external links 0; 22 blocks with numbers, 0 sourced. Sources: "We built this page from each vendor's official pricing pages" | G |
| T3 | Pass | Cons: "SAML single sign-on only on Enterprise." "macOS minutes cost about 10 times Linux minutes." | G |
| T4 | Partial | No affiliate links (rel=sponsored 0) but no disclosure text found | G/H |
| T5 | Pass | No superlatives; 10/10 tied to a stated rubric | G |
| T6 | Pass | Visible and JSON-LD 2026-12-07; commit that day changed runner rate (real change) | G |

### 2. Experience and originality: 5.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | 5 images, 4 empty alt (logos); no product captures | G |
| E2 | Partial | "How we score: each criterion is rated 1 to 10 from vendor docs and pricing pages, then weighted." No exact check date | G |
| E3 | Partial | Who it's for: "Teams that keep code on GitHub and want CI/CD in the same place" (doc-based reason, no first-hand) | G |
| E4 | Partial | Plan-gating cons found in docs, but no limits beyond pricing, nothing on change | G |
| E5 | Unknown | Paraphrase searches not run in this batch | G |
| E6 | Pass | Own weighted score breakdown against a published rubric | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "GitHub Actions review 2026" | G |
| H2 | Pass | Verdict in intro at under 10% | S |
| H3 | Pass | 78 words before first H2, verdict inside them | G/O |
| H4 | Pass | Price, who for, limits all present (not-for gap counted under R) | G |
| H5 | Pass | Verdict, pros/cons, score, FAQ | G |
| H6 | Pass | Only a submission prompt at the end | G |

### 4. Reviews guidance (review): 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Verdict up front | Pass | "a strong default CI/CD service for teams already hosting code on GitHub" | G |
| For and not for | Partial | Not-for only in FAQ: "Teams on another code host usually get more from…" | G |
| Evidence of use | see E1 | dropped | G |
| Pros and cons | Pass | 4 pros, 4 cons | G |
| Pricing with date | Pass | "Prices as of December 2026" | G |
| How it changed | Fail | No changelog or version notes | G |
| Comparison with alternatives | Partial | Alternatives are one-liners with no figures | G |
| Links to resources | see T2 | dropped | G |

### 5. Coverage: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Title/H1 "GitHub Actions review" | S |
| Q2 | Pass | 9.5 of 12 (79%) | S |
| Q3 | Pass | Answers under headings and FAQ | S |
| Q4 | Pass | No off-topic sections | G |
| Q5 | Pass | /github-actions-review/ | S |

### 6. AI extraction: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 831 words in raw HTML, pricing present | S |
| X2 | Partial | "comparison built from divs, not <table>" | S |
| X3 | Pass | No pronoun openers | S |
| X4 | Pass | "GitHub Actions runs build, test and deploy workflows defined in YAML files" | S |
| X5 | see T2 | dropped | S? |
| X6 | Pass | Hype words: none | S |

### 7. Expertise and authorship: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | Byline "Sameer Misger" | G |
| A2 | Pass | /authors/sameer-misger/ exists | G |
| A3 | Pass | OIDC, matrix jobs, attestations, runner SKUs | G |
| A4 | Pass | Modest bio: "Java developer since 2012" | G |
| A5 | Pass | Dev tools site | G |

### 8. Writing: 10.0/10
W1 Pass (1 over cap, in author bio), W2 Pass (0 em dashes, no banned words), W3 Pass, W4 Pass, W5 Pass (labelled review fields), W6 Pass.

### 9. Freshness: 9.0/10
F1 Pass, F2 Pass (match), F3 Pass (4 days), F4 Partial ("Prices as of December 2026", month only), F5 Pass.

### 10. SEO: 9.3/10
S1 Pass, S2 Pass, S3 Pass (1 H1, no skips), S4 Pass, S5 Pass (Article + FAQPage), S6 Pass (logos empty alt), S7 Partial (4 internal links).

## Sub-questions
Source: inferred (search step not run in this batch).
| Sub-question | Answered? | Where |
|---|---|---|
| Is GitHub Actions free? | Yes | FAQ |
| How much does it cost? | Yes | Pricing, FAQ |
| Free minutes per plan? | Yes | Pricing |
| Overage rates per OS? | Yes | Pricing |
| Self-hosted runners? | Yes | FAQ |
| What happens when minutes run out? | Yes | FAQ |
| SSO and admin controls? | Yes | Score breakdown |
| Security and compliance? | Yes | Score breakdown |
| Integrations / clouds? | Partly | Integrations |
| Alternatives? | Partly | Alternatives |
| GitHub Actions vs GitLab CI? | Partly | Alternatives |
| Limits (concurrency, job time)? | No | none |

## Off-page (not scored)
Reputation: a search for "thedevedit" excluding the site found no mentions. Rater guidelines 3.3.5 treat no reputation information for a small site as neutral. Author-name search not run. Rankings and AI citations cannot be measured while the page is noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
