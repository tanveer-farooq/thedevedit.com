# Article score: Bitwarden Review 2026: Pricing, SSO, Self-Hosting and Score

Source: https://thedevedit.com/bitwarden-review/ · Type: review · Primary query: bitwarden review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 78/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until the house `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.0 | 12.6 | G | high | Zero external source links on the page |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | high | No first-hand captures (logos only) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | high | No "not for" and no comparison with alternatives |
| 4 | Reviews guidance fit | 12 | 5.7 | 6.9 | G | high | No evidence of use, no "what changed" |
| 5 | Question coverage | 10 | 9.0 | 9.0 | S, G | high | No H2 uses the query wording |
| 6 | AI extraction | 10 | 8.3 | 8.3 | S, S? | high | Price and score grids built from divs |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | medium (A4 Unknown) | Bio claims unverifiable |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, G, O | high | "Sources" section has no sources |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | high | No JSON-LD dateModified |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | high | Few internal links to related pages |
| | **Total** | 100 | | **78.2 → 78** | | | |

## Vetoes
None. No testing claims (signals: "Testing claims: none"), all 9 spot-checked buyer facts Correct, no commercial links, title count/year honest, no excluded vendors, author page exists.

## 3 fastest wins
1. T2: add real source links to the Sources section: +3.6 pts · S · Sources H2, replace "We built this page from each vendor's official pricing pages, checked on the date in the byline."
   Paste-ready: "Sources, checked Nov 15, 2026: [Bitwarden pricing](https://bitwarden.com/pricing/), [business pricing](https://bitwarden.com/pricing/business/), [SSO docs](https://bitwarden.com/help/about-sso/), [Linux self-host guide](https://bitwarden.com/help/install-on-premise-linux/) and [Directory Connector](https://bitwarden.com/help/directory-sync/)." (all URLs fetched 2026-12-11; keep the house nofollow rule)
2. T5: soften the unsupported superlative: +1.8 pts · S · intro, replace "Bitwarden is the strongest value pick for teams that want SSO, SCIM and self-hosting without paying top-tier password manager prices."
   Paste-ready: "Bitwarden is a strong value pick for teams that want SSO, SCIM and self-hosting. SCIM starts on the $4 Teams plan, and SSO and self-hosting on the $6 Enterprise plan."
3. E2: state the method fully: +1.2 pts · S · Score breakdown, after "How we score: …"
   Paste-ready: "This review is docs-based: we read Bitwarden's pricing pages and help docs and did not run the product. Each criterion is scored 0 to 10, then weighted as shown."

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T2 | Link the primary sources (pricing, business pricing, SSO, self-host, Directory Connector); also clears X5 partly (see T2) | Sources H2 | +3.6 | S |
| 2 | T5 | Replace "strongest value pick" with a factual value line | Intro verdict | +1.8 | S |
| 3 | E2 | Add explicit docs-based method sentence and 0-10 scale | Score breakdown | +1.17 | S |
| 4 | E3 | Back the verdict with cited prices (same sentence as fix 2, plus a link to business pricing) | Intro | +1.17 | S |
| 5 | Q1 | Rename "The review" H2 to "Bitwarden review: verdict and features" | H2 1 | +1.0 | S |
| 6 | F2 | Add `"dateModified": "2026-11-15"` to Article JSON-LD | JSON-LD | +0.8 | S |
| 7 | R (who not for) | Add a "Not for" line: e.g. teams that need SSO on a $4 plan, or who can't staff a self-hosted server (both from the page's cons) | Who it's for | +0.75 | S |
| 8 | W3 | Fix "each vendor's official pricing pages" (single-vendor page) | Sources | +0.5 | S |
| 9 | S7 | Link the password managers list and Bitwarden alternatives/compare pages if they exist | Alternatives | +0.29 | S |
| 10 | R (what changed) | Add a short dated "What changed recently" from Bitwarden's release notes: [NEEDS SOURCE: Bitwarden release notes] | After Pricing | +1.5 | M |
| 11 | E4 | Add trade-offs beyond docs: when Teams vs Enterprise, Secrets Manager cost at e.g. 10 users | Pricing | +1.17 | M |
| 12 | H4 | Small comparison row vs Keeper, Dashlane, LastPass at the business tier: [NEEDS SOURCE: each vendor's pricing page] | Alternatives | +1.17 | M |
| 13 | R (alternatives) | Same fix as 12 (counts once there) | Alternatives | +0.75 | M |
| 14 | X5 | Done with fix 1 (see T2) | | +0.83 | S |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 / R evidence of use | Publisher's own captures of Bitwarden in use (vault, admin console, SSO settings) [NEEDS HUMAN INPUT: real dated screenshots from a free org or trial] | page-structures.md 1.4 (images capture public product page) and docs-based method | 2.33 + 1.71 |
| X2 | Pricing and score breakdown as a real `<table>` with header row | Review/Tools template builds grids from divs | 0.83 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 9 | 3 | 9 | 7.5 | Superlative verdict without link |
| The review | 8 | 8 | 3 | 9 | 7.0 | Facts right but uncited |
| Pricing | 10 | 9 | 5 | 10 | 8.5 | States source domain but no link |
| Pros and cons | 9 | 8 | 3 | 9 | 7.3 | Cons are real; uncited |
| Score breakdown | 8 | 7 | 5 | 8 | 7.0 | Method thin, no scale explained |
| Alternatives | 5 | 6 | 2 | 7 | 5.0 | One-liners, no comparison |
| FAQs | 10 | 10 | 5 | 9 | 8.5 | Says "docs say" without links |
| Sources | 2 | 3 | 0 | 5 | 2.5 | Contains no sources |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Teams $4/user/month with SCIM and event logs | "Teams … $ 4 per month / per user billed annually … Audit activity with event logs … Automate provisioning with SCIM" | https://bitwarden.com/pricing/business/ | Correct |
| 2 | Enterprise $6/user/month | "Enterprise … $ 6 per month / per user billed annually" | same | Correct |
| 3 | Premium $1.65/month ($19.80/year) | "Premium $ 1.65 per month Billed annually at $19.80" | https://bitwarden.com/pricing/ | Correct |
| 4 | Families $3.99/month ($47.88/year), 6 accounts | "Families $ 3.99 per month Up to 6 users Billed annually at $47.88" | same | Correct |
| 5 | Secrets Manager Teams $6/user, 20 machine accounts, $1 each extra | "$6.00/User/Month" ; "Up to 20 machine accounts, $1 per additional machine account" | https://bitwarden.com/pricing/business/ | Correct |
| 6 | Holds ISO 27001, SOC 2 Type II, SOC 3 | "holds certifications such as ISO 27001, SOC 2 Type II, and SOC 3" | same | Correct |
| 7 | SSO on Enterprise via SAML 2.0 or OIDC | "SSO for Enterprise includes: SAML 2.0 and OIDC configuration options" | https://bitwarden.com/help/about-sso/ | Correct |
| 8 | Self-host with Docker and Docker Compose | "Install Docker and Docker Compose" | https://bitwarden.com/help/install-on-premise-linux/ | Correct |
| 9 | Directory Connector syncs Entra ID, Okta, Google Workspace, LDAP | Lists "Microsoft Entra ID", "Okta" among supported directories | https://bitwarden.com/help/directory-sync/ | Correct |

Totals: 9 Correct / 0 Wrong / 0 Outdated / 0 Unsupported / 0 Unknown.

## Area details
### 1. Trust and accuracy: 7.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Pass | 9/9 Correct | G |
| T2 | Fail | Signals: external links 0; "Blocks with numbers: 23, with a citation: 0"; Sources: "We built this page from each vendor's official pricing pages" | G |
| T3 | Pass | Cons: "SSO needs the Enterprise plan." "Self-hosting needs staff for maintenance, security and updates." | G |
| T4 | N/A | No affiliate or sponsored links (rel=sponsored 0, affiliate URLs none) | G, H |
| T5 | Partial | Intro: "Bitwarden is the strongest value pick for teams…" (no comparison backs "strongest") | G |
| T6 | Pass | Visible 2026-11-15; Dec 11 commits changed link/disclaimer lines only and did not bump the date | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | Images: 4 logos plus author photo; no product captures | G |
| E2 | Partial | "each criterion is rated from Bitwarden's public pricing pages and help docs, checked on Nov 15, 2026" ; byline "reviewed from official docs" ; no scale | G |
| E3 | Partial | Verdict has a reason and doc facts but no citation | G |
| E4 | Partial | "Secrets Manager is billed separately"; no "not for", no recent changes | G |
| E5 | Pass | Quoted search of intro verdict: no match elsewhere | G |
| E6 | Pass | Own weighted score breakdown with stated weights | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | Title "Bitwarden Review 2026: Pricing, SSO, Self-Hosting and Score" matches content | G |
| H2 | Pass | Verdict in intro (0 to 9.8%) | S |
| H3 | Pass | 68 words before first H2 | O |
| H4 | Partial | Prices, limits, who for present; no "not for", no comparison | G |
| H5 | Pass | Verdict up front, score, pros/cons | G |
| H6 | Pass | Only a submission CTA at the end | G |

### 4. Reviews guidance fit (review): 5.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Verdict up front | Pass | Intro verdict | G |
| For / not for | Partial | "Who it's for" only | G |
| Evidence of use | Fail | None (house conflict) | G |
| Pros and cons | Pass | 4 + 4 | G |
| Pricing with date | Pass | "Prices checked on Nov 15, 2026" | G |
| How it changed | Fail | Nothing on releases or plan changes | G |
| Comparison with alternatives | Partial | "Keeper a business password manager to compare on admin controls…" | G |
| Links to resources | N/A | Same defect as T2 (see T2) | G |

### 5. Coverage: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Partial | Title/H1 yes; H2s with query words: 0 | S |
| Q2 | Pass | 9/12 = 75% | S |
| Q3 | Pass | Answers under H3 FAQs and pricing grid | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /bitwarden-review/ | S |

### 6. AI extraction: 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 721 main words in raw HTML | S |
| X2 | Partial | "comparison built from divs, not <table>" | S |
| X3 | Pass | Opens with pronoun: none | S |
| X4 | Pass | "An open source password manager with a free plan…" | S |
| X5 | Partial | Specific numbers present; citations see T2 | S? |
| X6 | Pass | Hype words none | S |

### 7. Expertise and authorship: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Zaid Bin Ashraf Updated NOV 15, 2026" | G |
| A2 | Pass | /authors/zaid-bin-ashraf/ exists; security background | G |
| A3 | Pass | SCIM, SAML 2.0/OIDC, machine accounts, Kubernetes Operator | G |
| A4 | Unknown | "11 years and 100+ penetration tests" not checkable | G |
| A5 | Pass | Security tooling site section | G |

### 8. Writing: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 2 of 16 over cap | H |
| W2 | Pass | Em dashes 0, banned words none | H |
| W3 | Partial | "each vendor's official pricing pages" on a one-vendor page; "Sources" heading with no sources | G |
| W4 | Pass | No repeated sentences | H |
| W5 | Pass | Review layout with labelled fields | H |
| W6 | Pass | Invisible Unicode 0 | O |

### 9. Freshness: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 | Pass | Updated 2026-11-15 | G |
| F2 | Fail | JSON-LD has datePublished only | G |
| F3 | Pass | 26 days | S |
| F4 | Pass | "Prices checked on Nov 15, 2026" | H |
| F5 | Pass | 2026 is current | G |

### 10. On-page SEO: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 | Pass | 59 chars, specific | G |
| S2 | Pass | 144 chars, specific | G |
| S3 | Pass | 1 H1, no skips | G |
| S4 | Pass | Canonical matches | G |
| S5 | Pass | Article, Person, FAQPage parse (dateModified see F2) | G |
| S6 | Pass | Empty alt only on decorative logos/avatar | G |
| S7 | Partial | Only internal content link: /devops-security-tools/ | G |

## Sub-questions
Source: search (top results PCWorld, Tom's Guide, Cybernews titles/snippets) plus inferred. Heading fetch of top results not run.
| Sub-question | Answered? | Where |
|---|---|---|
| Is Bitwarden free? (search) | Yes | FAQ |
| Business pricing (search) | Yes | Pricing, FAQ |
| SSO support (inferred) | Yes | FAQ |
| Self-hosting (inferred) | Yes | FAQ |
| Compliance and audits (search) | Yes | FAQ |
| Families / personal plans (inferred) | Yes | Pricing |
| Secrets Manager (inferred) | Yes | Pricing, Integrations |
| Bitwarden alternatives / vs others (search) | Partly | Alternatives |
| Ease of use (search) | Partly | Score "Ease of setup 7.5" |
| Platforms and browsers (search) | Partly | "on any device" |
| Open source and third-party audits (search) | Partly | Intro "open source" |
| Security model / zero knowledge (search) | Partly | FAQ SSO decryption note |

## Off-page (not scored)
- `"thedevedit" -site:thedevedit.com`: no mentions found. Per rater guidelines 3.3.5, no reputation information for a small site is neutral. Author-name search not run.
- Rankings and AI citations cannot be measured while the page is noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
