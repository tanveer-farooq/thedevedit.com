# Article score: Cursor vs GitHub Copilot 2026

Source: cursor-vs-github-copilot/index.html · Type: compare · Primary query: cursor vs github copilot (given) · Scored: 2026-12-17 · Rubric v1 · Cycle 1

## Overall: 78/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed (robots.txt allows every listed crawler).

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 5.8 | 10.5 | G, G, G, G/H, G, G | normal | No source links at all; Plus "Grok-only" claim outdated |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G x6 | normal | No first-hand captures (by design) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, G/O, G, G, G | normal | No "not for" lines |
| 4 | Reviews guidance (compare) | 12 | 7.5 | 9.0 | G x6 | normal | No "pick neither" case; two ties with no reason |
| 5 | Coverage | 10 | 9.0 | 9.0 | S, S, S, G, S | normal | Benchmarks, editor list, models only partly answered |
| 6 | AI extraction | 10 | 9.2 | 9.2 | S x5, S? | normal | Comparison built from divs |
| 7 | Expertise and authorship | 8 | 9.0 | 7.2 | G x5 | normal | Thin technical depth (823 words) |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, H, G, H, H, O | normal | Lowercase verdict start, "Winner Tie ." spacing |
| 9 | Freshness and dates | 4 | 7.0 | 2.8 | G, G, S, H, G | normal | No JSON-LD dateModified |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G/O, G x6 | normal | None (dateModified counted at F2) |
| | **Total** | 100 | | **78.2 -> 78** | | | |

## Vetoes
None. No testing claims (signals: "Testing claims: none"). Signals flagged "GitHub" as excluded, but that is the allowed GitHub Copilot vendor and GitHub as a code host, so V5 does not apply. No commercial links on the page (rel=sponsored 0, no affiliate URLs), so V3 does not apply.

## 3 fastest wins
1. Add a "pick neither" case (compare item 6): +2.0 pts · S · "Who should choose which", new H3 after "Choose GitHub Copilot if"
   Paste-ready: "### Choose neither if\nyou need the assistant to run fully on your own servers. [NEEDS SOURCE: each vendor's self-hosting or on-premises deployment docs, or a different verified deal-breaker]"
2. Fix the outdated Plus model claim (T1, 1 of 1 fix): +1.5 pts · S · Pricing, replaces "Cursor's Plus plan states "Only Grok models are available on this plan"." and the con "Plus plan limited to Grok models"
   Paste-ready (Pricing): "Self-serve plans \"do not include an allowance for third-party models\", which stay available \"at API list prices\" (grok.com/pricing, checked 2026-12-17)."
   Paste-ready (Cursor cons): "- No third-party model allowance on self-serve plans"
3. Replace the non-con (T3): +1.5 pts · S · GitHub Copilot cons, replaces "Enterprise plan designed for enterprise customers"
   Paste-ready: "- Code review not included on Copilot Free" (GitHub plans page: "Code review ... Free plan Not included", checked 2026-12-17)

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | Compare 6 | Add "Choose neither if" with a sourced deal-breaker | Who should choose which | 2.0 | S |
| 2 | T1 | Update Plus "Grok-only" quote and con to the live wording | Pricing; Cursor cons | 1.5 | S |
| 3 | T3 | Swap "Enterprise plan designed for enterprise customers" for a real drawback | GitHub Copilot cons | 1.5 | S |
| 4 | H4 | Add one "Skip it if" line per tool (e.g. Cursor: you need JetBrains or Neovim [NEEDS SOURCE]; Copilot: you want pooled VM cloud agents) | Who should choose which | 1.17 | S |
| 5 | Compare 3 | Give a reason for both ties ("Tie: both offer unlimited completions on paid plans" [NEEDS SOURCE: Cursor Tab credit use]; "Tie: SAML on team plans for both") | Feature by feature, Autocomplete and Admin and SSO | 1.0 | S |
| 6 | F2 | Add `"dateModified": "2026-11-15"` to the Article JSON-LD (also fixes S5) | head JSON-LD | 0.8 | S |
| 7 | W3 | Capitalise "Pick Cursor if"; remove the space in "Winner Tie ." and "Winner Cursor ," | intro verdict; Feature by feature | 0.5 | S |
| 8 | F4 | State an exact check date: "Prices checked 2026-11-15." | Pricing, first line | 0.4 | S |
| 9 | T2 | Make the one Sources line list and link each vendor page used (cursor/grok pricing, Cursor teams pricing docs, cursor.com/security, GitHub plans page, GitHub Copilot plans docs, Bugbot docs) | Sources | 3.0 | M |
| 10 | E4 | Note that cursor.com/pricing now redirects to grok.com/pricing and the product is sold as "Grok Build" [NEEDS SOURCE: Anysphere/xAI announcement with date] | Overview, Cursor | 1.17 | M |
| 11 | E2 | Expand the Sources line into a short method: criteria (agents, review, SSO, privacy, price), sources, check date, docs-based | Sources | 1.17 | M |
| 12 | Q2 | Add a sourced line on supported editors (JetBrains, Neovim, Xcode) and on available models per plan | Overview or At a glance | 1.0 | M |
| 13 | A3 | Add depth: Copilot AI credit pools per plan (Pro 1,500, Pro+ 7,000 total, per GitHub docs) vs Cursor weekly usage pools | Pricing | 0.8 | M |
| 14 | E3 | First-hand evidence behind each winner | Feature by feature | 1.17 | L [NEEDS HUMAN INPUT] |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Own captures of each product in use | page-structures.md 1.4: images capture the public product page | 2.33 |
| X2 | Comparison as a real `<table>` | Template builds comparison grids from divs | 0.83 |
| T4 | A visible line on commercial relationships | Banned policy phrases (no pay-for-rank/commission wording); page has no commercial links | 1.5 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro / verdict | 9 | 8 | 4 | 9 | 7.5 | Lowercase "pick"; no source |
| At a glance | 9 | 9 | 3 | 9 | 7.5 | Div grid, no citations |
| Overview | 6 | 8 | 6 | 6 | 6.5 | Tagline quotes, misses Grok Build rebrand |
| Feature by feature | 8 | 8 | 6 | 8 | 7.5 | Two ties with no reason |
| Pricing | 9 | 9 | 5 | 9 | 8.0 | Outdated Plus quote; no exact date |
| Strengths and weaknesses | 8 | 8 | 4 | 7 | 6.8 | One con is not a con |
| Who should choose which | 8 | 6 | 3 | 9 | 6.5 | No "neither", fragments start lowercase |
| FAQs | 9 | 7 | 4 | 8 | 7.0 | "It depends" opener |
| Sources | 5 | 7 | 2 | 8 | 5.5 | No links, no criteria |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Cursor Plus $8, Premium $30, Super $100, Ultra $200 | "Plus $8 /month ... Premium $30 /month ... Super $100 /month ... Ultra $200 /month" | https://cursor.com/pricing (308 to grok.com/pricing) | Correct |
| 2 | Cursor Teams $30+ per user, SAML/OIDC SSO | "each seat is Premium ($30/user/mo), Super ($100/user/mo), or Ultra"; "SAML/OIDC SSO" | https://cursor.com/docs/account/teams/pricing | Correct |
| 3 | Plus: "Only Grok models are available on this plan" | "do not include an allowance for third-party models. Third-party models remain available ... at API list prices" | https://grok.com/pricing | Outdated (research.md X8 quoted the old text on 2026-11-15) |
| 4 | Cursor holds SOC 2 Type II attestation | "along with a SOC 2 Type II attestation" | https://cursor.com/security | Correct |
| 5 | Privacy Mode enabled by default for teams | Teams docs: "Team-wide privacy mode enforcement"; "by default" not found in fetched text | https://cursor.com/docs/account/teams/pricing | Unknown |
| 6 | Bugbot reviews PRs (Premium and up) | "Bugbot reviews pull requests and identifies bugs"; Premium lists "AI code review" | https://cursor.com/docs/bugbot ; grok.com/pricing | Correct |
| 7 | Copilot Pro $10, Pro+ $39, Max $100 | "Copilot Pro $10 USD per month"; "Copilot Pro+ $39 USD per month"; "Copilot Max $100 USD" | https://docs.github.com/en/copilot/get-started/plans | Correct |
| 8 | Business $19, Enterprise $39 per seat | "Copilot Business $19 USD per granted seat per month"; "$39 USD per granted seat per month" | same | Correct |
| 9 | No SAML SSO on individual plans | "SAML SSO authentication Free plan Not included Pro plan Not included Pro+ ... Max plan Not included" | https://github.com/features/copilot/plans | Correct |
| 10 | Completions don't use credits; review on Pro, Pro+, Max | "Code completions and next edit suggestions don't use credits"; code review Free "Not included" | same | Correct |

Totals: 8 Correct / 0 Wrong / 1 Outdated / 0 Unsupported / 1 Unknown.

## Area details
### 1. Trust and accuracy: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Partial | Claim 3 Outdated only | G |
| T2 | Fail | signals: "Links: 6 (internal 6, external 0)"; "Blocks with numbers: 14, with a citation: 0"; Sources: "We built this page from each vendor's official pricing pages..." | G |
| T3 | Partial | Copilot con: "Enterprise plan designed for enterprise customers" is not a drawback | G |
| T4 | Partial | No disclosure line (signals: "Disclosure text: none found"), but no commercial links exist | G/H |
| T5 | Pass | No superlatives; winners hedged ("based on the documents we fetched") | G |
| T6 | Pass | Visible "Updated NOV 15, 2026"; later commits (12-11, 12-14) were link and meta changes only, date not bumped | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Only logos/public captures (8 images, 7 empty alt); house rule, see decisions | G |
| E2 | Partial | "reviewed from official docs and pricing"; no criteria or tool count | G |
| E3 | Partial | "Winner Cursor , for full VM environments." cited doc fact, no first-hand | G |
| E4 | Partial | Trade-offs present; misses the Cursor to Grok Build move (cursor.com redirects to grok.com) | G |
| E5 | Pass | Quoted FAQ sentence searched: no copy found | G |
| E6 | Pass | Pricing grid aligns plans by tier (Entry / Mid / High use / Team / Enterprise), not stated by either vendor | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "Cursor vs GitHub Copilot 2026" matches page | G |
| H2 | Pass | Verdict in intro, before "At a glance" @12.3% | S |
| H3 | Pass | 96 words before first H2, verdict inside | G/O |
| H4 | Partial | Price and use case yes; no "not for", limits thin | G |
| H5 | Pass | Winner by use case and per feature | G |
| H6 | Pass | No ad or sponsor slots | G |

### 4. Reviews guidance (compare): 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Winner by use case up front | Pass | "pick Cursor if you want an agent-first editor..." | G |
| Criteria side by side | Pass | At a glance grid, 9 rows | G |
| Winner per criterion with reason | Partial | "Winner Tie ." twice with no reason | G |
| Cons for both | Pass | Both have 3 cons (quality counted at T3) | G |
| Pricing at equivalent tier | Pass | Pricing grid by tier | G |
| When to pick neither | Fail | Not present | G |

### 5. Coverage: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Title, H1 and FAQ H2 use "Cursor vs GitHub Copilot" | S |
| Q2 | Partial | 8 of 12 = 67% (table below) | S |
| Q3 | Pass | Answers sit under H3s, grids and FAQ | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /cursor-vs-github-copilot/ | S |

### 6. AI extraction: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 823 main words in raw HTML | S |
| X2 | Partial | "comparison built from divs, not <table>" (house rule) | S |
| X3 | Pass | Headings name the tool; one FAQ opens "It depends" | S |
| X4 | Pass | "GitHub Copilot is an AI assistant..."; "Choose Cursor if" | S |
| X5 | Pass | Specific prices and limits per section; missing citations counted at T2 (see T2) | S? |
| X6 | Pass | Hype words: none | S |

### 7. Expertise and authorship: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Sameer Misger Updated NOV 15, 2026" | G |
| A2 | Pass | /authors/sameer-misger/index.html exists; "Java developer since 2012, now building AI-first" | G |
| A3 | Partial | Correct terms (SAML/OIDC, SCIM, PR review) but shallow; no credit pools, editors, models | G |
| A4 | Pass | Modest bio claims | G |
| A5 | Pass | AI coding tools fit a dev-tools site | G |

### 8. Writing and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 1 paragraph over cap (author bio) | H |
| W2 | Pass | 0 em dashes, no banned words | H |
| W3 | Partial | "pick Cursor if..." lowercase; "Winner Tie ." stray spaces | G |
| W4 | Pass | No repeated sentences | H |
| W5 | Pass | Compare layout followed | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness and dates: 7.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 | Pass | "Updated NOV 15, 2026" | G |
| F2 | Fail | JSON-LD has datePublished 2026-11-14 only, no dateModified | G |
| F3 | Pass | 32 days old | S |
| F4 | Partial | "Prices as of November 2026." month only | H |
| F5 | Pass | 2026 is current | G |

### 10. On-page SEO and schema: 10/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 | Pass | "Cursor vs GitHub Copilot 2026 | TheDevEdit" (42 chars) | G/O |
| S2 | Pass | 154 chars, specific prices | G |
| S3 | Pass | One H1, no skips | G |
| S4 | Pass | Self-canonical | G |
| S5 | Pass | Article, Person, FAQPage parse; missing dateModified counted at F2 (see F2) | G |
| S6 | Pass | Empty alt only on logos | G |
| S7 | Pass | Links to /cursor-review/, /github-copilot-review/, /ai-coding-assistants/ | G |

## Sub-questions
Source: inferred, checked against one search of the primary query (ranking pages cover price, architecture/editor support, agents, benchmarks).
| Sub-question | Answered? | Where |
|---|---|---|
| How much does each cost? | 1 | Pricing |
| Is there a free plan? | 1 | FAQ |
| Which is cheaper for teams? | 1 | FAQ |
| SSO and admin controls | 1 | Admin and SSO |
| Privacy, security and compliance | 0.5 | Cursor only; no Copilot certification |
| Which editors/IDEs are supported? | 0.5 | At a glance row only |
| Agent mode and multi-file edits | 0.5 | Cloud agents only |
| Do both review pull requests? | 1 | FAQ |
| Which models are available? | 0.5 | Plus model note only |
| Alternatives to both | 0.5 | Link to list |
| Accuracy or benchmarks | 0 | Not covered |
| Which is better overall? | 1 | Intro, FAQ |

## Off-page (not scored)
- Reputation: a search for "thedevedit" outside its own domain found nothing related. Rater guidelines 3.3.5: no reputation information for a small site is neutral.
- Rankings and AI citations cannot be measured while the page is noindex. Ahrefs not called.
- Paraphrase test: "Cursor leads on cloud agents and privacy defaults, while GitHub Copilot leads on seat price" returned no copy (one sentence tested).

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
