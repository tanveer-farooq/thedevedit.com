VERDICT: REVISE
CYCLE: 1 (group c: #6 Cline, #7 Google Antigravity)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8 after fixes)
GEMINI LAYER: SKIPPED (speed mode group audit; every in-scope claim checked directly against first-party pages fetched 2026-11-15)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 24 (VERIFIED 21, NEEDS_SOURCE 0, OUTDATED 1, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

Cache entries for these URLs were fetched 2026-11-14, so all 12 pages were fetched again today with curl (all HTTP 200): cline.bot/pricing, /enterprise, /, /cloud, /desktop; docs.cline.bot/cline-overview, /mcp/mcp-overview; antigravity.google/pricing, /docs/getting-started, /docs/enterprise/, /docs/ide/tab/; developers.google.com Code Assist deprecation page.

## Blocking issues
1. Cline CONS: "No inline completions, cloud agents or PR review documented." is CONTRADICTED. https://cline.bot/cloud says: "Hand Cline a task from your browser. It works in its own cloud sandbox ... gives you a branch or pull request to review ... Works on mobile". https://cline.bot/desktop also documents "Cline for Desktop (Beta)". So the rubric inputs are wrong. Agent capability goes from 7 to 8 (cloud agents present; inline completions and PR review still missing). Surfaces go from 8 to 9 (editor, CLI, web, desktop; no chat hand-off). The new total is 8*.30 + 9*.20 + 8*.15 + 8*.15 + 8*.20 = 8.2. Ranking order is unchanged: Kiro 8.4 > Cline 8.2 > Antigravity 7.5.

## Revision instructions
R1 (claim) find: `No inline completions, cloud agents or PR review documented.` → replace: `No inline completions or PR review documented; Desktop is in beta.`
R2 (claim) find: `Agent capability 7 · Surfaces 8 · Free and entry 8 · Pricing clarity 8 · Admin and data 8` → replace: `Agent capability 8 · Surfaces 9 · Free and entry 8 · Pricing clarity 8 · Admin and data 8`
R3 (claim) find: `**Best open-source option** · **7.7 /10**` → replace: `**Best open-source option** · **8.2 /10**`
R4 (claim) find: `| Editor extension + CLI; Enterprise in your VPC or on-prem | Yes (Enterprise) | 7.7 |` → replace: `| Editor extension + CLI + desktop (beta) + cloud agents | Yes (Enterprise) | 8.2 |`
R5 (claim) find: `Cline is an open-source coding agent for your editor and terminal that asks` → replace: `Cline is an open-source coding agent for your editor, terminal, desktop and browser that asks`. If the card line cap fails, use `Cline is an open-source coding agent, in your editor, terminal or cloud, that asks`. Source: https://cline.bot/cloud
R6 (claim) find: `[Business Standard/Plus starts at $30/seat/mo` → replace: `[Gemini Enterprise Standard/Plus starts at $30/seat/mo`. Source: https://antigravity.google/pricing says "available to eligible Gemini Enterprise customers: Standard/Plus plans starting at $30 USD per seat per month". The page does not use the name "Business Standard".
After the fixes, rerun lint to confirm rubric math and ranking.

## Needs human input
- Homepage screenshots for Cline and Google Antigravity (open [NEEDS HUMAN INPUT] markers). These do not block the text.

## Claim table (non-VERIFIED only)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C12 | "No inline completions, cloud agents or PR review documented." | CONTRADICTED | https://cline.bot/cloud | n/a | R1-R4 |
| C13 | Cline score 7.7 / Surfaces 8 / Agent 7 | OUTDATED | https://cline.bot/cloud, https://cline.bot/desktop | n/a | R2-R4 |
| C20 | "Business seats ... suits teams already on it." | OPINION | - | n/a | acceptable as framed |

All other claims are VERIFIED on today's fetches: "only pay for AI inference credits"; SSO, SCIM provisioning and audit logs; VPC, on-prem and air-gapped; Bedrock, GCP Vertex and Azure OpenAI; "never used to train models"; "Every action requires your explicit approval"; "lives in your editor and your terminal"; headless CI/CD CLI; MCP quote; the Antigravity $0 plan "without a subscription plan"; unlimited Tab completions; $30/seat and the $0 seat fee pay-as-you-go plan; spend caps; Supercomplete quote; browser subagent quote; VS Code, Visual Studio, Zed, Xcode and Eclipse; MCP; the audit-logging quote; centralized admin controls; Code Assist extensions stopping on June 18, 2026; Pro and Ultra having no listed price. No retention control or certification appears on the Cline pages, and no SCIM, training statement or certification appears on the Antigravity pages, so those cons hold.

## Audit results
3 Sources ✓ first-party only. 4 Product ✗ Cline cloud and desktop missed (R1-R5). 5 Competitor ✓. 6 Technical ✓. 7 Outdated ✗ Cline surfaces. 8 E-E-A-T ✓ after fixes. 9 Intent ✓. 10 SEO ✓ (lint 0 FAIL). 11 AEO ✓. 12 GEO ✓. 13 Entity ⚠ "Business Standard/Plus" naming (R6). 14 Fluff ✓. 15 Directness ✓. 16 Human ✓. 17 Repetition ✓. 18 Listicle/rubric ⚠ Cline math redone at 8.2, order unchanged; Antigravity 7.45 rounds to 7.5 ✓; no excluded vendors in scope; no US price for Google AI Pro ✓. 19-21 n/a for group. 22 Links ✓ all 200.

## Proposed additions to content.md
None

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
