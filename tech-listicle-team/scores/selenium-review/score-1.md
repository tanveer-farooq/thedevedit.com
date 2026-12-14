# Article score: Selenium Review 2026: Browsers, Grid, Cost and Verdict

Source: https://thedevedit.com/selenium-review/ · Type: review · Primary query: selenium review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 82/100 (Good)
Eligibility: BLOCKED BY CHOICE. The house `noindex` is the only blocker, so no search engine or AI answer engine can show or cite this page until it is removed. HTTP 200, canonical matches, all crawlers allowed in robots.txt.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 8.0 | 14.4 | G | normal | Zero external links: the doc quotes have no source URLs |
| 2 | Experience and originality | 14 | 6.7 | 9.3 | G | normal | No first-hand evidence (docs-based by design) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | normal | No "not for" line |
| 4 | Reviews guidance fit (review) | 12 | 5.6 | 6.8 | G | normal | No links to docs/downloads; no evidence of use |
| 5 | Coverage | 10 | 9.0 | 9.0 | S, G | normal | H2s don't carry "Selenium review" |
| 6 | AI extraction | 10 | 8.3 | 8.3 | S, S? | normal | Pricing/score grids are divs, not `<table>` |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | normal (A4 Unknown) | Bio specifics not checkable |
| 8 | Writing and house style | 6 | 8.3 | 5.0 | H, G, O | normal | 4 paragraphs over the cap |
| 9 | Freshness | 4 | 10.0 | 4.0 | G, S, H | normal | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | normal | None |
| | **Total** | 100 | | **81.7 → 82** | | | |

## Vetoes
None. No testing claims (signals: "Testing claims: none"), no Wrong buyer facts, no commercial links, title matches page, no excluded vendors, author page exists.

## 3 fastest wins
1. Add linked official sources (R "links to resources", also starts T2): +1.5 pts (and 1 of the steps toward T2's +3.6) · S · Sources section, replace "We built this page from each vendor's official pricing pages, checked on the date in the byline."
   Paste-ready: "We built this review from Selenium's official docs: the [downloads page](https://www.selenium.dev/downloads/), [waits docs](https://www.selenium.dev/documentation/webdriver/waits/), [Grid docs](https://www.selenium.dev/documentation/grid/), [IDE docs](https://www.selenium.dev/documentation/ide/) and [license page](https://www.selenium.dev/documentation/about/copyright/). All were checked on December 11, 2026."
2. Add a "Who it's not for" line (H4; also covers the review item "who it's for and not for", see H4): +1.2 pts · S · after "Who it's for" paragraph.
   Paste-ready: "### Who it's not for\nFront-end teams that want component tests or a built-in runner with traces. The docs show no component-testing mode, so Playwright or Cypress fit better there."
3. Put the query in an H2 (Q1): +1.0 pts · S · rename H2 "The review".
   Paste-ready: "## Selenium review: verdict and fit"

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | R links | Link official docs in Sources (win 1) | Sources | 1.5 | S |
| 2 | H4 | "Who it's not for" (win 2) | The review | 1.17 | S |
| 3 | Q1 | Query wording in an H2 (win 3) | The review H2 | 1.0 | S |
| 4 | W1 | Split the 4 over-cap paragraphs (Authoring speed, Browser coverage, FAQ "Is Selenium free?", author bio) | Score breakdown, FAQ, Sources | 0.5 | S |
| 5 | W3 | "Six languages, including Ruby and Kotlin" vs "Who it's for" listing five; name all six once (Java, Python, C#, Ruby, JavaScript, Kotlin; Kotlin appears in the docs' example tabs) | Pros; Who it's for | 0.5 | S |
| 6 | T2 | Link each doc quote inline to its page (≈14 numeric blocks, 0 sourced). Also fix two quotes not found verbatim: Grid page says "run tests in parallel across multiple machines"; Selenium Manager quote "no longer need to download or manage browser drivers" not found on the page | All sections | 3.6 | M |
| 7 | E3 | Back the verdict with cited docs links per criterion (covered by T2 links) | Why it scores well, Score breakdown | 1.17 (see T2) | M |
| 8 | R changed | Add a short "What changed recently": 4.54 release (Nov 23, 2026, selenium.dev blog) and prior releases [NEEDS SOURCE: release notes items] | after Integrations | 0.75 | M |
| 9 | R alternatives | Expand Alternatives with one concrete difference each (runner, traces, browsers) with links | Alternatives | 0.75 | M |
| 10 | E2 | Method: name the doc pages and date; note it is a single-tool review scored against the shared rubric | under "How we score" | 1.17 | S |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 / R evidence of use | Publisher's own captures of Selenium in use | page-structures.md 1.4 (review images capture public pages) and docs-based method | 2.33 + 1.5 |
| X2 | Real `<table>` for Pricing and Score breakdown | Template builds grids from divs | 0.83 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 5 | 9 | 8.0 | Verdict sentence has no link |
| The review | 8 | 8 | 5 | 9 | 7.5 | Quotes with no URLs |
| Pricing | 9 | 9 | 6 | 9 | 8.3 | "Pricing pages" for a free tool; no link |
| Pros and cons | 8 | 8 | 4 | 9 | 7.3 | Cons uncited |
| Score breakdown | 7 | 7 | 5 | 7 | 6.5 | Rubric math hard to read, over-cap paragraphs |
| Alternatives | 6 | 7 | 3 | 8 | 6.0 | One-liners, no differences sourced |
| FAQs | 10 | 10 | 6 | 9 | 8.8 | No links |
| Sources | 4 | 6 | 1 | 6 | 4.3 | No actual sources listed |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free under Apache 2.0 | "Apache 2.0 license" | https://www.selenium.dev/documentation/about/copyright/ | Correct |
| 2 | Latest 4.54.0, released Nov 23, 2026 | Blog: "Selenium 4.54 Released!", dated November 23, 2026 | https://www.selenium.dev/blog/ | Correct |
| 3 | "Do not mix implicit and explicit waits." | "Do not mix implicit and explicit waits" | https://www.selenium.dev/documentation/webdriver/waits/ | Correct |
| 4 | safaridriver installed with macOS | "installed with the Operating System" | https://www.selenium.dev/documentation/webdriver/browsers/safari/ | Correct |
| 5 | IDE: standalone recorder for Windows, macOS, Linux, $0 | "standalone application that records a user's actions"; "standalone application for Windows, macOS and Linux" | /documentation/ide/, /downloads/ | Correct |
| 6 | Commercial support sold by third parties | "many commercial services have sprouted up..." | https://www.selenium.dev/support/ | Correct |
| 7 | Grid "runs test suites in parallel against multiple machines" | "run tests in parallel across multiple machines" | https://www.selenium.dev/documentation/grid/ | Correct (quote not verbatim) |
| 8 | Selenium Manager: "no longer need to download or manage browser drivers" | Page: "official driver manager of the Selenium project... shipped out of the box"; quoted phrase not found | https://www.selenium.dev/documentation/selenium_manager/ | Unsupported (as a quote) |
| 9 | Implicit wait default is 0 | Not found in fetched text | /documentation/webdriver/waits/ | Unknown |

Totals: 7 Correct / 0 Wrong / 0 Outdated / 1 Unsupported / 1 Unknown.

## Area details
### 1. Trust and accuracy: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | No Wrong or Outdated in 9 checks | G |
| T2 | Fail | signals: external links 0; 14 numeric blocks, 0 sourced | G |
| T3 | Pass | Cons: "No built-in test runner; bring your own." "Failure screenshots need your own hook." | G |
| T4 | N/A | No commercial links (rel=sponsored 0, affiliate 0); "Listing is free." | G, H |
| T5 | Pass | No superlatives; signals hype words none | G |
| T6 | Pass | Visible 2026-12-07 = JSON-LD dateModified | G |

### 2. Experience and originality: 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Only logos and author photo; "reviewed from official docs and pricing" | G |
| E2 | Partial | "How we score: each criterion is rated 1 to 10 from vendor docs and pricing pages" + rubric; no list of pages or check date in Sources | G |
| E3 | Partial | Verdict reasons cite docs quotes, no links, no first-hand evidence | G |
| E4 | Pass | "MCP servers 'are third-party projects rather than part of the Selenium project'" | G |
| E5 | Pass | Exact-phrase search found no copy | G |
| E6 | Pass | Own weighted score against a published rubric (Score breakdown) | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "Selenium review 2026" matches page | G |
| H2 | Pass | Verdict in intro at ~5% | S |
| H3 | Pass | 73 words before first H2, verdict included | O |
| H4 | Partial | Price and fit present; no "not for" | G |
| H5 | Pass | Verdict, pros/cons, score, FAQ | G |
| H6 | Pass | Only a free submission prompt at end | G |

### 4. Reviews guidance (review): 5.6/10
| Item | Rating | Evidence |
|---|---|---|
| Verdict up front | Pass | "Selenium suits teams that want W3C WebDriver tests..." |
| For / not for | Partial | Only "Who it's for" (see H4) |
| Evidence of use | Fail | None (house-rule decision) |
| Pros and cons | Pass | 4 + 4 |
| Pricing with date | Pass | "Prices as of December 2026" |
| How it changed | Partial | Only latest version in FAQ |
| Comparison with alternatives | Partial | One-line entries |
| Links to resources | Fail | 0 external links |

### 5. Coverage: 9.0/10
Q1 Partial (title, H1 yes; no H2 with the query) · Q2 Pass (75%) · Q3 Pass · Q4 Pass · Q5 Pass.

### 6. AI extraction: 8.3/10
X1 Pass (786 words in raw HTML) · X2 Partial (signals: "comparison built from divs") · X3 Pass (no pronoun openers) · X4 Pass ("Selenium is a free, open-source W3C WebDriver project...") · X5 Partial (facts present, no citations; see T2) · X6 Pass.

### 7. Expertise and authorship: 10.0/10
A1 Pass (Sameer Misger) · A2 Pass (/authors/sameer-misger/ exists) · A3 Pass (W3C WebDriver, implicit/explicit waits, Hub and Node) · A4 Unknown (employer/role in Saudi Arabia not checkable) · A5 Pass.

### 8. Writing and house style: 8.3/10
W1 Partial (4 over cap) · W2 Pass (0 em dashes, no banned words) · W3 Partial ("Six languages" vs five listed) · W4 Pass · W5 Pass · W6 Pass.

### 9. Freshness: 10/10
F1-F5 Pass (updated 2026-12-07, 4 days; "Prices as of December 2026").

### 10. On-page SEO: 10/10
S1-S7 Pass (one H1, no skips, canonical self, JSON-LD Article+FAQPage parses, logo alts empty as decorative, 6 internal links).

## Sub-questions
Source: search (top results G2, softwarereviews, momentic "future relevance", dev.to Playwright vs Selenium) plus inferred.
| Sub-question | Answered? | Where |
|---|---|---|
| Is Selenium free? (search) | Yes | FAQ, Pricing |
| What is Selenium Grid? | Yes | Standout features, Pricing |
| What is Selenium IDE? | Yes | Standout features |
| Selenium alternatives | Partly | Alternatives |
| Selenium vs Playwright (search) | Partly | Alternatives link |
| Latest version | Yes | FAQ |
| Is Selenium hard to learn? (search) | No | none |
| Which languages? | Yes | Who it's for, Pros |
| Mobile testing / Appium | Partly | FAQ Safari |
| Safari support | Yes | FAQ |
| CI and Docker | Yes | Score breakdown, Integrations |
| Is Selenium still relevant in 2026? (search) | Partly | Verdict |

## Off-page (not scored)
"thedevedit" -site search found no mentions. Per rater guidelines 3.3.5, no reputation information for a small site is neutral. Rankings and AI citations cannot be measured while the page is noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
