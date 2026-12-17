# Article score: Burp Suite vs OWASP ZAP 2026

Source: burp-suite-vs-owasp-zap/index.html · Type: compare · Primary query: burp suite vs owasp zap (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 2

## Overall: 84/100 (Good)
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.0 | 12.6 | G | normal | No external source links (T2); date bumped for small edits (T6) |
| 2 | Experience and originality | 14 | 4.0 | 5.6 | G | normal | Docs-based, no captures of use (E1) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,O | normal | None |
| 4 | Reviews guidance (compare) | 12 | 9.2 | 11.0 | G | normal | Pricing not at an equivalent tier |
| 5 | Coverage | 10 | 10.0 | 10.0 | S,G | normal | Alternatives, learning curve |
| 6 | AI extraction | 10 | 9.2 | 9.2 | S,S? | normal | Div grid, not `<table>` |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | normal (A4 Unknown) | Bio claims unverifiable |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H,G,O | normal | None |
| 9 | Freshness | 4 | 10.0 | 4.0 | G,S,H | normal | None |
| 10 | On-page SEO and schema | 4 | 8.6 | 3.4 | G,O | normal | No internal links to hubs (S7) |
| | Total | 100 | | 83.8 -> 84 | | | |

## Vetoes
None. Signals flag "Intruder" as an excluded vendor; on this page it is Burp Suite's own Intruder tool, not intruder.io. False positive.

## 3 fastest wins
1. S7 internal links: +0.57 pts · S · end of "Who should choose which"
   Paste-ready: "For more scanners, see our [best DAST tools](/[NEEDS SOURCE: hub slug]/) list."
2. T6 honest date: +0.9 pts · S · header "Updated" date and JSON-LD dateModified. Either keep 2026-12-17 only after a real content change (e.g. fix 3 below) or revert both to the last substantive change.
3. R pricing tier: +1.0 pts · S · Pricing section, after the Pro price
   Paste-ready: "At the single-tester tier, Burp Suite Professional costs $499 a year per user and ZAP costs nothing. Burp Suite DAST has no published price."

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | T2 | Link each claim to its primary page: portswigger.net/burp/pro, /burp/communitydownload, /burp/enterprise, zaproxy.org/download, zaproxy.org/docs/docker/about, automation-framework docs. Sources section lists no URLs | Sources + inline | 3.6 | M |
| 2 | R pricing tier | Equivalent-tier line (win 3) | Pricing | 1.0 | S |
| 3 | T6 | Date only on real change (win 2) | header, JSON-LD | 0.9 | S |
| 4 | S7 | Internal links to hub/review pages | body | 0.57 | S |
| 5 | E4 | What changed recently with dates `[NEEDS SOURCE: ZAP release-signing note]` | Overview / cons | 1.4 | M |
| 6 | E6 | Dated compiled table of documented CI integrations and job types per tool (raises E4/E6, not E1) | Feature by feature | 1.4 | M |
| 7 | E3 | First-hand evidence per pick `[NEEDS HUMAN INPUT: real captures]` | Who should choose which | 1.4 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Captures of products in use | page-structures.md 1.4 / docs-based method | 2.8 |
| E2 | Tools considered, rubric weights | Page structure does not publish weights | 1.4 |
| X2 | Real `<table>` with header row | Compare template uses a div grid | 0.83 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro/verdict | 9 | 8 | 4 | 9 | 7.5 | No links |
| At a glance | 9 | 9 | 4 | 10 | 8.0 | Div grid, no links |
| Overview | 9 | 9 | 4 | 9 | 7.8 | No links |
| Feature by feature | 9 | 8 | 4 | 9 | 7.5 | API "Tie" unverified |
| Pricing | 9 | 9 | 4 | 10 | 8.0 | No pricing link |
| Strengths and weaknesses | 8 | 8 | 3 | 9 | 7.0 | "Releases are currently unsigned" unsourced |
| Who should choose which | 9 | 9 | 3 | 9 | 7.5 | No sources |
| FAQs | 9 | 9 | 4 | 9 | 7.8 | No links |
| Sources | 5 | 7 | 1 | 7 | 5.0 | Names no URLs |

## Claims spot-checked
Re-used from score-1 (same day, 2026-12-17); Pro price re-fetched this run.
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Pro $499 | "$499" (2 hits, re-fetched) | portswigger.net/burp/pro | Correct |
| 2 | Community: Intruder only a demo | "Burp Intruder (demo)." | portswigger.net/burp/communitydownload | Correct |
| 3 | DAST has SAML SSO, audit trails | "audit trails on every scan... SAML SSO" | portswigger.net/burp/enterprise | Correct |
| 4 | DAST CI triggers | "Jenkins GitHub Actions GitLab CI Azure DevOps" | portswigger.net/burp/enterprise | Correct |
| 5 | Java 17 needed | "Linux versions require Java 17 or higher" | zaproxy.org/download | Correct |
| 6 | "ZAP by Checkmarx" | "ZAP by Checkmarx" | zaproxy.org/download | Correct |
| 7 | Bare Docker image | "The bare image is a very small Docker image" | zaproxy.org/docs/docker/about | Correct |
| 8 | openapi, soap, graphql jobs | job pages listed | zaproxy.org/docs/desktop/addons/automation-framework | Correct |
| 9 | ZAP releases unsigned | not found | zaproxy.org/download | Unknown |
| 10 | DAST pricing not published | JS-rendered | portswigger.net/burp/pricing | Unknown |

## Area details
### 1. Trust and accuracy: 7.0/10
T1 Pass (8 Correct, 2 Unknown) G; T2 Fail (signals: 0 external links, 0 of 7 number blocks sourced) G; T3 Pass G; T4 N/A (no commercial links); T5 Pass G; T6 Partial: visible "updated 2026-12-17" and dateModified match, but the 2026-12-17 diff only reworded the Overview and "Choose" openers and added dateModified, a small change for a date bump G.
### 2. Experience: 4.0/10
E1 Fail (logos only); E2 Partial; E3 Partial; E4 Partial; E5 Unknown (paraphrase search not run); E6 Partial.
### 3. Helpfulness: 10.0/10
H1-H6 Pass (intro 89 words; verdict before 12%).
### 4. Reviews guidance (compare): 9.2/10
Winner up front Pass; criteria side by side Pass; per-criterion winner Pass; cons both Pass; equivalent-tier pricing Partial; pick neither Pass ("Pick neither if you need source code or dependency scanning.").
### 5. Coverage: 10.0/10
Q1-Q5 Pass (fan-out from memory, 75%+ answered).
### 6. AI extraction: 9.2/10
X1 Pass (832 raw words); X2 Partial (16 div rows); X3 Pass ("Burp Suite is a web security testing toolkit from PortSwigger"; signals: no pronoun openers); X4-X6 Pass.
### 7. Authorship: 10.0/10
A1, A2, A3, A5 Pass; A4 Unknown.
### 8. Writing: 10.0/10
W1 Pass (1 over cap, author bio); W2-W6 Pass.
### 9. Freshness: 10.0/10
F1-F5 Pass (dateModified now present and matching; prices checked 2026-11-15).
### 10. SEO: 8.6/10
S1-S6 Pass (S5 now has dateModified); S7 Fail (only internal link is the author page).

## Sub-questions (memory fan-out)
burp suite price: Yes (Pricing) ; is burp suite free: Yes (FAQ) ; can zap run in ci/cd: Yes (FAQ) ; zap api scanning: Yes (FAQ) ; burp suite dast sso: Yes (Team and admin) ; who maintains zap: Partly (Overview) ; burp suite alternatives: No.

## Off-page (not scored)
Reputation and paraphrase searches not run. Rankings and AI citations cannot be measured while noindex.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 8.0 | 7.0 | -1.0 |
| Reviews guidance | 7.5 | 9.2 | +1.7 |
| AI extraction | 8.3 | 9.2 | +0.9 |
| Freshness | 8.0 | 10.0 | +2.0 |
| SEO | 7.9 | 8.6 | +0.7 |
| Overall | 82 | 84 | +2 |
Done: X3 openers, F2/S5 dateModified, pick-neither line present. Not done: T2 source links, S7, pricing tier, E4, E6. T6 newly Partial because of the date bump.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
