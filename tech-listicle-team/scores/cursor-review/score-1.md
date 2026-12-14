# Article score: Cursor review 2026

Source: https://thedevedit.com/cursor-review/ · Type: review · Primary query: cursor review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 76/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. The page carries the house `noindex`, so no search engine or AI answer engine can show or cite it until that is removed. robots.txt allows every search and AI crawler, the page returns HTTP 200 and the canonical points at itself.

**Most important finding:** the page now describes a product under a name it no longer uses. Cursor's own site says "Cursor is now Grok Build" (cursor.com/bugbot, cursor.com/security), and https://cursor.com/pricing redirects to https://grok.com/pricing. Secondary reporting dates the rename to Nov 30, 2026, which is after the page's Nov 15 check. The page never mentions the rename or the SpaceX acquisition. The prices on the page still match the live Grok pricing page.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.0 | 12.6 | G | normal | No source links in the text (T2). The product rename is missing (T1, Outdated) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | normal | No first-hand captures (E1, blocked by a house rule) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G, S, O | normal | No "not for" line. Teams price not shown as checked |
| 4 | Reviews guidance (review set) | 12 | 5.6 | 6.8 | G | normal | Doesn't say how the product changed (Grok Build, SpaceX, plan overhaul) |
| 5 | Question coverage | 10 | 8.0 | 8.0 | S, G | normal | No H2 uses "Cursor". Rename and certifications not answered |
| 6 | AI extractability | 10 | 8.3 | 8.3 | S, S? | normal | Pricing grid built from divs. Facts have no citations next to them |
| 7 | Expertise and authorship | 8 | 9.0 | 7.2 | G | normal | Depth is thin (651 words) |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H, G, O | normal | Agent surfaces repeated 3 times |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | normal | No JSON-LD `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | normal | No links to the site's Claude Code and Copilot reviews |
| | **Total** | 100 | | **76.3 → 76** | | | |

## Vetoes
None.
- V1: signals found no testing claims. The page says "reviewed from official docs and pricing".
- V5: signals flagged "GitHub" in "editor, terminal, Slack and GitHub PRs". It names GitHub as an integration surface and does not list or recommend GitHub as a vendor, and GitHub Copilot is an allowed exception. I did not apply the veto. See "Needs a house-rule decision".

## 3 fastest wins
1. **Add a dated "What changed" note about the rename (T1 + R5):** +3.3 pts · S · in "The review", as a new H3 "What changed" before "Why it scores well"
   Paste-ready: "Cursor is now sold as Grok Build, and cursor.com/pricing redirects to grok.com/pricing [NEEDS SOURCE: rename date, from an official Cursor or Grok announcement]. Cursor's site says it is now part of SpaceX."
   Second paragraph: "Personal plans now match Grok's lineup, from Free at $0 to Ultra at $200 a month (grok.com/pricing, checked 2026-12-11). Third-party models are billed separately at API list price."
   Also update the "Prices checked" date once the plans are re-checked.
2. **Add a "Who it's not for" line (R item 2, and 1 of 2 fixes for H4):** +1.3 pts · S · in "Who it's for", after the existing sentence
   Paste-ready: "Not for teams that want a flat price with no usage pool, or developers who only want Claude or OpenAI models, which cost extra at API list price on every plan."
3. **Put the primary query wording in the H2s (Q1):** +1.0 pt · S · rename "Pricing" to "Cursor pricing" and "Pros and cons" to "Cursor pros and cons"
   Paste-ready: "## Cursor pricing" / "## Cursor pros and cons"

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 + R5 | Add a dated note on the rename to Grok Build and the SpaceX ownership (text above) | The review | 3.3 | S |
| 2 | R2 + H4 (1 of 2) | Add a "Not for" line | Who it's for | 1.3 | S |
| 3 | Q1 | Put "Cursor" in the Pricing and Pros and cons H2s | H2s | 1.0 | S |
| 4 | F2 | Add `"dateModified": "2026-11-15"` to the Article JSON-LD, and keep it in step with the visible date | `<head>` JSON-LD | 0.8 | S |
| 5 | W4 | Cut the Pros bullet "Agents work across editor, terminal, Slack and GitHub". It repeats Standout features and Integrations | Pros | 0.5 | S |
| 6 | S7 | Link the Claude Code alternative to /claude-code-review/ and Copilot to /github-copilot-review/ and /cursor-vs-github-copilot/ | Alternatives | 0.3 | S |
| 7 | H4 (2 of 2) | Confirm the Teams "$30+/user/month" on the Teams tab of the live pricing page (it renders by JavaScript, so I could not check it) and state it with the date | Pricing | 0.6 | M |
| 8 | Q2 | Add FAQs: "Is Cursor the same as Grok Build?" and "Is Cursor SOC 2 certified?" Answer: cursor.com/security says "Cursor holds AIUC-1, ISO/IEC 27001:2022, and ISO/IEC 42001:2023 certifications, along with a SOC 2 Type II attestation." Also add the Bugbot cost: Teams reviews average "$1.00–$1.50" (cursor.com/bugbot) | FAQs | 1.0 | M |
| 9 | E4 | Add analysis beyond the vendor's pitch: lock-in to the X/Grok bundle, and what changed for existing Cursor Pro subscribers [NEEDS SOURCE: migration terms] | Cons / The review | 1.2 | M |
| 10 | E2 | Name the actual source pages (pricing, features, security, Bugbot) and the check date in the method line | Score breakdown | 1.2 | M |
| 11 | R7 | Turn Alternatives into a short comparison: price at the cheapest paid tier and the key difference for each | Alternatives | 0.75 | M |
| 12 | A3 | Add technical depth: how cloud agents run (VMs, repo access), CLI install, and how Privacy Mode is enforced for teams | The review | 0.8 | M |
| 13 | E3 | Back "Who it's for" with first-hand evidence. [NEEDS HUMAN INPUT] Only possible if the author really uses the product | Who it's for | 1.2 | L |
| 14 | R3 | Evidence of use. [NEEDS HUMAN INPUT] Real captures | The review | 1.5 | L |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2, X5, R8 | Each factual claim linked to its primary source | Commit "Apply the links rule site-wide: no inline vendor links, one Sources line, nofollow" (2026-12-11). The Sources line also names no specific pages | 3.6 + 0.8 + 0.75 |
| E1 | The publisher's own captures of the product in use | `page-structures.md` 1.4: review images show the public product page or homepage (this page only shows logos) | 2.3 |
| X2 | Pricing as a real `<table>` with a header row | The review template builds the grid from divs | 0.8 |
| V5 (not applied) | n/a | `excluded-vendors.md` excludes GitHub apart from Copilot. The page names "GitHub PRs" as an integration. Decide whether integration mentions are allowed | veto risk (cap at 59) |
| T4 | A visible disclosure that sponsorship never changes the ranking | Banned policy phrases (no pay-for-rank wording). No commercial links were found, so I rated it N/A | 0 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro + verdict | 9 | 8 | 5 | 9 | 7.8 | Doesn't mention the rename to Grok Build |
| The review | 7 | 7 | 6 | 8 | 7.0 | Quotes the features page but has no link. Feature list overlaps with Pros |
| Pricing | 9 | 9 | 5 | 9 | 8.0 | Teams row can't be checked. No link to the plans page or note of the grok.com redirect |
| Pros and cons | 8 | 8 | 4 | 7 | 6.8 | Cons are real. Pros repeat earlier lists |
| Score breakdown | 8 | 7 | 3 | 8 | 6.5 | Weights shown but no reason for each score |
| Alternatives | 5 | 6 | 2 | 8 | 5.3 | One-liners with no comparison |
| FAQs | 9 | 9 | 5 | 9 | 8.0 | Missing the rename and certification questions |
| Sources | 4 | 5 | 3 | 7 | 4.8 | Generic line with no named pages. The author bio is inside it |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free $0/month, limited agent and Chat requests | "Free $0 /month ... Limited Chat requests Limited Grok Build agent requests" | https://grok.com/pricing (cursor.com/pricing redirects here) | Correct |
| 2 | Plus $8/month, shared usage pool, Grok models only | "Plus $8 /month ... Shared AI usage pool"; plans "not include an allowance for third-party models" | grok.com/pricing | Correct |
| 3 | Premium $30, 4x Plus usage, cloud agents, automations, AI code reviews | "4x more usage compared to Plus ... AI code review Cloud agents & automations" | grok.com/pricing | Correct |
| 4 | Super $100, 15x; Ultra $200, 50x | "Super $100 ... Ultra $200"; "Usage Limited Basic 4x Plus 15x Plus 50x Plus" | grok.com/pricing | Correct |
| 5 | Teams $30+/user/month with SAML/OIDC SSO | Teams tab renders by JavaScript, not in the raw HTML | grok.com/pricing | Unknown |
| 6 | Enterprise: SCIM and SSO | "SSO & SCIM Bring your identity provider." (Enterprise section) | grok.com/pricing | Correct |
| 7 | Usage refreshes weekly; top-offs if you run out | "Your allowance refreshes weekly ... you can keep going with top-ups" | grok.com/pricing FAQ | Correct |
| 8 | Third-party models billed separately at API list price | "Third-party models remain available in Grok Build at API l[ist price]" | grok.com/pricing | Correct |
| 9 | Bugbot runs AI review in the background on new PRs; custom rules | "Bugbot automatically runs AI code review in the background on new PRs"; "Bugbot Rules allows you to define cust[om rules]" | https://cursor.com/bugbot | Correct |
| 10 | Features quote "Agents use their own computers to build, test, and demo features" | Same sentence on the homepage | https://cursor.com/en-US | Correct |
| 11 | "Cursor is an AI code editor and coding agent" (the product name as sold) | "Cursor is now Grok Build. Designed for teams and agents to build software together." | cursor.com/en-US, cursor.com/security | Outdated (renamed after the Nov 15 check) |
| 12 | Privacy mode: code not used for training | Privacy Mode section exists ("can be enabled in settings or by a team or enterprise admin"). The exact wording on training was not in the fetched text | https://cursor.com/security | Unknown |

Totals: 9 Correct / 0 Wrong / 1 Outdated / 0 Unsupported / 2 Unknown.

## Area details
### 1. Trust and accuracy: 7.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Partial | Claim 11 is Outdated: the page doesn't mention "Cursor is now Grok Build". No buyer fact is Wrong | G |
| T2 | Fail | Signals: 15 blocks with numbers, 0 with a citation; 0 external links in the text (only the Download and Pricing buttons) | G |
| T3 | Pass | "Plus plan is limited to Grok models." / "SSO needs the Teams plan or higher." (Cons) | G |
| T4 | N/A | No affiliate or sponsored links, no paid slot (signals: rel=sponsored 0, affiliate URLs none) | G, H |
| T5 | Pass | No superlatives. "a strong agent-first editor for teams, held back by a confusing plan lineup" (intro) | G |
| T6 | Pass | Visible date 2026-11-15. Dec 11 commits changed only links and did not bump the date (honest). JSON-LD gap: see F2 | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | The only images are logos and the author photo (signals: 4 images, 3 empty alt) | G |
| E2 | Partial | "each criterion is rated 1 to 10 from vendor docs, then weighted" plus a date. The sources aren't named one by one | G |
| E3 | Partial | "engineering teams that need SSO and seat controls" is backed by a doc fact, not by evidence of use | G |
| E4 | Partial | Real cons ("Plans mix in unrelated X and Grok perks") but no rename, ownership or migration analysis | G |
| E5 | Pass | "held back by a confusing plan lineup that now bundles Grok perks" got no exact match on the web | G |
| E6 | Pass | Own weighted score breakdown against a published rubric ("Agent capabilities 30% 9.0") | G |

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | "Cursor review 2026": accurate, current year | G |
| H2 | Pass | Verdict in the intro at under 11% of the text | S |
| H3 | Pass | 70 words before the first H2 | O |
| H4 | Partial | Price, cons and FAQs are there. No "not for", and the Teams price can't be checked | G |
| H5 | Pass | Verdict, pros and cons, pricing and a score: the review format | G |
| H6 | Pass | Only a submission CTA at the end | G |

### 4. Reviews guidance (review): 5.6/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Verdict up front | Pass | "Cursor is a strong agent-first editor for teams..." | G |
| For and not for | Partial | "Who it's for" only | G |
| Evidence of use | Fail | Docs-based, no captures | G |
| Pros and cons | Pass | 4 pros, 4 cons | G |
| Pricing with date | Pass | "checked on November 15, 2026" | G |
| How it changed | Fail | No mention of the rename, the SpaceX ownership or the plan overhaul | G |
| Compared with alternatives | Partial | Three one-liners ("Claude Code Anthropic's terminal coding agent.") | G |
| Links to resources | Partial | Download and Pricing buttons only; the Sources line names no pages | G |

### 5. Question coverage: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Partial | Title, H1 and meta have the keyword. Signals: "H2s with all its words: 0" | S |
| Q2 | Partial | 8.5 of 12 = 71% | S |
| Q3 | Pass | Answers sit in FAQ H3s and the pricing grid | S |
| Q4 | Pass | All sections are on topic | G |
| Q5 | Pass | /cursor-review/ | S |

### 6. AI extractability: 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 651 main words in the raw HTML; verdict, prices and score present | S |
| X2 | Partial | "comparison built from divs, not <table>" | S |
| X3 | Pass | No section opens with a pronoun | S |
| X4 | Pass | "Cursor is an AI code editor and coding agent with cloud agents, a CLI and PR review." | S |
| X5 | Partial | Prices and limits are specific but have no citation next to them (signals) | S? |
| X6 | Pass | Signals: no hype words | S |

### 7. Expertise and authorship: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Sameer Misger Updated NOV 15, 2026" | G |
| A2 | Pass | Links to /authors/sameer-misger/ (exists) | G |
| A3 | Partial | Correct terms (SAML/OIDC, SCIM) but shallow: 3 min read | G |
| A4 | Pass | Modest bio: "Java developer since 2012, now building AI-first." | G |
| A5 | Pass | Dev tools review on a dev tools site | G |

### 8. Writing and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 2 of 15 over the cap (46 words; the bio has 3 sentences) | H |
| W2 | Pass | 0 em dashes, no banned words | H |
| W3 | Pass | None found | G |
| W4 | Partial | Agent surfaces appear in Why it scores well, Standout features, Integrations and Pros | H |
| W5 | Pass | Review layout with labelled fields | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 | Pass | Updated NOV 15, 2026 | G |
| F2 | Fail | JSON-LD has `datePublished` 2026-11-14 and no `dateModified` | G |
| F3 | Pass | 26 days old | S |
| F4 | Pass | "checked on November 15, 2026" | H |
| F5 | Pass | 2026 is the current year | G |

### 10. On-page SEO: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 | Pass | "Cursor review 2026 \| TheDevEdit" | G |
| S2 | Pass | Specific: plans, SSO, score, check date | G |
| S3 | Pass | One H1, no skipped levels | G |
| S4 | Pass | Points at itself | G |
| S5 | Pass | Article, Person and FAQPage parse (dateModified: see F2) | G |
| S6 | Pass | Decorative logos have empty alt; the author photo has alt text | G |
| S7 | Partial | Links to two list pages only; the existing review and vs pages aren't linked | G |

## Sub-questions
Source: one WebSearch ("Cursor review 2026 Grok Build") plus inferred. I did not run a curl of top-result headings. Marked per row.
| Sub-question | Answered? | Where |
|---|---|---|
| How much does Cursor cost? (inferred) | 1 | Pricing |
| Is Cursor free? (inferred) | 1 | FAQ |
| Does Cursor support SSO? (inferred) | 1 | FAQ |
| Which models can it use? (search) | 1 | FAQ |
| Does Cursor train on my code? (inferred) | 1 | FAQ |
| How do usage limits work? (search) | 1 | FAQ |
| Is Cursor worth it? (search) | 1 | Verdict, score |
| Cursor vs GitHub Copilot (search) | 0.5 | Alternatives one-liner |
| Cursor alternatives (inferred) | 0.5 | Alternatives |
| How much does Bugbot cost? (inferred) | 0.5 | Pros (plan only, no price) |
| Is Cursor SOC 2 certified? (inferred) | 0 | n/a |
| Is Cursor now Grok Build? (search) | 0 | n/a |

## Off-page (not scored)
- `"thedevedit" -site:thedevedit.com` found nothing about the site. The rater guidelines (3.3.5) treat no reputation information for a small site as neutral. I did not run an author-name search.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
