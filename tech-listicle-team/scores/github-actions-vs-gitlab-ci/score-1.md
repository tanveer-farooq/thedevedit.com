# Article score: GitHub Actions vs GitLab CI 2026

Source: github-actions-vs-gitlab-ci/index.html · Type: compare · Primary query: github actions vs gitlab ci (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 1

## Overall: 84/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page; no search engine or AI answer engine can show or cite it until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, G, G, G/H, G, G | High | No source links at all (T2, house rule) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G x6 | High | No first-hand captures (E1, house rule) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, G/O, G, G, G | High | None |
| 4 | Reviews guidance fit (compare) | 12 | 8.3 | 10.0 | G x6 | High | No "pick neither" guidance |
| 5 | Question coverage | 10 | 9.0 | 9.0 | S, S, S, G, S | High | Marketplace, migration and alternatives not covered |
| 6 | AI extractability | 10 | 9.2 | 9.2 | S x5, S? | High | Comparison built from divs (house template) |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G x4 (A4 Unknown) | Medium | Author bio not tied to CI/CD work |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, H, G, H, H, O | High | 3 paragraphs over the cap |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, G, S, H, G | High | None |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G x7 | High | No internal link to the GitHub Actions review |
| | **Total** | 100 | | **84.1** | | | |

## Vetoes
None. V5 flag in signals (GitHub) is covered by the comparison-page exception for GitHub Actions in `excluded-vendors.md` (2026-12-06). No testing claims (V1), no commercial links (V3), title count/year fine (V4).

## 3 fastest wins
1. Add a "pick neither" line (compare item 6): +2.0 pts · S · "Who should choose which", new H3 after "Choose GitLab CI if"
   Paste-ready: "### Choose neither if\nyour repositories stay on another Git host and you want CI separate from it. [NEEDS SOURCE: each vendor's doc on running CI for external repositories]"
2. Add a disclosure line (T4): +1.5 pts · S · directly under the byline
   Paste-ready: "No sponsored placements or affiliate links on this page."
3. State the method (E2): +1.2 pts · S · in "Sources", after "We built this page from each vendor's official pricing pages and documentation, checked on the date in the byline."
   Paste-ready: "Each of the five criteria goes to the tool with the stronger documented offer. Ties mean both documents the same capability, from pages checked 2026-12-06."

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | Compare 6 | Add "Choose neither if" with a sourced reason | Who should choose which | 2.0 | S |
| 2 | T4 | One-line disclosure under the byline | Byline | 1.5 | S |
| 3 | E2 | Say how each criterion winner is decided | Sources | 1.2 | S |
| 4 | W1 | Split the 10-person FAQ answer (3 sentences) and the overage answer (46 words); bio is the third | FAQs, author box | 0.5 | S |
| 5 | S7 | One FAQ link to /github-actions-review/ (anchor up to 3 words) | FAQ "Is GitHub Actions better..." | 0.3 | S |
| 6 | Q2 | Add FAQs on the Actions Marketplace vs the GitLab CI/CD catalog, and on migrating between them | FAQs | 1.0 | M |
| 7 | E3 | Back each "Choose X if" with a cited doc fact plus a real capture [NEEDS HUMAN INPUT] | Who should choose which | 1.2 | L |
| 8 | E6 | Original data: e.g. cost for one 10-seat team at 20,000 Linux minutes on each, worked from the published rates | Pricing | 1.2 | M |
| 9 | A2 | Bio line on real CI/CD pipeline work, only if true [NEEDS HUMAN INPUT] | Author page and box | 1.0 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Claims linked to primary sources | page-structures.md "Links and sources": no inline links; link list under Sources is for review pages only | 3.0 |
| E1 | Captures of the products in use | page-structures.md 1.4 (images are public pages/logos); docs-based method | 2.3 |
| X2 | A real `<table>` for the comparison | Duel template builds "At a glance" and Pricing from divs | 0.8 |
| E2 (wording) | An explicit statement that scoring is docs-based | Memory rule: no hands-on disclaimers | part of 1.2 |

Simplest T2 route: extend the review-page `src-list` rule to compare pages.

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro / verdict | 9 | 9 | 5 | 9 | 8.0 | Verdict facts not linked |
| At a glance | 9 | 8 | 4 | 10 | 7.8 | Div grid, no sources |
| Overview | 7 | 9 | 7 | 8 | 7.8 | Definitions only, no differentiator |
| Feature by feature | 9 | 9 | 7 | 9 | 8.5 | "Winner Tie ." renders oddly |
| Pricing | 9 | 9 | 7 | 9 | 8.5 | Div table |
| Strengths and weaknesses | 8 | 8 | 4 | 10 | 7.5 | Bullets unsourced |
| Who should choose which | 9 | 7 | 4 | 10 | 7.5 | Opens mid-sentence after H3; no "neither" |
| FAQs | 9 | 9 | 7 | 9 | 8.5 | Two paragraphs over cap |
| Sources | 6 | 8 | 3 | 9 | 6.5 | No links listed |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | GitHub Team $4/user/mo, 3,000 CI/CD min | "$4 USD per user/month" ... "3,000 CI/CD minutes/month" | https://github.com/pricing | Correct |
| 2 | GitHub Enterprise $21/user/mo | "$21 USD per user/month" | https://github.com/pricing | Correct |
| 3 | GitHub Free "2,000 CI/CD minutes/month" | "2,000 CI/CD minutes/month" | https://github.com/pricing | Correct |
| 4 | "$300 USD covers 50,000 minutes" | "$300 USD covers 50,000 minutes on a standard Linux runner at $0.006 USD per minute" | https://docs.github.com/en/billing/concepts/product-billing/github-actions | Correct |
| 5 | Linux 2-core $0.006, macOS $0.062 | "Linux 2-core (x64) actions_linux $0.006" ... "actions_macos $0.062" | https://docs.github.com/en/billing/reference/actions-runner-pricing | Correct |
| 6 | Usage blocked with no payment method | "usage is blocked once you consume the included compute usage" | GitHub billing doc above | Correct |
| 7 | GitLab Premium $29, billed annually, 10,000 min | "$ 29 per user/month, billed annually" ... "10,000 compute minutes per top-level group" | https://about.gitlab.com/pricing/ | Correct |
| 8 | GitLab Free 400 min, 5 users | "5 users per top-level group 400 compute minutes per top-level group per month" | https://about.gitlab.com/pricing/ | Correct |
| 9 | Ultimate custom price; extra minutes $10 per 1,000 | "Contact us for custom pricing" ... "$ 10 per 1,000 minutes, one time payment" | https://about.gitlab.com/pricing/ | Correct |
| 10 | GitLab hosted Windows and macOS runners in beta | "Status : Beta" (both pages) | https://docs.gitlab.com/ci/runners/hosted_runners/windows/ , /macos/ | Correct |
| 11 | Bought minutes valid 12 months | "Are valid for 12 months from date of purchase" | https://docs.gitlab.com/subscriptions/gitlab_com/compute_minutes/ | Correct |

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 11 of 11 checks Correct | G |
| T2 | Fail | signals: "Links: 4 (internal 4, external 0)"; 21 number blocks, 0 sourced. Vendors are named in text ("GitHub's pricing page lists...") but never linked | G |
| T3 | Pass | "Private-repo approvals need the Enterprise plan"; "Premium costs $29, billed annually" | G |
| T4 | Partial | No commercial links, but signals "Disclosure text: none found" | G/H |
| T5 | Pass | No superlatives; signals hype list only "ultimate" (GitLab plan name) | G |
| T6 | Pass | Visible 2026-12-06 = dateModified; later commits (12-11, 12-14) were links/meta only, date not bumped | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Only logos; no product captures (house conflict) | G |
| E2 | Partial | "reviewed from official docs and pricing" and five named criteria, but not how winners are decided | G |
| E3 | Partial | "Choose GitLab CI if you need deployment environments for private projects on a free plan" (doc fact, no first-hand) | G |
| E4 | Pass | Plan gates found in docs: "Private-repo attestations need the Enterprise plan" | G |
| E5 | Pass | Quoted-sentence search: no match elsewhere | G |
| E6 | Partial | Own 2-3-0 scoreboard and $40 vs $290 sum, otherwise vendor figures in one grid | G |

### 3. Helpfulness and intent: 10/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "GitHub Actions vs GitLab CI 2026", current year | G |
| H2 | Pass | Verdict "Pick GitHub Actions if..." in the intro, before 10% | S |
| H3 | Pass | 97 words before first H2, verdict inside them | G/O |
| H4 | Pass | Prices, plan gates, who-for, FAQ on 10-seat cost | G |
| H5 | Pass | Winner by criterion and by use case | G |
| H6 | Pass | No ad slots | G |

### 4. Reviews guidance fit (compare): 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Winner by use case up front | Pass | Intro verdict | G |
| Criteria side by side | Pass | "At a glance" and "Feature by feature" | G |
| Winner per criterion with reason | Pass | "Winner GitHub Actions , publishes a price for every plan." | G |
| Cons for both | Pass | Both cons lists | G |
| Pricing at equivalent tier | Pass | Free/Team-Premium/Enterprise-Ultimate rows | G |
| When to pick neither | Fail | No such section | G |

### 5. Coverage: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Title, H1 and FAQ H2 use the exact query | S |
| Q2 | Partial | 7.5 of 11 = 68% (table below) | S |
| Q3 | Pass | Answers under H3s and FAQ | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /github-actions-vs-gitlab-ci/ | S |

### 6. AI extractability: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 1040 main words in raw HTML | S |
| X2 | Partial | "comparison built from divs, not <table>" | S |
| X3 | Pass | No pronoun openers; headings name tools | S |
| X4 | Pass | "GitLab Runner, 'an application that works with GitLab CI/CD...'" | S |
| X5 | Pass | Prices, rates, limits in each section (missing links counted under T2) | S? |
| X6 | Pass | Neutral wording | S |

### 7. Expertise and authorship: 8.8/10 (A4 Unknown)
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Sameer Misger Updated DEC 06, 2026" | G |
| A2 | Partial | /authors/sameer-misger/ exists; background is Java and contact-centre (Genesys), not CI/CD | G |
| A3 | Pass | Correct terms: OIDC, SLSA provenance, cost factor, top-level group | G |
| A4 | Unknown | Named certifications (Oracle Java, Genesys) not verifiable here | G |
| A5 | Pass | DevOps hub, dev tools site | G |

### 8. Writing and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Partial | 3 over cap (two FAQ answers, author bio) | H |
| W2 | Pass | 0 em dashes; "ultimate" is a plan name | H |
| W3 | Pass | Minor: "Winner Tie ." spacing from markup | G |
| W4 | Pass | No repeated sentences | H |
| W5 | Pass | Duel layout, Sources H2 present | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness: 10/10
F1 Pass (Updated DEC 06, 2026), F2 Pass (match), F3 Pass (11 days), F4 Pass ("Prices checked Dec 6, 2026"), F5 Pass.

### 10. On-page SEO: 9.3/10
S1 Pass, S2 Pass (160 chars, specific), S3 Pass (1 H1, no skips), S4 Pass (self canonical), S5 Pass (Article, author, dates, FAQPage), S6 Pass (7 empty alts are logos), S7 Partial (only hub and author links; no link to /github-actions-review/).

## Sub-questions
Source: search (one WebSearch; top results nira.com, bytebase.com, dev.to) plus inferred. Memory had no Fan-out; these are now saved.
| Sub-question | Answered? | Where |
|---|---|---|
| Which is cheaper (pricing) | Yes | Pricing, FAQ |
| Free tier minutes | Yes | Free and entry plans |
| Is GitHub Actions better than GitLab CI | Yes | FAQ |
| Self-hosted runners / deployment | Yes | Deployment options |
| Hosted runner OS (Windows, macOS) | Yes | At a glance, cons |
| SSO and compliance | Yes | Admin and compliance |
| Larger runner and macOS billing | Yes | FAQ |
| Config syntax differences (.gitlab-ci.yml vs workflows) | Partly | Overview |
| Marketplace vs CI/CD catalog | Partly | Pipeline features (components only) |
| Migrating between them | No | |
| Alternatives to both | No | |

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` returned nothing about the site. Under rater guidelines 3.3.5, no reputation information for a small site is neutral. Author+site search skipped.
- Rankings and AI citations cannot be measured while the page is `noindex`. Ahrefs not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
