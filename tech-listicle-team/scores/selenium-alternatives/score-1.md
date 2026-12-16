# Article score: The 7 best Selenium alternatives for 2026

Source: selenium-alternatives/index.html (https://thedevedit.com/selenium-alternatives/) · Type: alternatives · Primary query: selenium alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 82/100 (Good)
No veto applies, so there is no cap. Doing every ranked fix below takes the page to about 89. Another 11.1 points depend on house-rule decisions.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page. No search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): the canonical points at the page itself, and robots.txt allows Googlebot, Bingbot and every AI crawler checked. All 3,227 main words are in the raw HTML. This was a local file, so the HTTP status and X-Robots-Tag were not checked.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 6.7 | 12.0 | G, H | Normal | No claim links to its source (house rule since 2026-12-11). The Katalon price changed after the check date |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | Only logos and no evidence of use. This is expected under the docs-based method |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None |
| 4 | Fit with Google's reviews guidance | 12 | 7.5 | 9.0 | G | Normal | The comparison shows only price. Nothing says in words why #2 to #7 sit where they do |
| 5 | Coverage of the question | 10 | 10.0 | 10.0 | S, G | Normal | None. Migration and "how to choose" are only partly answered |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None (missing citations are counted under T2) |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | The author bio states no test-automation work |
| 8 | Writing quality and house style | 6 | 7.5 | 4.5 | H, G, O | Normal | All 5 FAQ answers have 3 sentences, over the 2-sentence paragraph cap |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | Normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | Normal | The raw HTML has no link to the testing hub or to /automation-testing-tools/ |
| | **Total** | **100** | | **81.6 → 82** | | | |

## Vetoes
None.
- V1: signals found no testing claims. The page says "no tool was installed, run or benchmarked".
- V2: none of the 10 spot-checks found a Wrong buyer fact. The Katalon Professional price is Outdated, not Wrong: Katalon changed it after the check date. Outdated does not trigger V2.
- V3: the page has no sponsored or affiliate links (signals: rel=sponsored 0, affiliate-looking URLs none). The 10 Visit buttons are `rel="nofollow noopener"` links to vendor home or pricing pages.
- V4: the H1 says 7 and the page reviews 7 tools. "2026" is the current year.
- V5: no excluded vendor appears (signals: none). research.md shows WebdriverIO, Appium, Taiko and others were left out for that reason.
- V6: nothing suggests an invented author. A4 is Unknown (see area 7).

## 3 fastest wins
1. Update the Katalon Studio price: +1.5 pts (T1 Partial to Pass) · S · 5 places plus JSON-LD. Source: https://katalon.com/pricing, checked 2026-12-16. It says "$1,000 / seat / year for your first 5 seats", "Until January 31, 2027" and "then $2,199/seat/year from the 6th seat".
   - Comparison table, Katalon row. Replace "Professional $1,800/seat/year for first 5 seats, billed annually" with: "Professional $1,000/seat/year for first 5 seats until Jan 31, 2027, billed annually"
   - Katalon summary, paragraph 2. Replace "As of Dec 2026, Professional costs $1,800 per seat per year for the first five seats, about $150 a month." with: "As of Dec 2026, Professional costs $1,000 per seat per year for the first five seats until January 31, 2027, about $84 a month."
   - Katalon Pricing field. Replace the first sentence with: "As of December 2026, Professional is "$1,000 / seat / year" for the first five seats until January 31, 2027, then $2,199 per seat, per the pricing page."
   - Katalon Cons. Replace "About $150 per seat per month, the priciest here." with: "About $84 per seat per month on the offer, still the priciest here."
   - FAQ 5 and its JSON-LD copy: see win 2.
   - Then set the visible "prices checked" date, the table's price note and the byline "Updated" date to the edit date.
2. Bring the 5 FAQ answers to 2 sentences each: +1.0 pts (W1 Fail to Pass) · S · FAQs about Selenium alternatives, plus the FAQPage JSON-LD (same text). The author bio is then the only paragraph over the cap. All of these answers still fit the FAQ rule (2 to 3 sentences, 60 words at most).
   - Q1 (41 words): "Playwright is the best fit for most teams: it keeps Selenium's Java, Python and C# users on familiar ground, and its codegen records tests as you click. Our Playwright vs Selenium comparison goes deeper, and the Playwright review covers it alone."
   - Q2 (32 words): "Partly: Nightwatch documents running against a Selenium Server, and Katalon Studio can run scripts on a Selenium Grid. Playwright can connect to a Grid too, but its docs mark that feature experimental."
   - Q3 (31 words): "Yes: Playwright has official Python and Java versions, Robot Framework Browser runs on Python 3.11 or newer, and Katalon Studio uses Groovy and Java. The other four picks are JavaScript tools."
   - Q4 (36 words): "Pick Playwright if you need languages beyond JavaScript or stable WebKit runs, and Cypress if your team builds a JavaScript frontend and wants component tests in the same tool. Our Cypress vs Playwright comparison covers both."
   - Q5 (45 words; it also carries the win 1 price): "Five of the seven need no paid plan at any volume. Cypress runs in parallel through Cypress Cloud, free up to 500 test results a month, and Katalon Studio Professional costs $1,000 per seat per year for the first 5 seats until January 31, 2027."
   - Sources for Q5, checked 2026-12-16: https://www.cypress.io/pricing ("500 test results / month"; "Parallelization" on Starter) and https://katalon.com/pricing. The BrowserStack alternatives link stays in the footer box.
3. Add `dateModified` to the JSON-LD: +0.8 pts (F2 Fail to Pass) · S · `<script type="application/ld+json">`, Article node, after `"datePublished": "2026-12-05",`
   Paste-ready: `"dateModified": "2026-12-05",`
   If wins 1 and 2 ship, they are a real content change. Use the edit date here instead, and set the visible "Updated" date to the same day.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 | Update the Katalon price to the Dec 16 pricing page (win 1) | Table, Katalon summary, Pricing, Cons, FAQ 5, JSON-LD | +1.50 | S |
| 2 | W1 | Rewrite the 5 FAQ answers as 2 sentences each (win 2) | FAQ, plus JSON-LD | +1.00 | S |
| 3 | F2 | Add `dateModified` that matches the visible date (win 3) | JSON-LD Article | +0.80 | S |
| 4 | R1 | Add an SSO/admin line for the two paid products. Cypress Pricing field, after the price sentence: "SSO starts on the Business plan, from $267 a month." (https://www.cypress.io/pricing, 2026-12-16: "Team Authentication (SSO)" is included on Business and Enterprise only, and Business is "Starting at $267 per month".) Katalon Pricing field, after the price sentence: "SSO, SCIM, role-based access and audit logs need the Enterprise plan, sold through sales." (https://katalon.com/pricing, 2026-12-16: "Everything in Professional, plus SSO / SAML and SCIM user provisioning Role-based access control and audit logs", under "Talk to sales") | Cypress and Katalon cards, Pricing | +0.75 | S |
| 5 | W3 | Start two reasons with a capital letter, as "For the implicit wait, …" and "The debugging guide says …". Also delete the empty `<p></p>` in the compare strip (the reference page has the same empty tag) | Why teams look for Selenium alternatives, reasons 02 and 04 | +0.50 | S |
| 6 | S7 | Link the testing hub and a related list. Paste-ready footer box: "More from TheDevEdit: Playwright review · Playwright vs Selenium · Cypress vs Playwright · BrowserStack alternatives · Automation testing tools · Cypress alternatives" (anchors to /automation-testing-tools/ and /cypress-alternatives/, both live folders) | Footer "More from TheDevEdit" box | +0.29 | S |
| 7 | R8 | Say in words why each pick sits below the one above it. House rule section 0 asks for this ("explain the order in words"). Example for the Cypress card, Why we picked it, sentence 3: "It ranks below Nightwatch on browser coverage, CI fit and price at scale: WebKit is experimental, and splitting a suite across machines needs Cypress Cloud." (research.md, 2026-12-05, score sheet). Write the same kind of sentence for #2, #3 and #5 to #7 from the research.md score sheet | Why we picked it, cards 2 to 7 | +0.75 | M |
| 8 | R5 | Add one dated version or change per tool. Verified 2026-12-16 on PyPI: Playwright "1.66.0" and robotframework-browser "21.1.0" (https://pypi.org/pypi/playwright/json, https://pypi.org/pypi/robotframework-browser/json). Puppeteer FAQ: "From Puppeteer v23.0.0 onwards Puppeteer provides support for both Chrome and Firefox" (https://pptr.dev/faq). For the rest: "[NEEDS SOURCE: current Nightwatch, Cypress, TestCafe and Katalon Studio versions with release dates]" | Each card, paragraph 2 of the summary or Standout features | +0.75 | M |
| 9 | A2 | State real test-automation work in the author bio, only if true: "[NEEDS HUMAN INPUT: the author's actual Selenium, Playwright or QA automation experience]" | About the author, and /authors/sameer-misger/ | +1.00 | L |

Doing all 9 adds about 7.3 points (82 to about 89).

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to their primary sources. Today 1 of 15 number blocks has a link. The text names its sources ("per PyPI", "per the pricing page"), but the 2026-12-11 commit 1a0a5ec removed the doc links | page-structures.md 0, "Links and sources": no inline vendor links, and non-review pages get a Sources sentence with no link list. One option is to give alternatives pages the reviews' `src-list` (2026-12-14) | 3.00 |
| E1 + E3 | Captures of each product in use, and first-hand backing for each "best for" pick | page-structures.md 4, "Not on the page: … screenshots". Under the docs-based method, only the author can supply real captures [NEEDS HUMAN INPUT] | 2.33 + 1.17 |
| T4 | A visible line saying the page has no sponsored placements or affiliate links. The page has none, but it doesn't say so. Commit d113e97 (2026-12-11) removed the old line and left an empty `<p></p>` | page-structures.md 0: "Trust line: Not used on any post type". The approved line "No sponsored placements or affiliate links on this page." is for reviews only (2026-12-14) | 1.50 |
| E2 | The number of tools considered. research.md lists 23 more tools left out next to the 7 picks, which makes 30 in all | page-structures.md 4.6: the method lead is 35 words at most. It is already 32 words. Weights stay in research.md | 1.17 |
| E6 + R3 | A comparison with numbers across the decision factors: languages, browsers (Safari or WebKit), Grid support, parallel runs without a service, and price | page-structures.md 4.2: the table has Rank, Tool and Pricing columns, "No other columns". The FAQ cap of 5 questions also rules out a cross-tool browser answer | 1.17 + 0.75 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching from card, short answer | 9 | 8 | 5 | 9 | 7.75 | Katalon price in the table is outdated; no source beyond the price-check note |
| Playwright | 9 | 9 | 6 | 9 | 8.25 | Selenium Grid caveat said three times (summary, Stay with, FAQ 2) |
| Robot Framework Browser | 9 | 9 | 6 | 9 | 8.25 | No reason given for ranking above Nightwatch |
| Nightwatch | 9 | 9 | 6 | 9 | 8.25 | No version or date for recent changes |
| Cypress | 9 | 9 | 6 | 8 | 8.00 | No SSO or admin facts for Cloud plans |
| TestCafe | 9 | 9 | 6 | 9 | 8.25 | Studio maintenance mode is a useful change note; nothing dated for the runner itself |
| Katalon Studio | 8 | 9 | 5 | 9 | 7.75 | Price outdated ($1,800 vs $1,000 offer until Jan 31, 2027) |
| Puppeteer | 8 | 9 | 6 | 9 | 8.00 | Pricing field states only a license, no other value |
| Why teams look for Selenium alternatives | 9 | 8 | 6 | 9 | 8.00 | Reasons 02 and 04 start in lowercase |
| 7 Selenium alternatives, one set of criteria | 8 | 8 | 4 | 9 | 7.25 | No count of candidates considered; order not explained |
| FAQs about Selenium alternatives | 9 | 9 | 5 | 9 | 8.00 | Every answer is 3 sentences; FAQ 5 carries the outdated Katalon price |
| Sources | 5 | 7 | 2 | 8 | 5.50 | One sentence with no list of the pages used |

## Claims spot-checked
Fetched live on 2026-12-16. Copies are in tech-listicle-team/cache/scores/selenium-alternatives/v-*.

| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Playwright (#1): free under "Apache-2.0"; "Its Selenium Grid connection is marked experimental" | PyPI license "Apache-2.0"; "Selenium Grid (experimental)… Note this feature is experimental and is prioritized accordingly." | https://pypi.org/pypi/playwright/json · https://playwright.dev/docs/selenium-grid | Correct |
| 2 | Playwright: "Real-device testing is experimental and Android only"; "comes with three Playwright Test Agents out of the box" | "Playwright has experimental support for Android automation."; "Playwright comes with three Playwright Test Agents out of the box" | https://playwright.dev/docs/api/class-android · https://playwright.dev/docs/test-agents | Correct |
| 3 | Robot Framework Browser: "Needs Python 3.11 or newer, per PyPI"; Apache 2.0 | requires_python ">=3.11"; license "Apache-2.0" (version 21.1.0) | https://pypi.org/pypi/robotframework-browser/json | Correct |
| 4 | Nightwatch: "MIT License"; "Maintained at BrowserStack since 2021" | "Nightwatch was established in 2014 and since 2021 it is actively maintained at BrowserStack"; "Code licensed under the MIT License" | https://nightwatchjs.org/guide/mobile-web-testing/override-device-dimensions.html (site footer) | Correct |
| 5 | Nightwatch: "Its mobile emulation works only in Chromium-based browsers such as Chrome and Edge" | "The `setDeviceDimensions()` command only works with Chromium based browsers such as Google Chrome and Microsoft Edge." | https://nightwatchjs.org/guide/mobile-web-testing/override-device-dimensions.html | Correct |
| 6 | Cypress: Team "Starting at $67 / month," "Billed annually at $799"; Starter free with 500 test results/mo, Test Replay and parallelization | "$67 / month", "Billed annually at $799"; Starter "500 test results / month", "Parallelization", "Test Replay" | https://www.cypress.io/pricing (rendered by JavaScript, read through WebFetch) | Correct |
| 7 | Cypress: "Its WebKit support is marked experimental" | "Chrome-family browsers… and Firefox, plus experimental WebKit"; "WebKit (Experimental)" | https://docs.cypress.io/app/references/launching-browsers | Correct |
| 8 | TestCafe Studio: "in maintenance mode, with security updates until Dec 2027"; needs "a 12 month subscription" per tester | "TestCafé Studio is in maintenance mode and will be updated to address security issues until Dec 2027."; "purchase a 12 month subscription… for each user/tester" | https://www.devexpress.com/products/testcafestudio/ | Correct |
| 9 | Katalon Studio: Professional "$1,800 / seat / year" for the first five seats, "about $150 a month"; Free plan excludes parallel execution | "$1,000 / seat / year for your first 5 seats… Limited-time special offer Until J[anuary 31, 2027]"; "$2,199/seat/year from the 6th seat"; Free: "Parallel test execution… Not included" | https://katalon.com/pricing | Outdated (price). The page cache from 2026-12-07 (tech-listicle-team/cache/f1337092542c09c7.txt) still shows "$1,800 / seat / year", so the price changed after the Dec 5 check. The parallel-execution claim is Correct |
| 10 | Puppeteer: "Supported browsers are Chrome and Firefox only"; "production-ready support for WebDriver BiDi" | "From Puppeteer v23.0.0 onwards Puppeteer provides support for both Chrome and Firefox."; "production-ready support for WebDriver BiDi to automate both Chrome and Firefox." | https://pptr.dev/faq | Correct |

Totals: 9 Correct, 0 Wrong, 1 Outdated, 0 Unsupported, 0 Unknown.

## Area details

### 1. Trust and accuracy: 6.7/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checks correct | Partial | 9 Correct, plus 1 Outdated buyer fact: Katalon "Professional costs $1,800 per seat per year for the first five seats". It is now $1,000 until Jan 31, 2027 | G |
| T2 Claims sourced | Fail | Signals: "Blocks with numbers: 15, with a citation or link in the same block: 1"; 0 footnotes. The text names its sources ("per PyPI", "per the pricing page"), but only the Visit buttons link out. Sources section: "We built this page from each vendor's official pricing pages…" with no list. Conflicts with a house rule, see decisions | G |
| T3 Cons honest | Pass | Real drawbacks, e.g. "Cannot drive two browsers at once, per its trade-offs page.", "The Free plan excludes parallel execution.", "Not a test runner; testing add-ons like jest-puppeteer are community projects." | G |
| T4 Commercial relationships disclosed | Partial | No sponsored or affiliate links (signals: rel=sponsored 0; no affiliate-looking URLs), but nothing on the page says so; signals: "Disclosure text: none found". An empty `<p></p>` sits in the compare strip | G, H |
| T5 No overclaims | Pass | Superlatives are scoped to the rubric: "the best Selenium alternative for most teams", "ranks #1 of 7 Selenium alternatives on our rubric". Katalon is "the priciest here", which is still true per seat | G |
| T6 Dates honest | Pass | Visible "Updated DEC 5, 2026". The later commits on Dec 11 (links, disclaimer) and Dec 14 (meta, Open Graph) did not bump the date. The missing JSON-LD date is counted under F2 | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | 20 images: 18 vendor logos and 2 author photos. No product captures. Dek: "no tool was installed, run or benchmarked" | G |
| E2 Method stated | Partial | Criteria, sources and date are given, and the page says it is docs-based ("On December 5, 2026 we read each tool's official docs, pricing and release pages."). It does not say how many tools were considered | G |
| E3 Best-for picks backed | Partial | Each label has a specific reason and a doc fact, e.g. Nightwatch "Best for JavaScript tests that keep WebDriver" plus "it 'aims to provide an easy way to run tests in parallel on multiple machines'". No first-hand evidence | G |
| E4 Beyond vendor claims | Pass | Every tool has a "Stay with Selenium if" line. The cards give limits found in the docs ("Browser drives WebKit rather than Safari itself, a gap its own comparison points out"). FAQ 2 sorts the tools by Grid support | G |
| E5 Paraphrase test | Pass | Two of the article's own sentences ("Selenium leaves the test runner, waits and failure evidence to you." and "Your Robot Framework suites are full of explicit wait keywords") were not found on any other site | G |
| E6 Original data or visuals | Partial | The table copies each tool's own license or price into one grid. Small cross-tool counts exist ("Five of the seven need no paid plan at any volume", "The other four picks are JavaScript tools") | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best Selenium alternatives for 2026" reviews 7 tools, and 2026 is the current year | G |
| H2 Answer near the top | Pass | Signals: first table at 2.6%. The short answer and 3 quick picks come before the first H2, which starts at 10.9% | S |
| H3 No filler before the answer | Pass | A 32-word dek, then the byline and the comparison table | G, O |
| H4 Decide without searching | Pass | Each tool has a price or license, "Who it's for", "Stay with Selenium if" and cons. The table compares them | G |
| H5 Format matches intent | Pass | A ranked list with a comparison table and a switch or stay verdict for each tool | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots | G |

### 4. Fit with Google's reviews guidance: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool covered | Partial | Every card covers languages, browsers, CI and Docker, integrations and price. There are no SSO or admin facts for the two paid products, Cypress Cloud and Katalon | G |
| R2 What sets each apart | Pass | Each tool has its own "Switch if" line and best-for label, e.g. "Best for recording on a Selenium base" | G |
| R3 Comparison with numbers | Partial | The table has only a "Pricing & free access" column. Languages, browsers and Grid support appear only in the cards | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons per card, drawn from docs | G |
| R5 Recent changes | Partial | A few changes are noted: "Old experimental component packages are no longer published", "TestCafe Studio… in maintenance mode, with security updates until Dec 2027", "Cypress Studio (beta)". No versions or release dates | G |
| R6 Links to resources | Pass | Every card has a Visit button to the tool's home or pricing page (signals: 7 external domains) | G |
| R7 Entries stand alone | Pass | Each card opens with a definition and its rank, then gives a price fact and a limitation | G |
| R8 Ranking explained | Partial | #1 is explained ("It auto-waits, drives Chromium, Firefox and WebKit from four languages…"). The five criteria are listed, but nothing says why, for example, Cypress (#4) sits below Nightwatch (#3) | G |

### 5. Coverage of the question and sub-questions: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | "Selenium alternatives" appears in the title, the H1, the meta description and 4 of the 5 H2s | S |
| Q2 Sub-questions answered | Pass | 9.5 of 12 = 79% (see Sub-questions) | S |
| Q3 Answers easy to find | Pass | The table, the labelled fields and the 5 question-style FAQ headings | S |
| Q4 Focused | Pass | Every section is about leaving Selenium | G |
| Q5 Slug describes page | Pass | /selenium-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | Signals: 3,227 main words in the raw HTML, with the table at 2.6% | S |
| X2 Real `<table>` with header row | Pass | `<table class="ft">` with `<caption><h2>Selenium alternatives compared</h2></caption>` and a `<thead>` | S |
| X3 Sections stand alone | Pass | The headings name the tool. Signals: no section opens with a pronoun | S |
| X4 Quotable statements | Pass | "Nightwatch is an open-source JavaScript test framework that drives browsers through the W3C WebDriver API…"; "Best for …" labels | S |
| X5 Specific facts per tool | Pass | Each card gives licenses, prices and limits (e.g. "Needs Python 3.11 or newer, per PyPI"). For the missing citations, see T2 | S? |
| X6 Neutral wording | Pass | Signals: no hype, AI-tell or banned words | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger Updated DEC 5, 2026", linked to /authors/sameer-misger/ (the page exists) | G |
| A2 Author page with relevant background | Partial | The bio says "Leads application development for omnichannel customer experience systems… Java developer since 2012". Java is relevant to Selenium, but it states no test-automation or QA work | G |
| A3 Technical depth | Pass | Uses the right terms: "W3C WebDriver API", "WebDriver BiDi", "DevTools Protocol", sharding, Pabot, "Runtime Engine floating license" | G |
| A4 Credentials real | Unknown | The bio makes specific employer and role claims that no outside source confirms or contradicts. Profile sites were not fetched | G |
| A5 Topic fits site | Pass | A developer-tools site, and the page sits under its testing category | G |

### 8. Writing quality and house style: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Fail | Signals: 6 of 79 paragraphs are over the cap: all 5 FAQ answers have 3 sentences (FAQ 5 also has 57 words), plus the author bio | H |
| W2 Clean wording | Pass | Signals: 0 em dashes and no banned words | H |
| W3 No errors or sloppiness | Partial | Two reasons start in lowercase: "for the implicit wait, 'The default value is 0,'…" and "the debugging guide says to…". The compare strip has an empty `<p></p>` | G |
| W4 No repetition | Pass | Signals: no repeated sentences. Facts repeated from the fields in the opening summary are required by page-structures.md 4.4. The Playwright Grid caveat appears 3 times, a minor issue | H |
| W5 House structure | Pass | Sections follow 4.1 to 4.8 in order, with 7 tools and labelled fields. The dek (32 words), short answer (46) and method lead (32) are within their limits | H |
| W6 No invisible Unicode | Pass | Signals: 0 | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 5, 2026" | G |
| F2 Matches JSON-LD dateModified | Fail | Signals: "JSON-LD dateModified n/a". The Article node has only `datePublished` | G |
| F3 Updated within 90 days | Pass | 11 days ago | S |
| F4 Prices-checked date | Pass | "Prices checked Dec 5, 2026 on each project's pricing, license or package page, in USD." | H |
| F5 No stale year | Pass | "2026" is the current year. Heads-up: it goes stale on 2027-01-01 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Selenium alternatives \| TheDevEdit" (39 chars) | G, O |
| S2 Meta description | Pass | 157 chars, with the count, the criteria and the check date | G |
| S3 Headings | Pass | 1 H1, no skipped levels | G |
| S4 Canonical | Pass | https://thedevedit.com/selenium-alternatives/ | G |
| S5 JSON-LD | Pass | Parses. The headline matches the H1, the author matches, and the FAQPage text matches the visible FAQ. The missing dateModified is counted under F2 | G |
| S6 Images | Pass | The 18 logos sit next to the tool names and have empty alt text, which is fine for decorative images. The footer author photo has alt text | G |
| S7 Internal links | Partial | Links to /playwright-review/, /playwright-vs-selenium/, /cypress-vs-playwright/ and /browserstack-alternatives/. The breadcrumb loads through `dc-import`, so the raw HTML has no hub link and no link to /automation-testing-tools/ or /cypress-alternatives/ | G |

## Sub-questions
Fan-out in keywords.md was empty. This list comes from one WebSearch for "selenium alternatives" and the H2 and H3 headings of browserstack.com/guide/top-selenium-alternatives and browserless.io/blog/selenium-alternatives. The secondary keywords added three questions.

| Sub-question | Source | Answered? | Where |
|---|---|---|---|
| What is the best Selenium alternative? | search | Yes (1) | Short answer, FAQ 1 |
| Why do teams move off Selenium? | search | Yes (1) | Why teams look for Selenium alternatives |
| Which Selenium alternatives are free or open source? | search (secondary keyword) | Yes (1) | Table (license and price for each tool), FAQ 5 |
| Playwright vs Selenium: should I switch? | search (secondary keyword) | Yes (1) | Playwright "Switch if" and "Stay with Selenium if" lines, FAQ 1, link to the comparison |
| Which alternative suits Python or Java teams? | search (browserless FAQ) | Yes (1) | FAQ 3 |
| Can I keep my Selenium Grid? | inferred | Yes (1) | FAQ 2 |
| Cypress or Playwright? | search (browserless FAQ) | Yes (1) | FAQ 4 |
| How do I choose a Selenium alternative? | search (BrowserStack "Things to consider", browserless "How to choose") | Partly (0.5) | The criteria section describes the method, not buyer guidance |
| Can I reuse or migrate my existing Selenium tests? | inferred | Partly (0.5) | Katalon "scripts keep working" and Robot Framework Browser side by side. No general answer |
| Can I run alternatives on a cloud grid? | search (browserless FAQ) | Partly (0.5) | Nightwatch lists BrowserStack. The FAQ 5 link points to the BrowserStack page |
| Which alternatives test real Safari or mobile? | inferred | Partly (0.5) | In each card, but no cross-tool answer |
| When should I stay with Selenium? | search (browserless "When to use Selenium…") | Partly (0.5) | Each tool has a "Stay with Selenium if" line, but there is no overall answer |

Score: 9.5 of 12 = 79% (Pass). Competing pages also list WebdriverIO, Appium, Rainforest QA, Leapwork and Momentic. Under research.md, WebdriverIO and Appium are excluded vendors (OpenJS Foundation under the Linux Foundation), and Momentic would rank 8th. Their absence is not a gap.

## Off-page (not scored)
- Reputation: searches for `"thedevedit" -site:thedevedit.com` and `"Sameer Misger" thedevedit` returned nothing about the site or the author. The rater guidelines (3.3.5) treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
