# Article score: Playwright vs Selenium 2026

Source: playwright-vs-selenium/index.html · Type: compare · Primary query: playwright vs selenium (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 1

## Overall: 85/100 (Strong)
No veto applies. (Unrounded 84.5, so the page sits right on the Strong/Good line.)
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until the house `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, H | High | 0 external source links (house links rule) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | High | No first-hand captures; rubric not published |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | High | None |
| 4 | Reviews guidance (compare) | 12 | 7.5 | 9.0 | G | High | No "pick neither"; ties carry no reason |
| 5 | Coverage | 10 | 10.0 | 10.0 | S, G | High | Speed/flakiness and migration only implied |
| 6 | AI extraction | 10 | 8.3 | 8.3 | S, S? | High | Div grid; no citations in sections |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | Medium | None |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, G, O | High | 5 paragraphs over cap |
| 9 | Freshness | 4 | 10.0 | 4.0 | G, S, H | High | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | High | None |
| | **Total** | 100 | | **84.5 → 85** | | | |

## Vetoes
None. Signals: "Testing claims: none", "Excluded vendors: none", no affiliate or sponsored links; all 10 spot-checks Correct.

## 3 fastest wins
1. Add "Choose neither if" (C6): +2.0 pts · S · end of "Who should choose which", after "Choose Selenium if".
   Paste-ready: "### Choose neither if\nyou need real iOS or Android devices rather than emulation. Selenium's Safari page points iOS Safari automation to a separate project, so look at [NEEDS SOURCE: mobile tool from /automation-testing-tools/]."
2. Give each tie a reason (C3): +1.0 pt · S · after each "Winner Tie ." in Feature by feature (4 places). Example for Browser coverage:
   Paste-ready: "Winner Tie, Playwright adds WebKit and bundled browsers, Selenium adds branded Safari and Firefox."
3. Split the 5 over-cap paragraphs (W1): +0.5 pts · S · FAQs (4) and the author bio in Sources. Example, FAQ "Is Playwright better than Selenium?": end paragraph after "come with Playwright." and start a new one at "The two tie on our waiting…".

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | C6 | Add "Choose neither if" | Who should choose which | 2.0 | S |
| 2 | C3 | One-clause reason per tie | Feature by feature, 4 ties | 1.0 | S |
| 3 | W1 | Split 5 over-cap paragraphs | FAQs, author bio | 0.5 | S |
| 4 | T4 | Short visible disclosure ("no sponsored or affiliate links on this page") | under byline | 1.5 | S, but see house rule (banned policy phrases): [NEEDS HUMAN INPUT: approved wording] |
| 5 | T3 | Replace soft cons ("Selenium pros: Safari driver ships with macOS" is fine; "Component tests need a gallery page you own" is weak) with a price/limit con, e.g. Workspaces per-minute billing | Playwright cons | 1.5 | S |
| 6 | E3 | Back each pick with the doc fact inline (e.g. Ruby binding, Safari patch quote) | Who should choose which | 1.2 | S |
| 7 | E6 | Publish the rubric behind "1 / 4 tied / 0" | Feature by feature intro | 1.2 | M |
| 8 | E2 | State criteria count, sources and dates in a "How we compared" line | Sources | 1.2 | M |
| 9 | X5 | Add versions (Playwright 1.66, Selenium 4.6+ driver note already present) | Overview | 0.8 | S |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual claims link to primary sources (0 external links on page) | Commit 1a0a5ec "links rule: no inline vendor links, one Sources line"; the Sources section here has no links at all | 3.0 |
| E1 | Own captures of products in use | page-structures.md 1.4 (public page captures) | 2.3 |
| X2 | Real `<table>` for At a glance and Pricing | Compare template builds grids from divs (19 div rows) | 0.8 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 10 | 9 | 6 | 9 | 8.5 | No link behind facts |
| At a glance | 9 | 9 | 5 | 10 | 8.3 | Div grid, uncited |
| Overview | 7 | 9 | 7 | 8 | 7.8 | Definitions only, no versions |
| Feature by feature | 8 | 8 | 8 | 8 | 8.0 | Ties without reasons |
| Pricing | 9 | 9 | 7 | 7 | 8.0 | Repetitive $0 rows |
| Strengths and weaknesses | 8 | 8 | 4 | 9 | 7.3 | Bullets uncited |
| Who should choose which | 10 | 8 | 4 | 10 | 8.0 | No "neither" |
| FAQs | 9 | 9 | 8 | 8 | 8.5 | Over-cap paragraphs |
| Sources | 5 | 7 | 3 | 7 | 5.5 | No URLs listed |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | "three Playwright Test Agents out of the box" | "Playwright comes with three Playwright Test Agents out of the box: planner, generator and healer" | https://playwright.dev/docs/test-agents | Correct |
| 2 | Playwright can't drive branded Safari | "Playwright doesn't work with the branded version of Safari since it relies on patches." | https://playwright.dev/docs/browsers | Correct |
| 3 | Selenium Grid support is experimental, risk of breaking | "Note this feature is experimental… There is a risk of Playwright integration with Selenium Grid Hub breaking" | https://playwright.dev/docs/selenium-grid | Correct |
| 4 | No driver downloads from Selenium 4.6 | "From Selenium 4.6 onwards you no longer need to download or manage browser drivers." | https://www.selenium.dev/documentation/webdriver/getting_started/ | Correct |
| 5 | Workspaces trial: first 100 test minutes, 30 days (price) | "30 Day free trial (First 100 test minutes)" | https://azure.microsoft.com/en-us/pricing/details/app-testing/ | Correct |
| 6 | Billed by the second | "We bill this time by the second" | same | Correct |
| 7 | Playwright can shard across machines | "Playwright Test can shard a test suite, so that it can be executed on multiple machines" | https://playwright.dev/docs/test-parallel | Correct |
| 8 | Selenium implicit wait "built-in way to automatically wait" | "Selenium has a built-in way to automatically wait for elements called an implicit wait" | https://www.selenium.dev/documentation/webdriver/waits/ | Correct |
| 9 | Selenium IDE records "a user's actions in the browser" | "records a user's actions in the browser using existing Selenium commands" | https://www.selenium.dev/documentation/ide/ | Correct |
| 10 | Selenium is Apache 2.0, $0 | "All code and documentation originating from the Selenium project is licensed under the Apache 2.0 license" | https://www.selenium.dev/documentation/about/copyright/ | Correct |

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 10/10 Correct | G |
| T2 | Fail | Signals: "external 0"; claims quote docs but never link (house-rule decision) | G |
| T3 | Pass | Cons: "Can't drive branded Firefox or Safari"; "Assertions and reports come from your test runner" | G |
| T4 | Partial | Signals: "Disclosure text: none found"; no commercial links exist, so no veto | G, H |
| T5 | Pass | No superlatives; ranking framed as "on our rubric" | G |
| T6 | Pass | Updated 2026-12-05 = dateModified; later commits (8cf0396, 911dc7e) only meta/OG tags | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Only logos (empty alt); "reviewed from official docs and pricing" | G |
| E2 | Partial | Sources: "built this page from each vendor's official pricing pages, documentation…" no criteria count or rubric | G |
| E3 | Partial | "Choose Selenium if you must test branded Safari, write tests in Ruby" backed by doc facts, no first-hand | G |
| E4 | Pass | Grid "experimental… risk of breaking"; mixing waits warning; Safari patch limit | G |
| E5 | Pass | Quoted search for "Pick Selenium if you need branded Safari, Ruby scripts or a self-hosted Grid": no match elsewhere | G |
| E6 | Partial | "1 Playwright 4 tied 0 Selenium" own scoring, but rubric unpublished | G |

### 3. Helpfulness and intent: 10/10
H1 Pass (honest, current year). H2 Pass: verdict "Pick Playwright if…" in intro (<9%). H3 Pass: 89 words before H2. H4 Pass: price, languages, browsers, who-for. H5 Pass: winner by use case. H6 Pass: no ad slots.

### 4. Reviews guidance (compare): 7.5/10
| Item | Rating | Evidence |
|---|---|---|
| Winner by use case up front | Pass | "Pick Playwright if… Pick Selenium if…" |
| Criteria side by side | Pass | At a glance, 10 rows |
| Winner per criterion with reason | Partial | "Winner Tie ." x4 with no reason |
| Cons for both | Pass | 3 cons each |
| Pricing at equivalent tier | Pass | Free/Entry/Mid/High/Team/Enterprise rows |
| When to pick neither | Fail | absent |

### 5. Coverage: 10/10
Q1 Pass (title, H1, FAQ H2 use "Playwright vs Selenium"). Q2 Pass (9.5/11 = 86%). Q3 Pass. Q4 Pass. Q5 Pass.

### 6. AI extraction: 8.3/10
X1 Pass (1009 words in raw HTML). X2 Partial (19 div rows). X3 Pass (no pronoun openers). X4 Pass ("Selenium is an umbrella project…"). X5 Partial (facts quoted, 0 citations in blocks). X6 Pass (0 hype words).

### 7. Expertise and authorship: 10/10
A1 Pass (Sameer Misger). A2 Pass (/authors/sameer-misger/ exists). A3 Pass (W3C WebDriver, sharding, implicit/explicit waits). A4 Pass (modest bio: "Java developer since 2012"). A5 Pass.

### 8. Writing and house style: 9.2/10
W1 Partial (5 over cap). W2-W6 Pass (0 em dashes, 0 banned words, 0 invisible chars, compare layout, no repetition).

### 9. Freshness: 10/10
F1-F5 Pass (updated and prices checked 2026-12-05, 12 days ago, match JSON-LD).

### 10. On-page SEO: 10/10
S1-S7 Pass (one H1, self canonical, FAQPage JSON-LD matches 4 FAQs, decorative logos empty alt, internal links to /automation-testing-tools/ and Cypress vs Playwright).

## Sub-questions (inferred; memory fan-out was empty, search added none)
| Sub-question | Answered? | Where |
|---|---|---|
| Is Playwright better than Selenium? | Yes | FAQ |
| Which is free / pricing? | Yes | Pricing |
| Which languages does each support? | Yes | At a glance |
| Browser support, Safari? | Yes | Browser coverage |
| Parallel runs and CI? | Yes | Parallel runs |
| Can Playwright use Selenium Grid? | Yes | FAQ |
| Driver management? | Yes | FAQ |
| Mobile testing? | Yes | FAQ |
| Debugging and flaky waits? | Yes | Waiting and debugging |
| Which is faster? | Partly | implied by auto-wait only |
| Migrating Selenium to Playwright? | Partly | Choose Selenium if "already run a Selenium Grid" |

## Off-page (not scored)
"thedevedit" outside its own domain: no results. Under rater guidelines 3.3.5, no reputation information for a small site is neutral. Rankings and AI citations cannot be measured while the page is noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
