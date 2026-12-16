# Article score: The 7 best Cypress alternatives for 2026

Source: cypress-alternatives/index.html (live URL https://thedevedit.com/cypress-alternatives/) · Type: alternatives · Primary query: cypress alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 83/100 (Good)
No veto applies, so the score is not capped.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed. Every crawler in robots.txt is allowed, and all 3,177 main words are in the raw HTML.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 6.7 | 12.0 | G,G,G,G,G,G | normal | No source links (house rule), plus one outdated Katalon price and a wrong Python version |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G,G,G,G,G,G | normal | No first-hand captures (banned on alternatives pages by design) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,G,G,G,G | normal | None |
| 4 | Fit with reviews guidance | 12 | 8.1 | 9.8 | G x8 | normal | The comparison grid shows only price; few version or change notes |
| 5 | Coverage of sub-questions | 10 | 10.0 | 10.0 | S,S,S,G,S | normal | Migration effort is not covered (79% of sub-questions answered) |
| 6 | Easy for AI to extract | 10 | 10.0 | 10.0 | S,S,S,S,S?,S | normal | None |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G,G,G,G (A4 Unknown) | normal | The bio shows no test-automation background |
| 8 | Writing and house style | 6 | 8.3 | 5.0 | H,H,G,H,H,O | normal | 4 paragraphs over the cap; one sentence starts with "its" in lower case |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G,G,S,H,G | normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G x7 | normal | No links to the live Cypress, Selenium and Katalon reviews |
| | **Total** | **100** | | **82.8 → 83** | | | |

## Vetoes
None.
- V1: signals report "Testing claims: none". The method says "No tool was installed, run or benchmarked" (dek and method section).
- V2: one claim is Wrong (Robot Framework Browser's minimum Python version). That is a system requirement, not a price, plan, limit or certification, so it does not trigger V2. The Katalon price is Outdated, not Wrong (see claim 3).
- V3: there are no sponsored or affiliate links (rel=sponsored 0, affiliate-looking URLs none).
- V4: the H1 count (7) matches the 7 listings, and 2026 is the current year.
- V5: no vendor from excluded-vendors.md appears. BrowserStack, Microsoft, Google and DevExpress are not on the list.
- V6: the author page exists. Its credentials are Unknown (A4), not shown to be invented.

## 3 fastest wins
1. **T1: correct the Katalon Professional price** (1 of 2 fixes needed for T1): +0.75 pts · S · the comparison table's Katalon row, the Katalon opening summary paragraph 2, the Katalon "Pricing" field and FAQ "Do Cypress alternatives cost money?" (visible text and JSON-LD).
   Paste-ready (table cell, replaces "Professional $1,800/seat/year, billed annually"): "Professional $1,000/seat/year, billed annually (offer ends Jan 31, 2027)"
   Paste-ready (summary paragraph 2, replaces "As of Dec 2026, Professional costs $1,800 per seat per year for the first five seats, about $150 a month."): "As of Dec 2026, Professional costs $1,000 per seat per year for the first five seats, a limited-time offer until Jan 31, 2027. Parallel execution is not included on the Free plan."
   Paste-ready (Pricing field, replaces the whole field): "As of December 2026, Professional is "$1,000 / seat / year" for the first five seats, billed annually, as a limited-time offer until January 31, 2027, per the pricing page. Free runs tests locally."
   Source: katalon.com/pricing, checked 2026-12-16: "$1,000 / seat / year for your first 5 seats … Limited-time special offer Until January 31, 2027".
2. **T1: correct Robot Framework Browser's Python requirement** (2 of 2 fixes needed for T1): +0.75 pts · S · Robot Framework Browser "Cons", first bullet, and FAQ "Is there a Cypress alternative for Python or Java teams?" (visible text and JSON-LD).
   Paste-ready (Cons bullet, replaces "Needs Python 3.10 or newer."): "Needs Python 3.11 or newer."
   Paste-ready (FAQ, replaces "runs on Python 3.10 or newer"): "runs on Python 3.11 or newer"
   Source: pypi.org/pypi/robotframework-browser, checked 2026-12-16: Requires-Python ">=3.11" for 21.0.0 (uploaded 2026-11-01) and 21.1.0 (2026-11-23).
3. **F2: add `dateModified` to the JSON-LD**: +0.8 pts · S · the `Article` object in the head JSON-LD, after `"datePublished": "2026-12-05",`.
   Paste-ready: `"dateModified": "2026-12-05",`
   If you also make fixes 1 and 2 (a real content change), set this and the visible "Updated" date to the day you make them. Add "Katalon re-checked <date>" to the price note, because only the Katalon and Cypress prices were re-checked in this run.

All S fixes together (F2, both T1 fixes, W1, W3 and S7) take the page from 82.8 to about 86.4 (Strong).

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | F2 | Add `"dateModified"` to the Article JSON-LD (fastest win 3) | Head JSON-LD | +0.80 | S |
| 2 | T1 | Katalon Professional: $1,800 → $1,000/seat/year, offer until Jan 31, 2027; "about $150 a month" → drop it, or use "about $84 a month" as the pricing page states (fastest win 1). 1 of 2 fixes needed for T1 | Table row 06, Katalon summary, Pricing field, FAQ 4 (visible and JSON-LD) | +0.75 | S |
| 3 | T1 | Python 3.10 → 3.11 (fastest win 2). 2 of 2 fixes needed for T1 | Robot Framework Browser Cons; FAQ 2 (visible and JSON-LD) | +0.75 | S |
| 4 | W1 | Split the 3 FAQ answers that run 3 sentences into two paragraphs each, and mirror them in the JSON-LD. Paste-ready text is in W1 below | FAQs 2, 4, 5 | +0.50 | S |
| 5 | W3 | Reason 02 starts with a lower-case pronoun left behind by the 2026-12-11 link removal. Replace "its trade-offs page says" with "Cypress's trade-offs page says" | Why teams look for Cypress alternatives, 02 | +0.50 | S |
| 6 | S7 | Add the live reviews to the "More from TheDevEdit" box: "Cypress review" (/cypress-review/), "Selenium review" (/selenium-review/), "Katalon review" (/katalon-review/) | More from TheDevEdit box | +0.29 | S |
| 7 | R5 | Add the current version to each "As of Dec 2026" summary. Verified: Playwright 1.66.0, Selenium 4.55.0 and Robot Framework Browser 21.1.0 (PyPI, 2026-12-16). Others: [NEEDS SOURCE: current Nightwatch, TestCafe, Katalon Studio and Puppeteer versions and release dates] | Opening summary paragraph 2 of each listing | +0.75 | M |
| 8 | R8 | Explain the order in words, as section 0 "Score" asks: one sentence per listing naming the criterion that put it above the next tool. Paste-ready pattern for Selenium's "Why we picked it": "It ranks above TestCafe because [NEEDS SOURCE: the rubric criterion from research.md that separated them]." | "Why we picked it", listings 2 to 7 | +0.75 | M |
| 9 | A2 | Add test-automation background to the author bio, only if true: [NEEDS HUMAN INPUT: real Selenium, Playwright or other test-automation work Sameer has done] | authors/sameer-misger (author data) | +1.00 | L |

Points per item: Trust 3.0, Experience 2.33, Helpfulness 2.33, Reviews 1.5, Coverage 2.0, AI 1.67, Expertise 2.0 (4 rated), Writing 1.0, Freshness 0.8, SEO 0.57. A Partial recovers half of that.

W1 paste-ready (each `/` marks a new paragraph):
- FAQ 2: "Yes. Playwright has official Python and Java versions, Selenium adds C# and Ruby, and Robot Framework Browser runs on Python 3.11 or newer." / "Our Playwright vs Selenium comparison weighs the two biggest options."
- FAQ 4: "Six of the seven are free, open-source projects as of December 2026; Katalon Studio Professional is $1,000 per seat per year until January 31, 2027. Cypress Cloud's Team plan starts at $67 a month, billed annually." / "For hosted browser and device grids, see our BrowserStack alternatives."
- FAQ 5: "Yes, Playwright and Katalon Studio both document AI test authoring. Playwright's generator agent "transforms the Markdown plan into the Playwright Test files," per its agents docs." / "Katalon Studio's AI agents generate scripts from natural language on paid plans."

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims linked to primary sources. Today only 2 of 13 number-bearing blocks carry a link, and the Sources section names no pages | page-structures.md section 0 "Links and sources" (2026-12-11): no inline vendor links, and a Sources sentence without links. The `src-list` under Sources is allowed on review pages only (2026-12-14). Extending that list to alternatives pages would move T2 from Fail to at least Partial | 3.0 (Fail → Pass) |
| T4 | A visible statement of commercial relationships, even "none" | The 2026-12-11 commit "drop disclaimer lines" emptied the third note in the 4.2 strip; the disclosure line "No sponsored placements or affiliate links on this page." is ruled for reviews only (2026-12-14). Extending that same approved line to alternatives pages would pass T4 | 1.5 |
| E1 | The publisher's own captures of each product in use. Honest route: [NEEDS HUMAN INPUT: dated screenshots the author takes of each framework running, only if actually done] | page-structures.md section 4 "Not on the page: … screenshots"; 1.4 review images show public product pages | 2.33 |
| E3 | Each "best for" backed by first-hand evidence (today it is backed by doc quotes, which is Partial) | Same as E1: depends on real captures, which section 4 excludes | 1.17 |
| E2 | Method states how many tools were considered (it gives criteria, sources, the date and the docs-based basis) | Known E2/R8 conflict: section 4.6 caps the lead at 35 words (now 32) and keeps the longlist and weights in research.md. Paste-ready if allowed: "We considered [NEEDS SOURCE: longlist count from research.md] tools and kept 7." | 1.17 |
| R3 + E6 | A cross-tool comparison with numbers on the five criteria (browsers, languages, free cross-machine parallel runs, Docker image, first paid plan). This is also original compiled data (E6) | Section 4.2: the table has Rank, Tool and Pricing columns, "No other columns"; section 4 "Not on the page: … a separate comparison-table section" | 0.75 (R3) + 1.17 (E6) |
| R8 (weights part) | Why #1 is #1 through scores or explicit weights | Section 0 "Score" and 4.6: no weights or scoring on alternatives pages. The in-words fix (#8 above) is allowed and is ranked there | (included in #8) |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching from card and short answer | 9 | 8 | 5 | 9 | 7.8 | Katalon $1,800 is outdated; no source links |
| Playwright | 9 | 9 | 6 | 9 | 8.3 | Facts are attributed ("per the sharding docs") but not linked; no version |
| Robot Framework Browser | 8 | 9 | 6 | 9 | 8.0 | Wrong Python minimum (3.10, now 3.11) |
| Nightwatch | 8 | 9 | 6 | 9 | 8.0 | No version or recent-change note |
| Selenium | 8 | 9 | 6 | 9 | 8.0 | Rank vs TestCafe not explained |
| TestCafe | 8 | 9 | 6 | 9 | 8.0 | Pro "real remote devices" has no attribution |
| Katalon Studio | 8 | 9 | 4 | 9 | 7.5 | Price outdated in summary, Pricing, table and FAQ |
| Puppeteer | 8 | 9 | 6 | 9 | 8.0 | No version (v23 Firefox support not dated) |
| Why teams look for Cypress alternatives | 9 | 6 | 6 | 9 | 7.5 | Reason 02 opens with "its" |
| 7 Cypress alternatives, one set of criteria | 7 | 8 | 5 | 9 | 7.3 | No count of tools considered |
| FAQs about Cypress alternatives | 9 | 9 | 5 | 8 | 7.8 | 3 answers over the 2-sentence cap; FAQ 2 and 4 carry the two wrong facts |
| Sources | 4 | 7 | 2 | 7 | 5.0 | Names kinds of pages, links none |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Cypress "Cloud Team from $67/mo, billed annually"; "Starter: 500 test results/mo"; parallel runs need Cloud (Switching from card; Why 03) | "500 test results / month"; Team "year": 799 USD ($75 monthly); "Parallelization requires recording to Cypress Cloud, which load-balances specs across your machines." | cypress.io/pricing; docs.cypress.io/app/continuous-integration/overview | Correct |
| 2 | Katalon Professional "$1,800 / seat / year" for the first five seats, "about $150 a month" (#6) | "$1,000 / seat / year for your first 5 seats … Limited-time special offer Until January 31, 2027 … ≈ $84 / seat / month" | katalon.com/pricing | Outdated. Same page read "$1,800 per seat per year (list price $2,199, save 20%)" on 2026-12-11 (scores/katalon-review/score-1.md), after the Dec 5 check date |
| 3 | Katalon Free has no parallel execution; "CLI, CI and Docker runs need a Runtime Engine license" (#6) | "Parallel test execution … Not included" (Free); headless and CI/CD "Requires Katalon Runtime Engine add-ons" | katalon.com/pricing | Correct |
| 4 | Playwright "comes with three Playwright Test Agents out of the box"; generator "transforms the Markdown plan into the Playwright Test files"; Android experimental (#1, FAQ) | "Playwright comes with three Playwright Test Agents out of the box: planner, generator and healer"; "Playwright has experimental support for Android automation" | playwright.dev/docs/test-agents; playwright.dev/docs/api/class-android | Correct |
| 5 | Robot Framework Browser: "Robot Framework, Browser library, Pabot and the report at the end are all Apache 2.0" with no paid tier (#2) | "…are all Apache 2.0, and there is no tier above them." | robotframework-browser.org/why/vs-cypress | Correct |
| 6 | Robot Framework Browser "Needs Python 3.10 or newer" (#2 Cons; FAQ 2) | Requires-Python ">=3.11" for 21.0.0 (2026-11-01) and 21.1.0 (2026-11-23); project README: "Python 3.11 or newer is supported" | pypi.org/pypi/robotframework-browser | Wrong (system requirement, not a buyer fact; the page itself names 21.0.0) |
| 7 | Nightwatch MIT-licensed, "Actively maintained at BrowserStack since 2021", mobile emulation only in Chromium browsers (#3) | "Code licensed under the MIT License"; "since 2021 it is actively maintained at" BrowserStack; setDeviceDimensions "only works with Chromium based browsers such as Google Chrome and Microsoft Edge" | nightwatchjs.org/guide/overview/what-is-nightwatch.html; nightwatchjs.org/guide/mobile-web-testing/override-device-dimensions.html | Correct |
| 8 | Selenium "is the only pick here with official bindings in five languages"; implicit wait defaults to 0 (#4) | Downloads lists .NET/C#, Ruby, Python, JavaScript, Java; "The default value is 0"; "Do not mix implicit and explicit waits." | selenium.dev/downloads; selenium.dev/documentation/webdriver/waits | Correct |
| 9 | TestCafe Studio "is in maintenance mode", security updates until Dec 2027, paid per-tester license (#5) | "TestCafe Studio is in maintenance mode and will be updated to address security issues until Dec 2027"; a 12-month subscription "for each user/tester" | devexpress.com/products/testcafestudio | Correct |
| 10 | Puppeteer "Supports Chrome and Firefox only"; other languages and Grid-style orchestration beyond scope (#7) | "Puppeteer provides support for both Chrome and Firefox"; Selenium's bindings and Grid: "Both is beyond Puppeteer's scope." | pptr.dev/faq | Correct |

Totals: 8 Correct / 1 Wrong / 1 Outdated / 0 Unsupported / 0 Unknown. The #1 pick and 6 others were checked, plus the Cypress facts.
Outside this page: /katalon-review/ still states $1,800 in its meta description and FAQ.

## Area details

### 1. Trust and accuracy: 6.7/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 | Partial | One Outdated buyer fact (Katalon price, claim 2) and one Wrong non-buyer detail (Python 3.10, claim 6). No Wrong buyer fact | G |
| T2 | Fail | Signals: "Blocks with numbers: 13, with a citation or link in the same block: 2". Sources: "We built this page from each vendor's official pricing pages… checked on the date in the byline." No links. Blocked by house rule | G |
| T3 | Pass | Cons are real limits: "CLI, CI and Docker runs need a Runtime Engine license." (Katalon); "Supports Chrome and Firefox only, with no WebKit." (Puppeteer) | G |
| T4 | Partial | Signals: "Disclosure text: none found"; rel=sponsored 0; no affiliate URLs. There is nothing to disclose, but no statement says so. Blocked by house rule | G, H |
| T5 | Pass | The one "only" claim is verified (claim 8). "Best for most teams" comes with reasons | G |
| T6 | Pass | Visible "Updated DEC 5, 2026" = JSON-LD datePublished. Later commits (12-11, 12-14) changed links and meta without bumping the date | G |

### 2. Experience and originality: 5.8/10 (strict)
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| E1 | Fail | Images are logos only (19 empty-alt logos plus the author photo). "No tool was installed, run or benchmarked" (method). House rule blocks the fix | G |
| E2 | Partial | "On December 5, 2026 we read each tool's official docs, pricing and release pages." The five criteria are listed; the number of tools considered is missing | G |
| E3 | Partial | Specific reason plus doc fact, e.g. Nightwatch: "uses its automatic retry mechanisms for locating the element before interacting with it," per its element docs. No first-hand evidence | G |
| E4 | Pass | Stay-with lines and doc-found limits: "You test Svelte components, which Cypress supports in alpha… and Nightwatch lists only as future work." | G |
| E5 | Pass | Two own sentences searched in quotes ("runs parallel workers and shards with no paid service"; "which Cypress supports in alpha with an official mounting library"): no match elsewhere | G |
| E6 | Partial | The table copies each vendor's price; the cross-tool Safari FAQ is the only compiled comparison | G |

Honest ways to raise Experience: real captures [NEEDS HUMAN INPUT] (raises E1 and E3, needs the section 4 screenshot rule changed); real author background [NEEDS HUMAN INPUT]; a compiled, dated capability grid (raises E6 and R3, not E1); a full method with the longlist count (E2).

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| H1 | Pass | "The 7 best Cypress alternatives for 2026": 7 listings, current year | G |
| H2 | Pass | Signals: first table at 3%; "Playwright is the best Cypress alternative for most teams." comes before the first H2 at 11.2% | S |
| H3 | Pass | The dek (about 35 words) is followed directly by the comparison table | G, O |
| H4 | Pass | Each entry has Pricing, "Switch if", "Stay with Cypress if" and Cons | G |
| H5 | Pass | Ranked list with a comparison table and switch/stay guidance fits "alternatives" | G |
| H6 | Pass | No ads or sponsor slots | G |

### 4. Fit with Google's reviews guidance (alternatives): 8.1/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| R1 | Pass | Every tool has Pricing, Integrations, a Docker or CI note and Cons. Method lists "Stability… Authoring speed… Browser coverage… CI fit… Price at scale" | G |
| R2 | Pass | Distinct best-for labels, e.g. "Best for five languages and a self-hosted Grid" | G |
| R3 | Partial | The table has Rank, Tool and "Pricing & free access as of Dec 2026" only. Browsers, languages and parallel runs are not in one grid. House rule blocks the fix | G |
| R4 | Pass | Pros and Cons for all 7 | G |
| R5 | Partial | Some change notes ("Its recorder, new in Browser 21.0.0"; "TestCafe Studio… is in maintenance mode"; "Old experimental component packages are no longer published"); none for Nightwatch, Selenium or Katalon, and no versions | G |
| R6 | Pass | A Visit link for every tool (nofollow), plus katalon.com/pricing | G |
| R7 | Pass | Each listing has its own summary, rank, switch/stay and fact sheet | G |
| R8 | Partial | "It ranks #4 of 7 Cypress alternatives on our rubric." The criteria are named, but why #4 beats #5 is never stated | G |

### 5. Coverage of the question and sub-questions: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| Q1 | Pass | Title, H1 and H2s "The 7 best Cypress alternatives, reviewed", "Why teams look for Cypress alternatives", "FAQs about Cypress alternatives" | S |
| Q2 | Pass | 9.5 of 12 = 79% (see Sub-questions) | S |
| Q3 | Pass | Answers sit in the table, labelled fields and the FAQ | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /cypress-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| X1 | Pass | Signals: "main words in raw HTML: 3177; script tags: 1" | S |
| X2 | Pass | A real `<table>` with `<thead>` and `<th scope="col">`, captioned "Cypress alternatives compared" | S |
| X3 | Pass | Signals: no section opens with a pronoun; each H3 names the tool | S |
| X4 | Pass | "Selenium is an open-source umbrella project of tools and libraries for browser automation…"; "Best for …" labels | S |
| X5 | Pass | Specific facts in every listing (licenses, defaults, prices). The missing citation links count under T2 | S? |
| X6 | Pass | Signals: "Hype, AI-tell and content.md banned words: none" | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| A1 | Pass | Byline "Sameer Misger Updated DEC 5, 2026" | G |
| A2 | Partial | /authors/sameer-misger/ exists, but its bio text renders only through `<dc-import>` (JSON-LD: "Application Development Team Lead"). It shows Java and contact-centre work, with no testing background | G |
| A3 | Pass | Correct terms: "DevTools Protocol or WebDriver BiDi", sharding, actionability, implicit and explicit waits | G |
| A4 | Unknown | The bio claims a specific employer (IST Networks) and certifications; the LinkedIn sameAs is not fetchable. Nothing contradicts them | G |
| A5 | Pass | Developer tools reviews site | G |

### 8. Writing quality and house style: 8.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| W1 | Partial | Signals: 4 of 79 paragraphs over the cap (FAQ 2, 4, 5 and the author box) | H |
| W2 | Pass | Signals: em dashes 0, banned words none | H |
| W3 | Partial | Why 02: "its trade-offs page says "The only language we'll ever support…"", a lower-case pronoun with no antecedent | G |
| W4 | Pass | Repetition is by template (rank sentence, price in table and Pricing field) | H |
| W5 | Pass | Follows section 4 order; 7 tools; labelled fields; "Switch if" / "Stay with Cypress if" for every tool | H |
| W6 | Pass | Signals: invisible Unicode 0 | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| F1 | Pass | "Updated DEC 5, 2026" | G |
| F2 | Fail | Signals: "JSON-LD dateModified n/a"; only `"datePublished": "2026-12-05"` | G |
| F3 | Pass | 11 days since update | S |
| F4 | Pass | "Prices checked Dec 5, 2026 on each project's pricing, license or package page, in USD." | H |
| F5 | Pass | "for 2026" is current. It turns stale on 2027-01-01, so re-date or re-title with the next real update | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| S1 | Pass | "Best Cypress alternatives \| TheDevEdit" (38 chars), matches the house title pattern | G |
| S2 | Pass | 156 chars, gives count, criteria and price-check date | G |
| S3 | Pass | Signals: 1 H1, no heading skips | G |
| S4 | Pass | Canonical https://thedevedit.com/cypress-alternatives/ | G |
| S5 | Pass | Article and FAQPage parse; the headline and FAQ text match the page. The missing dateModified counts under F2 | G |
| S6 | Pass | Empty alt only on decorative logos; author photo alt "Sameer Misger" | G |
| S7 | Partial | Links to /playwright-review/, /cypress-vs-playwright/, /playwright-vs-selenium/ and /browserstack-alternatives/. The live /cypress-review/, /selenium-review/, /katalon-review/ and /selenium-alternatives/ are not linked | G |

## Sub-questions
The keyword memory's Fan-out was empty, so these were built in this run. They come from one WebSearch for "cypress alternatives" (2026-12-16) and the H2/H3 headings of momentic.ai/blog/cypress-alternatives and betterstack.com/community/comparisons/cypress-alternative/.

| Sub-question | Answered? | Where |
|---|---|---|
| What is the best alternative to Cypress? (search) | Yes (1) | Short answer; FAQ 1 |
| Why do teams leave Cypress? (search) | Yes (1) | Why teams look for Cypress alternatives |
| Which Cypress alternatives are free or open source? (secondary keywords) | Yes (1) | Comparison table; FAQ 4 |
| What does Cypress Cloud cost? (search) | Yes (1) | Switching from card; FAQ 4 |
| Playwright vs Cypress: which is better? (secondary keyword) | Yes (1) | FAQ 1, Playwright switch/stay lines, link to the comparison |
| Is there an alternative for Python, Java or C# teams? (search) | Yes (1) | FAQ 2 |
| Which alternatives test Safari or WebKit? (search) | Yes (1) | FAQ 3 |
| Which run tests in parallel without a paid cloud? (search) | Partly (0.5) | Spread across the listings, not compared in one place |
| What does migrating from Cypress take? (search) | No (0) | Not covered |
| How do I choose a Cypress alternative? (search) | Partly (0.5) | Switch/stay lines and criteria; no decision steps |
| Can AI or codeless tools write the tests? (search) | Yes (1) | FAQ 5; Katalon listing |
| Which alternatives emulate mobile devices? (inferred) | Partly (0.5) | Device-emulation bullets per listing; no FAQ or table |

Score: 9.5 of 12 = 79%.

Proposed for the keyword memory (Fan-out was empty; not written in this run, see the note at the end): `best cypress alternative ; why teams leave cypress ; free open source cypress alternatives ; cypress cloud pricing ; playwright vs cypress ; cypress alternative for python or java ; cypress alternatives that test safari ; parallel tests without cypress cloud ; migrate from cypress ; how to choose a cypress alternative ; ai test authoring cypress alternative ; mobile emulation cypress alternative`

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` and `"Sameer Misger" thedevedit` returned nothing about the site or author. The rater guidelines (3.3.5) say that no reputation information for a small site is neutral.
- Rankings and AI citations cannot be measured while the page is `noindex`. Ahrefs was not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.

Note: the keyword-memory block in tech-listicle-team/keywords.md was not updated in this run, because the task asked for score-1.md only. To record this score, set Last score to `83/100 (Good) · 2026-12-16 · [score-1](scores/cypress-alternatives/score-1.md)`, add the Fan-out above, and run `node tech-listicle-team/scripts/build-keywords.mjs`.
