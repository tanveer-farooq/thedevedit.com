# Research: terminal emulators
Date: 2026-12-05

## Inputs
- slug: terminal-emulators · url: /terminal-emulators/ · content_type: tools · structure: page-structures.md section 1 (Cards) · item_count: 7 · author: Sameer Misger · rubric: terminal-emulators (approved 2026-12-05) · category: dev-tools · ships noindex
- primary_keyword: terminal emulators
- secondary_keywords (proposed): best terminal emulators; GPU terminal emulator; terminal emulator for Windows; terminal emulator for macOS. Reason: the SERP pages split by OS and by GPU-accelerated "new tier".
- target_audience (proposed): developers, SREs and engineering leads picking a desktop terminal for themselves or a team. Reason: commercial intent, B2B dev-tools site.
- search_intent: commercial investigation (brief: commercial)
- product: none (no client product on the page, so no disclosure line needed)
- test_data: none. Docs-based page; no hands-on test claims.

## Search intent and SERP notes
- Ahrefs `serp-overview` and `keywords-explorer-overview` both returned "Insufficient plan" (2026-12-05), so SERP notes come from a web search.
- Ranking pages are listicles (G2 Learn, CTO Club, guideflow, dev.to "State of Linux terminal emulators in 2026"). Common picks: Alacritty, Windows Terminal, kitty, WezTerm, Ghostty, iTerm2, Warp; Linux desktop defaults (GNOME Terminal, Konsole) and SSH clients (PuTTY, Tera Term) also appear.
- Gaps: most pages mix SSH clients and desktop terminals, give no release dates (WezTerm's last tagged release is Feb 2024), and don't say which platforms each tool runs on. This page states the platform split, the latest release date and the pricing basis for each tool.

## Methodology
- Docs-based: official docs, download and release pages and pricing pages, read 2026-12-05. No install, run or benchmark.
- Inclusion criteria: (1) a desktop terminal emulator for local shells (not an SSH-only client or a desktop-environment default); (2) a stable or tagged release in the last 12 months, dated on a vendor page; (3) docs on a vendor-controlled domain we can cite (github.com is an excluded vendor and can't be linked); (4) usable for free; (5) passes excluded-vendors.md.
- Candidates from the SERP pages above plus the vendors' own comparison pages (Warp's terminal-features table names iTerm2, Alacritty, WezTerm).
- Ordering: by the approved `terminal-emulators` rubric total (internal only; the page shows rank in words).
- Rubric reading applied to every tool the same way:
  - "documented" = stated on a vendor-controlled page fetched today.
  - True color and font ligatures is one element: credited only when the vendor documents both.
  - Free and entry access: a tool with no paid edition, free to download and open source or explicitly free, counts as "free for commercial use with core features". Warp has a paid product, so it is scored on the second clause (free tier yes; cheapest paid plan $20/month is above $15) = 8.
  - Open source code: credited when the vendor's site calls it open source or free software, states a licence, or documents building it from its public source.
  - Usable with no account, telemetry opt-out, signed releases: credited only when a vendor page says so. Local apps that never mention accounts or telemetry don't get the element.
  - Team admin controls: only Warp sells a team plan, so only Warp is assessed; the six others are "not deducted".

## Item dossiers (3 lines max each)
- **Ghostty**: MIT, non-profit (Hack Club fiscal sponsor); 1.4.0 released 2026-10-27; macOS and Linux; Windows "planned"; text config only.
- **Warp**: site now leads with Warp Factories; terminal is "open-source"; Free $0, Build $20/month, Max $200/month, Business from $50/user/month (up to 25 seats), Enterprise contact sales; SAML SSO on Business and Enterprise; login optional.
- **kitty**: 0.51.1 (2026-11-23); macOS and Linux binaries; kitty.conf; kittens; paste confirm.
- **iTerm2**: 3.7.9 security update built 2026-11-20 (macOS 13+); GPL v2; PGP-signed release message; Secure Keyboard Entry.
- **Rio**: 0.5.32 (2026-11-15); Windows, macOS, Linux, FreeBSD; GPU renderer (Metal/Vulkan native, wgpu on Windows); split panels; open source.
- **Windows Terminal**: stable moved to 1.24 in the 2026-03-05 release post; Windows only; open-source repo per FAQ; multiLinePasteWarning default true.
- **Alacritty**: 0.17.0 released 2026-04-06; BSD, Linux, macOS, Windows; "beta level of readiness"; TOML config; tabs only as macOS-exclusive actions.

## Rubric
rubric: terminal-emulators (tech-listicle-team/rubrics.md, Status: approved (user, 2026-12-05)), copied word for word:

| Criterion | Weight | Rule |
|---|---|---|
| Terminal capability | 30% | Six elements: GPU rendering, splits or panes, tabs, true color and font ligatures, config file, shell integration (command marks or blocks). 10, minus 1 each not documented, floor 5. |
| Host platforms | 15% | Windows, macOS, Linux. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free for commercial use with core features, or a free tier plus a paid plan at or below $15/user/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Privacy and security | 25% | From 10, minus 1 each missing: open source code, usable with no account, telemetry off or opt-out documented, signed releases, secure keyboard entry or paste protection, team admin controls (SSO or policy) where a paid team plan exists, else not deducted (floor 4). |

### Score sheet
| Tool | Terminal capability | Host platforms | Free and entry | Pricing clarity | Privacy and security | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Rio | 10: GPU R3, splits R4, tabs R5, ligatures R8 + truecolor R9, config R7, shell integration R6 | 10: R2 | 10: open source, no paid edition (R1) | 10: no paid product | 7: open source R1, notarized R10; minus no-account, telemetry, paste protection (AB7) | 9.25 | 9.3 |
| Ghostty | 10: GPU G1, splits+tabs G1, ligatures G1 + direct-color SGR G4, config G2, shell integration G3 | 8: macOS, Linux (G1) | 10: MIT, no paid edition (G7) | 10: no paid product | 8: open source G7, signed G5, paste protection G4; minus no-account, telemetry (not documented; G9 update-check line not credited, AB1) | 9.20 | 9.2 |
| kitty | 10: GPU K1, splits K2, tabs K1, ligatures K1 + true color K2, kitty.conf K5, shell integration K4 | 8: macOS, Linux (K3) | 10: no paid edition, donations only (K8), source build (K7) | 10: no paid product | 8: open source K7, paste confirm K5, notarized K9; minus no-account, telemetry (AB4) | 9.20 | 9.2 |
| Warp | 10: GPU W9, splits W5, tabs W12, ligatures W8 + 24-bit W7, settings.toml W6, Blocks W4 | 10: W3 | 8: free tier yes (W2); cheapest paid $20/month (also $18 under the toggle) > $15 | 8: minus Enterprise "Contact Sales" (W2), minus add-on usage rate not published (W2, AB2); entry plan has a Monthly toggle | 9: open source W1, no account W3, telemetry opt-out W2/W11, signed W3, SSO W10; minus secure keyboard entry or paste protection (AB3) | 9.15 | 9.2 |
| iTerm2 | 10: GPU I4, split panes I3, tabs I3, ligatures I5 + 24-bit I2, Dynamic Profiles file I8, shell integration I7 | 6: macOS (I1) | 10: free software, GPL v2 (I1) | 10: no paid product | 8: open source I1, signed I2, Secure Keyboard Entry I6; minus no-account, telemetry (AB5) | 8.90 | 8.9 |
| Windows Terminal | 9: GPU T1, panes T2, tabs T1, settings.json T5, shell integration marks T3; minus true color (ligature control T9 only, AB8) | 6: Windows (T1) | 10: free download T7, open source T6 | 10: no paid product | 7: open source T6, paste warning T4; minus no-account, telemetry, signed releases (AB9) | 8.35 | 8.4 |
| Alacritty | 7: GPU (OpenGL) A1, tabs (macOS-exclusive actions) A3, config A3; minus splits, ligatures, shell integration (AB10) | 10: A1 | 10: Apache-2.0, no paid edition (A4) | 10: no paid product | 6: open source (A4); minus no-account, telemetry, signed releases, paste protection (AB11) | 8.10 | 8.1 |

Weighted: 0.30·TC + 0.15·HP + 0.15·FE + 0.15·PC + 0.25·PS. Ghostty and kitty tie at 9.20; tied tools are listed alphabetically (lead ruling 3, stated on the page in "How we rank").

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| G1 | Ghostty runs on macOS and Linux; Windows planned; GPU via Metal/OpenGL; tabs and splits; ligatures; themes; Quick Terminal | https://ghostty.org/docs/features | 1 | 2026-12-05 | "Ghostty runs on macOS and Linux" "Windows support is planned for the future." "Ghostty uses Metal on macOS and OpenGL on Linux" "each with its own tabs and splits" "You can use fonts that have ligatures and Ghostty will render them correctly." "Ghostty ships with hundreds of themes" "animates down below the menu bar" |
| G2 | Text-file configuration only | https://ghostty.org/docs/config | 1 | 2026-12-05 | "Ghostty is configured using a text-based configuration file." "Presently, the text-based configuration is the only way to configure Ghostty." |
| G3 | Automatic shell integration for 5 shells; macOS /bin/bash needs manual sourcing | https://ghostty.org/docs/features/shell-integration | 1 | 2026-12-05 | "Ghostty can automatically inject shell integration for bash, elvish, fish, nushell, and zsh." "does not support automatic shell integration" |
| G4 | Paste protection; direct-color SGR; macOS auto secure input | https://ghostty.org/docs/config/reference | 1 | 2026-12-05 | "Require confirmation before pasting text that appears unsafe." "colors produced by direct-color SGR sequences" "will automatically enable the" |
| G5 | macOS binaries signed and notarized | https://ghostty.org/docs/install/binary | 1 | 2026-12-05 | "These binaries are signed and notarized by the Ghostty project." |
| G6 | 1.4.0 released Oct 27, 2026 | https://ghostty.org/docs/install/release-notes | 1 | 2026-12-05 | "1.4.0 - Released on October 27, 2026" |
| G7 | MIT licence; non-profit; Hack Club owns project | https://ghostty.org/docs/sponsor | 2 | 2026-12-05 | "The project remains licensed under the MIT license" "Ghostty is developed as non-profit work, supported by donations." "owned by a 501(c)(3) non-profit organization, Hack Club" |
| G8 | Native GUI: AppKit on macOS, GTK4 on Linux | https://ghostty.org/docs/about | 1 | 2026-12-05 | "uses AppKit and SwiftUI" "uses the GTK4 C API" |
| G9 | Update check sends nothing beyond standard network information (updates only; not credited for telemetry) | https://ghostty.org/docs/config/reference | 1 | 2026-12-05 | "Checking or downloading an update does not send any information to the project beyond standard network information" |
| W1 | Warp terminal is open source | https://www.warp.dev/ | 3 | 2026-12-05 | "An open-source terminal built for AI-assisted software development." |
| W2 | Warp plans, prices (toggle also shows Build $18 and Business $45, unlabelled; page text says Build $20/month and Business $50/user/month in the plan table), metering, BYO keys, telemetry setting, SSO, Enterprise via sales | https://www.warp.dev/pricing | 3 | 2026-12-05 | "Includes core terminal features" "$20 of agent usage included each month" "Cloud and local agent usage is metered at API rates." "$50 /user /month" "Contact Sales" "your own API keys for OpenAI, Anthropic, or Google models" "Available for individual users and organizations with 10 or fewer employees" "Configure app telemetry and data settings in Settings > Privacy." "SAML-based SSO" "Bring Claude Code, Codex, and the Warp Agent into Oz cloud environments" |
| W3 | Platforms; login optional; official builds code-signed | https://docs.warp.dev/getting-started/quickstart/installation-and-setup/ | 1 | 2026-12-05 | "Warp is supported on macOS (Intel and Apple silicon), Windows (x86_64 and ARM64), and Linux (x86_64 and ARM64)." "Optionally, you can skip this step." "the production code-signing identity" |
| W4 | Blocks | https://docs.warp.dev/terminal/blocks/ | 1 | 2026-12-05 | "A Block groups commands and outputs into one atomic unit." |
| W5 | Split panes | https://docs.warp.dev/terminal/windows/split-panes/ | 1 | 2026-12-05 | "divide a tab into multiple rectangular panes" |
| W6 | settings.toml config file | https://docs.warp.dev/terminal/settings/ | 1 | 2026-12-05 | "Warp stores your preferences in a plain-text file called settings.toml" |
| W7 | 24-bit true color | https://docs.warp.dev/terminal/comparisons/terminal-features/ | 1 | 2026-12-05 | "24-bit (true color) YES" |
| W8 | Ligatures setting | https://docs.warp.dev/terminal/appearance/text-fonts-cursor/ | 1 | 2026-12-05 | "Show ligatures in terminal" "Enabling ligatures can reduce performance." |
| W9 | GPU rendering | https://docs.warp.dev/terminal/appearance/size-opacity-blurring/ | 1 | 2026-12-05 | "render new Warp windows with an integrated GPU" |
| W9b | GPU rendering (stronger statement) | https://docs.warp.dev/_llms-txt/terminal.txt | 1 | 2026-12-05 | "Warp is a modern terminal built in Rust with GPU rendering" |
| W10 | SAML SSO on Business and Enterprise | https://docs.warp.dev/enterprise/security-and-compliance/sso/ | 1 | 2026-12-05 | "SAML SSO is included with Business and Enterprise plans" |
| W11 | Telemetry opt-out documented | https://docs.warp.dev/support-and-community/privacy-and-security/privacy/ | 1 | 2026-12-05 | "How to disable telemetry and crash reporting" |
| W12 | Tabs | https://docs.warp.dev/terminal/windows/tabs/ | 1 | 2026-12-05 | "How to use Tabs" |
| W13 | Supported shells | https://docs.warp.dev/getting-started/supported-shells | 1 | 2026-12-05 | "Customize your zsh shell environment" "Customize your Fish shell environment" "Customize your PowerShell shell environment" |
| K1 | GPU-based; ligatures; tabs and splits; kittens; SSH file editing | https://sw.kovidgoyal.net/kitty/ | 1 | 2026-12-05 | "The fast, feature-rich, GPU based terminal emulator." "Ligatures, emoji with per glyph font substitution" "Programmable tabs, splits and multiple layouts to manage windows" "Extend with kittens using the Python language" "Edit or download remote files in an existing SSH session" |
| K2 | True color; Splits layout | https://sw.kovidgoyal.net/kitty/overview/ | 1 | 2026-12-05 | "true color, bold/italic fonts" "created using horizontal and vertical splits" |
| K3 | Binaries for macOS and Linux; don't move binary | https://sw.kovidgoyal.net/kitty/binary/ | 1 | 2026-12-05 | "You can install pre-built binaries of kitty if you are on macOS or Linux" "Do not copy the kitty binary out of the installation folder." |
| K4 | Shell integration, prompt jumping, pager | https://sw.kovidgoyal.net/kitty/shell-integration/ | 1 | 2026-12-05 | "Jump to the previous/next prompt in the scrollback" "in a pager such as less" |
| K5 | kitty.conf, live reload, restart caveat, paste confirm | https://sw.kovidgoyal.net/kitty/conf/ | 1 | 2026-12-05 | "The configuration is automatically reloaded when modified" "require a full restart of kitty" "Confirm the paste if the text to be pasted contains any terminal control codes" |
| K6 | 0.51.1 dated 2026-11-23 | https://sw.kovidgoyal.net/kitty/changelog/ | 1 | 2026-12-05 | "0.51.1 [2026-11-23]" |
| K7 | Runs from source | https://sw.kovidgoyal.net/kitty/build/ | 1 | 2026-12-05 | "kitty is designed to run from source, for easy hack-ability." |
| K8 | Donations | https://sw.kovidgoyal.net/kitty/support/ | 2 | 2026-12-05 | "consider donating so that I can devote more time to kitty development" |
| K9 | macOS bundle notarized | https://sw.kovidgoyal.net/kitty/changelog/ | 1 | 2026-12-05 | "macOS: Notarize the kitty application bundle" |
| I1 | macOS; free software; GPL v2 | https://iterm2.com/ | 3 | 2026-12-05 | "It works on Macs with macOS 10.14 or newer." "It is free software" "iTerm2 is licensed under GPL v2." |
| I2 | 3.7.9 security update, Nov 20, 2026, macOS 13+; 24-bit; PGP-signed | https://iterm2.com/downloads.html | 1 | 2026-12-05 | "iTerm2 3.7.9 (macOS 13+)" "Built on November 20, 2026." "This is a security update." "Fix how 24-bit colors are reported to work with vim" "BEGIN PGP SIGNED MESSAGE" |
| I3 | Split panes, tmux, Claude Code, password manager, Advanced Paste, vertical tabs | https://iterm2.com/features.html | 3 | 2026-12-05 | "Divide a tab up into multiple panes" "tmux windows become real iTerm2 windows and tabs" "such as working, waiting for you, done, or failed" "securely encrypted in macOS's keychain" "edit text before pasting it" "Put your tabs on the side of the window" |
| I4 | GPU renderer | https://iterm2.com/documentation-preferences-general.html | 1 | 2026-12-05 | "The GPU renderer improves drawing performance, but it may use more energy." |
| I5 | Ligatures, slower | https://iterm2.com/documentation-preferences-profiles-text.html | 1 | 2026-12-05 | "Ligatures use a slower text-shaping API" |
| I6 | Secure Keyboard Entry | https://iterm2.com/documentation-menu-items.html | 1 | 2026-12-05 | "the operating system will prevent other programs running on your computer from being able to see what you are typing" |
| I7 | Shell integration shells | https://iterm2.com/documentation-shell-integration.html | 1 | 2026-12-05 | "Shell integration is compatible with bash, fish (2.3 and later), nushell (0.100 and later), tcsh, xonsh (iTerm2 3.6.10 and later), and zsh." |
| I8 | Dynamic Profiles file | https://iterm2.com/documentation-dynamic-profiles.html | 1 | 2026-12-05 | "store your profiles in a file outside the usual macOS settings database" |
| R1 | Open source; Windows MSI and portable | https://rioterm.com/ | 3 | 2026-12-05 | "Open source and trusted by thousands of developers." "MSI installer and portable executables for Windows 10 or later." |
| R2 | Platforms; features in development; image protocols | https://rioterm.com/docs/features | 1 | 2026-12-05 | "Rio is available for Microsoft Windows, Linux distros, FreeBSD and Apple MacOS." "Many other features are in development." |
| R3 | GPU renderer: native Metal (macOS) and Vulkan (Linux); wgpu on Windows | https://rioterm.com/docs/config | 1 | 2026-12-05 | "Sugarloaf ships native backends for Metal (macOS) and Vulkan (Linux)" |
| R4 | Split panels on by default | https://rioterm.com/docs/features/split-panels | 1 | 2026-12-05 | "Rio supports split feature and it is enabled by default." |
| R5 | Tab modes | https://rioterm.com/docs/features/navigation | 1 | 2026-12-05 | "Tab (default), NativeTab (macOS only), and Plain" |
| R6 | Shell integration (OSC 133) | https://rioterm.com/docs/features/shell-integration | 1 | 2026-12-05 | "power prompt navigation and notify-on-command-finish" "Rio's zsh integration sends them, and so does fish 4." |
| R7 | TOML config file | https://rioterm.com/docs/config | 1 | 2026-12-05 | "configuration file path is ~/.config/rio/config.toml" |
| R8 | 0.5.32 dated 2026-11-15; ligatures can be turned off; Windows ConPTY | https://rioterm.com/changelog | 1 | 2026-12-05 | "0.5.32 (2026-11-15)" "turns ligatures off" "from the Windows Terminal project" |
| R9 | Truecolor | https://rioterm.com/changelog | 1 | 2026-12-05 | "xterm-rio advertises 256 colors and truecolor." |
| R10 | Notarized stable builds | https://rioterm.com/changelog | 1 | 2026-12-05 | "Rio stable versions are notarized now." |
| T1 | WT tabs, panes, GPU engine; host for shells | https://learn.microsoft.com/en-us/windows/terminal/ | 1 | 2026-12-05 | "a GPU accelerated text rendering engine" "a modern host application for the command-line shells you already love" |
| T2 | Panes | https://learn.microsoft.com/en-us/windows/terminal/panes | 1 | 2026-12-05 | "run multiple command-line applications next to each other within the same tab" |
| T3 | Shell integration marks | https://learn.microsoft.com/en-us/windows/terminal/tutorials/shell-integration | 1 | 2026-12-05 | "Show marks for each command in the scrollbar" "Automatically jump between commands" "How to enable shell integration marks" |
| T4 | Multi-line paste warning, default true | https://learn.microsoft.com/en-us/windows/terminal/customize-settings/interaction | 1 | 2026-12-05 | "without you having time to validate the commands" "multiLinePasteWarning" |
| T5 | settings.json; WSL profiles auto-created | https://learn.microsoft.com/en-us/windows/terminal/install | 1 | 2026-12-05 | "you can edit the settings.json file" "Windows Terminal will automatically create profiles for you if you have WSL distributions" |
| T6 | Open source; shells; no mixed admin tabs; VS Code; channels | https://learn.microsoft.com/en-us/windows/terminal/faq | 1 | 2026-12-05 | "Windows Terminal open-source repo" "Azure Cloud Shell, Git Bash" "is not supported due to security concerns" "Visual Studio Code is xtermjs and written in TypeScript while Windows Terminal is native code" "Windows Terminal (Canary)" |
| T7 | Free download | https://apps.microsoft.com/detail/9n0dx20hk701 | 3 | 2026-12-05 | "Windows Terminal - Free download and install on Windows" |
| T8 | Stable moved to 1.24 (Mar 5, 2026); eligibility evidence only, not on the page. Stable 1.25 since 2026-10-02 per third-party reports of the GitHub release; not citable | https://devblogs.microsoft.com/commandline/windows-terminal-preview-1-25-release/ | 2 | 2026-12-05 | "We are also updating Windows Terminal stable to version 1.24" |
| T10 | Preview-then-stable release flow | https://learn.microsoft.com/en-us/windows/terminal/faq | 1 | 2026-12-05 | "New features go into Windows Terminal Preview first" |
| T9 | Ligature control via font features | https://learn.microsoft.com/en-us/windows/terminal/customize-settings/profile-appearance | 1 | 2026-12-05 | "Enables ss01 and disables ligatures" |
| A4 | Apache-2.0 licence; latest stable 0.17.0 (crates.io API; the crates.io page itself renders by script) | https://crates.io/api/v1/crates/alacritty | 6 | 2026-12-05 | "Apache-2.0" |
| A1 | OpenGL; platforms; beta; Vi mode, search, hints, multi-window | https://alacritty.org/ | 3 | 2026-12-05 | "A cross-platform, OpenGL terminal emulator" "The supported platforms currently consist of BSD, Linux, macOS and Windows." "is considered to be at a beta level of readiness" "Move around and create selections using vi bindings" "Search for any text within the scrollback buffer" "Mark any text for mouse or keyboard interaction" "Improve resource usage by using only a single Alacritty process" "rather than reimplementing their functionality" |
| A2 | 0.17.0 released Apr 06, 2026 | https://alacritty.org/changelog_0_17_0.html | 1 | 2026-12-05 | "Version 0.17.0 Release Apr 06, 2026" |
| A3 | TOML config; no default file; macOS-exclusive tab actions; IPC unix only; OSC 52; Wayland position | https://alacritty.org/config-alacritty.html | 1 | 2026-12-05 | "Alacritty's configuration file uses the TOML format." "Alacritty doesn't create the config file for you" "CreateNewTab Create new window in a tab." "Offer IPC using alacritty msg" "Import additional configuration files." "has no effect on Wayland" |

## Absence checks
Rows cover the rubric deductions above (none is stated as an absence sentence on the page) so the auditor can check the scoring.

| Claim on the page | Pages checked (docs, pricing, help, trust, changelog) | Site search used | Result |
|---|---|---|---|
| AB1 (score only) Ghostty: no-account use and telemetry opt-out not documented | ghostty.org/docs/about, /docs/features, /docs/config, /docs/config/reference, /docs/install/binary, /docs/install/release-notes, /docs/sponsor (no pricing or trust page exists) | `site:ghostty.org telemetry`; cache grep "telemetry", "account" | Not found. The config reference says an update check "does not send any information to the project beyond standard network information" (G9), but that covers updates only (lead ruling 4), so no telemetry credit. Deduction stands. |
| AB2 (score only) Warp: no per-unit rate for add-on agent usage | warp.dev/pricing, docs.warp.dev support llms text (plans and billing), docs.warp.dev/llms.txt | cache grep "per credit", "$ of/for/per"; WebFetch of pricing page | Pricing says "pay-as-you-go rates" and "metered at API rates" with no rate. Deduction stands. |
| AB3 (score only) Warp: secure keyboard entry or paste protection not documented | docs.warp.dev terminal, support, enterprise and getting-started llms texts (full docs), warp.dev/pricing | grep "secure input", "secure keyboard", "paste protection", "paste warning" | Only bracketed paste is mentioned. Deduction stands. |
| AB4 (score only) kitty: no-account, telemetry not documented | sw.kovidgoyal.net/kitty/, /binary/, /build/, /conf/, /faq/, /support/, /changelog/ | grep "telemetry", "signature", "gpg", "signed", "notariz" | No-account and telemetry not found; notarization found (K9), so signed releases is credited. |
| AB5 (score only) iTerm2: no-account and telemetry not documented | iterm2.com, /features.html, /faq.html, /downloads.html, /documentation-preferences-general.html, /documentation-menu-items.html | grep "telemetry", "analytics", "account" | Not found. Deduction stands. |
| AB6 (score only) Rio: true color not documented | rioterm.com/docs/features, /docs/escape-sequence-support, /docs/config, /changelog | grep "true color", "truecolor", "24-bit", "38:2", "38;2", "RGB" | Found ("truecolor", changelog, R9). No deduction. |
| AB7 (score only) Rio: no-account, telemetry, paste protection not documented | rioterm.com, /docs/install, /docs/config, /docs/features, /changelog | grep "telemetry", "signed", "notariz", "paste" | No-account, telemetry and paste protection not found; notarization found (R10). Deduction stands for those three. |
| AB8 (score only) Windows Terminal: true color not documented on Microsoft Learn | learn.microsoft.com/windows/terminal/ overview, /customize-settings/rendering, /profile-appearance, /faq, /install | `site:learn.microsoft.com windows terminal "24-bit" OR "true color"`; recheck of all cached WT pages for "truecolor", "true color", "24-bit", "38;2", "38:2" | Only a 2016 Windows Console blog post and PowerShell docs; nothing in Windows Terminal docs. Deduction stands. |
| AB9 (score only) Windows Terminal: no-account, telemetry, signed releases not documented | Microsoft Learn overview, install, FAQ, interaction, startup pages; Microsoft Store listing | grep "telemetry", "signed", "account" | Not found. Deduction stands. |
| AB10 (score only) Alacritty: splits, ligatures, shell integration not documented on alacritty.org | alacritty.org, /config-alacritty.html, /changelog_0_17_0.html (feature docs live on an excluded domain) | `site:alacritty.org`; grep "split", "ligature", "OSC 133", "prompt" | Not found. Deduction stands. |
| AB11 (score only) Alacritty: no-account, telemetry, signed releases, paste protection not documented | alacritty.org, /config-alacritty.html, changelogs | grep "telemetry", "signed", "paste" | Only OSC 52 clipboard controls (not paste protection). Deduction stands. |

## Rulings
Lead rulings for revision 1 (2026-12-05):
1. Rio truecolor is credited. Every feature was searched under all spellings ("truecolor", "true color", "24-bit", "38;2", "38:2") for all 7 tools: Ghostty (direct-color SGR, G4), Warp (W7), kitty (K2), iTerm2 (I2) and Rio (R9) document it; Windows Terminal (AB8 stands, per audit-1-c) and Alacritty (lose the element on ligatures anyway) do not.
2. Notarization counts as "signed releases", as for Ghostty. Checked evenly: Ghostty G5, kitty K9, Rio R10, Warp W3 (code-signing identity), iTerm2 I2 (PGP-signed); Windows Terminal and Alacritty: no signing or notarization statement on their cached pages (grep "notariz", "code sign", "signed"), so no change.
3. Exact ties at the unrounded total are broken alphabetically and the page says so (Ghostty #2, kitty #3).
4. Ghostty's update-check statement covers updates only, so no telemetry point.
5. Free and entry access: the reading in Methodology stands (house pattern).
6. Warp: no "starts at $50" or "from $50" wording, because $45 also appears under the toggle (audit-1-a R10).
Resulting order: Rio 9.25, Ghostty 9.20, kitty 9.20, Warp 9.15, iTerm2 8.90, Windows Terminal 8.35, Alacritty 8.10.

## Excluded-vendor check
- All 7 tools and their makers checked against excluded-vendors.md: Ghostty (Hack Club), Warp (Warp), kitty (Kovid Goyal), iTerm2 (George Nachman), Rio (Rio Terminal project), Windows Terminal (Microsoft, allowed), Alacritty (Alacritty project). None listed.
- Left out of the page text on purpose: GitHub (excluded; most of these projects host source and binaries there, so no github.com link is used anywhere), JetBrains (Ghostty's embedded default font is JetBrains Mono), Sentry (Warp's crash reporter, named on its privacy page).
- Also considered (not on the page):
  - WezTerm: last tagged release 20240203 on wezterm.org/changelog.html, so it fails the 12-month release criterion.
  - Tabby: tabby.sh lists features but its releases and dates are only on an excluded domain.
  - Wave Terminal: describes itself as a terminal "with superpowers" (file previews, editor, web browser, AI); closer to a workspace than a terminal emulator; not scored.
  - GNOME Terminal, Konsole, PuTTY: desktop defaults or SSH clients, outside criterion 1.

## Gaps and open questions
- Screenshots: every card needs one (marked `[NEEDS HUMAN INPUT]` in the draft). Avoid any capture that shows GitHub branding (most of these sites link to it in the header).
- Warp pricing page shows both $20 and $18 for Build (and $45 for Business) under a Monthly/Annual toggle without labelling which is which in the page text; the draft uses the listed $20/month and doesn't state an annual rate.
- Ahrefs data unavailable (plan limit), so keyword volume and difficulty are not recorded.
- Warp's review page (/warp-review/) is still a placeholder, so the Warp card doesn't link to it.

## Internal link candidates
- /claude-code-review/ (anchor "Claude Code") in the iTerm2 card
- /vs-code-review/ (anchor "VS Code review") in the FAQ
