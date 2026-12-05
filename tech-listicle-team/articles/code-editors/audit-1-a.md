VERDICT: REVISE
CYCLE: 1 (group a: VS Code, GNU Emacs, Zed + page-level sections + page-wide checks)
E-E-A-T: 7/10 (Experience 5, Expertise 8, Authoritativeness 8, Trust 7). Expected 8 once R1-R3 are done.
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 44 (VERIFIED 41, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

## Blocking issues

1. **Emacs ranks #2 on an uneven reading of the AI rule.** Location: Emacs card, WHY WE PICKED IT: "Its AI comes from Ellama in GNU ELPA, which the Emacs manual calls 'GNU packages that we consider part of GNU Emacs'". Also research.md, "AI features" rule interpretation and the score sheet.
   - **The quote is cut short.** The full sentence in the [Emacs manual](https://www.gnu.org/software/emacs/manual/html_node/emacs/Package-Installation.html) (cache, fetched 2026-12-05) is "GNU ELPA contains GNU packages that we consider part of GNU Emacs, **but are distributed separately from the core Emacs.**" Ellama is not built in. You install it with `M-x package-install RET ellama`.
   - **It fails the writer's own rule.** That rule credits AI that is "built in or published by the editor project itself". The [Ellama page](https://elpa.gnu.org/packages/ellama.html) names the maintainer as an individual, Sergey Kostyaev, and the upstream is his personal repository. The Emacs developers did not publish it.
   - **Other editors are not treated the same way.** The same reasoning ("an archive the editor project runs") would credit AI extensions in the VS Code Marketplace, Zed's gallery and Panic's Nova library. The score sheet credits none of them.
   - **The page's own FAQ disagrees with the ranking.** It says "VS Code and Zed both document built-in agents".
   - **Ruling: CONTRADICTED. Re-rank.** Emacs AI features = 0, so Emacs scores 6.75 and rounds to 6.8. Zed moves to #2 and Emacs to #3. The tie and the lint WARN go away.
2. **Nova's extension sandbox is scored 0, but its docs document one.** This changes the order of #4 to #6, so it is in the page-wide rubric scope.
   - The score sheet says "0 (entitlements not verified today)". The [Nova extension docs](https://docs.nova.app/extensions/getting-started/) (WebFetch 2026-12-05) say extensions that reach outside "the IDE's sandbox" "are required to declare such intentions through the use of Entitlements". The entitlements are clipboard, filesystem (readonly/readwrite), requests and process.
   - That is permission scoping or sandboxing, at least as much as Zed's capability system, which got 1.5.
   - Nova Extensibility becomes 5.5. The total is 1.65 + 2.00 + 0.40 + 0 + 0.75 = 4.80, so Nova scores 4.8 and moves to #4.
   - **New order:** VS Code 9.1, Zed 7.8, GNU Emacs 6.8, Nova 4.8, Sublime Text 4.6, Neovim 4.5, Vim 4.1.
   - The group b auditor should check the Nova, Sublime and Neovim card text after the writer applies this.
3. **Notepad++ is left out without a word on the page.** The page's stated criteria (general-purpose, desktop, recent release, public docs and license) don't exclude Notepad++.
   - It is in the top SERP result (Zapier).
   - A rough estimate on this rubric puts it near 4.5 (in-app Plugins Admin, Windows only, free). That is close to Nova, Neovim and Vim, so it might make the list.
   - Saying nothing lets readers think it was assessed and ranked lower. I confirmed today that the site is unreachable (curl timeout; WebFetch ECONNREFUSED 95.128.40.104:443).
   - The page must say why it is missing. Where to say it: see R4. "How we evaluated" and "Also considered" are not rendered on the page (page-structures section 1).

## Revision instructions

- **R1 (Blocking 1). Rank Zed #2 and GNU Emacs #3 everywhere.**
  - **Places to change:** jump_to_tool, the quick-pick order, the table rows and SCORE (INTERNAL) (Zed 7.8, Emacs 6.8), the card order, the card lead lines (Emacs `**6.8 /10**`) and the Emacs SCORE BREAKDOWN (AI features 0).
  - **Short answer, line 2:** "Pick Zed for a native editor that runs AI on your own API keys, or GNU Emacs to program your editor in Lisp."
  - **Emacs quick pick, why line:** "Extend the editor in Emacs Lisp; edit remote hosts via TRAMP." (Lint checks the 45-60 character cap. Trim if needed.)
  - **Zed WHY WE PICKED IT:** "It ranks #2 of 7 on our rubric, ahead of Emacs because agents, MCP and your own model keys are built in." Then keep the debugger quote.
  - **Emacs WHY WE PICKED IT:** "It ranks #3 of 7 on our rubric. It matches Zed on language support and platform reach, but has no built-in AI; Ellama, a separately installed GNU ELPA package, adds LLM agents." Do not quote "part of GNU Emacs" without its second half.
  - **Emacs STANDOUT, Ellama bullet:** label it "**Ellama (optional package):**".
  - **research.md:** change the AI-features rule interpretation to "counted only when the feature ships with the editor; installable packages, extensions or plugins are not credited for any tool". Update the score sheet, the math, the tie-break note and the sensitivity note.
  - Sources: Emacs manual Package-Installation and the Ellama ELPA page (both cached 2026-12-05).
- **R2 (Blocking 2).** In research.md, set Nova Extensibility to 5.5 = 4 + 0 + 1.5 entitlements/sandbox + 0. Add a claim row, NO9: https://docs.nova.app/extensions/getting-started/ , quote "are required to declare such intentions through the use of Entitlements".
  - Re-rank Nova #4, Sublime Text #5 and Neovim #6. Update the table, the card order and the "ranks #N of 7" sentences.
  - **Nova WHY text:** replace "it matches the leaders on language support, but Mac-only reach and a paid license pull it down" with "it matches the leaders on language support and sandboxes extensions behind declared entitlements, but Mac-only reach and a paid license pull it down."
  - **Neovim WHY text:** "edges Vim on platform reach" still holds.
- **R3.** Comparison table, Emacs DEPLOYMENT: change "Desktop (GNU/Linux, macOS, Windows, Android)" to "Desktop (GNU/Linux, macOS, Windows) + Android". Android is not a desktop OS. Source: the [download page](https://www.gnu.org/software/emacs/download.html).
- **R4 (Blocking 3).** Add a 5th FAQ (page-structures 1.5 allows 4 to 5): **"Why isn't Notepad++ on this list?"** Answer: "We couldn't check it. Notepad++'s website and user manual refused our connections on December 5, 2026, so we could not confirm its current release, features or license. We'll score it on the same rubric when the site responds." (About 40 words.) This adds no unverified facts about the product.
- **R5 (optional, AEO).** Page-structures 1.5 suggests a "Is there a free <topic>?" question. "Is there a free code editor?" would fit better than "What does Sublime Text cost for a team?". It is not required, since the current four are genuine questions.

## Needs human input

1. **Rubric gap (don't block this page).** The `vs-code-review` AI rule doesn't say whether installable packages or extensions count. I ruled "built in only", which matches how VS Code and Zed were scored and the page's own FAQ. The user may want to add one line to `rubrics.md` so later code-editor pages apply it the same way.
2. **/cursor-review/ (live) is probably out of date.** As of today, cursor.com shows "Cursor is now Grok Build".
   - cursor.com/pricing 308-redirects to grok.com/pricing.
   - cursor.com/docs 308-redirects to docs.grok.com/build.
   - [Cursor's blog](https://cursor.com/blog/joining-spacex), dated Aug 14, 2026, says "Cursor has officially been acquired by SpaceX".
   - The review's pricing and docs links need checking. This is outside this page.
3. **Notepad++** should be re-scored when its sites respond. It could enter the top 7.
4. Screenshots and logos: 7 [NEEDS HUMAN INPUT] markers for the user. They don't block the audit. The submit-page [LINK PENDING] stays.

## Claim table (non-VERIFIED rows only)

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| EM5 / page | "Its AI comes from Ellama in GNU ELPA, which the Emacs manual calls 'GNU packages that we consider part of GNU Emacs'" | CONTRADICTED (truncated quote; Ellama is distributed separately) | https://www.gnu.org/software/emacs/manual/html_node/emacs/Package-Installation.html ; https://elpa.gnu.org/packages/ellama.html | skipped | R1 |
| Rank | Emacs "#2 of 7", Zed "#3 of 7"; Nova "#6 of 7" (research: Nova permissions 0) | CONTRADICTED (rubric misapplied) | https://docs.nova.app/extensions/getting-started/ | skipped | R1, R2 |
| VS Code | "VS Code is the best code editor for most teams" | OPINION (backed by the stated rubric) | n/a | skipped | keep |

The VERIFIED claims include the following. Each was checked against cache text fetched 2026-12-05, or by curl or WebFetch today.
- **VS Code:** the FAQ (free for commercial use, MIT, platforms, telemetry), Marketplace signing/allow-list/private marketplace, agents/BYOK/local models, the web version's limits, remote, enterprise policies, and 1.149 released Dec 2, 2026. The Copilot Free allowance has no number, so 1.5 is correct.
- **Emacs:** 31.1 (Aug 24, 2026), the OS list, GUD debuggers incl. PDB/LLDB, TRAMP remote gdb, ssh/FTP, C mode and Lisp mode, signature caveats, and Ellama MCP/Ollama/AGENTS.md.
- **Zed:** "free for all to use", open source, the debugger language list, remote dev, the capability system, ACP agents, the $0/$10/$30 pricing, $5 of tokens, "Unlimited use with your API keys", Claude Agent/Codex CLI/GitHub Copilot, hosted models needing Pro/Student/Business, and "SSO, SAML, and SCIM are planned".
- **FAQ:** Sublime's $65/$60/$55/$50 tiers.
- **Cursor FAQ:** fresh curl today. Homepage text "Cursor is now Grok Build"; /pricing → grok.com/pricing (308); /docs → docs.grok.com/build (308); SpaceX acquisition Aug 14, 2026; grok.com/product/build "Autonomous AI coding agents".
- **Zed zeros (no signing, no admin allow-list):** a site search today found no signing and no extension allow-list (only per-capability grants). The zeros stand.

## Audit results

- 3 Sources: ✓ Tier 1 docs throughout. Pricing pages are tier 3, but they are first-party.
- 4 Product claims: ✗ The Ellama/"part of GNU Emacs" framing (Blocking 1). Everything else checks out.
- 5 Competitor claims: ✓ The Cursor FAQ is verified today. SpaceX/xAI/Grok are not in excluded-vendors.md, and Cursor is an allowed exception. The grok.com link is allowed.
- 6 Technical: ✓ DAP, LSP, TRAMP, GUD and BYOK are described correctly. ⚠ "Desktop … Android" (R3).
- 7 Outdated: ✓ Versions and prices are current as of today.
- 8 E-E-A-T: ⚠ 7/10. Docs-only is stated honestly ("We did not install, run or benchmark"), with no fabricated testing. Trust is lowered by the misquote and the uneven scoring.
- 9 Search intent: ✓ A commercial best-of with the answer first, a table and per-tool cards.
- 10 SEO: ✓ H1/title/slug follow the pattern, the meta description is accurate, and the page ships noindex.
- 11 AEO: ✓ Direct short answer, FAQ answers open with a direct sentence. ⚠ R5.
- 12 GEO: ✓ Dated, attributed quotes and explicit prices with an "as of" date.
- 13 Entities: ✓ GNU Emacs, GNU ELPA, VS Code / Code - OSS and Zed are used consistently.
- 14 Fluff: ✓ None found.
- 15 Directness: ✓
- 16 Human writing: ✓
- 17 Repetition: ✓ (lint WARN resolved by R1).
- 18 Listicle / structure: ✗ The order is wrong (Blocking 1-2) and the Notepad++ omission is silent (Blocking 3). Otherwise the section order, eyebrows, H2 patterns and card fields match section 1. The "How we evaluated" block is marked not rendered.
- 19 Intro: ✓ The dek says what is left out.
- 20 Conclusion: ✓ None, as the structure requires.
- 21 FAQ: ✓ Genuine questions. Add the Notepad++ question (R4).
- 22 Links: ✓ 0 broken (source-check). Internal links /vs-code-review/, /ai-coding-assistants/ and /github-copilot-review/ are live and written.

## Previous instructions check
n/a (cycle 1)

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
