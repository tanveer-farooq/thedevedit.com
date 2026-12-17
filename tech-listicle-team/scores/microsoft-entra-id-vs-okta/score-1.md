# Article score: Microsoft Entra ID vs Okta 2026

Source: microsoft-entra-id-vs-okta/index.html · Type: compare · Primary query: microsoft entra id vs okta (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 1

## Overall: 84/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until the house `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, H | High | 0 external source links; no disclosure line |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | High | No first-hand captures; rubric weights not shown |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | High | None |
| 4 | Reviews guidance (compare) | 12 | 8.3 | 10.0 | G | High | No "when to pick neither" |
| 5 | Coverage | 10 | 9.0 | 9.0 | S, G | High | Migration, SCIM provisioning, compliance, CIAM not covered |
| 6 | AI extraction | 10 | 8.3 | 8.3 | S, S? | High | Div grids; facts without citations |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | Medium | None |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, G, O | High | Verdict sentence starts lowercase |
| 9 | Freshness | 4 | 8.0 | 3.2 | G, S, H | High | JSON-LD has no dateModified |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | High | None |
| | **Total** | 100 | | **83.7 → 84** | | | |

## Vetoes
None. Signals: "Testing claims: none", "Excluded vendors: none", no affiliate or sponsored links. All 12 spot-checked claims Correct.

## 3 fastest wins
1. Add "Choose neither if" (compare item C6): +2.0 pts · S · "Who should choose which", after "Choose Okta if".
   Paste-ready: "### Choose neither if\nyou need customer-facing login rather than workforce SSO, or you want an open-source identity layer you host yourself. [NEEDS SOURCE: one named alternative and its docs page]"
2. Add a visible disclosure (T4): +1.5 pts · S · under the byline "reviewed from official docs and pricing".
   Paste-ready: "[NEEDS HUMAN INPUT: house-approved disclosure sentence; this page has no sponsored or affiliate links]"
3. Add `dateModified` to the Article JSON-LD (F2): +0.8 pts · S · JSON-LD block, after `"datePublished": "2026-11-15"`.
   Paste-ready: `"dateModified": "2026-11-15",` (matches the visible "Updated NOV 15, 2026"; later commits were tags and images only).

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | C6 | Add "Choose neither if" | Who should choose which | 2.0 | S |
| 2 | T4 | Visible disclosure line | Below byline | 1.5 | S |
| 3 | F2 | Add JSON-LD dateModified | JSON-LD | 0.8 | S |
| 4 | W3 | Capitalise "pick Microsoft Entra ID if..." in the verdict box | Intro verdict | 0.5 | S |
| 5 | T2 | Put URLs in the Sources line (Entra pricing, Conditional Access overview, Entra Connect docs, Okta pricing, Okta integrations, Okta Adaptive MFA). Sources section currently names no URL | Sources | 3.0 | M |
| 6 | E3 | Each "Winner" backed by a linked doc (done with T2) | Feature comparison | 1.17 | M |
| 7 | E6 | Original data: annual cost at 10/50/200 users on P1 vs Starter with the $1,500 minimum applied (10 users: Entra $840 vs Okta $1,500 floor) | After pricing table | 1.17 | M |
| 8 | Q2 | Add FAQs on migrating between them, SCIM provisioning, and compliance (SOC 2, FedRAMP) | FAQs | 1.0 | M |
| 9 | X5 | Citations in each feature section (done with T2) | Feature comparison | 0.83 | M |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Publisher's own captures of each product in use | page-structures.md 1.4 (images capture public pages) | 2.33 |
| E2 | Rubric weights and how "3 / 1 tied / 1" was scored | Page structure method block | 1.17 |
| X2 | Comparison in a real `<table>` | Template builds grids from divs | 0.83 |
| T2/X5 | Inline citations next to each fact | 2026-12-11 links rule: no inline vendor links, one Sources line | (Sources-line links still allowed; see fix 5) |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro / verdict | 9 | 9 | 5 | 9 | 8.0 | Verdict not linked to sources |
| At a glance | 9 | 9 | 5 | 10 | 8.3 | Div grid, no links |
| What they do | 8 | 9 | 7 | 9 | 8.3 | Quotes without URLs |
| Feature comparison | 9 | 9 | 7 | 9 | 8.5 | Quotes without URLs |
| Pricing | 10 | 9 | 6 | 10 | 8.8 | Professional/Enterprise "on request" unchecked |
| Strengths and weaknesses | 8 | 8 | 5 | 9 | 7.5 | Bullets carry no sources |
| Who should choose which | 8 | 7 | 4 | 9 | 7.0 | No "neither" case |
| FAQs | 9 | 9 | 5 | 9 | 8.0 | Only 4 questions |
| Sources | 6 | 8 | 3 | 8 | 6.3 | No URLs listed |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | P1 $7.00 user/month, paid yearly | "$7.00 user/month, paid yearly" | microsoft.com/en-us/security/business/microsoft-entra-pricing | Correct |
| 2 | P2 $10.00 | "$10.00 user/month, paid yearly" | same | Correct |
| 3 | Entra Suite $12.00 | "$12.00 user/month, paid yearly" | same | Correct |
| 4 | Entra ID Free license exists | Free listed; "Microsoft Azure subscription required" | same | Correct |
| 5 | Risk-based ID Protection needs P2 | "Risk-based Conditional Access policies ... require Microsoft Entra ID Protection, which is a Microsoft Entra ID P2 feature" | learn.microsoft.com/.../conditional-access/overview | Correct |
| 6 | Conditional Access starts at P1; "Zero Trust policy engine" quote | "Using this feature requires Microsoft Entra ID P1 licenses" | same | Correct |
| 7 | Okta Starter $6, Essentials $17 | "Our Starter Suite begins at $6 per user/month ... Essentials Suite begins at $17" | okta.com/pricing | Correct |
| 8 | Core Essentials $14 | "for only $14 per user/month" | okta.com/pricing | Correct |
| 9 | $1,500 annual minimum | "$1,500 annual contract minimum required for Okta Workforce Identity" | okta.com/pricing | Correct |
| 10 | Integrator Free Plan, 10 MAU | "explore our APIs and SDKs for up to 10 monthly active users" | okta.com/pricing | Correct |
| 11 | Adaptive MFA add-on for Starter, included from Essentials | Comparison table lists it as add-on for Starter, included in Essentials | okta.com/pricing | Correct |
| 12 | 8,000+ prebuilt integrations | "Discover more than 8,000 ready-to-use, pre-built integrations" (filter shows 8469) | okta.com/integrations | Correct |

## Area details
### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 12/12 Correct | G |
| T2 | Fail | Signals: external links 0; 31 blocks with numbers, 0 with citation | G |
| T3 | Pass | Okta cons: "$1,500 annual contract minimum"; Entra: "Risk-based ID Protection needs P2 at $10" | G |
| T4 | Partial | Signals: "Disclosure text: none found"; no commercial links on page | G, H |
| T5 | Pass | Hedged: "We did not find a matching count for the Entra app gallery" | G |
| T6 | Pass | Visible 2026-11-15; later commits are og tags/logos only (dateModified gap: see F2) | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | 7 empty-alt logos only; no product captures | G |
| E2 | Partial | "assessed on the same documentation rubric covering SSO, access policy, directory sync, price and free tiers"; no weights | G |
| E3 | Partial | Reasons cite docs ("Winner Okta, for its documented catalog size"), no first-hand evidence | G |
| E4 | Pass | "That suits testing, not a production workforce." | G |
| E5 | Pass | "That covers more directory source types than AD alone": no match on the web | G |
| E6 | Partial | Pricing grid copies vendor prices; no derived totals | G |

### 3. Helpfulness and intent: 10/10
H1 Pass (title matches page, 2026 current); H2 Pass (verdict before 10%); H3 Pass (102 words intro, verdict inside); H4 Pass (price, minimum, free tier, who for); H5 Pass (winner by use case); H6 Pass (no ad slots).

### 4. Reviews guidance (compare): 8.3/10
C1 winner by use case up front Pass; C2 criteria side by side Pass; C3 winner per criterion with reason Pass; C4 cons for both Pass; C5 pricing at equivalent tier Pass (P1 vs Starter, P2 vs Essentials); C6 when to pick neither Fail.

### 5. Coverage: 9.0/10
Q1 Pass (title, H1, 3 H2s use "Microsoft Entra ID vs Okta"); Q2 Partial (62.5%); Q3 Pass; Q4 Pass; Q5 Pass.

### 6. AI extraction: 8.3/10
X1 Pass (1104 words in raw HTML); X2 Partial ("comparison built from divs"); X3 Pass (no pronoun openers); X4 Pass ("Microsoft Entra ID is Microsoft's cloud identity service"); X5 Partial (facts, no citations); X6 Pass (hype words: none).

### 7. Expertise and authorship: 10/10
A1 Pass (byline); A2 Pass (authors/zaid-bin-ashraf/ exists); A3 Pass (correct terms: SAML 2.0, OIDC, Conditional Access, Cloud Sync); A4 Pass (modest bio); A5 Pass (IT/security site).

### 8. Writing and house style: 9.2/10
W1 Pass (1 over cap, the bio); W2 Pass (0 em dashes, no banned words); W3 Partial (verdict "pick Microsoft Entra ID if" starts lowercase); W4 Pass; W5 Pass; W6 Pass.

### 9. Freshness: 8.0/10
F1 Pass; F2 Fail (JSON-LD has datePublished only); F3 Pass (32 days); F4 Pass ("Prices checked by hand on Nov 15, 2026"); F5 Pass.

### 10. On-page SEO and schema: 10/10
S1-S4 Pass; S5 Pass (Article, Person, FAQPage x4 match visible page; dateModified gap counted at F2); S6 Pass (logos decorative); S7 Pass (internal hub link).

## Sub-questions (inferred; WebSearch for the primary query not run this cycle)
| Sub-question | Answered? | Where |
|---|---|---|
| Which is cheaper? | Yes | Pricing, FAQ |
| Free plan? | Yes | Free tier, FAQ |
| Minimum contract? | Yes | Pricing |
| SSO and integrations | Yes | SSO section |
| MFA / Conditional Access | Yes | Access policy |
| Hybrid / on-prem AD | Yes | Directory section, FAQ |
| Best for Microsoft 365 shops | Yes | Who should choose |
| Migrating from Okta to Entra (or back) | No | - |
| Compliance (SOC 2, FedRAMP) | No | - |
| Provisioning / SCIM / lifecycle | No | - |
| Governance and PAM | Partly | Entra Suite tier only |
| Customer identity (CIAM) | No | - |
Score: 7.5/12 = 62.5% (Partial).

## Off-page (not scored)
Reputation searches not run this cycle; per rater guidelines 3.3.5, no information for a small site is neutral. Rankings and AI citations cannot be measured while the page is `noindex`. Ahrefs not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
