# Article score: The 7 best Splunk alternatives for 2026

Source: splunk-alternatives/index.html (https://thedevedit.com/splunk-alternatives/) · Type: alternatives · Primary query: splunk alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 59/100 (Needs work)
Capped from 80 by V2 (a wrong buyer fact: Rapid7's retention and billing unit). Fixing that one claim lifts the cap and returns the page to about 80. If every ranked fix below is done, the page reaches about 90. The house-rule decisions hold another 10.0 points.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page. No search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): canonical points at itself, robots.txt allows Googlebot, Bingbot and every AI crawler checked, and 3,001 main words are in the raw HTML. This was a local file, so the HTTP status and X-Robots-Tag were not checked.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 5.8 | 10.5 | G, H | Normal | 3 Wrong claims (Rapid7 retention and billing unit, Datadog SOAR, Graylog SOAR) and 3 Outdated (Datadog price unit, Wazuh $571 tier, Splunk SOAR edition) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | Only logos and no evidence of use, expected under the docs-based method |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None (wrong facts are counted under T1) |
| 4 | Fit with Google's reviews guidance | 12 | 7.5 | 9.0 | G | Normal | No SSO or admin facts; tie order for #3 to #5 and Rapid7's last place are not explained |
| 5 | Coverage of the question | 10 | 9.0 | 9.0 | S, G | Normal | No answer on migrating off Splunk; SOAR answers are wrong for 2 tools |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None (missing citations are counted under T2) |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | The author bio shows AppSec and pentest work, not SIEM or SOC work |
| 8 | Writing quality and house style | 6 | 9.2 | 5.5 | H, G, O | Normal | Two "why" reasons start lowercase; Wazuh "Integrations" lists capabilities, not integrations |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | Normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | Normal | No links to the live /microsoft-sentinel-vs-splunk/, /datadog-review/ or /crowdstrike-falcon-review/ |
| | **Total** | **100** | | **80.1 → 80, capped to 59** | | | |

## Vetoes
- **V2 Wrong buyer fact (applies).** Rapid7 InsightIDR, Cons: "No published price, billing unit or trial found." and "We found no data tiering or retention details." Rapid7's packages page states "asset-based pricing" and per-package "Log Retention 90 Days + Add-On 180 Days + Add-On 180 Days + Add-On" plus "Alert and Audit Retention 13 Months". The same text is in the Wayback snapshot of 2026-11-16, one day after the check date, so this was Wrong on the check date too. Retention per package is a plan limit, so this is a buyer fact.
- V1: none. Signals found no testing claims; the method says "We did not install, run or test any of them".
- V3: none. No sponsored or affiliate links; the 10 outside links are `rel="nofollow noopener"` Visit buttons.
- V4: none. H1 says 7 and the page reviews 7; "2026" is the current year.
- V5: none. Splunk, Datadog, Graylog, CrowdStrike, Google, Microsoft, Wazuh and Rapid7 are not on excluded-vendors.md (Google and Microsoft are allowed by name).
- V6: none on the evidence. See A4 for a byline note.

## 3 fastest wins
1. Correct Rapid7's retention and billing-unit absence claims: +0.5 pts (1 of 6 fixes needed for T1) **+21 cap lift** (59 to 80) · S · Rapid7 InsightIDR card
   Opening summary, replaces "Ultimate adds full XDR and embedded DFIR in one agent, but we found no data tiering, retention details or self-managed option."
   Paste-ready: "Ultimate adds full XDR and embedded DFIR in one agent; logs are kept 90 days on Essentials and 180 days on Advanced and Ultimate."
   Cons, replaces "No published price, billing unit or trial found." Paste-ready: "No published price; packages use asset-based pricing through sales."
   Cons, replaces "We found no data tiering or retention details." Paste-ready: "Logs are kept 90 days on Essentials unless you buy a retention add-on."
   Source (checked 2026-12-16, and present in the 2026-11-16 Wayback snapshot): https://www.rapid7.com/products/siem/packages/ ("All models are based on transparent, predictable asset-based pricing"; "Log Retention 90 Days + Add-On 180 Days + Add-On 180 Days + Add-On"). Plain text only under the links rule.
2. Turn FAQ 3 into a cross-tool retention comparison: +1.17 pts (E6 Partial to Pass) · S · FAQs, "Which alternative keeps data the longest?". Replace the visible answer and the FAQPage JSON-LD answer. Do this after win 1.
   Paste-ready (38 words): "Microsoft Sentinel documents the longest, with a data lake that holds security data for up to 12 years. Google Security Operations and Datadog Cloud SIEM include 12 months, and Rapid7 keeps logs 90 to 180 days by package."
   Sources (checked 2026-12-16): Sentinel data lake "for up to 12 years" (https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-lake-overview, research.md 2026-11-15); Google "12 months hot data retention" (https://cloud.google.com/security/products/security-operations); Datadog "12-months analysis & retention" (https://www.datadoghq.com/pricing/?product=cloud-siem); Rapid7 packages page above.
3. Add `dateModified` to the JSON-LD: +0.8 pts (F2 Fail to Pass) · S · `<script type="application/ld+json">`, Article node, after `"datePublished": "2026-11-15",`
   Paste-ready: `"dateModified": "2026-11-15",`
   If the T1 fixes ship, they are a real content change. Use the edit date here instead, and set the visible "Updated" date to the same day.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 (V2) | Correct Rapid7 retention and billing unit (win 1). 1 of 6 fixes needed for T1 | Rapid7 card: opening summary, Cons | +0.50 (+21 cap lift) | S |
| 2 | E6 | Cross-tool retention comparison in FAQ 3 (win 2) | FAQ 3 plus JSON-LD | +1.17 | S |
| 3 | F2 | Add `dateModified` (win 3) | JSON-LD Article | +0.80 | S |
| 4 | T1 | **Outdated buyer fact, do it with win 1.** Datadog now lists "Cloud SIEM Per GB analyzed, per month" at $5 / $6 / $7.50 (https://www.datadoghq.com/pricing/list/, checked 2026-12-16; the 2026-11-21 Wayback snapshot still showed "Per 1M analyzed events"). Replace "per 1M analyzed events" and "per-event" with "per GB analyzed" and "per-GB" in: the table row and its best-for label ("Best for published per-GB pricing"), the short answer ("It publishes a per-GB price, ships 800+ detection rules and keeps 12 months of security data searchable."), the pick line ("Public per-GB pricing and 800+ detection rules."), the card label, opening summary, Switch if, Why we picked it, Pricing ("As of Dec 2026, the price list shows "Cloud SIEM Per GB analyzed, per month" at $5 billed annually, $6 monthly, $7.50 on demand."), Pros ("List price per GB analyzed is public.") and FAQ 2 plus its JSON-LD ("Datadog lists $5 per GB analyzed billed annually"). 1 of 6 fixes for T1 | Datadog row, picks, card, FAQ 2 | +0.50 | S |
| 5 | T1 + Q2 | Datadog SOAR absence is Wrong: the Cloud SIEM page offers "pre-configured SOAR workflows to accelerate response" (also in the 2026-11-15 snapshot). Opening summary sentence 2: "Splunk remains the better fit if you need a self-managed or air-gapped deployment." Stay with Splunk if: "You need a self-managed or air-gapped deployment, which Splunk Enterprise supports." Cons bullet 1: "Billed per GB analyzed, so cost rises with log volume." Standout features, replacing the Flex storage bullet (a Logs feature): "SOAR: the Cloud SIEM page offers "pre-configured SOAR workflows to accelerate response"." Splunk's air-gap fact is from research.md (2026-11-15). 1 of 6 for T1; half of Q2 with fix 6 | Datadog card | +0.50 (+0.25 toward Q2) | S |
| 6 | T1 + Q2 | Graylog SOAR absence is Wrong: graylog.org/feature/soar/ says "Built-In SOAR capabilities to automate and accelerate response" and "Workflow Orchestrations Available in: Graylog Security"; the pricing page lists "Guided response and automated workflows" (both before the check date in Wayback). Cons bullet 1: "Built-in SOAR workflows come only with Graylog Security, from $18,000 a year." Stay with Splunk if: "You need federated search in the same product as your SIEM." Opening summary sentence 2: "Teams that need federated search in the same product should stay with Splunk instead." 1 of 6 for T1 | Graylog card | +0.50 (+0.25 toward Q2) | S |
| 7 | T1 | Outdated Splunk edition facts (https://www.splunk.com/en_us/products/pricing.html, checked 2026-12-16; the 2026-11-16 snapshot showed SOAR in Premier only). Reason 02: "UEBA is ticked only in the Premier column of Splunk's pricing table; Agentic SOAR is in both editions." Reason 01: "Both Enterprise Security editions end in a quote request, starting with "Essentials Edition Core agentic operations. Get a quote"." 1 of 6 for T1 | Why teams look for a Splunk alternative, 01 and 02 | +0.50 | S |
| 8 | Q2 | Add a fifth FAQ, also in the FAQPage JSON-LD. Question: "Do Splunk alternatives help with migration?" Answer (32 words): "Microsoft and Google both publish official Splunk migration docs. Microsoft Sentinel's SIEM migration experience analyzes Splunk detections and recommends matching rules, and Google Security Operations has a guide to translate Splunk SPL into YARA-L 2.0." Sources (checked 2026-12-16, plain text only): https://learn.microsoft.com/en-us/azure/sentinel/siem-migration ("analyzes Splunk and QRadar detections, including custom detections, and recommends best-fit Microsoft Sentinel detections") and https://docs.cloud.google.com/chronicle/docs/yara-l/transition_spl_yaral ("Transition from SPL to YARA-L 2.0"). Q2 reaches 75% only with fixes 5 and 6 | FAQs, after question 4 | +0.50 | S |
| 9 | S7 | Link the live related pages. Sentinel FAQ 3 answer: anchor "Sentinel vs Splunk" to /microsoft-sentinel-vs-splunk/ (the one FAQ link allowed). Add "Read our full review →" to the Datadog card (/datadog-review/) and the CrowdStrike card (/crowdstrike-falcon-review/), as the Sentinel card already has | FAQ 3; Datadog and CrowdStrike cards | +0.29 | S |
| 10 | W3 | Capitalize reason 04 ("Teams on Azure or Google Cloud…"; reason 01 is fixed in fix 7) and drop the period from the H2 "Seven Splunk alternatives, one set of criteria." 1 of 2 fixes for W3 | Why teams, 04; method H2 | +0.25 | S |
| 11 | R1 | Rate every tool on SSO and admin controls, a factor buyers need. "[NEEDS SOURCE: SSO/SAML, RBAC and audit-log support for each of the 7 tools, from each vendor's docs]". Graylog's pricing page lists audit logs for paid editions, which can be a starting point | Each card, Pros or Cons | +0.75 | M |
| 12 | R5 | Add dated changes, verified in this run: Rapid7 card "Rapid7 now sells these packages under the Incident Command name." (packages page, "Incident Command Essential"); Datadog Pricing "Datadog moved Cloud SIEM list pricing from per-event to per-GB analyzed after November 2026." (Wayback 2026-11-21 against live 2026-12-16); Wazuh Pricing "Wazuh Cloud replaced its named tiers with a price configurator in late 2026." (Wayback 2026-11-13 against 2026-12-01). "[NEEDS SOURCE: Graylog 7.x and Google Security Operations changes with dates]" | Rapid7, Datadog, Wazuh, Graylog, Google cards | +0.75 | M |
| 13 | R8 | Explain the order. Method, after "Ties are ordered by data controls, then alphabetically.": "CrowdStrike, Google Security Operations and Microsoft Sentinel tied, so they are ordered by data controls, then by name." (research.md, 2026-11-15: all three at 7.9). Rapid7 Why we picked it: "It ranks last because it documents the fewest data controls on our list. [NEEDS HUMAN INPUT: re-score Rapid7's data controls with its 90 to 180 day log retention before publishing this line]" | Method; Rapid7 card | +0.75 | M |
| 14 | T1 | **Outdated buyer fact.** Wazuh Cloud no longer shows a "Small … $571/month" tier; wazuh.com/cloud/ is now a configurator (Active agents, Peak EPS, Indexed data retention) priced by script. Replace "$571/mo" and "Small" in the table, opening summary, Pricing and the Cons bullets "Small Cloud tier keeps indexed data one month." and "Custom Cloud tier is priced by quote." with "[NEEDS SOURCE: Wazuh Cloud monthly list price for 100 agents and its indexed-retention options, read from the configurator at wazuh.com/cloud/]". 1 of 6 for T1 | Wazuh row and card | +0.50 | M |
| 15 | A2 | State real SIEM or SOC work in the author bio, only if true: "[NEEDS HUMAN INPUT: the author's actual SIEM, detection or SOC experience]" | About the author; /authors/zaid-bin-ashraf/ | +1.00 | L |
| 16 | W3 | Wazuh "Integrations" lists capabilities ("security log analysis, vulnerability detection…"), not integrations. Replace with "[NEEDS SOURCE: 4 named Wazuh integrations from its docs]". 1 of 2 for W3 | Wazuh card, Integrations | +0.25 | M |

Doing all 16 adds about 10 points to the uncapped 80 (about 90). T1 only reaches Pass when fixes 1, 4, 5, 6, 7 and 14 are all done.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to their primary sources. Today 0 of 46 number blocks link to one. Commit 1a0a5ec (2026-12-11) removed the inline doc links | page-structures.md 0, "Links and sources" (2026-12-11): no inline vendor links; non-review pages get a Sources sentence with no link list. One option is to extend the reviews' `src-list` (2026-12-14) to alternatives pages | 3.00 |
| E1 + E3 | Captures of each product in use, and first-hand backing for each "best for" pick | page-structures.md 4, "Not on the page: … screenshots". Under the docs-based method only the author can supply real captures [NEEDS HUMAN INPUT] | 2.33 + 1.17 |
| T4 | A visible line saying the page has no sponsored placements or affiliate links. The page has none but doesn't say so; the compare strip ends in an empty `<p></p>` | page-structures.md 0: the approved line "No sponsored placements or affiliate links on this page." is specified for reviews only (2026-12-14) | 1.50 |
| E2 | The number of tools considered, plus how criteria are weighed. research.md (2026-11-15) shows 10 considered (the 7 plus Grafana Loki, Panther and Securonix). Possible text for the second method paragraph: "We considered 10 SIEMs and ranked 7; some well-known SIEMs were left out by editorial policy." | page-structures.md 4.6: method lead of 35 words at most, "No weights or scoring arithmetic" | 1.17 |
| R3 | A comparison with numbers across the decision factors (deployment, SOAR, retention, price) | page-structures.md 4.2: the table has Rank, Tool and Pricing columns, "No other columns" | 0.75 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching from card, short answer | 9 | 8 | 5 | 9 | 7.75 | #1 pick's "per-event price" is outdated; no sources beyond Visit buttons |
| Datadog Cloud SIEM | 8 | 9 | 5 | 8 | 7.50 | Says no SOAR while its own page offers SOAR workflows; price unit outdated |
| Graylog | 8 | 9 | 5 | 8 | 7.50 | "No SOAR" con is wrong for Graylog Security |
| CrowdStrike Falcon Next-Gen SIEM | 8 | 9 | 5 | 9 | 7.75 | No SSO or admin facts; no link to the CrowdStrike review |
| Google Security Operations | 9 | 9 | 5 | 9 | 8.00 | No SSO or admin facts |
| Microsoft Sentinel | 8 | 9 | 5 | 7 | 7.25 | Con "Per-GB prices did not load as text for us" describes our process, not the product |
| Wazuh | 7 | 9 | 4 | 7 | 6.75 | $571 "Small" tier no longer exists; Integrations field lists capabilities |
| Rapid7 InsightIDR | 6 | 8 | 4 | 8 | 6.50 | Retention and billing-unit absence claims are wrong; product now sold as Incident Command |
| Why teams look for a Splunk alternative | 8 | 8 | 5 | 9 | 7.50 | SOAR is no longer Premier-only; two reasons start lowercase |
| Seven Splunk alternatives, one set of criteria | 7 | 8 | 4 | 8 | 6.75 | No count of tools considered; tied tools not named |
| FAQs about Splunk alternatives | 9 | 9 | 5 | 9 | 8.00 | No migration question; FAQ 2 repeats the outdated Datadog unit |
| Sources | 5 | 7 | 2 | 8 | 5.50 | One sentence with no list of pages used |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Datadog (#1): "$5 per 1M analyzed events a month, billed annually"; $6 monthly, $7.50 on demand | "Cloud SIEM Per GB analyzed, per month Per GB analyzed, per month $ 5 $ 6 $ 7.50". The 2026-11-21 snapshot read "Per 1M analyzed events, per month" | https://www.datadoghq.com/pricing/list/ | Outdated (buyer fact, price unit) |
| 2 | Datadog: "We found no SOAR feature on the Cloud SIEM page." | "Automate routine security tasks and remediation processes effortlessly with pre-configured SOAR workflows to accelerate response". Same text in the 2026-11-15 snapshot | https://www.datadoghq.com/product/cloud-siem/ | Wrong (feature) |
| 3 | Graylog: Open free with no volume limits; Enterprise from $15,000/yr; Security from $18,000/yr | "Graylog Open Always FREE … No volume restrictions." "Graylog Enterprise Starting at $15,000 /year" "Graylog Security Starting at $18,000 /year" | https://graylog.org/pricing/ | Correct |
| 4 | Graylog: "We found no SOAR or AI assistant documented." | "Built-In SOAR capabilities to automate and accelerate response." "Workflow Orchestrations Available in: Graylog Security". SOAR page in Wayback from 2026-10-04 | https://graylog.org/feature/soar/ | Wrong (feature) |
| 5 | CrowdStrike: no published SIEM price; free trial; no free tier | Pricing page names Next-Gen SIEM only as an add-on module; product page: "Start free trial"; FAQ: Falcon module data has no extra ingestion charge (not a free tier) | https://www.crowdstrike.com/en-us/pricing/ ; https://www.crowdstrike.com/en-us/platform/next-gen-siem/ | Correct |
| 6 | Google SecOps: one year of retention included; Standard caps at 1,000 single-event rules; priced by sales | "Includes one year of security telemetry retention at no additional cost." "supports up to 1,000 single-event and 75 multi-event rules" "Contact sales for pricing" | https://cloud.google.com/security/products/security-operations | Correct |
| 7 | Sentinel: commitment tiers from 100 GB a day; 5 MB free per user for key logs; 10 GB/day free for 31 days; Azure portal support ends March 31, 2027 | "from 100 GB to 50,000 GB"; "up to 5 MB of free Microsoft Sentinel data ingestion daily per user"; "first 10 GB/day … is free for 31 days"; "After March 31, 2027 , Microsoft Sentinel will no longer be supported in the Azure portal" | microsoft.com Sentinel pricing; learn.microsoft.com /azure/sentinel/billing and /overview | Correct |
| 8 | Wazuh: "Wazuh Cloud Small starts at $571/month for up to 100 agents" | Live page has no named tiers and no "$571"; it is a configurator priced by script. The 2026-11-13 snapshot showed "Small Up to 100 1 month 3 months Standard Starting at $571 /month" | https://wazuh.com/cloud/ | Outdated (buyer fact, price and plan) |
| 9 | Rapid7: "No published price, billing unit or trial found."; "We found no data tiering or retention details." | "All models are based on transparent, predictable asset-based pricing"; "Log Retention 90 Days + Add-On 180 Days + Add-On 180 Days + Add-On". Same in the 2026-11-16 snapshot | https://www.rapid7.com/products/siem/packages/ | Wrong (buyer fact, limit; V2) |
| 10 | Splunk (reference): "SOAR and UEBA are ticked only in the Premier column"; Essentials quote "Human-led, AI-accelerated defense" | "Essentials Edition Core agentic operations. … Agentic SOAR ✓ ✓ … (UEBA) ✓". The 2026-11-16 snapshot showed "SOAR ✓" once | https://www.splunk.com/en_us/products/pricing.html | Outdated (plan entitlement) |

Totals: 4 Correct, 3 Wrong, 3 Outdated, 0 Unsupported, 0 Unknown. Spread: #1 Datadog, #2 Graylog, #3 CrowdStrike, #4 Google, #5 Sentinel, #6 Wazuh, #7 Rapid7 and the reference tool. Archive copies came from web.archive.org snapshots dated 2026-11-03 to 2026-12-01.

## Area details

### 1. Trust and accuracy: 5.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checks correct | Fail | Wrong buyer fact (claim 9, V2) and 3 Wrong claims in all (2, 4, 9); 3 Outdated (1, 8, 10) | G |
| T2 Claims sourced | Fail | Signals: "Blocks with numbers: 46, with a citation or link in the same block: 0"; footnotes 0. Only Visit buttons link out. Sources: "We built this page from each vendor's official pricing pages…" with no list. House-rule conflict | G |
| T3 Cons honest | Pass | Real drawbacks per tool, e.g. "Standard caps at 1,000 single-event rules.", "Paid editions start at $15,000 a year.", "Azure portal support ends March 31, 2027." Weak: Sentinel "Per-GB prices did not load as text for us." The wrong cons are counted once, see T1 | G |
| T4 Commercial relationships disclosed | Partial | No sponsored or affiliate links (signals: rel=sponsored 0, affiliate-looking URLs none), but no visible statement; disclosure text: none found. Method: "no vendor saw this article before publication." | G, H |
| T5 No overclaims | Pass | Vendor figures attributed: "CrowdStrike claims "150x faster search at petabyte scale", its own figure". Superlatives scoped: "the longest retention we found". Signals' "next-gen" and "ultimate" are product and package names | G |
| T6 Dates honest | Pass | Visible "Updated NOV 15, 2026". Later commits (Nov 30 rewrote opening summaries, Dec 5 filled Integrations lines, Dec 11 to 14 links and meta) did not bump the date, so it is not newer than the last real change. Missing JSON-LD date: see F2 | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | 20 images: 19 vendor logos with empty alt and 1 author photo; no product captures. "We did not install, run or test any of them" | G |
| E2 Method stated | Partial | Date, sources, criteria and the docs-based statement are present ("On November 15, 2026 we reviewed each tool's official product pages, docs and pricing pages."). Missing: how many tools were considered | G |
| E3 Best-for picks backed | Partial | Each label has a reason plus a doc fact, e.g. Google "Its pricing section "Includes one year of security telemetry retention at no additional cost."" No first-hand evidence. Datadog's "per-event pricing" label: see T1 | G |
| E4 Beyond vendor claims | Pass | "Stay with Splunk if" for every tool; limits from docs ("Standard caps at 1,000 single-event rules."); FAQ sorts tools by deployment and price visibility | G |
| E5 Paraphrase test | Pass | "Ties are ordered by data controls, then alphabetically" and "Teams needing UEBA, an AI assistant and federated search from one vendor should stay with Splunk" had no exact match on another site | G |
| E6 Original data or visuals | Partial | The table copies each vendor's own price unit. Small cross-tool views exist (FAQ 4 sorts self-managed against cloud), but no compiled comparison of a shared factor | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best Splunk alternatives for 2026"; 7 reviewed; current year | G |
| H2 Answer near the top | Pass | Signals: first table at 3%; short answer and 3 picks before the first H2 at 12.2% | S |
| H3 No filler before the answer | Pass | A 34-word dek, then the byline and the comparison table | G, O |
| H4 Decide without searching | Pass | Price or pricing model per tool, "Who it's for", "Stay with Splunk if", cons and the table | G |
| H5 Format matches intent | Pass | Ranked list with a comparison table and a switch/stay verdict per tool | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots | G |

### 4. Fit with Google's reviews guidance: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool covered | Partial | Pricing, deployment (FAQ 4 and cons), integrations and detection features on every card. No SSO, RBAC or audit facts for any tool; compliance only for Wazuh Cloud ("Compliant with PCI DSS and SOC2.") | G |
| R2 What sets each apart | Pass | Distinct best-for labels and "Switch if" lines (e.g. "Your endpoints already run Falcon…") | G |
| R3 Comparison with numbers | Partial | The table has only "Pricing & free access"; no deployment, SOAR or retention columns. House-rule conflict | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons per card | G |
| R5 Recent changes | Partial | Some: "Azure portal support ends March 31, 2027", "Charlotte Agentic SOAR", "Falcon Onum". Missing the late-2026 changes found in this run (Datadog price unit, Wazuh configurator, Rapid7 Incident Command packages, Splunk Agentic SOAR in Essentials) | G |
| R6 Links to resources | Pass | Every card has a Visit button to the vendor's product or pricing page (signals: 7 external domains) | G |
| R7 Entries stand alone | Pass | Each card opens with a definition, its rank, a price fact and a limitation | G |
| R8 Ranking explained | Partial | #1 explained ("Datadog's pricing is fully clear, with a public per-event SIEM rate"). #3 to #7 each "covers everything we check for detection and response"; the page says ties go by data controls but not which tools tied, and not why Rapid7 is last | G |

### 5. Coverage of the question and sub-questions: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | Signals: keyword in title, H1, meta, first 100 words; 4 H2s contain it | S |
| Q2 Sub-questions answered | Partial | 7.5 of 12 = 63% (see Sub-questions) | S |
| Q3 Answers easy to find | Pass | Table, labelled fields and 4 question-style FAQ headings | S |
| Q4 Focused | Pass | Every section is about leaving Splunk Enterprise Security | G |
| Q5 Slug describes page | Pass | /splunk-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | Signals: 3,001 main words in raw HTML; table at 3% | S |
| X2 Real `<table>` with header row | Pass | `<table class="ft">` with `<caption><h2>Splunk alternatives compared</h2>` and `<thead>` | S |
| X3 Sections stand alone | Pass | H3s name the tool; signals: no section opens with a pronoun | S |
| X4 Quotable statements | Pass | "Wazuh is an open-source SIEM and XDR platform and a Splunk alternative for lean security teams…"; "Best for …" labels | S |
| X5 Specific facts per tool | Pass | Prices, limits and counts in every card ("700+ parsers and 300+ SOAR integrations"). Missing citations: see T2 | S? |
| X6 Neutral wording | Pass | Signals' "next-gen x7" and "ultimate x4" are the product name Falcon Next-Gen SIEM and Rapid7's Ultimate package | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Zaid Bin Ashraf Updated NOV 15, 2026", linked to /authors/zaid-bin-ashraf/ | G |
| A2 Author page with relevant background | Partial | The page exists. Background: "Application security leader and offensive security researcher… 100+ penetration tests". Security is relevant, but no SIEM, detection or SOC work is stated | G |
| A3 Technical depth | Pass | Correct terms: OCSF, YARA-L, UEBA, federated search, commitment tiers, "index-free" search, DFIR | G |
| A4 Credentials real | Unknown | JSON-LD claims OSCP/OSCP+ and employer "R1 RCM"; LinkedIn not fetched, nothing found to confirm or contradict. Note: research.md (2026-11-15) lists the byline as "TheDevEdit Editorial Team"; commit 298bdbd (2026-12-01) "Credit every page to Zaid Bin Ashraf or Sameer Misger" moved the credit. "[NEEDS HUMAN INPUT: confirm Zaid Bin Ashraf reviewed this page]" | G |
| A5 Topic fits site | Pass | Developer and IT tools site with a security hub (/siem-tools/) | G |

### 8. Writing quality and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | Signals: 1 of 79 over the cap (the 3-sentence author bio) | H |
| W2 Clean wording | Pass | 0 em dashes; banned-word hits are product and package names only | H |
| W3 No errors or sloppiness | Partial | Reasons 01 and 04 start lowercase ("both Enterprise Security editions…", "teams on Azure…"); H2 ends with a period; Wazuh "Integrations" lists capabilities, not integrations; empty `<p></p>` in the compare strip (template) | G |
| W4 No repetition | Pass | Signals: no repeated sentences. Lead-to-field repeats are required by page-structures.md 4.4 | H |
| W5 House structure | Pass | Section order 4.1 to 4.8; 7 tools; labelled fields; method lead 33 words. Small heading drift ("Why teams look for a Splunk alternative") | H |
| W6 No invisible Unicode | Pass | Signals: 0 | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated NOV 15, 2026" | G |
| F2 Matches JSON-LD dateModified | Fail | Signals: "JSON-LD dateModified n/a"; the Article node has only `datePublished` | G |
| F3 Updated within 90 days | Pass | 31 days | S |
| F4 Prices-checked date | Pass | "Prices checked by hand on Nov 15, 2026" | H |
| F5 No stale year | Pass | "2026" is current. It goes stale on 2027-01-01 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Splunk alternatives \| TheDevEdit" (37 chars) | G, O |
| S2 Meta description | Pass | 145 chars with the count, criteria and check date | G |
| S3 Headings | Pass | 1 H1, no skipped levels | G |
| S4 Canonical | Pass | https://thedevedit.com/splunk-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline equals the H1; author matches; FAQPage has the 4 visible questions. Missing dateModified: see F2 | G |
| S6 Images | Pass | 19 decorative logos beside tool names with empty alt; the author photo has alt text | G |
| S7 Internal links | Partial | Links /siem-tools/, /cloud-security-tools/, /endpoint-security-software/ and /microsoft-sentinel-review/, but not the live /microsoft-sentinel-vs-splunk/, /datadog-review/ or /crowdstrike-falcon-review/ (all in content.js) | G |

## Sub-questions
Fan-out in keywords.md was empty. This list comes from one WebSearch for "splunk alternatives", the H2/H3 headings of paloaltonetworks.com/cyberpedia/splunk-competitors-and-alternatives and comparitech.com/net-admin/splunk-alternatives/, and the memory's secondary keywords.

| Sub-question | Source | Answered? | Where |
|---|---|---|---|
| What is the best Splunk alternative? | search | Yes (1) | The short answer |
| Why do teams look for Splunk alternatives? | search (Palo Alto "Reasons to Consider") | Yes (1) | Why teams look for a Splunk alternative |
| Is there an open-source or free alternative to Splunk? | search (Comparitech FAQ; secondary keyword) | Yes (1) | FAQ 1, table |
| Which Splunk alternative is cheaper? | search (secondary keyword) | Partly (0.5) | FAQ 2 lists public prices; no cost comparison |
| How do pricing models differ (ingest, events, retention)? | search (Palo Alto FAQ) | Partly (0.5) | Table units; reason 03 |
| Can I run a Splunk alternative on my own servers? | search (Palo Alto "Deployment Constraints") | Yes (1) | FAQ 4 |
| Which alternative keeps data the longest? | inferred | Yes (1) | FAQ 3 (Rapid7 retention wrong, see T1) |
| How do I migrate detections and rules off Splunk? | search (Palo Alto FAQ) | No (0) | Not covered (fix 8) |
| Which Splunk alternatives include SOAR? | search (Palo Alto "Splunk SOAR Competitors") | Partly (0.5) | Per card, wrong for Datadog and Graylog (fixes 5 and 6) |
| How do I choose a Splunk alternative? | search (Comparitech "Choosing a Splunk Alternative") | Partly (0.5) | Criteria section describes the method, not buyer steps |
| Is Splunk a SIEM or a log platform, and which alternatives cover log management? | search (Palo Alto FAQ; many results are log tools) | No (0) | The page covers SIEM only and doesn't say so for log-search buyers |
| Which alternatives have SOC 2 or other compliance? | inferred | Partly (0.5) | Wazuh Cloud only |

Score: 7.5 of 12 = 63% (Partial). Fixes 5, 6 and 8 together bring it to 9 of 12 = 75% (Pass). Competitors also list Elastic, QRadar, Sumo Logic, LogRhythm, SolarWinds and Palo Alto products; the excluded ones are left out by policy, which is not a gap.

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` and `"Zaid Bin Ashraf" thedevedit` returned nothing about the site or the author. The rater guidelines (3.3.5) treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
