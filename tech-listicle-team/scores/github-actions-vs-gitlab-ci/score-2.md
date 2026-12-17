# Article score: GitHub Actions vs GitLab CI 2026

Source: github-actions-vs-gitlab-ci/index.html · Type: compare · Primary query: github actions vs gitlab ci (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 2

## Overall: 89/100 (Strong)
No veto applies.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page; no search engine or AI answer engine can show or cite it until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 8.3 | 15.0 | G, G, G, G/H, G, G | High | No external source links (T2, house rule) |
| 2 | Experience and originality | 14 | 6.7 | 9.3 | G x6 | High | No first-hand captures (E1, house rule) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, G/O, G, G, G | High | None |
| 4 | Reviews guidance fit (compare) | 12 | 10.0 | 12.0 | G x6 | High | None |
| 5 | Question coverage | 10 | 9.0 | 9.0 | S, S, S, G, S | High | Migration and marketplace questions thin |
| 6 | AI extractability | 10 | 9.2 | 9.2 | S x5, S? | High | Comparison built from divs (house template) |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G x4 (A4 Unknown) | Medium | Author bio not tied to CI/CD work |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H, H, G, H, H, O | High | None |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, G, S, H, G | High | None |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G x7 | High | No link to /github-actions-review/ |
| | **Total** | 100 | | **89.2** | | | |

## Vetoes
None. Signals flag "GitHub" under excluded vendors; GitHub Actions is allowed on comparison pages (`excluded-vendors.md`, 2026-12-06). No testing claims, no commercial links, title year current.

## 3 fastest wins
1. Internal link to the GitHub Actions review (S7): +0.3 pts · S · FAQ "Is GitHub Actions better than GitLab CI?", end of answer
   Paste-ready: "See our <a href=\"/github-actions-review/\">GitHub Actions review</a>." [NEEDS SOURCE: confirm /github-actions-review/ exists]
2. FAQ on the Actions Marketplace vs the GitLab CI/CD catalog (Q2): +1.0 pts (shared) · M · FAQs, new last-but-one question
   Paste-ready: "### Do GitHub Actions and GitLab CI share reusable steps?\nGitHub Actions reuses steps from the GitHub Marketplace. GitLab CI reuses components from its CI/CD catalog. [NEEDS SOURCE: both vendor docs URLs]"
3. Worked cost example (E6): +1.2 pts · M · Pricing, after the plan grid
   Paste-ready: "[NEEDS SOURCE: 10 seats plus 20,000 Linux minutes priced from github.com/pricing and about.gitlab.com/pricing, both checked the same day]"
(Only one S fix remains; the other two are M.)

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | S7 | Link to /github-actions-review/ | FAQ 1 | 0.3 | S |
| 2 | Q2 | Add Marketplace vs catalog and migration FAQs | FAQs | 1.0 | M |
| 3 | E6 | Worked 10-seat cost example from published rates | Pricing | 1.2 | M |
| 4 | E3 | Real captures behind each "Choose X if" [NEEDS HUMAN INPUT] | Who should choose which | 1.2 | L |
| 5 | A2 | Bio line on real CI/CD work, only if true [NEEDS HUMAN INPUT] | Author page | 1.0 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Claims linked to primary sources | page-structures.md: no inline links; Sources link list is review-only | 3.0 |
| E1 | Captures of the products in use | page-structures.md 1.4; docs-based method | 2.3 |
| X2 | Real `<table>` comparison | Duel template uses divs | 0.8 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro / verdict | 9 | 9 | 5 | 9 | 8.0 | Verdict facts not linked |
| At a glance | 9 | 8 | 4 | 10 | 7.8 | Div grid, no sources |
| Overview | 7 | 9 | 7 | 8 | 7.8 | Definitions only |
| Feature by feature | 9 | 9 | 7 | 9 | 8.5 | "Winner Tie ." spacing |
| Pricing | 9 | 9 | 7 | 9 | 8.5 | Div table |
| Strengths and weaknesses | 8 | 8 | 4 | 10 | 7.5 | Bullets unsourced |
| Who should choose which | 9 | 8 | 7 | 10 | 8.5 | Opens mid-sentence after H3 |
| FAQs | 9 | 9 | 7 | 9 | 8.5 | None major |
| Sources | 8 | 8 | 3 | 9 | 7.0 | No links listed |

## Claims spot-checked
Cycle 1 checked 11 claims today (all Correct); this cycle re-fetched the key ones and the new claim.
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | GitHub Team $4/user/mo | "$4" | https://github.com/pricing | Correct |
| 2 | GitHub Enterprise $21/user/mo | "$21" | https://github.com/pricing | Correct |
| 3 | GitHub Free 2,000 CI/CD min; Team 3,000 | "2,000 CI/CD minutes" / "3,000 CI/CD minutes" | https://github.com/pricing | Correct |
| 4 | GitLab Free 400 min | "400 compute minutes" | https://about.gitlab.com/pricing/ | Correct |
| 5 | GitLab Premium 10,000 min | "10,000 compute minutes" | https://about.gitlab.com/pricing/ | Correct |
| 6 | GitLab Premium $29 billed annually | Price not in raw HTML this fetch (cycle 1: "$ 29 per user/month, billed annually") | https://about.gitlab.com/pricing/ | Correct (cycle 1) |
| 7 | CI/CD for external repos on Premium and Ultimate only (new) | "Premium, Ultimate" | https://docs.gitlab.com/ci/ci_cd_for_external_repos/ | Correct |
| 8 | Linux $0.006, macOS $0.062 per min | cycle 1 quotes | https://docs.github.com/en/billing/reference/actions-runner-pricing | Correct (cycle 1) |

## Area details
### 1. Trust and accuracy: 8.3/10
T1 Pass (no Wrong/Outdated) G · T2 Fail ("Links: 4 (internal 4, external 0)"; 22 number blocks, 0 sourced) G · T3 Pass G · T4 Pass ("No sponsored placements or affiliate links on this page.") G/H · T5 Pass G · T6 Pass (visible 2026-12-17 = dateModified; real content changes today) G

### 2. Experience and originality: 6.7/10
E1 Fail (logos only) · E2 Pass ("Each of the five criteria goes to the tool with the stronger documented offer.") · E3 Partial (doc-fact reasons) · E4 Pass · E5 Pass (cycle 1 test, text unchanged) · E6 Partial (own 2-3-0 scoreboard; otherwise vendor figures). All G.

### 3. Helpfulness: 10/10
H1-H6 Pass; intro 106 words with the verdict.

### 4. Compare fit: 10/10
All six Pass; new "Choose neither if: your code stays on another Git host and you won't pay for a CI add-on."

### 5. Coverage: 9.0/10
Q1 Pass · Q2 Partial (8 of 11 = 73%) · Q3 Pass · Q4 Pass · Q5 Pass

### 6. AI extractability: 9.2/10
X1 Pass (1110 words raw) · X2 Partial (divs) · X3-X6 Pass

### 7. Expertise: 8.8/10
A1 Pass · A2 Partial (bio: Java, customer-experience systems, not CI/CD) · A3 Pass · A4 Unknown · A5 Pass

### 8. Writing: 10/10
W1 Pass (1 over cap: author bio) · W2 Pass ("ultimate" x4 is a plan name) · W3-W6 Pass

### 9. Freshness: 10/10
F1-F5 Pass (updated 2026-12-17; prices checked 2026-12-06)

### 10. On-page SEO: 9.3/10
S1-S6 Pass · S7 Partial (no link to the review page)

## Sub-questions
Fan-out from memory (unchanged).
| Sub-question | Answered? | Where |
|---|---|---|
| Pricing | Yes | Pricing, FAQ |
| Free tier minutes | Yes | Free and entry plans |
| Is GitHub Actions better | Yes | FAQ |
| Self-hosted runners | Yes | Deployment options |
| Windows/macOS runners | Yes | At a glance |
| SSO and compliance | Yes | Admin and compliance |
| Larger runner billing | Yes | FAQ |
| Config syntax | Partly | Overview |
| Marketplace vs catalog | Partly | Pipeline features |
| Migration | No | |
| Alternatives | Partly | Choose neither if |

## Off-page (not scored)
Reputation unchanged from cycle 1 (none found; neutral under rater guidelines 3.3.5). Rankings and AI citations cannot be measured while `noindex`. Ahrefs not called.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 7.5 | 8.3 | +0.8 |
| Experience | 5.8 | 6.7 | +0.9 |
| Compare fit | 8.3 | 10.0 | +1.7 |
| Writing | 9.2 | 10.0 | +0.8 |
| Overall | 84 | 89 | +5 |
Done: "Choose neither if", disclosure, method line, W1 splits. Not done: S7 link, Q2 FAQs, E6 worked example, E3/A2 (human input).

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
