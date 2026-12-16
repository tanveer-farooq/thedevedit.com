# Article score: The 6 best TeamViewer alternatives for 2026

Source: teamviewer-alternatives/index.html (live at https://thedevedit.com/teamviewer-alternatives/) · Type: alternatives · Primary query: teamviewer alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 83/100 (Good)
No veto applies, so the score is not capped.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): canonical points at the page itself, robots.txt allows Googlebot, Bingbot and every AI crawler checked, and 2,821 main words are in the raw HTML. HTTP status and X-Robots-Tag were not checked because the source was the local file.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, H | Normal | No claim links to its source (Dec 11 links rule); no disclosure line |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | No first-hand evidence of use. Expected under the docs-based method; alternatives pages ban screenshots |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | Normal | TeamViewer itself and AnyDesk carry no price, so a switcher can't compare cost |
| 4 | Fit with Google's reviews guidance | 12 | 7.5 | 9.0 | G | Normal | Table compares price only; SSO unstated for Supremo and HelpWire; recent changes thin |
| 5 | Coverage of the question | 10 | 10.0 | 10.0 | S, G | Normal | Chrome Remote Desktop (a common free pick) is not addressed |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None. Missing citations count under T2 |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | The author's background is application security, not remote support or IT operations |
| 8 | Writing quality and house style | 6 | 9.2 | 5.5 | H, G, O | Normal | Splashtop Personal's home-network limit is said 4 times |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | Normal | The JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | Normal | The live /teamviewer-review/ is not linked |
| | **Total** | **100** | | **82.9, rounds to 83** | | | |

## Vetoes
None.
- V1: no testing claims. The dek says "no tool was installed, run or benchmarked" and the method repeats it.
- V2: all 10 spot-checked claims are Correct, including every price, plan, limit and certification checked.
- V3: no sponsored or affiliate links. Signals: no affiliate-looking URLs, no `rel=sponsored`. Every Visit button goes to a vendor pricing or licence page with `rel="nofollow noopener"`.
- V4: the H1 count (6) matches the 6 listings; "for 2026" is current.
- V5: TeamViewer is on `excluded-vendors.md`. The user approved it as the subject of this page on 2026-12-06 ("compelte it all these now then", recorded in the exclusions memory). None of the 6 alternatives or the named integrations (Okta, Azure AD, ADFS, OneLogin, Salesforce, Intune, Microsoft 365, AWS) is on the list. See "Needs a house-rule decision": the exception is not written in `excluded-vendors.md`.
- V6: the author page /authors/zaid-bin-ashraf/ exists. A4 is Unknown, not Fail.

## 3 fastest wins
1. Add a fifth FAQ that puts entry prices on one yearly basis: +1.17 pts (E6 from Partial to Pass) · S · FAQ, after "Can these tools control iPhones remotely?" (also copy the Q and A into the FAQPage JSON-LD)
   Paste-ready, Q: "What does each entry plan cost per year?"
   A: "Billed yearly for one user, Splashtop Solo is $72, HelpWire Solo $100 and RustDesk Individual $142.56, which you self-host. Splashtop's attended support plan, SOS, starts at $259 a year per concurrent technician."
   Sources, checked 2026-12-16: splashtop.com/pricing ("Solo $ 6 / month Billed Annually at $ 72"; SOS "Billed annually at $ 259 or $ 399 per concurrent tech"); helpwire.app/pricing (Solo "$100 /year Billed yearly"); rustdesk.com/pricing (Individual "$ 11.88 /month USD billed annually", × 12 = $142.56). 32 words, 2 sentences. AnyDesk and Supremo stay out (no USD figure, house rule). Jump Desktop can be added only with [NEEDS SOURCE: Jump Desktop Teams Pro yearly price in USD].
2. Add `dateModified` to the Article JSON-LD: +0.8 pts (F2) · S · `<head>`, Article block, the line after `"datePublished": "2026-12-06",`
   Paste-ready: `"dateModified": "2026-12-06",`
   This matches the visible "Updated DEC 6, 2026". Later commits (USD-only fix Dec 7, logos Dec 8, links rule Dec 11, social tags Dec 14) did not change facts, so Dec 6 is honest. If win 1 ships, set both the visible date and `dateModified` to the ship day.
3. Replace two bullets that repeat another field: +0.5 pts (W4 from Partial to Pass) · S
   - Splashtop, Pros, replaces "Free Splashtop Personal for non-commercial home use.": "Performance plan adds 4:4:4 color and 240 FPS, at $13 per user a month billed annually." Source: splashtop.com/pricing ("Performance $ 13 / month / user Billed Annua[lly]", "4:4:4 Color Accuracy 240 FPS Capability"), checked 2026-12-16.
   - AnyDesk, Cons, replaces "User roles need Advanced or Ultimate-Cloud." (the summary already says it): "Solo allows 1 simultaneous outgoing connection." Source: support.anydesk.com/docs/anydesk-licenses (Solo: "Simultaneous outgoing connections: 1"), checked 2026-12-16.

After all three: about 85 (Strong). Experience rises to 6.7, Freshness to 10.0 and Writing to 10.0.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | E6 | Fifth FAQ with yearly entry prices (win 1). It also answers the "cheapest" sub-question | FAQ, last question; FAQPage JSON-LD | 1.17 | S |
| 2 | F2 | Add `dateModified` (win 2) | Article JSON-LD | 0.8 | S |
| 3 | H4 | Give the reference tool and AnyDesk a USD price. Switching from card, replace "Remote Access listed on the pricing page, billed yearly" with "Remote Access $[NEEDS SOURCE: TeamViewer Remote Access USD price]/mo, billed yearly". AnyDesk table row, replace "Solo to Ultimate licenses, billed annually; Ultimate by quote" with "Solo $[NEEDS SOURCE: AnyDesk Solo USD price]/mo billed annually". Both pricing pages render prices by JavaScript (teamviewer.com) or return 403 (anydesk.com/en/pricing), so check them in a browser. If either shows no USD, keep the current wording (USD-only rule) | Switching from card; table row 02 | 1.17 | M |
| 4 | W4 | Replace the two repeated bullets (win 3) | Splashtop Pros; AnyDesk Cons | 0.5 | S |
| 5 | R5 | Add one dated change per tool. Verified this run: RustDesk's site announces "New RustDesk 1.5.0: WebRTC Direct Connections and QoS Improvements" [NEEDS SOURCE: release date]; HelpWire launched paid plans and moved early users to "Founders' Free", which "includes 2 operators, 20 unattended devices" (helpwire.app/pricing FAQ); Splashtop's ISO/IEC 27001:2022 certificate "replaces" its 2013 one (splashtop.com/security/compliance). [NEEDS SOURCE: a dated change for AnyDesk, Jump Desktop and Supremo]. Put each as a Standout features or Pros bullet | Listings 01, 03, 06, then 02, 04, 05 | 0.75 | M |
| 6 | R1 | State SSO for Supremo and HelpWire so every tool is rated on the admin factor. Neither the Supremo pricing page nor HelpWire's pricing and security pages mention SSO. [NEEDS SOURCE: Supremo SSO; HelpWire SSO]. Don't write "no SSO" unless a vendor page says so | Supremo and HelpWire Pricing or Cons | 0.75 | M |
| 7 | E3 | Back each "best for" label with first-hand evidence, only where the author really used the product (Splashtop and Jump trials, RustDesk free self-hosting, HelpWire Free). [NEEDS HUMAN INPUT: real use and what was seen] | Why we picked it, each listing | 1.17 | L |
| 8 | S7 | Link the live /teamviewer-review/ from the Switching from card: wrap `<b class="n">TeamViewer</b>` as `<b class="n"><a href="/teamviewer-review/">TeamViewer</a></b>`. Card links are allowed, and the URL is not used elsewhere on the page | Switching from card, tool name | 0.29 | S |
| 9 | A2 | Add a reviewer or author whose real background includes remote support, help desk or endpoint management, where that is true. [NEEDS HUMAN INPUT: who, and their real experience] | Byline; About the author | 1.0 | L |
| 10 | F5, H1 (time-sensitive) | "for 2026" in the H1, meta description and JSON-LD headline goes stale on Jan 1, 2027. Re-check prices and change it to 2027 at the next refresh. The slug does not change | H1, meta, JSON-LD | 0 now. F5 and H1 fail in 15 days | S |
| 11 | W1 (0 pts) | FAQ "Is there a free TeamViewer alternative for business use?" counts 3 sentences because of "Yes." Replace "Yes. HelpWire's Free plan" with "Yes: HelpWire's Free plan" | FAQ 1, first words | 0 | S |

Points overlap where one fix serves two items, so they don't add up exactly.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 (and the citation half of X5) | Each factual tool claim links to its primary source. Signals: "Blocks with numbers: 27, with a citation or link in the same block: 0". Quotes such as "its trust center lists a SOC 2 Type I audit" have no URL | page-structures.md 0, Links and sources (user 2026-12-11): no inline vendor links, and Sources is one sentence with no links. Only review pages get the `src-list` (user 2026-12-14). Fix: extend the `src-list` to alternatives pages | 3.0 |
| T4 | A visible statement of commercial relationships near the top | The disclosure line "No sponsored placements or affiliate links on this page." is review-only (page-structures.md 0, user 2026-12-14). Alternatives pages list "a trust line" under "Not on the page" (4) | 1.5 |
| E1 | The publisher's own captures of each product in use | page-structures.md 4: "Not on the page: … screenshots". The author must also really use each product [NEEDS HUMAN INPUT] | 2.33 |
| E2, R8 | Say how many tools were considered and why #1 beat #2 (weights or totals) | page-structures.md 4.6: "No weights or scoring arithmetic; those stay in research.md". The candidate count is not banned, but research.md was deleted after publishing, so the count needs the author [NEEDS HUMAN INPUT] | 1.92 (E2 1.17, R8 0.75) |
| R3 | A numeric comparison across the decision factors (deployment, SSO, certifications, concurrency) | page-structures.md 4.2: the table has Rank, Tool and Pricing columns only, "No other columns" | 0.75 |
| V5 (record keeping, 0 points) | The user approved TeamViewer as this page's subject on 2026-12-06 | `excluded-vendors.md` lists comparison-page and review-page exceptions for TeamViewer but no alternatives-page exception, so lint flags TeamViewer here. Add the 5 alternatives pages (PagerDuty, Fivetran, Snowflake, TeamViewer, Jenkins) to that file | 0 |

## Section by section (LLM-judged)
The four ratings are 0 to 10, in this order: Direct · Stands alone · Sourced · No filler.

| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro: dek, Switching from card, short answer, quick picks | 9 | 8 | 5 | 8 | 7.5 | TeamViewer and AnyDesk have no price; the short answer runs 59 words against a 40 to 50 word cap |
| 01 Splashtop | 9 | 9 | 6 | 8 | 8.0 | Personal's home-network limit appears in the table, Stay with, Pros and Cons |
| 02 AnyDesk | 9 | 9 | 6 | 8 | 8.0 | No USD price anywhere; the user-roles limit repeats summary and Cons |
| 03 RustDesk | 9 | 9 | 6 | 9 | 8.3 | No recent change named, though 1.5.0 (WebRTC direct connections) is announced on its site |
| 04 Jump Desktop | 9 | 9 | 6 | 8 | 8.0 | The $15.99 SSO tier is stated in both the summary and Pricing |
| 05 Supremo | 7 | 8 | 5 | 8 | 7.0 | No price figure at all (euros only) and no SSO statement |
| 06 HelpWire | 9 | 9 | 6 | 8 | 8.0 | Integrations field lists OS support, not integrations; the paid-plan launch is not mentioned |
| Why teams look for TeamViewer alternatives | 9 | 8 | 5 | 9 | 7.8 | The 4 TeamViewer quotes have no links |
| 6 TeamViewer alternatives, one set of criteria | 8 | 8 | 5 | 9 | 7.5 | No count of tools considered and no weights (house rule) |
| FAQs about TeamViewer alternatives | 9 | 9 | 5 | 9 | 8.0 | No cost comparison question; FAQ 1 counts 3 sentences |
| Sources | 5 | 7 | 3 | 7 | 5.5 | One sentence, no links (house rule for non-review pages) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Splashtop (#1): "Solo costs $6 a month, billed annually at $72"; "Pro $8.25 per user a month"; "SOS starts at $22 a month per concurrent technician"; SSO on Enterprise | "Solo $ 6 / month Billed Annually at $ 72" · "Pro $ 8 . 25 / month / user" · SOS "Starting at $ 22 / month/ concurrent tech license" · Enterprise "Everything in Performance plus SSO Integration" | https://www.splashtop.com/pricing | Correct |
| 2 | Splashtop: "ISO/IEC 27001:2022 and SOC 2 listed on its compliance page" | "Splashtop is now ISO/IEC 27001:2022 certified" · "Splashtop has achieved SOC 2 Type 2 compliance" | https://www.splashtop.com/security/compliance | Correct |
| 3 | AnyDesk: "Solo covers 1 user and up to 100 managed devices"; Ultimate quoted by sales; On-Premises needs Ultimate | Solo: "Licensed users: 1", "Managed devices ( Unattended Access ): up to 100" · Ultimate "can be hosted either in the cloud or On-Premises" · "request a quote, contact our sales team" | https://support.anydesk.com/docs/anydesk-licenses | Correct |
| 4 | AnyDesk: "its trust center lists a SOC 2 Type I audit" | Audits: "SOC 2 Type I", plus a "SOC 2 Type 2 Bridge Letter" file | https://trust.anydesk.com/ | Correct |
| 5 | RustDesk: Individual $11.88 and Basic $23.88 a month billed annually; extra users $1.20, devices $0.12; "we only offer annual payment plans"; "NOT a SaaS subscription" | "$ 11.88 /month USD billed annually" · Basic "$ 23.88 /month" with "OIDC (SSO)" and "Custom client generator" · "$1.20 for each additional user $0.12 for each additional device" · "No, we only offer annual payment plans." | https://rustdesk.com/pricing/ | Correct |
| 6 | Jump Desktop: free on Windows, Android and web; Mac and iOS one-time purchase; Teams Pro $7.99, Enterprise $15.99 with SSO and SCIM; 14-day trial; Pro up to 5 Access Groups | "Free on Windows, Android, and the web. The Mac and iPhone or iPad apps are a one-time purchase." · "$ 7.99 Per user / month 14-day free trial" · "5 Access Groups" · Enterprise "$ 15.99", "SSO, SCIM, and domain verification" | https://jumpdesktop.com/pricing-plans.html | Correct |
| 7 | Supremo: priced in euros by term; "Solo allows only 1 remote session at a time"; shortest term three months | Terms "3 months 1 year 2 years 3 years", Solo "€ 11,00 /mo" to "€ 7,37 /mo" · "the Supremo Solo plan allows only 1 remote session at a time" | https://www.supremocontrol.com/pricing/ | Correct |
| 8 | HelpWire: Free 1 operator, 5 unattended devices, commercial use; Solo $10, Team $30, Business $70 monthly or $100, $300, $700 a year; "All of today's features are available on every plan, including Free." | "Commercial use allowed. $0 … 1 active operator 5 unattended devices" · "$10 /month", "$30 /month", "$70 /month" · "$100 /year", "$300 /year", "$700 /year" · "All of today's features are available on every plan, including Free." | https://www.helpwire.app/pricing/ | Correct |
| 9 | HelpWire "does not currently hold third-party certifications such as SOC 2"; "HelpWire does not record sessions" | "Note: HelpWire does not currently hold third-party certifications such as SOC 2." · "HelpWire does not record sessions or retain content transferred between devices." | https://www.helpwire.app/security/ | Correct |
| 10 | TeamViewer (reference): Remote Access lets you "Access up to 3 unattended devices"; annual subscriptions; cancel "at least 28 days before the end" | "Access up to 3 unattended devices" (TeamViewer Remote Access) · "annual subscriptions, which are paid for and renewed on an annual basis" · "at least 28 days before the end of the initial term" | https://www.teamviewer.com/en-us/pricing/overview/ | Correct |

Totals: 10 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown. The #1 pick and all 5 other alternatives were checked, plus the TeamViewer reference. TeamViewer's and AnyDesk's USD price figures could not be read (JavaScript and HTTP 403); the article makes no figure claim for them. Fetched copies are in the signals folder.

## Area details

### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Pass | 10 of 10 Correct, all buyer facts (table above) | G |
| T2 Claims sourced | Fail | Signals: "Blocks with numbers: 27, with a citation or link in the same block: 0". Only the 6 Visit buttons link out. Sources: "We built this page from each vendor's official pricing pages…" with no links. House rule blocks the fix | G |
| T3 Cons honest | Pass | Real limits for every tool: "On-Premises hosting needs the Ultimate license." (AnyDesk); "Clipboard sync is text only: "Images and files are not copied."" (Jump); ""HelpWire does not record sessions" for later review." | G |
| T4 Commercial relationships disclosed | Partial | Nothing hidden: no affiliate URLs or sponsor slots, Visit links nofollow. But no disclosure statement (signals: "Disclosure text: none found") | G, H |
| T5 No overclaims | Pass | Rankings are qualified: "Splashtop is the best TeamViewer alternative on our rubric." "closest like-for-like" (AnyDesk) is an editorial judgment backed by its feature match | G |
| T6 Dates honest | Pass | Visible "Updated DEC 6, 2026" equals `datePublished`. Later commits were formatting, logos, links and the USD-only swap; the date was not bumped. Missing `dateModified` counts once, under F2 | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | Images are 17 vendor logos and the author photo. "no tool was installed, run or benchmarked" (dek). Honest, but no evidence of use | G |
| E2 Method stated | Partial | Criteria, sources, date and the docs-based method: "On December 6, 2026 we read each tool's official docs, pricing and trust pages." Missing: how many tools were considered, and weights | G |
| E3 "Best for" picks backed | Partial | Each label has a specific reason and a doc fact, e.g. HelpWire "Best for a free plan for paid work" backed by "Commercial use allowed". No first-hand evidence | G |
| E4 Analysis beyond vendor claims | Pass | A "Stay with TeamViewer if" line for every tool; Supremo's security page "cites the SOC, GDPR, HIPAA and ISO frameworks of AWS, one of its two cloud hosts" (a catch that the certifications are the host's) | G |
| E5 Paraphrase test | Pass | No match for "Your free personal use must reach devices outside your home network" or "You want remote support plus patching and inventory in one euro-priced plan" | G |
| E6 Original data or visuals | Partial | The table copies each vendor's entry price and free tier. The cross-tool FAQ answers (self-hosting, free business use) are compiled prose without data | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 6 best TeamViewer alternatives for 2026" with 6 listings | G |
| H2 Answer near top | Pass | Comparison table at 3.4%, short answer before the first H2 at 12.9% | S |
| H3 No filler before answer | Pass | A 38-word dek, then the Switching from card | G, O |
| H4 Decide without searching again | Partial | Who it's for, Stay with, Cons and a table are all there. But the reference has no price ("Remote Access listed on the pricing page, billed yearly") and neither does AnyDesk ("Solo to Ultimate licenses, billed annually"); Supremo is euros-only by house rule | G |
| H5 Format matches intent | Pass | Ranked list with comparison table for "teamviewer alternatives" | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots | G |

### 4. Fit with Google's reviews guidance (alternatives): 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool rated | Partial | 5 criteria named. Deployment is compared in the FAQ. SSO is stated for 4 of 6 (Splashtop Enterprise, AnyDesk Ultimate-Cloud, RustDesk Basic, Jump Enterprise), not for Supremo or HelpWire | G |
| R2 What sets each apart | Pass | Best-for label plus "Switch if", e.g. RustDesk: "Remote sessions must stay on servers you control" | G |
| R3 Numeric comparison across factors | Partial | Table numbers cover price only. House rule fixes the columns | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons in all 6 listings | G |
| R5 Recent changes | Partial | Splashtop "now ISO/IEC 27001:2022 certified"; Supremo 2FA "from version 4.10". Missing: RustDesk 1.5.0, HelpWire's paid-plan launch, anything for AnyDesk and Jump | G |
| R6 Links to useful resources | Pass | A pricing or licence Visit button per tool. Docs links: see T2 | G |
| R7 Each entry stands alone | Pass | Each listing has what it is, price or plan basis, who it suits and limits | G |
| R8 Ranking explained | Partial | "It ranks #1 of 6 … on our rubric" and "documents all six remote access features and all three deployment routes". Why #1 beats #2 is not shown (house rule) | G |

### 5. Coverage of the question: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | "TeamViewer alternatives" in title, H1, meta and 4 of 5 H2s | S |
| Q2 Sub-questions answered | Pass | 9.5 of 12, 79% (table below) | S |
| Q3 Answers easy to find | Pass | Labelled fields, the table and 4 FAQ headings | S |
| Q4 Focused | Pass | No off-intent sections | G |
| Q5 Slug describes page | Pass | /teamviewer-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | 2,821 main words in raw HTML; picks, table and prices are static | S |
| X2 Real `<table>` with header row | Pass | `<table class="ft">` with `<thead>` and `<th scope="col">` | S |
| X3 Sections stand alone | Pass | Signals: no section opens with a pronoun; H3s name the tool | S |
| X4 Quotable statements | Pass | "RustDesk is open-source remote desktop software you run on your own servers, with paid Server Pro plans…" | S |
| X5 Specific facts per tool section | Pass | Prices, limits and certifications in each listing. Missing links count under T2 | S? |
| X6 Neutral wording | Pass | Signals flag "ultimate" x10, but every hit is AnyDesk's licence name "Ultimate", a literal product term | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Zaid Bin Ashraf Updated DEC 6, 2026", linked to /authors/zaid-bin-ashraf/ | G |
| A2 Author page with relevant background | Partial | The page exists. Bio: "Application security leader and offensive security researcher" (OSCP, CCNP Security, MCSA). Security of remote access is adjacent, but no remote support or IT operations work is stated | G |
| A3 Technical depth | Pass | Correct use of OIDC, LDAP, SCIM, DMZ gateway, concurrent technician licences, ISO/IEC 27001:2022 | G |
| A4 Credentials real | Unknown | JSON-LD lists OSCP, OSCP+, CCNP Security, an employer and a LinkedIn profile. Not checkable; nothing found contradicts them | G |
| A5 Topic fits the site | Pass | IT management tool page on a tech review site, in the IT management hub | G |

### 8. Writing quality and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | Signals: 2 of 70 over the cap (FAQ 1, counted 3 sentences because of "Yes."; author bio) | H |
| W2 Clean wording | Pass | 0 em dashes; no banned words ("Ultimate" is a product name). The en dashes sit inside a Supremo quote | H |
| W3 No errors | Pass | None found | G |
| W4 No repetition | Partial | Splashtop Personal's home-network limit appears in the table, Stay with, Pros and Cons. AnyDesk "user roles start on the Advanced license tier" repeats in Cons | H |
| W5 House structure | Pass | Switch layout in order: card and table, short answer, 6 listings with all 1.4 fields, why, method, FAQ, Sources, author, CTA. 6 tools | H |
| W6 No invisible Unicode | Pass | Signals: 0 | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 6, 2026" | G |
| F2 Matches JSON-LD `dateModified` | Fail | JSON-LD has `datePublished` only; signals: "JSON-LD dateModified n/a" | G |
| F3 Updated in last 90 days | Pass | 10 days ago | S |
| F4 "Prices checked" date | Pass | "Prices checked by hand on Dec 6, 2026 from vendor pricing pages, in US dollars only" | H |
| F5 No stale year | Pass | "for 2026" is current until Dec 31 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best TeamViewer alternatives \| TheDevEdit" (41 chars) | G, O |
| S2 Meta description | Pass | "The 6 best TeamViewer alternatives for 2026, ranked from official docs on remote access features, deployment, pricing and admin…" | G |
| S3 Headings | Pass | One H1, no skipped levels | G |
| S4 Canonical | Pass | https://thedevedit.com/teamviewer-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline matches H1, author matches byline, FAQPage matches the visible FAQ. Missing `dateModified` counts under F2 | G |
| S6 Images | Pass | 17 decorative logos with empty alt; author photo alt "Zaid Bin Ashraf" | G |
| S7 Internal links | Partial | Links to /anydesk-review/, /anydesk-vs-teamviewer/, /remote-desktop-software/, /help-desk-software/, /it-management/, /alternatives/. The live /teamviewer-review/ is not linked | G |

## Sub-questions
The Fan-out field in the keyword memory was empty, so this list was built from one search for "teamviewer alternatives" and the H2/H3 headings of zoho.com/assist/articles/top-teamviewer-alternatives.html and itpro.com/mobile/remote-access/368061/8-best-teamviewer-alternatives (ionos.com headings also read). Suggested Fan-out (not written to keywords.md, see the return note): best teamviewer alternative ; free teamviewer alternative for business use ; open source teamviewer alternative ; self-hosted teamviewer alternative ; why switch from teamviewer ; cheapest teamviewer alternative ; anydesk vs teamviewer ; chrome remote desktop vs teamviewer ; teamviewer alternative for msps with rmm ; teamviewer alternatives with sso and soc 2 ; teamviewer alternative that can control iphone ; what to look for in a teamviewer alternative

| Sub-question | Source | Answered? | Where |
|---|---|---|---|
| What is the best TeamViewer alternative? | search | Yes (1) | The short answer |
| Is there a free TeamViewer alternative for business use? | search | Yes (1) | FAQ 1 |
| Is there an open-source TeamViewer alternative? | search (secondary keyword) | Yes (1) | RustDesk listing |
| Which alternatives can be self-hosted? | inferred (secondary keyword) | Yes (1) | FAQ 2 |
| Why do teams leave TeamViewer? | search (Zoho H2) | Yes (1) | "Why teams look for TeamViewer alternatives" |
| What is the cheapest TeamViewer alternative? | search | Partly (0.5) | Table prices only; no TeamViewer price to compare (see H4; win 1 fixes) |
| Is AnyDesk better than TeamViewer? | search (AnyDesk in most lists) | Partly (0.5) | AnyDesk Switch if / Stay with; /anydesk-vs-teamviewer/ linked in the footer only |
| Is Chrome Remote Desktop enough as a free alternative? | search (ITPro, IONOS list it) | No (0) | Not covered |
| Which alternative suits MSPs that also need RMM? | search (Zoho "Which remote support tool should you choose?") | Yes (1) | Supremo, "Best for remote support plus RMM" |
| Which alternatives have SSO and SOC 2? | inferred | Partly (0.5) | Spread across listings; no SSO for Supremo or HelpWire |
| Can these tools control iPhones? | inferred | Yes (1) | FAQ 4 |
| What should I look for in a TeamViewer alternative? | search (Zoho H2 "Key features to look for") | Yes (1) | "6 TeamViewer alternatives, one set of criteria" |

Score: 9.5 of 12 (79%), Pass.

## Off-page (not scored)
- Reputation: "thedevedit" -site:thedevedit.com returned only lookalike domains, and "Zaid Bin Ashraf" thedevedit returned other people. Rater guidelines 3.3.5 treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called.
- Competitor context: the top results are vendor-written roundups (Zoho, Splashtop, RealVNC, NinjaOne, Atera) and aggregators (G2, AlternativeTo). Several of the most-listed picks (Zoho Assist, NinjaOne, Atera, RemotePC, ConnectWise) are on `excluded-vendors.md`, so their absence is by rule. Chrome Remote Desktop, RealVNC, GoTo Resolve and BeyondTrust are not excluded and are not mentioned; a 7th slot is open if the author wants one.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
