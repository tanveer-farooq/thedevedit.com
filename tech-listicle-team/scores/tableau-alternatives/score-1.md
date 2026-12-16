# Article score: The 7 best Tableau alternatives for 2026

Source: tableau-alternatives/index.html · Type: alternatives · Primary query: tableau alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 83/100 (Good)
No veto applies, so the score is not capped.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed. robots.txt allows every search and AI crawler, and the main text (3,158 words) is in the raw HTML.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 6.7 | 12.0 | G, G, G, G/H, G, G | normal | No vendor or docs links behind the quoted doc facts (T2, house-blocked); ThoughtSpot user range is outdated (T1) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G x6 | normal | No first-hand evidence of use (docs-based method, screenshots barred by house rule) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, G/O, G, G, G | normal | None |
| 4 | Fit with reviews guidance | 12 | 8.1 | 9.8 | G x8 | normal | Comparison table has prices only; ranks 4 to 7 not explained |
| 5 | Coverage of sub-questions | 10 | 10.0 | 10.0 | S, S, S, G, S | normal | Migration and AI-features questions only partly answered |
| 6 | Easy for AI engines to extract | 10 | 10.0 | 10.0 | S, S, S, S, S?, S | normal | None (citation gap counted once, under T2) |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G x4 (A4 Unknown) | normal | Author background is Java and contact-centre work, not BI |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, H, G, H, H, O | normal | Repeated "Stay with Tableau" reasons and "covers all six analytics features" |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, G, S, H, G | normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G x7 | normal | No link to the live /tableau-review/ page |
| | **Total** | **100** | | **83.3 → 83** | | | |

## Vetoes
None.
- V1: no testing claim. The page says "No tool was installed, run or benchmarked" (dek and criteria section).
- V2: no Wrong buyer fact. The ThoughtSpot user range is Outdated, not Wrong (see claim 7).
- V3: no paid, sponsored or affiliate links. All 10 outside links are `rel="nofollow noopener"` Visit buttons to vendor pages.
- V4: the H1 says 7 and the page reviews 7. The year 2026 is current.
- V5: no vendor from `excluded-vendors.md` appears.
- V6: no evidence of an invented author (A4 is Unknown, not Fail).

## 3 fastest wins
1. **T1: update the outdated ThoughtSpot plan limits**: +1.5 pts · S · ThoughtSpot entry, opening paragraph 2 and the third Cons bullet
   - Replace "As of Dec 2026, Essentials starts at $25 per user per month billed annually, for 5 to 50 users and up to 25M rows. SAML and OIDC single sign-on start on Pro, which starts at $50 per user."
   - Paste-ready: "As of Dec 2026, Essentials starts at $25 per user per month billed annually, for 10 to 50 users and up to 25M rows. SAML and OIDC single sign-on start on Pro, which starts at $50 per user." (thoughtspot.com/pricing, checked 2026-12-16)
   - Then replace the Cons bullet "Per-user Pro and Enterprise cap Spotter at 25 queries per user monthly."
   - Paste-ready: "Unlimited Spotter is a paid add-on on Pro and Enterprise." (thoughtspot.com/pricing feature table, checked 2026-12-16)
   - This is a real content change, so set the visible Updated date and the JSON-LD `dateModified` (fix 3) to the edit date. Leave "prices checked Dec 5, 2026" alone unless every price is checked again.
2. **T4: disclose that there are no commercial links**: +1.5 pts · S · Switching from card, bottom note strip. The third note is an empty `<p></p>` (after "How we rank: …").
   - Paste-ready: "No sponsored placements or affiliate links on this page."
   - This is the house wording already used on /tableau-review/. It needs no ranking or commission wording.
3. **F2: add `dateModified` to the Article JSON-LD**: +0.8 pts · S · `<head>`, Article block, the line after `"datePublished": "2026-12-05",`
   - Paste-ready: `"dateModified": "2026-12-05",`
   - If fix 1 is applied, use the edit date here and in the visible "Updated" line.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 | Update the ThoughtSpot user range from 5 to 50 to 10 to 50, and replace the 25-query Spotter con (text above) | ThoughtSpot opening paragraph 2; Cons bullet 3 | +1.5 | S |
| 2 | T4 | Put "No sponsored placements or affiliate links on this page." in the empty third note | Switching from card, note strip | +1.5 | S |
| 3 | F2 | Add `dateModified` to the Article JSON-LD | `<head>` JSON-LD | +0.8 | S |
| 4 | E6 | Add a same-seat cost line: for 10 users on yearly billing, Power BI Pro $140 a month (10 x $14), Preset Professional $200 (10 x $20), ThoughtSpot Essentials $250 (10 x $25), Holistics Entry $800 (10 users included); Looker and Sigma price through sales. Metabase: `[NEEDS SOURCE: whether the $6 extra-user price on Starter applies on yearly billing]`. Tableau: `[NEEDS SOURCE: Tableau Cloud Creator per-user price, since $15 is the entry seat]`. Sources: each vendor's pricing page, checked 2026-12-16. This raises E6 (original effort), not E1. | FAQ "Do Tableau alternatives cost money?" (replace its second sentence, keep it at 2 sentences and 60 words) | +1.17 | M |
| 5 | W4 | Say each reason once. Four "Stay with Tableau if" lines (Power BI, Metabase, Holistics, Sigma) lean on Desktop and Prep Builder. Two (ThoughtSpot, Looker) reuse "Tableau Cloud starts at $15". Four "Why we picked it" fields open with "covers all six analytics features we check". Sigma's Pricing field repeats its opening paragraph. Give each line a different, sourced reason. | Stay with lines; Why we picked it; Sigma Pricing | +0.5 | S |
| 6 | R5 | Add one dated change per tool. Verified now: ThoughtSpot's pricing page changed after 2026-12-08 (Wayback snapshot shows "From 5 to 50 users", live page shows "10-50 users"). Preset says "Beginning January 1, 2027, sales tax applies to customers located in California." Metabase, Holistics, Sigma: `[NEEDS SOURCE: changelog or release note]`. | Each tool's Pricing or Standout features field | +0.75 | M |
| 7 | R8 | Explain in words why ThoughtSpot, Looker, Holistics and Sigma rank 4 to 7, as the page already does for #1 and #3. Facts on the page: ThoughtSpot has published per-user prices and a self-managed Software edition but no lasting free tier; Looker and Sigma publish no list price; Holistics is cloud-only. Confirm each reason against the rubric: `[NEEDS SOURCE: research rubric for ranks 4 to 7]`. No weights or scores (house rule). | Why we picked it, tools 4 to 7 | +0.75 | M |
| 8 | S7 | Link the live Tableau review once, from the FAQ (house allows one FAQ link, anchor of 3 words or fewer), for example "Tableau review" pointing to /tableau-review/ | FAQ "What is the best alternative to Tableau?" | +0.29 | S |
| 9 | E3 | Back the best-for picks with first-hand evidence: `[NEEDS HUMAN INPUT: real use of each tool by the author or a named reviewer, stated only where true]`. The screenshot route is house-blocked (see below). | Why we picked it | +1.17 | L |
| 10 | A2 | Show background relevant to BI tools on the author page, or add a named reviewer with that background: `[NEEDS HUMAN INPUT: real BI or analytics experience, only if true]` | /authors/sameer-misger/ (author data, not this page) | +1.0 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to primary sources. On this page 41 blocks hold numbers and none has a link in the same block. The quoted doc facts (SOC 2, RLS, Copilot capacity, Report Server licensing, LookML) are attributed by name but not linked. The Sources section has no links. | `page-structures.md` 0 "Links and sources" (2026-12-11): no inline vendor or docs links; the Sources link list (`src-list`) is for review pages only. Extending `src-list` to alternatives pages would satisfy T2 without inline links. | +3.0 |
| E1 | The publisher's own captures of each product in use | `page-structures.md` 4 "Not on the page: … screenshots" and 1.4 (review images capture public pages); docs-based method | +2.33 |
| E2 | The number of tools considered and the rubric weights | `page-structures.md` 4.6: "No weights or scoring arithmetic; those stay in research.md". The lead paragraph is capped at 35 words. | +1.17 |
| R3 | A comparison with numbers across the decision factors (SSO plan, deployment, free tier, limits) | `page-structures.md` 4.2: table columns are Rank, Tool and Pricing only, "No other columns" | +0.75 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching from card and short answer | 9 | 8 | 6 | 9 | 8.0 | Empty third note; table compares price only |
| 01 Microsoft Power BI | 9 | 9 | 6 | 9 | 8.3 | Doc quotes (Report Server, RLS, Copilot) named but not linked |
| 02 Metabase | 9 | 9 | 6 | 8 | 8.0 | Stay-with line repeats the Desktop and Prep reason |
| 03 Preset (Apache Superset) | 9 | 9 | 7 | 9 | 8.5 | Rank explained only as an alphabetical tie-break |
| 04 ThoughtSpot | 8 | 9 | 5 | 9 | 7.8 | Outdated user range and Spotter cap |
| 05 Looker | 8 | 9 | 6 | 9 | 8.0 | No list price; why #5 not explained |
| 06 Holistics | 9 | 9 | 6 | 9 | 8.3 | Integrations sourced to "homepage and pricing page", not docs |
| 07 Sigma | 7 | 8 | 5 | 8 | 7.0 | No price; the Pricing field repeats the opening paragraph |
| Why teams look for Tableau alternatives | 8 | 8 | 6 | 9 | 7.8 | Salesforce quotes not linked (house rule) |
| 7 Tableau alternatives, one set of criteria | 8 | 9 | 5 | 9 | 7.8 | No count of tools considered, no weights (house rule) |
| FAQs about Tableau alternatives | 9 | 9 | 6 | 9 | 8.3 | First answer is 3 sentences, over the 2-sentence cap |
| Sources | 5 | 7 | 2 | 7 | 5.3 | Names kinds of pages but no URLs (house rule) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Tableau Cloud from $15/user/mo, billed annually; Tableau Next from $40; Cloud and Next "require an annual contract" | Tableau Cloud card amount "15", Tableau Next "40", "/User/Month (Billed annually)"; "These editions requires an annual contract." | https://www.salesforce.com/analytics/pricing/ (tableau.com/pricing returned 403) | Correct |
| 2 | Power BI Pro $14 per user per month paid yearly; Premium Per User $24 | "Power BI Pro $14.00 user/month, paid yearly"; "Power BI Premium Per User $24.00 user/month, paid yearly" | https://www.microsoft.com/en-us/microsoft-fabric/features/power-bi/pricing | Correct |
| 3 | Copilot needs F2+ Fabric or P1+ Premium capacity, not Pro alone | "The workspace must be in either Premium Power BI (P1 and above) or paid Fabric (F2 and above) capacity." | https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-enable-power-bi | Correct |
| 4 | Report Server needs F64+ capacity or SQL Server core licenses, not Pro | "currently available through Fabric F64+ reserved instances and various SQL licensing options" | https://learn.microsoft.com/en-us/power-bi/report-server/get-started | Correct |
| 5 | Metabase Starter $100 a month for 5 users ($90 yearly), plus $6 per extra user; Pro $575 a month for 10 users; SOC 2 Type II and SOC 1 | "Starter $100 $90 / mo."; "First 5 users included"; "+ $6 per user"; "Pro $575 $517.50 / mo."; "upholds SOC 2 Type II and SOC 1 certifications" | https://www.metabase.com/pricing/ | Correct |
| 6 | Preset Starter free for up to 5 users; Professional $20 annual or $25 monthly; SSO, SCIM and audit logs need Enterprise | "Starter is free for up to 5 users; Professional is $25 per user per month billed monthly, or $20 billed annually." Enterprise lists "Single sign-on (SSO) + SCIM integration Audit logs" | https://preset.io/pricing/ | Correct |
| 7 | ThoughtSpot Essentials $25 per user billed annually "for 5 to 50 users and up to 25M rows"; Pro caps Spotter at 25 queries per user monthly | Live: "Essentials supports 10-50 users and up to 25M rows of data." Wayback 2026-12-08: "From 5 to 50 users"; "Spotter AI Agents (25 queries/month per user)". The live page no longer shows the 25-query cap. | https://www.thoughtspot.com/pricing ; http://web.archive.org/web/20261208000148/https://www.thoughtspot.com/pricing | Outdated (true on the Dec 5 check date, changed after Dec 8) |
| 8 | Looker editions sold under annual contracts via sales; Standard sized for up to 50 internal users; extra Conversational Analytics tokens bill from Feb 1, 2027 | "Standard: … for small organizations or teams with fewer than 50 users"; "Annual commitment Call sales"; "Starting February 1, 2027, monthly token allocations and pay-as-you-go billing … take effect" | https://cloud.google.com/looker/pricing | Correct |
| 9 | Holistics Entry $800 a month yearly ($960 monthly) for 10 users and 100 reports; extra users $12.5 to $15; SAML and SCIM need Security Compliance Suite | "$960 /month … $800 /month … 100 reports First 10 users"; "Additional User $15/month … $12.5/month"; Security Compliance Suite lists "Enterprise SSO/SAML" and "SCIM account provisioning" | https://www.holistics.io/pricing/ | Correct |
| 10 | Sigma is "Live query only (no extracts)" and points to SOC 2 Type II and ISO/IEC 27001 reports | "Live query only (no extracts)"; "SOC 2 Type II, ISO/IEC 27001, GDPR/CCPA posture, and other reports live in one place" | https://www.sigmacomputing.com/product/architecture | Correct |

Totals: 9 Correct, 0 Wrong, 1 Outdated, 0 Unsupported, 0 Unknown. Sigma's pricing link redirects to its contact page, which matches the article. The "Try Sigma free" text was not in the server HTML, so that wording was not checked.

## Area details

### 1. Trust and accuracy: 6.7/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Partial | 9 of 10 Correct. One Outdated buyer fact: "for 5 to 50 users and up to 25M rows" (ThoughtSpot), now "10-50 users" on the live page. Outdated does not trigger V2. | G |
| T2 Claims sourced | Fail | Signals: "Blocks with numbers: 41, with a citation or link in the same block: 0". The only outside links are 10 Visit buttons to pricing pages (Sigma's goes to the homepage). Doc facts are named ("per Microsoft's DirectQuery docs") but not linked. House-blocked, see the decision table. | G |
| T3 Cons honest | Pass | Real limits for every tool, e.g. "Report Server needs F64+ capacity or SQL Server core licenses, not Pro." (Power BI) and "No on-premise option; Holistics is fully cloud-based." | G |
| T4 Commercial relationships disclosed | Partial | No commercial links (signals: rel=sponsored 0, affiliate-looking URLs none). Signals: "Disclosure text: none found"; the third note in the Switching card is empty. | G, H |
| T5 No overclaims | Pass | The "only" claim is scoped and true: "the only tool here with all three deployment routes we check" (Power BI, Why we picked it). | G |
| T6 Dates honest | Pass | Visible "Updated DEC 05, 2026". Git: placeholder on 2026-12-05, content published 2026-12-06 (2934af1); later commits are site-wide link, logo and meta changes. The date has not been bumped without a change. JSON-LD `dateModified` is missing: see F2. | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | Images are vendor logos (19 with empty alt) and the author photo; no captures of any product. House-blocked. | G |
| E2 Method stated | Partial | "On December 5, 2026 we read each tool's official docs, pricing and security pages. No tool was installed, run or benchmarked" plus 5 criteria. Missing: how many tools were considered, and weights. House-blocked. | G |
| E3 Best-for picks backed | Partial | Specific reasons with doc facts, e.g. Metabase "Its free Open Source edition self-hosts with unlimited users" (Why we picked it). No first-hand evidence. | G |
| E4 Beyond vendor claims | Pass | A "Stay with Tableau if" line for every tool; docs-found limits ("Everyone on a Starter team is a Team Admin."); recent changes ("standalone Copilot is retiring"). | G |
| E5 Paraphrase test | Pass | Exact-phrase searches for "Power BI is the only tool here with all three deployment routes we check" and "Preset matches Metabase on every criterion we check" found no other site. | G |
| E6 Original data or visuals | Partial | The comparison copies each vendor's own unit ("$90/mo for 5 users", "$20/user/mo", "$800/mo for 10 users") with no same-seat cost. | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | H1 "The 7 best Tableau alternatives for 2026"; 7 tools reviewed; current year. | G |
| H2 Answer near top | Pass | Ranked table with best-for labels at 3% of the text; the short answer comes before the first H2 (11.8%). | S |
| H3 No filler before answer | Pass | The dek opens with a buyer fact: "Next starts at $40 per user a month." | G/O |
| H4 Decide without searching | Pass | Each entry has price, Who it's for, a Stay-with line, cons and limits; the table compares prices. | G |
| H5 Format matches intent | Pass | Ranked list of alternatives with a comparison table and switch or stay guidance. | G |
| H6 No ads interrupting | Pass | No sponsor slots or ads on the page. | G |

### 4. Fit with Google's reviews guidance (alternatives): 8.1/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| R1 Decision factors, every tool rated | Pass | Pricing, SSO plan, deployment, integrations and limits appear for each tool, e.g. "SAML and SCIM need the Security Compliance Suite." (Holistics) | G |
| R2 What sets each apart | Pass | A distinct best-for label and Why we picked it for each tool. | G |
| R3 Comparison with numbers | Partial | Table columns: Rank, Tool, "Pricing & free access as of Dec 2026" only. House-blocked. | G |
| R4 Pros and cons for every tool | Pass | Three pros and three cons per tool, all from docs. | G |
| R5 Recent changes | Partial | Present for Power BI ("standalone Copilot is retiring") and Looker ("tokens bill from February 1, 2027"); none for Metabase, ThoughtSpot, Holistics or Sigma. | G |
| R6 Links to resources | Pass | A Visit button per tool to its pricing page (Sigma to its homepage). | G |
| R7 Entries stand alone | Pass | Each opening paragraph names the tool, says it is a Tableau alternative and gives its rank. | G |
| R8 Ranking explained | Partial | #1 explained ("only tool here with all three deployment routes"); #3 by tie-break ("tied tools are listed alphabetically"); ranks 4 to 7 give no reason for the order. | G |

### 5. Coverage of the question and sub-questions: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | Title, H1 and 4 H2s carry "Tableau alternatives". | S |
| Q2 Sub-questions answered | Pass | 9 of 12 = 75% (see the table below). | S |
| Q3 Answers easy to find | Pass | Free, self-hosting, Google Cloud and cost each have a FAQ heading; price in the table. | S |
| Q4 Focused | Pass | No off-intent sections. | G |
| Q5 Slug describes page | Pass | /tableau-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | Signals: "main words in raw HTML: 3158"; picks, table and prices are server-rendered. | S |
| X2 Real `<table>` | Pass | `<table class="ft"><caption><h2>Tableau alternatives compared</h2></caption><thead>…<th scope="col">` | S |
| X3 Sections stand alone | Pass | Signals: no section opens with a pronoun; each H3 names the tool. | S |
| X4 Quotable statements | Pass | "Metabase is an open-source BI tool and Tableau alternative that you can self-host for free or run on Metabase Cloud." | S |
| X5 Specific sourced facts per tool | Pass | Versions, prices and limits in every entry, with named doc attribution ("per Looker's dialect docs"). Missing links are counted once, under T2. | S? |
| X6 Neutral wording | Pass | Signals: hype and banned words none. | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger Updated DEC 05, 2026" linking to /authors/sameer-misger/. | G |
| A2 Author page with relevant background | Partial | The page exists (rendered by JS from Author.dc.html). The bio covers "omnichannel customer experience systems" and "Java developer since 2012", not BI or analytics work. | G |
| A3 Technical depth | Pass | Correct terms: DirectQuery, RLS, F2 and P1 capacity, LookML access_filter, SCIM, SOC 2 Type II. | G |
| A4 Credentials real | Unknown | JSON-LD claims "Application Development Team Lead" at "IST Networks" and Genesys and Oracle certifications; none checkable from here (LinkedIn profile not fetched). No contradiction found. | G |
| A5 Topic fits site | Pass | Data category on a generic tech reviews site. | G |

### 8. Writing quality and house style: 9.2/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | 2 of 79 over the cap (the first FAQ answer, 3 sentences; the author bio, 3 sentences). | H |
| W2 Clean wording | Pass | 0 em dashes; no `content.md` section 5 words. | H |
| W3 No errors | Pass | No spelling or grammar errors found. | G |
| W4 No repetition | Partial | Desktop and Prep reason repeated in 4 Stay lines; "covers all six analytics features we check" repeated 3 times, plus "covers every analytics feature we check" twice; Sigma's Pricing field repeats its opening paragraph. | H |
| W5 House structure | Pass | Follows the Switch layout (4.1 to 4.8), 7 tools, labelled fields, table caption H2, Sources line. | H |
| W6 No invisible Unicode | Pass | Signals: 0. | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 05, 2026" | G |
| F2 Matches JSON-LD `dateModified` | Fail | The Article JSON-LD has `datePublished` only; signals: "JSON-LD dateModified n/a". | G |
| F3 Updated within 90 days | Pass | 11 days ago. | S |
| F4 Prices-checked date | Pass | "Prices checked by hand on Dec 5, 2026" | H |
| F5 No stale year | Pass | 2026 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Tableau alternatives \| TheDevEdit" (38 chars), house format. | G |
| S2 Meta description | Pass | 158 chars, gives the count, criteria and check date. | G |
| S3 Headings | Pass | One H1, no skipped levels. | G |
| S4 Canonical | Pass | https://thedevedit.com/tableau-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline, author and FAQ text match the visible page (the missing `dateModified` is counted under F2). | G |
| S6 Images | Pass | Logos have empty alt (decorative); the author photo has alt text. | G |
| S7 Internal links | Partial | The only internal links are to the author page and /data/ (opens in a new tab). Live /tableau-review/ and /data-visualization-tools/ are not linked. | G |

## Sub-questions
Source: one WebSearch for "tableau alternatives" plus the H2 and H3 headings of zoho.com/analytics/insightshq/tableau-alternatives.html and ramp.com/vendors/tableau/alternatives. The keyword memory had no fan-out queries.

| Sub-question | Answered? | Where |
|---|---|---|
| What is the best alternative to Tableau? (search) | 1 | Short answer; FAQ 1 |
| Is there a free or open-source Tableau alternative? (search) | 1 | FAQ "Is there a free alternative to Tableau?"; table |
| What is the cheapest alternative to Tableau? (inferred, from Secondary) | 1 | FAQ "Do Tableau alternatives cost money?"; Power BI Why we picked it |
| How much does Tableau cost, and why do teams switch? (search) | 1 | Switching from card; "Why teams look for Tableau alternatives" |
| Which alternative is easiest for non-technical users? (search) | 0.5 | ThoughtSpot "Switch if" only; no direct answer |
| Which alternatives have AI or natural-language questions? (search) | 0.5 | Spread across Standout features (Copilot, Metabot, Spotter, Sigma Assistant); no summary |
| Can I self-host a Tableau alternative or run it on premises? (inferred) | 1 | FAQ "Can I run a Tableau alternative on my own servers?" |
| Which alternative works with Google Cloud or BigQuery? (inferred) | 1 | FAQ "Which Tableau alternative works with Google Cloud?" |
| How do the alternatives handle security and governance (SSO, RLS, SOC 2)? (search) | 0.5 | Per-tool fields only; no side-by-side view |
| What is a good Tableau alternative for a small business? (search) | 0.5 | Metabase "Startups and product teams"; Preset Starter free for 5 users; not asked directly |
| Which alternative is best for embedding analytics in a product? (inferred) | 1 | Metabase best-for label "free self-hosting and embedding" |
| How hard is it to migrate from Tableau (workbooks, Prep flows)? (inferred) | 0 | Not covered. House bars "migration steps we did not run", but a documented import fact would be allowed. |

Score: 9 of 12 = 75%, Pass.

## Off-page (not scored)
- Reputation: a search for "thedevedit" outside thedevedit.com and a search for the author's name with the site name found nothing about either. Google's rater guidelines (3.3.5) treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
