# Article score: The 7 best VS Code alternatives for 2026

Source: vs-code-alternatives/index.html (live URL https://thedevedit.com/vs-code-alternatives/) · Type: alternatives · Primary query: vs code alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 85/100 (Strong)
No veto applies, so the score is not capped. The unrounded total is 84.8, so the page sits on the Strong line: the three fastest wins below take it to about 86.4.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed. Every crawler in robots.txt is allowed, and all 3,250 main words are in the raw HTML.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G,G,G,G,G,G | normal | No source links (house rule) and no "nothing to disclose" line (house rule). All 10 spot-checked claims are correct |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G,G,G,G,G,G | normal | No first-hand captures (screenshots are excluded on alternatives pages by design) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,G,G,G,G | normal | None |
| 4 | Fit with reviews guidance | 12 | 8.1 | 9.8 | G x8 | normal | The table compares price only; why #2 beats #3 is never said; no versions for Kiro, Zed, Theia or Visual Studio |
| 5 | Coverage of sub-questions | 10 | 10.0 | 10.0 | S,S,S,G,S | normal | VSCodium-style "VS Code without telemetry" and "lighter, faster editor" questions are not covered (79% answered) |
| 6 | Easy for AI to extract | 10 | 10.0 | 10.0 | S,S,S,S,S?,S | normal | None |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G,G,G,G (A4 Unknown) | normal | Author page bio renders only through `<dc-import>`; no stated work with these editors |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H,H,G,H,H,O | normal | 3 paragraphs over the 2-sentence cap (dek, FAQ 1, author box) |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G,G,S,H,G | normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G x7 | normal | No link to the live /code-editors/ list |
| | **Total** | **100** | | **84.8 → 85** | | | |

## Vetoes
None.
- V1: signals report "Testing claims: none". The dek and method both say "No tool was installed, run or benchmarked".
- V2: all 10 spot-checked claims are Correct, including every price, plan and limit checked.
- V3: no sponsored or affiliate links (rel=sponsored 0, affiliate-looking URLs none; every Visit link is `rel="nofollow noopener"`).
- V4: the H1 count (7) matches the 7 listings, and 2026 is the current year.
- V5: no vendor from excluded-vendors.md appears. Grok Build is the renamed Cursor (allowed exception); GitHub Copilot mentions are allowed; Kiro (AWS), Microsoft, the Eclipse Foundation's Theia, GNU and Apache are not listed. Note for S7: do not link /jetbrains-vs-vs-code/ from this page, because JetBrains may appear only on its own comparison page.
- V6: the author page exists. Its credentials are Unknown (A4), not shown to be invented.

## 3 fastest wins
1. **F2: add `dateModified` to the JSON-LD**: +0.80 pts · S · the `Article` object in the head JSON-LD, after `"datePublished": "2026-12-05",`.
   Paste-ready: `"dateModified": "2026-12-05",`
   If you also make a real content change (fixes 2 and 3 are not content changes), set this and the visible "Updated" date to that day.
2. **W1: bring the dek and FAQ 1 under the 2-sentence cap**: +0.50 pts · S · header dek, and FAQ "Can I bring my VS Code extensions and settings?" (visible text and the matching JSON-LD answer). The author box is the third over-cap paragraph; fixing these two leaves 1, which passes.
   Paste-ready (dek, replaces the whole dek; 35 words, inside the 4.1 range of 30 to 42): "VS Code is free, but its extensions run with full editor permissions. We ranked 7 alternatives on extensions, languages, platforms, AI and price at scale from official docs and pricing, without installing or running any."
   Paste-ready (FAQ 1, replaces the whole answer; 2 sentences, 44 words): "Partly: Microsoft says alternative products, including forks of Code - OSS, "are not permitted to access the Visual Studio Marketplace", so Kiro, Grok Build and Theia IDE install from Open VSX. Grok Build and Kiro import settings and keybindings, while Zed imports core settings only."
3. **S7: link the live code editors list**: +0.29 pts · S · the "More from TheDevEdit" line, after "Cursor review (now Grok Build)".
   Paste-ready: ` · <a href="https://thedevedit.com/code-editors/" target="_blank" rel="noopener">Best code editors</a>`
   (/github-copilot-review/ also fits, since the page names Copilot Free and Copilot agent mode.)

All three S fixes together take the page from 84.8 to about 86.4 (Strong, with margin).

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | F2 | Add `"dateModified"` to the Article JSON-LD (fastest win 1) | Head JSON-LD | +0.80 | S |
| 2 | W1 | Rewrite the dek and FAQ 1 as 2 sentences each (fastest win 2) | Header dek; FAQ 1 (visible and JSON-LD) | +0.50 | S |
| 3 | S7 | Add "Best code editors" (/code-editors/) to the More from box (fastest win 3) | More from TheDevEdit line | +0.29 | S |
| 4 | R8 | Explain the order in words, as section 0 "Score" asks: one sentence per listing naming the rubric criterion that put it above the next tool. final.md holds the weights (Extensibility 30%, Language support 20%, Platform reach 20%, AI features 15%, Price at scale 15%) but no per-tool scores. Paste-ready pattern for Grok Build's "Why we picked it": "It ranks below Kiro because [NEEDS SOURCE: the criterion from the internal rubric that separated them, e.g. Kiro's private extension registry under Extensibility]." | "Why we picked it", listings 2 to 7 | +0.75 | M |
| 5 | R5 | Add the current version or latest change to the listings that lack one. Already present and verified: Grok Build renamed Nov 30, 2026 (grok.com/news, 2026-12-16), Emacs 31.1 released Aug 24, 2026 (gnu.org/software/emacs, 2026-12-16), NetBeans 32 released Nov 16, 2026 (netbeans.apache.org, 2026-12-16). Missing: [NEEDS SOURCE: current Kiro, Zed, Theia IDE and Visual Studio versions and release dates] | Opening summary paragraph 2 of Kiro, Zed, Theia IDE, Visual Studio | +0.75 | M |
| 6 | A2 | Render the author bio as plain HTML on /authors/sameer-misger/ (today the visible bio comes through `<dc-import>`; only JSON-LD carries "Application Development Team Lead" without JavaScript). 1 of 2 fixes needed for A2 | authors/sameer-misger/index.html | +0.50 | M |
| 7 | A2 | State real editor and IDE background in the bio, only if true: [NEEDS HUMAN INPUT: which of these editors or IDEs Sameer has used in his Java work, e.g. NetBeans or Visual Studio]. 2 of 2 fixes needed for A2 | Author bio and the About the author box | +0.50 | L |

Points per item: Trust 3.0, Experience 2.33, Helpfulness 2.33, Reviews 1.5, Coverage 2.0, AI 1.67, Expertise 2.0 (4 rated), Writing 1.0, Freshness 0.8, SEO 0.57. A Partial recovers half of that.

Not scored, worth doing with the next real update:
- F5 watch: "for 2026" in the H1 and title turns stale on 2027-01-01 (16 days from now). Re-date only with a real content update.
- Theia "Installs from 3,000+ VS Code extensions on Open VSX" matches Theia's own homepage ("more than 3000 available extensions"), but the Open VSX search API reported `"totalSize":25283` on 2026-12-16, so the figure understates the registry.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims linked to primary sources. Signals: 31 number-bearing blocks, 0 with a citation or link in the block; the Sources section names kinds of pages, links none. final.md already holds the source URL for each fact, so a list could be generated from it | page-structures.md section 0 "Links and sources" (2026-12-11): no inline vendor links. The `src-list` under Sources is allowed on review pages only (2026-12-14). Extending it to alternatives pages would move T2 to at least Partial | 3.0 (Fail → Pass) |
| T4 | A visible statement of commercial relationships, even "none" | The disclosure line "No sponsored placements or affiliate links on this page." is ruled for reviews only (section 0, 2026-12-14); the 4.2 strip's third note is empty. Extending the same approved line to alternatives pages would pass T4 | 1.5 |
| E1 | The publisher's own captures of each product in use. Honest route: [NEEDS HUMAN INPUT: dated screenshots the author takes of each editor running, from a free tier, only if actually done] | Section 4 "Not on the page: … screenshots" | 2.33 |
| E3 | Each "best for" backed by first-hand evidence (today: a doc quote, which is Partial) | Same as E1: depends on real captures, which section 4 excludes | 1.17 |
| E2 | Method states how many tools were considered (criteria, sources, date and the docs-based basis are present) | Known E2/R8 conflict: 4.6 caps the method lead at 35 words and keeps the longlist and weights in research.md. Paste-ready if allowed: "We considered [NEEDS SOURCE: longlist count; research.md was deleted after publish] editors and kept 7." | 1.17 |
| R3 + E6 | A cross-tool comparison with numbers on the five criteria (platforms, browser version, extension registry, free AI allowance, free for commercial use). This would also be original compiled data (E6) | Section 4.2: the table has Rank, Tool and Pricing columns, "No other columns"; section 4 "Not on the page: … a separate comparison-table section" | 0.75 (R3) + 1.17 (E6) |
| R8 (weights part) | Why #1 is #1 through scores or explicit weights | Section 0 "Score" and 4.6: no weights or scoring on alternatives pages. The in-words fix (#4 above) is allowed and ranked there | (included in #4) |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching from card and short answer | 9 | 8 | 5 | 9 | 7.8 | Dek is 3 sentences; prices dated but not linked |
| Kiro | 9 | 9 | 6 | 9 | 8.3 | Facts are quoted but not linked; no version |
| Grok Build (formerly Cursor) | 9 | 9 | 7 | 9 | 8.5 | Rank vs Kiro not explained; the Visit link usefully points at the rename notice |
| Zed | 9 | 9 | 6 | 9 | 8.3 | No version or recent change |
| Theia IDE | 8 | 9 | 6 | 9 | 8.0 | "3,000+" understates Open VSX; no version |
| Visual Studio | 9 | 9 | 6 | 9 | 8.3 | No version named |
| GNU Emacs | 8 | 9 | 6 | 9 | 8.0 | The AI criterion is not addressed for Emacs |
| Apache NetBeans | 8 | 9 | 6 | 9 | 8.0 | The AI criterion is only implied ("Copilot features" in Stay with) |
| Why teams look for VS Code alternatives | 9 | 9 | 6 | 9 | 8.3 | Quotes attributed to Microsoft but not linked |
| 7 VS Code alternatives, one set of criteria | 7 | 8 | 5 | 9 | 7.3 | No count of tools considered; no explanation of the order |
| FAQs about VS Code alternatives | 9 | 9 | 6 | 8 | 8.0 | FAQ 1 runs 3 sentences |
| Sources | 4 | 7 | 2 | 7 | 5.0 | Names kinds of pages, links none |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Kiro Free "50 credits a month"; "Pro is $20 per user a month for 1,000 credits", add-ons "$0.04"; teams "$20/seat/mo" (#1) | "perpetual Kiro Free tier, which includes 50 credits per month"; "Pro ($20/month)"; "1,000 credits. Premium models. Add-on credits ($0.04/credit)"; "Plans for teams … $20/seat/month" | kiro.dev/pricing | Correct |
| 2 | "Kiro in GovCloud costs about 20% more, without a Free tier." (#1 Cons) | "Kiro in GovCloud pricing is approximately 20% higher than commercial pricing and does not include the Free tier." | kiro.dev/pricing | Correct |
| 3 | Grok Build is Cursor "renamed on Nov 30, 2026"; "Agents Window still in open beta" (#2) | "30 Nov 2026 · Cursor is now Grok Build"; "Grok Build's new Agents Window is available in open beta today" | grok.com/news/cursor-is-now-grok-build | Correct |
| 4 | Free $0 "with limited agent requests", "Plus at $8 a month"; "Plus excludes third-party models and your own API keys" (#2) | Free "Limited Grok Build agent requests"; "Plus $8 /month"; Plus runs without "Auto, Cloud Agents, Automations, Bugbot, Origin, or third-party models"; own-key doc lists "Individual plans (Premium, Super, and Ultra…)" | grok.com/pricing; cursor.com/help/account-and-billing/pricing; docs.grok.com/build/agents-window/help/models-and-usage/api-keys.md | Correct |
| 5 | "paid team seats start at Premium, $30 per user a month" (#2) | "each seat is Premium ($30/user/mo), Super ($100/user/mo), or Ultra ($200/user/mo) … Plus isn't available for teams." | cursor.com/docs/account/teams/pricing.md | Correct |
| 6 | Zed "Pro $10 a month with $5 of tokens, and Business $30 per seat"; "Business has no free trial"; "no SSO, SAML or SCIM yet"; fewer extensions "per Zed's own guide" (#3) | "$10 per month … $5 of tokens included"; "Business $30 per seat, per month"; "SSO, SAML, and SCIM are planned but not currently available."; guide: "Zed does not offer as many extensions as VS Code." | zed.dev/pricing; zed.dev/docs/migrate/vs-code | Correct |
| 7 | Theia "sends no telemetry"; online test "limited to 30 minutes"; "3,000+ VS Code extensions on Open VSX"; "not a fork" (#4) | "Theia IDE sends no telemetry on your code, prompts, or AI usage."; "limited to 30 minutes per session"; "more than 3000 available extensions"; "an open alternative to VS Code (not a fork)" | theia-ide.org | Correct (the 3,000 figure is Theia's own; Open VSX's API reports 25,283) |
| 8 | Visual Studio "Professional is $45 and Enterprise $250 per user a month"; enterprises can use Community only for open source, research or classes (#5) | "Professional monthly $45"; "Enterprise monthly $250"; "In enterprise organizations … no use is permitted beyond the open source, academic research, and classroom learning environment scenarios" | visualstudio.microsoft.com/vs/pricing; visualstudio.microsoft.com/vs/community | Correct |
| 9 | "Emacs 31.1 is the current release" (#6) | "Emacs 31.1 is out"; "Emacs 31.1 Released Aug 24, 2026" | gnu.org/software/emacs | Correct |
| 10 | "Apache NetBeans 32 is the latest release", "arrived on November 16, 2026", "needs JDK 27, 25 or 21"; Windows on ARM not fully supported (#7) | "Latest version of the IDE, released on November 16, 2026."; "Apache NetBeans 32 supports running on JDK 27, 25 or 21."; "Windows/ARM is currently not a fully supported platform" | netbeans.apache.org/front/main/download/ and /nb32/ | Correct |

Totals: 10 Correct / 0 Wrong / 0 Outdated / 0 Unsupported / 0 Unknown. The #1 pick and all 6 others were checked. The Grok Build Teams tab on grok.com/pricing renders by JavaScript, so claim 5 was checked on the Grok Build docs instead.

## Area details

### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 | Pass | 10 of 10 spot-checked claims Correct, including every price and plan limit checked | G |
| T2 | Fail | Signals: "Blocks with numbers: 31, with a citation or link in the same block: 0". Sources: "We built this page from each vendor's official pricing pages, documentation and product pages, checked on the date in the byline." Blocked by house rule | G |
| T3 | Pass | Cons are real limits: "Business has no SSO, SAML or SCIM yet." (Zed); "Supported operating systems are Windows 11 and Windows Server." (Visual Studio); "Plus excludes third-party models and your own API keys." (Grok Build) | G |
| T4 | Partial | Signals: "Disclosure text: none found"; rel=sponsored 0; no affiliate URLs. Nothing to disclose, but no line says so. Blocked by house rule | G, H |
| T5 | Pass | The one superlative is qualified: "Kiro is the best VS Code alternative on our rubric." | G |
| T6 | Pass | Visible "Updated DEC 5, 2026" = JSON-LD datePublished. Later commits (2026-12-11 link removal, 2026-12-14 social tags) did not bump the date. The missing dateModified counts under F2 | G |

### 2. Experience and originality: 5.8/10 (strict)
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| E1 | Fail | Images are logos only (19 empty-alt logos plus the author photo). "No tool was installed, run or benchmarked" (dek). House rule blocks the fix | G |
| E2 | Partial | "On December 5, 2026 we read each tool's official docs, pricing pages and release notes." Five criteria are listed; the number of tools considered is missing | G |
| E3 | Partial | Specific reason plus doc fact, e.g. Kiro: admins can point it at "a private registry for your organization that contains a limited set of vetted extensions". No first-hand evidence | G |
| E4 | Pass | Stay-with lines and doc-found limits: "You rely on DevOps, container or test-runner extensions, which Zed's guide says lack one-to-one replacements." | G |
| E5 | Pass | Two own sentences searched in quotes ("a VS Code alternative for teams that want AI agents with admin guardrails"; "Zed's own migration guide says it offers fewer extensions than VS Code"): no match elsewhere | G |
| E6 | Partial | The table copies each vendor's price; the FAQs add small cross-tool comparisons (account needed, browser version, cost) | G |

Honest ways to raise Experience: real captures [NEEDS HUMAN INPUT] (raises E1 and E3, needs the section 4 screenshot rule changed); real author background with these editors [NEEDS HUMAN INPUT]; a compiled, dated capability grid across the five criteria (raises E6 and R3, not E1); a full method with the longlist count (E2).

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| H1 | Pass | "The 7 best VS Code alternatives for 2026": 7 listings, current year | G |
| H2 | Pass | Signals: first table at 3.1%; "Kiro is the best VS Code alternative on our rubric." comes before the first H2 at 12.1% | S |
| H3 | Pass | The 38-word dek is followed by the byline and the comparison table | G, O |
| H4 | Pass | Each entry has Pricing, "Switch if", "Stay with VS Code if" and Cons | G |
| H5 | Pass | Ranked list with a comparison table and switch/stay guidance fits "alternatives" | G |
| H6 | Pass | No ads or sponsor slots | G |

### 4. Fit with Google's reviews guidance (alternatives): 8.1/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| R1 | Pass | Method: "Extensibility… Language support… Platform reach… AI features… Price at scale". Every tool has Pricing, Integrations and platform notes | G |
| R2 | Pass | Distinct labels: "Best for governed AI in a Code OSS editor", "Best for bring-your-own-model AI without telemetry", "Best for .NET and C++ on Windows" | G |
| R3 | Partial | The table has Rank, Tool and "Pricing & free access as of Dec 2026" only. House rule blocks the fix | G |
| R4 | Pass | Pros and Cons for all 7 | G |
| R5 | Partial | Change notes for Grok Build ("renamed Nov 30, 2026"), Emacs ("Emacs 31.1 adds a 'feature to review changes to packages'") and NetBeans ("Version 32 arrived on November 16, 2026"); none for Kiro, Zed, Theia or Visual Studio | G |
| R6 | Pass | A Visit link for every tool (nofollow), including the Grok Build rename notice | G |
| R7 | Pass | Each listing has its own summary, rank, switch/stay and fact sheet | G |
| R8 | Partial | "It ranks #3 of 7 VS Code alternatives on our rubric." The criteria are named and #1 gets a reason, but why #2 beats #3 (and so on) is never stated | G |

### 5. Coverage of the question and sub-questions: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| Q1 | Pass | Title "Best VS Code alternatives", H1 and H2s "The 7 best VS Code alternatives, reviewed", "Why teams look for VS Code alternatives", "FAQs about VS Code alternatives" | S |
| Q2 | Pass | 9.5 of 12 = 79% (see Sub-questions) | S |
| Q3 | Pass | Answers sit in the table, labelled fields and the FAQ | S |
| Q4 | Pass | No off-intent sections | G |
| Q5 | Pass | /vs-code-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| X1 | Pass | Signals: "main words in raw HTML: 3250; script tags: 1" | S |
| X2 | Pass | A real `<table class="ft">` with `<caption>`, `<thead>` and `<th scope="col">` | S |
| X3 | Pass | Signals: no section opens with a pronoun; each H3 names the tool | S |
| X4 | Pass | "Zed is an open-source code editor for macOS, Windows and Linux, and a VS Code alternative for developers who want AI to stay optional." Plus "Best for …" labels | S |
| X5 | Pass | Specific facts in every listing (prices, versions, JDK range, session limits). The missing links count under T2 | S? |
| X6 | Pass | Signals: "Hype, AI-tell and content.md banned words: none" | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| A1 | Pass | Byline "Sameer Misger Updated DEC 5, 2026" | G |
| A2 | Partial | /authors/sameer-misger/ exists. Its visible bio renders only through `<dc-import>`; raw HTML carries JSON-LD "Application Development Team Lead" and "Java". The article box says "Java developer since 2012", relevant but with no stated editor or IDE work | G |
| A3 | Pass | Correct terms: "Code OSS", "Open VSX", "Debug Adapter Protocol (DAP)", "Eglot implements LSP", GUD, VSIX signatures | G |
| A4 | Unknown | The bio claims a specific employer (IST Networks) and certifications; nothing contradicts them, and they could not be checked | G |
| A5 | Pass | Developer tools reviews site | G |

### 8. Writing quality and house style: 9.2/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| W1 | Partial | Signals: 3 of 78 paragraphs over the cap (dek 3 sentences; FAQ 1 3 sentences, 45 words; author box) | H |
| W2 | Pass | Signals: em dashes 0, banned words none | H |
| W3 | Pass | No spelling or grammar errors found | G |
| W4 | Pass | Repetition is by template (rank sentence, price in table and Pricing field) | H |
| W5 | Pass | Follows the section 4 order; 7 tools; labelled fields; "Switch if" / "Stay with VS Code if" for every tool | H |
| W6 | Pass | Signals: invisible Unicode 0 | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| F1 | Pass | "Updated DEC 5, 2026" | G |
| F2 | Fail | Signals: "JSON-LD dateModified n/a"; only `"datePublished": "2026-12-05"` | G |
| F3 | Pass | 11 days since update | S |
| F4 | Pass | "Prices checked by hand on Dec 5, 2026 from each vendor's pricing page, in USD before tax, billed monthly" | H |
| F5 | Pass | "for 2026" is current; it turns stale on 2027-01-01 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| S1 | Pass | "Best VS Code alternatives \| TheDevEdit" (38 chars), the house title pattern | G |
| S2 | Pass | 155 chars, gives count, criteria and price-check date | G |
| S3 | Pass | Signals: 1 H1, no heading skips | G |
| S4 | Pass | Canonical https://thedevedit.com/vs-code-alternatives/ | G |
| S5 | Pass | Article and FAQPage parse; headline and FAQ text match the page. The missing dateModified counts under F2 | G |
| S6 | Pass | Empty alt only on decorative logos; author photo alt "Sameer Misger" | G |
| S7 | Partial | Links to /vs-code-review/, /cursor-review/ and /ai-coding-assistants/. The live /code-editors/ list is not linked | G |

## Sub-questions
The keyword memory's Fan-out was empty, so these were built in this run from one WebSearch for "vs code alternatives" (2026-12-16) and the H2/H3 headings of bito.ai/blog/vscode-alternatives and opensource.com/article/20/6/open-source-alternatives-vs-code (dev.to and lilachbullock.com returned no headings).

| Sub-question | Answered? | Where |
|---|---|---|
| What is the best VS Code alternative? (search) | Yes (1) | Short answer; Kiro listing |
| Why do developers look for VS Code alternatives? (search) | Yes (1) | Why teams look for VS Code alternatives |
| Which VS Code alternatives are free or open source? (secondary keyword) | Yes (1) | Comparison table; FAQ 4 |
| Is there an open-source build of VS Code without Microsoft telemetry? (search: VSCodium, Code - OSS) | Partly (0.5) | Theia "sends no telemetry"; Why 01. VSCodium-style builds are not discussed |
| Which VS Code alternative has AI built in? (secondary keyword; search) | Yes (1) | Kiro, Grok Build, Zed, Theia listings |
| Are AI editors better than VS Code? (search) | Partly (0.5) | Switch if / Stay with lines; no direct answer |
| Which lighter or faster editor can replace VS Code? (search: "Lightweight VS Code alternatives") | No (0) | Not covered |
| Which full IDE can replace VS Code? (search: "Full IDE VS Code alternatives") | Yes (1) | Visual Studio, Apache NetBeans |
| Can I keep my VS Code extensions and settings? (inferred) | Yes (1) | FAQ 1 |
| Which VS Code alternative runs in a browser? (inferred) | Yes (1) | FAQ 3 |
| Which VS Code alternative works without an account? (inferred) | Yes (1) | FAQ 2 |
| How do I choose a VS Code alternative? (search) | Partly (0.5) | Criteria section and switch/stay lines; no decision steps |

Score: 9.5 of 12 = 79%.

Proposed for the keyword memory (Fan-out was empty; not written in this run, see the note at the end): `best vs code alternative ; why developers leave vs code ; free open source vs code alternatives ; vs code without telemetry ; vs code alternative with ai ; are ai editors better than vs code ; lightweight vs code alternative ; full ide instead of vs code ; keep vs code extensions and settings ; vs code alternative in the browser ; vs code alternative without an account ; how to choose a vs code alternative`

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` and `"Sameer Misger" thedevedit` returned nothing about the site or author. The rater guidelines (3.3.5) say that no reputation information for a small site is neutral.
- Rankings and AI citations cannot be measured while the page is `noindex`. Ahrefs was not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.

Note: the keyword-memory block in tech-listicle-team/keywords.md was not updated in this run, because the task asked for score-1.md only. To record this score, set Last score to `85/100 (Strong) · 2026-12-16 · [score-1](scores/vs-code-alternatives/score-1.md)`, add the Fan-out above, and run `node tech-listicle-team/scripts/build-keywords.mjs`.
