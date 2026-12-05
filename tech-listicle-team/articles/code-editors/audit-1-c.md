VERDICT: REVISE
CYCLE: 1 (group c: #6 Nova, #7 Vim)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 30 (VERIFIED 25, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 2, UNVERIFIABLE 1, OPINION 1, MARKETING_CLAIM 1)

Scope: Nova and Vim review blocks, their comparison-table rows, their score-sheet rows in research.md, and absence checks (research.md lists none, and the two blocks make no "we found no" claims). Cached pages used (all fetched 2026-12-05): nova.app, nova.app/buy/, extensions.panic.com, vim.org, vim.org/download.php, vimhelp.org terminal.txt and uganda.txt. Fetched myself today: docs.nova.app/extensions/getting-started/ (entitlements) and nova.app/releases/ (no built-in AI in 14.0 or 14.1, so AI 0 stands).

## Blocking issues

1. **Nova permission scoping scored 0, but Panic documents it. The ranking changes.** research.md score sheet, Nova row: "0 (entitlements not verified today)". Gaps item 5 says the same. Nova's extension docs say: "Extensions that perform operations that touch files and services outside of the IDE's sandbox are required to declare such intentions through the use of Entitlements. This includes any direct access to the filesystem, network requests, and subprocesses." The docs then list `clipboard`, `filesystem` (`readonly`/`readwrite`), `requests` and `process` (https://docs.nova.app/extensions/getting-started/, fetched 2026-12-05). This is a documented permission system, the same kind of thing that earned Zed 1.5 for its "capability system" (ZD5). Under the rule as applied to Zed, Nova gets permission scoping 1.5. Extensibility goes from 4 to 5.5. The unrounded total becomes 1.65 + 2.00 + 0.40 + 0 + 0.75 = **4.80, so 4.8**. That moves Nova above Sublime Text (4.6) and Neovim (4.5). The correct order is VS Code, GNU Emacs, Zed, **Nova #4, Sublime Text #5, Neovim #6**, Vim #7. The draft's "#6 of 7" for Nova is CONTRADICTED. Fix: R1. Groups a/b are affected: the Sublime and Neovim rank sentences must change too.

## Revision instructions

**R1 (blocking): re-score Nova and reorder the list.**
- research.md, Claim table: add the row `| NO9 | Extension entitlements (permission declarations) | https://docs.nova.app/extensions/getting-started/ | 1 | 2026-12-05 | "are required to declare such intentions through the use of Entitlements" |`.
- research.md, Score sheet, Nova row: change Extensibility to `5.5 = 4 Extension Library with nova:// install (NO6) + 0 signing not found + 1.5 entitlements (NO9) + 0 allow-list not found`. Set Unrounded to 4.80 and Score to 4.8. Change the math line to `Nova 1.65+2.00+0.40+0+0.75 = 4.80 → 4.8`. Delete Gaps item 5.
- draft.md, `jump_to_tool` and the card order: VS Code, GNU Emacs, Zed, Nova, Sublime Text, Neovim, Vim. Renumber the `#n` labels to match.
- draft.md, comparison table: reorder the rows to match. Nova becomes `#4` with SCORE (INTERNAL) `4.8`. Sublime becomes `#5` and Neovim `#6`.
- draft.md, Nova card: change the lead line to `**Best for Mac** · **4.8 /10**`. Change SCORE BREAKDOWN to `Extensibility 5.5 · Language support 10 · Platform reach 2 · AI features 0 · Price at scale 5`.
- Nova WHY WE PICKED IT: replace the first sentence with: "It ranks #4 of 7 on our rubric: it matches the leaders on language support and makes extensions declare file, network and process access, but Mac-only reach and a paid license pull it down."
- Nova PROS: replace "Version 14.1 is the current download." (a version number is not an advantage) with: "Extensions must declare file, network and process access as [entitlements](https://docs.nova.app/extensions/getting-started/)."
- Sublime Text WHY: change "It ranks #4 of 7" to "It ranks #5 of 7". Neovim WHY: change "It ranks #5 of 7" to "It ranks #6 of 7". Keep "and edges Vim on platform reach", which is still true.
- Vim WHY ("#7 of 7, just behind Neovim, which adds a documented remote UI") stays as it is: 4.10 vs 4.50, and the gap is remote development 2.

**R2: Vim, STANDOUT FEATURES, Diff mode.** The draft says "the "linematch" algorithm adds character-level granularity." vim.org lists these as two separate improvements: "Improved Diff mode with the "linematch" algorithm and character-level granularity." Replace with: "**Diff mode:** Vim 9.2 improved it with the "linematch" algorithm and character-level granularity, per [vim.org](https://www.vim.org/)."

**R3: Vim, INTEGRATIONS.** Winget and Homebrew are install channels, not integrations. Replace with: "Integrations include gdb through the Termdebug plugin and MacVim for a Mac GUI; Winget and Homebrew packages handle installs, per the [download page](https://www.vim.org/download.php) and Vim's help."

**R4: Nova, CONS, third bullet.** "Python and TypeScript LSP support come from library extensions." This reads as if Nova has no Python or TypeScript support at all, and neither nova.app nor the library says which syntaxes ship built in. Replace with: "Language-server features for Python and TypeScript come from community extensions, such as Python and TypeScript LSP." Source: https://extensions.panic.com/ lists "Python by Dan Watson" and "TypeScript LSP by John Lindop".

**R5: Nova, INTEGRATIONS.** Prettier⁺ and TypeScript LSP are third-party extensions. Replace with: "Integrations include Git, GitLab, language servers and remote servers, plus community extensions such as Prettier⁺ and TypeScript LSP, per nova.app and Panic's extension library."

**R6: Nova, STANDOUT FEATURES, Language servers.** Attribute the marketing line: "**Language servers:** Panic says Nova integrates with any language server and can install servers for you."

**R7: comparison table, Nova row, BUSINESS PLAN WITH SSO.** Change "Individual license" to "No (multi-user licenses on request)". The buy page says: "Need to license more than one user? Contact us!" (https://nova.app/buy/).

## Needs human input
- Screenshots and logos for Nova and Vim are marked; they don't block the audit.

## Claim table (non-VERIFIED rows only)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1 | Nova "ranks #6 of 7" / score sheet permission 0 | CONTRADICTED | https://docs.nova.app/extensions/getting-started/ | n/a | R1 |
| C2 | Vim: "the "linematch" algorithm adds character-level granularity" | CONTRADICTED (misread) | https://www.vim.org/ | n/a | R2 |
| C3 | Nova: "Python and TypeScript LSP support come from library extensions" | UNVERIFIABLE as worded | https://extensions.panic.com/ | n/a | R4 |
| C4 | Vim integrations "Winget, Homebrew" | OPINION (mislabelled) | https://www.vim.org/download.php | n/a | R3 |
| C5 | Nova "integrates with any language server" | MARKETING_CLAIM | https://nova.app/ | n/a | R6 |

These claims were VERIFIED against today's pages:
- Nova: Panic maker; v14.1; macOS 15.6+; $99 + tax with a year of updates, then $49/yr; free full-featured 30-day trial; Rust/Swift/C/C++ quote; debugging; File Transfers; JS extensions with templates; Extension Library quote.
- Vim: "included as "vi" with most UNIX systems and with Apple OS X"; 9.2 released 2026-02-14; Enums/Generic functions/Tuples; undo tree; GTK 4 opt-in on X11 and Wayland "while it stabilises"; signed x64/x86/ARM installers; winget stable and nightly; MacVim GUI; "best way to install Vim on Unix is to use the sources"; Termdebug ssh quote; Charityware.

Excluded vendors: Panic, GitLab, Prettier, Homebrew, Winget and MacVim are not listed. Nova's homepage mention of GitHub is not repeated on the page. No github.com links in either block. ✓

## Audit results
3 Sources ✓ first-party pages, fetched today
4 Product claims ⚠ R4, R6
5 Competitor claims ✓
6 Technical ⚠ R2 (diff mode)
7 Outdated ✓ (Nova 14.1 from Aug 2026; Vim 9.2.1470 current)
8 E-E-A-T ✓ 8: docs-based method stated, no fabricated testing
9 Intent ✓
10 SEO ✓ (in scope)
11 AEO ✓ Vim-or-Neovim FAQ answers directly
12 GEO ✓ quotes attributed with URLs
13 Entities ✓ Panic/Nova, Vim/MacVim consistent
14 Fluff ⚠ Nova pro "Version 14.1 is the current download" (fixed in R1)
15 Directness ✓
16 Human writing ✓
17 Repetition ✓ ($49/yr appears in both the pricing line and a con; acceptable)
18 Listicle / rubric consistency ✗ Nova's permission element was scored differently from Zed's (R1). Every other element was applied the same way as for the rest of the list: Vim and Neovim both get catalogue 0 and Termdebug as the debugger; File Transfers = 0 matches Vim netrw; third-party AI plugins (Claude Code Bridge, nodecode.vim) are not credited, as for every tool; the paid license = 5, as for Sublime.
19-21 Intro/Conclusion/FAQ ✓ (Vim FAQ in scope: accurate)
22 Links ✓ (source-check: 0 broken)

## Proposed additions to content.md
None
