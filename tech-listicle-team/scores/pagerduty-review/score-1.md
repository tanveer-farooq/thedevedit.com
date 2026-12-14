# Article score: PagerDuty Review 2026: Pricing, On-Call and Verdict

Source: https://thedevedit.com/pagerduty-review/ · Type: review · Primary query: pagerduty review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 83/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. The house `noindex` is the only blocker (HTTP 200, canonical self, all crawlers allowed in robots.txt). No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, G, G, G/H, G, G | normal | No source links on the page (0 external links); house rule blocks the fix |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G x6 | normal | No first-hand captures (E1, blocked by design) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, G/O, G, G, G | normal | Alternatives are one-liners with no price or feature comparison |
| 4 | Reviews guidance (review) | 12 | 8.0 | 9.6 | G x5 | normal | No "who it's not for"; recent changes thin |
| 5 | Question coverage | 10 | 10.0 | 10.0 | S, S, S, G, S | normal | None |
| 6 | AI extractability | 10 | 8.3 | 8.3 | S x5, S? | normal | Div grid, not `<table>` (house template) |
| 7 | Expertise and authorship | 8 | 9.0 | 7.2 | G x5 | normal | Bio shows no incident-response or SRE background |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H x5, O | normal | 3 paragraphs over the 2-sentence cap |
| 9 | Freshness | 4 | 10.0 | 4.0 | G, G, S, H, G | normal | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G x7 | normal | None |
| | **Total** | 100 | | **83.1 → 83** | | | |

## Vetoes
None. V5 does not apply: PagerDuty is on the excluded list but has a user-approved review-page exception for /pagerduty-review/ (excluded-vendors.md, 2026-12-06). The alternatives (ilert, xMatters, Grafana Cloud IRM) were not flagged by signals. No testing claims (V1), no affiliate links (V3), title matches the page (V4).

## 3 fastest wins
1. Add a "Who it's not for" line (R, review item 2): +1.2 pts · S · The review > after "Who it's for" paragraph
   Paste-ready: "Not for teams that need self-hosted incident response, since it runs as SaaS only. Small teams wanting alert grouping should budget for the AIOps add-on, which has no published price."
2. Add a visible disclosure line (T4): +1.5 pts · S · directly under the byline line "Sameer Misger Updated DEC 07, 2026 …"
   Paste-ready: "TheDevEdit has no commercial relationship with PagerDuty and earns nothing from links on this page." [NEEDS HUMAN INPUT: confirm this is true; avoid wording banned by the house policy-phrase rule]
3. Make "The review" open without a pronoun (X3): +0.8 pts · S · The review > Why it scores well, replace "Its escalation docs say policies…"
   Paste-ready: "PagerDuty's escalation docs say policies "automate incident assignment and connect services to individual users and/or schedules.""

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T4 | Visible disclosure line (text above) | Under byline | 1.5 | S |
| 2 | R2 (who for/not for) | Add "not for" line (text above) | The review > Who it's for | 1.2 | S |
| 3 | X3 | Replace opening "Its" with "PagerDuty's" | The review, first sentence | 0.8 | S |
| 4 | W1 | Split the 3 over-cap paragraphs: FAQ "Is PagerDuty free?", FAQ "Can PagerDuty keep data in the EU?", author bio | FAQs, Sources | 0.5 | S |
| 5 | R5 (how it changed) | Fix the Jeli sentence and add a dated change line. Paste-ready: "PagerDuty's docs say the Jeli UI reaches end-of-life on December 22, 2026, with post-incident reviews moving into PagerDuty's own Post-Incident Reviews." (support.pagerduty.com/main/docs/postmortems, checked 2026-12-11) | The review > Standout features, last bullet | 1.2 | S |
| 6 | H4 | Give each alternative a starting price and one limit vs PagerDuty | Alternatives | 1.17 | M |
| 7 | E2 | Expand "How we score" with sources used (pricing page, support docs, security page) and check date. Paste-ready: "We scored PagerDuty from its pricing page, support docs and security page, checked December 2026. Scores are docs-based." | Score breakdown, "How we score" line | 1.17 | S |
| 8 | E4 | Add a "skip it if" trade-off sentence tied to Professional add-on costs [NEEDS SOURCE: AIOps add-on price, if PagerDuty publishes one] | Pros and cons | 1.17 | M |
| 9 | E3 | Back "Who it's for" with a cited doc fact (Free: 5 users, 1 schedule, 1 escalation policy; pricing page) | The review > Who it's for | 1.17 (shared with E1 for full Pass) | S |
| 10 | A2 | Author bio: add real incident or on-call background, if true [NEEDS HUMAN INPUT] | Author block / author page | 0.8 | L |

Also (accuracy, no points): the Sources line says "each vendor's official pricing pages", but the page also uses PagerDuty's support docs and security page. Paste-ready: "We built this page from PagerDuty's pricing page, support docs and security page, checked on the date in the byline."

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual claims link to primary sources (pricing, docs, trust center); page has 0 external links | page-structures.md section 0 / checklist line 620: "No inline vendor links, no citation numbers, one Sources sentence" | 3.0 |
| E1 | Publisher's own captures of the product in use | page-structures.md 1.4: review images capture the public product page | 2.33 |
| X2 | Real `<table>` for pricing/score grid | Template builds grids from divs | 0.83 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 9 | 9 | 5 | 9 | 8.0 | Verdict cites no source |
| The review | 8 | 7 | 6 | 8 | 7.3 | Opens with "Its"; no "not for" |
| Pricing | 10 | 9 | 6 | 9 | 8.5 | Pricing page named but not linked |
| Pros and cons | 9 | 8 | 5 | 9 | 7.8 | Facts uncited |
| Score breakdown | 8 | 7 | 5 | 8 | 7.0 | Terse rubric lines, "minus 1 each" hard to parse |
| Alternatives | 6 | 7 | 2 | 8 | 5.8 | No prices or limits |
| FAQs | 10 | 10 | 7 | 9 | 9.0 | Two paragraphs over cap |
| Sources | 4 | 6 | 3 | 7 | 5.0 | No URLs; says "pricing pages" only |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free $0, 5 users, 1 schedule, 1 escalation policy | "Free A single team trying on-call and incident response. $0 … 5 users 1 on-call schedule, 1 escalation policy" | pagerduty.com/pricing/incident-management/ | Correct |
| 2 | Professional $21/user/mo annual; $25 monthly | "Monthly Annually (16% Off) $25 $21 … per user / month" | same | Correct |
| 3 | Starter $2,800/yr, Essential $12,000, Plus $48,000, Ultimate custom | "Starter $2,800 / year Essential $12,000 / year Plus $48,000 / year Ultimate Custom Pricing" | same | Correct |
| 4 | Seats 5 / 25 / 50 / 500 | "5 + 5 bonus … 25 No seat cap 50 No seat cap 500 No seat cap" | same | Correct |
| 5 | Free gets 100 SMS/phone per month | "Free plan accounts receive 100 free global SMS or phone notifications per month." | same | Correct |
| 6 | EU region Frankfurt and Ireland; all plans in any region | "EU - AWS EU Central (Frankfurt) - AWS EU West (Ireland)"; "All pricing plans are available in any service region." | support.pagerduty.com/main/docs/service-regions | Correct |
| 7 | SAML SSO from Professional up | "Single Sign-On is available on the following pricing plans: Professional, Business, Enterprise…" | support.pagerduty.com/main/docs/sso | Correct |
| 8 | SOC 2 and ISO 27001 documented | "completed SOC 2 Type II examinations"; "PagerDuty has achieved ISO 27001 certification." | pagerduty.com/security/ | Correct |
| 9 | "legacy Postmortems reached end of life in 2026" | "As of December 22, 2026, the Jeli UI will reach end-of-life." (future, and names Jeli, not Postmortems) | support.pagerduty.com/main/docs/postmortems | Unsupported (not a buyer fact) |
| 10 | SCIM with Okta, OneLogin, Entra ID | SCIM doc returned an empty shell; docs nav lists Entra, Okta, OneLogin SSO guides | support.pagerduty.com/main/docs/scim | Unknown |

Totals: 8 Correct, 0 Wrong, 0 Outdated, 1 Unsupported, 1 Unknown.

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 8 of 10 Correct; claim 9 Unsupported, not Wrong | G |
| T2 | Fail | signals: external links 0; blocks with numbers 22, sourced 0. Sources: "We built this page from each vendor's official pricing pages" (no URLs). House-rule conflict | G |
| T3 | Pass | Cons: "Add-on prices are not shown"; "Incident response runs as SaaS only" | G |
| T4 | Partial | signals: disclosure text none; but no affiliate or sponsored links, no paid slot | G, H |
| T5 | Pass | "covers every incident response feature we check" is bounded by the stated rubric | G |
| T6 | Pass | Visible 2026-12-07 = JSON-LD; 12-11 commits only moved links and were not date-bumped | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Images are logos and author photo only (signals: 5 images, 4 empty alt). House conflict | G |
| E2 | Partial | "How we score: each criterion is rated 1 to 10 from vendor docs and pricing pages"; sources and check date not itemised | G |
| E3 | Partial | Who it's for: "On-call and SRE teams that need paging, escalation…" reason given, doc-backed elsewhere | G |
| E4 | Partial | Add-on costs and Free limits flagged; no "who should not pick" | G |
| E5 | Pass | Exact-phrase search for "PagerDuty covers every incident response feature we check" found no copies | G |
| E6 | Pass | Own weighted score breakdown against a published rubric (9.4/10) | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "PagerDuty Review 2026: Pricing, On-Call and Verdict" | G |
| H2 | Pass | Verdict line in intro, before first H2 (9.8%) | S |
| H3 | Pass | 74 words before first H2 | G/O |
| H4 | Partial | Alternatives: "ilert On-call scheduling and alerting from a German vendor…" no price or limits | G |
| H5 | Pass | Verdict, score, pricing, pros/cons | G |
| H6 | Pass | Only a "Built a DevOps tool? Send it in." panel at the end | G |

### 4. Reviews guidance (review): 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Verdict up front | Pass | "PagerDuty covers every incident response feature we check… but key add-ons carry no published price." | G |
| Who it's for and not for | Partial | "Who it's for" only | G |
| Evidence of use | N/A | see E1 | G |
| Pros and cons | Pass | 4 pros, 4 cons | G |
| Pricing with a date | Pass | "Prices as of December 2026 from the pricing page" | G |
| How it has changed | Partial | Only the Jeli/Postmortems bullet, and it is Unsupported (claim 9) | G |
| Comparison with alternatives | N/A | see H4 | G |
| Links to resources | N/A | see T2 | G |

### 5. Question coverage: 10/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Title and H1 "PagerDuty review" | S |
| Q2 | Pass | 10.5 of 12 = 88% (see Sub-questions) | S |
| Q3 | Pass | Answers under H2/H3 and FAQ | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /pagerduty-review/ | S |

### 6. AI extractability: 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 786 main words in raw HTML, 1 script tag | S |
| X2 | Partial | signals: "comparison built from divs, not <table>" (house conflict) | S |
| X3 | Partial | signals: The review opens with pronoun ("Its escalation docs…") | S |
| X4 | Pass | "PagerDuty is a SaaS incident management platform for on-call schedules…" | S |
| X5 | Pass | Prices, seats, regions per section; citation gap counted at T2 | S? |
| X6 | Pass | "ultimate x3, essential x1" are plan names | S |

### 7. Expertise and authorship: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Sameer Misger Updated DEC 07, 2026" | G |
| A2 | Partial | /authors/sameer-misger/ exists; bio "Leads application development for omnichannel customer experience systems…" not incident-response | G |
| A3 | Pass | SCIM, SAML 2.0, escalation policies, service regions used correctly | G |
| A4 | Pass | Modest claims ("Java developer since 2012"), nothing contradicts | G |
| A5 | Pass | DevOps review site | G |

### 8. Writing and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Partial | 3 of 19 paragraphs over cap (FAQ x2, bio) | H |
| W2 | Pass | 0 em dashes; flagged words are plan names | H |
| W3 | Pass | No errors found | G |
| W4 | Pass | "5 users" repeats but in different contexts | H |
| W5 | Pass | Review Split layout with labelled fields | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness: 10/10
F1 Pass (Updated DEC 07, 2026, G) · F2 Pass (match, G) · F3 Pass (4 days, S) · F4 Pass ("Prices as of December 2026", H) · F5 Pass (2026 current, G)

### 10. On-page SEO and schema: 10/10
S1 Pass · S2 Pass (148 chars, specific) · S3 Pass (one H1, no skips) · S4 Pass (self canonical) · S5 Pass (Article, Person, FAQPage x4 matches 4 FAQs) · S6 Pass (empty alt on decorative logos) · S7 Pass (4 internal links incl. alternatives page). All G.

## Sub-questions
Source: inferred (search returned review aggregators G2, Capterra, TrustRadius; competitor headings not fetched). Memory Fan-out was empty.
| Sub-question | Answered? | Where |
|---|---|---|
| How much does PagerDuty cost? | Yes | Pricing, FAQ |
| Is PagerDuty free? | Yes | FAQ |
| Who is PagerDuty for? | Yes | Who it's for |
| Does it support SSO and SCIM? | Yes | Pros, FAQ |
| Can it keep data in the EU? | Yes | FAQ |
| PagerDuty pros and cons | Yes | Pros and cons |
| Can it be self-hosted? | Yes | Cons, Score breakdown |
| Is it SOC 2 / ISO 27001 certified? | Yes | Score breakdown |
| Does it have mobile apps? | Yes | Pros |
| What integrations does it have? | Partly | Integrations (no Teams, Jira) |
| What are the best alternatives? | Partly | Alternatives (no comparison) |
| Is alert grouping / AIOps extra? | Partly | Cons (no price) |

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` returned only unrelated similarly named domains. Per rater guidelines 3.3.5, no reputation information for a small site is neutral. Author-name search not run separately.
- Rankings and AI citations cannot be measured while the page is `noindex`.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
