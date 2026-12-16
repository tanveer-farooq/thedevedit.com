# Article score: The 7 best Fivetran alternatives for 2026

Source: fivetran-alternatives/index.html (live at https://thedevedit.com/fivetran-alternatives/; this run scored the uncommitted working copy) · Type: alternatives · Primary query: fivetran alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 2

## Overall: 87/100 (Strong)
No veto applies, so the score is not capped.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): canonical points at the page itself, robots.txt allows Googlebot, Bingbot and every AI crawler checked, and 3,263 main words are in the raw HTML. HTTP status and X-Robots-Tag were not checked because the source was the local file.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, H | Normal | No claim links to its source (house links rule, Dec 11); no disclosure line (review-only rule) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | No first-hand evidence of use, which is expected under the docs-based method. Screenshots are banned on alternatives pages |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None. "for 2026" goes stale on Jan 1, 2027 |
| 4 | Fit with Google's reviews guidance | 12 | 8.8 | 10.5 | G | Normal | The page never says why Airbyte beats Keboola; the table compares price only |
| 5 | Coverage of the question | 10 | 10.0 | 10.0 | S, G | Normal | Migration is not covered (house rule), and "cheapest" is answered only partly |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None. Missing citations are counted under T2 |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | The author's background is Java and contact-centre software, not data integration |
| 8 | Writing quality and house style | 6 | 9.2 | 5.5 | H, G, O | Normal | Keboola's "Enterprise is quote-only" is said in the summary, Stay with, Pricing and Cons |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, S, H | Normal | None today. F5 fails on Jan 1, 2027 |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | Normal | None |
| | **Total** | **100** | | **86.7, rounds to 87** | | | |

## Vetoes
None.
- V1: no testing claims. The dek says "no tool was installed, run or benchmarked" and signals found no testing claims.
- V2: all 10 spot-checked claims are Correct, including the new SSO FAQ and the 4 new dated "what changed" lines.
- V3: there are no sponsored or affiliate links. Signals: "Affiliate-looking URLs: none", `rel=sponsored` 0. The Visit buttons are `rel="nofollow noopener"`.
- V4: the H1 count (7) matches the 7 listings, and "for 2026" is current. **From Jan 1, 2027 "for 2026" is a wrong year and V4 applies** (fix 3).
- V5: signals flag Fivetran, which is on `excluded-vendors.md`. The user approved it as this page's subject on 2026-12-06, as recorded in the exclusions memory. None of the 7 alternatives is excluded. The exception is still not written in `excluded-vendors.md`: see "Needs a house-rule decision".
- V6: the author page exists. A4 is Unknown, not Fail.

## 3 fastest wins
1. Say why #1 beats #2 in criteria terms: +0.75 pts (R8 from Partial to Pass) · S · Airbyte listing, "Why we picked it", a new `<p>` after the paragraph that ends "...lists SOC 2 Type II and ISO 27001:2022."
   Paste-ready: "It ranks above Keboola on entry access: Airbyte Standard publishes a $20 monthly price, while Keboola's paid Enterprise plan is quoted per contract."
   Sources (verified this run): airbyte.com/pricing (Standard "$20"); keboola.com/pricing ("Enterprise is quoted per contract"). This names a criterion and no weights, so it fits page-structures 4.6.
2. Replace the repeated Keboola con: +0.5 pts (W4 from Partial to Pass) · S · Keboola listing, Cons, replace bullet 2 "Enterprise pricing needs a sales conversation."
   Paste-ready: "Free projects idle for 30 days are flagged, then deleted after 45 more."
   Source (verified this run): keboola.com/pricing: "A Free project that uses no minutes for 30 days is marked inactive … if there is still no activity 45 days later, the project is deleted."
3. Plan the year rollover before Jan 1, 2027: 0 pts now, but it protects about 3.1 pts (H1 2.33 and F5 0.8) and avoids the V4 cap at 59 · S edit, but M in practice · H1 `<span class="dim">for 2026</span>`, meta description, JSON-LD `headline` and `description`.
   Paste-ready: "for 2027" in all four places, plus the matching `dateModified` and visible "Updated" date. Do it only together with a real price re-check, and update "prices checked Dec 6, 2026" in the byline, meta and the price note. Bumping only the year is a date change without a content change, which T6 counts against the page. The slug does not change.

After wins 1 and 2: about 88 (Strong). Reviews guidance rises to 9.4 and Writing to 10.0.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | R8 | Explicit #1 vs #2 sentence (win 1) | Airbyte, Why we picked it | 0.75 | S |
| 2 | W4 | Swap Keboola Cons 2 for the idle-project limit (win 2). Optional: Matillion's Pricing field repeats its summary paragraph 2 ("Teams and Scale through sales"). Replace one with a different documented fact [NEEDS SOURCE: a Matillion limit from maia.ai/pricing, re-checked] | Keboola Cons; Matillion Pricing | 0.5 | S |
| 3 | E2 | State how many tools were considered before the 7 were picked, in the method lead paragraph (up to 35 words). Example: "On December 6, 2026 we read the docs, pricing and security pages of [NEEDS HUMAN INPUT: number] Fivetran alternatives and ranked 7; no tool was installed, run or benchmarked." page-structures 4.6 bans weights, not a count. research.md was deleted after publishing, so only the author knows the number | "7 Fivetran alternatives, one set of criteria", lead paragraph | 1.17 | L |
| 4 | E3 | Back each "best for" label with first-hand evidence, only where the author really used the product (free tiers exist for Airbyte Core, Keboola Free, dlt, Estuary Free and Skyvia Free). [NEEDS HUMAN INPUT: real use and what was seen] | Why we picked it, each listing | 1.17 | L |
| 5 | A2 | Add a reviewer or author whose real background includes data pipelines or ELT, where that is true. [NEEDS HUMAN INPUT: who, and their real experience] | Byline; About the author | 1.0 | L |
| 6 | F5, H1, V4 (time-sensitive) | Year rollover with a price re-check (win 3) | H1, meta, JSON-LD, byline | 0 now; about 3.1 pts plus the V4 cap from Jan 1, 2027 | M |
| 7 | Q2 (no points, Q2 already passes) | Name the lowest published paid entry in "Are Fivetran alternatives cheaper?". Facts already on the page: Airbyte Standard from $20 a month, Skyvia Basic $79 a month billed annually, dltHub $10 per runtime hour. Example addition: "The lowest published paid entries are Airbyte Standard at $20 a month and dltHub at $10 per runtime hour." (article, Dec 6, 2026; re-verified this run) | FAQ 3, after its first sentence, and in FAQPage JSON-LD | 0 | S |

Points overlap where one fix serves two items, so they don't add up exactly. Commit the working copy: the visible "Updated DEC 16, 2026" and `dateModified` are right for today's real changes, but git still shows Dec 14 as the last commit.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 (and the citation half of X5) | Each factual tool claim links to its primary source. Signals: "Blocks with numbers: 42, with a citation or link in the same block: 0". Only the 7 Visit buttons link out, and the quoted docs ("per the connector catalog", "its trust center lists…") have no URL | page-structures.md 0, Links and sources (user 2026-12-11): no inline vendor links, and Sources is one sentence with no links. Only review pages get the `src-list` (user 2026-12-14). Possible fix: extend the review `src-list` to alternatives pages | 3.0 |
| T4 | A visible statement of commercial relationships near the top | The disclosure line is a review-only rule (page-structures.md 0, user 2026-12-14). Alternatives pages list "a trust line" under "Not on the page" (4) | 1.5 |
| E1 | The publisher's own captures of each product in use | page-structures.md 4: "Not on the page: … screenshots". The author must also really use each product [NEEDS HUMAN INPUT] | 2.33 |
| R3, E6 | A numeric comparison across the decision factors (deployment, SSO tier, certifications, billing unit), which is original compiled data | page-structures.md 4.2: the table has Rank, Tool and Pricing columns, "No other columns". The new SSO FAQ compiles one factor in prose, which is not enough for R3 or E6 | 1.92 (R3 0.75, E6 1.17) |
| V5 (record keeping, 0 points) | The user approved Fivetran as this page's subject on 2026-12-06 | `excluded-vendors.md` lists comparison-page and review-page exceptions for Fivetran (lines 15 and 17) but no alternatives-page exception, so lint and signals still flag Fivetran here. Add the 5 alternatives pages (PagerDuty, Fivetran, Snowflake, TeamViewer, Jenkins) to that file | 0 |

R8 and E2 have moved out of this table since score-1: R8 can pass with explicit criteria and no weights (fix 1), and a count of tools considered is not banned (fix 3).

## Section by section (LLM-judged)
The four ratings are 0 to 10, in this order: Direct · Stands alone · Sourced · No filler.

| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro: dek, Switching from card, short answer, quick picks | 9 | 8 | 6 | 9 | 8.0 | Sources unlinked (house rule). The Airbyte "Review →" now goes to /airbyte-review/ |
| 01 Airbyte | 9 | 9 | 5 | 8 | 7.8 | Never says why it beats #2; "free self-hosted" is said 5 times on the page |
| 02 Keboola | 9 | 9 | 5 | 7 | 7.5 | "Enterprise is quote-only" appears in the summary, Stay with, Pricing and Cons |
| 03 dltHub | 9 | 9 | 5 | 9 | 8.0 | Cap fixed, new dlt 1.31.0 fact added; quotes still unlinked |
| 04 Matillion | 9 | 8 | 5 | 8 | 7.5 | Summary paragraph 2 and Pricing both say Teams and Scale go through sales |
| 05 Estuary | 9 | 9 | 6 | 8 | 8.0 | None beyond unlinked quotes |
| 06 Skyvia | 9 | 9 | 5 | 8 | 7.8 | Unlinked quotes; the MCP line could name the release-notes source |
| 07 Rivery | 9 | 9 | 5 | 8 | 7.8 | Unlinked quotes |
| Why teams look for Fivetran alternatives | 9 | 8 | 6 | 9 | 8.0 | The 4 Fivetran quotes have no links (house rule) |
| 7 Fivetran alternatives, one set of criteria | 8 | 8 | 6 | 9 | 7.8 | No count of tools considered |
| FAQs about Fivetran alternatives | 9 | 9 | 5 | 9 | 8.0 | "Cheaper?" still names no lowest entry price |
| Sources | 5 | 7 | 3 | 7 | 5.5 | One sentence, no links (house rule for non-review pages) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Airbyte (#1): "Standard starts at $20 a month"; "Plus at $189 a month"; FAQ "Airbyte adds [SSO] from Plus" | "$20"; "$189"; "Plus includes everything in Standard, plus SSO, field renaming, 15-minute syncs, 2 workspaces" | https://airbyte.com/pricing | Correct |
| 2 | Keboola: Free "120 compute minutes in the first month, then 60 minutes a month, with top-ups at $0.14"; FAQ: SSO on Enterprise | "Free: $0, 120 minutes in the first month, then 60 a month, extra minutes $0.14. Enterprise is quoted per contract and adds SSO" | https://www.keboola.com/pricing | Correct |
| 3 | Keboola: "since December 2026, apps with single sign-on can admit only members of chosen groups" | Dec 14, 2026: "Apps with single sign-on can now admit only members of chosen groups" | https://www.keboola.com/changelog | Correct |
| 4 | dltHub: "$10 per runtime hour, with no minimum spend"; "SSO, SCIM and audit logs not on pay-as-you-go"; "Pay-as-you-go allows one production workspace" | "$10 per runtime hour, all-in, excl. VAT"; Minimum spend "None"; "Production workspaces 1"; Audit logs, SSO, SCIM "Not included" | https://dlthub.com/pricing | Correct |
| 5 | dlt: "CDC merge strategy: added in dlt 1.31.0 (October 2026), it upserts a full snapshot and deletes rows missing from it" | 1.31.0, 07 Oct: "Loads a full snapshot as an upsert and deletes destination rows that are missing from it." | https://github.com/dlt-hub/dlt/releases | Correct |
| 6 | "Matillion's Maia Foundation, formerly the Data Productivity Cloud" | "Maia Foundation (Formerly Data Productivity Cloud)" | https://www.matillion.com/data-productivity-cloud | Correct (was Wrong in score-1) |
| 7 | Estuary: "since September 2026, a HubSpot materialization connector writes warehouse data back to the CRM"; "Cloud plan has no dedicated compute or support SLAs"; SSO on Enterprise | Update dated "September 28, 2026": "Estuary's new HubSpot materialization connector supports this reverse ETL workflow." Pricing: "Dedicated compute" and "Dedicated support with custom SLAs": Cloud "Not included"; SSO: Enterprise only | https://estuary.dev/product-updates/hubspot-reverse-etl/ · https://estuary.dev/pricing/ | Correct |
| 8 | Skyvia: "MCP server: added in December 2026, it lets you manage Skyvia from Claude and ChatGPT in plain language" | December 2026 release notes: "The new Skyvia MCP server lets you manage Skyvia from Claude and ChatGPT in plain language." | https://docs.skyvia.com/recent-releases/december-2026.html | Correct. Skyvia's separate MCP endpoints (data access) date from September 2025; the article's line is about the newer management server |
| 9 | Skyvia: "Data Flow needs the Standard plan or higher"; Basic "$79 a month billed annually, or $99 monthly, for 5M records"; FAQ "documents Google and Salesforce sign-in rather than SAML" | Data flow row: Free and Basic "Not included", Standard and Professional "Included"; "5 M records per month: 79 USD per month, billed annually; 99 USD per month, billed monthly"; security page: "Sign in with Google Sign in with Salesforce" | https://skyvia.com/pricing · https://skyvia.com/security | Correct. An Okta catalog page (last updated 2022) shows a generic protocol list that includes SAML, but no Skyvia page found documents SAML. Re-check if Skyvia adds it |
| 10 | Rivery: Base "$0.9 / BDU credit" (Boomi Data Unit); "Trial ends at 14 days or 1,000 credits, whichever comes first" | "$0.9 / BDU credit Boomi Data Unit Credit"; "for 14 days or 1,000 free credits (worth $1,200) of usage, whichever expires first" | https://rivery.io/pricing/ | Correct |

Totals: 10 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown. Covered: the #1 pick and all 6 other alternatives, with priority on the facts added since score-1. Fetched copies are in `tech-listicle-team/cache/scores/fivetran-alternatives/c2/`.

Note, not scored: Airbyte's pricing FAQ says Airbyte Core is "free to use and modify under the Elastic License 2.0". The page calls Airbyte "Best for open-source ELT" and an "open-source exit". Airbyte's own pages use "open source" too, so this is not a Wrong claim. "Source-available" would be more exact for the platform.

## Area details

### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Pass | 10 of 10 Correct, including the Matillion rename that was Wrong in score-1 | G |
| T2 Claims sourced | Fail | Signals: "Blocks with numbers: 42, with a citation or link in the same block: 0". Sources: "We built this page from each vendor's official pricing pages, documentation…" with no links. House rule blocks the fix | G |
| T3 Cons honest | Pass | Real limits for every tool, sharper than before: "Cloud plan has no dedicated compute or support SLAs." (Estuary); "Data Flow needs the Standard plan or higher." (Skyvia) | G |
| T4 Commercial relationships disclosed | Partial | Nothing is hidden (no affiliate URLs, Visit links nofollow), but signals: "Disclosure text: none found". House rule | G, H |
| T5 No overclaims | Pass | "Airbyte is the best Fivetran alternative on our rubric." No "most" or "only" claims | G |
| T6 Dates honest | Pass | Visible "Updated DEC 16, 2026" equals JSON-LD `dateModified` 2026-12-16 (signals: match yes). The working-copy diff shows real content changes today: new FAQ, 4 dated facts, 3 replaced cons | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | 19 vendor logos and the author photo only; "no tool was installed, run or benchmarked" (dek). Honest, but no evidence of use | G |
| E2 Method stated | Partial | Criteria, sources, date and docs-based method are stated ("built only from official docs and pricing pages"). The number of tools considered is missing (fix 3) | G |
| E3 "Best for" picks backed | Partial | Each label has a specific reason plus a doc fact, for example Estuary "Best for real-time CDC" with "Log-based CDC with a free 10 GB monthly tier." No first-hand evidence | G |
| E4 Analysis beyond vendor claims | Pass | "Stay with Fivetran if" for every tool; "Not by default, because each vendor bills on a different unit." (FAQ); the cross-tool SSO answer | G |
| E5 Paraphrase test | Pass | No match elsewhere for "dltHub leaves SSO off pay-as-you-go" or "You want role-based access control on a self-serve plan rather than on Pro or Enterprise Flex" | G |
| E6 Original data or visuals | Partial | The table copies each vendor's price and free access. The SSO FAQ compiles one factor across 7 tools, but in prose with no data grid | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best Fivetran alternatives for 2026" with 7 listings. The year fails on Jan 1 (fix 6) | G |
| H2 Answer near top | Pass | Comparison table at 3.2%, short answer before the first H2 at 11.5% | S |
| H3 No filler before answer | Pass | A 42-word dek, then the Switching from table | G, O |
| H4 Decide without searching again | Pass | Price, "Who it's for", "Stay with Fivetran if", Cons, table, SSO by plan | G |
| H5 Format matches intent | Pass | Ranked list with a comparison table | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots | G |

### 4. Fit with Google's reviews guidance (alternatives): 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool rated | Pass | Now complete: pricing in the table, deployment in FAQ 2, SSO for all 7 in the new FAQ ("Matillion includes built-in SSO on every edition… Skyvia documents Google and Salesforce sign-in rather than SAML"), limits in Cons | G |
| R2 What sets each apart | Pass | A best-for label plus "Switch if" for each | G |
| R3 Numeric comparison across factors | Partial | Numbers for price and free access only. House rule fixes the columns | G |
| R4 Pros and cons for every tool | Pass | 3 and 3 in all 7 listings | G |
| R5 Recent changes | Pass | All 7 now: Airbyte "no longer sells Self-Managed Enterprise"; Keboola "since December 2026"; dlt "1.31.0 (October 2026)"; Matillion "formerly the Data Productivity Cloud"; Estuary "since September 2026"; Skyvia "added in December 2026"; Rivery "owned by Boomi since a December 2024 acquisition" | G |
| R6 Links to useful resources | Pass | A pricing Visit button for every tool | G |
| R7 Each entry stands alone | Pass | Each listing has what it is, price, who it suits and limits | G |
| R8 Ranking explained | Partial | "It ranks #1 of 7 Fivetran alternatives on our rubric" and "documents every integration element we check", but nothing says why #1 beats #2 (fix 1) | G |

### 5. Coverage of the question: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | Keyword in the title, H1, meta and 4 H2s (signals) | S |
| Q2 Sub-questions answered | Pass | 10 of 12, or 83% (table below) | S |
| Q3 Answers easy to find | Pass | Labelled fields, the table and 5 FAQ headings | S |
| Q4 Focused | Pass | No off-intent sections | G |
| Q5 Slug describes page | Pass | /fivetran-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | 3,263 main words in raw HTML; picks, table and prices are static | S |
| X2 Real `<table>` with header row | Pass | `<table class="ft">` with `<thead>` and `<th scope="col">` | S |
| X3 Sections stand alone | Pass | Signals: no section opens with a pronoun; H3s name the tool | S |
| X4 Quotable statements | Pass | "Estuary is a data movement platform that unifies log-based CDC, SaaS and batch sources in one pipeline…" | S |
| X5 Specific facts per tool section | Pass | Prices, limits, certifications and now a dated change in every listing. Missing links count under T2 | S? |
| X6 Neutral wording | Pass | Signals: no hype or AI-tell words | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger" linked to /authors/sameer-misger/ | G |
| A2 Author page with relevant background | Partial | Bio: "Leads application development for omnichannel customer experience systems… Java developer since 2012". Not data integration | G |
| A3 Technical depth | Pass | MAR, log-based CDC, BYOC data planes, SCIM, CDC merge strategy, ISO/IEC 27001:2013 vs 2022 | G |
| A4 Credentials real | Unknown | JSON-LD certifications and LinkedIn can't be checked; no outside source found | G |
| A5 Topic fits the site | Pass | A data tool page in the Data hub | G |

### 8. Writing quality and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | Signals: 1 of 83 over the cap, the author bio, where "More from Sameer" counts as a sentence. The 4 listings flagged in score-1 are split | H |
| W2 Clean wording | Pass | 0 em dashes, no banned words | H |
| W3 No errors | Pass | None found | G |
| W4 No repetition | Partial | The 3 repeats named in score-1 are gone. Remaining: Keboola "Enterprise pricing comes only as a quote." (summary), "a quoted Enterprise contract" (Stay with), "Enterprise pricing needs a sales conversation." (Cons) | H |
| W5 House structure | Pass | Switch layout in the 4.x order, 7 tools, 5 FAQs (the cap) | H |
| W6 No invisible Unicode | Pass | Signals: 0 | O |

### 9. Freshness and dates: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 16, 2026" | G |
| F2 Matches JSON-LD `dateModified` | Pass | `"dateModified": "2026-12-16"` (fixed since score-1) | G |
| F3 Updated in last 90 days | Pass | Today | S |
| F4 "Prices checked" date | Pass | "Prices checked by hand on Dec 6, 2026 from vendor pricing pages, in USD" | H |
| F5 No stale year | Pass | "for 2026" is current until Dec 31 | G |

### 10. On-page SEO and schema: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Fivetran alternatives \| TheDevEdit" | G, O |
| S2 Meta description | Pass | "The 7 best Fivetran alternatives for 2026, ranked from official docs…" | G |
| S3 Headings | Pass | One H1, no skipped levels | G |
| S4 Canonical | Pass | https://thedevedit.com/fivetran-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline matches H1, author matches byline, `dateModified` matches, and the FAQPage has the same 5 Q&As as the visible FAQ | G |
| S6 Images | Pass | 19 decorative logos with empty alt; author photo | G |
| S7 Internal links | Pass | Now links /airbyte-review/ (quick pick) and /airbyte-vs-fivetran/ (FAQ 1), plus /alternatives/, /data/, /tableau-alternatives/, /postgresql-review/. /fivetran-review/ is still unlinked (optional) | G |

## Sub-questions
The Fan-out field in the keyword memory was empty, though score-1 built this list from one search and the H2/H3 headings of airbyte.com/learn/fivetran-competitors and hevodata.com/learn/fivetran-alternatives. This run reused the same 12 questions so the scores compare, and saved them as the page's Fan-out. No new question added.

| Sub-question | Source | Answered? | Where |
|---|---|---|---|
| What is the best Fivetran alternative? | search | Yes (1) | The short answer |
| Is there a free or open-source Fivetran alternative? | search | Yes (1) | FAQ "Is there a free alternative to Fivetran?" |
| What is the cheapest Fivetran alternative? | search | Partly (0.5) | FAQ "Are Fivetran alternatives cheaper?" names no lowest entry (fix 7) |
| Which alternatives can be self-hosted or run in my own cloud? | inferred | Yes (1) | FAQ "Which Fivetran alternatives can run in my own cloud?" |
| Why do teams leave Fivetran? | search | Yes (1) | "Why teams look for Fivetran alternatives" |
| What changed in Fivetran pricing in 2026? | search | Yes (1) | Why 01 and 02 |
| Is Airbyte better than Fivetran? | search | Yes (1) | Airbyte Switch if / Stay with, plus the new link to /airbyte-vs-fivetran/ |
| Which alternative is best for real-time CDC? | inferred | Yes (1) | Estuary, "Best for real-time CDC" |
| Do alternatives include reverse ETL? | inferred | Yes (1) | FAQ "Do Fivetran alternatives include reverse ETL?" |
| Which alternatives have SSO and SOC 2 for enterprise use? | inferred | Yes (1) | New FAQ "Which Fivetran alternatives include SSO?"; SOC 2 in each listing |
| How do I migrate from Fivetran? | search | No (0) | page-structures.md 4 bans "migration steps we did not run" |
| What does the Fivetran and dbt Labs merger mean? | search | Partly (0.5) | Why 04 gives the merger date but not its effect |

Score: 10 of 12 (83%), Pass.

## Off-page (not scored)
- Reputation: "thedevedit" -site:thedevedit.com returned only lookalike domains, and "Sameer Misger" thedevedit returned other people named Sameer. Rater guidelines 3.3.5 treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called.

## Changes since the last score
| Area | Score-1 | Score-2 | Change |
|---|---|---|---|
| Trust and accuracy | 6.7 | 7.5 | +0.8 |
| Experience and originality | 5.8 | 5.8 | 0 |
| Helpfulness and intent | 10.0 | 10.0 | 0 |
| Fit with reviews guidance | 7.5 | 8.8 | +1.3 |
| Coverage of the question | 10.0 | 10.0 | 0 |
| AI extraction | 10.0 | 10.0 | 0 |
| Expertise and authorship | 8.8 | 8.8 | 0 |
| Writing and house style | 8.3 | 9.2 | +0.8 |
| Freshness and dates | 8.0 | 10.0 | +2.0 |
| On-page SEO and schema | 9.3 | 10.0 | +0.7 |
| **Overall** | **82 (Good)** | **87 (Strong)** | **+5** |

Score-1 fixes:
- 1 Matillion rename (T1): done. The summary now reads "Matillion's Maia Foundation, formerly the Data Productivity Cloud".
- 2 `dateModified` (F2): done, set to 2026-12-16 with the visible date. That is right, because real content changed today.
- 3 Split 4 paragraphs (W1): done.
- 4 SSO FAQ (R1): done, including Keboola and Skyvia, which score-1 left as NEEDS SOURCE. Added to the FAQPage JSON-LD too.
- 5 Recent changes for Keboola, dltHub, Estuary, Skyvia (R5): done, plus the Rivery BDU name.
- 6 First-hand evidence (E3): not done (needs the author).
- 7 Internal links (S7): done for /airbyte-review/ and /airbyte-vs-fivetran/; /fivetran-review/ not linked (optional).
- 8 Repeated cons (W4): done for Estuary, dltHub and Skyvia. Keboola's repeat remains (fix 2). The new cons were verified this run.
- 9 Data-pipeline author (A2): not done (needs the author).
- 10 Year rollover: not yet due (fix 6).
- Also done: Rivery's trial now names the 1,000-credit cap, which score-1 flagged in the section table.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
