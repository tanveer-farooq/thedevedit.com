VERDICT: REVISE

# Audit 1-b: application-security-tools, tools #4-#5 (Detectify, Mend.io), 2026-11-15

Lint: 0 FAIL, 3 WARN (none in scope). source-check: 0 broken; scoped quotes OK. Sources re-read from today's cache (detectify.com/pricing, mend.io/pricing). Excluded vendors: none in scope (GitHub correctly omitted from Mend integrations; Okta/Ping/OneLogin/Azure allowed).

## Findings

1. Mend.io remediation score is wrong (rubric). The pricing page lists "AI-powered fix suggestions" (automated fixes) and "automated dependency PRs via Mend Renovate" / Renovate "automatically creates pull requests" (PR feedback), and AppSec "integrates directly with AI coding assistants like Cursor, Windsurf, and Copilot". Only CI/CD is not stated. Remediation = 10 - 2 = 8, not 6.
   New total: 2.4 + 1.05 + 1.2 + 1.2 + 0.6 + 0.8 = 7.25 -> 7.3. Mend.io now outranks Detectify (7.05 -> 7.1). Ranks #4/#5 swap.
2. Detectify pro overstates: "Free Starter plan already includes API scanning." The comparison table on the same page lists API Scanning (REST & GraphQL) as "Additional cost per target" on every plan, Starter included.
3. Detectify math checked: 1.5 + 1.05 + 1.5 + 1.2 + 1.2 + 0.6 = 7.05 -> 7.1. OK. Every other Detectify and Mend claim matches the page.

## Fixes (exact find -> replace)

- `| #4 \`De\` Detectify |` -> `| #5 \`De\` Detectify |`
- `| #5 \`Me\` Mend.io |` -> `| #4 \`Me\` Mend.io |`
- `| Cloud | Not documented | 7.1 | [Visit ↗](https://www.mend.io/pricing/) |` -> `| Cloud | Not documented | 7.3 | [Visit ↗](https://www.mend.io/pricing/) |`
- `**Best per-developer SAST and SCA** · **7.1 /10**` -> `**Best per-developer SAST and SCA** · **7.3 /10**`
- `Admin and compliance 4 · Remediation workflow 6` -> `Admin and compliance 4 · Remediation workflow 8`
- `  - Published per-developer price ceilings.` -> `  - AI fix suggestions and automated dependency PRs through Renovate.`
- `  - Free Starter plan already includes API scanning.` -> `  - The free Starter plan lists REST and GraphQL API scanning.`
- `\`#4\` \`De\`` -> `\`#5\` \`De\`` and `\`#5\` \`Me\`` -> `\`#4\` \`Me\``

Structural move (not a find/replace): put the Mend.io table row above the Detectify row, and the whole Mend.io review section (from its `#4` marker through its SCORE BREAKDOWN) before the Detectify section. Update research.md score table row and the tie-break line ("Detectify ranks above Mend.io...") to match: Mend.io 7.25 / 7.3, ranked #4.
