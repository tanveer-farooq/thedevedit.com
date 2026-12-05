VERDICT: REVISE
CYCLE: 1 (group a: Dify, n8n, Voiceflow + page-level sections + page-wide checks)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 54 (VERIFIED 50, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 0)

Scope: draft.md 2026-12-05 16:38. Lint (0 FAIL) and source-check (58/58 draft quotes OK) trusted for what they cover. Cache pages used were all fetched 2026-12-05 (10:46 to 11:08 UTC). Fetched myself today: dify.ai/pricing, dify.ai/blog/dify-cloud-plan-updates-december-2026, lindy.ai.

## Blocking issues

1. **Voiceflow governance credit for "audit logs" rests on Voiceflow's own security operations, not a customer feature.** research.md Governance row "Voiceflow: ✓ V10, V11 / ✓ V12 / ✓ V13 ..." credits audit logs from https://www.voiceflow.com/security. The quote sits under "### Security operations": "Strong security foundations with encrypted credential storage (bcrypt), audit logging and alerting, granular access controls...". That describes how Voiceflow secures its own platform. It isn't an audit log a business can buy. The docs index (https://www.voiceflow.com/docs/llms.txt, fetched today) has no audit-log page, and a web search found no Voiceflow audit-log docs. Every other tool got this credit from a customer feature (n8n pricing "Audit logging", Dify Enterprise, Gumloop docs, StackAI docs, Botpress workspace change log). Not crediting it changes Voiceflow to 10/8/8/8/7 = 8.45, which rounds to 8.5. The rank stays #3 (n8n 8.70 > 8.45 > Gumloop 8.40). However, the card's "level with n8n on every criterion; n8n is listed first by name" becomes false. Fix: R1.
2. **"Also considered" drops Make on a reason outside the inclusion criteria.** research.md says: "Make AI Agents: two agent products in transition ... Make is on /ai-automation-tools/." Neither reason fails criteria 1 to 5. "Make AI Agent (New)" is live (https://help.make.com/introduction-to-ai-agents). n8n is also on /ai-automation-tools/ (its final.md, "## n8n") and is ranked here, so "covered elsewhere" is applied unevenly. Make is a top SERP name and could plausibly score 8.0 or more: it has a free plan, a hosted runtime, MCP toolboxes and SOC 2. Without a score, "the 7 best" isn't supported. Zapier is borderline: the help article says Agents is moving into "AI by Zapier, a more powerful AI experience built directly into the Zap editor", which may still meet criterion 1. Fix: R3.

## Revision instructions

**R1 (Voiceflow governance).** In research.md, change the Voiceflow governance audit element to ✗. Add an `## Absence checks` row for Voiceflow customer audit logs: pages checked are the docs llms.txt, the security page, billing (Enterprise) and the collaboration/roles docs. Update the score sheet to Voiceflow 10 / 8 / 8 / 8 / 7, unrounded 8.45, score 8.5, and the "Ordering" note (only the Gumloop/StackAI tie remains). In draft.md:
- `#3 Voiceflow` lead line: `**8.7 /10**` becomes `**8.5 /10**`.
- SCORE BREAKDOWN: `Governance 9` becomes `Governance 8`.
- Comparison table SCORE (INTERNAL) for Voiceflow: `8.7` becomes `8.5`.
- WHY WE PICKED IT, replace the first sentence with: "It ranks #3 of 7 on our rubric and trails n8n only on governance." Keep the rest of the bullet (all seven building blocks + Crew step quote).

If the writer finds a customer-facing Voiceflow audit-log page today, keep 9, cite it in research.md, and leave the draft as is.

**R2 (n8n SSO con, misleading).** CONS bullet "SSO starts on Business, 'only available for self-hosted n8n' ([pricing](https://n8n.io/pricing/))." reads as if SSO is self-hosted only. The pricing comparison shows "SSO and LDAP Not included Not included Included" for Starter/Pro/Enterprise, and Enterprise is "Hosted by n8n or Self-hosted". Replace it with: "SSO needs Business, which is 'only available for self-hosted n8n,' or Enterprise ([pricing](https://n8n.io/pricing/))." In the comparison table, change n8n's SSO cell `Yes (Business, self-hosted)` to `Yes (Business self-hosted; Enterprise)`.

**R3 (candidate fairness).** In research.md, score Make AI Agent (New) on the rubric with sourced elements, from https://help.make.com/introduction-to-ai-agents (and the "Make AI Agent (New)" pages it links), https://www.make.com/en/pricing, and Make's security/trust page. Either rank it, or show it lands below #7 (8.00, with tie-breaks). If it ranks in, it replaces Botpress: keep 7 tools and drop the lowest. Do the same for AI by Zapier, or record which inclusion criterion (1 to 5) it fails, with a quote from https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier. Delete "covered on /ai-automation-tools/" as an exclusion reason, because it isn't applied to n8n.

**R4 (Dify Dec 14 notice: vague, dates fine).** I checked the linked post (https://dify.ai/blog/dify-cloud-plan-updates-december-2026, fetched today). It changes rate limits, adds a Sandbox App Runs cap and cuts trigger events for new Sandbox workspaces. It states no price change and doesn't mention Sandbox credits. So the card's $590, Sandbox "free" and 200 credits stay correct after Dec 14. The bare warning reads as if they won't. Replace the line "Dify's [pricing page](https://dify.ai/pricing) warns: 'We're updating Dify Cloud plan features and limits starting December 14.'" with: "Dify's [Dec 14 plan update](https://dify.ai/blog/dify-cloud-plan-updates-december-2026) adds a Sandbox cap: 'Sandbox workspaces include 500 App Runs per workspace per calendar month,' from Jan 1, 2027 for existing workspaces." Add the quote to research.md as D21 so source-check covers it. The PRICING line "As of Dec 2026" can stay.

**R5 (tie-break wording, section 1.3).** "Ties go to governance, then building blocks, then name." doesn't match research.md or the /agentic-ai-platforms/ rule. Replace it with: "Ties at one decimal go to the higher unrounded total, then governance, building blocks, pricing transparency and name (A to Z)."

## Rulings on the lead's points
- **Distinct from /agentic-ai-platforms/:** confirmed. The only shared tool is Microsoft Copilot Studio, which keeps 8 / 7 / 10 / 6 / 8 = 8.1 on both pages. An 8-word shingle diff against agentic-ai-platforms/final.md matches only template text (filters line, How we rank note, author box, submit CTA) and Microsoft's own doc quotes. No copied editorial wording. The page serves the visual/low-code builder intent: the H1/intro scopes it to ops, support and product teams, says code-first frameworks are left out, and links to /agentic-ai-platforms/ for developer-first platforms.
- **Tie-breaks vs rubrics.md rule 6:** rule 6 only sends ties at one decimal to the unrounded total. The rest of the chain (governance, building blocks, pricing transparency, name) is the agentic page's published practice, applied evenly here. Gumloop vs StackAI is correct: 8.40 = 8.40, governance 9 = 9, building blocks 10 > 7, so Gumloop is #4. After R1, n8n and Voiceflow no longer tie, so the name tie-break is unused.
- **Dify Dec 14:** facts are dated ("prices checked Dec 5, 2026"; "As of Dec 2026") and remain true after Dec 14. Wording fix in R4.
- **Voiceflow pricing:** stated correctly. The page says Free plan + "can view current pricing ... inside Voiceflow" (billing docs) and the table says "Plan prices shown in the app". No third-party figures are used. The public pricing page shows only "Request pricing" and a free trial, which matches.
- **Also considered:** Flowise ("We're sunsetting Flowise.", flowiseai.com) ✓ criterion 4. Vellum (pricing sells "your assistant", Mighty/Super/Ultra tiers) ✓ not a builder. Lindy (homepage: "the AI employee that plugs into your tools", ready-made jobs; no builder described) ✓. Zapier ⚠ and Make ✗, see R3. The OpenAI Agent Builder shutdown note is research-only and not re-fetched. It isn't on the page, but re-fetch or delete it so research.md follows the fresh-sources rule.
- **Rubric applications checked across all 7:** Voiceflow hand-off with return path counted as human approval is consistent with the Botpress ruling (resume only in legacy HITL means not credited). Voiceflow E2 ✗ vs Dify E2 ✓ is consistent: Dify Sandbox keeps running on your own key after credits, while Voiceflow's one-time grant is its only runtime allowance. Dify memory ✗ ("a new conversation starts fresh") ✓. n8n openness (a) ✗ for "fair-code" ✓. Rank order is correct after R1.

## Needs human input
- Screenshots: 7 `[NEEDS HUMAN INPUT]` markers (non-blocking per brief).
- Submit-page URL for the `[LINK PENDING]` CTA (non-blocking; the converter drops the sentence).

## Claim table (non-VERIFIED rows only)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| A1 | Voiceflow "ranks #3 of 7, level with n8n on every criterion; n8n is listed first by name" | CONTRADICTED | https://www.voiceflow.com/security (audit logging is internal "Security operations"); https://www.voiceflow.com/docs/llms.txt (no audit-log page) | skipped | R1 |
| A2 | n8n con "SSO starts on Business, 'only available for self-hosted n8n'" | CONTRADICTED (misleading scope) | https://n8n.io/pricing/ (Enterprise includes SSO and LDAP, hosted or self-hosted) | skipped | R2 |
| A3 | "Dify is the best AI agent builder for most teams" | OPINION | rubric #1 in research.md | skipped | Acceptable: backed by stated method |
| A4 | "BEST OVERALL" Dify quick pick | OPINION | same | skipped | Acceptable |

Spot-verified today, beyond source-check: Dify $590/workspace/yr, Sandbox free with 200 credits, Enterprise "Contact Sales Only"; Dify privacy "we will not use your AI interaction data for model training" (no qualifier); Dify SOC 2 Type II + ISO 27001:2022; n8n Starter "20€ /mo, billed annually", "Human approval for tool calls" on Starter/Pro/Enterprise, audit logging Enterprise only, overage "charges may apply"; n8n Agents "available on n8n Cloud: All plans"; n8n "workflows as tools"; Voiceflow Free plan one-time grant, bill structure, five roles, own-cloud hosting "by arrangement" (FAQ wording correct), SMS channel, Gmail/Zendesk/Intercom/Kustomer/Gorgias in the docs index; internal links /ai-agents/, /ai-automation-tools/, /agentic-ai-platforms/ are written pages (Zapier and Make are on /ai-automation-tools/). Excluded vendors: none in group-a names or integrations.

## Audit results
- 3 Source quality: ✓ tier-1 docs and vendor pricing throughout. One ⚠: the Voiceflow audit-log credit misreads its source (Blocking 1).
- 4 Product claims: ⚠ n8n SSO scope (R2); everything else matches the sources.
- 5 Competitor claims: ✓ no manufactured weaknesses; the cons are quoted limitations.
- 6 Technical accuracy: ✓ MCP transport, episodic memory, Crew step and hand-off all described correctly.
- 7 Outdated: ⚠ Dify Dec 14 notice is vague (R4); Botpress v12 sunset and the n8n Preview/Dify beta labels are flagged on the page.
- 8 E-E-A-T: ✓ 8/10. Docs-based method is stated, there are no testing claims, and the byline is Sameer. Experience stays low by design.
- 9 Search intent: ✓ commercial "AI agent builders": ranked list, prices, free tiers and who-it's-for, scoped to visual/low-code.
- 10 SEO: ✓ title, seo_title, meta (dated), slug, one H1, H2s descriptive; internal links resolve to written pages.
- 11 AEO: ✓ short answer first; FAQ answers are direct and non-duplicative.
- 12 GEO: ✓ dated, attributed, standalone statements.
- 13 Entities: ✓ consistent (n8n lowercase, StackAI, Microsoft Copilot Studio).
- 14 Fluff: ✓ after R4.
- 15 Directness: ✓.
- 16 Human writing: ✓ no banned phrasing found.
- 17 Repetition: ⚠ the identical n8n/Voiceflow breakdown (lint WARN) clears after R1.
- 18 Listicle / page structure: ⚠ ranking fairness (R3). Structure, order and caps pass lint. "How we evaluated" and "Also considered" are correctly kept off the rendered page (page-structures.md line 79).
- 19 Intro: ✓ two sentences, scoped.
- 20 Conclusion: ✓ none (correct for layout).
- 21 FAQ: ✓ five real questions; free-plan and self-host answers verified.
- 22 Links: ✓ source-check shows 0 broken in draft (trust.botpress.com 403 is research-only).

## Previous instructions check
N/A (cycle 1).

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
