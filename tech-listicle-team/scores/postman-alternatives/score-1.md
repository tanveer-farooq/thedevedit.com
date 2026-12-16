# Article score: The 7 best Postman alternatives for 2026

Source: postman-alternatives/index.html (live: https://thedevedit.com/postman-alternatives/) · Type: alternatives · Primary query: postman alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 85/100 (Strong)
No veto applies. The unrounded total is 84.7, so the page sits on the Strong line: any one of the fastest wins below keeps it there.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): local file, canonical https://thedevedit.com/postman-alternatives/, robots.txt in the repo allows Googlebot, Bingbot and every AI crawler checked, and 3,081 main words sit in the raw HTML. HTTP and X-Robots-Tag were not checked (local source).

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, H | Normal | No claim links to its source (house rule), and the page never says it has no paid links |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | No first-hand evidence of use (expected under the docs-based method; screenshots barred on this layout) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None |
| 4 | Fit with Google's reviews guidance | 12 | 8.1 | 9.8 | G | Normal | Table compares price only; the page never says why Apidog outranks Insomnia; few dated changes |
| 5 | Coverage of the question | 10 | 10.0 | 10.0 | S, G | Normal | Open-source and Postman-import answers are spread across listings, not answered once |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | Author background is contact-centre and Java work, nothing on API testing |
| 8 | Writing quality and house style | 6 | 8.3 | 5.0 | H, G, O | Normal | 5 paragraphs over the cap; Apidog's SSO and SCIM said five times |
| 9 | Freshness and dates | 4 | 9.0 | 3.6 | G, S, H | Normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | Normal | No internal link to the live /postman-review/ |
| | **Total** | **100** | | **84.7 → 85** | | | |

## Vetoes
None.
- V1: signals found no testing claims. The dek says "no tool was installed, run or benchmarked."
- V2: all 10 spot-checked claims are Correct, including two absence claims (Requestly has no free plan; Hoppscotch lists no gRPC client).
- V3: no sponsored or affiliate links (signals: rel=sponsored 0, affiliate-looking URLs none). Visit links carry `rel="nofollow noopener"`.
- V4: the H1 says 7 and the page reviews 7 tools; 2026 is the current year.
- V5: signals found no excluded vendors, and none of the 7 tools or Postman appears in `excluded-vendors.md`.
- V6: the author page exists. Its employer and certifications could not be checked (A4 Unknown), but nothing shows an invented persona.

## 3 fastest wins
1. State that the page has no paid links (T4): +1.5 pts · S · Switching-from card, bottom strip, third note. That `<p></p>` is empty today, right after "How we rank: …".
   Paste-ready: "No sponsored placements or affiliate links on this page."
   Verified this run: signals show 0 `rel="sponsored"` links and no affiliate URLs, and every Visit link is `rel="nofollow noopener"`. The wording is the one `page-structures.md` section 0 approves for reviews.
2. Explain why Apidog ranks #1 over Insomnia, and split the 3-sentence paragraph (R8 +0.75, plus 1 of 3 fixes for W1): +0.92 pts · S · Apidog, Why we picked it. This replaces the whole paragraph, whose first sentence ("Apidog covers GraphQL, gRPC and WebSocket requests, desktop, web and local-only use, and SSO, SCIM, RBAC and audit logs.") repeats the lead and Pros.
   Paste-ready (paragraph 1): "Its docs say you can "Send HTTP, GraphQL, gRPC, WebSocket, SOAP, and SSE requests." Its trust center lists "SOC 2 Type 2" and "ISO 27001:2022.""
   Paste-ready (paragraph 2): "Apidog ranks above Insomnia on our criteria mainly on entry access: Basic costs $9 per user per month against $10 for Insomnia Pro, both billed annually, and its Free plan covers up to 4 users."
   Sources: https://apidog.com/pricing/ ("Paid plans starts at $9/user/mo."; "Free for up to 4 members"); Insomnia's $10 annual price is already in the article and matches https://insomnia.rest/pricing ("$12 Per user / month", "Annual (Save 17%)"). [NEEDS HUMAN INPUT: confirm entry access is the criterion that separated #1 and #2 in the rubric; research.md was deleted after publish.]
3. Add `dateModified` to the JSON-LD (F2): +0.4 pts · S · `<head>` JSON-LD, Article object, on the line after `"datePublished": "2026-12-05",`.
   Paste-ready: `"dateModified": "2026-12-05",`
   Bump both this field and the visible "Updated" date on the next real content change (for example when wins 1 and 2 go in).

After all three: about 87 (Strong). Trust goes to 8.3, Reviews to 8.8 and Freshness to 10. Fix 4 below completes W1 for about 88.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T4 | Add "No sponsored placements or affiliate links on this page." (win 1) | Switching-from card, empty third note | 1.5 | S |
| 2 | R8, W1 | Give the ranking reason and split the paragraph (win 2) | Apidog, Why we picked it | 0.92 (R8 0.75 + 1 of 3 fixes for W1) | S |
| 3 | F2 | Add `"dateModified": "2026-12-05"` (win 3) | `<head>` JSON-LD | 0.4 | S |
| 4 | W1 | Split two FAQ answers (2 of 3 fixes for W1; with win 2, W1 reaches Pass). FAQ "Is there a free Postman alternative for commercial use?": paragraph 1 "Yes. Thunder Client's free version is "available for both personal and commercial use," per its pricing FAQ." Paragraph 2 "Hoppscotch's pricing page says it "is free to use for everyone," and Bruno's open-source app is free." FAQ "Do Postman alternatives cost money?": paragraph 1 "Six of the seven have a free plan or free personal use as of December 2026; Requestly has a 30-day trial instead." Paragraph 2 "Billed annually, entry paid plans run from $3 per user per month (Thunder Client Starter) to $10 (Insomnia Pro and Requestly Team), against $19 for Postman Team. Yaak Business is $149 per user per year." This also fixes a mixed basis: today the range ends at Insomnia's $12 monthly price while every other figure is annual. Sources: https://www.thunderclient.com/pricing ("$3 / user / month Billed annually"); https://requestly.com/pricing/ ("Team $10 / user / month billed annually"); https://www.postman.com/pricing/ ("$19 per user/month (billed annually)"); https://yaak.app/pricing ("$149 / user / year"). Put the same text, without paragraph breaks, in the FAQPage JSON-LD. | FAQ answers 2 and 4 (visible and JSON-LD) | 0.33 | S |
| 5 | S7 | Link the live Postman review once. Replace FAQ 1's answer with: "Apidog, for most teams, and Insomnia and Bruno follow for local or Git storage. Our <a href="/postman-review/">Postman review</a> covers the tool you are leaving." Use the same text without the tag in JSON-LD. Section 0 allows one FAQ link to a related review. | FAQ "What is the best alternative to Postman?" | 0.29 | S |
| 6 | R5 | Add one dated "what changed" fact for each tool that has none: Hoppscotch, Requestly and Yaak. [NEEDS SOURCE: each vendor's changelog or release notes, latest version and date] Put it in Standout features or Pros, replacing a line that repeats another field. | Hoppscotch, Requestly, Yaak listings | 0.75 | M |
| 7 | W4 | Say each fact once (`page-structures.md` 1.4 "Say it once"). Apidog SSO and SCIM appear in the short answer, Switch if, Why, Pros 3 and Cons 3: replace Pros 3 "SSO, SCIM and audit logs on one plan." with "Desktop apps for Mac, Windows and Linux." (source: https://apidog.com/pricing/, "Mac, Windows & Linux"). Hoppscotch's missing gRPC sits in the lead, Stay with and Cons 1: replace Cons 1 with [NEEDS SOURCE: a documented Hoppscotch limit not stated elsewhere]. Lead repeats are by design (4.4 builds the lead from the fields) and are not counted. | Apidog Pros; Hoppscotch Cons | 0.5 | M |
| 8 | E2 | State how many tools were considered. Paste-ready for the method lead: "On December 5, 2026 we read the docs, pricing and trust pages of [NEEDS HUMAN INPUT: number of candidates] Postman alternatives and ranked 7. No tool was installed, run or benchmarked." | "7 Postman alternatives, one set of criteria", lead | 1.17 | L |
| 9 | A2 | Add a bio line on real API or REST client work, only if true. [NEEDS HUMAN INPUT: Sameer's actual API-testing or Postman experience] | /authors/sameer-misger/ and About the author | 1.0 | L |

Points overlap where one fix serves two items; don't add them up.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to their primary sources. The page names its sources ("per the pricing page", "per the CLI docs") but links none: signals show 39 number blocks and 0 with a link. | `page-structures.md` section 0, Links and sources: no inline vendor links; the `src-list` of source links is allowed on review pages only. Option: extend the review `src-list` to alternatives pages. | 3.0 |
| E1, E3 | The publisher's own captures of each product in use, and first-hand evidence behind each "best for" pick | `page-structures.md` section 4: "Not on the page: … screenshots", plus the docs-based method | 2.33 + 1.17 |
| R3, E6 | A comparison with numbers across the decision factors (protocols, local or Git storage, SSO tier price, certifications), which would also be original compiled data | `page-structures.md` 4.2: table columns are Rank, Tool, Pricing only ("No other columns") | 0.75 + 1.17 |
| E2 (weights) | Rubric weights or scores that show why #1 is #1 | `page-structures.md` 4.6: "No weights or scoring arithmetic; those stay in research.md." The candidate count is not barred and is fix 8. Known E2/R8 conflict. | shared with fix 8 |

## Section by section (LLM-judged)
Each score is the mean of four 0 to 10 ratings: Direct · Stands alone · Sourced · No filler.

| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching-from card and short answer | 9 | 8 | 5 | 9 | 7.8 | The short answer's reason (GraphQL, gRPC, offline, SSO) also fits Insomnia; empty third note |
| 01 Apidog | 9 | 9 | 7 | 7 | 8.0 | No ranking reason over #2; SSO and SCIM said five times; Professional and Enterprise prices not on a static page |
| 02 Insomnia | 9 | 9 | 8 | 8 | 8.5 | "$10 billed annually" is the toggle's 17% saving, not a printed figure; env-var con repeats the lead |
| 03 Bruno | 9 | 9 | 8 | 9 | 8.8 | No dated change beyond gRPC "from Bruno 2.10.0" |
| 04 Hoppscotch | 9 | 9 | 8 | 8 | 8.5 | Missing gRPC stated three times; no certification fact |
| 05 Requestly | 9 | 9 | 8 | 8 | 8.5 | Why paragraph runs to 3 sentences; the $15 Team Pro tier isn't mentioned |
| 06 Thunder Client | 9 | 9 | 8 | 8 | 8.5 | "SSO costs extra" gives no price |
| 07 Yaak | 9 | 9 | 8 | 8 | 8.5 | No-scripting limit in lead and Stay with; no dated change |
| Why teams look for Postman alternatives | 9 | 9 | 8 | 9 | 8.8 | Named sources, not linked (house rule) |
| 7 Postman alternatives, one set of criteria | 8 | 9 | 6 | 9 | 8.0 | No count of tools considered |
| FAQs about Postman alternatives | 9 | 8 | 7 | 8 | 8.0 | Cost answer mixes monthly and annual billing; two answers over the cap |
| Sources | 5 | 6 | 3 | 8 | 5.5 | One generic sentence with no links (house rule) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Postman "Team $19/user/mo, billed annually", Free "1 user", SSO via "Simple Security add-on", AI overage "$0.04 / credit" on Team (Switching-from card; Why teams look) | "Team … $19 per user/month (billed annually)" · "Total users included 1 user" · "Simple Security - SSO / SAML Simple Security add-on" · "$0.05 / credit $0.04 / credit $0.035 / credit" | https://www.postman.com/pricing/ | Correct |
| 2 | Apidog (#1) Free "up to 4 users", "Basic $9/user/mo, billed annually" (table, lead) | "Free for up to 4 members" · "Paid plans starts at $9/user/mo." | https://apidog.com/pricing/ (page data in raw HTML; the rendered page is JavaScript) | Correct |
| 3 | Apidog trust center lists "SOC 2 Type 2" and "ISO 27001:2022" (Why; Pros) | "SOC-2 · ISO 27001 · SSO" · "Type II, ISO 27001, TLS 1.3+, and AES-256 encryption" | https://apidog.com/pricing/ (trust.apidog.com renders by JavaScript) | Correct |
| 4 | Insomnia Essentials "Git Sync for up to 3 users"; Pro "$12" monthly, "$10 billed annually"; Enterprise "$45 … self-serve to 50 users" | "Unlimited Git Sync projects for up to 3 users" · "$ 12 Per user / month" · "Annual (Save 17%)" · "$ 45 Per user* / month *Self-serve up to 50" | https://insomnia.rest/pricing | Correct ($10 = $12 less 17%) |
| 5 | Bruno Pro "$6", Ultimate "$11", Enterprise "$18", billed annually (table; Pricing) | "$6user/month, billed annually" · "$11user/month, billed annually" · "$18user/month, billed annually" | https://www.usebruno.com/pricing | Correct |
| 6 | Hoppscotch Business "$6 per user/month, billed annually", Enterprise "$11", Free "$0 forever" | "Free $0 forever" · "Business $6 per user/month, billed annually" · "Enterprise $11 per user/month, billed annually" | https://hoppscotch.com/pricing | Correct |
| 7 | Hoppscotch has "no gRPC client among its documented protocols" (absence claim; lead, Stay with, Cons) | The protocol list names WebSocket, Socket.IO, MQTT and GraphQL alongside REST; no gRPC entry | https://github.com/hoppscotch/hoppscotch (README) | Correct |
| 8 | Requestly Team "$10 / user / month billed annually," from "$600 … for 5 users"; "30-day trial rather than a free plan" (absence claim) | "Team $10 / user / month billed annually" · "$600 billed annually for 5 users" · "Start free for 30 days" (no free plan listed) | https://requestly.com/pricing/ | Correct |
| 9 | Thunder Client Starter "$3", Business "$7", Enterprise "$16", billed annually; free plan allows commercial use; SSO extra; "SOC 2 Type I audit is still in progress" | "$3 / user / month Billed annually" · "$7" · "$16" · "The free version is available for both personal and commercial use" · "additional cost for the SSO feature" · "SOC 2 Type I in progress" | https://www.thunderclient.com/pricing ; https://www.thunderclient.com/security | Correct |
| 10 | Yaak Business "$149 / user / year", Individual "$79 / year", "licenses are billed annually", MIT open source (Pricing; Why; Cons) | "Annual $149 / user / year" · "$79 / year" · "No, licenses are billed annually." · "open source under the MIT license" | https://yaak.app/pricing | Correct |

Totals: 10 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown. Spread: the #1 pick (Apidog, 2 claims), Insomnia, Bruno, Hoppscotch (2), Requestly, Thunder Client, Yaak and Postman itself.

Also seen, not counted: Apidog's Professional $18 and Enterprise $27 prices could not be read from a static page (JavaScript); third-party listings agree with them. Requestly also sells Team Pro at "$15 per user / month, billed annually," which the page doesn't mention. Postman has a $9 Solo plan, also one user, so "collaboration starts on Team" stays right.

## Area details

### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Pass | 10 of 10 Correct (table above). | G |
| T2 Claims sourced | Fail | signals: "Blocks with numbers: 39, with a citation or link in the same block: 0". Claims name their sources ("per the pricing page") but none link. Sources reads: "We built this page from each vendor's official pricing pages, documentation, trust centers and product pages". Blocked by a house rule; see Needs a house-rule decision. | G |
| T3 Cons honest | Pass | Real limits for every tool, e.g. "Environment variables are stored on disk unencrypted." (Insomnia) and "The app calls out at startup to validate licenses." (Bruno) | G |
| T4 Commercial relationships disclosed | Partial | Nothing to hide: 0 sponsored links, Visit links are `nofollow noopener`. The page never tells the reader so (signals: "Disclosure text: none found"). | G, H |
| T5 No overclaims | Pass | Verdicts are framed as rankings ("Apidog is the best Postman alternative for most teams"); "Lowest per-user paid entry price of the seven" is true ($3 Thunder Client Starter). | G |
| T6 Dates honest | Pass | Visible "Updated DEC 5, 2026" and datePublished 2026-12-05. The list landed on Dec 6 (commit 4f6a59e); later commits (Dec 8 to 14) changed logos, links and meta without bumping the date, so there is no false freshness. Missing dateModified is scored under F2. | G |

### 2. Experience and originality: 5.8/10 (strict)
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | No captures of any product: the 19 empty-alt images are logos and the author avatar. The dek says "no tool was installed, run or benchmarked." House layout bars screenshots. | G |
| E2 Method stated | Partial | "On December 5, 2026 we read each tool's official docs, pricing and trust pages. No tool was installed, run or benchmarked". Five criteria are listed. The number of tools considered is missing. | G |
| E3 "Best for" picks backed | Partial | Specific reason plus a doc fact, e.g. Bruno "Best for plain-text collections in Git", backed by "Bruno never sends or stores your data in the cloud". None is first-hand. | G |
| E4 Beyond the vendor's claims | Pass | A "Stay with Postman if" line for every tool; limits found in the docs ("Yaak Web's hosted proxy blocks private network addresses."; "Collection runs and the CLI skip gRPC requests."); changes ("Legacy unit tests are planned for deprecation", Scratch Pad deprecated). | G |
| E5 Paraphrase test | Pass | Searched in quotes: "Teams that want Postman-style collections and tests with a storage choice per project" and "Engineering teams that review API changes in pull requests, next to their code". No match on any other site. | G |
| E6 Original data or visuals | Partial | The table copies each vendor's entry price and free tier ("Pricing & free access as of Dec 2026"). The FAQ price range is a small cross-tool comparison. Nothing compiled beyond price. | G |

**Honest ways to raise Experience.** Experience scores low because the method is docs-based. That is the honest result.
- **Real captures.** The author takes screenshots of each client in use (all seven have a free tier, free personal use or a trial), each with a caption and date. [NEEDS HUMAN INPUT: only if the author actually does this, and only if the user lifts the "no screenshots" rule for alternatives pages.] This raises E1 and E3.
- **Real background.** A bio line on hands-on API client or REST testing work, only where true. [NEEDS HUMAN INPUT: Sameer's actual Postman or API-testing use] This raises A2.
- **Original compiled data.** A dated grid of protocols (gRPC, WebSocket, GraphQL), storage (local, Git, cloud), SSO plan price and certifications for each tool, all from the docs already cited. This raises E4 and E6, not E1. It needs the 4.2 table rule relaxed.
- **A clear method.** Add the number of candidates considered to the method lead (fix 8). [NEEDS HUMAN INPUT: candidate count; research.md was deleted after publish.]

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | H1 "The 7 best Postman alternatives for 2026", with 7 listings. Title "Best Postman alternatives \| TheDevEdit". | G |
| H2 Answer near the top | Pass | signals: comparison table at 2.9% of the text; the short answer follows it, well before 12%. | S |
| H3 No filler before the answer | Pass | Only the 37-word dek and the byline come before the Switching-from card. | G, O |
| H4 Decide without searching again | Pass | Each tool has a price, "Who it's for", "Stay with Postman if", cons and a table row. | G |
| H5 Format matches intent | Pass | Ranked alternatives with "Switch if / Stay with" lines for "postman alternatives". | G |
| H6 Ads don't interrupt | Pass | No ad or sponsor slot; the listing CTA sits after the author block. | G |

### 4. Fit with Google's reviews guidance (alternatives): 8.1/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| R1 Decision factors rated for every tool | Pass | Price, deployment, integrations, limits and SSO for all 7, e.g. "SSO and SCIM need the $18 Enterprise plan." (Bruno), "SSO costs extra." (Thunder Client), Business "adds "SSO and user provisioning"" (Yaak). | G |
| R2 What sets each apart | Pass | Distinct best-for labels, e.g. "Best for testing APIs inside VS Code", "Best for a browser-based, self-hostable client". | G |
| R3 Comparison with numbers | Partial | The table has numbers for price only ("Pro $6/user/mo, billed annually"). Protocols, storage and SSO aren't compared side by side (house rule 4.2). | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons per tool, from the docs. | G |
| R5 How each product changed | Partial | "gRPC from Bruno 2.10.0", "Legacy unit tests are planned for deprecation" (Insomnia), Offline Space "in beta", Postman's Scratch Pad "deprecated". Nothing dated for Hoppscotch, Requestly or Yaak. | G |
| R6 Links to resources | Pass | A Visit link for every tool. The missing doc and pricing links are scored once, under T2. | G |
| R7 Entries stand alone | Pass | Each listing has a lead, Switch if, Stay with, Why, Who, features, integrations, pricing, pros and cons. | G |
| R8 Ranking explained | Partial | "it ranks #1 of 7 Postman alternatives on our rubric", plus five named criteria. The short answer's reason ("sends GraphQL, gRPC and WebSocket requests … lists SSO, SCIM and audit logs") also describes #2 Insomnia. | G |

### 5. Coverage of the question and sub-questions: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | Title, H1, the table caption and 4 of 5 H2s contain "Postman alternatives". | S |
| Q2 Sub-questions answered | Pass | 11 of 12 = 92% (see Sub-questions). | S |
| Q3 Answers easy to find | Pass | Answers sit under FAQ H3s, the table and labelled fields. | S |
| Q4 Focused | Pass | No off-intent sections. | G |
| Q5 Slug describes the page | Pass | /postman-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | signals: "main words in raw HTML: 3081". Table and prices are static. | S |
| X2 Real `<table>` with header row | Pass | `<table class="ft"><caption><h2>Postman alternatives compared</h2></caption><thead><tr><th scope="col">`. | S |
| X3 Sections stand alone | Pass | signals: no section opens with a pronoun; each H3 names its tool. | S |
| X4 Quotable statements | Pass | "Bruno is an open-source, local-first API client that saves collections as plain-text files you manage with Git."; "Apidog is the best Postman alternative for most teams." | S |
| X5 Specific, sourced facts per tool | Pass | Versions, prices and limits in every listing, each attributed by name ("per the pricing page"). Missing links are scored once, under T2. | S? |
| X6 Neutral wording | Pass | signals flag "space x5, ultimate x2": all are product names (Apidog "Offline Space", Bruno "Ultimate" plan), not the banned uses. | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger Updated DEC 5, 2026", linked to /authors/sameer-misger/. | G |
| A2 Author page with relevant background | Partial | The page exists. Its `knowsAbout` is "Omnichannel customer experience", "Contact centre routing", "Genesys", "Java", "Software architecture", "Artificial intelligence"; nothing on APIs or API testing. | G |
| A3 Technical depth and correct terms | Pass | Chai assertions, SCIM, E2EE Cloud Sync, OS-keychain secret storage, gRPC server-side limits, all used correctly. | G |
| A4 Credentials real | Unknown | The author JSON-LD claims "IST Networks", "Oracle certification in Core Java" and Genesys credentials. LinkedIn can't be fetched and outside search found nothing for the name. Nothing contradicts them. | G |
| A5 Topic fits the site | Pass | A developer-tools alternatives page on a developer-tools site. | G |

### 8. Writing quality and house style: 8.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| W1 Paragraph caps | Partial | signals: 5 of 78 over the cap: Apidog Why (3 sentences), Requestly Why (3), FAQ "Yes. Thunder Client's free version…" (3), FAQ "Six of the seven…" (56 words), author bio (3). | H |
| W2 Clean wording | Pass | signals: 0 em dashes; flagged words are product names (see X6). | H |
| W3 No errors, not sloppy | Pass | No errors found. "falls back to AES256 encryption" is Bruno's own wording, quoted. | G |
| W4 No repetition | Partial | Apidog SSO and SCIM in the short answer, Switch if, Why, Pros and Cons; Hoppscotch's missing gRPC in the lead, Stay with and Cons. Breaks 1.4 "Say it once". | H |
| W5 House structure | Pass | Follows section 4 order; 7 tools (max 7); labelled fields; a "Stay with Postman if" line for every tool. | H |
| W6 No invisible Unicode | Pass | signals: 0. | O |

### 9. Freshness and dates: 9.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 5, 2026". | G |
| F2 Matches JSON-LD dateModified | Partial | datePublished "2026-12-05" matches; `dateModified` is missing (signals: "JSON-LD dateModified n/a"). | G |
| F3 Updated within 90 days | Pass | 11 days ago. | S |
| F4 "Prices checked" date | Pass | "prices checked Dec 5, 2026" and "Prices checked Dec 5, 2026 on each vendor's pricing page, in USD". | H |
| F5 No stale year | Pass | "for 2026" in the H1, the current year. | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Postman alternatives \| TheDevEdit" (38 chars), the house pattern. | G |
| S2 Meta description | Pass | "The 7 best Postman alternatives for 2026, ranked on protocols, deployment, entry price, pricing clarity and admin from vendor docs. Checked Dec 5, 2026." | G |
| S3 Headings | Pass | One H1; signals: "heading skips: none". | G |
| S4 Canonical | Pass | https://thedevedit.com/postman-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; Article headline equals the H1, author and datePublished match; FAQPage text matches the 4 visible answers. The missing dateModified is scored under F2. | G |
| S6 Images | Pass | Logos carry empty alt next to the tool name (decorative); the large avatar has alt "Sameer Misger". | G |
| S7 Internal links | Partial | Links go to /alternatives/, /testing/ and the author page. The live /postman-review/ and /api-testing-tools/ are not linked. | G |

## Sub-questions
Fan-out was empty in the keyword memory, so this list is new. "search" = seen in the top results' headings (G2, Sematext) or the search snippets; "inferred" = buyer questions for this query.

| Sub-question | Source | Answered? | Where |
|---|---|---|---|
| What is the best Postman alternative? | search | Yes (1) | Short answer; FAQ 1 |
| Is there a free Postman alternative for commercial use? | search | Yes (1) | FAQ 2 |
| What is the best open-source Postman alternative? | search | Partly (0.5) | Stated per listing (Insomnia, Bruno, Hoppscotch, Yaak leads), never answered once |
| Which Postman alternative works offline or keeps data local? | search | Yes (1) | FAQ 3 |
| What is the best Postman alternative in VS Code? | search | Yes (1) | Thunder Client, "Best for testing APIs inside VS Code" |
| Can I import my Postman collections? | inferred | Partly (0.5) | Insomnia, Bruno, Hoppscotch, Thunder Client and Yaak fields; not stated for Apidog or Requestly |
| Which alternatives support gRPC, GraphQL and WebSocket? | inferred | Yes (1) | Every lead; Hoppscotch and Thunder Client limits in Cons |
| Which Postman alternative stores collections in Git? | search | Yes (1) | Bruno "Best for plain-text collections in Git"; Insomnia, Requestly, Thunder Client, Yaak |
| Is there a self-hosted Postman alternative? | inferred | Yes (1) | Hoppscotch "Self-hostable on your own infrastructure"; Apidog on-premises |
| Which alternative has SSO, SCIM and SOC 2 for enterprise? | inferred | Yes (1) | SSO plan in every listing; SOC 2 for Apidog, Bruno, Requestly, Thunder Client |
| Why do teams leave Postman? | search | Yes (1) | "Why teams look for Postman alternatives" |
| How do Bruno, Insomnia and Thunder Client compare to Postman? | search | Yes (1) | "Switch if" / "Stay with Postman if" per tool |

Total 11 of 12 (92%).

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` returned no pages about the site, only similarly named domains. `"Sameer Misger" thedevedit` returned no match for the author. Google's rater guidelines (3.3.5) treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called (workspace at its unit cap).

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
