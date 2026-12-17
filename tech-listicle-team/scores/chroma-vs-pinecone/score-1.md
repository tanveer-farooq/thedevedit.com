# Article score: Chroma vs Pinecone 2026

Source: chroma-vs-pinecone/index.html · Type: compare · Primary query: chroma vs pinecone (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 1

## Overall: 59/100 (Needs work)
Capped from 76 by V2 (Chroma Cloud plans described as live; Chroma announced the Cloud wind-down on Oct 23, 2026, before the page's Nov 15 check date).
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 6.0 | 10.8 | G | normal | Chroma Cloud plans are Wrong; no source links |
| 2 | Experience and originality | 14 | 4.0 | 5.6 | G | normal | No first-hand evidence (by design) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | normal | None |
| 4 | Reviews guidance (compare) | 12 | 6.7 | 8.0 | G | normal | No "pick neither"; some bare winners |
| 5 | Coverage | 10 | 9.0 | 9.0 | S, G | normal | Performance, scale, integrations missing |
| 6 | AI extraction | 10 | 8.3 | 8.3 | S, S? | normal | Comparison built from divs |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | normal | Thin technical depth (762 words) |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H, G, O | normal | None |
| 9 | Freshness | 4 | 8.0 | 3.2 | G, S, H | normal | No JSON-LD dateModified |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | normal | None |
| | Total | 100 | | 75.9 → 76, capped 59 | | | |

## Vetoes
- **V2 Wrong buyer fact.** At a glance: "Paid entry Team, $250/month"; FAQ: "Chroma Cloud Starter costs $0 plus usage and includes $5 in free credits." trychroma.com/pricing now shows: "Chroma Cloud is winding down over the next 60 days" (Published October 23, 2026; writes disabled Dec 7, reads disabled Dec 22). The notice predates the Nov 15 check, so these are Wrong, not Outdated.

## 3 fastest wins
1. Replace Chroma Cloud plan facts with the wind-down notice: +3.6 pts + 17 cap lift · S · At a glance, Pricing (Chroma column), Deployment, FAQ "Is Chroma free?", Chroma pros/cons
   Paste-ready (FAQ "Is Chroma free?"): "Yes, Chroma is open source under Apache 2.0. Chroma Cloud is closing: writes stopped on Dec 7, 2026 and reads stop on Dec 22, 2026 (trychroma.com/pricing, checked Dec 17, 2026)."
   Paste-ready (Deployment): "Chroma runs locally or self-hosted under Apache 2.0. Its managed Chroma Cloud is winding down, with reads disabled on Dec 22, 2026."
2. Link the Sources line to the vendor pages: +3.6 pts · S · Sources section, replaces "We built this page from each vendor's official pricing pages and documentation…"
   Paste-ready: "Sources: Chroma pricing and wind-down notice (trychroma.com/pricing), Chroma docs (docs.trychroma.com), Pinecone pricing (pinecone.io/pricing). Checked Dec 17, 2026." (links rel="nofollow" per the 2026-12-11 links rule)
3. Add a "pick neither" line: +2.0 pts · S · after "Choose Pinecone if"
   Paste-ready: "Pick neither if you need managed hosting with an open-source license. Compare more options on our vector databases page."

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1/V2 | Rewrite every Chroma Cloud plan fact (Starter $5 credits, Team $250, Enterprise, "$0.33 per GiB" usage row) to the wind-down status; update the verdict "use Chroma Cloud" | At a glance, Pricing, Deployment, pros/cons, FAQ | 3.6 (+17) | S |
| 2 | T2 | Link primary sources in the Sources line | Sources | 3.6 | S |
| 3 | R6 (pick neither) | Add "when to pick neither" | Who should choose which | 2.0 | S |
| 4 | F2 | Add `dateModified` to Article JSON-LD and bump visible date with the fix | head JSON-LD | 0.8 | S |
| 5 | R3 | Give a reason on bare winners ("Winner Pinecone .") | Embedding, Security, RAG | 1.0 | S |
| 6 | R5 | Pricing at equivalent tier: drop the Chroma Cloud column, compare self-host cost vs Pinecone Builder | Pricing | 1.0 | M |
| 7 | E2 | Add criteria and "docs-based, no hands-on testing" method line | Sources | 1.4 | S |
| 8 | Q2 | Add performance/scale and integrations (LangChain, LlamaIndex) rows from docs `[NEEDS SOURCE]` | Feature by feature | 1.0 | M |
| 9 | E4/E6 | Original compiled data, e.g., dated changelog of plan changes (Builder NEW, Chroma Cloud shutdown) | new H3 | 2.8 | M |
| 10 | E3 | Back each verdict with a cited doc fact | Who should choose which | 1.4 | S |
| 11 | A3 | Deeper technical detail (index types, consistency, limits) `[NEEDS SOURCE]` | Feature by feature | 1.0 | L |
| 12 | E1 | Real signed-in captures `[NEEDS HUMAN INPUT]` | each Overview H3 | 2.8 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| X2 | Real `<table>` comparison | Template builds grids from divs | 0.8 |
| E1 | Captures of the product in use | page-structures.md 1.4 (public page captures) | 2.8 |
| T2 | Inline citations next to each fact | 2026-12-11 links rule: no inline vendor links, one Sources line | partly (fix 2 stays inside the rule) |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 9 | 8 | 4 | 9 | 7.5 | Verdict recommends Chroma Cloud |
| At a glance | 9 | 8 | 3 | 10 | 7.5 | Chroma Cloud rows wrong |
| Overview | 7 | 8 | 6 | 8 | 7.3 | Thin |
| Feature by feature | 8 | 8 | 6 | 9 | 7.8 | Bare winners |
| Pricing | 8 | 8 | 4 | 9 | 7.3 | Chroma column describes a closing service |
| Strengths and weaknesses | 8 | 7 | 3 | 9 | 6.8 | Chroma cons miss the shutdown |
| Who should choose which | 8 | 7 | 3 | 9 | 6.8 | No "neither" |
| FAQs | 9 | 9 | 4 | 9 | 7.8 | "Is Chroma free?" wrong on Cloud |
| Sources | 5 | 7 | 2 | 7 | 5.3 | No links |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Chroma Cloud Starter $0 + $5 credits | "Chroma Cloud is winding down over the next 60 days" (Published Oct 23, 2026) | https://www.trychroma.com/pricing | Wrong |
| 2 | Chroma Team $250/month | same wind-down notice; no plans listed | same | Wrong |
| 3 | "Run it locally, self-host, or use Chroma Cloud" | "Reads disabled" Dec 22, 2026 | same | Wrong |
| 4 | Chroma is Apache 2.0 open source | "Open-source ChromaDB remains available under the Apache 2.0 license" | same | Correct |
| 5 | Pinecone Builder $20/month flat | "Builder NEW For solo developers and small teams… $20 /month flat" | https://www.pinecone.io/pricing/ | Correct |
| 6 | Standard $50/month min | "You'll be charged a minimum of $50/month" | same | Correct |
| 7 | Enterprise $500/month min | "Enterprise has $500" | same | Correct |
| 8 | SAML 2.0 SSO on Standard, SCIM on Enterprise | "SSO (SAML 2.0)… SAML roles SCIM HIPAA Compliance" | same | Correct |
| 9 | BYOC on Enterprise | "Bring-your-own-cloud (BYOC) runs Pinecone in your cloud account and VPC" | same | Correct |
| 10 | Starter up to 2 GB, us-east-1; 5 indexes, 2 users | "Database Storage Up to 2 GB"; "Region Availability us-east-1"; index/user caps not found in raw HTML | same | Correct (2 GB, region); Unknown (5 indexes, 2 users) |

Totals: Correct 7 / Wrong 3 / Outdated 0 / Unsupported 0 / Unknown 1 (part of #10).

## Area details
### 1. Trust and accuracy: 6.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Fail | Claims 1-3 Wrong buyer facts (V2) | G |
| T2 | Fail | signals: external links 0; 14 number blocks, 0 sourced | G |
| T3 | Pass | "Free Starter limited to AWS us-east-1"; "Enterprise needs $500 monthly minimum usage" | G |
| T4 | N/A | No sponsored or affiliate links (signals rel=sponsored 0) | G |
| T5 | Pass | No superlatives; hedged "not listed on pricing page" | G |
| T6 | Pass | Visible Nov 15; later commits were meta/OG only (see F2 for missing dateModified) | G |

### 2. Experience and originality: 4.0/10
| E1 | Fail | Only logo/marketing images (7 empty-alt) | G |
| E2 | Partial | "reviewed from official docs and pricing"; no criteria or tool count | G |
| E3 | Partial | "Choose Chroma if you prototype locally…" doc-backed reason, no first-hand evidence | G |
| E4 | Partial | Some trade-offs (BYOC vs open source) but missed the Chroma Cloud shutdown | G |
| E5 | Unknown | Paraphrase search not run this cycle | G |
| E6 | Partial | Feature grid copies vendor facts | G |

### 3. Helpfulness and intent: 10/10
H1 Pass ("Chroma vs Pinecone 2026"), H2 Pass (verdict at ~10%), H3 Pass (85 words intro), H4 Pass (price, who for, limits; accuracy counted in T1), H5 Pass (winner by use case), H6 Pass (no ad slots).

### 4. Reviews guidance (compare): 6.7/10
Winner by use case up front Pass; criteria side by side Pass; winner per criterion with reason Partial ("Winner Pinecone ." bare in 3 of 6); cons for both Pass; pricing at equivalent tier Partial (Team $250 vs Builder $20 not equivalent); when to pick neither Fail.

### 5. Coverage: 9.0/10
Q1 Pass (title, H1, FAQ H2); Q2 Partial (6.5/11 = 59%); Q3 Pass; Q4 Pass; Q5 Pass.

### 6. AI extraction: 8.3/10
X1 Pass (762 words in raw HTML); X2 Partial (divs); X3 Pass; X4 Pass ("Pinecone is a managed vector database"); X5 Partial (specifics present, citations see T2); X6 Pass (hype words: none).

### 7. Expertise and authorship: 8.8/10
A1 Pass; A2 Pass (/authors/sameer-misger/ exists); A3 Partial (shallow); A4 Unknown (specific employer role not checkable); A5 Pass.

### 8. Writing and house style: 10/10
W1 Pass (1 over cap, author bio); W2 Pass (0 em dashes, no banned words); W3 Pass; W4 Pass; W5 Pass; W6 Pass.

### 9. Freshness: 8.0/10
F1 Pass; F2 Fail (JSON-LD has datePublished 2026-11-14, no dateModified); F3 Pass (32 days); F4 Pass ("Prices checked… on Nov 15, 2026"); F5 Pass.

### 10. On-page SEO and schema: 10/10
S1-S7 Pass (one H1, canonical self, JSON-LD parses, internal links to /pinecone-review/ and /vector-databases/).

## Sub-questions (inferred; no web search run this cycle)
| Sub-question | Answered? | Where |
|---|---|---|
| Chroma vs Pinecone pricing | Yes (Chroma wrong) | Pricing |
| Free tier | Yes | FAQ |
| Self-hosting | Yes | FAQ, Deployment |
| Open source | Yes | At a glance |
| SSO / enterprise security | Yes | Security |
| Hybrid / keyword search | Yes | Search types |
| Which is better | Yes | FAQ |
| Performance and latency | No | |
| Scale limits | No | |
| Integrations (LangChain, LlamaIndex) | No | |
| Alternatives | Partly | vector-databases link |

## Off-page (not scored)
Reputation searches not run this cycle; per rater guidelines 3.3.5, no reputation information for a small site is neutral. Rankings and AI citations cannot be measured while the page is noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
