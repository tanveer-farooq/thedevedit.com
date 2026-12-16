# Article score: The 7 best PagerDuty alternatives for 2026

Source: pagerduty-alternatives/index.html (live: https://thedevedit.com/pagerduty-alternatives/) · Type: alternatives · Primary query: pagerduty alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 85/100 (Strong)
No veto applies. Unrounded 84.7, so the page sits right on the Strong line: any lost item drops it to Good.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): local file, canonical https://thedevedit.com/pagerduty-alternatives/, robots.txt in the repo allows Googlebot, Bingbot and every AI crawler checked, and 3,244 main words sit in the raw HTML. HTTP and X-Robots-Tag were not checked (local source).

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, H | Normal | No claim links to its source (house rule since 2026-12-11); no "no sponsored or affiliate links" line |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | No first-hand evidence of use (expected under the docs-based method; screenshots barred on this layout) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None |
| 4 | Fit with Google's reviews guidance | 12 | 8.1 | 9.8 | G | Normal | Table compares price only; no certification facts for Spike.sh and Splunk On-Call; little on recent changes for 4 of 7 tools |
| 5 | Coverage of the question | 10 | 10.0 | 10.0 | S, G | Normal | Migration from PagerDuty isn't covered (sub-questions at exactly 75%) |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | Author background is contact-centre routing and Java, not on-call or SRE work |
| 8 | Writing quality and house style | 6 | 8.3 | 5.0 | H, G, O | Normal | A Grafana con in future tense for a past date; repeated facts (ilert SCIM 3 times, xMatters one-year billing twice) |
| 9 | Freshness and dates | 4 | 9.0 | 3.6 | G, S, H | Normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | Normal | No internal link to the live /pagerduty-review/ |
| | **Total** | **100** | | **84.7 → 85** | | | |

## Vetoes
None.
- V1: signals found no testing claims. The dek says "no tool was installed, run or benchmarked."
- V2: all 10 spot-checked claims are Correct.
- V3: no sponsored or affiliate links (signals: rel=sponsored 0, affiliate-looking URLs none). Visit links carry `rel="nofollow noopener"`.
- V4: the H1 says 7 and the page reviews 7 tools; 2026 is the current year.
- V5: signals flag "PagerDuty", the page's subject. The user allowed the excluded vendor as the subject of this page on 2026-12-06 ("compelte it all these now then", memory `article-exclusions-and-method`), with every listed alternative still clear of the list. All 7 alternatives and every integration named (ServiceNow, Zendesk, Slack, Linear, Okta, Catchpoint and others) pass `excluded-vendors.md`; Amazon CloudWatch is AWS, which is allowed. incident.io, Rootly, Dynatrace and SolarWinds (Squadcast) are correctly left out.
- V6: the author page exists. Its specific employer and certifications could not be checked (A4 Unknown), but nothing shows an invented persona.

## 3 fastest wins
1. State that the page has no paid links (T4): +1.5 pts · S · Switching-from card, bottom strip, third note. That `<p></p>` is empty today, after "How we rank: …".
   Paste-ready: "No sponsored placements or affiliate links on this page."
   Verified this run: signals show 0 `rel="sponsored"` links and no affiliate URLs. Every Visit link is `rel="nofollow noopener"`. The wording is the one `page-structures.md` section 0 approves for reviews.
2. Fix the stale Grafana con (W3): +0.5 pts · S · Grafana Cloud IRM, Cons, bullet 3. It replaces "OnCall OSS Cloud Connection paging set to end March 24, 2026."
   Paste-ready: "OnCall OSS Cloud Connection paging stopped working on March 24, 2026."
   Source: the article's own FAQ ("Grafana set 2026-03-24 as the date its 'APIs, Cloud Connection, and other services will stop working'"). Today is 2026-12-16, so "set to end" reads as a future event.
3. Say each ilert and xMatters fact once (W4, two edits): +0.5 pts · S
   - ilert, Cons, bullet 1. It replaces "SCIM provisioning is marked coming soon." (already in the lead and "Stay with PagerDuty if").
     Paste-ready: "Free plan's status page has no subscriber support."
     Source: https://www.ilert.com/pricing (Free: "1 Status page included", "with no support for subscribers"), checked 2026-12-16.
   - xMatters, Cons, bullet 2. It replaces "Paid plans are sold online as one-year subscriptions." (already the "Stay with PagerDuty if" line).
     Paste-ready: "Starter caps SMS at 50 per user monthly."
     Source: https://www.xmatters.com/pricing (Starter: "50 SMS per user per month", Base 100), checked 2026-12-16.

After all three: about 87 (Strong). Trust goes to 8.3 and Writing to 10.0.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T4 | Add "No sponsored placements or affiliate links on this page." (win 1) | Switching-from card, empty third note | 1.5 | S |
| 2 | W3 | Past tense for the OnCall OSS end date (win 2) | Grafana Cloud IRM, Cons 3 | 0.5 | S |
| 3 | W4 | Replace the repeated ilert and xMatters cons with the two verified facts (win 3) | ilert Cons 1; xMatters Cons 2 | 0.5 | S |
| 4 | F2 | Add `"dateModified": "2026-12-06"` to the Article object in JSON-LD, after `"datePublished"`. Bump both the visible date and this field on the next real content change. | `<head>` JSON-LD | 0.4 | S |
| 5 | S7 | Link the live PagerDuty review once, from the FAQ (section 0 allows one FAQ link to a related review). Paste-ready, replacing sentence 1 of "Are PagerDuty alternatives cheaper?": "Most entry prices here are lower than the $21 PagerDuty Professional costs billed annually, per our <a href="/pagerduty-review/">PagerDuty review</a>." Put the same sentence without the tag in the FAQPage JSON-LD. Verified: /pagerduty-review/ states "Professional costs $21 per user a month billed annually". | FAQ answer 4 (visible and JSON-LD) | 0.29 | S |
| 6 | R5 | Add one dated "what changed" fact each for xMatters, Datadog On-Call and Better Stack, from their release notes or changelogs. [NEEDS SOURCE: xMatters release notes, Datadog On-Call release or blog post, Better Stack changelog, each with a date in the last 6 months] Splunk's only change, "Phone notifications to China ended in September 2023", is 3 years old. | Standout features or Pros of those three listings | 0.75 | M |
| 7 | R1 | Rate Spike.sh and Splunk On-Call on compliance, a stated criterion ("SOC 2 or ISO 27001"). [NEEDS SOURCE: Spike.sh security or trust page; Splunk trust center entry for On-Call] An absence claim ("no SOC 2 report found") must be checked on the vendor's own pages first (V2 risk). | Spike.sh and Splunk On-Call, Pros or Cons | 0.75 | M |
| 8 | A2 | Add a bio line on real on-call, incident or operations work, only if true. [NEEDS HUMAN INPUT: Sameer's actual on-call or incident tooling experience] | /authors/sameer-misger/ and About the author | 1.0 | L |

Points overlap where one fix serves two items; don't add them up.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to their primary sources. The page names its sources ("per the pricing page", "per the IRM integrations docs") but links none: signals show 51 number blocks and 0 with a link. `final.md` still holds 58 unique official source URLs (betterstack.com 11, grafana.com 14, help.splunk.com 11, docs.datadoghq.com 10 and more); commit 1a0a5ec (2026-12-11) removed them from the page. | `page-structures.md` section 0, Links and sources: no inline vendor links; the `src-list` of source links is allowed on review pages only. Option: extend the review `src-list` to alternatives pages and fill it from `final.md`. | 3.0 |
| E1, E3 | The publisher's own captures of each product in use, and first-hand evidence behind each "best for" pick | `page-structures.md` section 4: "Not on the page: … screenshots", plus the docs-based method | 2.33 + 1.17 |
| E2 | The number of tools considered, plus rubric detail | `page-structures.md` 4.6: no weights or scoring arithmetic (weights 30/15/15/15/25 stay in `final.md`). The candidate count isn't published or recorded. Known E2/R8 conflict. [NEEDS HUMAN INPUT: number of candidates considered] | 1.17 |
| R3, E6 | A comparison with numbers across the decision factors (SSO tier, SCIM, status pages, phone/SMS caps, certifications), which would also be original compiled data | `page-structures.md` 4.2: table columns are Rank, Tool, Pricing only ("No other columns") | 0.75 + 1.17 |

## Section by section (LLM-judged)
Each score is the mean of four 0 to 10 ratings: Direct · Stands alone · Sourced · No filler.

| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching-from card and short answer | 9 | 8 | 5 | 9 | 7.8 | Prices carry a check date but no source; the empty third note |
| 01 ilert | 9 | 9 | 7 | 8 | 8.3 | "SCIM coming soon" said three times |
| 02 xMatters | 9 | 9 | 7 | 8 | 8.3 | One-year billing in both Stay with and Cons; "Starter at $15 includes all three" isn't shown per plan in the pricing page text |
| 03 Grafana Cloud IRM | 9 | 8 | 7 | 8 | 8.0 | Con 3 is about OnCall OSS, not IRM, and reads as a future event |
| 04 Datadog On-Call | 9 | 9 | 8 | 9 | 8.8 | Nothing on recent changes |
| 05 Better Stack | 9 | 9 | 8 | 9 | 8.8 | Nothing on recent changes |
| 06 Spike.sh | 9 | 9 | 7 | 9 | 8.5 | No compliance or certification facts |
| 07 Splunk On-Call | 8 | 9 | 7 | 8 | 8.0 | No certification facts; annual billing repeated in four fields; the only "change" is from 2023 |
| Why teams look for PagerDuty alternatives | 9 | 9 | 8 | 9 | 8.8 | Named sources, not linked (house rule) |
| 7 PagerDuty alternatives, one set of criteria | 8 | 9 | 6 | 9 | 8.0 | No count of tools considered |
| FAQs about PagerDuty alternatives | 9 | 8 | 7 | 8 | 8.0 | The Opsgenie answer doesn't point Opsgenie users to a pick |
| Sources | 5 | 6 | 3 | 8 | 5.5 | One generic sentence with no links (house rule) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | PagerDuty Professional "$21/user/mo billed annually, $25 monthly"; Free "5 users, 1 on-call schedule"; Status Pages and AIOps are add-ons; Starter "$2,800 yearly platform fee and caps seats at 30" (card; Why teams look) | "$21" annual, "$25" monthly · "5 users" · "1 on-call schedule, 1 escalation policy" · "Add-ons (purchased separately)" · "$2,800" · "30 seat cap" | https://www.pagerduty.com/pricing/incident-management/ | Correct |
| 2 | #1 ilert: Pro "$19 … billed yearly ($24 monthly) with a 3-user minimum"; Free "up to 5 users with 100 SMS and voice notifications" (lead; table) | Pro 19 per user, "minimum 3 users", USD `data-monthly="24"` · "up to 5 users" · "100 SMS / voice notifications" | https://www.ilert.com/pricing | Correct |
| 3 | ilert: SCIM "coming soon", audit logs on Enterprise, call routing "$10 … yearly, or $12.50 monthly", ISO 27001, data centers in Frankfurt and Stockholm (Cons; features; Pros) | "SCIM provisioning (coming soon)" · "Enterprise-grade security controls including audit logs" · USD Call Routing `data-monthly="12.5"` · "ISO 27001 certified" · "active/active in Frankfurt and Stockholm" | https://www.ilert.com/pricing ; https://www.ilert.com/security | Correct |
| 4 | xMatters: Free "up to 5 users, no SMS or voice"; Starter "$15 per user a month for up to 25 users"; Base $39; "Starter caps voice at 10 calls per user monthly" (lead; table; Cons) | "Up to 5 users" (SMS and voice shown as a dash) · "$15 … user / month (up to 25 users)" · "$39" · "10 voice calls per user per month" | https://www.xmatters.com/pricing | Correct |
| 5 | xMatters "sells paid plans online as one-year subscriptions"; "ISO 27001 certified"; "multiple hosting regions" (Stay with; Pros; Why) | "you can purchase a one-year subscription online" · "xMatters is ISO 27001 certified" · "supports multiple hosting regions to comply with data localization requirements" | https://www.xmatters.com/pricing | Correct |
| 6 | Grafana Cloud IRM: Free "3 active IRM users"; Pro "$19 monthly platform fee includes 3 active users, then $20"; Enterprise "$25,000 minimum yearly commit" (lead; Pricing; Cons) | "Limited to 3 active IRM users per month" · "Platform fee of $19 per month" · "$20/ active IRM user" · "Minimum commit of $25,000 per year" | https://grafana.com/pricing/ | Correct |
| 7 | Datadog On-Call "$20 per seat a month billed annually, or $29 on-demand"; Incident Response bundle "$40 … or $58 on-demand" (lead; table) | "On-Call Standalone Starting At $ 20 Per seat, per month *Billed annually or $ 29 on-demand" · "$ 40 Per seat … or $ 58 on-demand" | https://www.datadoghq.com/pricing/?product=incident-response | Correct |
| 8 | Better Stack: Free "10 monitors and 1 status page but no on-call"; responder "$29 … annually or $34 monthly"; audit logs "$208"; Okta and Azure "$5 per user"; SOC 2 Type 2 (lead; Cons; Pros) | "Free observability for personal projects" · "10 monitors & heartbeats, 1 status page" · "$29 per license per month billed annually, $34 … billed monthly" · "$208 per month billed annually" · "$5 per user per month" · "SOC2 Type 2 compliant" | https://betterstack.com/pricing | Correct |
| 9 | Spike.sh: Standard "$7 per user a month billed monthly, with 100 alerts a month shared across phone and SMS"; Business $14; SAML SSO and audit logs on Enterprise; 14-day trial (lead; Pricing; Cons) | "Standard $ 7 Per user / month, billed monthly" · "100 alerts/month shared across Phone and SMS" · "Business $ 14" · SAML and audit logs "Included on Enterprise" only · "Start 14 day trial" | https://spike.sh/pricing | Correct |
| 10 | Splunk On-Call "starts at $5 per user a month, billed annually for up to 10 seats" (lead; table; Pricing); Opsgenie end of sale June 4, 2025 and shut-off April 5, 2027 (FAQ) | "Starting at just $5 per user, per month, billed annually for up to 10 seats" · Atlassian: no longer available for purchase "effective June 4th, 2025"; end of support "April 5, 2027" | https://www.splunk.com/en_us/products/pricing.html ; https://www.atlassian.com/licensing/opsgenie | Correct |

Totals: 10 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown. Spread: the #1 pick (ilert, 2 rows), all six other alternatives, PagerDuty itself and the Opsgenie FAQ.

Also seen, not counted: the xMatters pricing page text shows a "Single Sign-On" row, but the per-plan marks are icons, so "Starter at $15 includes all three" (localization, SSO, incident roles) could not be confirmed for SSO on Starter. Datadog's Incident Management standalone price ($30) did not render in the fetched text.

## Area details

### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Pass | 10 of 10 Correct (table above). | G |
| T2 Claims sourced | Fail | signals: "Blocks with numbers: 51, with a citation or link in the same block: 0". The Sources section reads "We built this page from each vendor's official pricing pages, documentation, help centers…" with no links. Blocked by a house rule; see Needs a house-rule decision. | G |
| T3 Cons honest | Pass | Real limits for every tool, e.g. "Enterprise needs a $25,000 minimum yearly commit." (Grafana) and "Audit logs cost $208 a month billed annually." (Better Stack). Grafana's third con is about OnCall OSS, scored under W3. | G |
| T4 Commercial relationships disclosed | Partial | Nothing to hide: 0 sponsored links, Visit links are `nofollow noopener`, and the method says "no vendor saw this article before publication". The page never says it has no paid links (signals: "Disclosure text: none found"). | G, H |
| T5 No overclaims | Pass | "Lowest starting per-user price on this list" (Splunk, $5) and "the lowest monthly-billed per-user price" (Spike.sh, $7) both hold against the other six prices. "Most entry prices here are lower than PagerDuty Professional's $21" holds for 6 of 7. | G |
| T6 Dates honest | Pass | Visible "Updated DEC 6, 2026" and datePublished 2026-12-06, the research date. Later commits (Dec 7 to 14) published the list, removed links, changed logos and meta, and didn't bump the date, so there is no false freshness. The missing dateModified is scored under F2. | G |

### 2. Experience and originality: 5.8/10 (strict)
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | No captures of any product: the 19 empty-alt images are logos. The dek says "no tool was installed, run or benchmarked." House layout bars screenshots. | G |
| E2 Method stated | Partial | "On December 6, 2026 we read each tool's official docs, pricing and security pages." Five criteria with what each checks. The number of tools considered is missing, and weights are withheld by house rule. | G |
| E3 "Best for" picks backed | Partial | Specific reason plus a doc fact, e.g. ilert "Best for on-call hosted in Europe", backed by "runs exclusively on cloud providers with data centers in Europe". None is first-hand. | G |
| E4 Beyond the vendor's claims | Pass | A "Stay with PagerDuty if" line for every tool, limits found in the docs ("SMS excludes landlines, VoIP and virtual numbers."), and an explained tie-break ("ties with xMatters on our rubric and ranks below it on the tie-break"). | G |
| E5 Paraphrase test | Pass | Searched in quotes: "PagerDuty sells status pages, AIOps and runbook automation as add-ons" and "small engineering teams that need phone, SMS and Slack paging for a few dollars per user". No match on any other site. | G |
| E6 Original data or visuals | Partial | The table copies each vendor's entry price and free tier into one grid, with the billing basis noted. The "Why teams look" grid compiles four PagerDuty facts. No cross-tool data beyond price. | G |

**Honest ways to raise Experience.** Experience scores low because the method is docs-based. That is the honest result.
- **Real captures.** The author takes screenshots of each tool in use from its free tier or trial (ilert, xMatters and Grafana have free plans; the others have trials), each with a caption and date. [NEEDS HUMAN INPUT: only if the author actually does this, and only if the user lifts the "no screenshots" rule for alternatives pages.] This raises E1 and E3.
- **Real background.** A bio line on hands-on on-call or incident tooling, only where true. [NEEDS HUMAN INPUT: Sameer's actual on-call or incident experience] This raises A2.
- **Original compiled data.** A dated grid of SSO tier, SCIM, status pages, phone/SMS caps and certifications for all 7 tools, taken from the docs already cited in `final.md`. This raises E4 and E6, not E1. It needs the 4.2 table rule relaxed.
- **A clear method.** Add the number of candidates considered to the method lead. [NEEDS HUMAN INPUT: candidate count; research.md has been deleted and `final.md` doesn't record it.]

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | H1 "The 7 best PagerDuty alternatives for 2026", with 7 listings. Title "Best PagerDuty alternatives \| TheDevEdit". | G |
| H2 Answer near the top | Pass | signals: comparison table at 3% of the text. The short answer, "ilert is the best PagerDuty alternative on our rubric", comes before the first H2 at 13.3%. | S |
| H3 No filler before the answer | Pass | Only the 37-word dek and the byline come before the Switching-from card. | G, O |
| H4 Decide without searching again | Pass | Each tool has a price, "Who it's for", "Stay with PagerDuty if", cons and a comparison table. | G |
| H5 Format matches intent | Pass | Ranked alternatives with "Switch if / Stay with" lines for a "pagerduty alternatives" query. | G |
| H6 Ads don't interrupt | Pass | No ad or sponsor slot on the page. | G |

### 4. Fit with Google's reviews guidance (alternatives): 8.1/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| R1 Decision factors rated for every tool | Partial | Pricing, SSO, mobile apps and integrations are covered for all 7. Compliance (SOC 2 or ISO 27001), a stated criterion, is missing for Spike.sh and Splunk On-Call; Splunk has only "encrypts all customer data at rest using AES 256-bit encryption". | G |
| R2 What sets each apart | Pass | Distinct best-for labels and "Switch if" lines, e.g. "Best for uptime, status pages and on-call together". | G |
| R3 Comparison with numbers | Partial | The table has numbers for price only ("$20/seat/mo billed annually, $29 on-demand"). SSO tier, SCIM, status pages and alert caps aren't compared side by side. | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons per tool, from the docs. | G |
| R5 How each product changed | Partial | Spike.sh "changelog lists releases through December 2026", ilert SCIM "coming soon", Grafana OnCall OSS end, Opsgenie end of sale. Nothing recent for xMatters, Datadog or Better Stack; Splunk's is from 2023. | G |
| R6 Links to resources | Pass | A Visit link to each vendor's pricing page. The missing doc links are scored once, under T2. | G |
| R7 Entries stand alone | Pass | Each listing has a lead, Switch if, Stay with, Why, Who, features, integrations, pricing, pros and cons. | G |
| R8 Ranking explained | Pass | "It documents every incident response feature we check and publishes every plan and add-on price" explains #1, and the Grafana tie-break is stated. | G |

### 5. Coverage of the question and sub-questions: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | Title, H1 and 4 of 5 H2s contain "PagerDuty alternatives". | S |
| Q2 Sub-questions answered | Pass | 9 of 12 = 75% (see Sub-questions). Exactly at the line. | S |
| Q3 Answers easy to find | Pass | Answers sit under FAQ H3s, the table and labelled fields. | S |
| Q4 Focused | Pass | No off-intent sections. | G |
| Q5 Slug describes the page | Pass | /pagerduty-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | signals: "main words in raw HTML: 3244". The table and prices are static. | S |
| X2 Real `<table>` with header row | Pass | `<table class="ft"><caption><h2>PagerDuty alternatives compared</h2></caption><thead>` with Rank, Tool and Pricing columns. | S |
| X3 Sections stand alone | Pass | signals: no section opens with a pronoun; each H3 names its tool. | S |
| X4 Quotable statements | Pass | "ilert is a German on-call, alerting and status page platform, for teams that want incident data hosted in Europe…"; "ilert is the best PagerDuty alternative on our rubric." | S |
| X5 Specific, sourced facts per tool | Pass | Prices, caps and certifications in every listing, each attributed by name ("per the pricing page"). The missing links are scored once, under T2. | S? |
| X6 Neutral wording | Pass | signals: "Hype, AI-tell and content.md banned words: none". | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger Updated DEC 6, 2026", linked to /authors/sameer-misger/. | G |
| A2 Author page with relevant background | Partial | The page exists. Its background is contact-centre routing ("Genesys"), "Java" and "Software architecture", with nothing on on-call, SRE or incident tooling. | G |
| A3 Technical depth and correct terms | Pass | Escalation policies, SCIM through Okta or Entra ID, layered schedules, MTTA and MTTR reports, active/active data centers, all used correctly. | G |
| A4 Credentials real | Unknown | The author JSON-LD claims "IST Networks", an "Oracle certification in Core Java" and Genesys credentials. Outside search found nothing for the name. Nothing contradicts them. | G |
| A5 Topic fits the site | Pass | A DevOps tools alternatives page on a developer-tools site. | G |

### 8. Writing quality and house style: 8.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | signals: 1 of 78 paragraphs over the cap (the 3-sentence author bio). | H |
| W2 Clean wording | Pass | signals: 0 em dashes, no banned words. | H |
| W3 No errors, not sloppy | Partial | Grafana Cons: "OnCall OSS Cloud Connection paging set to end March 24, 2026." That date passed 9 months ago, and the con is about OnCall OSS, not Grafana Cloud IRM. | G |
| W4 No repetition | Partial | ilert SCIM "coming soon" in the lead, "Stay with" and Cons; xMatters one-year subscriptions in "Stay with" and Cons; Splunk annual billing in the lead, Switch if, Stay with, Who it's for and Pricing. | H |
| W5 House structure | Pass | Follows section 4 order; 7 tools (max 7); labelled fields; a "Stay with PagerDuty if" line for every tool; CTA matches the /pinecone-alternatives/ reference. | H |
| W6 No invisible Unicode | Pass | signals: 0. | O |

### 9. Freshness and dates: 9.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 6, 2026" | G |
| F2 Matches JSON-LD dateModified | Partial | The Article has `"datePublished": "2026-12-06"` but no `dateModified` (signals: "JSON-LD dateModified n/a"). | G |
| F3 Updated within 90 days | Pass | 10 days ago. | S |
| F4 Prices-checked date | Pass | "Prices checked by hand on Dec 6, 2026 from vendor pricing pages, in USD". | H |
| F5 No stale year | Pass | "for 2026" is current. Heads-up: it goes stale on Jan 1, 2027 (V4 risk) unless the page is re-checked and re-dated. | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| S1 Title | Pass | "Best PagerDuty alternatives \| TheDevEdit" (40 characters, house format). | G |
| S2 Meta description | Pass | "The 7 best PagerDuty alternatives for 2026, ranked from official docs on incident features, deployment, pricing and admin. Prices checked Dec 6, 2026." | G |
| S3 Headings | Pass | One H1, no skipped levels. | G |
| S4 Canonical | Pass | https://thedevedit.com/pagerduty-alternatives/ | G |
| S5 JSON-LD matches page | Pass | Article headline equals the H1; the author matches; all 4 FAQPage answers match the visible text exactly. The missing dateModified is scored under F2. | G |
| S6 Images alt text | Pass | 19 decorative logos beside visible names have empty alt; the author box photo has alt "Sameer Misger". | G |
| S7 Internal links | Partial | Links go to /datadog-alternatives/, /splunk-alternatives/, /devops/, /alternatives/ and the author page. The live /pagerduty-review/ (and /datadog-review/, /grafana-review/) aren't linked. | G |

## Sub-questions
Fan-out was empty in the keyword memory, so this list comes from one WebSearch for "pagerduty alternatives", the H2/H3 headings of newrelic.com/blog/observability/pagerduty-alternatives ("What to look for", "Escalation and on-call flexibility", "Pricing predictability", "Integration with your monitoring stack") and betterstack.com/community/comparisons/pagerduty-alternatives (a list that includes Opsgenie), plus the secondary keywords. incident.io's post returned no article headings.

| Sub-question | Answered? | Where | Origin |
|---|---|---|---|
| What is the best PagerDuty alternative? | Yes (1) | Short answer; quick picks | search (secondary) |
| Is there a free PagerDuty alternative? | Yes (1) | Table free-tier line; each lead | search |
| Are PagerDuty alternatives cheaper, and how does cost grow with headcount? | Yes (1) | FAQ 4; table | search (newrelic "Pricing predictability") |
| Is there an open-source PagerDuty alternative? | Yes (1) | FAQ 2 | search (medium.com/zenduty open-source list) |
| What should Opsgenie users move to? | Partly (0.5) | FAQ 1 explains Opsgenie's end but names no pick for its users | search (secondary "opsgenie alternatives") |
| Which alternatives work in Slack and Microsoft Teams? | Partly (0.5) | Integrations fields for 5 tools; ilert and Splunk name neither | search (newrelic ChatOps) |
| Which alternative fits my monitoring stack (Datadog, Grafana, CloudWatch)? | Yes (1) | Best-for labels for Grafana and Datadog; Integrations fields | search (newrelic "Integration with your monitoring stack") |
| Which alternatives keep data in Europe? | Yes (1) | FAQ 3 | inferred |
| Which have SSO, SCIM and SOC 2 or ISO 27001? | Partly (0.5) | Per listing; certifications missing for Spike.sh and Splunk; not compared side by side | inferred |
| Which give the full incident lifecycle (status pages, postmortems), not just paging? | Partly (0.5) | Per listing (ilert Scale, xMatters Advanced, Datadog bundle); not compared | search (newrelic "Depth of incident coordination") |
| How do I migrate from PagerDuty (schedules, escalation policies, integrations)? | No (0) | Not covered. Documented import tools could be named from vendor docs without a migration run. | inferred |
| What does PagerDuty itself cost? | Yes (1) | Switching-from card; Why teams look 02 to 04 | inferred |

Score: 9 of 12 = 75% (Pass, at the line).

## Off-page (not scored)
- **Reputation:** `"thedevedit" -site:thedevedit.com` returned only lookalike domains, and `"Sameer Misger" thedevedit` found nothing about the author. For a small site, the rater guidelines (3.3.5) treat no reputation information as neutral, not negative.
- **Rankings and AI citations:** they can't be measured while the page is `noindex`. Ahrefs wasn't called (workspace unit cap).

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
