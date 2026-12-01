# Plan: ai-coding-assistants (scout, 2026-11-15)

Rubric, score reasoning and claim table: research.md. Read its "Notes for writers" first (names that must never appear: Windsurf, JetBrains, any GitHub product except Copilot).

| # | id | Name | Initial | Best-for tag | Score breakdown line | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | cursor | Cursor | Cu | Best overall | Agent capability 10 · Surfaces 10 · Free and entry 10 · Pricing clarity 8 · Admin and data 10 | K1-K9 |
| 2 | github-copilot | GitHub Copilot | GC | Best for teams on many editors | Agent capability 10 · Surfaces 10 · Free and entry 10 · Pricing clarity 9 · Admin and data 8 | G1-G10 |
| 3 | openai-codex | OpenAI Codex | Cx | Best for ChatGPT subscribers | Agent capability 9 · Surfaces 10 · Free and entry 10 · Pricing clarity 8 · Admin and data 10 | O1-O5 |
| 4 | claude-code | Claude Code | CC | Best for terminal-first work | Agent capability 9 · Surfaces 10 · Free and entry 8 · Pricing clarity 9 · Admin and data 10 | A1-A4 |
| 5 | kiro | Kiro | Ki | Best for spec-driven development | Agent capability 8 · Surfaces 9 · Free and entry 10 · Pricing clarity 7 · Admin and data 8 | R1-R5 |
| 6 | cline | Cline | Cl | Best open-source option | Agent capability 8 · Surfaces 9 · Free and entry 8 · Pricing clarity 8 · Admin and data 8 | C1-C4 |
| 7 | google-antigravity | Google Antigravity | GA | Best for Google Cloud teams | Agent capability 8 · Surfaces 8 · Free and entry 8 · Pricing clarity 7 · Admin and data 6 | N1-N4 (N5 for context only) |

## Groups

- **A (#1 to #3):** Cursor, GitHub Copilot, OpenAI Codex → reviews-a.md
- **B (#4 and #5):** Claude Code, Kiro → reviews-b.md
- **C (#6 and #7):** Cline, Google Antigravity → reviews-c.md

## Writer cautions

- Cursor Plus is Grok-models-only (K7); say so wherever Plus's $8 price appears.
- Copilot cons can use: no retention control or named certification found today (score reasoning); extra AI credits.
- Codex and Claude Code: no inline completions documented (their -1 on agent capability).
- Claude Code: Free plan excludes it (A3).
- Kiro: GovCloud ~20% higher; Free tier inputs may be stored up to 60 days (R2, R4).
- Cline: every action needs approval (C1); no fixed paid plan; integrations field may name Amazon Bedrock, Vertex AI, Azure OpenAI (C4, allowed).
- Antigravity: never state a US price for Google AI Pro or Ultra (unverified). Gemini Code Assist individual tier is deprecated (N5) and can explain Antigravity's place.
- Fetch any new fact fresh today and add it to research.md's claim table.
