# Article score: LangChain review 2026: LangGraph, LangSmith and pricing

Source: langchain-review/index.html (local copy of https://thedevedit.com/langchain-review/) · Type: review · Primary query: langchain review (given) · Scored: 2026-12-14 · Rubric v1 · Cycle 2

## Overall: 85/100 (Strong)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until the house `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 10.0 | 18.0 | G, H | normal | SOC 2/HIPAA claim not re-verifiable (trust center renders by JS) |
| 2 | Experience and originality | 14 | 6.7 | 9.3 | G | normal | No captures of the product in use (E1, house conflict) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | normal | Alternatives have no price or licence (H4) |
| 4 | Reviews guidance (review set) | 12 | 6.9 | 8.3 | G | normal | No "how it changed" (versions, plan changes) |
| 5 | Coverage | 10 | 9.0 | 9.0 | S, G | normal | Stability and overhead questions unanswered (Q2) |
| 6 | AI extractability | 10 | 8.3 | 8.3 | S, S? | normal | Pricing grid from divs (X2); no in-block citations (X5) |
| 7 | Expertise and authorship | 8 | 7.5 | 6.0 | G | normal (A4 Unknown) | Author background is contact-centre Java |
| 8 | Writing and house style | 6 | 10.0 | 6.0 | H, G, O | normal | None |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, S, H | normal | None |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | normal | Internal links only to the hub and author (S7) |
| | **Total** | 100 | | **85.4 -> 85** | | | |

## Vetoes
None. Signals: "Testing claims: none", "Excluded vendors: none", affiliate URLs none; no spot-checked buyer fact is Wrong; title year current; author page exists.

## 3 fastest wins
Only one S fix remains with points; the other two remaining fixes are M.
1. S7: link the alternatives to live TheDevEdit reviews where they exist: +0.29 pts · S · Alternatives, each "See Agentic AI platforms." line. Paste-ready: "See our [NEEDS SOURCE: live review URL for CrewAI / OpenAI Agents SDK / Bedrock AgentCore, if any]."
2. R "how it changed" + E4: +1.5 (+0.6) pts · M · new line after the pricing FAQ sentence in LangChain pricing. Paste-ready: "[NEEDS SOURCE: LangChain or LangGraph release with version and date from the changelog]."
3. H4 + R comparison: one price/licence line per alternative: +1.17 +0.75 pts · M · Alternatives. Paste-ready (CrewAI): "CrewAI is an open-source framework for role-based agent crews. [NEEDS SOURCE: CrewAI licence and paid plan price]."

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | R how it changed (+E4) | Dated "what changed recently" line from the LangChain changelog | LangChain pricing or verdict | 1.5 (+0.58) | M |
| 2 | H4 (+R comparison) | Price and licence per alternative | Alternatives | 1.17 (+0.75) | M |
| 3 | Q2 | FAQ on stability/breaking changes and on abstraction overhead [NEEDS SOURCE: versioning/release policy] | FAQs | 1.0 | M |
| 4 | S7 | Links to related live reviews | Alternatives | 0.29 | S |
| 5 | A3 | One more concrete docs limit in Cons (e.g. the 14-day base trace retention already in Pricing) | Cons | 0.5 | S |
| 6 | T1 follow-up | Re-verify "SOC 2 Type II, HIPAA and GDPR" on trust.langchain.com in a browser [NEEDS HUMAN INPUT] | Pros, Score breakdown | 0 (risk) | S |
| 7 | E1, E3, R evidence of use, A2 | See Honest ways to raise Experience [NEEDS HUMAN INPUT] | throughout | 2.33 + 1.17 + 1.5 + 0.5 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Publisher's own captures of LangSmith/LangGraph in use | page-structures.md 1.4; docs-based method | 2.33 |
| X2 | Pricing as a real `<table>` with a header row | Review template builds pricing and score grids from divs | 0.83 |
| X5 | Citation in the same block as each number | House sourcing method (2026-12-14): Sources sentence + `src-list`, no inline vendor links | 0.83 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 9 | 8 | 7 | 9 | 8.3 | Verdict line could name the pricing caveat |
| The review | 8 | 8 | 7 | 9 | 8.0 | "many different provider integrations" is vague |
| Pricing | 9 | 9 | 8 | 9 | 8.8 | Div grid |
| Pros and cons | 8 | 7 | 6 | 9 | 7.5 | Bullets carry no source names |
| Score breakdown | 8 | 8 | 8 | 8 | 8.0 | Scores not tied to evidence per criterion |
| Alternatives | 6 | 7 | 4 | 8 | 6.3 | No price, licence or reason to pick |
| FAQs | 9 | 9 | 8 | 9 | 8.8 | None notable |
| Sources | 7 | 7 | 9 | 8 | 7.8 | Fine under house method |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Developer $0, 1 seat, 5k base traces/mo | "Up to 5k base traces / mo, then pay-as-you-go ... 1 seat" | https://www.langchain.com/pricing | Correct |
| 2 | Plus $39 / seat per month | "$39 / seat per month" | same | Correct |
| 3 | Plus 10k base traces, Agent Server access | "Up to 10k base traces / mo ... Access to Agent Server, Eng[ine]" | same | Correct |
| 4 | Enterprise: self-hosted/hybrid, custom SSO, ABAC, RBAC, SLA | "Self-hosted and hybrid deployment options Custom SSO, ABAC, and RBAC Support SLA" | same | Correct |
| 5 | Base traces 14 days, extended 180 days at extra cost | "Base traces have a shorter retention period of 14 days. Extended traces ... 180 days ... for an additional fee" | same (FAQ) | Correct |
| 6 | Self-hosted and BYOC only on Enterprise | "Self-hosted and BYOC are available on the Enterprise plan" | https://docs.langchain.com/langsmith/platform-setup | Correct |
| 7 | LangGraph does not require LangChain | "does not require LangChain" | https://docs.langchain.com/oss/python/langgraph/overview | Correct |
| 8 | Agents can call tools on MCP servers | "Add tools with a remote MCP server" | https://www.langchain.com/pricing | Correct |
| 9 | SOC 2 Type II, HIPAA, GDPR | trust center renders by JavaScript; no text in raw HTML | https://trust.langchain.com | Unknown |
| 10 | SAML or OIDC SSO, US or EU residency | Verified in cycle 1; not re-fetched | https://docs.langchain.com/langsmith/enterprise | Correct (cycle 1) |

## Area details
### 1. Trust and accuracy: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 9 Correct, 1 Unknown, 0 Wrong | G |
| T2 | Pass | Sources: "We built this review from LangChain's official pricing pages, documentation and trust center" + 6 nofollow links; claims name their source ("The platform setup docs say") | G, H |
| T3 | Pass | Cons: "Self-hosting and BYOC need the Enterprise plan." | G |
| T4 | Pass | "No sponsored placements or affiliate links on this page." (house disclosure) | G, H |
| T5 | Pass | No superlatives | G |
| T6 | Pass | Updated 2026-12-14 = JSON-LD; git diff shows real changes (Sources, FAQ, method, retention line) | G |

### 2. Experience and originality: 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Only logos and author photo | G |
| E2 | Pass | "rated 0 to 10 from LangChain's pricing page, product docs and trust center listed in Sources, checked on 2026-12-14. Scores are docs-based" | G |
| E3 | Partial | Verdict backed by doc quotes, no first-hand evidence | G |
| E4 | Partial | "Teams that want a no-code builder should look elsewhere." No recent changes | G |
| E5 | Pass | Carried from cycle 1 (paraphrase test clean); not re-run | G |
| E6 | Pass | Own weighted score breakdown | G |

### 3. Helpfulness and intent: 9.2/10
H1 Pass ("LangChain review 2026"), H2 Pass (verdict at ~8%), H3 Pass (82 words), H4 Partial (alternatives unpriced), H5 Pass, H6 Pass.

### 4. Reviews guidance: 6.9/10
Verdict up front Pass; who for/not for Pass; evidence of use Fail; pros and cons Pass; pricing with date Pass ("checked on 2026-12-14"); how it changed Fail; comparison Partial; links to resources Pass (src-list).

### 5. Coverage: 9.0/10
Q1 Pass, Q2 Partial (7.5/11 = 68%), Q3 Pass, Q4 Pass, Q5 Pass.

### 6. AI extractability: 8.3/10
X1 Pass (796 words raw), X2 Partial (divs), X3 Pass, X4 Pass, X5 Partial (signals: 13 number blocks, 0 with citation; see house-rule table), X6 Pass.

### 7. Expertise and authorship: 7.5/10
A1 Pass, A2 Partial (bio: "Java developer since 2012, now building AI-first"), A3 Partial (correct terms, 3 min read), A4 Unknown, A5 Pass.

### 8. Writing and house style: 10.0/10
W1 Pass (only over-cap paragraph is the author bio box), W2 Pass, W3 Pass (cycle-1 punctuation fixed), W4 Pass (signals: repeated sentences none), W5 Pass, W6 Pass.

### 9. Freshness: 10.0/10
F1-F5 Pass (Updated DEC 14, 2026; dateModified 2026-12-14; prices checked 2026-12-14).

### 10. On-page SEO: 9.3/10
S1-S6 Pass; S7 Partial.

## Sub-questions
Fan-out from keyword memory (used as is).
| Sub-question | Answered? | Where |
|---|---|---|
| is langchain free | 1 | FAQ |
| how much does langsmith cost | 1 | Pricing |
| langchain vs langgraph vs langsmith | 1 | Intro, FAQ |
| can i self-host langsmith | 1 | FAQ |
| does langsmith support sso and soc 2 | 1 | FAQ, Score breakdown |
| langchain integrations and model providers | 1 | Integrations |
| best langchain alternatives | 0.5 | Alternatives |
| is langchain hard to learn | 0.5 | Cons |
| langchain vs crewai | 0.5 | Alternatives |
| is langchain stable for production | 0 | none |
| langchain performance overhead | 0 | none |

## Off-page (not scored)
Reputation searches not re-run this cycle; cycle 1 found nothing, which is neutral per rater guidelines 3.3.5. Rankings and AI citations cannot be measured while the page is noindex.

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust | 8.0 | 10.0 | +2.0 |
| Experience | 5.8 | 6.7 | +0.9 |
| Helpfulness | 9.2 | 9.2 | 0 |
| Reviews | 6.3 | 6.9 | +0.6 |
| Coverage | 9.0 | 9.0 | 0 |
| Extractability | 8.3 | 8.3 | 0 |
| Authorship | 7.5 | 7.5 | 0 |
| Writing | 8.3 | 10.0 | +1.7 |
| Freshness | 8.0 | 10.0 | +2.0 |
| SEO | 9.3 | 9.3 | 0 |
| Overall | 78 | 85 | +7 |

Done: T2 sources (house src-list), E2 method line, F2 dateModified, W3 punctuation, W4 repetition, A3-style retention fact added to Pricing. Not done: how it changed, alternatives pricing, stability/overhead FAQs, S7 links, Experience items.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.

### Honest ways to raise Experience
- Real captures of LangSmith tracing on the free Developer plan, captioned and dated [NEEDS HUMAN INPUT].
- A reviewer bio stating real LangChain/LangGraph work, only if true [NEEDS HUMAN INPUT].
- A dated changelog timeline (raises E4/E6, not E1).
