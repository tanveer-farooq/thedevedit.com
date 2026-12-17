# Article score: Burp Suite vs OWASP ZAP 2026

Source: burp-suite-vs-owasp-zap/index.html · Type: compare · Primary query: burp suite vs owasp zap (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 1

## Overall: 82/100 (Good)
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 8.0 | 14.4 | G | normal | No external source links at all (T2) |
| 2 | Experience and originality | 14 | 4.0 | 5.6 | G | normal | Docs-based, no captures of use (E1) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,O | normal | None |
| 4 | Reviews guidance (compare) | 12 | 7.5 | 9.0 | G | normal | No "pick neither" guidance |
| 5 | Coverage | 10 | 10.0 | 10.0 | S,G | normal | Alternatives and learning curve not covered |
| 6 | AI extraction | 10 | 8.3 | 8.3 | S,S? | normal | Div grid, not `<table>` |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | normal (A4 Unknown) | Bio claims unverifiable |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H,G,O | normal | None |
| 9 | Freshness | 4 | 8.0 | 3.2 | G,S,H | normal | No JSON-LD dateModified |
| 10 | On-page SEO and schema | 4 | 7.9 | 3.1 | G,O | normal | No internal links to hubs/reviews |
| | Total | 100 | | 81.6 -> 82 | | | |

## Vetoes
None. Signals flagged "Intruder" (excluded vendor intruder.io), but on this page Intruder is Burp Suite's own tool ("Intruder is only a demo"), not the vendor. False positive, no V5.

## 3 fastest wins
1. R: add "when to pick neither": +2.0 pts · S · end of "Who should choose which"
   Paste-ready: "Pick neither if you need hosted, scheduled DAST at a published price. Burp Suite DAST pricing is not published, and ZAP has no hosted console in its docs."
2. X3: make overview openings stand alone: +0.83 pts · S · Overview, replace "is a web security testing toolkit from PortSwigger..." and "is a free, open source web app scanner..."
   Paste-ready: "Burp Suite is a web security testing toolkit from PortSwigger, sold as Community Edition, Professional and Burp Suite DAST." / "OWASP ZAP is a free, open source web app scanner, and its site footer reads \"ZAP by Checkmarx\"." (same fix for "Choose ... if" openers: "Choose Burp Suite if pentesters need...")
3. F2: add `"dateModified": "2026-11-15"` (and `datePublished`) to the Article JSON-LD: +0.8 pts · S · `<script type="application/ld+json">` Article block

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | R6 compare "pick neither" | Add pick-neither line | Who should choose which | 2.0 | S |
| 2 | X3 | Name the tool in first sentence of Overview and Choose blocks | Overview, Who should choose which | 0.83 | S |
| 3 | F2 | Add dateModified to JSON-LD | head | 0.8 | S |
| 4 | T2 | Link each claim to its primary page: portswigger.net/burp/pro ($499), portswigger.net/burp/communitydownload ("Burp Intruder (demo)"), portswigger.net/burp/enterprise (SAML SSO, Jenkins/GitLab CI/Azure DevOps), zaproxy.org/download (Java 17), zaproxy.org/docs/docker/about (bare image), zaproxy.org/docs/desktop/addons/automation-framework (openapi/soap/graphql). Sources section lists no URLs | Sources section + inline | 3.6 | M |
| 5 | S7 | Link to the related security hub/best-DAST list and any Burp/ZAP pages | body | 0.57 | S |
| 6 | E4 | Add what changed recently (ZAP now "by Checkmarx", release-signing status) with dates `[NEEDS SOURCE: ZAP release-signing note]` | Overview / cons | 1.4 | M |
| 7 | R pricing tier | State ZAP has no equivalent to DAST and compare Pro $499 vs ZAP free per seat | Pricing | 1.0 | M |
| 8 | E6 | Original compiled data, e.g. dated table of documented CI integrations/job types counted per tool (raises E4/E6, not E1) | Feature by feature | 1.4 | M |
| 9 | S5 | Add dates to JSON-LD (done with #3) | head | 0.29 | S |
| 10 | E3 | First-hand evidence per pick `[NEEDS HUMAN INPUT: real captures]` | Who should choose which | 1.4 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Captures of the products in use | page-structures.md 1.4 (public page captures) / docs-based method | 2.8 |
| E2 | Rubric criteria and weights ("scored on the same rubric" is stated, not shown) | Page structure does not publish weights | 1.4 |
| X2 | Real `<table>` with header row | Compare template builds a role="table" div grid | 0.83 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro/verdict | 9 | 8 | 4 | 9 | 7.5 | No links |
| At a glance | 9 | 9 | 4 | 10 | 8.0 | Div grid, no links |
| Overview | 8 | 5 | 4 | 9 | 6.5 | Opens with "is a..." |
| Feature by feature | 9 | 8 | 4 | 9 | 7.5 | API winner "Tie" is unverified, not a tie |
| Pricing | 9 | 9 | 4 | 10 | 8.0 | No link to pricing page |
| Strengths and weaknesses | 8 | 8 | 3 | 9 | 7.0 | "Releases are currently unsigned" unsourced |
| Who should choose which | 8 | 5 | 3 | 9 | 6.3 | Fragments, no pick-neither |
| FAQs | 9 | 9 | 4 | 9 | 7.8 | No links |
| Sources | 5 | 7 | 1 | 7 | 5.0 | Names no URLs |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Pro $499 | "BUY NOW - $499" | portswigger.net/burp/pro | Correct |
| 2 | Community: Intruder only a demo | "Burp Intruder (demo)." | portswigger.net/burp/communitydownload | Correct |
| 3 | DAST has SAML SSO, audit trails | "audit trails on every scan... SAML SSO into your identity provider" | portswigger.net/burp/enterprise | Correct |
| 4 | DAST triggers from Jenkins, GitLab CI, Azure DevOps | "CI/CD pipelines Jenkins GitHub Actions GitLab CI Azure DevOps" | portswigger.net/burp/enterprise | Correct |
| 5 | Windows/Linux need Java 17 | "and Linux versions require Java 17 or higher to run" | zaproxy.org/download | Correct |
| 6 | Footer reads "ZAP by Checkmarx" | "ZAP by Checkmarx" | zaproxy.org/download | Correct |
| 7 | Bare Docker image for CI | "The bare image is a very small Docker image..." | zaproxy.org/docs/docker/about | Correct |
| 8 | openapi, soap, graphql jobs | Job pages for OpenAPI, SOAP, GraphQL listed | zaproxy.org/docs/desktop/addons/automation-framework | Correct |
| 9 | ZAP releases currently unsigned | not found on download page | zaproxy.org/download | Unknown |
| 10 | DAST pricing not published | pricing pages render by JavaScript | portswigger.net/burp/pricing | Unknown |

## Area details
### 1. Trust and accuracy: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 8 Correct, 0 Wrong, 2 Unknown | G |
| T2 | Fail | signals: external links 0; 7 number blocks, 0 sourced | G |
| T3 | Pass | "DAST pricing is not published"; "Windows and Linux builds need Java 17" | G |
| T4 | N/A | no sponsored/affiliate links (signals rel=sponsored 0) | G,H |
| T5 | Pass | no superlatives | G |
| T6 | Pass | visible "Updated NOV 15, 2026" matches prices-checked date | G |
### 2. Experience: 4.0/10
| E1 Fail (logos only) | E2 Partial ("from their official docs... same rubric", no count/criteria weights) | E3 Partial (doc-fact reasons) | E4 Partial (Checkmarx, Java 17, unsigned) | E5 Unknown (paraphrase search not run) | E6 Partial (feature-win tally is own; rest copied facts) |
### 3. Helpfulness: 10.0/10
H1 Pass, H2 Pass (verdict before 12%), H3 Pass (89 words intro), H4 Pass, H5 Pass (winner by use case), H6 Pass.
### 4. Reviews guidance (compare): 7.5/10
Winner up front Pass; criteria side by side Pass; per-criterion winner with reason Pass; cons both Pass; equivalent-tier pricing Partial; pick neither Fail.
### 5. Coverage: 10.0/10
Q1-Q5 Pass (Q2 at 75%).
### 6. AI extraction: 8.3/10
X1 Pass (797 words in raw HTML), X2 Partial (16 div rows), X3 Partial (Overview "is a web security testing toolkit..."), X4 Pass, X5 Pass on specifics (sourcing see T2), X6 Pass.
### 7. Authorship: 10.0/10
A1 Pass, A2 Pass (authors/zaid-bin-ashraf/ exists), A3 Pass, A4 Unknown ("11 years and 100+ penetration tests" not checkable), A5 Pass.
### 8. Writing: 10.0/10
W1 Pass (1 over cap: author bio), W2 Pass (0 em dashes, 0 banned), W3 Pass (fragments see X3), W4 Pass, W5 Pass, W6 Pass.
### 9. Freshness: 8.0/10
F1 Pass, F2 Fail (JSON-LD dateModified missing), F3 Pass (32 days), F4 Pass, F5 Pass.
### 10. SEO: 7.9/10
S1-S4 Pass, S5 Partial (no dates in Article), S6 Pass (logos empty alt), S7 Fail (only internal link is the author page).

## Sub-questions (inferred)
| Sub-question | Answered? | Where |
|---|---|---|
| Price of each | Yes | Pricing |
| Is Burp free | Yes | FAQ |
| CI/CD | Yes | Feature, FAQ |
| API scanning | Yes | Feature, FAQ |
| Manual testing | Yes | Feature |
| Enterprise/SSO | Yes | Team and admin |
| Deployment | Yes | Glance |
| Who maintains ZAP now | Partly | Overview |
| Alternatives | No | - |
| Learning curve | No | - |

## Off-page (not scored)
Reputation and paraphrase searches not run this cycle. Rankings and AI citations cannot be measured while the page is noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
