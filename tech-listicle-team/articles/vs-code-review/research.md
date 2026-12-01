# Research: VS Code review
Date: 2026-11-15

## Inputs
| Field | Value |
|---|---|
| slug | vs-code-review |
| content_type / structure | review / page-structures.md section 2 |
| tools_covered | VS Code (Microsoft; allowed) |
| test_data | not provided. Docs-based only; section 2.5 removed per coordinator (audit rule), header STRUCTURE NOTE |
| primary_keyword | vs code review (proposed: exact review query; Ahrefs not used, demo keywords only) |
| secondary_keywords | is vs code free; vs code alternatives; vs code extensions (proposed) |
| target_audience | developers and engineering leads choosing a team editor (proposed) |
| search_intent | commercial investigation (proposed) |
| byline | TheDevEdit Editorial Team (About block from playwright-review/draft.md) |

## Methodology
- Docs-based only, stated on page. All quotes fetched fresh 2026-11-15 (WebFetch); no rows reused from sibling articles (queue.md rule 2 replaces the old 7-day reuse rule).
- No code-editor rubric existed in the category; the testing rubric (Stability, Browser coverage...) does not fit an editor. New code-editor rubric below; flag for lead to adopt as category standard.
- Alternatives: Cursor (allowed exception), Zed, Sublime Text, Neovim. Not scored.

### Rubric (code editors, literal)
| Criterion | Weight | Rule |
|---|---|---|
| Extensibility | 30% | public marketplace 4; extension security model: signing 1.5, permission scoping or sandboxing 1.5 (0 if extensions run with full editor permissions); admin allow-list or private marketplace 3 |
| Language support | 20% | built-in languages 4; marketplace language extensions 3; built-in debugger 3 |
| Platform reach | 20% | Windows, macOS, Linux 2 each; browser version 2 (1 if terminal or debugger missing); remote development 2 |
| AI features | 15% | agents 3; MCP 2; BYOK or local models 2; free AI tier with numeric allowance 3 (no number 1.5) |
| Price at scale | 15% | free for commercial use 10; paid per seat 5. Paid AI excluded |

### Score sheet
| Criterion | Score | Evidence |
|---|---|---|
| Extensibility | 8.5 (4+1.5+0+3; full permissions per V7b) | V5, V6, V7, V7b |
| Language support | 10 (4+3+3) | V8, V9, V10 |
| Platform reach | 9 (6+1+2) | V11, V12, V13 |
| AI features | 8.5 (3+2+2+1.5) | V14, V15, V16, V17 |
| Price at scale | 10 | V1 |

Math (rev. 1): 2.55 + 2.00 + 1.80 + 1.275 + 1.50 = 9.125 → 9.1

## Item dossier
- **VS Code** (code.visualstudio.com, Microsoft): free editor, Code - OSS under MIT; Windows/macOS/Linux, web version, remote dev; extensions marketplace; AI agents via GitHub Copilot/BYOK/local; enterprise policies. Latest 1.146 (Nov 11, 2026).

## Excluded-vendor check
| Name on page | Company | Listed? | Note |
|---|---|---|---|
| VS Code, Visual Studio Marketplace, Intune, WSL | Microsoft | No | allowed |
| GitHub Copilot | GitHub | GitHub listed, Copilot ALLOWED | "GitHub" only inside "GitHub Copilot" |
| Cursor | Anysphere | Listed, ALLOWED EXCEPTION | |
| Zed, Sublime Text, Neovim | Zed Industries, Sublime HQ, community | No | |
| Red Hat (Linux platform list on requirements page) | Red Hat | Yes | not named; page says "Linux" only |
| Codespaces, Settings Sync via GitHub | GitHub | Yes | left out |
| JetBrains, Coder, Tabnine | listed | Yes | not named |

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| V1 | Free for commercial use | https://code.visualstudio.com/docs/supporting/faq | 1 official docs | 2026-11-15 | "Yes, VS Code is free for private or commercial use." |
| V2 | Distribution of Code - OSS | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-11-15 | "Visual Studio Code is a distribution of the Code - OSS repository with Microsoft specific customizations" |
| V3 | MIT source | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-11-15 | "The source code is available to everyone under a standard MIT license." |
| V4 | Latest release 1.146, Nov 11 2026 | https://code.visualstudio.com/updates/v1_146 | 1 changelog | 2026-11-15 | "Visual Studio Code 1.146" / "November 11, 2026" |
| V5 | Extensions add languages etc. | https://code.visualstudio.com/docs/configure/extensions/extension-marketplace | 1 | 2026-11-15 | "Extensions add languages, debuggers, and tools to Visual Studio Code to support your development workflow." |
| V6 | Signed extensions | same | 1 | 2026-11-15 | "The Visual Studio Marketplace signs all extensions when they are published." |
| V7 | Allow-list | same | 1 | 2026-11-15 | "all extensions not listed are blocked from installing." |
| V7b | Extension permissions | same | 1 | 2026-11-15 | "Extensions have the same permissions as VS Code itself." |
| V8 | Language coverage | https://code.visualstudio.com/docs/languages/overview | 1 | 2026-11-15 | "In Visual Studio Code, we have support for almost every major programming language." |
| V9 | Built-in languages | same | 1 | 2026-11-15 | "Several ship in the box, for example, JavaScript, TypeScript, CSS, and HTML" |
| V10 | Built-in debugger | https://code.visualstudio.com/docs/debugtest/debugging | 1 | 2026-11-15 | "VS Code includes a debugger for JavaScript, TypeScript, and Node.js." / "For other languages and runtimes, install a debugger extension." |
| V11 | Platforms | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-11-15 | "VS Code runs on macOS, Linux, and Windows." |
| V12 | Web version limits | https://code.visualstudio.com/docs/remote/vscode-web | 1 | 2026-11-15 | "running entirely in your browser" / "For example, the terminal and debugger are not available" |
| V13 | Remote development | https://code.visualstudio.com/docs/remote/remote-overview | 1 | 2026-11-15 | "use a container, remote machine, or the Windows Subsystem for Linux" |
| V14 | Agents | https://code.visualstudio.com/docs/agents/overview | 1 | 2026-11-15 | "An agent uses a model and tools to find relevant code, make changes, and run checks." |
| V15 | MCP | same | 1 | 2026-11-15 | "Connect external tools through Model Context Protocol (MCP) servers." |
| V16 | BYOK/local | same | 1 | 2026-11-15 | "Choose models from multiple providers through GitHub Copilot, or use your own API key (BYOK) or a supported local model." |
| V17 | Copilot Free | https://code.visualstudio.com/docs/setup/copilot | 1 | 2026-11-15 | "Without a plan, signing in enrolls an eligible account in Copilot Free." / "a monthly allowance of inline suggestions and AI credits" |
| V18 | Enterprise policies | https://code.visualstudio.com/docs/enterprise/overview | 1 | 2026-11-15 | "VS Code supports centrally managed policies that override user settings on managed devices." / "Policies can be deployed through device management solutions like Microsoft Intune" |
| V19 | Telemetry off | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-11-15 | "set the Telemetry: Telemetry Level setting to off" |
| V19b | Telemetry on by default | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-11-15 | "VS Code collects usage data and sends it to Microsoft" |
| V20b | Stable auto-updates | https://code.visualstudio.com/docs/supporting/faq | 1 | 2026-11-15 | "By default, VS Code is set up to auto-update for macOS and Windows users" |
| V20 | Insiders nightly | same | 1 | 2026-11-15 | "The Insiders build is updated nightly so you'll get the latest bug fixes and feature updates from the day before." |
| V21 | Size | https://code.visualstudio.com/docs/supporting/requirements | 1 | 2026-11-15 | "Visual Studio Code is a small download (< 200 MB) and has a disk footprint of < 500 MB." |
| V21b | Recommended hardware | https://code.visualstudio.com/docs/supporting/requirements | 1 | 2026-11-15 | "1.6 GHz or faster processor" / "1 GB of RAM" |
| A1 | Cursor | https://cursor.com/ | 1 | 2026-11-15 | "Cursor is your coding agent for building ambitious software." |
| A2 | Zed | https://zed.dev/ | 1 | 2026-11-15 | "The world's fastest IDE. Open source. AI optional." |
| A3 | Sublime Text | https://www.sublimetext.com/ | 1 | 2026-11-15 | "The sophisticated text editor for code, markup and prose" |
| A4 | Neovim | https://neovim.io/ | 1 | 2026-11-15 | "hyperextensible Vim-based text editor" |

## Gaps and open questions
1. New code-editor rubric (no category standard existed); lead/user should confirm it.
2. Copilot Free allowance has no number in VS Code docs; paid Copilot prices not shown (would need a GitHub-domain source).
3. Alternatives not scored. /vs-code-alternatives/, /cursor-review/ not built: LINK PENDING. APPEARS IN has no live list.
4. Screenshots marked for the user.
