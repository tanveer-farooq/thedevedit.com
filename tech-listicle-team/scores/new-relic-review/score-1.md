# Article score: New Relic Review 2026: Pricing, Free Tier and Verdict

Source: https://thedevedit.com/new-relic-review/ · Type: review · Primary query: new relic review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 59/100 (Needs work)
Capped from 80 by V2.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed. robots.txt allows every listed crawler, and HTTP 200 with a self canonical.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 6.0 | 10.8 | G | high | One Wrong con (log obfuscation); no inline sources |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | high | Only logos, no captures of use |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | high | Alternatives have no numbers to compare |
| 4 | Reviews guidance (review) | 12 | 6.7 | 8.0 | G | high | No "how it has changed"; no "not for" |
| 5 | Coverage of sub-questions | 10 | 10.0 | 10.0 | S, G | high | None |
| 6 | AI extraction | 10 | 9.2 | 9.2 | S, S? | high | Pricing grid built from divs |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | medium (A4 Unknown) | Bio shows no observability background |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H, G, O | high | 2 paragraphs over the cap (within Pass) |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, S, H | high | None |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | high | None |
| | Total | 100 | | 80.0 (capped 59) | | | |

## Vetoes
- **V2 Wrong buyer fact.** Cons: "Log obfuscation needs the Data Plus option." The pricing page lists the Free plan with "Automatic logs obfuscation" and "Default logs obfuscation (automatically masks known credit-card and Social-Security-number patterns in logs)". Only advanced rules (mask or hash) need Data Plus.
- V5 not triggered: New Relic is an excluded vendor, but `excluded-vendors.md` lists /new-relic-review/ as a review-page exception (user decision 2026-12-06).

## 3 fastest wins
1. Fix the obfuscation con (T1, clears V2): +3.6 pts plus +21 cap lift · S · Pros and cons > Cons, replaces "Log obfuscation needs the Data Plus option."
   Paste-ready: "Advanced log obfuscation rules that mask or hash values need Data Plus; every plan masks card and SSN patterns by default."
   (Source: newrelic.com/pricing, checked 2026-12-11.)
2. Add a dated source list (E2, helps T2): +1.2 pts · S · Sources, replaces "We built this page from each vendor's official pricing pages, checked on the date in the byline."
   Paste-ready: "Checked 2026-12-11 against New Relic's pricing page and its docs on data retention, data centers and compliance. Scores use only these vendor pages."
   Link each named page: https://newrelic.com/pricing, https://docs.newrelic.com/docs/data-apis/manage-data/manage-data-retention/, https://docs.newrelic.com/docs/accounts/accounts-billing/account-setup/choose-your-data-center/, https://docs.newrelic.com/docs/security/security-privacy/compliance/regulatory-audits-new-relic-services/
3. Add "Who it's not for" (R, for and not for): +1.0 pts · S · The review, after the "Who it's for" paragraph.
   Paste-ready: "Not for teams that must self-host their observability stack, or that need more than 5 full users without moving to Pro at $349 per user."

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 | Correct the obfuscation con (wording above) | Cons | 3.6 (+21) | S |
| 2 | E2 | Dated, linked source list | Sources | 1.2 | S |
| 3 | R (for/not for) | Add "Not for" line | The review | 1.0 | S |
| 4 | T2 | Link each claim to its vendor page inline (pricing, retention, data center, compliance, browser monitoring, audit log docs); signals: 0 of 28 number blocks sourced, 0 external links in main text | Throughout | 3.6 | M |
| 5 | R (how it changed) | Add a short "What changed recently" note, e.g. the pricing page says older editions "must convert to the new edition" [NEEDS SOURCE: date and name of the edition change] | After Pricing | 2.0 | M |
| 6 | H4 | Give each alternative one sourced price or free-tier figure [NEEDS SOURCE: Datadog, Grafana Cloud, SigNoz pricing pages] | Alternatives | 1.2 | M |
| 7 | E4 | Add a doc-based limit or trade-off, e.g. full-user cost growth past Standard's 5-user cap, plus who should look elsewhere | Score breakdown or Cons | 1.2 | M |
| 8 | R (comparison) | Same fix as 6 also lifts the comparison item | Alternatives | 1.0 | M |
| 9 | A2 | Author bio states real observability work, only if true [NEEDS HUMAN INPUT: author's monitoring experience] | Author page | 1.0 | L |
| 10 | E3 | First-hand backing for the verdict [NEEDS HUMAN INPUT: real free-tier captures] | The review | 1.2 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Captures of the product in use | page-structures.md 1.4 (images capture the public product page or homepage); docs-based method | 2.3 |
| X2 | Pricing and score grids as a real `<table>` | Template builds grids from divs | 0.8 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 9 | 9 | 4 | 9 | 7.8 | Verdict figures uncited |
| The review | 8 | 8 | 5 | 8 | 7.3 | Quotes have no links; no "not for" |
| Pricing | 9 | 9 | 7 | 9 | 8.5 | Div grid; source named, not linked |
| Pros and cons | 8 | 8 | 3 | 9 | 7.0 | Wrong obfuscation con |
| Score breakdown | 8 | 7 | 5 | 8 | 7.0 | Lowercase fragments ("from 10, minus 1") read as notes |
| Alternatives | 6 | 7 | 2 | 8 | 5.8 | No prices or sources |
| FAQs | 9 | 9 | 6 | 9 | 8.3 | Quotes unlinked |
| Sources | 4 | 6 | 2 | 6 | 4.5 | No URLs or list of pages |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free: 100 GB ingest, one full user | "100 GB data ingest ... One free full platform user" | newrelic.com/pricing | Correct |
| 2 | Standard $10 first user, $99 each additional, max 5 | "$10/first user $99/additional user (maximum of 5)" | newrelic.com/pricing | Correct |
| 3 | Pro $349 annual, $418.80 monthly | "$349/user (for annual commitments) $418.80/user (for monthly pay as you go)" | newrelic.com/pricing | Correct |
| 4 | Ingest $0.40/GB, Data Plus $0.60/GB | "$0.40/GB beyond free 100 GB limit" ... "$0.60/GB beyond free 100 GB limit" | newrelic.com/pricing | Correct |
| 5 | SAML SSO on Standard | Standard: "Limited to 5 full platform users ... SAML single sign-on" | newrelic.com/pricing | Correct |
| 6 | Custom roles on Pro, not Standard | "Free and Standard editions ... don't let you create custom roles or groups" | docs.newrelic.com user-management-concepts | Correct |
| 7 | Holds SOC 2 and ISO 27001 | Lists "ISO 27001 ISO 42001 PCI DSS SOC 1 SOC 2" | docs.newrelic.com regulatory-audits | Correct |
| 8 | US, EU, JP regions; EU storage +$0.05/GB | "the European Union (EU) region, and the Japan (JP) region"; "additional $0.05/GB per month" | docs.newrelic.com choose-your-data-center; pricing | Correct |
| 9 | 30 extra days retention $0.05/GB | "30 days of additional data retention for your organization costs $0.05 per GB ingested per month" | docs.newrelic.com manage-data-retention | Correct |
| 10 | Con: "Log obfuscation needs the Data Plus option" | Free plan: "Automatic logs obfuscation"; advanced rules are a Data Plus feature | newrelic.com/pricing | Wrong |

## Area details
### 1. Trust and accuracy: 6.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Fail | Claim 10 Wrong (plan entitlement), V2 | G |
| T2 | Fail | signals: 28 blocks with numbers, 0 with a citation; external links 0; Sources: "each vendor's official pricing pages" with no URLs | G |
| T3 | Pass | Cons: "Pro costs $349 per full user, annual." "No self-hosted edition." "Standard caps you at 5 full users." (obfuscation con, see T1) | G |
| T4 | N/A | No sponsored or affiliate links, no sponsor slot found | G, H |
| T5 | Pass | "covers every observability signal we check" is scoped to the rubric | G |
| T6 | Pass | Updated 2026-12-07 = JSON-LD dateModified; git commits on and after that date | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Images are 4 logos and an author photo | G |
| E2 | Partial | "How we score: each criterion is rated 1 to 10 from vendor docs and pricing pages, then weighted." No listed sources or check date per source | G |
| E3 | Partial | "Who it's for": reason given, backed by doc facts, no first-hand evidence | G |
| E4 | Partial | "Federated Logs is still in preview, so it isn't credited." No "who should not pick it", no recent changes | G |
| E5 | Pass | Quoted verdict sentence has no match elsewhere | G |
| E6 | Pass | Own weighted scores against a published rubric (Score breakdown) | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "New Relic review 2026", current year | G |
| H2 | Pass | Verdict line before the first H2 (@10.9%) | S |
| H3 | Pass | 81 words before first H2, verdict included | G/O |
| H4 | Partial | Price, limits and "for" are present; alternatives carry no numbers | G |
| H5 | Pass | Verdict, pricing, pros/cons, score | G |
| H6 | Pass | No ads in main content | G |

### 4. Reviews guidance (review): 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Verdict up front | Pass | "New Relic covers every observability signal we check..." | G |
| For and not for | Partial | "Who it's for" only | G |
| Evidence of use | N/A | see E1 | G |
| Pros and cons | Pass | 4 pros, 4 cons | G |
| Pricing with a date | Pass | "Prices as of December 2026 from the pricing page, in USD" | G |
| How it has changed | Fail | Only the Federated Logs preview note | G |
| Comparison with alternatives | Partial | One-line alternatives plus link to /datadog-vs-new-relic/ | G |
| Links to resources | N/A | see T2 | G |

### 5. Coverage: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Title and H1 "New Relic review" | S |
| Q2 | Pass | 10 of 12 (83%) | S |
| Q3 | Pass | Answers under headings and FAQ | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /new-relic-review/ | S |

### 6. AI extraction: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 778 main words in raw HTML | S |
| X2 | Partial | signals: "comparison built from divs, not <table>" | S |
| X3 | Pass | No section opens with a pronoun | S |
| X4 | Pass | "New Relic is a SaaS observability platform for APM, infrastructure, logs..." | S |
| X5 | Pass | Prices, limits and regions stated in each section (citations, see T2) | S? |
| X6 | Pass | signals: hype words none | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Sameer Misger Updated DEC 07, 2026" | G |
| A2 | Partial | /authors/sameer-misger/ exists; bio "Java developer since 2012", no observability work | G |
| A3 | Pass | RUM, NrAuditEvent, distributed tracing, BYOC used correctly | G |
| A4 | Unknown | Employer and role claims not checkable | G |
| A5 | Pass | DevOps tooling review fits the site | G |

### 8. Writing and house style: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 2 of 19 over the cap (FAQ "Is New Relic free?", author bio) | H |
| W2 | Pass | 0 em dashes, no banned words | H |
| W3 | Pass | No errors found | G |
| W4 | Pass | No repeated sentences | H |
| W5 | Pass | Review layout with score breakdown, alternatives, FAQ | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness: 10.0/10
F1 Pass (2026-12-07), F2 Pass (match), F3 Pass (4 days), F4 Pass ("Prices as of December 2026"), F5 Pass.

### 10. On-page SEO: 10.0/10
S1 Pass (53 chars, topic first), S2 Pass, S3 Pass (one H1, no skips), S4 Pass (self canonical), S5 Pass (Article, Person, FAQPage x4 match the visible FAQ), S6 Pass (decorative logos with empty alt), S7 Pass (Datadog review, Grafana review, Datadog vs New Relic).

## Sub-questions
Source: inferred from the primary query and keyword memory Secondary; the SERP is dominated by user-review sites (G2, Capterra, Gartner), whose headings were not usable.
| Sub-question | Answered? | Where |
|---|---|---|
| How much does New Relic cost? | 1 | Pricing, FAQ |
| Is there a free tier and what are its limits? | 1 | Pricing, FAQ |
| Is New Relic worth it? | 1 | Verdict, Score breakdown |
| What are the pros and cons? | 1 | Pros and cons |
| What are the alternatives? | 0.5 | Alternatives (no prices) |
| Does it support SSO and admin controls? | 1 | Pricing, Admin and compliance |
| Is it SOC 2 / ISO 27001 compliant? | 1 | Pros, Admin and compliance |
| Can it be self-hosted? | 0.5 | Cons, Deployment options |
| Does it support OpenTelemetry? | 0.5 | Observability coverage ("native open-standard ingest") |
| Can data stay in the EU? | 1 | FAQ |
| Can retention be extended? | 1 | FAQ |
| How do user types (basic, core, full) work? | 0.5 | FAQ mentions basic and full only |

## Off-page (not scored)
- `"thedevedit" -site:thedevedit.com` returned only lookalike domains. No reputation information for a small site is neutral (rater guidelines 3.3.5).
- Paraphrase test: the verdict sentence returned no match elsewhere.
- Rankings and AI citations cannot be measured while the page is `noindex`.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
