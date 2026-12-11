# Article score: The 7 best AI coding assistants for 2026

Source: https://thedevedit.com/ai-coding-assistants/ · Type: tools · Primary query: ai coding assistants (given) · Scored: 2026-12-05 · Rubric v1 · Cycle 1

## Overall: 59/100 (Needs work)
Capped from 76 by V2 (a wrong certification fact in the GitHub Copilot card). Without the cap the page would score 76 (Good).
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page: no search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): HTTP 200, canonical points at itself, robots.txt allows Googlebot, Bingbot and every AI crawler checked, 2,617 main words in the raw HTML. The script labels this "BLOCKED"; the only blocker is the house `noindex`, so it is BLOCKED BY CHOICE.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 5.8 | 10.4 | G, H | Normal | Copilot con says no named certification; GitHub says SOC 2 Type II and ISO 27001 cover Copilot Business and Enterprise |
| 2 | Experience and originality | 14 | 5.0 | 7.0 | G | Normal | Images are captures of public marketing pages; no evidence of use (expected under the docs-based method) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.9 | G, S, O | Normal | No "who should skip it" line per tool |
| 4 | Fit with Google's reviews guidance | 12 | 7.5 | 9.0 | G | Normal | No recent changes: Cursor became Grok Build on Nov 30, 2026 and the page doesn't say so |
| 5 | Coverage of the question | 10 | 9.0 | 9.0 | S, G | Normal | "Cursor or Copilot?" and enterprise admin questions not answered directly |
| 6 | Easy for AI answer engines to extract | 10 | 8.3 | 8.3 | S | Normal | FAQ self-host answer attributes Cline's VPC and air-gapped setup to Cursor when lifted |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | Normal (A4 Unknown) | Author identity not confirmed by any outside source |
| 8 | Writing quality and house style | 6 | 6.7 | 4.0 | H, G, O | Normal | Same facts repeated in fields and FAQ; "How we rank" note printed twice |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, S, H | Normal | None on dates (staleness of content is scored in areas 1 and 4) |
| 10 | On-page SEO and schema | 4 | 8.6 | 3.4 | G | Normal | No internal links to the live Cursor, Copilot and Claude Code reviews or the comparison page |
| | **Total** | **100** | | **76.0 → 76, capped to 59** | | | |

## Vetoes
- **V2 Wrong buyer fact (certification).** GitHub Copilot card, Cons: "No retention control or named certification found in Copilot pages." GitHub's own changelog says Copilot Business and Enterprise are covered by its SOC 2 Type II reports and its ISO 27001 scope (claim 4 below). The certification half of the bullet is wrong.
- V1, V3, V4, V5, V6: none found. No testing claims (signals), every Visit link carries `rel="sponsored"` with a disclosure on the page, the H1 count (7) matches the 7 cards, no excluded vendor appears (Cursor and GitHub Copilot are allowed exceptions).

## 3 fastest wins
T1 has three failed spot-checks (claims 1, 4 and 8). It moves to Partial when any two are fixed and to Pass when all three are, so each of these wins carries a +1.0 share of T1's 3.0 points.

1. Fix the Copilot certification con: lifts the V2 cap (59 → 76 on its own), plus a +1.0 T1 share · S · GitHub Copilot card, Cons bullet 1 and Pros bullet 3
   Paste-ready (Cons bullet 1, replaces "No retention control or named certification found in Copilot pages."): "No admin retention control found in Copilot docs."
   Paste-ready (Pros bullet 3, replaces "Every tier, Enterprise included, has a published seat price.", which the Pricing field already says): "Business and Enterprise in scope for SOC 2 Type II, ISO 27001.[n]"
   Sources to add: https://github.blog/changelog/2024-12-06-the-latest-github-and-github-copilot-soc-reports-are-now-available/ and https://github.blog/changelog/2024-06-03-github-copilot-compliance-soc-2-type-1-report-and-iso-iec-270012013-certification-scope/
   Note: research.md docked Copilot one Admin point for "a named compliance certification". Restoring it gives 9.65 unrounded against Cursor's 9.70, so the order holds. [NEEDS HUMAN INPUT: re-run the internal rubric line for Copilot.]
2. Remove the "only" overclaim for Cline: +2.5 pts (T5 +1.5, T1 share +1.0) · S · Cline card, Why we picked it, sentence 1
   Paste-ready (replaces "Cline is the only pick you can run inside your own network: Enterprise supports VPC, on-prem and air-gapped setups."): "Cline Enterprise runs in your VPC, on-prem or air-gapped, so you control where it runs."
   Source: https://cline.bot/enterprise ("VPC, on-prem, air-gapped. You control where it runs"). Keep the FAQ's narrower "only Cline documents running the whole product" wording.
3. Say Cursor is now Grok Build and correct the Plus wording: +1.75 pts (R5 +0.75, T1 share +1.0) · S · Cursor card: new Overview after the screenshot caption; Cons bullet 1; grid Pricing cell
   Paste-ready (Overview, new): "Cursor announced on Nov 30, 2026 that its AI coding products and SpaceXSI's now share one name, Grok Build. Plans are sold on grok.com, where Plus costs $8 a month."
   Paste-ready (Cons bullet 1, replaces "Plus: "Only Grok models are available on this plan"."): "Plus runs Grok and Composer models only, without Cloud Agents or Bugbot."
   Paste-ready (grid Pricing cell): "Plus $8/mo (Grok and Composer models only); Teams $30+/user/mo"
   Sources: https://forum.cursor.com/t/cursor-is-now-grok-build/179623 and https://docs.grok.com/build/agents-window/help/account-and-billing/pricing (cursor.com/pricing now 308-redirects to grok.com/pricing; update source [5]).
   [NEEDS HUMAN INPUT: keep the entry name "Cursor" or rename it "Grok Build (formerly Cursor)". The homepage still says Cursor; the security page shows "Cursor is now Grok Build".]

After all three: about 81 (Good), with no veto (Trust 8.3, Reviews 8.1).

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | V2, T1 | Replace the Copilot certification con; add the SOC 2 Type II and ISO 27001 pro (text in win 1) | GitHub Copilot card, Cons 1 and Pros 3 | Lifts cap (59 → 76) + 1.0 | S |
| 2 | T5, T1 | Drop "only" from Cline's Why we picked it (text in win 2) | Cline card, Why we picked it | 2.5 | S |
| 3 | R5, T1 | Add the Grok Build overview; fix Plus wording in Cons and grid (text in win 3) | Cursor card; grid row 01 | 1.75 | S |
| 4 | T4 | Put the disclosure next to the first Visit buttons. Paste-ready: "Visit links go to vendor sites, and some earn us a commission. Vendors can't pay for a ranking." | Under THE SHORT ANSWER text, above the 3 quick-pick cards | 1.5 | S |
| 5 | X3, W3 | Rewrite the FAQ self-host answer so "Its" no longer points at Cursor, and delete the duplicate "How we rank" note. Paste-ready answer: "Of the seven, only Cline documents running the whole product in your own environment. Cline Enterprise runs in your VPC, on-prem or air-gapped, and connects to Amazon Bedrock, GCP Vertex, Azure OpenAI or local inference." New paragraph: "Cursor can run cloud-agent tools on self-hosted machines, and Claude Code can run cloud sessions on compute you operate.[n]" (source: https://code.claude.com/docs/en/third-party-integrations). Update the FAQPage JSON-LD to match. In the grid notes, delete the first plain "How we rank: …admin and data from official docs…" span and the "Vendors can't pay…" span after it; keep the bold version. | FAQ "Can I self-host an AI coding assistant?"; grid notes | 1.33 | S |
| 6 | S7, W5 | Link the live reviews and comparison: a "Full review →" link in the summary strip of the Cursor, GitHub Copilot and Claude Code cards (/cursor-review/, /github-copilot-review/, /claude-code-review/), and the FAQ question in fix 8 linking /cursor-vs-github-copilot/. Consider /github-copilot-alternatives/ and the /ai/ hub in raw HTML (the breadcrumb is injected by script). | Cards 01, 02, 04; FAQ | 1.07 | S |
| 7 | E4, H4 | Add one "Skip it if" line per tool (the optional topic field), built only from each card's own cons. Paste-ready: Cursor "Skip it if you need SCIM or audit logs without a custom-priced Enterprise plan." · Copilot "Skip it if you need audit events kept beyond 180 days." · Codex "Skip it if you want inline code completions as you type." · Claude Code "Skip it if you need a free plan or inline completions." · Kiro "Skip it if you need SCIM provisioning, which we did not find in its docs." · Cline "Skip it if you want a fixed monthly price instead of paying for inference." · Antigravity "Skip it if you need cloud agents or pull request review." | Each card, after Who it's for | 2.33 | M |
| 8 | W4, Q2 | Replace FAQs that repeat the body. Swap "Is Claude Code included in the Claude Free plan?" for: "### Cursor or GitHub Copilot?" / "Pick Cursor for one editor with local and cloud agents, and Copilot if your developers use many editors. Our [Cursor vs Copilot] page compares them in full." Then remove repeats: Antigravity Pros 1 (unlimited Tab, also in Why and FAQ), Cline Pros 1 (VPC, also in Why and FAQ), Claude Code Cons 1 (Free exclusion, also in Pricing). [NEEDS SOURCE: a new documented strength or limit for each replaced bullet] | FAQ; Antigravity, Cline, Claude Code cards | 2.0 | M |
| 9 | E2, R8 | Say how many tools were considered and what the "six agent jobs" are. Paste-ready addition to the bold How we rank note: "Agent capability counts six jobs: inline completions, multi-file edits, terminal commands, cloud agents, pull request review, and MCP or extensions." (from research.md, Rubric) [NEEDS HUMAN INPUT: page-structures.md 1.4 keeps the rubric in research.md and publishes criteria names only; approve this exception, and the candidate count (research.md lists 15 non-excluded candidates)] | Grid notes, How we rank | 1.92 | M |
| 10 | E6, R3 | Widen the compiled grid with documented admin facts already in the cards: SCIM (Enterprise / Business / Enterprise / Enterprise / not found / Enterprise / not found), audit logs, and named certification. This is original compiled data (raises E6 and R3, not E1). | Comparison grid | 1.92 | M |
| 11 | E1, E3 | Real captures: screenshots the author takes of each product in use on a free tier or trial, with caption and date, and a line on what was seen. [NEEDS HUMAN INPUT: only if the author actually does this] | Each card's image | 3.5 | L |
| 12 | T2 | Cite the factual lines that carry no source: the 7 leads, "SCIM and audit logs need the custom-priced Enterprise plan." (Cursor), "Enterprise pricing is through sales only." (Codex), "No inline code completions documented…" (Codex, Claude Code), "No SCIM or retention controls found in its docs." (Kiro), "No retention controls or named certification found today." (Cline), "No SCIM, training statement or named certification found." (Antigravity). [NEEDS SOURCE: the pages each absence claim was checked against] | Cards 01 to 07 | 1.5 | M |
| 13 | X2 | Render the comparison as a real `<table>` with a `<thead>` row (the grid is divs). This is a shared Tools template change, so it touches every Tools page. [NEEDS HUMAN INPUT: template decision] | Comparison grid | 0.83 | M |
| 14 | R5 | Add a dated "what changed" fact for the other tools from their changelogs. [NEEDS SOURCE: each vendor's changelog or pricing page] | Overview field, cards 02 to 06 | 0.75 | M |

Points overlap where one fix serves two items; they are not meant to be added up.

## Section by section (LLM-judged)
Score is the mean of four 0 to 10 ratings: answers directly · makes sense lifted out · specifics sourced · free of filler.

| Section | Score /10 | Biggest issue |
|---|---|---|
| Intro and short answer (before first H2) | 7.8 (9·8·5·9) | Three Visit buttons appear before any commission disclosure; no citation in the answer card |
| Best AI coding assistants compared | 7.0 (9·8·5·6) | How we rank note printed twice; Cursor cell still says "Grok models only" |
| 01 Cursor | 7.8 (7·8·7·9) | Silent on the Nov 30, 2026 rename to Grok Build; cited pricing URL now redirects to grok.com |
| 02 GitHub Copilot | 8.0 (8·9·6·9) | Certification con contradicted by GitHub's own SOC 2 Type II and ISO 27001 posts |
| 03 OpenAI Codex | 8.5 (8·9·8·9) | Two cons carry no source |
| 04 Claude Code | 7.5 (8·7·8·7) | "It covers everything we check" opens on a pronoun; Free exclusion said three times on the page |
| 05 Kiro | 8.8 (9·9·8·9) | "One agent powers IDE, CLI, web and mobile" repeats the lead |
| 06 Cline | 8.0 (8·9·7·8) | "only pick you can run inside your own network" overclaims |
| 07 Google Antigravity | 8.3 (8·9·8·8) | Unlimited Tab completions stated in Why we picked it, Pros and FAQ |
| FAQs about AI coding assistants | 6.3 (9·6·4·6) | Self-host answer pins Cline's deployment on Cursor; no citations; three answers repeat the body |
| Sources | 8.7 (n/a·7·10·9) | Cursor source URLs now redirect to grok.com; truncated display URLs |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Cursor: "Plus is $8/mo with Grok models only; Teams is $30+/user/mo" (Pricing; grid) | "Plus $8/mo Base" · "Teams $30, $100, or $200 per seat/mo" · paid plans use "first-party models (Grok 4.7, Grok 4.6, Grok 4.5, and Composer 2.5)" | https://cursor.com/pricing (308 → https://grok.com/pricing); https://docs.grok.com/build/agents-window/help/account-and-billing/pricing | Outdated (minor): prices right; the quoted "Only Grok models" line is gone, Plus also runs Composer 2.5, product renamed Grok Build on Nov 30, 2026 |
| 2 | Cursor holds "SOC 2 Type II" and ISO/IEC 27001:2022 (Pros) | "Cursor holds AIUC-1, ISO/IEC 27001:2022, and ISO/IEC 42001:2023 certifications, along with a SOC 2 Type II attestation." | https://cursor.com/security | Correct |
| 3 | Copilot Free "2,000 completions per month"; Pro $10/mo; Business $19; Enterprise $39 (Pricing; grid) | "2,000 completions per month" · Pro "$ 10 USD per user / month" · "$19 per user per month" · "$39 per user per month" | https://github.com/features/copilot/plans | Correct |
| 4 | Copilot: "No retention control or named certification found in Copilot pages." (Cons) | "Copilot Business and Enterprise are now gaining coverage … represented by a Type II report"; Copilot "included in the scope of … our ISO 27001 certificate" | https://github.blog/changelog/2024-12-06-the-latest-github-and-github-copilot-soc-reports-are-now-available/ ; https://github.blog/changelog/2024-06-03-github-copilot-compliance-soc-2-type-1-report-and-iso-iec-270012013-certification-scope/ | Wrong (certification part; retention part not checked) |
| 5 | Codex: Free for "quick coding tasks"; Go $8/mo; Plus $20/mo; Business $20/user/mo annual, $25 monthly (Pricing) | "Explore Codex capabilities on quick coding tasks." · Go "$8 /month" · Plus "$20 /month" · Business "$20 / user / month*" "*2+ users, billed annually. $25 per user per month when billed monthly." | https://learn.chatgpt.com/docs/pricing | Correct |
| 6 | Claude Code: Free excludes it; Pro $17/mo annual or $20 monthly; Team Standard $20/seat/mo annual (Pricing; FAQ) | "$17 Per month with annual subscription discount … $20 if billed monthly." · Standard seat "$20 Per seat / month if billed annually." · Claude Code row: Free "No" | https://claude.com/pricing | Correct |
| 7 | Kiro: Free 50 credits/mo; Pro $20/user/mo; teams $20/seat; add-on $0.04; GovCloud about 20% higher (Pricing; Cons) | "Free tier with 50 credits, Pro at $20/month" · "$20 per seat / month" · "$0.04 per additional credit" · "GovCloud pricing is approximately 20% higher than commercial pricing" | https://kiro.dev/pricing/ | Correct |
| 8 | "Cline is the only pick you can run inside your own network" (Why we picked it) | Cline: "VPC, on-prem, air-gapped. You control where it runs". Claude Code: "To run Claude Code cloud sessions on compute your organization operates, see self-hosted environments." | https://cline.bot/enterprise ; https://code.claude.com/docs/en/third-party-integrations | Wrong ("only" overclaim; the Cline facts are right) |
| 9 | Antigravity: free plan "without a subscription plan"; Gemini Enterprise from $30/seat/mo or pay-as-you-go with $0 seat fee (Why we picked it; Pricing) | "Experience Antigravity without a subscription plan" · "Standard/Plus plans starting at $30 USD per seat per month" · "Pay-as-you-go plan with $0 seat fee" | https://antigravity.google/pricing/ | Correct |
| 10 | Code Assist individual IDE extensions "stopped serving requests on June 18, 2026" (Antigravity overview; FAQ) | "Starting June 18, 2026, Gemini Code Assist IDE extensions stopped serving requests for the Gemini Code Assist for individuals" | https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals | Correct |

Totals: 7 Correct, 2 Wrong, 1 Outdated, 0 Unknown. Spread: the #1 pick and 6 others.

## Area details

### 1. Trust and accuracy: 5.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Fail | Claim 4 (wrong certification), claim 8 (wrong "only"), claim 1 (outdated wording). A wrong certification also triggers V2. | G |
| T2 Claims sourced | Partial | signals: 71 footnote citations, 34 sources. In the reviews, 65 of 95 factual blocks cite a source (68%); grid and FAQ carry none. | G |
| T3 Cons honest | Pass | Real limits, e.g. Kiro: "GovCloud pricing runs about 20% higher than commercial regions." Copilot: audit log "retains events for the last 180 days" only. | G |
| T4 Commercial relationships disclosed | Partial | All 18 Visit links use `rel="sponsored"`; rail says "Sponsorship never changes a rank, a score or a review." But "Some links earn us a commission." sits under the grid, after three Visit buttons. | G, H |
| T5 No overclaims | Partial | Cline, Why we picked it: "Cline is the only pick you can run inside your own network" (see claim 8). | G |
| T6 Dates honest | Pass | signals: updated 2026-11-15 = JSON-LD dateModified. Git shows edits on Dec 1 and Dec 5 with no date bump, so no false freshness. | G |

### 2. Experience and originality: 5.0/10 (strict)
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | Every image is a public page capture: "Cursor homepage on cursor.com, captured Nov 15, 2026". Shows a visit, not use. | G |
| E2 Method stated | Partial | "How we rank: we compare agent capability, surface coverage, free and entry access, pricing clarity and admin and data controls … not hands-on tests." No candidate count; "six agent jobs" undefined. | G |
| E3 "Best for" picks backed | Partial | "Best for ChatGPT subscribers" backed by a cited doc fact: Plus includes "Codex on the web, in the CLI, in the IDE extension, and on iOS". None first-hand. | G |
| E4 Beyond the vendor's claims | Partial | Doc-found limits ("Free tier inputs may be stored up to 60 days") and one change (Code Assist). No "who should not pick" lines; Cursor rename missed. | G |
| E5 Paraphrase test | Pass | Searched in quotes: "Teams whose developers use different editors and want one assistant and one admin console" and "Teams on AWS that want requirements, design and tasks written before the agent codes". No match elsewhere. | G |
| E6 Original data or visuals | Partial | A dated compiled grid: "Prices checked by hand on Nov 15, 2026 from vendor pricing pages". Only price, free tier, deployment and SSO; no diagrams. | G |

**Honest ways to raise Experience** (scored low because the method is docs-based; that is the honest result):
- **Real captures.** Screenshots the author takes of each product in use, from a free tier or trial, with a caption and date. [NEEDS HUMAN INPUT: only if the author actually does this] Raises E1 and E3.
- **Real background.** A bio line on hands-on work with these tools, only where true. [NEEDS HUMAN INPUT: Sameer's actual use of AI coding assistants, if any] Raises A2 and supports E1.
- **Original compiled data.** Widen the grid with SCIM, audit logs and certification per tool (fix 10), or a dated changelog timeline. Raises E4 and E6, not E1.
- **A clear method.** Candidate count, criteria and the six agent jobs in the How we rank note (fix 9), within what page-structures.md allows. [NEEDS HUMAN INPUT: house-rule exception]

### 3. Helpfulness and intent: 9.2/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | H1 "The 7 best AI coding assistants for 2026"; 7 cards; title "Best AI coding assistants \| TheDevEdit"; no stale year. | G |
| H2 Answer near the top | Pass | Short answer at about 3% of the text: "Cursor is the best AI coding assistant on our rubric"; all 7 picks with best-for lines in the grid at 5.7%. | S |
| H3 No filler before the answer | Pass | About 50 words (eyebrow, H1, dek, facts box) before the answer card; signals intro 142 words includes the answer. | G, O |
| H4 Decide without searching again | Partial | Price, "Who it's for", cons and a grid are present. No "not for" line; "Cursor or Copilot?" leads nowhere. | G |
| H5 Format matches intent | Pass | Ranked list plus comparison grid for a "best X" query. | G |
| H6 Ads don't interrupt | Pass | "SPONSORED SLOT" sits in the right rail (`<aside class="rail">`), nothing between grid and reviews. | G |

### 4. Fit with Google's reviews guidance (tools): 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| R1 Decision factors rated for every tool | Pass | Grid: pricing, free tier, deployment, SSO for all 7. SCIM addressed for all 7, e.g. Kiro "No SCIM or retention controls found in its docs." | G |
| R2 What sets each apart | Pass | Kiro: "Specs suit teams that want a plan before code." Each card carries a distinct best-for tag. | G |
| R3 Comparison with numbers | Partial | Grid numbers: "Pro $10/mo; Business $19/seat/mo Free tier (2,000 completions/mo)". No admin, compliance or limits columns. | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons per card, drawn from vendor docs. | G |
| R5 How each product changed | Fail | Only Antigravity: "stopped serving requests on June 18, 2026". Nothing on Cursor becoming Grok Build (Nov 30, 2026). | G |
| R6 Links to resources | Pass | 34 sources (docs, pricing, trust pages); Visit link on every card. | G |
| R7 Entries stand alone | Pass | Each card: lead, Why, Who, features, integrations, pricing, pros, cons. | G |
| R8 Ranking explained | Partial | "Cursor covers all six agent jobs we check" but the six jobs, and why #2 to #7 sit where they do, are not stated. | G |

### 5. Coverage of the question and sub-questions: 9.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | signals: keyword in title, H1, meta, first 100 words and 3 H2s. | S |
| Q2 Sub-questions answered | Partial | 5 of 10 clearly, 4 partly, 1 not (70% with partly = half). See Sub-questions. | S |
| Q3 Answers easy to find | Pass | Answers sit in labelled H4 fields, the grid or FAQ, not mid-paragraph. | S |
| Q4 Focused | Pass | No section off the query's intent. | G |
| Q5 Slug describes the page | Pass | `/ai-coding-assistants/` | S |

### 6. Easy for AI answer engines to extract: 8.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | signals: 2,617 main words in raw HTML, 1 script tag; picks, grid and prices in markup. | S |
| X2 Real `<table>` | Partial | signals: "comparison built from divs, not <table>", 8 grid rows with a header row. | S |
| X3 Sections stand alone | Partial | Leads open "<Tool> is…". FAQ: "Cursor can run cloud-agent tools on self-hosted machines. Its Enterprise plan runs in your VPC, on-prem or air-gapped" lifts as a Cursor claim. | S |
| X4 Quotable statements | Pass | "Kiro is an AWS development environment that plans features as specs…"; FAQ "An AI coding assistant is software that suggests code…". | S |
| X5 Specific sourced facts per tool | Pass | Prices and limits with footnotes in every card; 14 of 21 number blocks in the reviews sourced (signals). | S? |
| X6 Neutral wording | Pass | signals: hype and banned words: none. | S |

### 7. Expertise and authorship: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger UPDATED NOV 15, 2026" in the facts box, linked to /authors/sameer-misger/. | G |
| A2 Author page with relevant background | Pass | /authors/sameer-misger/ returns 200; card: "Java developer since 2012, now building AI-first." | G |
| A3 Technical depth and terms | Pass | Correct use of "SAML/OIDC SSO", SCIM, VPC, MCP, hooks, CI/CD, audit logs. | G |
| A4 Credentials real, not invented | Unknown | Bio is specific (employer, dates, LinkedIn link), but no outside source confirmed it and LinkedIn was not fetchable. | G |
| A5 Topic fits the site | Pass | Developer-tools review site; page sits in the AI category. | G |

### 8. Writing quality and house style: 6.7/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | signals: 1 of 47 over the cap (FAQ self-host, 3 sentences, 46 words). | H |
| W2 Clean wording | Pass | signals: 0 em dashes, no content.md section 5 words. | H |
| W3 No errors, not sloppy | Partial | How we rank note printed twice, one copy missing a word: "admin and data from official docs". FAQ "Its" points at the wrong tool. | G |
| W4 No repetition | Fail | Claude Code Free exclusion in Pricing, Cons and FAQ; Antigravity unlimited Tab in Why, Pros and FAQ; Cline VPC in Why, Pros and FAQ; duplicate note. | H |
| W5 House structure | Partial | Tools layout followed (short answer, 3 quick picks, grid, H4 fields, FAQ, Sources, 7 tools). Live reviews not linked as page-structures.md 0 asks; slug departs from `/<topic>-tools/`. | H |
| W6 No invisible Unicode | Pass | signals: 0 invisible characters. | O |

### 9. Freshness and dates: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "UPDATED NOV 15, 2026" | G |
| F2 Matches JSON-LD dateModified | Pass | signals: 2026-11-15 both (match: yes). | G |
| F3 Updated within 90 days | Pass | signals: 20 days since update. | S |
| F4 Prices-checked date | Pass | "Prices checked by hand on Nov 15, 2026 from vendor pricing pages". | H |
| F5 No stale year | Pass | "for 2026"; signals: stale year none. | G |

### 10. On-page SEO and schema: 8.6/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| S1 Title | Pass | "Best AI coding assistants \| TheDevEdit" (38 chars). | G, O |
| S2 Meta description | Pass | "The 7 best AI coding assistants for 2026, ranked from vendor docs on agent features…" (156 chars). | G |
| S3 Headings | Pass | signals: 1 H1, no skipped levels. | G |
| S4 Canonical | Pass | Canonical https://thedevedit.com/ai-coding-assistants/ (matches: yes). | G |
| S5 JSON-LD | Pass | Parses; headline, author, dates match; ItemList has 7 in rank order; all 5 FAQ answers match the visible text. | G |
| S6 Images | Pass | Screenshots alt "Cursor homepage" etc.; 9 empty alts are logos and an avatar beside their names. | G |
| S7 Internal links | Fail | Raw HTML links only to /authors/sameer-misger/ (twice). None to /cursor-review/, /github-copilot-review/, /claude-code-review/, /cursor-vs-github-copilot/, /github-copilot-alternatives/ or /ai/. | G |

## Sub-questions
From one search for the primary query: the result titles (G2, DataCamp, ClickUp, SourceForge, Built In and others) plus inferred buyer questions. The search tool showed no related-questions box.

| Sub-question | Answered? | Where |
|---|---|---|
| Which AI coding assistant is best overall? | Yes | THE SHORT ANSWER |
| Which AI coding assistants are free? | Yes | FAQ "Which AI coding assistant is free?"; grid free-tier lines |
| How much do they cost? | Yes | Grid Pricing column; each card's Pricing field |
| Which is best for teams and enterprise (SSO, SCIM, audit logs)? | Partly | Grid SSO column; SCIM and audit logs scattered in pros and cons |
| Can I self-host one or use my own models? | Yes | FAQ "Can I self-host…" (but see the misattribution) |
| Is my code used for training, and which have certifications? | Partly | Pros and cons per card; Copilot certification wrong |
| Which works in my editor or terminal? | Partly | Grid Deployment column; Integrations fields |
| Cursor or GitHub Copilot? | No | Not answered; /cursor-vs-github-copilot/ exists but isn't linked |
| What is an AI coding assistant vs a coding agent? | Yes | FAQ "What is an AI coding assistant?" |
| How do I choose one? | Partly | "Pick GitHub Copilot for…, or Cline if…" in the short answer; best-for tags |

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` returned no page about the site, and `"Sameer Misger" TheDevEdit` returned nothing linking the author to the site (a search with his employer also found nothing). Google's rater guidelines (3.3.5) treat no reputation information for a small site as neutral.
- Rankings and AI citations: cannot be measured while the page is `noindex`.
- Ahrefs: not called, by instruction.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
