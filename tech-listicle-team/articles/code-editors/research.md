# Research: code editors
Date: 2026-12-05

## Inputs
| Field | Value |
|---|---|
| slug / url | code-editors / /code-editors/ (replaces the "coming soon" placeholder; ships noindex) |
| content_type / structure | tools / page-structures.md section 1, Cards layout (model: articles/automation-testing-tools/final.md) |
| category | dev-tools (Developer Tools) |
| item_count | 7 |
| rubric | vs-code-review (approved; "Pick by category": Code editors) |
| author | Sameer Misger |
| primary_keyword | code editors |
| secondary_keywords | best code editors (proposed: the plural SERP's own phrasing); code editor for mac (proposed: Nova and Zed cover it); free code editor (proposed: 5 of 7 are free) |
| search_intent | commercial (brief) |
| target_audience | (proposed) developers and engineering leads choosing a team or personal code editor |
| test_data | none. Docs-based only, stated on the page |
| product / competitors | not provided; no client product, no disclosure needed |

## Search intent and SERP notes
- Ahrefs `keywords-explorer-overview` and `serp-overview` both returned "Insufficient plan" (2026-12-05). SERP read by WebSearch instead.
- Top results: Zapier's best code editor list (updated June 2026; 8 editors: VS Code, Sublime Text, Notepad++, Neovim, GNU Emacs, Zed, Textastic, Acode) and Hostinger's 17-editor list (dated Oct 29, 2021, still ranking; it lists Atom, which was sunset in 2022, and WebStorm, a JetBrains product we exclude). Product Hunt and DEV Community roundups add Cursor and Xcode.
- Expected format: one card per editor with use-case label, pros, cons and price. Questions searchers ask: best free editor, Vim vs Neovim, which editors have AI, what Sublime costs.
- Gaps in current results: outdated entries (Atom), no note that Cursor now presents itself as Grok Build, no extension-security or admin-control comparison, prices without dates.

## Methodology
- Candidate pool: every editor named in the SERP roundups above plus the agentic IDEs on our /ai-coding-assistants/ list (Kiro, Google Antigravity, Cursor).
- Inclusion criteria: (1) general-purpose code editor for several languages (language-specific IDEs out); (2) desktop app on at least one of Windows, macOS, Linux; (3) a release in the last 12 months; (4) public docs plus a public price or license; (5) editor-first, with AI optional (agent-first IDEs are covered on /ai-coding-assistants/); (6) passes excluded-vendors.md; (7) every page-facing fact fetchable today (2026-12-05).
- Ordering: rubric total (vs-code-review, below), highest first. Ties: unrounded total, then criteria in weight order, then name A to Z (house practice, rubrics.md rule 6 plus prior pages).
- What was done: official docs, pricing/license pages, release notes, read 2026-12-05 by WebFetch and by source-check.mjs (curl). No installs, no hands-on testing.

### Rule interpretations (applied to every tool the same way)
- **Public marketplace (4):** a public extension catalogue the editor can browse or install from inside the app (VS Code Marketplace, Zed Extension Gallery, Emacs `M-x list-packages`, Sublime Package Control from the Tools menu, Nova Extension Library `nova://` install links). A website of scripts or a link to a community directory with no in-editor install (vim.org scripts, neovimcraft.com) = 0.
- **Signing (1.5):** vendor docs say packages or extensions are signed or signature-checked.
- **Permission scoping or sandboxing (1.5):** a documented capability or permission system; 0 if docs say extensions have full editor permissions or nothing is documented. A separate plugin process with no permission controls (Sublime plugin_host) = 0.
- **Admin allow-list or private marketplace (3):** documented admin control over which extensions install.
- **Built-in languages (4):** docs name languages supported with no extension. **Marketplace language extensions (3):** language extensions in the catalogue credited above (0 when no catalogue is credited). **Built-in debugger (3):** a debugger or debugger interface that ships with the editor.
- **Browser version (2):** an editor that runs in the browser (an agent web app does not count). **Remote development (2):** docs describe working on a remote machine or container while tools or processes run there (VS Code Remote Development, Zed Remote Development, Emacs TRAMP remote processes, Neovim `--listen` TCP + `--remote-ui`). File upload/sync alone (Nova File Transfers, Vim netrw) = 0.
- **AI features (revision 1, lead ruling 1):** counted only when the feature ships with the editor; installable packages, extensions or plugins (GNU ELPA's Ellama, Marketplace or gallery AI extensions, Nova library extensions) are not credited for any tool. Free AI tier = a hosted AI allowance on a $0 plan.
- **Price at scale:** 10 = the vendor says the editor is free to use (commercial use not restricted); 5 = a license or seat must be bought for continued use. Paid AI plans excluded.

## Item dossiers
- **VS Code** (Microsoft; allowed): free editor, Code - OSS under MIT; v1.149, Dec 2, 2026; signed Marketplace, allow-list, private marketplace; agents, MCP, BYOK/local; Copilot Free allowance not numbered.
- **GNU Emacs** (GNU Project): free/libre; 31.1 (Aug 24, 2026); GNU ELPA default archive with signatures; GUD debugger interface; TRAMP remote processes; Ellama (GNU ELPA) for LLM agents, MCP, Ollama and API providers.
- **Zed** (Zed Industries): open source, "free for all to use"; macOS/Windows/Linux; Extension Gallery with capability system; DAP debugger; SSH remote dev; agents, MCP, own keys/local; hosted AI needs Pro ($10/mo) or Business ($30/seat/mo); SSO/SAML/SCIM planned.
- **Sublime Text** (Sublime HQ): Build 4215 (25 Sep 2026); $99 personal (3 years updates), business $65-$50/seat/year; Package Control; plugin_host process.
- **Neovim** (community): 0.12 stable; LSP, Tree-sitter, Lua; Windows 8+, macOS 10.15+, Linux; --listen TCP + --remote-ui; termdebug.
- **Nova** (Panic): extension entitlements (sandbox declarations); Mac-native, macOS 15.6+; v14.1; $99 + tax with a year of updates, $49/year after; built-in debugging, Rust/Swift/C/C++; extensions in JavaScript.
- **Vim** (Vim project): 9.2 (Feb 2026), 9.2.1470 current; Charityware; termdebug; Windows/Mac (MacVim)/Unix.

## Rulings
Lead rulings for revision 1 (2026-12-05):
1. AI features count only when built in or shipped by the editor project itself. Optional packages from a catalogue or marketplace (Ellama in GNU ELPA, VS Code or Zed marketplace AI extensions) don't count, for every editor. Emacs AI = 0.
2. Nova earns the 1.5 permission-scoping points for its documented entitlements (audit-1-c R1, audit-1-a point 2).
3. New order: VS Code, Zed, GNU Emacs, Nova, Sublime Text, Neovim, Vim. Every rank, order and count on the page updated.
4. Sublime GPU (audit-1-b R1): exact replacement text used; source gpu_rendering.html (SB13).
5. Notepad++: FAQ answer from audit-1-a R4 added (couldn't check it on Dec 5, 2026); not listed.
6. The Cursor FAQ stays (confirmed by the lead on 2026-12-05).

## Rubric
rubric: vs-code-review (copied word for word from tech-listicle-team/rubrics.md, Status: approved)

| Criterion | Weight | Rule |
|---|---|---|
| Extensibility | 30% | public marketplace 4; extension security model: signing 1.5, permission scoping or sandboxing 1.5 (0 if extensions run with full editor permissions); admin allow-list or private marketplace 3 |
| Language support | 20% | built-in languages 4; marketplace language extensions 3; built-in debugger 3 |
| Platform reach | 20% | Windows, macOS, Linux 2 each; browser version 2 (1 if terminal or debugger missing); remote development 2 |
| AI features | 15% | agents 3; MCP 2; BYOK or local models 2; free AI tier with numeric allowance 3 (no number 1.5) |
| Price at scale | 15% | free for commercial use 10; paid per seat 5. Paid AI excluded |

### Score sheet
| Tool | Extensibility | Language support | Platform reach | AI features | Price at scale | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| VS Code | 8.5 = 4 Marketplace (VS3) + 1.5 signing (VS4) + 0 full permissions (VS5) + 3 allow-list/private marketplace (VS6, VS7) | 10 = 4 (VS9) + 3 (VS8) + 3 (VS10) | 9 = 6 (VS11) + 1 browser, terminal and debugger missing (VS12) + 2 (VS13) | 8.5 = 3 (VS14) + 2 (VS15) + 2 (VS16) + 1.5 Copilot Free, no number (VS17) | 10 (VS1) | 9.125 | 9.1 (matches /vs-code-review/ and content.js) |
| GNU Emacs | 5.5 = 4 ELPA via list-packages (EM3) + 1.5 signatures (EM4) + 0 none documented + 0 none documented | 10 = 4 major modes for languages (EM6) + 3 ELPA language modes, e.g. ada-mode (EM3) + 3 GUD (EM7) | 8 = 6 (EM2) + 0 no browser editor + 2 TRAMP remote processes (EM8, EM9) | 0 = Ellama (EM11-EM13) is a separately installed package, "distributed separately from the core Emacs" (EM5); not credited (ruling 1) | 10 (EM1) | 6.75 | 6.8 |
| Zed | 5.5 = 4 Extension Gallery (ZD4) + 0 signing not found + 1.5 capability system (ZD5) + 0 allow-list not found (Business admin controls cover AI only, ZD13) | 10 = 4 (ZD6) + 3 (ZD6) + 3 DAP (ZD7) | 8 = 6 (ZD2) + 0 + 2 (ZD8) | 7 = 3 (ZD9) + 2 (ZD9) + 2 (ZD10) + 0 hosted AI needs Pro (ZD12) | 10 (ZD1) | 7.80 | 7.8 |
| Sublime Text | 4 = 4 Package Control from Tools menu (SB5) + 0 + 0 plugin_host has no permission controls (SB6) + 0 | 7 = 4 TypeScript/JSX/TSX by default (SB3) + 3 Package Control "language syntax" label (SB5b) + 0 no built-in debugger found | 6 = 6 (SB2) + 0 + 0 | 0 | 5 license required (SB8) | 4.55 | 4.6 |
| Neovim | 0 = no in-editor catalogue; homepage "Get Plugins" links a community directory (NV2) | 7 = 4 syntax files included (NV4) + 0 + 3 termdebug (NV6) | 8 = 6 (NV5) + 0 + 2 --listen TCP + --remote-ui (NV7, NV8) | 0 | 10 (NV9) | 4.50 | 4.5 |
| Nova | 5.5 = 4 Extension Library with nova:// install (NO6) + 0 signing not found + 1.5 entitlements (NO9) + 0 allow-list not found | 10 = 4 Rust/Swift/C/C++ with no extensions (NO3) + 3 library adds languages (NO6) + 3 built-in debugging (NO4) | 2 = macOS only (NO2) | 0 | 5 paid license (NO7) | 4.80 | 4.8 |
| Vim | 0 = vim.org hosts scripts, no in-editor catalogue (VM2) | 7 = 4 (VM2) + 0 + 3 termdebug (VM5) | 6 = Windows, Mac (MacVim), Unix (VM4) + 0 + 0 | 0 | 10 (VM6) | 4.10 | 4.1 |

Math (revision 1): VS Code 2.55+2.00+1.80+1.275+1.50 = 9.125. Zed 1.65+2.00+1.60+1.05+1.50 = 7.80. Emacs 1.65+2.00+1.60+0+1.50 = 6.75 → 6.8. Nova 1.65+2.00+0.40+0+0.75 = 4.80 → 4.8. Sublime 1.20+1.40+1.20+0+0.75 = 4.55 → 4.6. Neovim 0+1.40+1.60+0+1.50 = 4.50. Vim 0+1.40+1.20+0+1.50 = 4.10.

Order (revision 1): VS Code, Zed, GNU Emacs, Nova, Sublime Text, Neovim, Vim.

No ties after revision 1 (the revision-0 Emacs/Zed tie came from crediting Ellama; ruling 1 removed it).

Sensitivity: if Zed signing or an extension allow-list were found, Zed rises but stays #2. If Nova entitlements were not credited, Nova 4.35 → 4.4 drops to #6 behind Sublime Text and Neovim.

### Also considered (not on the page; page-structures section 1 has no Also considered block)
| Candidate | Why not on the list |
|---|---|
| Notepad++ | notepad-plus-plus.org and npp-user-manual.org refused connections to WebFetch and to source-check (curl) all day on 2026-12-05, so no fact could be checked today (criterion 7). Windows-only; would need re-scoring when reachable. |
| Cursor | cursor.com/pricing and /docs 308-redirect to grok.com; the homepage banner says "Cursor is now Grok Build", and grok.com/product/build presents "Autonomous AI coding agents" (criterion 5; pricing not verifiable). Covered on /ai-coding-assistants/. |
| Kiro, Google Antigravity | Agent-first IDEs priced around AI credits or agent quota (criterion 5); both on /ai-coding-assistants/. |
| Textastic, Acode | Mobile-first editors (criterion 2). |
| Atom | Sunset in 2022 (criterion 3). |
| WebStorm, other JetBrains IDEs | Excluded vendor. |
| Xcode, NetBeans | Language- or platform-specific IDEs (criterion 1). |
| CoffeeCup HTML Editor, Espresso, Codeshare.io, Bluefish, BBEdit, UltraEdit, TextMate, Spacemacs | Web-design tools, a code-sharing site, an Emacs configuration (Spacemacs), or older entries from the 2021 Hostinger list; not scored. BBEdit and TextMate are macOS-only; on the rule interpretations above none would pass Vim's 4.1 without an in-editor catalogue plus a built-in debugger. Not verified today; not on the page. |

## Excluded-vendor check
| Name on page | Company | Listed? | Note |
|---|---|---|---|
| VS Code, Visual Studio Marketplace, Microsoft Intune, WSL | Microsoft | No | allowed |
| GitHub Copilot | GitHub | GitHub listed; Copilot allowed exception | "GitHub" appears only inside "GitHub Copilot"; no github.com links |
| GNU Emacs, GNU ELPA, TRAMP, Ellama | GNU Project / FSF | No | |
| Zed | Zed Industries | No | |
| Claude Agent, Codex CLI (Zed integrations) | Anthropic, OpenAI | No | |
| Sublime Text, Package Control | Sublime HQ / community | No | |
| Neovim, Vim, MacVim, Homebrew, Winget | community / Microsoft | No | Vim Windows installers sit on a github.com site: not linked |
| Nova, Panic, GitLab | Panic, GitLab | No | Nova's homepage also names GitHub: not repeated on the page |
| Cursor, Grok Build, SpaceX | Anysphere (SpaceX) | Cursor listed, ALLOWED EXCEPTION; SpaceX/xAI not listed | FAQ only |
| JetBrains, Cognition (Windsurf), Linux Foundation | listed | Yes | not named. "Linux" used only as an OS name (runtimes/OS ruling 2026-12-05) |

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| VS1 | VS Code free for commercial use | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-12-05 | "VS Code is free for private or commercial use." |
| VS2 | MIT source (Code - OSS) | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-12-05 | "The source code is available to everyone under a standard MIT license." |
| VS3 | Extensions add languages, debuggers, tools | https://code.visualstudio.com/docs/configure/extensions/extension-marketplace | 1 | 2026-12-05 | "Extensions add languages, debuggers, and tools to Visual Studio Code to support your development workflow." |
| VS4 | Marketplace signs extensions | https://code.visualstudio.com/docs/configure/extensions/extension-marketplace | 1 | 2026-12-05 | "The Visual Studio Marketplace signs all extensions when they are published." |
| VS5 | Extensions have full permissions | https://code.visualstudio.com/docs/configure/extensions/extension-marketplace | 1 | 2026-12-05 | "Extensions have the same permissions as VS Code itself." |
| VS6 | Allow-list blocks others | https://code.visualstudio.com/docs/configure/extensions/extension-marketplace | 1 | 2026-12-05 | "all extensions not listed are blocked from installing" |
| VS7 | Private marketplace | https://code.visualstudio.com/docs/configure/extensions/extension-marketplace | 1 | 2026-12-05 | "Private Marketplace" |
| VS8 | Built-in debugger for JS/TS/Node | https://code.visualstudio.com/docs/debugtest/debugging | 1 | 2026-12-05 | "VS Code includes a debugger for JavaScript, TypeScript, and Node.js" |
| VS9 | Languages in the box | https://code.visualstudio.com/docs/languages/overview | 1 | 2026-12-05 | "Several ship in the box, for example, JavaScript, TypeScript, CSS, and HTML" |
| VS10 | Other debuggers via extensions | https://code.visualstudio.com/docs/debugtest/debugging | 1 | 2026-12-05 | "For other languages and runtimes, install" |
| VS11 | Platforms | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-12-05 | "VS Code runs on macOS, Linux, and Windows." |
| VS12 | Web version limits | https://code.visualstudio.com/docs/remote/vscode-web | 1 | 2026-12-05 | "the terminal and debugger are not available" |
| VS13 | Remote Development | https://code.visualstudio.com/docs/remote/remote-overview | 1 | 2026-12-05 | "a container, remote machine, or the Windows Subsystem for Linux" |
| VS14 | Agents | https://code.visualstudio.com/docs/agents/overview | 1 | 2026-12-05 | "An agent uses a model and tools to find relevant code, make changes, and run checks." |
| VS15 | MCP | https://code.visualstudio.com/docs/agents/overview | 1 | 2026-12-05 | "Connect external tools through Model Context Protocol (MCP) servers." |
| VS16 | BYOK and local models | https://code.visualstudio.com/docs/agents/overview | 1 | 2026-12-05 | "or use your own API key (BYOK) or a supported local model" |
| VS17 | Copilot Free, allowance not numbered | https://code.visualstudio.com/docs/setup/copilot | 1 | 2026-12-05 | "Without a plan, signing in enrolls an eligible account in Copilot Free." |
| VS18 | Device policies override user and workspace settings; remote options SSH, Tunnels, Dev Containers, WSL | https://code.visualstudio.com/docs/enterprise/overview | 1 | 2026-12-05 | "These policies override the corresponding user and workspace" |
| VS19 | Telemetry sent to Microsoft by default | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-12-05 | "VS Code collects usage data and sends it to Microsoft" |
| VS20 | Latest release 1.149, Dec 2, 2026 | https://code.visualstudio.com/updates/v1_149 | 1 (release notes) | 2026-12-05 | "December 2, 2026" |
| EM1 | Free/libre editor; 31.1 current | https://www.gnu.org/software/emacs/ | 1 | 2026-12-05 | "free/libre text editor" |
| EM2 | Platforms | https://www.gnu.org/software/emacs/download.html | 1 | 2026-12-05 | "Emacs runs on several operating systems regardless of the machine type." |
| EM3 | GNU ELPA default archive, list-packages | https://elpa.gnu.org/ | 1 | 2026-12-05 | "GNU ELPA is one of the two default package archives of GNU Emacs" |
| EM4 | Package signatures, caution | https://www.gnu.org/software/emacs/manual/html_node/emacs/Package-Installation.html | 1 | 2026-12-05 | "is not a cast-iron guarantee that a package is not malicious" |
| EM5 | GNU ELPA packages ship separately from core Emacs | https://www.gnu.org/software/emacs/manual/html_node/emacs/Package-Installation.html | 1 | 2026-12-05 | "but are distributed separately from the core Emacs" |
| EM6 | Modes for programming languages | https://www.gnu.org/software/emacs/manual/html_node/emacs/Major-Modes.html | 1 | 2026-12-05 | "contains modes for specific programming languages" |
| EM7 | GUD debuggers | https://www.gnu.org/software/emacs/manual/html_node/emacs/Debuggers.html | 1 | 2026-12-05 | "It can run the GNU Debugger (GDB), as well as LLDB, DBX, SDB, XDB" |
| EM8 | TRAMP remote editing scope | https://www.gnu.org/software/tramp/ | 1 | 2026-12-05 | "This extends to editing, version control, dired , and more." |
| EM9 | TRAMP remote processes and remote gdb | https://www.gnu.org/software/tramp/ | 1 | 2026-12-05 | "TRAMP can run debug on remote hosts by calling gdb with a remote file name" |
| EM10 | Remote files via ssh | https://www.gnu.org/software/emacs/manual/html_node/emacs/Remote-Files.html | 1 | 2026-12-05 | "Emacs uses a remote-login program such as ssh" |
| EM11 | Ellama agents | https://elpa.gnu.org/packages/ellama.html | 1 (GNU ELPA package doc) | 2026-12-05 | "For tool-using agents, Ellama reads project instructions from" |
| EM12 | Ellama MCP | https://elpa.gnu.org/packages/ellama.html | 1 | 2026-12-05 | "Use MCP (Model Context Protocol) tools with" |
| EM13 | Ellama default Ollama | https://elpa.gnu.org/packages/ellama.html | 1 | 2026-12-05 | "By default Ellama uses the first available Ollama model." |
| EM14 | Third-party archives at own risk | https://www.gnu.org/software/emacs/manual/html_node/emacs/Package-Installation.html | 1 | 2026-12-05 | "but do so at your own risk" |
| ZD1 | Zed free for all | https://zed.dev/faq | 1 | 2026-12-05 | "Zed (the editor) is free for all to use." |
| ZD2 | Platforms | https://zed.dev/faq | 1 | 2026-12-05 | "Zed supports macOS, Linux, and Windows." |
| ZD3 | Pricing plans | https://zed.dev/pricing | 3 | 2026-12-05 | "Usage-based billing beyond $5" |
| ZD4 | Extension Gallery | https://zed.dev/docs/extensions/installing-extensions | 1 | 2026-12-05 | "Browse and install them from the Extension Gallery." |
| ZD5 | Capability system | https://zed.dev/docs/extensions/capabilities | 1 | 2026-12-05 | "are governed by a capability system" |
| ZD6 | Hundreds of languages, some built in | https://zed.dev/docs/languages | 1 | 2026-12-05 | "Zed supports hundreds of programming languages and text formats." |
| ZD7 | DAP debugger | https://zed.dev/docs/debugger | 1 | 2026-12-05 | "Zed uses the Debug Adapter Protocol (DAP) to provide debugging functionality across multiple programming languages." |
| ZD8 | Remote Development runs tools remotely | https://zed.dev/docs/remote-development | 1 | 2026-12-05 | "The source code, language servers, tasks, and the terminal all run on the remote server." |
| ZD9 | Agent with MCP servers | https://zed.dev/docs/ai/overview | 1 | 2026-12-05 | "MCP servers" |
| ZD10 | Provider API keys and local models | https://zed.dev/docs/ai/overview | 1 | 2026-12-05 | "local models" |
| ZD11 | External agents via ACP | https://zed.dev/docs/ai/overview | 1 | 2026-12-05 | "ACP-integrated agents that run through their own process and configuration" |
| ZD12 | Hosted models need paid plan | https://zed.dev/docs/account/plans-and-pricing | 1 | 2026-12-05 | "require a Pro, Student, or Business plan" |
| ZD13 | SSO not yet available | https://zed.dev/pricing | 3 | 2026-12-05 | "SSO, SAML, and SCIM are planned but not currently available." |
| ZD14 | Free plan with own keys | https://zed.dev/pricing | 3 | 2026-12-05 | "Unlimited use with your API keys or external agents" |
| ZD15 | Large directories limitation | https://zed.dev/docs/remote-development | 1 | 2026-12-05 | "Zed does not currently handle opening very large directories" |
| SB1 | Sublime Text 4 Build 4215 current | https://www.sublimetext.com/ | 3 | 2026-12-05 | "Sublime Text 4 (Build 4215)" |
| SB2 | GPU support on Linux, Mac, Windows (homepage; page wording follows SB13) | https://www.sublimetext.com/ | 3 | 2026-12-05 | "Sublime Text can now utilize your GPU on Linux, Mac and Windows when rendering the interface." |
| SB13 | GPU on by default on Mac, opt-in on Windows and Linux (hardware_acceleration) | https://www.sublimetext.com/docs/gpu_rendering.html | 1 | 2026-12-05 | "By default, Macs will use OpenGL, whereas Windows and Linux machines will use software" |
| SB3 | TypeScript, JSX, TSX by default | https://www.sublimetext.com/ | 3 | 2026-12-05 | "is now shipped by default" |
| SB4 | Linux ARM64 / Raspberry Pi | https://www.sublimetext.com/ | 3 | 2026-12-05 | "Linux ARM64 builds are also available for devices like the Raspberry Pi." |
| SB5 | Package Control from Tools menu | https://packagecontrol.io/installation | 1 (package manager docs) | 2026-12-05 | "Select Install Package Control" |
| SB5b | Package Control language syntax packages | https://packagecontrol.io/ | 1 | 2026-12-05 | "language syntax" |
| SB6 | Plugins in separate process | https://www.sublimetext.com/docs/api_environments.html | 1 | 2026-12-05 | "Sublime Text runs plugins in a separate process from the main editor UI." |
| SB7 | Python 3.14 replaces 3.3 | https://www.sublimetext.com/docs/api_environments.html | 1 | 2026-12-05 | "Python 3.3 is deprecated and will be removed in 2026." |
| SB8 | License required; prices | https://www.sublimehq.com/store/text | 3 | 2026-12-05 | "a license must be purchased for continued use" |
| SB9 | Personal license terms | https://www.sublimehq.com/store/text | 3 | 2026-12-05 | "Personal licenses are a once off purchase, and come with 3 years of updates." |
| SB10 | Business seat tiers | https://www.sublimehq.com/store/text | 3 | 2026-12-05 | "at $65/seat/year for the first 10 seats" |
| SB12 | Git integration documented | https://www.sublimetext.com/docs/index.html | 1 | 2026-12-05 | "Git Integration" |
| SB11 | Linux package managers | https://www.sublimetext.com/docs/linux_repositories.html | 1 | 2026-12-05 | "zypper" |
| NV1 | Neovim description, 0.12 | https://neovim.io/ | 1 | 2026-12-05 | "hyperextensible Vim-based text editor" |
| NV2 | Lua plugins, LSP, Tree-sitter | https://neovim.io/ | 1 | 2026-12-05 | "Create Lua plugins easily." |
| NV3 | Stable release 0.12 | https://neovim.io/ | 1 | 2026-12-05 | "The current stable release version is 0.12" |
| NV4 | Syntax files included | https://neovim.io/doc/user/syntax/ | 1 | 2026-12-05 | "Syntax highlighting enables Vim to show parts of the text in another font or color." |
| NV5 | Platforms | https://neovim.io/doc/install/ | 1 | 2026-12-05 | "Windows 8+ is required." |
| NV6 | Termdebug | https://neovim.io/doc/user/terminal/ | 1 | 2026-12-05 | "The Terminal debugging plugin can be used to debug a program with gdb and view the source code in a Vim window." |
| NV7 | --listen TCP | https://neovim.io/doc/user/starting/ | 1 | 2026-12-05 | "Start RPC server on pipe or TCP address" |
| NV8 | --remote-ui | https://neovim.io/doc/user/remote/ | 1 | 2026-12-05 | "Display the UI of the server in the terminal." |
| NV10 | Homepage "Get Plugins" links to neovimcraft.com (link target confirmed by WebFetch 2026-12-05) | https://neovim.io/ | 1 | 2026-12-05 | "Get Plugins" |
| NV11 | Popular GUIs listed (Neovide, Neovim Qt) | https://neovim.io/ | 1 | 2026-12-05 | "Neovim UIs are" |
| NV9 | License text in Neovim docs | https://neovim.io/doc/user/uganda/ | 1 | 2026-12-05 | "You can use and copy it as much as you like" |
| NO1 | Mac-native editor, v14.1 | https://nova.app/ | 3 | 2026-12-05 | "The next-generation Mac-native editor." |
| NO2 | macOS 15.6+ | https://nova.app/ | 3 | 2026-12-05 | "Requires macOS 15.6" |
| NO3 | Native code without extensions | https://nova.app/ | 3 | 2026-12-05 | "Write native code right in Nova, no extensions required." |
| NO4 | Built-in debugging | https://nova.app/ | 3 | 2026-12-05 | "A debugging sidebar, console debugging, breakpoints, and more." |
| NO5 | Remote file editing | https://nova.app/ | 3 | 2026-12-05 | "Browse, edit, manage, and publish files directly to remote servers" |
| NO6 | Extension Library | https://extensions.panic.com/ | 1 | 2026-12-05 | "Extend Nova with new features, languages, themes, and more." |
| NO7 | Price and renewal | https://nova.app/buy/ | 3 | 2026-12-05 | "Includes one full year of updates and new features." |
| NO9 | Extension entitlements (permission declarations) | https://docs.nova.app/extensions/getting-started/ | 1 | 2026-12-05 | "are required to declare such intentions through the use of Entitlements" |
| NO8 | Trial | https://nova.app/buy/ | 3 | 2026-12-05 | "Use it for up to 30 days from launch." |
| VM1 | Vim description, preinstalled | https://www.vim.org/ | 1 | 2026-12-05 | "Vim is a highly configurable text editor built to make creating and changing any kind of text very efficient." |
| VM2 | Languages and plugin system | https://www.vim.org/ | 1 | 2026-12-05 | "support for hundreds of programming languages and file formats" |
| VM3 | Vim 9.2 features | https://www.vim.org/ | 1 | 2026-12-05 | "Vim 9.2 has been released!" |
| VM4 | Platforms and installers | https://www.vim.org/download.php | 1 | 2026-12-05 | "See the MacVim project for a GUI version" |
| VM5 | Termdebug in Vim | https://vimhelp.org/terminal.txt.html | 1 (Vim help mirror) | 2026-12-05 | "Since this is completely contained inside Vim this also works remotely over an ssh connection." |
| VM7 | netrw protocols (scp, sftp, ftp) | https://vimhelp.org/pi_netrw.txt.html | 1 (Vim help mirror) | 2026-12-05 | "if you can use scp, try:" |
| VM8 | cscope interface | https://vimhelp.org/if_cscop.txt.html | 1 | 2026-12-05 | "Cscope is a tool like ctags, but think of it as ctags on steroids" |
| VM9 | Python interface | https://vimhelp.org/if_pyth.txt.html | 1 | 2026-12-05 | "The Python Interface to Vim" |
| VM10 | ctags-generated tags files | https://vimhelp.org/tagsrch.txt.html | 1 | 2026-12-05 | "has to be generated by a program like ctags" |
| EM15 | Built-in Emacs Lisp debugger | https://www.gnu.org/software/emacs/manual/html_node/emacs/Debuggers.html | 1 | 2026-12-05 | "Emacs also has a built-in debugger for Emacs Lisp programs" |
| VM6 | Charityware license | https://vimhelp.org/uganda.txt.html | 1 | 2026-12-05 | "Vim is Charityware." |
| CU1 | Cursor is now Grok Build | https://cursor.com/ | 1 | 2026-12-05 | "Cursor is now Grok Build" |
| CU2 | SpaceX acquisition | https://cursor.com/blog/joining-spacex | 2 | 2026-12-05 | "Cursor has officially been acquired by SpaceX." |
| CU4 | Cursor pricing and docs redirect to grok.com (WebFetch 2026-12-05: cursor.com/pricing 308 to grok.com/pricing; /docs/configuration/extensions 308 to docs.grok.com) | https://cursor.com/ | 1 | 2026-12-05 | "Cursor is now Grok Build" |
| CU3 | Grok Build positioning | https://grok.com/product/build | 3 | 2026-12-05 | "Autonomous AI coding agents" |

## Absence checks
| Claim on the page | Pages checked (docs, pricing, help, trust, changelog) | Site search used | Result |
|---|---|---|---|
| Emacs WHY: "has no built-in AI" | https://www.gnu.org/software/emacs/ (features), https://www.gnu.org/software/emacs/news/NEWS.31.1 (release notes/changelog), https://www.gnu.org/software/emacs/manual/html_node/emacs/Package-Installation.html (docs), https://www.gnu.org/software/emacs/download.html (no pricing page: free software), https://elpa.gnu.org/ (package archive); no trust/security page exists for the project | site:gnu.org/software/emacs AI assistant OR LLM OR "language model" OR MCP (WebSearch 2026-12-05); NEWS.31.1 searched for LLM, language model, MCP | Only optional packages found (Ellama, llm in GNU ELPA; gptel in NonGNU ELPA). Nothing in core Emacs 31.1. Claim stands. |
| Nova table cell: SSO "Not listed on buy page" | https://nova.app/buy/ (pricing), https://nova.app/ (homepage and features) | visible text of both searched for "SSO", "SAML", "single sign", "team", "volume" (comment blocks excluded), 2026-12-05 | None visible. The buy page's volume-license block is commented out in the HTML, so it is not cited. |
| Sublime table cell: SSO "Not listed on store page" | https://www.sublimehq.com/store/text (pricing), https://www.sublimetext.com/docs/index.html (docs index), https://www.sublimetext.com/ (homepage); no trust/security page found (the download page was unreachable from source-check today) | cache text of all three searched for "SSO", "SAML", "single sign" (2026-12-05) | No mention on any page. The cell names only the store page. |

## Gaps and open questions
1. **Notepad++ left out because its sites were unreachable all day** (both fetchers refused). It appears in the top SERP result; the lead may want it re-checked and scored when the site answers.
2. **Cursor status:** cursor.com pricing and docs now redirect to grok.com; the page explains this in one FAQ answer. /cursor-review/ (live, Nov 15) may need a currency update; not linked from this page.
3. Revision 1: Ellama no longer credited (ruling 1); Emacs #3. No ties remain.
6. Zed: no numeric free AI allowance on the Free plan (hosted AI needs Pro); scored 0 on that element.
7. Screenshots/logos: marked [NEEDS HUMAN INPUT] for the user (do not block audit).
8. Ahrefs keyword and SERP tools unavailable on the current plan.

## Internal link candidates
- /vs-code-review/ (live, written) · anchor "VS Code review"
- /ai-coding-assistants/ (live, written) · anchor "AI coding assistants"
- /github-copilot-review/ (live, written) · anchor "Copilot review"
