# Research v2: Cursor vs GitHub Copilot (compare)

Fresh fetch 2026-11-15. Docs-based evaluation only. Excluded-vendor check: Microsoft, JetBrains and other GitHub products are on the list; editor names on Copilot pages (owned by Microsoft/JetBrains) are not used. Only Cursor and GitHub Copilot named.

## Rubric
Agent workflows 25% | Code review 15% | Pricing and value 20% | Admin and SSO 15% | Security and privacy docs 15% | Workflow fit 10%
Cursor: 9, 8, 7, 9, 9, 8 = 8.35 -> 8.4
GitHub Copilot: 8, 9, 9, 9, 7, 9 = 8.45 -> 8.5

## Claims
| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| V1 | Cursor definition | https://cursor.com/docs | 2026-11-15 | "Cursor is a coding agent for building ambitious software." |
| V2 | Cursor Tab | https://cursor.com/help/ai-features/tab | 2026-11-15 | "It suggests code as you type, based on your recent edits, surrounding code, and linter errors." |
| V3 | Cursor cloud agents | https://cursor.com/docs/cloud-agent | 2026-11-15 | "run in isolated VMs in the cloud with full development environments" |
| V4 | Bugbot | https://cursor.com/docs/bugbot | 2026-11-15 | "Bugbot reviews pull requests and identifies bugs, security issues, and code quality problems." |
| V5 | Cursor plans: Free $0, Plus $8 (Grok-only models), Premium $30, Super $100, Ultra $200, Teams $30+, Enterprise custom; SSO on Teams | https://cursor.com/pricing | 2026-11-15 | "Only Grok models are available on this plan" / "SAML/OIDC SSO" / "SCIM seat management" / "Third Party model usage in Cursor is not included in the monthly prices shown and must be purchased separately." |
| V6 | Cursor certifications | https://cursor.com/security | 2026-11-15 | "SOC 2 Type II attestation" |
| V7 | Privacy Mode team default | https://cursor.com/help/security-and-privacy/privacy | 2026-11-15 | "For teams, Privacy Mode is enabled by default for all team members." |
| G1 | Copilot definition | https://docs.github.com/en/copilot/get-started/about-github-copilot | 2026-11-15 | "GitHub Copilot is an AI assistant that helps you write, understand, and ship software." |
| G2 | Copilot Free | https://docs.github.com/en/copilot/get-started/about-github-copilot | 2026-11-15 | "Use Copilot Free to explore core features with no paid plan required." |
| G3 | Business $19, Enterprise $39 per seat | https://docs.github.com/en/copilot/get-started/plans | 2026-11-15 | "Copilot Business $19 USD per granted seat per month" |
| G4 | Individual plans Free $0, Pro $10, Pro+ $39, Max $100 | https://github.com/features/copilot/plans | 2026-11-15 | "Free $0 Get started Pro $10 per month" |
| G5 | Credits; completions free of credits | https://github.com/features/copilot/plans | 2026-11-15 | "Code completions and next edit suggestions don't use credits." |
| G6 | SAML SSO not on individual plans | https://github.com/features/copilot/plans | 2026-11-15 | "SAML SSO authentication Free plan Not included" |
| G7 | Cloud agent | https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github | 2026-11-15 | "It can edit files and run tests and linters in a cloud development environment, rather than your local IDE." |
| G8 | Code review | https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review | 2026-11-15 | "Copilot reviews your pull requests, identifies issues, and suggests fixes you can apply in a couple of clicks." |

## Gaps
- cursor.com/pricing now lists Grok chat, X features and Grok-only Plus plan; looks like a merged xAI/X bundle. Reported as documented.
- Copilot compliance certifications not fetched; security scored lower for lack of fetched evidence.
