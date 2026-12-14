# Article score: VS Code Review 2026: Extensions, AI and Cost

Source: https://thedevedit.com/vs-code-review/ · Type: review · Primary query: vs code review (given) · Scored: 2026-12-11 · Rubric v1 · Cycle 1

## Overall: 76/100 (Good)
No veto applies.
Eligibility: BLOCKED BY CHOICE. No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 6.7 | 12.0 | G,H | normal | No source links at all (0 external links) |
| 2 | Experience and originality | 14 | 5.0 | 7.0 | G | normal | No first-hand captures (house rule 1.4) |
| 3 | Helpfulness and intent | 14 | 9.2 | 12.8 | G,S,O | normal | No "not for" line |
| 4 | Reviews guidance fit | 12 | 6.3 | 7.5 | G | normal | No links to docs/pricing; change history is one line |
| 5 | Coverage | 10 | 9.0 | 9.0 | S,G | normal | Beginners, performance, vs Visual Studio missing |
| 6 | AI extractability | 10 | 8.3 | 8.3 | S,S? | normal | Div grids, uncited facts |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | normal | Bio unverifiable; page is thin (667 words) |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H,G,O | normal | Sources line says "each vendor's pricing pages" |
| 9 | Freshness | 4 | 8.0 | 3.2 | G,S,H | normal | No JSON-LD dateModified |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G,O | normal | Only 3 internal links |
| | Total | 100 | | 76.0 | | | |

## Vetoes
None. No testing claims (signals: "Testing claims: none"), no excluded vendors, no commercial links, the title delivers, no wrong buyer fact.

## 3 fastest wins
1. T2/R8: put real URLs in the Sources line: +3.0 (T2) + share of R8 pts · S-M · Sources, replaces "We built this page from each vendor's official pricing pages, checked on the date in the byline."
   Paste-ready: "Sources, checked Nov 15, 2026: VS Code FAQ (code.visualstudio.com/docs/supporting/faq), requirements, enterprise, extension marketplace, VS Code for the Web and Copilot setup docs, and the updates page."
   (Link each name to its URL in the house Sources-line format; all six were fetched in this run.)
2. T1: update the latest release: +1.5 pts · S · The review > Latest release, replaces the whole sentence.
   Paste-ready: "Visual Studio Code 1.150 is the latest release on the updates page, checked Dec 11, 2026. [NEEDS SOURCE: 1.150 release date]"
3. T4: add a short disclosure: +1.5 pts · S · after the byline or at the end of Sources.
   Paste-ready: "TheDevEdit has no commercial relationship with Microsoft and earns nothing from links on this page." [NEEDS HUMAN INPUT: confirm this is true; avoid banned policy phrases]

## All fixes, ranked
| # | Item | Fix | Where | Points | Effort |
|---|---|---|---|---|---|
| 1 | T2 | Link the six official docs pages in Sources | Sources | 3.0 | S |
| 2 | T1 | 1.146 -> 1.150, with check date | Latest release | 1.5 | S |
| 3 | T4 | Visible disclosure line | byline / Sources | 1.5 | S |
| 4 | R8 (links to resources) | Same Sources links, plus download/Copilot pricing link (see T2) | Sources | 1.5 | S |
| 5 | H4 | Add "Who should skip it": e.g. teams needing a full IDE for .NET, or browser-only users who need a terminal (web version has no terminal/debugger, verified) | Who it's for | 1.2 | S |
| 6 | Q2 | Add FAQs: "Is VS Code good for beginners?", "VS Code vs Visual Studio?", "How does it handle large projects?" [NEEDS SOURCE for each] | FAQs | 1.0 | M |
| 7 | F2 | Add `dateModified` to the Article JSON-LD matching 2026-11-15 | head JSON-LD | 0.8 | S |
| 8 | R5 | Short change history: last 3 monthly releases with one change each [NEEDS SOURCE: updates page] | Latest release | 0.75 | M |
| 9 | R7 (alternatives) | One reason per alternative to pick it over VS Code, from docs | Alternatives | 0.75 | M |
| 10 | E4 | Add a docs-found limit (e.g. extension permissions risk, Copilot Free cap unstated) as trade-off text | Cons | 1.4 | M |
| 11 | X5 | Attribute each number to its named doc (already named in prose for most; add for pricing) | Pricing | 0.8 | S |
| 12 | A3 | Deepen: settings sync, profiles, policy keys for admins [NEEDS SOURCE] | The review | 0.8 | M |
| 13 | W3 | Fix "each vendor's pricing pages" (single vendor, mostly docs) - covered by fix 1 | Sources | 0.5 | S |
| 14 | S7 | Link to /code-editors/, /cursor-review/, /ai-coding-assistants/ | Alternatives | 0.3 | S |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| E1 | Own captures of VS Code in use | page-structures.md 1.4 (images capture public product page/homepage) | 2.8 |
| E2 | Full method: sources list, dates, how the docs were read | Page structure publishes only the "How we score" line | 1.4 (Partial) |
| X2 | Score breakdown and pricing as `<table>` | Review template builds grids from divs | 0.8 |
| T2/R8 | Inline links per claim | 2026-12-11 links rule: no inline vendor links, one Sources line. Fix 1 complies by putting links in the Sources line. | - |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro | 9 | 8 | 4 | 9 | 7.5 | Verdict good, no link |
| The review | 8 | 8 | 5 | 9 | 7.5 | Latest release outdated; "Who it's for" one line |
| Pricing | 8 | 8 | 5 | 8 | 7.3 | Copilot paid not priced |
| Pros and cons | 8 | 7 | 4 | 9 | 7.0 | Only 3 cons |
| Score breakdown | 7 | 6 | 3 | 9 | 6.3 | Scores lack per-row reasons |
| Alternatives | 6 | 7 | 4 | 8 | 6.3 | No "pick it if" reason |
| FAQs | 9 | 9 | 6 | 9 | 8.3 | Quotes but no links |
| Sources | 3 | 4 | 1 | 6 | 3.5 | No sources listed |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Free for private or commercial use | "free for private or commercial use" | code.visualstudio.com/docs/supporting/faq | Correct |
| 2 | Latest release 1.146 (Nov 11, 2026) | Updates page now lists 1.150 as latest | code.visualstudio.com/updates | Outdated |
| 3 | < 200 MB download, < 500 MB disk, 1.6 GHz, 1 GB RAM | "small download (< 200 MB) and has a disk footprint of < 500 MB"; "1.6 GHz or faster processor"; "1 GB of RAM" | /docs/supporting/requirements | Correct |
| 4 | extensions.allowed blocks unlisted | "not listed are blocked from installing" | /docs/configure/extensions/extension-marketplace | Correct |
| 5 | Marketplace signs all extensions | "signs all extensions when they are published" | same | Correct |
| 6 | Insiders updated nightly | "updated nightly so you'll get the latest bug fixes" | FAQ | Correct |
| 7 | Web version has no terminal or debugger | "terminal and debugger are not available" | /docs/setup/vscode-web | Correct |
| 8 | Sign-in enrolls in Copilot Free | "enrolls an eligible account in Copilot Free" | /docs/copilot/setup | Correct |
| 9 | Policies override user settings | "override the corresponding user and workspace settings" | /docs/setup/enterprise | Correct |

Totals: 8 Correct / 0 Wrong / 1 Outdated / 0 Unsupported / 0 Unknown.

## Area details
### 1. Trust and accuracy: 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| T1 | Partial | Claim 2 Outdated (not a buyer fact) | G |
| T2 | Fail | Signals: external links 0; Sources: "We built this page from each vendor's official pricing pages" | G |
| T3 | Pass | Cons: "Extensions have the same permissions as the editor." | G |
| T4 | Partial | No commercial links; signals "Disclosure text: none found" | G,H |
| T5 | Pass | No superlatives found | G |
| T6 | Pass | Visible 2026-11-15; later commits (12-01 to 12-11) were layout/link moves, date not bumped | G |

### 2. Experience and originality: 5.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 | Fail | "reviewed from official docs and pricing"; no product captures (house conflict) | G |
| E2 | Partial | "each criterion is rated 1 to 10 from vendor docs and pricing pages, then weighted" | G |
| E3 | Partial | "suits teams that want one free editor..." backed by doc facts | G |
| E4 | Partial | Web version limits, telemetry default; little beyond docs | G |
| E5 | Unknown | Paraphrase searches not run this cycle | G |
| E6 | Pass | Own weighted score breakdown (Extensibility 30% 8.5 ...) | G |

### 3. Helpfulness: 9.2/10
H1 Pass (title honest, 2026 current) · H2 Pass (verdict at 0.4%-10%) · H3 Pass (68 words intro) · H4 Partial (no "not for") · H5 Pass (verdict, pricing, pros/cons) · H6 Pass (no ad slots in main).

### 4. Reviews guidance (review set): 6.3/10
Verdict up front Pass · For/not for Pass (gap counted under H4) · Evidence of use Fail (see E1) · Pros/cons Pass · Pricing with date Pass ("Prices checked by hand on Nov 15, 2026") · How it changed Partial (one release line) · Alternatives Partial (one line each, no "pick if") · Links to resources Fail (no links).

### 5. Coverage: 9.0/10
Q1 Pass · Q2 Partial (6.5/11 = 59%) · Q3 Pass · Q4 Pass · Q5 Pass.

### 6. AI extractability: 8.3/10
X1 Pass (667 words in raw HTML) · X2 Partial ("comparison built from divs") · X3 Pass (no pronoun openers) · X4 Pass ("Visual Studio Code is a free code editor from Microsoft") · X5 Partial (docs named in prose, no citations) · X6 Pass (hype words: none).

### 7. Expertise: 8.8/10
A1 Pass · A2 Pass (/authors/sameer-misger/ exists) · A3 Partial (667 words, shallow admin depth) · A4 Unknown (employer/role claims unverifiable) · A5 Pass.

### 8. Writing: 9.2/10
W1 Pass (1 over cap, in author bio) · W2 Pass · W3 Partial (Sources line wrong for a single-vendor docs review) · W4 Pass · W5 Pass · W6 Pass.

### 9. Freshness: 8.0/10
F1 Pass · F2 Fail (JSON-LD dateModified absent) · F3 Pass (26 days) · F4 Pass · F5 Pass.

### 10. SEO: 9.3/10
S1 Pass · S2 Pass · S3 Pass · S4 Pass · S5 Pass (date gap counted under F2) · S6 Pass (4 empty-alt logos, decorative) · S7 Partial (3 internal links).

## Sub-questions
Source: one WebSearch (results mixed with "code review in VS Code" tools; G2 snippets flag performance); remaining inferred. Heading fetch of top results skipped.
| Sub-question | Answered? | Where |
|---|---|---|
| is vs code free (search) | Yes | Pricing |
| vs code vs cursor (inferred) | Partly | Alternatives |
| best vs code extensions (inferred) | Partly | Standout features |
| vs code alternatives (inferred) | Yes | Alternatives |
| is vs code good for beginners (search) | No | - |
| vs code performance on large projects (search) | No | - |
| vs code telemetry privacy (inferred) | Yes | FAQ |
| vs code vs visual studio (inferred) | No | - |
| vs code copilot pricing (inferred) | Partly | Pricing |
| vs code remote development (inferred) | Yes | Standout features |
| vs code system requirements (inferred) | Yes | FAQ |

## Off-page (not scored)
Reputation searches not run this cycle. Per rater guidelines 3.3.5, no reputation information for a small site is neutral. Rankings and AI citations cannot be measured while the page is noindex.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
