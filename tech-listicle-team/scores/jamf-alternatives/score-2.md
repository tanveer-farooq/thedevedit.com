# Article score: The 7 best Jamf alternatives for 2026

Source: jamf-alternatives/index.html (local working copy, with uncommitted edits, of https://thedevedit.com/jamf-alternatives/) · Type: alternatives · Primary query: jamf alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 2

## Overall: 59/100 (Needs work)
Capped from 85 by V2. The cycle 1 FedRAMP error is fixed, but this cycle found a second wrong buyer fact: Hexnode's $3.2 is the annual-billing price, and the page presents it as the price for a tool "best for … monthly billing". Cycle 1 missed this. Fixing it (S, three sentences) lifts the page to about 88 (Strong).
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page. robots.txt allows every search and AI crawler, the canonical points at the page itself, and the raw HTML has 3,325 words. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 5.8 | 10.5 | G,G,G,G/H,G,G | normal | Hexnode price billing basis wrong; no source links (house rule) |
| 2 | Experience and originality | 14 | 7.5 | 10.5 | G x6 | normal | No first-hand captures (house rule bans screenshots) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,G/O,G,G,G | normal | None |
| 4 | Reviews guidance (alternatives) | 12 | 7.5 | 9.0 | G x8 | normal | Deployment model missing for 6 tools; ranks 2 to 7 not explained; no dated changes |
| 5 | Question coverage | 10 | 10.0 | 10.0 | S,S,S,G,S | normal | Kandji vs Jamf, self-hosting, Windows equivalent only partly answered |
| 6 | AI extractability | 10 | 10.0 | 10.0 | S,S,S,S,S?,S | normal | None (missing links are counted under T2) |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G x4 (A4 Unknown) | normal | Author background is appsec, not device management |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H,H,G,H,H,O | normal | None (1 paragraph over the cap, the author bio) |
| 9 | Freshness | 4 | 10.0 | 4.0 | G,G,S,H,G | normal | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G x7 | normal | None |
| | **Total** | 100 | | **85.0, capped at 59** | | | |

## Vetoes
- **V2 Wrong buyer fact (price).** Hexnode UEM: the table reads "Best for mixed fleets with monthly billing … Enterprise $3.2/device/mo, from 15 devices", and Pros says "10% off with annual billing." Together these say $3.2 is the monthly price and that paying annually costs less. Hexnode's pricing page data says `"price":"$3.6","annualPrice":"$3.2"`, and the page opens with the Annually toggle selected (Monthly greyed out). So a buyer who picks monthly billing pays $3.6, not $3.2. The same mix-up affects "$4.7 Ultimate" and "Pro, the $2.2 entry plan", which are also annual prices.
  - The Dec 5 cache of that page shows the same default view, so this is a misreading from the start (Wrong), not a later vendor change (Outdated).
  - Cycle 1 marked this claim Correct and its draft called $3.2 "the monthly-billing price". That was a scorer error.

No other veto applies: no testing claims (V1, signals: none), no commercial links (V3), the title count of 7 matches the 7 listings (V4), no excluded vendor (V5), and the author page exists (V6).

## 3 fastest wins
Only one S fix carries points this cycle. Wins 2 and 3 are the next-best M fixes.

1. Give the billing basis for every Hexnode price: +3.0 pts, lifts the cap (+26) · S · comparison table row 05, the Hexnode summary paragraph 2, and the Hexnode Pricing field. Source: hexnode.com/pricing/uem/, page data `"price":"$3.6","annualPrice":"$3.2"` with Annually selected by default, checked 2026-12-16.
   - Table cell. Replace "Enterprise $3.2/device/mo, from 15 devices" with:
     Paste-ready: "Enterprise $3.2/device/mo billed annually ($3.6 monthly), from 15 devices"
   - Summary, paragraph 2. Replace "As of Dec 2026, Enterprise, the first plan that manages Macs, costs $3.2 per device a month from 15 devices. App management for Macs starts on the $4.7 Ultimate plan." with:
     Paste-ready: "As of Dec 2026, Enterprise, the first plan that manages Macs, costs $3.2 per device a month billed annually, or $3.6 billed monthly, from 15 devices. App management for Macs starts on the Ultimate plan, $4.7 billed annually." (38 words, 2 sentences)
   - Pricing field. Replace the whole sentence with:
     Paste-ready: "As of December 2026, Enterprise is "$3.2 per device/month" billed annually and $3.6 billed monthly, per the pricing page, and adds "the management of Windows, macOS, and tvOS devices," per the plans guide."
   - Optional, same fix: in Cons, write "Pro, the $2.2 entry plan (billed annually), manages no Macs." Keep the label "Best for mixed fleets with monthly billing": Hexnode does offer monthly billing, unlike Scalefusion, Mosyle and Jamf. The FAQ cost line ("Hexnode $960") is right as it stands, because it is a yearly cost at the annual rate.
2. Explain why ranks 2 to 7 sit where they do: +0.75 pts · M · "Why we picked it" in each listing, or one sentence after the criteria rows in "7 Jamf alternatives, one set of criteria".
   Paste-ready: "[NEEDS SOURCE: the internal rubric totals or ordering notes behind ranks 2 to 7. The research notes were deleted after publish, so the author must supply them.]"
3. State the deployment model for each tool: +0.75 pts · M · each tool's Pros or "Who it's for".
   Paste-ready pattern: "<Tool> runs as a vendor-hosted cloud service[; an on-premises edition is also sold]." [NEEDS SOURCE: hosting docs for Intune, Omnissa (SaaS and on-premises UEM), Scalefusion, Hexnode, Mosyle and Iru.] Fleet already has this ("Self-host it or buy managed cloud").

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 / V2 | Label Hexnode prices with their billing basis: $3.2 annual, $3.6 monthly (win 1) | Table row 05; Hexnode summary; Hexnode Pricing; optionally Cons | 3.0 (+26 cap lift) | S |
| 2 | R1 | Deployment model (cloud, self-hosted, on-prem) for the 6 tools other than Fleet (win 3). Fleet compliance was added this cycle. | Each listing | 0.75 | M |
| 3 | R5 | One dated "what changed" fact per tool, for example the dates of the Iru rename and the Omnissa spin-out, plus one recent change for each of the other five. [NEEDS SOURCE: vendor changelogs or release notes] | Each listing, summary paragraph 2 | 0.75 | M |
| 4 | R8 | Say in words why each rank sits above the next (win 2) [NEEDS SOURCE: rubric totals] | Why we picked it, or the criteria section | 0.75 | M |
| 5 | E3 | Back each "best for" label with first-hand evidence [NEEDS HUMAN INPUT: only if the author really uses a free tier or trial; never write "we tested"] | Why we picked it | 1.17 | L |
| 6 | A2 | Name a writer or reviewer whose real background includes Apple or endpoint management [NEEDS HUMAN INPUT: only if true] | Byline, About the author | 1.0 | L |

Zero-point clean-ups (items already Pass):
- **Sources sentence.** It reads "checked on the date in the byline", but the byline now shows "Updated DEC 16" and "prices checked Dec 5". Suggested: "We built this page from each vendor's official pricing pages, documentation, help centers, trust centers and product pages, checked on the dates shown in the byline."
- **Method count.** The criteria section says "nine vendors", but the page covers 7 picks plus Jamf, which is 8. Name the ninth vendor (for example, one that was considered and dropped), or correct the number. [NEEDS HUMAN INPUT: which nine]

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to the primary source. Today 1 of 58 number blocks has a link, and attributions such as "per the YARA guide" have none. | page-structures.md section 0 "Links and sources": no inline vendor links; the linked `src-list` is allowed on review pages only | 3.0 |
| T4 | A visible disclosure line, even when there are no commercial links | The disclosure line is specified for reviews only; section 4.2 leaves the strip's third note empty | 1.5 |
| E1 | The publisher's own captures of each product in use | page-structures.md section 4: "Not on the page: … screenshots"; docs-based method | 2.33 |
| R3 | A comparison with numbers across the decision factors, not price alone | page-structures.md 4.2: the table has Rank, Tool and Pricing only, "No other columns" | 0.75 |
| E2 / R8 | Rubric weights behind the ranking | page-structures.md 4.6: "No weights or scoring arithmetic". E2 is scored Pass; the house-compliant part of R8 is fix 4. | see fix 4 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, switching card, short answer | 9 | 8 | 6 | 9 | 8.0 | Jamf facts named but not linked (house rule) |
| Fleet | 9 | 9 | 7 | 9 | 8.5 | Compliance now stated; the "only pick" malware claim rests on the writer's reading |
| Microsoft Intune | 9 | 9 | 6 | 9 | 8.3 | Deployment and dated changes missing |
| Omnissa Workspace ONE UEM | 9 | 9 | 6 | 9 | 8.3 | Fixed. On-prem option not stated |
| Scalefusion | 9 | 9 | 6 | 9 | 8.3 | No deployment-model fact |
| Hexnode UEM | 7 | 9 | 4 | 8 | 7.0 | Annual price shown as the monthly price |
| Mosyle | 9 | 9 | 6 | 9 | 8.3 | No dated change |
| Iru (formerly Kandji) | 9 | 9 | 6 | 9 | 8.3 | No price (vendor quotes only); rename undated |
| Why teams look for Jamf alternatives | 9 | 8 | 6 | 9 | 8.0 | Fixed (reason 04 is now a full sentence) |
| 7 Jamf alternatives, one set of criteria | 8 | 8 | 5 | 9 | 7.5 | "nine vendors" vs 8 named; order not explained |
| FAQs about Jamf alternatives | 9 | 9 | 7 | 9 | 8.5 | New cross-tool cost line adds value; links out for Kandji vs Jamf |
| Sources | 5 | 7 | 3 | 8 | 5.8 | Lists only kinds of pages (house rule); "the date in the byline" is ambiguous |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Fleet Premium $7.00/host/mo; Free "Basic features, no support" | "Free Basic features, no support $ 0 / host / month … Premium … $ 7.00 / host / month billed annually" | fleetdm.com/pricing | Correct |
| 2 | (new) Fleet "trust center lists SOC 2 Type II and ISO 27001" | Site footer: "Trust … SOC2 Type 2"; Fleet news: "backed by ISO 27001 certification". The trust center itself (Vanta) renders by JavaScript. | fleetdm.com (footer); fleetdm.com handbook/news listing | Correct |
| 3 | Intune Plan 1 $8.00/user/mo standalone; Intune Suite $10.00/user/mo | "can be purchased standalone at $8.00/user/month"; "Intune Suite ($10.00/user/month)" | microsoft.com/en-us/security/microsoft-intune-pricing | Correct |
| 4 | (fixed) Omnissa holds FedRAMP High, Intune is in Microsoft's FedRAMP High audit scope, and the other five picks make no FedRAMP claim | Audit-scope table: "Microsoft Intune ✅ ✅" (FedRAMP High, DoD IL2; updated 2026-11-26). Iru pages discuss FedRAMP only as a customer goal; no Mosyle FedRAMP claim found. | learn.microsoft.com/en-us/azure/azure-government/compliance/azure-services-in-fedramp-auditscope; iru.com/blog/archive/fedramp-compliance-requirements-for-business-macos | Correct |
| 5 | Omnissa Desktop Essentials $4.00/device/mo, 12 months prepaid | "Desktop Essentials monthly subscription $4.00 per device"; "monthly based on 12 months prepaid" | omnissa.com/products/workspace-one-unified-endpoint-management/ | Correct |
| 6 | Scalefusion Business $5, Enterprise $6, billed annually, 10-device minimum | "The Business plan costs $5 and the Enterprise plan $6 per device per month"; "All plans are Billed Annually Only. Minimum of 10 total devices required." | scalefusion.com/pricing | Correct |
| 7 | Hexnode Enterprise $3.2/device/mo for a tool "best for … monthly billing", with "10% off with annual billing" | Page data: `"name":"Enterprise" … "price":"$3.6","annualPrice":"$3.2"`; the Annually toggle is active by default. Ultra still shows "Request Pricing". | hexnode.com/pricing/uem/ | **Wrong** (billing basis; buyer fact) |
| 8 | Mosyle Business Premium $1.00/device/mo, 30-license minimum; Free up to 30 devices | "$ 1 .00 USD per Mac, iPhone, iPad & visionPro per month. Minimum of 30 licenses required. Billed annually." | business.mosyle.com/pricing | Correct |
| 9 | Iru custom quote, annual contracts, 14-day trial, free migration | "scalable pricing that is based on the solutions…"; "annual commitments, billed annually"; "free 14-day trial"; "free onboarding and migration support for all customers" | iru.com/pricing | Correct |
| 10 | Jamf for Mac $12.50/device/mo, billed annually, 25-device minimum; also the base of the FAQ cost line | Page data: "price":"12.50" … "per macOS device, per month, billed annually (25-device minimum)". Cost line arithmetic checked: 30x$1x12=$360, 25x$3.2x12=$960, 25x$4x12=$1,200, 25x$5x12=$1,500, 25x$7x12=$2,100, 25x$12.50x12=$3,750. | jamf.com/pricing/ | Correct |

Totals: 9 Correct, 1 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown. The checks cover the #1 pick (Fleet) and all six others, plus Jamf. Fetched copies are in tech-listicle-team/cache/scores/jamf-alternatives/v2-*.html.

## Area details
### 1. Trust and accuracy: 5.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Fail | Claim 7 Wrong: "Enterprise $3.2/device/mo" under "Best for mixed fleets with monthly billing"; vendor monthly price is $3.6. A price, so also V2. | G |
| T2 Claims sourced | Fail | signals: 58 blocks with numbers, 1 with a link. External links are the Visit buttons only (house rule, see the house-rule table). | G |
| T3 Cons honest | Pass | "Paid plans need 30 licenses minimum." "Security features cost an extra $4 a device." "Requires Microsoft Entra ID for identity." | G |
| T4 Commercial relationships disclosed | Partial | No commercial links (rel=sponsored 0, no affiliate URLs), but signals: "Disclosure text: none found". | G, H |
| T5 No overclaims | Pass | The FedRAMP "only" claim is gone. "Fleet is the only pick here that bundles vulnerability scanning with malware detection" is consistent with the cons of the other picks. | G |
| T6 Dates honest | Pass | Visible "Updated DEC 16, 2026" = JSON-LD dateModified 2026-12-16. Real content changed that day (FedRAMP fix, Fleet compliance, the cost line, reason 04). "prices checked Dec 5" kept separate. | G |

### 2. Experience and originality: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | 20 images, all logos or the author photo (signals). Screenshots are excluded by the template (house-rule table). | G |
| E2 Method stated | Pass | "On December 5, 2026 we read nine vendors' official docs, pricing and trust pages. No tool was installed, run or benchmarked…" plus 5 criteria. The "nine" vs 8 named is a zero-point clean-up. | G |
| E3 Best-for picks backed | Partial | Doc-cited reasons, e.g. Scalefusion "The Business plan costs $5 and the Enterprise plan $6 per device per month"; no first-hand evidence. | G |
| E4 Beyond vendor claims | Pass | A "Stay with Jamf if" for every tool, e.g. "You rely on macOS patching, which Hexnode places on its quote-only Ultra plan." | G |
| E5 Paraphrase test | Pass | Exact-phrase searches for "a year of paid entry plans for 25 Macs costs Mosyle" and "Jamf's pricing FAQ says on-premises customers cannot buy the bundles" found no copies. | G |
| E6 Original data or visuals | Pass | New compiled cost: "a year of paid entry plans for 25 Macs costs Mosyle $360 (30-license minimum), Hexnode $960, Omnissa $1,200…" (FAQ). Puts prices on the same seat count, which no single vendor page does. | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best Jamf alternatives for 2026"; 7 listings; current year. | G |
| H2 Answer near the top | Pass | signals: first table (7 picks with best-for lines) at 3%. | S |
| H3 No filler before the answer | Pass | 37-word dek, then the switching card and the table. | G, O |
| H4 Decide without searching again | Pass | Price, "Who it's for", "Switch if" and "Stay with Jamf if", cons, the table and the 25-Mac cost line. | G |
| H5 Format matches intent | Pass | Ranked list with comparison table. | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots. | G |

### 4. Reviews guidance (alternatives): 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool rated | Partial | Fleet compliance now added ("Its trust center lists SOC 2 Type II and ISO 27001"); deployment model is still stated only for Fleet. | G |
| R2 What sets each apart | Pass | "Switch if" lines, e.g. "You want Kandji-style Apple automation plus Windows and Android, and free migration help from Jamf." | G |
| R3 Comparison with numbers | Partial | Table has price and free access only (house template; see the house-rule table). | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons per tool. | G |
| R5 How each product changed | Partial | Iru rename and Omnissa spin-out are mentioned but not dated; nothing for the other five. | G |
| R6 Links to resources | Pass | A Visit link per tool, plus the Jamf review and Jamf vs Kandji. | G |
| R7 Entries stand alone | Pass | Each listing has a summary, price, switch and stay lines, pros and cons. | G |
| R8 Ranking explained | Partial | #1 explained in "The short answer"; ranks 2 to 7 only say "ranks #N of 7 … on our rubric". | G |

### 5. Coverage: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | signals: keyword in title, H1, meta, first 100 words; 4 H2s contain all its words. | S |
| Q2 Sub-questions answered | Pass | 10 of 12 = 83% (table below). | S |
| Q3 Answers easy to find | Pass | Under headings, labelled fields, the table or the FAQ. | S |
| Q4 Focused | Pass | No off-intent sections. | G |
| Q5 Slug describes page | Pass | /jamf-alternatives/ | S |

### 6. AI extractability: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | signals: 3,325 main words in raw HTML, 1 script tag. | S |
| X2 Real table with header row | Pass | signals: table with 8 rows at 3% ("Rank / Tool / Pricing & free access as of Dec 2026"). | S |
| X3 Sections stand alone | Pass | Headings name tools; signals: no section opens with a pronoun. | S |
| X4 Quotable statements | Pass | "Fleet is the best Jamf alternative for most IT teams." | S |
| X5 Specific facts per tool | Pass | Prices, minimums and versions per tool ("Windows 11 24H2 or later, Pro edition or above"). Missing links counted under T2 (see T2). | S? |
| X6 Neutral wording | Pass | signals: "ultimate" and "embark" occur only as names (Hexnode Ultimate, Mosyle Embark). | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Zaid Bin Ashraf Updated DEC 16, 2026" | G |
| A2 Author page with relevant background | Partial | /authors/zaid-bin-ashraf/ exists; bio: "Application security leader and offensive security researcher", not device management. | G |
| A3 Technical depth | Pass | ADE, DDM declarations, per-app VPN, YARA, CVE scanning, FedRAMP High audit scope, Windows 11 24H2. | G |
| A4 Credentials real | Unknown | "11 years and 100+ penetration tests"; no outside source found to confirm or contradict. | G |
| A5 Topic fits the site | Pass | Generic tech site; IT management category. | G |

### 8. Writing and house style: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | signals: 1 of 83 over the cap (the author bio, 3 sentences). The migration and Kandji FAQs are now split. | H |
| W2 Clean wording | Pass | 0 em dashes; flagged words are product names. | H |
| W3 No errors, not sloppy | Pass | Reason 04 is fixed: "Jamf's pricing FAQ says on-premises customers cannot buy the bundles…". Minor: the Sources sentence says "the date in the byline", but the byline has two dates (zero-point clean-up). | G |
| W4 No repetition | Pass | signals: no repeated sentences. | H |
| W5 House structure | Pass | Section 4 order, 7 tools, labelled fields, FAQ, Sources, CTA. | H |
| W6 No invisible Unicode | Pass | signals: 0. | O |

### 9. Freshness: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 16, 2026" | G |
| F2 Matches JSON-LD dateModified | Pass | signals: dateModified 2026-12-16, match yes. | G |
| F3 Updated within 90 days | Pass | 0 days. | S |
| F4 Prices-checked date | Pass | "Prices checked Dec 5, 2026 on each vendor's own pricing page, in USD…" | H |
| F5 No stale year | Pass | 2026. | G |

### 10. On-page SEO and schema: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Jamf alternatives \| TheDevEdit" | G |
| S2 Meta description | Pass | "The 7 best Jamf alternatives for 2026, ranked on platform coverage…" | G |
| S3 Headings | Pass | One H1, no skipped levels. | G |
| S4 Canonical | Pass | https://thedevedit.com/jamf-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline, author and dateModified match; the cheapest-fleet and government FAQ answers match the edited visible text. | G |
| S6 Images | Pass | Logos have empty alt next to tool names; the author photo has alt text. | G |
| S7 Internal links | Pass | IT management hub, Jamf review, Jamf vs Kandji. | G |

## Sub-questions
These are the 12 Fan-out queries from keyword memory, used exactly so the scores compare across cycles. A WebSearch for "jamf alternatives" (G2, Atera, Rippling, Capterra, Iru, NinjaOne, Level, Scalefusion) showed no clearly missing question, so none was added.

| Sub-question | From | Answered? | Where |
|---|---|---|---|
| best jamf alternative | search | Yes (1) | Short answer; FAQ |
| cheapest jamf alternative for small apple fleet | search | Yes (1) | FAQ, now with a 25-Mac yearly cost line; table |
| jamf alternative for windows and mac | search | Yes (1) | Switch if lines; summaries |
| kandji vs jamf | search | Partly (0.5) | FAQ "Is Kandji still a Jamf alternative?" links out; no verdict |
| why switch from jamf | search | Yes (1) | Why teams look for Jamf alternatives |
| how to choose an mdm for mac | search | Partly (0.5) | Criteria rows describe the ranking, not a buyer checklist |
| how to migrate from jamf to another mdm | inferred | Yes (1) | FAQ |
| fedramp mdm for government | inferred | Yes (1) | FAQ (now correct) |
| windows equivalent of jamf | search | Partly (0.5) | Intune listing; no direct answer |
| self-hosted jamf alternative | inferred | Partly (0.5) | Fleet only |
| jamf alternative with patching and endpoint security | search | Yes (1) | Cons and Stay lines per tool |
| jamf alternative free trial | inferred | Yes (1) | Table |

Score: 10 of 12 = 83% (Pass).

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` and `"Zaid Bin Ashraf" thedevedit` found no third-party mentions, only lookalike domains and unrelated people. Under rater guidelines 3.3.5, no reputation information for a small site is neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called (unit cap).
- Most ranking "Jamf alternatives" pages are written by vendors (Rippling, Level, Scalefusion, Iru, NinjaOne, Atera) or are directory pages (G2, Capterra). A neutral, dated list fills a gap once the page is indexed.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| 1 Trust and accuracy | 5.8 | 5.8 | 0.0 (FedRAMP fixed, Hexnode Wrong found) |
| 2 Experience and originality | 6.7 | 7.5 | +0.8 |
| 3 Helpfulness and intent | 10.0 | 10.0 | 0.0 |
| 4 Reviews guidance | 7.5 | 7.5 | 0.0 |
| 5 Question coverage | 10.0 | 10.0 | 0.0 |
| 6 AI extractability | 10.0 | 10.0 | 0.0 |
| 7 Expertise and authorship | 8.8 | 8.8 | 0.0 |
| 8 Writing and house style | 8.3 | 10.0 | +1.7 |
| 9 Freshness | 8.0 | 10.0 | +2.0 |
| 10 On-page SEO and schema | 10.0 | 10.0 | 0.0 |
| **Overall** | 59 (capped from 82) | 59 (capped from 85) | 0 shown, +3 uncapped |

Earlier fixes:
- Fix 1 (FedRAMP "only"): **done**, in the listing and the FAQ, and the FAQ JSON-LD matches.
- Fix 2 (dateModified): **done**. The visible date was moved to Dec 16 to match, which is honest because content really changed that day.
- Fix 3 (reason 04 sentence): **done**.
- Fix 4 (split FAQ answers): **done**.
- Fix 5 (compiled cost line): **done**. The arithmetic checks out. The Hexnode $960 uses the annual rate, which is correct. Cycle 1's note calling $3.2 "the monthly-billing price" was wrong.
- Fix 6 (R8 order explained): **not done**.
- Fix 7 (R1 decision factors): **partly done**. Fleet compliance was added; deployment model is still missing for 6 tools.
- Fix 8 (R5 dated changes): **not done**.
- Fix 9 (E3 first-hand): **not done**. Needs human input.
- Fix 10 (A2 author background): **not done**. Needs human input.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
