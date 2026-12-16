# Article score: The 7 best ServiceNow alternatives for 2026

Source: servicenow-alternatives/index.html (local copy of https://thedevedit.com/servicenow-alternatives/) · Type: alternatives · Primary query: servicenow alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 59/100 (Needs work)
Capped from 84 by V5 (excluded name: "Kubernetes" in the BMC Helix ITSM cons). Rewording that one bullet lifts the page to about 84 (Good). Every one of the 10 spot-checked claims was correct.
Eligibility: BLOCKED BY CHOICE. The house `noindex` is the only blocker: robots.txt allows every search and AI crawler, the canonical points at the page itself, and all 3,319 words are in the raw HTML. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G,G,G,G/H,G,G | normal | No source links (blocked by a house rule); no disclosure line |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G x6 | normal | No first-hand captures (the house template bans them); the price table mixes agent counts |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,G/O,G,G,G | normal | None |
| 4 | Reviews guidance (alternatives) | 12 | 7.5 | 9.0 | G x8 | normal | Comparison covers price only; order of #2 to #7 not explained |
| 5 | Question coverage | 10 | 10.0 | 10.0 | S,S,S,G,S | normal | Migration and JSM vs ServiceNow only partly answered |
| 6 | AI extractability | 10 | 10.0 | 10.0 | S,S,S,S,S?,S | normal | None (missing links counted under T2) |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G x4 (A4 Unknown) | normal | Author background is appsec, not ITSM |
| 8 | Writing and house style | 6 | 8.3 | 5.0 | H,H,G,H,H,O | normal | "No free tier free plan" six times; 3 paragraphs over the cap |
| 9 | Freshness | 4 | 8.0 | 3.2 | G,G,S,H,G | normal | JSON-LD has no dateModified |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G x7 | normal | No link to the related /help-desk-software/ list |
| | **Total** | 100 | | **83.6 → 84, capped at 59** | | | |

## Vetoes
- **V5 Excluded vendor (H).** BMC Helix ITSM, Cons, third bullet: "On-premises installs need a Kubernetes cluster you plan and run." `excluded-vendors.md` (Appium paragraph) says: "Other OpenJS and Linux Foundation projects (WebdriverIO, Jest, Mocha, Electron, Jenkins, Kubernetes) stay excluded." CNCF and the Linux Foundation are listed, and `lint-draft.mjs` fails "Kubernetes" by name. The runtimes exception covers only runtimes, operating systems, package managers and languages, so it does not cover Kubernetes. The signals script reported "Excluded vendors: none" because Kubernetes is not a table row; my own scan found it. This matches how browserstack-alternatives score-1 treated "Jenkins". My scan of every listed name found no other hits ("Field-level access" and "pin app data" are false matches).
- V1, V2, V3, V4, V6: none apply. There are no testing claims and all 10 spot-checks were Correct. There are no commercial links (rel=sponsored 0, no affiliate URLs), the title count of 7 matches the 7 listings, and the author page exists.

## 3 fastest wins
1. Drop the excluded name from the BMC Helix cons (V5): +0 item pts, lifts the cap by +24.6 (59 → 84) · S · BMC Helix ITSM, Cons, third bullet. This replaces "On-premises installs need a Kubernetes cluster you plan and run."
   Paste-ready: "On-premises installs need a container cluster that you plan and run."
   (The fact is already on the page: "On-premises installs use an automated container deployment of BMC Helix Innovation Suite".)
2. Add `dateModified` to the Article JSON-LD: +0.8 pts · S · `<script type="application/ld+json">`, after `"datePublished": "2026-12-05",`.
   Paste-ready: `"dateModified": "2026-12-05",`
   If fix 1 ships, put the ship date here and use the same date in the visible "Updated" line.
3. Fix the "No free tier free plan" glitch in the switching card and table: +0.5 pts · S · the grey line under the price in 6 places (the ServiceNow card, then the SysAid, TOPdesk, HaloITSM, Ivanti ITSM and BMC Helix ITSM rows).
   Paste-ready: replace each "No free tier free plan" with "No free plan". The two rows that carry a trial keep it: "No free plan (free trial)" for SysAid and "No free plan (30-day trial)" for HaloITSM.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | V5 | Replace "Kubernetes cluster" with "container cluster" (win 1) | BMC Helix ITSM, Cons, bullet 3 | 0 (+24.6 cap lift) | S |
| 2 | F2 | Add `"dateModified"` to the Article JSON-LD (win 2) | JSON-LD | 0.8 | S |
| 3 | W3 | "No free tier free plan" → "No free plan" (win 3) | Switching card and table, 6 places | 0.5 | S |
| 4 | W1 | Bring the two FAQ answers under the cap, keeping the JSON-LD text identical. Open-source FAQ, paste-ready (2 sentences, 39 words): "Yes, GLPI is open source and free to self-host, and Teclib' sells GLPI Network subscriptions in euros, excluding VAT, from a plan for up to 10 technical staff, per its pricing page. The other six picks are commercial products." Cost FAQ: split after "…GLPI's cloud is priced in euros." into two paragraphs. That leaves 1 paragraph over the cap (the author bio), which is a Pass. | FAQs "Is there an open-source ServiceNow alternative?" and "How much do ServiceNow alternatives cost?" | 0.5 | S |
| 5 | S7 | Link the related list page from the "More from TheDevEdit" line. Paste-ready: `More from TheDevEdit: <a href="https://thedevedit.com/it-management/" target="_blank" rel="noopener">IT management</a> · <a href="https://thedevedit.com/help-desk-software/" target="_blank" rel="noopener">Help desk software</a> · <a href="https://thedevedit.com/alternatives/" target="_blank" rel="noopener">All alternatives</a>`. /help-desk-software/ lists 5 of the same 7 tools and already links here. | `<section class="nextb">` | 0.29 | S |
| 6 | E2 | State how many tools were considered before the 7 were picked, for example "On December 5, 2026 we read [NEEDS HUMAN INPUT: number] vendors' official docs, pricing and security pages." The jamf-alternatives page already does this ("nine vendors"). | 7 ServiceNow alternatives, one set of criteria, first sentence | 1.17 | M |
| 7 | E6 | Add one compiled cost line at a single agent count. This raises E6 (originality), not E1. Draft below. | FAQ "How much do ServiceNow alternatives cost?", new second paragraph | 1.17 | M |
| 8 | R1 | Rate every tool on all five criteria. Missing today: a named certification for Jira Service Management, SSO for BMC Helix ITSM, and audit logs for GLPI, TOPdesk, HaloITSM and BMC Helix. [NEEDS SOURCE: Atlassian trust or compliance page; BMC Helix SSO docs; each vendor's audit log docs] | Each tool's Standout features or Pros | 0.75 | M |
| 9 | R5 | Add one dated "what changed" fact per tool. JSM (Data Center sales end, dated), Ivanti (2024.2) and Halo (patch 2.208.71) have one. SysAid, TOPdesk, GLPI and BMC have none or no date. Candidate for TOPdesk: a TOPdesk community post dated August 14, 2026 announces "TOPdesk is ISO 27001 certified" (community.topdesk.com/news-and-announcements-125/topdesk-is-iso-27001-certified-914; seen in a search result on 2026-12-16, so open it before you use it). Candidate for BMC: the product page footer names "HelixOps, Inc." [NEEDS SOURCE: the date of the HelixOps change; SysAid and GLPI changelogs] | Each tool's opening summary, paragraph 2 | 0.75 | M |
| 10 | R8 | Explain the order in words, as page-structures.md 4.6 allows (no weights): one clause per rank on why it sits above the next. [NEEDS SOURCE: the rubric totals; this article has no research.md in the repo] | Each tool's "Why we picked it", or after the criteria rows | 0.75 | M |
| 11 | E3 | Back each "best for" label with first-hand evidence. [NEEDS HUMAN INPUT: only if the author really uses a free tier or trial; never write "we tested"] | Each tool's Why we picked it | 1.17 | L |
| 12 | A2 | Name a writer or reviewer whose real background includes ITSM or service desk work. [NEEDS HUMAN INPUT: only if true] | Byline and About the author | 1.0 | L |

Draft for fix 7 (one paragraph, 33 words; list prices at 30 agents per month, checked 2026-12-16):
"At 30 agents, TOPdesk Essential lists at $1,920 a month and HaloITSM at $2,850, billed annually. [NEEDS SOURCE: Jira Service Management Standard and SysAid Professional list prices at 30 agents]"
- TOPdesk: $64 per agent at 30 agents on topdesk.com/en/pricing/?pv=usd&pa=30, so 30 × $64 = $1,920.
- HaloITSM: the usehalo.com/pricing price table lists USD named licences at $95 per agent for 25 to 49 agents, so 30 × $95 = $2,850.
- Check that Atlassian's $21.50 holds at 30 agents and get SysAid's price at 30 agents (its page shows only a 70-agent example) before you publish.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to the primary source. Today 0 of 34 blocks with numbers carry a link, and attributions like "per the pricing page" or "per Atlassian's sandbox docs" have none. | page-structures.md 0 "Links and sources" (2026-12-11): "No inline links to vendor or docs pages in the content"; the linked `src-list` under Sources is for review pages only | 3.0 |
| T4 | A visible disclosure of commercial relationships, even when there are none | The disclosure line "No sponsored placements or affiliate links on this page." is specified for reviews only (page-structures.md 0, 2026-12-14). On this page the third note in the switching-card strip is an empty `<p></p>`. | 1.5 |
| E1 | The publisher's own captures of each product in use | page-structures.md 4 "Not on the page: … screenshots"; docs-based method | 2.33 |
| R3 | A comparison with numbers across the decision factors (deployment, SSO, compliance, audit logs), not price alone | page-structures.md 4.2: table columns are Rank, Tool and Pricing only; 4 "Not on the page: … a separate comparison-table section" | 0.75 |
| E2 / R8 | Rubric weights behind the ranking | page-structures.md 4.6: "No weights or scoring arithmetic; those stay in research.md". This is scored E2 Partial and R8 Partial; fixes 6 and 10 are the parts the house allows. | see fixes 6 and 10 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, switching card, short answer | 9 | 8 | 6 | 9 | 8.0 | "No free tier free plan" glitch; prices in mixed agent counts |
| Jira Service Management | 9 | 9 | 7 | 9 | 8.5 | No named compliance certification |
| GLPI | 9 | 9 | 7 | 9 | 8.5 | Cloud price given only as "priced in euros" (correct under the USD-only rule, but a buyer must click through) |
| SysAid | 9 | 9 | 7 | 9 | 8.5 | Price is a 70-agent example; no dated change |
| TOPdesk | 9 | 9 | 7 | 9 | 8.5 | No audit log fact; ISO certification not dated |
| HaloITSM | 9 | 9 | 7 | 8 | 8.3 | No audit log fact; "Who it's for" is thin |
| Ivanti ITSM | 8 | 9 | 7 | 9 | 8.3 | No price at all (the vendor gives quotes only) |
| BMC Helix ITSM | 8 | 9 | 6 | 9 | 8.0 | Excluded name in Cons (V5); no SSO fact |
| Why teams look for ServiceNow alternatives | 9 | 8 | 7 | 9 | 8.3 | Fine; all four reasons rest on one ServiceNow page |
| 7 ServiceNow alternatives, one set of criteria | 8 | 8 | 5 | 9 | 7.5 | Number of tools considered not stated; order not explained |
| FAQs about ServiceNow alternatives | 9 | 9 | 7 | 8 | 8.3 | Two answers over the cap |
| Sources | 5 | 7 | 3 | 8 | 5.8 | Names kinds of pages only, no list (house rule) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | JSM Free covers 3 agents; Standard "$21.50 per agent / month"; Premium $55.28 (#1 pick) | "Free forever for 3 agents $0"; "Standard … $21.50 per agent / month"; "Premium … $55.28 per agent / month" | atlassian.com/collections/service/pricing?bundle=jira-service-management | Correct |
| 2 | JSM Standard adds "Audit logs and multi-region data residency"; Enterprise adds "SSO, SCIM, and support for multiple IdP"; Premium has change approvals | Standard block lists "Audit logs and multi-region data residency"; "Get SSO, SCIM, and support for multiple IdP … with Atlassian Guard Standard"; "Change management Configure and automate approval workflows based on change type" | same page | Correct |
| 3 | Atlassian ended Data Center sales to new customers on March 30, 2026; end of life March 28, 2029 | "End of life for impacted Data Center products will take place on March 28, 2029"; March 30, 2026: "Sales of new Data Center subscriptions … will end for new customers" | atlassian.com/licensing/data-center-end-of-life; atlassian.com/blog/announcements/atlassian-ascend (via search results) | Correct |
| 4 | GLPI Public Cloud priced in euros "Excl. tax / month / user"; Private Cloud billed for 25 users minimum; Public Cloud 97% availability; Basic plan up to 10 technical staff | "Excl. tax / month / user … Starting with 1 user"; "minimum billing for 25 users"; "Public Cloud 97% Annual availability rate"; "Up to 10 technical staff" | glpi-project.org/en/pricing/ | Correct |
| 5 | SysAid Professional "$59 agent/month" at 70 agents, billed annually; Enterprise from 20 agents includes one sandbox; sandbox is an add-on on Professional; private AWS instance on Enterprise | "$59 agent/month 70 agents · $4,130/month · $49,560/year, billed annually"; "Custom starting at 20 agents"; "Sandbox environment … Professional + Enterprise + (1 Environment included)"; "Private AWS instance … Professional – Enterprise +" | sysaid.com/pricing | Correct |
| 6 | SysAid lists "SOC 2 Type II · ISO 27001/27017/27018 · MFA & SSO" | "SOC 2 Type II · ISO 27001/27017/27018 · MFA & SSO · SSL · DPA · Multi-Region Data Residency" | sysaid.com/pricing | Correct |
| 7 | TOPdesk Essential $64, Engaged $91, Excellent $128 per agent per month at 30 agents (USD); ISO 27001 certified, annual SOC 2 audits | USD view at 30 agents shows "$64", "$91", "$128"; "SOC2 compliant"; community post: "TOPdesk is ISO 27001 certified" | topdesk.com/en/pricing/?pv=usd&pa=30; community.topdesk.com (search result) | Correct (the default page shows GBP; the ":2022" version is not confirmed) |
| 8 | HaloITSM "$99 per agent, per month (billed annually)" for 10 US agents; "no tiers, editions or add-ons"; onboarding packages required; Enterprise Package a fixed $1M per year; 30-day trial | USD price table: `{ max: 24, named: 99 }`; "Halo has no tiers, editions or add-ons"; "Onboarding packages are required with purchase at a bespoke cost"; "fixed $1M per year"; "free 30-day Halo trial" | usehalo.com/pricing | Correct |
| 9 | Ivanti: PinkVERIFY "14 core ITIL 4 processes"; "SOC 2 and ISO/IEC 27001 compliance"; AI needs 2024.2+ on SaaS and is unavailable for FedRAMP; quote only | "certified by PinkVERIFY as supporting 14 core ITIL 4"; "Ivanti also holds SOC 2 and ISO/IEC 27001 compliance"; "AI capabilities require Ivanti ITSM 2024.2 or later on SaaS deployments. AI capabilities are currently not available for FedRamp"; "Watch the Demo Contact Sales" | ivanti.com/products/itsm | Correct |
| 10 | BMC Helix ITSM is from HelixOps, Inc., priced by quote ("Request Pricing"), with "AI-driven incident clustering". ServiceNow keeps change and problem management in ITSM Advanced and sells by custom quote. | BMC: "© Copyright 2026 HelixOps, Inc."; a "Request Pricing" link and no list prices; "AI-driven incident clustering". ServiceNow: search results for the packages page show "Get Custom Quote" and Change and Problem Management under ITSM Advanced. | helixops.ai/products/bmc-helix-itsm.html (WebFetch); servicenow.com/products/itsm/pricing.html (403 to direct fetch; checked through search results) | Correct |

Totals: 10 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown. They cover the #1 pick and all six others. Not checked: Halo's "six AWS regions", BMC's SOC 2 docs, GLPI's ISO preparation and TOPdesk's seven regions.

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Pass | 10 of 10 Correct (table above). | G |
| T2 Claims sourced | Fail | signals: 34 blocks with numbers, 0 with a link. The 10 external links are Visit buttons. Attributions such as "per Atlassian's residency docs" have no link. A house rule blocks the fix (see the house-rule table). | G |
| T3 Cons honest | Pass | "Change approvals need the Premium plan." "ISO/IEC 27001 certification is still in preparation." "AI capabilities are currently unavailable for FedRAMP." | G |
| T4 Commercial relationships disclosed | Partial | No commercial links (rel=sponsored 0, no affiliate URLs), but signals: "Disclosure text: none found". | G, H |
| T5 No overclaims | Pass | The one "only" claim (GLPI "the only pick here with both a free self-hosted edition and a dedicated private cloud") is supported by the page's own facts: no other pick has a free self-hosted edition. | G |
| T6 Dates honest | Pass | Visible "Updated DEC 5, 2026". The 2026-12-07 commit changed prices (HaloITSM to USD), and the price note says so ("TOPdesk and HaloITSM on Dec 7"). Later commits changed links, logos and meta tags only, and the date was not bumped. The missing dateModified is counted under F2. | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | 20 images, all logos or the author photo. The alternatives template excludes screenshots (see the house-rule table). | G |
| E2 Method stated | Partial | "On December 5, 2026 we read each tool's official docs, pricing and security pages. No tool was installed, run or benchmarked…" plus 5 named criteria. It does not say how many tools were considered before the 7 were picked. | G |
| E3 Best-for picks backed | Partial | Specific doc-based reasons, e.g. TOPdesk SaaS "offers hosting locations in" seven regions; no first-hand evidence. | G |
| E4 Beyond vendor claims | Pass | A "Stay with ServiceNow if" line per tool tied to a ServiceNow package, e.g. "You want process mining on IT workflows, which ServiceNow's ITSM Advanced package lists." Docs limits: "Public Cloud commits to 97% annual availability." | G |
| E5 Paraphrase test | Pass | Exact-phrase searches for "It is the only pick here with both a free self-hosted edition and a dedicated private cloud" and "ServiceNow sells ITSM by custom quote and keeps change and problem management in its Advanced package" found no copies. | G |
| E6 Original data or visuals | Partial | The "Why teams look" reasons map ServiceNow's packages, but the table copies each vendor's own example price at mixed counts ("at 70 agents", "at 30 agents", "at 10 US agents"). There is no compiled cost at one count. | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best ServiceNow alternatives for 2026"; 7 listings; the year is current. | G |
| H2 Answer near the top | Pass | signals: first table (7 picks with best-for lines) at 2.9%. | S |
| H3 No filler before the answer | Pass | A 37-word dek, then the switching card and table. | G, O |
| H4 Decide without searching again | Pass | Every tool has a price, "Who it's for", "Switch if" / "Stay with ServiceNow if" lines, cons and a table row. | G |
| H5 Format matches intent | Pass | Ranked list with a comparison table for "servicenow alternatives". | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots. | G |

### 4. Reviews guidance (alternatives): 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool rated | Partial | Five criteria are named and deployment is covered for all 7. Gaps: no certification named for JSM, no SSO fact for BMC Helix, and audit logs shown for only 3 tools. | G |
| R2 What sets each apart | Pass | "Switch if" lines, e.g. "Regulators require a fixed hosting country or an air-gapped install…" | G |
| R3 Comparison with numbers | Partial | The table has price and free access only. The house template limits columns. | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons per tool. | G |
| R5 How each product changed | Partial | Dated or versioned for JSM ("ended Data Center sales to new customers on March 30, 2026"), Ivanti (2024.2) and Halo ("On-premise 2.208.71 bundled patch released"). Nothing dated for SysAid, TOPdesk, GLPI or BMC. | G |
| R6 Links to resources | Pass | A Visit link per tool, 6 of 7 to pricing pages. | G |
| R7 Entries stand alone | Pass | Each listing has a summary, price, switch/stay lines, pros and cons. | G |
| R8 Ranking explained | Partial | #1 is explained in the short answer ("It covers incident, problem, change and asset work, starts free for 3 agents…"). For #2 to #7 the page says only "ranks #6 of 7 … on our rubric". | G |

### 5. Coverage: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | "Best ServiceNow alternatives"; H2s "The 7 best ServiceNow alternatives, reviewed", "Why teams look for ServiceNow alternatives", "FAQs about ServiceNow alternatives". | S |
| Q2 Sub-questions answered | Pass | 9 of 12 = 75% (table below). | S |
| Q3 Answers easy to find | Pass | Under headings, in labelled fields, the table or the FAQ. | S |
| Q4 Focused | Pass | No off-intent sections. | G |
| Q5 Slug describes page | Pass | /servicenow-alternatives/ | S |

### 6. AI extractability: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | signals: 3,319 main words in raw HTML, 1 script tag. | S |
| X2 Real table with header row | Pass | `<table class="ft">` with `<caption><h2>ServiceNow alternatives compared</h2>` and `<thead>`. | S |
| X3 Sections stand alone | Pass | Headings name the tools; signals: no section opens with a pronoun. | S |
| X4 Quotable statements | Pass | "Jira Service Management is Atlassian's service desk for request, incident, problem, change and asset work…" | S |
| X5 Specific facts per tool | Pass | Prices, agent counts, versions, certifications per tool. The missing links are counted under T2. | S? |
| X6 Neutral wording | Pass | signals: "essential" x4, all of them TOPdesk's plan name. | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Zaid Bin Ashraf Updated DEC 5, 2026" | G |
| A2 Author page with relevant background | Partial | /authors/zaid-bin-ashraf/ exists. Its JSON-LD jobTitle is "Application Security Leader" and its knowsAbout covers appsec, pentesting and AI security, not ITSM. | G |
| A3 Technical depth | Pass | ITIL 4, PinkVERIFY, CMDB, CAB, OIDC, SCIM, FedRAMP, field-level encryption, air-gapped installs. | G |
| A4 Credentials real | Unknown | The bio claims OSCP/OSCP+ and "100+ penetration tests"; no outside source confirms or contradicts this. | G |
| A5 Topic fits the site | Pass | Generic tech site; IT management category. | G |

### 8. Writing and house style: 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Partial | signals: 3 of 79 over the cap (2 FAQ answers and the author bio). | H |
| W2 Clean wording | Pass | 0 em dashes; "essential" is a plan name. | H |
| W3 No errors, not sloppy | Partial | "No free tier free plan" appears six times in the visible switching card and table (e.g. "Custom quote via sales No free tier free plan"). Sibling pages say "Free trial" or "14-day trial". | G |
| W4 No repetition | Pass | signals: no repeated sentences. | H |
| W5 House structure | Pass | Section 4 order: switching card, short answer, quick picks, 7 listings with labelled fields, reasons, criteria rows, FAQ, Sources, CTA. | H |
| W6 No invisible Unicode | Pass | signals: 0. | O |

### 9. Freshness: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 5, 2026" | G |
| F2 Matches JSON-LD dateModified | Fail | JSON-LD has only "datePublished": "2026-12-05"; signals: dateModified n/a. | G |
| F3 Updated within 90 days | Pass | 11 days ago. | S |
| F4 Prices-checked date | Pass | "Prices checked Dec 5, 2026 on each vendor's pricing page (TOPdesk and HaloITSM on Dec 7), in US dollars only…" | H |
| F5 No stale year | Pass | 2026. | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best ServiceNow alternatives \| TheDevEdit" (house format). | G |
| S2 Meta description | Pass | "The 7 best ServiceNow alternatives for 2026, ranked on ITSM features, deployment, entry price… Prices checked Dec 5, 2026." | G |
| S3 Headings | Pass | One H1, no skipped levels. | G |
| S4 Canonical | Pass | https://thedevedit.com/servicenow-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline and author match; 5 FAQ answers match the visible text. The dateModified gap is counted under F2. | G |
| S6 Images | Pass | Logos have empty alt (decorative, next to tool names). | G |
| S7 Internal links | Partial | Links go only to the IT management and alternatives hubs. /help-desk-software/ (5 of the same tools; it links here) and /jira-review/ are not linked. | G |

## Sub-questions
Fan-out was empty in the keyword memory; this list is now stored there. Sources: one WebSearch for "servicenow alternatives", plus the H2 and H3 headings of salesforce.com/compare/servicenow-alternatives/ and monday.com/blog/service/servicenow-alternatives/. Both are vendor pages; Freshservice, ManageEngine, SolarWinds and Zendesk-style picks on them are excluded or off-intent here.

| Sub-question | From | Answered? | Where |
|---|---|---|---|
| What is the best ServiceNow alternative? | search | Yes (1) | Short answer; FAQ |
| Why do teams leave ServiceNow? | search | Yes (1) | Why teams look for ServiceNow alternatives |
| How do I choose a ServiceNow alternative? | search | Partly (0.5) | Criteria rows describe our ranking, not a buyer checklist |
| How much do ServiceNow alternatives cost? | search | Yes (1) | FAQ; table |
| Is there an open-source ServiceNow alternative? | search (secondary) | Yes (1) | FAQ; GLPI |
| What is the cheapest ServiceNow alternative? | inferred (secondary) | Yes (1) | Cost FAQ (from $21.50, JSM free for 3 agents) |
| Which alternatives run on-premises? | inferred | Yes (1) | FAQ |
| Jira Service Management vs ServiceNow? | search | Partly (0.5) | JSM switch/stay lines; no head-to-head |
| Which alternatives have SOC 2 or ISO 27001? | inferred | Partly (0.5) | Per-tool facts; JSM has none named, no summary |
| How do I migrate off ServiceNow? | search | No (0) | Not covered. A docs-based migration FAQ is allowed (jamf-alternatives has one); only "migration steps we did not run" are banned. |
| Which alternatives include AI agents? | search | Partly (0.5) | SysAid, Ivanti and BMC listings; no cross-tool answer |
| Which alternative lets you choose where data is hosted? | inferred | Yes (1) | FAQ |

Score: 9 of 12 = 75% (Pass, at the threshold).

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` and `"Zaid Bin Ashraf" thedevedit` found no third-party mentions. Under rater guidelines 3.3.5, no reputation information for a small site is neutral.
- Rankings and AI citations cannot be measured while the page is `noindex`. Ahrefs was not called (unit cap).
- Context: the top results are mostly vendor-written (Salesforce, monday.com, ClickUp, Atera, InvGate) or directories (Capterra, Gartner). A neutral, dated, docs-sourced list is a gap this page can fill once it is indexed.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
