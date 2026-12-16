# Article score: The 7 best Fivetran alternatives for 2026

Source: fivetran-alternatives/index.html (live at https://thedevedit.com/fivetran-alternatives/) · Type: alternatives · Primary query: fivetran alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 82/100 (Good)
No veto applies, so the score is not capped.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): canonical points at the page itself, robots.txt allows Googlebot, Bingbot and every AI crawler checked, and 3,121 main words are in the raw HTML. HTTP status and X-Robots-Tag were not checked because the source was the local file.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 6.7 | 12.0 | G, H | Normal | No claim links to its source: the Dec 11 links rule removed inline links, and Sources is one sentence with no links |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | No first-hand evidence of use. This is expected under the docs-based method, and alternatives pages ban screenshots |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None |
| 4 | Fit with Google's reviews guidance | 12 | 7.5 | 9.0 | G | Normal | The table compares price only, and recent changes are missing for 4 of the 7 tools |
| 5 | Coverage of the question | 10 | 10.0 | 10.0 | S, G | Normal | Migration and "cheapest" are answered only partly |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None. Missing citations are counted under T2 |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | The author's background is Java and contact-centre software, not data integration |
| 8 | Writing quality and house style | 6 | 8.3 | 5.0 | H, G, O | Normal | 5 paragraphs are over the cap, and the same limit often repeats across the summary, Stay with and Cons |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | Normal | The JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | Normal | No links to the live /airbyte-review/, /fivetran-review/ or /airbyte-vs-fivetran/ |
| | **Total** | **100** | | **82.1, rounds to 82** | | | |

## Vetoes
None.
- V1: no testing claims. The page says "no tool was installed, run or benchmarked" (dek).
- V2: all 10 spot-checked buyer facts are Correct. The one Wrong claim is a product name, not a buyer fact (claim 7).
- V3: there are no sponsored or affiliate links. The signals found no affiliate-looking URLs and no `rel=sponsored`. Every Visit button links to a pricing page with `rel="nofollow noopener"`.
- V4: the H1 count (7) matches the 7 listings.
- V5: Fivetran is on `excluded-vendors.md`. On 2026-12-06 the user approved it as the subject of this page ("compelte it all these now then", recorded in the exclusions memory). None of the 7 alternatives or the named integrations is on the list. See "Needs a house-rule decision": the exception is not written in `excluded-vendors.md`.
- V6: the author page exists. A4 is Unknown, not Fail.

## 3 fastest wins
1. Use Matillion's current product name: +1.5 pts (T1 from Partial to Pass) · S · Matillion listing, opening summary, paragraph 1 (replaces the whole paragraph)
   Paste-ready: "Matillion's Maia Foundation, formerly the Data Productivity Cloud, is a credit-based platform for loading and transforming data with a low-code canvas plus SQL and Python, for teams that model in their warehouse. It ranks #4 of 7 Fivetran alternatives on our rubric."
   Source: https://www.matillion.com/data-productivity-cloud (page title "Maia Foundation (Formerly Data Productivity Cloud)"). The pricing page the Visit button opens is branded "Maia by matillion" (https://www.maia.ai/pricing). The paragraph is 41 words, so the 70 to 90 word summary still holds (72 words).
2. Add `dateModified` to the Article JSON-LD: +0.8 pts (F2) · S · `<head>`, Article block, the line after `"datePublished": "2026-12-06",`
   Paste-ready: `"dateModified": "2026-12-06",`
   This matches the visible "Updated DEC 6, 2026". The later commits (logos Dec 8, link removal Dec 11, social tags Dec 14) were not content changes, so the date should stay Dec 6. If fix 1 ships, change both the visible date and `dateModified` to the day you ship it.
3. Split the 4 paragraphs that break the cap: +0.5 pts (W1 from Partial to Pass) · S · "Why we picked it" in dltHub, Matillion, Estuary and Rivery
   - dltHub, replaces the paragraph that starts "dltHub offers all three deployment routes": "dltHub offers all three deployment routes we check: run the library anywhere, use the managed platform, or pick BYOC, where pipelines run in your cloud." New paragraph: "The dlt library "has an interface to add custom destinations to create reverse ETL pipelines". The platform is SOC 2 Type 2 certified."
   - Matillion: end the paragraph after "...if the new column contains data."" and start a new `<p>` at "Its security page says...". Keep the wording.
   - Estuary: end the paragraph after "...due to mismatched components."" and start a new `<p>` at "Its security page says...".
   - Rivery: end the paragraph after "...SOC 2 (Type 2) review every year"." and start a new `<p>` at "When a source changes...".
   That leaves 1 flagged paragraph, the author bio. The signals count its "More from Sameer" link as a third sentence, so W1 passes.

After all three: about 85 (Strong). Trust rises to 7.5, Freshness to 10.0 and Writing to 9.2.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 | Rename to Maia Foundation (text in win 1). The same rename also counts toward R5 for Matillion | Matillion summary, paragraph 1 | 1.5 | S |
| 2 | F2 | Add `dateModified` (win 2) | Article JSON-LD | 0.8 | S |
| 3 | W1 | Split 4 paragraphs (win 3) | Why we picked it: dltHub, Matillion, Estuary, Rivery | 0.5 | S |
| 4 | R1 | Add a fifth FAQ that compares SSO across tools, so every tool is rated on the admin factor. Paste-ready, Q: "Which Fivetran alternatives include SSO?" A: "Matillion lists built-in SSO on every edition, Developer included, with custom SSO on Scale. Airbyte puts SSO on Pro, Rivery on Pro Plus and Estuary on Enterprise, all sold through sales, and dltHub leaves it off pay-as-you-go." [NEEDS SOURCE: Keboola and Skyvia SSO by plan]. Sources: maia.ai/pricing ("Built-in SSO only" on Developer and Teams, "Built-in + custom SSO" on Scale); airbyte.com/pricing (Pro: "SSO and role-based access"); rivery.io/pricing (Pro Plus: "Single Sign-On & SCIM"); estuary.dev/pricing (SSO only on Enterprise); dlthub.com/pricing (SSO "Not included" on Pay-as-you-go). Copy the Q and A into the FAQPage JSON-LD | FAQ, after "Do Fivetran alternatives include reverse ETL?" | 0.75 | M |
| 5 | R5 | Add one dated "what changed" fact each for Keboola, dltHub, Estuary and Skyvia, from their changelogs or pricing pages. Put it in the opening summary paragraph 2 or a Standout features bullet. [NEEDS SOURCE: each vendor's changelog]. The Rivery listing could also name the Boomi Data Unit (BDU) credit, which rivery.io/pricing shows | Listings 02, 03, 05, 06 | 0.75 | M |
| 6 | E3 | Back each "best for" label with first-hand evidence. Do this only where the author really used the product, for example a signed-in free tier for Airbyte Core, Keboola Free, dlt, Estuary Free and Skyvia Free. [NEEDS HUMAN INPUT: real use and what was seen] | Why we picked it, each listing | 1.17 | L |
| 7 | S7 | Link the live pages. Point the Airbyte quick-pick "Review →" at /airbyte-review/ instead of #alt-airbyte (page-structures: "Link to the tool's review where one is live"). Add the one allowed FAQ link, anchor "Airbyte vs Fivetran", to /airbyte-vs-fivetran/, at the end of the "Is there a free alternative" answer: "Our Airbyte vs Fivetran page compares the two." Consider /fivetran-review/ for the "Switching from" card name | Quick picks; FAQ 1 | 0.29 | S |
| 8 | W4 | Remove limits that repeat a field. Estuary Cons 2 ("Each connector instance adds $100 a month.") repeats Pricing. dltHub Cons 3 (12-month minimum) repeats Pricing. Skyvia Cons 2 (one US region) repeats the summary and Stay with. Replacements verified this run: dltHub "SSO, SCIM and audit logs not on pay-as-you-go." (merge into Cons 2; dlthub.com/pricing lists "SCIM user provisioning" as Not included). Matillion "Developer edition has no audit log." (maia.ai/pricing lists the audit log for Teams and Scale only). [NEEDS SOURCE: a new documented limit for Estuary and Skyvia] | Cons: Estuary, dltHub, Skyvia | 0.5 | M |
| 9 | A2 | Add a reviewer or author whose real background includes data pipelines or ELT, where that is true. [NEEDS HUMAN INPUT: who, and their real experience] | Byline; About the author | 1.0 | L |
| 10 | F5, H1 (time-sensitive) | "for 2026" in the H1, meta description and JSON-LD headline goes stale on Jan 1, 2027. Re-check prices and change it to 2027 at the next refresh. The slug does not change | H1, meta, JSON-LD | 0 now. F5 and H1 fail in 15 days | S |

Points overlap where one fix serves two items, so they don't add up exactly.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 (and the citation half of X5) | Each factual tool claim links to its primary source. Today 0 of 43 blocks with numbers carry a link. Only the 7 pricing Visit buttons link out, and the quoted docs ("its trust center lists…", "per the connector catalog") have no URL | page-structures.md 0, Links and sources (user 2026-12-11): no inline vendor links, and Sources is one sentence with no links. Only review pages get the `src-list` (user 2026-12-14). Fix: extend the review `src-list` (one `<li>` per official page used, `rel="nofollow noopener"`) to alternatives pages | 3.0 |
| T4 | A visible statement of commercial relationships near the top | The disclosure line "No sponsored placements or affiliate links on this page." is a review-only rule (page-structures.md 0, user 2026-12-14). Alternatives pages list "a trust line" under "Not on the page" (4) | 1.5 |
| E1 | The publisher's own captures of each product in use | page-structures.md 4: "Not on the page: … screenshots". The author must also really use each product [NEEDS HUMAN INPUT] | 2.33 |
| E2, R8 | Say how many tools were considered and why #1 beat #2 (weights or totals) | page-structures.md 4.6: "No weights or scoring arithmetic; those stay in research.md". 4.4: no score on alternatives pages. The candidate count is not banned outright, but research.md was deleted after publishing, so the count needs the author [NEEDS HUMAN INPUT] | 1.92 (E2 1.17, R8 0.75) |
| R3, E6 | A numeric comparison across the decision factors (deployment, SSO, certifications, billing unit), that is, original compiled data | page-structures.md 4.2: the table has Rank, Tool and Pricing columns only, "No other columns" | 1.92 (R3 0.75, E6 1.17) |
| V5 (record keeping, 0 points) | The user approved Fivetran as this page's subject on 2026-12-06 | `excluded-vendors.md` lists comparison-page and review-page exceptions for Fivetran but no alternatives-page exception, so lint will flag Fivetran here. Add the 5 alternatives pages (PagerDuty, Fivetran, Snowflake, TeamViewer, Jenkins) to that file | 0 |

## Section by section (LLM-judged)
The four ratings are 0 to 10, in this order: Direct · Stands alone · Sourced · No filler.

| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro: dek, Switching from card, short answer, quick picks | 9 | 8 | 6 | 9 | 8.0 | The Airbyte "Review →" goes to an on-page anchor while /airbyte-review/ is live |
| 01 Airbyte | 9 | 9 | 5 | 8 | 7.8 | Trust center and docs are quoted with no link; "free self-hosted" is said 5 times on the page |
| 02 Keboola | 9 | 9 | 5 | 8 | 7.8 | "Enterprise is quote-only" appears in the summary, Stay with, Pricing and Cons |
| 03 dltHub | 8 | 9 | 5 | 8 | 7.5 | The Why paragraph is over the cap; the 12-month term repeats in Pricing and Cons |
| 04 Matillion | 8 | 8 | 5 | 8 | 7.3 | Uses the old name "Data Productivity Cloud"; the vendor now calls it Maia Foundation |
| 05 Estuary | 9 | 9 | 6 | 7 | 7.8 | The Why paragraph has 3 sentences; the $100 per connector charge repeats in Cons |
| 06 Skyvia | 9 | 9 | 5 | 7 | 7.5 | US-only hosting is stated 3 times |
| 07 Rivery | 9 | 9 | 5 | 8 | 7.8 | The Why paragraph is over the cap; the trial is also capped at "1,000 free credits", which the page omits |
| Why teams look for Fivetran alternatives | 9 | 8 | 6 | 9 | 8.0 | The 4 Fivetran quotes lost their links on Dec 11 |
| 7 Fivetran alternatives, one set of criteria | 8 | 8 | 6 | 9 | 7.8 | No count of tools considered and no weights (house rule) |
| FAQs about Fivetran alternatives | 9 | 9 | 5 | 9 | 8.0 | "Cheaper?" never names a lowest entry price; no link to /airbyte-vs-fivetran/ |
| Sources | 5 | 7 | 3 | 7 | 5.5 | One sentence, no links (house rule for non-review pages) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Fivetran: "$5 base charge on each connection using 1 to 1M MAR"; Free tier 500,000 MAR; deletes billed from Jan 1, 2026 | "We apply a $5 base charge to all connections that have a monthly usage between 1 MAR and 1M MAR." · "500,000 monthly active rows (MAR) for connections" · "As of January 1, 2026, inserts, updates, and deletes will count toward paid MAR." | https://fivetran.com/docs/usage-based-pricing · https://www.fivetran.com/pricing · https://fivetran.com/docs/usage-based-pricing/pricing-updates/2026-pricing-updates | Correct |
| 2 | Airbyte (#1): "Standard starts at $20 a month with 5 credits, about 1 GB of syncs"; Plus $189; Standard "syncs at most once an hour" | Standard from $20/month, "5 credits included, about 1 GB of syncs"; Plus from $189/month; "Syncs as often as every hour" | https://airbyte.com/pricing | Correct |
| 3 | Airbyte: "SOC 2 Type II and ISO 27001:2022"; "RBAC needs Pro or Enterprise Flex" | Trust center: "SOC 2 Type II", "ISO 27001:2022". Pricing: Pro lists "SSO and role-based access" | https://trust.airbyte.com/ · https://airbyte.com/pricing | Correct |
| 4 | Keboola: Free "120 compute minutes in the first month, then 60 minutes a month, with top-ups at $0.14 per minute"; Enterprise quote-only | "Start with 120 free minutes of compute in your first month, then 60 minutes/month after that." "Extra minutes cost $0.14 each." "Contact us for pricing" | https://www.keboola.com/pricing | Correct |
| 5 | dltHub: "$10 per runtime hour, with no minimum spend"; SSO, SCIM, audit logs not on pay-as-you-go; "ISO 27001 is listed as in progress" | "$10 per runtime hour, all-in, excl. VAT"; minimum "None"; SSO, SCIM, audit logs "Not included". Security: SOC 2 Type 2 "Certified", ISO 27001 "In progress" | https://dlthub.com/pricing · https://dlthub.com/security | Correct |
| 6 | Matillion: Teams and Scale through sales; Developer free trial; "Developer edition includes one developer user"; "Custom SSO needs the Scale edition" | Teams and Scale: "Talk to sales"; Developer: "Try free"; "1 developer user"; Scale "Built-in + custom SSO", others "Built-in SSO only" | https://www.maia.ai/pricing | Correct |
| 7 | "Matillion's Data Productivity Cloud is a credit-based platform…" (product name) | "Maia Foundation (Formerly Data Productivity Cloud)" | https://www.matillion.com/data-productivity-cloud | Wrong (minor, not a buyer fact). The rename came before the Dec 6 check, so it is not Outdated |
| 8 | Estuary: Free "up to 10 GB of data a month and 2 connector instances, with no credit card"; "$0.50/GB + $100/mo per connector instance ($50 after your sixth)"; SSO Enterprise only; BYOC on annual Enterprise | "Up to 10GB/month and 2 connectors at no cost. No credit card." Same Cloud price wording. SSO: Not included, Not included, Included. "Private and Bring Your Own Cloud (BYOC) deployments are available on annual or multi-year Enterprise contracts." | https://estuary.dev/pricing/ | Correct |
| 9 | Skyvia: Free 10k records a month, scheduled once a day; Basic "$79 a month billed annually, or $99 monthly, for 5M records" | "Records per month 10k", "Scheduling once a day"; "5 M records per month: 79 USD per month, billed annually; 99 USD per month, billed monthly" | https://skyvia.com/pricing | Correct |
| 10 | Rivery: Base "$0.90 per credit"; 14-day trial; SSO from Pro Plus; ISO 27001 claim "cites the withdrawn 2013 version" | "$0.9 / BDU credit"; trial "14 days or 1,000 free credits … whichever expires first"; Pro Plus: "Single Sign-On & SCIM"; "Rivery has received ISO/IEC 27001:2013 certification." | https://rivery.io/pricing/ · https://www.rivery.io/security-policy/ | Correct |

Totals: 9 Correct, 1 Wrong (minor, not a buyer fact), 0 Outdated, 0 Unsupported, 0 Unknown. The #1 pick and all 6 other alternatives were checked, plus the Fivetran reference row. Fetched copies are in the signals folder.

## Area details

### 1. Trust and accuracy: 6.7/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Partial | One minor Wrong detail, the Matillion product name (claim 7); all buyer facts are Correct | G |
| T2 Claims sourced | Fail | Signals: "Blocks with numbers: 43, with a citation or link in the same block: 0". The only external links are the 7 pricing Visit buttons. Sources: "We built this page from each vendor's official pricing pages, documentation…" with no links. A house rule blocks the fix (see that table) | G |
| T3 Cons honest | Pass | Real limits for every tool: "RBAC needs Pro or Enterprise Flex." (Airbyte); "Its own ISO 27001 claim cites the withdrawn 2013 version." (Rivery) | G |
| T4 Commercial relationships disclosed | Partial | Nothing is hidden: no affiliate URLs, no sponsor slots, Visit links are nofollow. But the page has no disclosure statement (signals: "Disclosure text: none found") | G, H |
| T5 No overclaims | Pass | The ranking is qualified: "Airbyte is the best Fivetran alternative on our rubric." No "most" or "only" claims found | G |
| T6 Dates honest | Pass | Visible "Updated DEC 6, 2026" equals `datePublished`. Commits after Dec 6 (logos, link removal, social tags) did not bump the date. The missing `dateModified` is counted once, under F2 | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | The only images are 19 vendor logos and the author photo. "no tool was installed, run or benchmarked" (dek). Honest, but no evidence of use | G |
| E2 Method stated | Partial | Criteria, sources, date and docs-based method are all stated: "On December 6, 2026 we read each tool's official docs, pricing and security pages." Missing: how many tools were considered, and weights | G |
| E3 "Best for" picks backed | Partial | Each pick has a specific reason plus a quoted doc fact, for example Estuary's "Best for real-time CDC" backed by log-based CDC and a free 10 GB tier. No first-hand evidence | G |
| E4 Analysis beyond vendor claims | Pass | A "Stay with Fivetran if" line for every tool; "Not by default, because each vendor bills on a different unit." (FAQ); the ISO 2013 catch on Rivery | G |
| E5 Paraphrase test | Pass | No match for "Not by default, because each vendor bills on a different unit" or "Its own ISO 27001 claim cites the withdrawn 2013 version" | G |
| E6 Original data or visuals | Partial | The table copies each vendor's price and free access. The cross-tool FAQ answers on deployment, billing units and reverse ETL are original compiled prose but carry no data | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best Fivetran alternatives for 2026" with 7 listings. The year is current, though it goes stale on Jan 1 (fix 10) | G |
| H2 Answer near top | Pass | Comparison table at 3.4%, short answer before the first H2 at 12% | S |
| H3 No filler before answer | Pass | A 42-word dek, then the Switching from table | G, O |
| H4 Decide without searching again | Pass | Price, "Who it's for", "Stay with Fivetran if", Cons, comparison table | G |
| H5 Format matches intent | Pass | Ranked list with a comparison table for "fivetran alternatives" | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots | G |

### 4. Fit with Google's reviews guidance (alternatives): 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool rated | Partial | 5 criteria named in the method section. Deployment is compared across tools in the FAQ, but SSO is missing for Skyvia and only implied for Airbyte; no cross-tool admin answer | G |
| R2 What sets each apart | Pass | A best-for label plus "Switch if" for each, for example dltHub: "Your team writes Python and wants pipelines as code" | G |
| R3 Numeric comparison across factors | Partial | The table has numbers for price and free access only. A house rule fixes the columns | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons in all 7 listings | G |
| R5 Recent changes | Partial | Present: "Airbyte no longer sells Self-Managed Enterprise", Rivery "owned by Boomi since a December 2024 acquisition", Fivetran's 2026 pricing changes and dbt Labs merger. Missing for Keboola, dltHub, Estuary and Skyvia. Matillion's rename: see T1 | G |
| R6 Links to useful resources | Pass | A pricing-page Visit button for every tool. Docs links are missing: see T2 | G |
| R7 Each entry stands alone | Pass | Each listing has what it is, a price, who it suits and limits | G |
| R8 Ranking explained | Partial | "It ranks #1 of 7 Fivetran alternatives on our rubric" and "Airbyte documents every integration element we check". Why #1 beats #2 is not shown (house rule) | G |

### 5. Coverage of the question: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | Keyword in the title, H1, meta and 4 H2s (signals) | S |
| Q2 Sub-questions answered | Pass | 9 of 12, or 75% (table below) | S |
| Q3 Answers easy to find | Pass | Under labelled fields, the table and 4 FAQ headings | S |
| Q4 Focused | Pass | No off-intent sections | G |
| Q5 Slug describes page | Pass | /fivetran-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | 3,121 main words in the raw HTML; the picks, table and prices are static | S |
| X2 Real `<table>` with header row | Pass | `<table class="ft">` with `<thead>` and `<th scope="col">` | S |
| X3 Sections stand alone | Pass | Signals: no section opens with a pronoun; H3s name the tool | S |
| X4 Quotable statements | Pass | "Estuary is a data movement platform that unifies log-based CDC, SaaS and batch sources in one pipeline…" | S |
| X5 Specific facts per tool section | Pass | Prices, limits and certifications in every listing. The missing citation links count under T2 | S? |
| X6 Neutral wording | Pass | Signals: no hype or AI-tell words | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger Updated DEC 6, 2026" linked to /authors/sameer-misger/ | G |
| A2 Author page with relevant background | Partial | The page exists. Its bio is "Application Development Team Lead" with Genesys, Java and contact-centre routing, not data integration | G |
| A3 Technical depth | Pass | Correct use of MAR, log-based CDC, BYOC data planes, schema drift, SCIM, ISO/IEC 27001:2013 vs 2022 | G |
| A4 Credentials real | Unknown | The JSON-LD lists Genesys and Oracle certifications and a LinkedIn profile. They could not be checked and no outside source was found | G |
| A5 Topic fits the site | Pass | A data tool page on a developer tools site, in the Data hub | G |

### 8. Writing quality and house style: 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Partial | Signals: 5 of 78 over the cap (dltHub 49 words, Matillion 54, Estuary 3 sentences, Rivery 46, author bio) | H |
| W2 Clean wording | Pass | 0 em dashes, no banned words | H |
| W3 No errors | Pass | None found | G |
| W4 No repetition | Partial | Skyvia's US-only hosting appears in the summary, Stay with and Cons; Estuary's $100 per connector in Pricing and Cons; dltHub's 12-month term in Pricing and Cons | H |
| W5 House structure | Pass | Follows the Switch layout: card and table, short answer, listings with all 1.4 fields, why, method, FAQ, Sources, author and CTA. 7 tools | H |
| W6 No invisible Unicode | Pass | Signals: 0 | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 6, 2026" | G |
| F2 Matches JSON-LD `dateModified` | Fail | The JSON-LD has `datePublished` only; signals: "JSON-LD dateModified n/a" | G |
| F3 Updated in last 90 days | Pass | 10 days ago | S |
| F4 "Prices checked" date | Pass | "Prices checked by hand on Dec 6, 2026 from vendor pricing pages, in USD" | H |
| F5 No stale year | Pass | "for 2026" is current until Dec 31 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Fivetran alternatives \| TheDevEdit" (39 chars) | G, O |
| S2 Meta description | Pass | "The 7 best Fivetran alternatives for 2026, ranked from official docs on connectors, deployment…" | G |
| S3 Headings | Pass | One H1, no skipped levels | G |
| S4 Canonical | Pass | https://thedevedit.com/fivetran-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline matches the H1, author matches the byline, and FAQPage matches the visible FAQ. The missing `dateModified` counts under F2 | G |
| S6 Images | Pass | 19 decorative logos with empty alt text; the author photo has alt "Sameer Misger" | G |
| S7 Internal links | Partial | Links to /alternatives/, /data/, /tableau-alternatives/, /postgresql-review/. Not linked: the live /airbyte-review/, /fivetran-review/ and /airbyte-vs-fivetran/ | G |

## Sub-questions
The Fan-out field in the keyword memory was empty, so this list was built from one search and the H2/H3 headings of airbyte.com/learn/fivetran-competitors and hevodata.com/learn/fivetran-alternatives. It is now saved as the page's Fan-out.

| Sub-question | Source | Answered? | Where |
|---|---|---|---|
| What is the best Fivetran alternative? | search | Yes (1) | The short answer |
| Is there a free or open-source Fivetran alternative? | search | Yes (1) | FAQ "Is there a free alternative to Fivetran?" |
| What is the cheapest Fivetran alternative? | search | Partly (0.5) | FAQ "Are Fivetran alternatives cheaper?" says "Not by default" but names no lowest entry price |
| Which alternatives can be self-hosted or run in my own cloud? | inferred (secondary keyword) | Yes (1) | FAQ "Which Fivetran alternatives can run in my own cloud?" |
| Why do teams leave Fivetran? | search | Yes (1) | "Why teams look for Fivetran alternatives" |
| What changed in Fivetran pricing in 2026? | search | Yes (1) | Why 01 and 02 ($5 base charge, deletes billed) |
| Is Airbyte better than Fivetran? | search | Partly (0.5) | Airbyte Switch if / Stay with; no link to /airbyte-vs-fivetran/ |
| Which alternative is best for real-time CDC? | inferred | Yes (1) | Estuary, "Best for real-time CDC" |
| Do alternatives include reverse ETL? | inferred | Yes (1) | FAQ "Do Fivetran alternatives include reverse ETL?" |
| Which alternatives have SSO and SOC 2 for enterprise use? | inferred | Partly (0.5) | Spread across listings, no single answer (fix 4) |
| How do I migrate from Fivetran? | search | No (0) | Not covered. page-structures.md 4 bans "migration steps we did not run" |
| What does the Fivetran and dbt Labs merger mean? | search | Partly (0.5) | Why 04 gives the merger date but not its effect |

Score: 9 of 12 (75%), Pass.

## Off-page (not scored)
- Reputation: "thedevedit" -site:thedevedit.com returned only lookalike domains, and "Sameer Misger" thedevedit returned other people named Sameer. Rater guidelines 3.3.5 treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called.
- Competitor context: the top results are mostly vendor-written roundups (Airbyte, Hevo, Estuary, Matillion, CData). Airbyte's page lists Rivery as "Boomi Data Integration (formerly Rivery)", but rivery.io still uses the Rivery brand, so the article's naming is fine today.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
