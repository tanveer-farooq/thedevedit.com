# Article score: The 7 best Datadog alternatives for 2026

Source: datadog-alternatives/index.html · Type: alternatives · Primary query: datadog alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 83/100 (Good)
No veto applies, so the score is not capped.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page. No search engine or AI answer engine can show or cite it until `noindex` is removed. robots.txt allows all 12 crawlers checked, and 3,057 words of main text are in the raw HTML.

Doing all seven S fixes below would take the page to about 87. The two biggest gaps are T2 (no linked sources) and E1 (no first-hand captures). Both are blocked by house rules; see "Needs a house-rule decision".

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, H | normal | T2: 42 blocks with numbers, 0 with a link (house rule bans inline links) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | normal | E1: logos only; screenshots banned on alternatives pages |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | normal | None |
| 4 | Fit with reviews guidance | 12 | 7.5 | 9.0 | G | normal | R5: no tool's recent changes are mentioned |
| 5 | Coverage of sub-questions | 10 | 9.0 | 9.0 | S, G | normal | Q2: self-hosting, migration, OpenTelemetry and Kubernetes not answered clearly |
| 6 | AI extraction | 10 | 10.0 | 10.0 | S, S? | normal | None |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | normal (A4 Unknown) | A2: author background is Java and contact-centre work, not observability |
| 8 | Writing and house style | 6 | 8.3 | 5.0 | H, G, O | normal | W3: two "Why" sentences start lowercase |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | normal | F2: JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G, O | normal | S7: no link to /datadog-review/, /grafana-review/, /apm-tools/ |
| | **Total** | 100 | | **82.6 → 83** | | | |

## Vetoes
None.
- V1: no testing claim. The page says "no tool was installed, run or benchmarked" (dek).
- V2: all 10 spot-checked claims are Correct.
- V3: no sponsored or affiliate links (signals: rel=sponsored 0, affiliate-looking URLs none).
- V4: H1 promises 7 and the page reviews 7.
- V5: none found. Dynatrace, Elastic, New Relic, Sumo Logic and Chronosphere are excluded and correctly absent.
- V6: no evidence of an invented author (A4 is Unknown).

## 3 fastest wins
1. **T4 disclosure line**: +1.5 pts · S · In the "Switching from Datadog" card's bottom strip, the third note is currently empty (it follows "How we rank: we compare observability coverage…"). Put the line there. It uses the wording page-structures.md section 0 already approves for reviews.
   Paste-ready: "No sponsored placements or affiliate links on this page."
   (True per signals: rel=sponsored 0 and no affiliate-looking URLs.)
2. **F2 `dateModified`**: +0.8 pts · S · In the JSON-LD `Article` object, add this right after `"datePublished": "2026-12-05",`. It matches the visible "Updated DEC 5, 2026".
   Paste-ready: `"dateModified": "2026-12-05",`
3. **W3 lowercase sentence starts**: +0.5 pts · S · "Why teams look for Datadog alternatives", reasons 02 and 04. The 2026-12-11 link removal left two sentences starting lowercase. Both facts were re-verified on datadoghq.com/pricing on 2026-12-16.
   Paste-ready (replaces "logs carry a $0.10 per GB ingest charge…"): "Datadog's logs carry a $0.10 per GB ingest charge plus standard indexing at $1.70 "Per million log events, per month"."
   Paste-ready (replaces "the Free tier covers…"): "Datadog's Free tier covers "up to five Basic hosts with 1-day metric retention"."

Next in line, also S: the two Q2 fixes (+1.0 together, fixes 4 and 5 below), W4 (+0.5) and S7 (+0.29).

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T4 | Add "No sponsored placements or affiliate links on this page." | Third note in the Switching-from card's bottom strip | +1.5 | S |
| 2 | F2 | Add `"dateModified": "2026-12-05"` | JSON-LD Article, after datePublished | +0.8 | S |
| 3 | R5 | Say how each tool changed recently. One verified example for SigNoz, to add as a second sentence in its Pricing field: "The pricing page lists $199 as the previous Teams entry price." (signoz.io/pricing, checked 2026-12-16: "starts from $199 (previous price) $49 /month"). For the other six: `[NEEDS SOURCE: changelog or pricing change in the last 12 months for Grafana Cloud, Middleware, Better Stack, Honeycomb, groundcover, Splunk Observability Cloud]` | Each tool's Pricing field or Cons | +1.5 | M |
| 4 | Q2 (1 of 2 fixes needed for Q2) | Add a 5th FAQ, also added to the JSON-LD FAQPage. Q: "Which Datadog alternatives can I self-host?" A: "Grafana, SigNoz, Middleware, Honeycomb and groundcover all document a self-managed or on-premises option. SigNoz's Community edition is free to self-host, and groundcover's On Premise plan costs $50 per host a month." (Facts come from the page's own entries; the groundcover $50 was verified on groundcover.com/pricing, 2026-12-16.) | FAQ, after "Are Datadog alternatives cheaper?" | +0.5 | S |
| 5 | Q2 (2 of 2) | Add a bullet to SigNoz's Standout features: "Datadog migration: the pricing page offers an automated tool to "Migrate your Datadog dashboards in minutes"." (signoz.io/pricing, 2026-12-16) | SigNoz, Standout features | +0.5 | S |
| 6 | W3 | Capitalise the two "Why" sentences (paste-ready text in the fastest wins) | Why section, reasons 02 and 04 | +0.5 | S |
| 7 | W4 | Grafana's "Why we picked it" repeats the short answer's coverage list. Replace its first sentence with: "On the admin side, Grafana Cloud offers SSO, RBAC and audit logs." | Grafana Cloud, Why we picked it, sentence 1 | +0.5 | S |
| 8 | E2 | State how many tools were considered and how they were found. Replace the method lead with: "On December 5, 2026 we read the docs, pricing and security pages of [NEEDS HUMAN INPUT: number of candidate tools] tools and kept 7. No tool was installed, run or benchmarked, and no vendor saw this page first." (32 words; the cap is 35.) research.md was deleted after publish, so only the author knows the count. | "7 Datadog alternatives, one set of criteria", lead paragraph | +1.17 | M |
| 9 | E6 | Add one cost comparison on the same unit (original compiled data). This raises E6, not E1. Replace the "Are Datadog alternatives cheaper?" answer with two paragraphs. P1: "Not by default, because each vendor bills on a different unit: Datadog, groundcover and Splunk per host, and Grafana Cloud, SigNoz, Middleware and Better Stack mostly per GB or per series." P2: "At 20 hosts, infrastructure monitoring lists at $300 a month on Datadog Infrastructure Pro (billed annually) and Splunk Infrastructure Monitoring, and $600 on groundcover Pro." (Prices verified 2026-12-16 on datadoghq.com/pricing, splunk.com pricing, groundcover.com/pricing; 58 words.) Update the JSON-LD FAQ text to match. | FAQ answer 3 | +1.17 | M |
| 10 | R1 | Rate every tool on every decision factor. Gaps: no certification stated for Middleware; no deployment options stated for Splunk Observability Cloud; Splunk's "Integrations" field lists only SSO identity providers. `[NEEDS SOURCE: Middleware SOC 2/ISO status; Splunk Observability Cloud deployment options; Splunk data integrations]` | Middleware Pros; Splunk Why we picked it and Integrations | +0.75 | M |
| 11 | S7 | Change the footer "More from TheDevEdit: Splunk alternatives · SIEM tools" to "Datadog review · APM tools · Log management tools · Splunk alternatives". Point Grafana's quick-pick "Review →" at /grafana-review/. Both changes follow page-structures section 0 ("Link to the tool's review where one is live"). Drop `target="_blank"` on internal links (O). | Footer line; Grafana quick pick | +0.29 | S |
| 12 | A2 | Add real observability or monitoring background to the author bio, where it is true. Or name a reviewer who has it. `[NEEDS HUMAN INPUT: author's real hands-on work with monitoring tools]` | authors/sameer-misger/ (site file; the author decides) | +1.0 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims linked to primary sources (Google reviews guidance: "links to useful resources"; content.md section 13: "Link the claim itself to its source"). Today 0 of 42 numeric blocks carry a link. | page-structures.md section 0, "Links and sources" (2026-12-11): no inline vendor links. Only review pages get a `src-list` (2026-12-14). Option: extend the review `src-list` (one nofollow link per official page) to alternatives pages. That alone would likely lift T2 to Partial. | 3.0 |
| E1 | The publisher's own captures of each product in use | page-structures.md section 4: "Not on the page: … screenshots", and the docs-based method | 2.33 |
| E3 (to Pass) | Each "best for" backed by first-hand evidence | Same as E1: docs-based method, no screenshots on alternatives pages | 1.17 |
| R3 | A numeric comparison across the decision factors (deployment, SSO, compliance, retention), not price alone | page-structures.md 4.2: table columns are Rank, Tool and Pricing, "No other columns"; section 4: no "separate comparison-table section" | 0.75 |
| Q2 (sub-questions) | Answer "OpenTelemetry-native Datadog alternative" and "Datadog alternative for Kubernetes", both common in ranking pages (signoz.io headings: "OpenTelemetry Native") | excluded-vendors.md: CNCF is excluded and Kubernetes is named as excluded. The page already writes around it ("vendor-neutral protocol"). Ask whether OpenTelemetry and Kubernetes may be named as plain technical facts, like the runtimes exception. | 0 (Q2 can pass without them), but readers expect both |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching-from card, short answer | 9 | 8 | 5 | 9 | 7.75 | Prices are dated but unlinked; third strip note is empty |
| Grafana Cloud | 9 | 9 | 6 | 8 | 8.0 | Why we picked it repeats the short answer |
| SigNoz | 9 | 9 | 6 | 9 | 8.25 | No mention of the $199 to $49 Teams price cut |
| Middleware | 9 | 9 | 6 | 9 | 8.25 | No compliance certification stated |
| Better Stack | 9 | 9 | 7 | 9 | 8.5 | In-VPC clusters vs self-hosting left unclear |
| Honeycomb | 9 | 9 | 6 | 9 | 8.25 | "One of four tools here" depends on the other entries |
| groundcover | 9 | 9 | 7 | 8 | 8.25 | "Synthetic checks run from your installed backend" is a weak con |
| Splunk Observability Cloud | 8 | 9 | 6 | 8 | 7.75 | Integrations field lists only SSO providers; why it is #7 is not said |
| Why teams look for Datadog alternatives | 9 | 7 | 7 | 9 | 8.0 | Two sentences start lowercase after link removal |
| 7 Datadog alternatives, one set of criteria | 9 | 9 | 5 | 9 | 8.0 | No count of tools considered |
| FAQs about Datadog alternatives | 9 | 9 | 5 | 9 | 8.0 | No self-hosting question |
| Sources | 6 | 6 | 2 | 8 | 5.5 | Names kinds of pages only; no list |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Grafana Cloud: Pro $19/mo platform fee plus usage; Free 10k series, 50 GB logs, 50 GB traces, 14 days; Enterprise needs a $25,000 yearly commit and adds BYOC | "From $19 / month + usage" · "Limited to 50 GB ingested per month 14 day retention" · "Starts at $25,000 / year spend commit" · "Bring Your Own Cloud" | https://grafana.com/pricing/ | Correct |
| 2 | SigNoz Teams from $49/mo including $49 of usage; traces and logs $0.30/GB, 15-day retention; metrics $0.10 per million samples | "$49/month, including $49 of usage Logs $0.30 /GB ingested 15 days retention" · "Metrics $0.10 /mn samples" | https://signoz.io/pricing/ | Correct |
| 3 | SigNoz Enterprise starts at $4,000 a month; Teams and Enterprise list SOC 2 Type II and HIPAA | "Custom starts at $4000/month" · "SOC2 Type II & HIPAA Compliant" | https://signoz.io/pricing/ | Correct |
| 4 | Middleware $0.3/GB; Free Forever 100 GB, 1k RUM sessions, 20k synthetic checks, 14 days; browser runs $10 per 1K | "Up to 100GB Data Up to 1k RUM Sessions Up to 20k Synthetic Checks" · "$0.3 GB of metrics, logs, traces" · "$10 per 1K Browser Test Runs" | https://middleware.io/pricing/ | Correct |
| 5 | Better Stack logs $0.15/GB (US) plus $0.08/GB a month retained; Free 3 GB logs, 3 GB traces, 10 monitors | "Ingestion $0.15 per GB" · "Retention $0.08 per GB per month" · "10 monitors & heartbeats" · "3 GB logs retained for 3 days" | https://betterstack.com/pricing | Correct |
| 6 | Better Stack audit logs $208/mo billed annually; Okta and Azure sign-in $5 per user monthly | "Single Sign-On with Okta $5 per user per month" · "Audit logs $250 per month $208 per month" | https://betterstack.com/pricing | Correct |
| 7 | Honeycomb Pro from $150/mo for 50M events; Free 20M events and 100M metrics data points | "Starting at $150 / 50M events" · "Free: Up to 20M events and 100M time series data points" | https://www.honeycomb.io/pricing | Correct |
| 8 | groundcover Free 12-hour retention; Pro $30, Enterprise $35, On Premise $50 per host; SOC 2 Type 2 and ISO/IEC 27001:2022 | "12 hour data retention" · "$30 Per host, per month" · "$35" · "$50 Per host, per month … Full On-Prem" · trust center lists "SOC 2 Type 2", "ISO/IEC 27001:2022" | https://www.groundcover.com/pricing · https://trust.groundcover.com/ | Correct |
| 9 | Splunk Infra $15/host; APM $40/host; Essentials $95, Premier $150; Free up to 15 hosts; editions start at 30 hosts | "Infrastructure Monitoring $15" · "$40 /host/month" · "Essentials is $95/host and Premier is $150/host. Editions start at 30 hosts." · "Full platform for up to 15 hosts." | https://www.splunk.com/en_us/products/pricing.html | Correct |
| 10 | Datadog: Infra Pro $15 annual or $18 on-demand; APM $31; log ingest $0.10/GB plus $1.70 per million indexed; Free 5 Basic hosts, 1-day retention | "Pro Starting At $15 … Billed annually or $18 on-demand" · "APM Starting At $31" · "$1.70 Per million log events, per month" · "up to five Basic hosts with 1-day metric retention" | https://www.datadoghq.com/pricing/ | Correct |

Totals: Correct 10 · Wrong 0 · Outdated 0 · Unsupported 0 · Unknown 0. Fetched copies are in tech-listicle-team/cache/scores/datadog-alternatives/vendor/.

## Area details

### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 | Pass | 10 of 10 spot-checks Correct, including the #1 pick and six others plus Datadog | G |
| T2 | Fail | Signals: "Blocks with numbers: 42, with a citation or link in the same block: 0"; external links are only the Visit buttons. Text names sources ("per the pricing page"). Blocked by house rule (see table). | G |
| T3 | Pass | Real drawbacks, e.g. Grafana "BYOC sits on Enterprise, with a yearly commit."; Better Stack "Audit logs cost $208 a month billed annually." | G |
| T4 | Partial | No commercial links found (rel=sponsored 0, no affiliate URLs), but no visible statement saying so. The third strip note is empty. | G, H |
| T5 | Pass | Superlatives are qualified: "Grafana Cloud is the best Datadog alternative on our rubric." | G |
| T6 | Pass | Visible "Updated DEC 5, 2026"; the real content landed 2026-12-06 (b2c0494), and 2026-12-11/14 were link and meta edits. The date is not bumped. The missing dateModified is scored under F2. | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| E1 | Fail | 20 images: 19 vendor logos with empty alt, plus the author avatar. No captures of use. Blocked by house rule. | G |
| E2 | Partial | "On December 5, 2026 we read each tool's official docs, pricing and security pages. We did not install, run or benchmark any tool…" Five criteria listed. Missing: the number of tools considered and how they were found. | G |
| E3 | Partial | Each pick has a cited doc fact, e.g. SigNoz "BYOC 'managed by SigNoz in your cloud account'". No first-hand evidence. | G |
| E4 | Pass | "Stay with Datadog if" lines for every tool. Price contrasts: "APM costs $40 per host a month, against Datadog's $31 billed annually." Limits from docs. Recent changes are counted under R5. | G |
| E5 | Pass | Exact-phrase searches for "We limited the list to tools that monitor any cloud and on-premises hosts from one product" and "Grafana Cloud is the best Datadog alternative on our rubric" found no other site. | G |
| E6 | Partial | The comparison table copies each vendor's price and free tier into one grid. There is no cost on a common unit. | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| H1 | Pass | H1 "The 7 best Datadog alternatives for 2026" matches the 7 entries; 2026 is current | G |
| H2 | Pass | The table with "Best for" labels starts at 2.9% of the text | S |
| H3 | Pass | The dek states the method in 2 sentences, then the table | G, O |
| H4 | Pass | Price, free tier, Switch if / Stay with, cons and a comparison table for every tool | G |
| H5 | Pass | A ranked list with a comparison and a "when to stay" line fits "alternatives" intent | G |
| H6 | Pass | No ad or sponsor slots | G |

### 4. Fit with Google's reviews guidance (tools/alternatives set): 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| R1 | Partial | Criteria are listed in the method section, but not every tool is rated on every factor (no certification for Middleware; Splunk deployment not stated) | G |
| R2 | Pass | Distinct best-for labels and Standout features, e.g. groundcover "BYOC backend" | G |
| R3 | Partial | The numeric comparison covers price and free tier only (house rule, see table) | G |
| R4 | Pass | Pros and Cons for all 7 | G |
| R5 | Fail | No version, changelog or plan change for any tool. SigNoz's own page shows a "$199 (previous price)". | G |
| R6 | Pass | Each tool has a Visit button to its pricing page (`rel="nofollow noopener"`) | G |
| R7 | Pass | Each listing opens with what it is, its rank, a dated price and a limit | G |
| R8 | Pass | "Grafana Cloud is the best Datadog alternative on our rubric. It covers metrics, logs, traces, real user and synthetic monitoring…" with three deployment routes | G |

### 5. Coverage of the question and sub-questions: 9.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| Q1 | Pass | Keyword in title, H1, meta and 4 H2s (signals) | S |
| Q2 | Partial | 7.5 of 11 = 68% (table below) | S |
| Q3 | Pass | Answers sit under labelled H4 fields, the table or the FAQ | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /datadog-alternatives/ describes the page | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| X1 | Pass | 3,057 main words in raw HTML; one script tag | S |
| X2 | Pass | A real `<table>` with `<thead>` and caption H2 "Datadog alternatives compared" | S |
| X3 | Pass | Headings name the tool; signals show no pronoun openings | S |
| X4 | Pass | "Honeycomb is an observability platform built around querying events and distributed traces…" | S |
| X5 | Pass | Dated prices, limits and retention in every entry. The missing links are counted under T2 (see T2). | S? |
| X6 | Pass | Signals: no hype or AI-tell words | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| A1 | Pass | "Sameer Misger Updated DEC 5, 2026" under the dek | G |
| A2 | Partial | /authors/sameer-misger/ exists. The background is "Application Development Team Lead"; knowsAbout lists Genesys, Java and contact-centre routing, with nothing on observability. | G |
| A3 | Pass | Correct terms used precisely: BYOC, RBAC, SAML, per-series billing, span tags, VRL | G |
| A4 | Unknown | The bio names an employer (IST Networks) and certifications; LinkedIn was not fetched, and a search found nothing either way | G |
| A5 | Pass | DevOps tooling fits a developer-tools site | G |

### 8. Writing quality and house style: 8.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| W1 | Pass | 2 of 78 paragraphs over the cap (a 47-word Grafana block; the 3-sentence author bio) | H |
| W2 | Pass | 0 em dashes and no content.md section 5 words (signals) | H |
| W3 | Partial | Lowercase sentence starts: "logs carry a $0.10 per GB ingest charge…", "the Free tier covers…" (Why section) | G |
| W4 | Partial | Grafana's "Why we picked it" repeats the short answer: "covers metrics, logs, traces, real user and synthetic monitoring" | H |
| W5 | Pass | Switch layout per page-structures 4; 7 tools; labelled fields | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| F1 | Pass | "Updated DEC 5, 2026" | G |
| F2 | Fail | JSON-LD Article has `datePublished` only and no `dateModified` | G |
| F3 | Pass | 11 days since update | S |
| F4 | Pass | "Prices checked by hand on Dec 5, 2026" | H |
| F5 | Pass | "for 2026" is current. Note: it goes stale on 2027-01-01, 16 days from now. | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| S1 | Pass | "Best Datadog alternatives \| TheDevEdit" (38 chars) | G, O |
| S2 | Pass | A specific 153-character meta description with count, criteria and check date | G |
| S3 | Pass | One H1, no skipped levels | G |
| S4 | Pass | The canonical points at the page itself | G |
| S5 | Pass | Parses; headline, author and 4 FAQ answers match the page. The missing dateModified is counted under F2. | G |
| S6 | Pass | Logos are decorative with empty alt; the author photo has alt text | G |
| S7 | Partial | Only 2 internal content links (splunk-alternatives, siem-tools). Live /datadog-review/, /grafana-review/, /apm-tools/ and /log-management-tools/ are not linked. | G |

## Sub-questions
The memory had no fan-out list. These come from one WebSearch for "datadog alternatives" plus the H2/H3 headings of posthog.com/compare/best-datadog-alternatives and signoz.io/blog/datadog-alternatives ("search"), and inference.

| Sub-question | Answered? | Where |
|---|---|---|
| What is the best Datadog alternative? (search) | 1 | The short answer |
| Is there an open-source Datadog alternative? (search) | 1 | FAQ 1 |
| Are Datadog alternatives cheaper? (search) | 1 | FAQ 3 |
| Which Datadog alternatives can be self-hosted? (search) | 0.5 | Scattered across entries; no heading |
| Which keep telemetry in my own cloud account? (inferred) | 1 | FAQ 2 |
| Why do teams leave Datadog? (search) | 1 | "Why teams look for Datadog alternatives" |
| Which have a free tier? (search) | 1 | Comparison table |
| Which are OpenTelemetry-native? (search) | 0.5 | Only as "vendor-neutral protocol"; never named (house exclusion of CNCF) |
| Which suit enterprise needs (SSO, SOC 2, audit logs)? (search) | 0.5 | In each entry's Pros/Cons; no summary |
| Which work best for Kubernetes? (inferred) | 0 | Not answered (Kubernetes is an excluded name) |
| How do I migrate off Datadog? (inferred) | 0 | Not answered |

Score: 7.5 / 11 = 68% (Partial). Fixes 4 and 5 bring it to 8.5 / 11 = 77% (Pass).

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` and `"Sameer Misger" TheDevEdit` returned nothing about the site or author. Under rater guidelines 3.3.5, no reputation information for a small site is neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called (workspace unit cap).
- Context from the search: ranking pages lead with New Relic, Dynatrace and Elastic. All three are excluded vendors, so their absence here is by house rule, not a defect.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
