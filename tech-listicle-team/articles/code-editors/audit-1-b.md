VERDICT: REVISE
CYCLE: 1 (group b: #4 Sublime Text, #5 Neovim)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8 after R1; 7 as drafted)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 38 (VERIFIED 35, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

Scope: Sublime Text and Neovim review blocks, their comparison-table rows, the Vim/Neovim and Sublime FAQ answers, the research.md score-sheet rows, and absence claims about them. Evidence: cache pages fetched 2026-12-05 10:45-10:58 UTC (today), plus my own fetches today of sublimetext.com/docs/gpu_rendering.html and the neovim.io homepage HTML.

## Blocking issues
1. **Sublime Text card, one-line definition and STANDOUT FEATURES.** The draft says "Sublime Text is a paid, GPU-rendered text editor" and "**GPU rendering:** the interface renders on your GPU on Linux, Mac and Windows." Sublime's own GPU docs say: "By default, Macs will use OpenGL, whereas Windows and Linux machines will use software." GPU rendering is opt-in on Windows and Linux through the `hardware_acceleration` setting. The homepage only says it "can now utilize your GPU". CONTRADICTED. Evidence: https://www.sublimetext.com/docs/gpu_rendering.html. Fix: R1.

## Revision instructions
R1 (blocking). Sublime Text card.
- Change the definition line to: "Sublime Text is a paid text editor for Windows, macOS and Linux, sold as a one-off personal license or business seats."
- Change the GPU bullet to: "**GPU rendering:** an OpenGL renderer is on by default on Mac and can be switched on for Windows and Linux with the `hardware_acceleration` setting ([GPU rendering docs](https://www.sublimetext.com/docs/gpu_rendering.html))."
- In research.md, add claim row SB13 for that URL with the quote "By default, Macs will use OpenGL, whereas Windows and Linux machines will use software". Point SB2 to SB13 for the page wording, so source-check covers the new link.
- Fetching note: WebFetch got ECONNREFUSED on this host. `curl -sL --compressed` works.
- The score is unchanged: platform reach still counts Windows, macOS and Linux (SB2).

R2 (trust/clarity). Comparison table, Sublime Text row, column BUSINESS PLAN WITH SSO.
- The current cell "Business licenses (annual)" answers a different question. In compare view it sits under the "Business plan with SSO" label, so a reader can take it to mean SSO is included. The converter sets sso=false, so the filter itself is correct.
- Change the cell to: "Not listed on store page" (the page-structures 1.x SSO pattern).
- Add a row to `## Absence checks` covering the SSO/SAML search of https://www.sublimehq.com/store/text and the docs index https://www.sublimetext.com/docs/index.html. Neither page mentions SSO or SAML in today's cache.

R3 (optional, accuracy wording). Neovim PRICING.
- "its docs carry Vim's license" is accurate as attributed, so this is non-blocking. Keep the sentence as is. Don't swap in a github.com source.

## Needs human input
- Screenshots/logos for Sublime Text (homepage screenshot) and Neovim (logo from /logos/). These are already marked and don't block.

## Claim table (non-VERIFIED only)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| B1 | "Sublime Text is a paid, GPU-rendered text editor" | CONTRADICTED | https://www.sublimetext.com/docs/gpu_rendering.html | n/a | R1 |
| B2 | "the interface renders on your GPU on Linux, Mac and Windows" | CONTRADICTED | same | n/a | R1 |
| B3 | FAQ "Pick Vim if you edit on servers where vi is already installed..." | OPINION | n/a | n/a | Fine as advice. Both Termdebug facts verified (NV6, VM5) |

Verified highlights:
- **Sublime pricing and licensing:** $99 personal with 3 years of updates. "After 3 years, an upgrade will be required". Business seats $65/$60/$55/$50 per seat per year, sold as an "annual tiered subscription". "a license must be purchased for continued use" (store page).
- **Sublime features:** Build 4215; TS/JSX/TSX shipped by default; Ctrl+D / ⌘+D for multiple selections; Tab Multi-Select; Linux ARM64 / Raspberry Pi.
- **Sublime plugins and packages:** plugin_host runs as a separate process. Python 3.3 is deprecated and will be removed in 2026, replaced by 3.14 from build 4205. Package Control installs via the Tools menu or Command Palette. apt/dnf/pacman/zypper are on the linux_repositories page. Git Integration is in the docs index.
- **Neovim homepage:** 0.12 stable; "Get Plugins" links to https://neovimcraft.com/ (confirmed in the HTML today); "LSP provides semantic code inspection and refactoring"; Tree-sitter "accurate syntax highlighting, text-objects"; `nvim --embed` for GUIs, IDEs and browsers; "Vim 8.x plugins"; "Your config lives in init.lua".
- **Neovim docs:** --listen and --remote-ui quotes; Termdebug quote; Windows 8+ and macOS 10.15+; "Windows 7 or older is not supported"; license quote on /doc/user/uganda/.

## Rubric application (vs-code-review, approved; design not re-argued)
Each rule is applied to Sublime and Neovim the same way as to VS Code, Emacs, Zed, Nova and Vim:
- **Marketplace 4:** in-editor catalogue. Sublime gets it via the Package Control Tools-menu install, like Emacs list-packages and the Nova library. Neovim gets 0: "Get Plugins" links an outside directory with no in-editor catalogue, the same as Vim.
- **Debugger 3:** Neovim gets it for Termdebug, the same credit Vim gets for Termdebug and Emacs for GUD. Sublime gets 0. The docs index has no debugger page. Debugging comes from third-party Package Control packages, which aren't credited for any tool.
- **Remote development 2 for Neovim:** this credit holds. https://neovim.io/doc/user/starting/ documents "to start a server for a GUI on a remote host: ssh host 'nvim --embed --listen 0.0.0.0:8888 &'", so a process runs on the remote machine. Vim's 0 is consistent: Termdebug "works remotely over an ssh connection" only means Vim itself runs over ssh.
- **AI 0 for both:** no built-in or project-published AI. The third-party exclusion applies to everyone.
- **Price at scale:** Sublime gets 5 (license required), the same as Nova. Neovim gets 10 (free to use), the same as Vim and Emacs.
- **Math, order and tie-breaks:** covered by lint (0 FAIL). Sublime 4.55 → 4.6 #4 and Neovim 4.50 → #5 are correct, and the "edges Vim on platform reach" wording matches 8 vs 6.

## Audit results
3 Sources ✓ (tier-1 vendor docs; Package Control is the de facto package manager's own site)
4 Product claims ✗ (GPU rendering overstated, R1)
5 Competitor claims ✓
6 Technical ✓ (LSP, Tree-sitter, RPC/--listen, plugin_host described correctly)
7 Outdated ✓ (the homepage's "Python 3.8" line is stale, but the draft correctly uses the API docs' 3.14)
8 E-E-A-T ⚠ (docs-only, stated honestly; Trust drops until R1)
9 Search intent ✓ (cards answer "which editor / what it costs")
10 SEO ✓ (group scope)
11 AEO ✓ (Sublime team-cost FAQ is direct and verified)
12 GEO ✓ (dated prices, named versions)
13 Entities ✓ (Sublime HQ, Package Control, Neovim/Nvim used consistently)
14 Fluff ⚠ (Neovim con "Remote UI needs a server started with --listen first" is thin; optional: swap it for a real limitation from the docs)
15 Directness ✓
16 Human writing ✓
17 Repetition ✓ ("annual subscription" appears in both the Sublime cons and the FAQ, which is acceptable because the FAQ adds the tiers)
18 Listicle and structure ✓ (fields complete and in order; no score shown on the page; ranking reasons stated in words)
19-21 Intro, conclusion and FAQ ✓ (group scope: Vim/Neovim and Sublime FAQs verified)
22 Links ⚠ (all OK per source-check; the new GPU docs link must be added to research.md, R1)

Source-check placeholder flag: confirmed false positive. The only match on https://neovim.io/doc/user/syntax/ is the Kotlin interpolation example `{{{name}}}`. No price claim cites that page, and the draft doesn't link it (it supports internal score NV4 only).

Absence checks: research.md lists none for this group, and the draft states none for Sublime or Neovim. R2 adds one.

## Proposed additions to content.md
None
