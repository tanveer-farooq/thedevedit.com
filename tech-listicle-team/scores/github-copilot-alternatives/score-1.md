# Article score: The 7 best GitHub Copilot alternatives for 2026

Source: github-copilot-alternatives/index.html · Type: alternatives · Primary query: github copilot alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 59/100 (Needs work)
Capped from 77 by V2: three wrong buyer facts (Kiro SCIM, Cline certification, Antigravity training statement). Without the cap the page would score 77 (Good).
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page: no search engine or AI answer engine can show or cite this page until `noindex` is removed.

Gate details (signals): local file, canonical `https://thedevedit.com/github-copilot-alternatives/`, robots.txt in the repo allows Googlebot, Bingbot and every AI crawler checked, 3,048 main words in the raw HTML. HTTP and X-Robots-Tag were not checked (local file).

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 5.0 | 9.0 | G, H | Normal | Three absence claims (Kiro SCIM, Cline certification, Antigravity training) contradicted by the vendors' own pages; no links to sources |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | No evidence of use (expected under the docs-based method; screenshots are off the alternatives layout) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None |
| 4 | Fit with Google's reviews guidance | 12 | 6.3 | 7.5 | G | Normal | No recent changes per tool (Cursor became Grok Build on Nov 30, 2026) |
| 5 | Coverage of the question | 10 | 9.0 | 9.0 | S, G | Normal | Enterprise and open-source answers are scattered in Pros/Cons, not under a heading or FAQ |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None (citations counted at T2) |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | Normal (A4 Unknown) | Author credentials not confirmable from outside sources |
| 8 | Writing quality and house style | 6 | 7.5 | 4.5 | H, G, O | Normal | Repeated facts across fields; method H2 off the 4.6 pattern |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | Normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | Normal | None |
| | **Total** | **100** | | **77.4 → 77, capped to 59** | | | |

## Vetoes
- **V2 Wrong buyer fact (3 triggers).**
  - Kiro, Cons: "No SCIM or retention controls found in its docs." (also in the opening summary: "no SCIM or retention controls appear in Kiro's docs"). Kiro's changelog (Feb 12, 2026, before the Nov 15 check): "User and group synchronization happens automatically through SCIM provisioning."
  - Cline, Cons: "No retention controls or named certification found today." Cline's trust center (trust.cline.bot) lists under Compliance: "SOC 2", "GDPR".
  - Google Antigravity, Cons: "No SCIM, training statement or named certification found." Antigravity's pricing page, Gemini Team and pay-as-you-go plans: "By default, your company data is not used for AI model training". Both blocks are marked "Rolling out", so this may be new since Nov 15, but no dated source shows that, so it counts as Wrong.
- V1, V3, V4, V5, V6: none. No testing claims ("We did not install or run any of them"). No sponsored or affiliate links (rel=sponsored 0, Visit buttons are `nofollow noopener`). H1 count 7 matches 7 listings. The signals flag "GitHub" in the Why section: it names "GitHub AI Credits", Copilot's own billing unit, which the GitHub Copilot exception covers. Not a V5.

## 3 fastest wins
All three are needed together to lift the cap. With all three done, T1 becomes Partial (only the Outdated Cursor name is left) and the page scores about 79 (Good).

1. Kiro SCIM: +0.75 pts (+6 cap lift, shared) · S · Kiro listing, Cons bullet 3, and the opening summary paragraph 2.
   Paste-ready (replaces "No SCIM or retention controls found in its docs."): "No retention controls found in its docs."
   Paste-ready (replaces summary sentence 2): "Kiro Free tier inputs may be stored up to 60 days, and no retention controls appear in Kiro's docs."
   Optional (Pros, R1): "Okta and Entra ID sync users through SCIM provisioning." (kiro.dev/changelog/ide/external-identity-provider-support-for-kiro-ide/, Feb 12, 2026, verified 2026-12-16)
2. Cline certification: +0.75 pts (+6 cap lift, shared) · S · Cline listing, Cons bullet 3.
   Paste-ready (replaces "No retention controls or named certification found today."): "No retention controls found; its trust center lists SOC 2 without a report type." (trust.cline.bot, verified 2026-12-16)
3. Antigravity training statement: +0.75 pts (+6 cap lift, shared) · S · Google Antigravity listing, Cons bullet 3.
   Paste-ready (replaces "No SCIM, training statement or named certification found."): "No SCIM or named certification found in its docs."
   Optional (Pros): "Team plans don't use company data for model training by default." (antigravity.google/pricing, verified 2026-12-16)

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 (1 of 4 fixes) | Remove the wrong "no SCIM" claim (paste-ready above) | Kiro: summary para 2, Cons 3 | +0.75 (+6 of 18 cap lift) | S |
| 2 | T1 (2 of 4 fixes) | Name the SOC 2 listing (paste-ready above) | Cline: Cons 3 | +0.75 (+6) | S |
| 3 | T1 (3 of 4 fixes) | Remove the wrong "no training statement" claim (paste-ready above) | Antigravity: Cons 3 | +0.75 (+6) | S |
| 4 | T5 | Soften the "only" claims. Paste-ready (replaces Cline "Why we picked it" sentence 1): "Cline is the only pick here with a documented self-hosted Enterprise plan, covering VPC, on-prem and air-gapped setups." Paste-ready (replaces FAQ "The others run as managed services."): "The other picks rely on hosted services, though Zed lists Ollama among its model providers." | Cline "Why we picked it"; FAQ "Which Copilot alternative can I self-host?" (and its JSON-LD copy) | +1.5 | S |
| 5 | Q3 | Add a 5th FAQ (house allows 4 to 5) and its JSON-LD twin. Paste-ready: Q "Which GitHub Copilot alternative suits enterprise teams?" A: "Cursor and Claude Code fit best on admin controls. Cursor holds SOC 2 Type II and ISO/IEC 27001:2022, and Claude Code Enterprise adds SCIM, audit logs and custom retention. Cline suits teams that must self-host, while Zed doesn't offer SSO or SCIM yet." (facts already on the page; Cursor certs verified at cursor.com/security 2026-12-16) | FAQ, after "Can I bring my own model keys?" | +1.0 | S |
| 6 | F2 | Add `"dateModified": "2026-11-15"` to the Article JSON-LD now. When the fixes above go in, set the visible "Updated" date and `dateModified` to the edit date together | JSON-LD, after `datePublished` | +0.8 | S |
| 7 | R5 | Add one dated "what changed" fact per tool to each Pricing field or summary para 2. Verified today: Cursor renamed Grok Build (Nov 30, 2026); Kiro added Okta and Entra ID sign-in with SCIM (Feb 12, 2026); Antigravity added Gemini Team plans from $20/seat/mo billed annually, "Rolling out". `[NEEDS SOURCE: dated change for Codex, Claude Code, Cline, Zed]` | Each listing | +1.5 | M |
| 8 | E6 | Turn the price note into same-tier data. Paste-ready (new sentence in the price-note strip): "Lowest team seat per month: Copilot Business $19, Claude Team Standard $20 (annual), Codex Business $20 (annual), Kiro teams $20, Gemini Team $20 (annual), Cursor Teams $30, Zed Business $30." (vendor pricing pages, verified 2026-12-16) | Switching from card, bottom strip note 1 | +1.17 | M |
| 9 | W3 | Capitalise and name the subject in the Why items. Paste-ready: "Copilot's Free plan includes "2,000 completions per month", which daily users can run through." and "Copilot's enterprise audit log "retains events for the last 180 days", which can fall short of longer review windows." (research.md, 2026-11-15) | Why teams look…, items 02 and 03 | +0.5 | S |
| 10 | W4 | Say each fact once. Claude Code: the Free-plan exclusion appears 4 times. Paste-ready (replaces the Pricing field): "As of Nov 2026, Pro is $17/mo billed annually or $20 monthly; Team Standard is $20/seat/mo annually; Enterprise is $20/seat/mo annually plus usage at API rates." (claude.com/pricing, verified 2026-12-16). Codex: drop "unlike Cursor or Copilot" repeat from Cons 1 or the Stay-with line | Claude Code Pricing; Codex Cons 1 | +0.5 | S |
| 11 | W5 | Match page-structures 4.6 and 4.3. Paste-ready H2: "7 GitHub Copilot alternatives, one set of criteria" (no full stop). Quick-pick labels are capped at 20 characters: "Best for ChatGPT subscribers" (28) and "Best for self-hosting" (21) run over; e.g. "Best for ChatGPT users" is still 22, so `[NEEDS HUMAN INPUT: shorter label wording]` | Method H2; quick-pick cards | +0.5 | S |
| 12 | T1 (4 of 4 fixes) | Note the rename. Paste-ready (replaces Cursor summary para 1): "Cursor, renamed Grok Build on Nov 30, 2026, is an AI code editor and a GitHub Copilot alternative for teams wanting completions, local and cloud agents in one editor. Cursor ranks #1 of 7 GitHub Copilot alternatives on our rubric." (grok.com/news/cursor-is-now-grok-build, verified 2026-12-16). Also note plans now sit on "The X Subscription" (docs.grok.com pricing page); Plus $8 and Teams $30+ still hold | Cursor listing, summary and Pricing | +0.75 | M |
| 13 | R1 | Rate every tool on the same admin factors: state SSO, SCIM and deployment for each in Pros/Cons (Antigravity SSO and Codex SCIM tier are unclear today) `[NEEDS SOURCE: Antigravity SSO]` | Each listing, Pros/Cons | +0.75 | M |
| 14 | R8 | Explain the order in words, which the house allows: one line on why each pick sits above the next (for example why Codex beats Claude Code) `[NEEDS SOURCE: research.md rubric totals]` | Method section or short answer | +0.75 | M |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2, R6 | Factual tool claims linked to primary sources (pricing, docs, trust centers); signals: 30 blocks with numbers, 0 with a citation; Sources section has no URLs | page-structures 0 "Links and sources" (2026-12-11): no inline vendor links; the linked source list is for review pages only | 3.0 (T2) + 0.75 (R6) |
| T4 | A visible disclosure line | Alternatives layout "Not on the page: … a trust line"; the "No sponsored placements or affiliate links on this page." line is a review-only rule (2026-12-14). Never use pay-for-rank wording (banned phrases) | 1.5 |
| E1, E3 | Publisher's own captures of each product in use, and first-hand backing for each "best for" | Alternatives layout "Not on the page: … screenshots"; docs-based method. `[NEEDS HUMAN INPUT: real dated captures from a free tier or trial, only if the author actually makes them]` | 2.33 (E1) + 1.17 (E3) |
| E2 | Number of tools considered and how they were scored | page-structures 4.6: "No weights or scoring arithmetic; those stay in research.md" (count of candidates is not on the layout either) | 1.17 |
| R3 | A comparison with numbers across the decision factors (SSO, SCIM, deployment, agent jobs) | page-structures 4.2: table has Rank, Tool, Pricing only, "No other columns" | 0.75 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Switching card + short answer | 9 | 8 | 4 | 9 | 7.5 | No links; Cursor row doesn't mention the Grok Build rename |
| Cursor | 9 | 8 | 5 | 8 | 7.5 | Renamed Grok Build on Nov 30; plans now sold through The X Subscription |
| OpenAI Codex | 9 | 9 | 6 | 8 | 8.0 | "No inline completions" stated three times |
| Claude Code | 9 | 9 | 6 | 7 | 7.8 | Free-plan exclusion stated four times |
| Kiro | 8 | 9 | 4 | 8 | 7.3 | Wrong "no SCIM" in summary and Cons |
| Cline | 8 | 9 | 4 | 8 | 7.3 | Wrong "no named certification"; "only pick" overstated |
| Zed | 9 | 9 | 7 | 8 | 8.3 | No recent-change context |
| Google Antigravity | 8 | 8 | 5 | 8 | 7.3 | "No training statement" contradicted; misses Gemini Team plans from $20 |
| Why teams look for a GitHub Copilot alternative | 8 | 5 | 6 | 8 | 6.8 | Items 02 and 03 open "the Free plan…" without naming Copilot |
| Seven alternatives, one set of criteria. | 8 | 8 | 5 | 9 | 7.5 | No count of tools considered; H2 off the 4.6 pattern |
| FAQs about GitHub Copilot alternatives | 9 | 8 | 5 | 9 | 7.8 | "The others run as managed services" overstated; no enterprise question |
| Sources | 5 | 6 | 2 | 7 | 5.0 | Names kinds of pages only, no URLs (house rule) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Cursor "Plus is $8/mo with Grok models only; Teams is $30+/user/mo" (#1 pick) | "Plus $8/mo"; Plus runs first-party models "without … third-party models"; "Teams $30, $100, or $200 per seat/mo" | https://docs.grok.com/build/agents-window/help/account-and-billing/pricing (cursor.com/pricing now 308-redirects to grok.com/pricing) | Correct |
| 2 | Product named "Cursor" throughout | "Cursor becomes the Grok Build desktop app" (30 Nov 2026) | https://grok.com/news/cursor-is-now-grok-build | Outdated |
| 3 | Cursor "Holds a "SOC 2 Type II" attestation and ISO/IEC 27001:2022" | "Cursor holds AIUC-1, ISO/IEC 27001:2022, and ISO/IEC 42001:2023 certifications, along with a SOC 2 Type II attestation." | https://cursor.com/security | Correct |
| 4 | Codex "Go is $8/mo; Plus $20/mo; Business $20/user/mo annual, $25 monthly" | "Go … $8 /month"; "Plus … $20 /month"; "Business … $20 / user / month* … $25 per user per month when billed monthly" | https://learn.chatgpt.com/docs/pricing | Correct |
| 5 | Claude "Pro is $17/mo billed annually or $20 monthly; Team Standard is $20/seat/mo annually"; Free excludes Claude Code | "$17 Per month with annual subscription discount … $20 if billed monthly"; Standard seat "$20 Per seat / month if billed annually"; Free: "Claude Code No" | https://claude.com/pricing | Correct |
| 6 | Kiro "Free includes 50 credits/mo; Pro is $20/user/mo … add-on credits cost $0.04 each"; GovCloud about 20% higher | "KIRO FREE $0 per month 50 credits"; "KIRO PRO $20 per user / month"; "$0.04/credit"; GovCloud "approximately 20% higher" | https://kiro.dev/pricing/ | Correct |
| 7 | Kiro "No SCIM or retention controls found in its docs" | "User and group synchronization happens automatically through SCIM provisioning." (Feb 12, 2026) | https://kiro.dev/changelog/ide/external-identity-provider-support-for-kiro-ide/ | Wrong (buyer fact) |
| 8 | Cline "No retention controls or named certification found today" | Trust center, Compliance: "SOC 2", "GDPR" (page renders by JavaScript; read with WebFetch) | https://trust.cline.bot/ | Wrong (buyer fact) |
| 9 | Zed "Pro is $10 per month with $5 of tokens … +10%; Business is $30 per seat"; SSO not available; "working toward SOC2 Type 1" | "$10 per month … $5 of tokens included"; "API list price +10%"; "$30 per seat, per month"; "SSO, SAML, and SCIM are planned but not currently available."; "working toward SOC2 Type 1 certification" | https://zed.dev/pricing, https://zed.dev/docs/soc2 | Correct |
| 10 | Antigravity "individual plan is free with unlimited Tab completions, and Gemini Enterprise Standard/Plus starts at $30/seat/mo" | "$0/month"; "All plans receive … Unlimited Tab completions"; Gemini Enterprise "Starting at $30 USD Per seat per month billed annually" | https://antigravity.google/pricing, https://antigravity.google/docs/plans | Correct (but Gemini Team plans now start at $20, see fix 7) |
| 11 | Antigravity "No SCIM, training statement or named certification found" | "By default, your company data is not used for AI model training" (Gemini Team and pay-as-you-go, "Rolling out") | https://antigravity.google/pricing | Wrong (buyer fact; may be new) |

Also checked (reference tool, not counted): GitHub Copilot "Pro $10/mo; Business $19/seat/mo; Free tier (2,000 completions/mo)" matches github.com/features/copilot/plans and docs.github.com ("$19 USD per granted seat per month"). Correct.

Totals: 11 checked. Correct 7 · Wrong 3 · Outdated 1 · Unsupported 0 · Unknown 0.

## Area details

### 1. Trust and accuracy: 5.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 | Fail | 3 Wrong buyer facts (claims 7, 8, 11) and 1 Outdated (claim 2). Also V2 | G |
| T2 | Fail | Signals: "Blocks with numbers: 30, with a citation or link in the same block: 0"; Sources: "We built this page from each vendor's official pricing pages…" with no URLs. House-rule conflict | G |
| T3 | Pass | Real drawbacks per tool, e.g. Cursor: "Plus: "Only Grok models are available on this plan""; Zed: "SSO, SAML, and SCIM are planned but not currently available." (wrong absence cons counted at T1) | G |
| T4 | Partial | No commercial links (rel=sponsored 0, affiliate URLs none), but signals "Disclosure text: none found". House-rule conflict | G, H |
| T5 | Partial | Cline: "Cline is the only pick you can run inside your own network"; FAQ: "The others run as managed services." Zed is a desktop editor whose own Integrations line lists Ollama | G |
| T6 | Pass | Visible "Updated NOV 15, 2026" is older than later layout edits (git: Nov 30 summary rewrites, Dec 5 integrations, Dec 11 links), not newer; no bumped date. Missing `dateModified`: see F2 | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | No product captures; only logos (19 decorative). "We did not install or run any of them". House-rule conflict | G |
| E2 | Partial | Method: "On November 15, 2026 we reviewed each tool's official docs, pricing pages and security pages" plus 5 criteria; no count of tools considered | G |
| E3 | Partial | Each pick has a reason plus a doc quote, e.g. Kiro: "the Free tier "includes 50 credits per month" and Pro is $20"; no first-hand evidence | G |
| E4 | Pass | "Stay with GitHub Copilot if" per tool; limits found in docs, e.g. "GovCloud pricing runs about 20% higher than commercial regions." | G |
| E5 | Pass | Two own sentences searched in quotes ("Copilot runs inside other editors, while Cursor, Kiro and Zed ship their own editor"; "Cursor is stronger on admin controls, while Copilot works across more existing editors"): no matches elsewhere | G |
| E6 | Partial | Table copies each vendor's entry plan into one grid ("Plus $8/mo", "Pro $17/mo annual", "Pro $20/user/mo"); no same-tier normalisation | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 | Pass | H1 "The 7 best GitHub Copilot alternatives for 2026"; 7 listings. The year goes stale on Jan 1, 2027 | G |
| H2 | Pass | Table with best-for labels at 3.2%, short answer before the first H2 (11.2%) | S |
| H3 | Pass | About 100 words (dek and byline) before the table | G, O |
| H4 | Pass | Price, "Who it's for", "Stay with GitHub Copilot if", cons and a price table for every tool | G |
| H5 | Pass | Switch-from layout with Switch if / Stay with per tool | G |
| H6 | Pass | No ads or sponsor slots | G |

### 4. Fit with Google's reviews guidance (alternatives): 6.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 | Partial | Criteria listed ("Checks for SSO, SCIM, audit logs…"), but not every tool states each (Antigravity SSO, Kiro SCIM wrong) | G |
| R2 | Pass | Best-for labels and "Switch if" lines differ per tool | G |
| R3 | Partial | Table compares price only. House-rule conflict | G |
| R4 | Pass | 3 Pros and 3 Cons for all 7 | G |
| R5 | Fail | No versions, changelog dates or plan changes for any tool; Cursor's Nov 30 rename absent (rename itself counted at T1) | G |
| R6 | Partial | Visit buttons and 2 review links; no docs or pricing links. House-rule conflict | G |
| R7 | Pass | Opening summaries name the tool, its role, rank, a price and a limit | G |
| R8 | Partial | "#1 … covers all six agent jobs we check"; no reason given for #2 to #7 order | G |

### 5. Coverage of the question and sub-questions: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 | Pass | Exact keyword in title, H1, meta and 3 H2s (signals) | S |
| Q2 | Pass | 9 of 11 = 82% (table below) | S |
| Q3 | Partial | Enterprise controls and open-source status sit in Pros/Cons bullets, not under a heading or FAQ | S |
| Q4 | Pass | All sections serve the switch decision | G |
| Q5 | Pass | `/github-copilot-alternatives/` | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 | Pass | 3,048 main words in raw HTML; one script tag | S |
| X2 | Pass | Real `<table>` with `<thead>`, caption H2 "GitHub Copilot alternatives compared" | S |
| X3 | Pass | Headings name tools; signals: no section opens with a pronoun | S |
| X4 | Pass | "Cursor is an AI code editor and an alternative to GitHub Copilot for…" | S |
| X5 | Pass | Specific prices and limits in every listing; missing citations counted at T2 | S? |
| X6 | Pass | Signals: no hype or banned words | S |

### 7. Expertise and authorship: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 | Pass | "Sameer Misger Updated NOV 15, 2026" | G |
| A2 | Pass | `/authors/sameer-misger/` exists: "Application Development Team Lead at IST Networks, building software since 2012" | G |
| A3 | Pass | SCIM, OIDC, MCP, VPC, air-gapped, credit pooling used correctly | G |
| A4 | Unknown | Bio names an employer and certifications; LinkedIn not fetchable; no outside mentions found. Git shows a batch re-credit (Dec 1, "Credit every page to Zaid Bin Ashraf or Sameer Misger"), which is not evidence of an invented persona | G |
| A5 | Pass | Developer tools site | G |

### 8. Writing quality and house style: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 | Pass | 1 of 79 paragraphs over cap (author bio, 3 sentences) | H |
| W2 | Pass | 0 em dashes, no banned words | H |
| W3 | Partial | Why items: "the Free plan includes…", "the enterprise audit log…" start lowercase; H2 ends with a full stop | G |
| W4 | Partial | Claude Code Free-plan exclusion in summary, Stay with, Pricing and Cons; Codex completions gap 3 times | H |
| W5 | Partial | Method H2 "Seven alternatives, one set of criteria." vs 4.6 "<N> <Tool> alternatives, one set of criteria"; quick-pick labels over 20 characters | H |
| W6 | Pass | 0 invisible characters | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 | Pass | "Updated NOV 15, 2026" | G |
| F2 | Fail | JSON-LD has `datePublished` 2026-11-14 and no `dateModified` | G |
| F3 | Pass | 31 days since update | S |
| F4 | Pass | "Prices checked by hand on Nov 15, 2026" | H |
| F5 | Pass | "for 2026" is current | G |

### 10. On-page SEO and schema: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 | Pass | "Best GitHub Copilot alternatives \| TheDevEdit" (45 chars) | G |
| S2 | Pass | 157 chars, count, criteria and check date | G |
| S3 | Pass | One H1, no skips | G |
| S4 | Pass | Canonical is the page URL | G |
| S5 | Pass | Headline, author and FAQ text match the page (dateModified: see F2) | G |
| S6 | Pass | 19 empty-alt images are decorative logos beside the tool name | G |
| S7 | Pass | Links to /cursor-review/, /claude-code-review/, /ai-coding-assistants/, /ai-tools/, /open-source-llms/. Live /github-copilot-review/ and /cursor-vs-github-copilot/ are not linked: a cheap add in the FAQ | G |

## Sub-questions
Source: WebSearch for "github copilot alternatives" plus H2/H3 headings of digitalocean.com and ionos.com (upwork.com returned no headings). Keyword memory Fan-out was empty, so this list is new.

| Sub-question | Answered? | Where |
|---|---|---|
| What is the best GitHub Copilot alternative? (search) | 1 | Short answer |
| What is the best free GitHub Copilot alternative? (search) | 1 | FAQ |
| How much do the alternatives cost compared with Copilot? (search) | 1 | Switching from table |
| Is Cursor better than GitHub Copilot? (search) | 1 | FAQ |
| Which Copilot alternative can I self-host? (search) | 1 | FAQ |
| Which alternatives work in my IDE (VS Code, JetBrains)? (search) | 0.5 | Integrations lines; JetBrains only implied |
| How do I choose a GitHub Copilot alternative? (search) | 0.5 | Method criteria, not written as buyer advice |
| Which alternative suits enterprise teams (SSO, SCIM, compliance)? (inferred) | 0.5 | Scattered in Pros/Cons |
| Can I bring my own model keys? (inferred) | 1 | FAQ |
| Why do teams switch from Copilot? (search) | 1 | Why teams look… |
| Is there an open-source Copilot alternative? (search) | 0.5 | Cline and Zed called open-source in listings only |

Score: 9 of 11 = 82%.

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` and `"Sameer Misger" thedevedit` returned nothing about the site or author. Rater guidelines 3.3.5: no reputation information for a small site is neutral.
- Rankings and AI citations: not measurable while the page is `noindex`. Ahrefs not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
