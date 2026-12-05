VERDICT: REVISE
CYCLE: 1 (group c: #6 Microsoft Copilot Studio, #7 Botpress)
E-E-A-T: 7/10 (Experience 5, Expertise 8, Authoritativeness 8, Trust 7). Reaches 8 once R1 to R4 are fixed: the sources are primary, but the internal rank of both tools is wrong today.
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 34 (VERIFIED 29, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 4, UNVERIFIABLE 0, OPINION 1, MARKETING_CLAIM 0)

## Blocking issues
1. **Copilot Studio building blocks: memory and tracing were wrongly scored ✗** (research.md Element sheet line 75: "✗ (agentic page ruling, nothing new found today)" and "✗ (Analytics only)"). Today's Microsoft Learn docs show both:
   - Memory: "Memory lets an agent carry what it learns into later conversations, such as a person's role, preferences, and corrections." https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/memory-overview (ms.date 2026-11-18; "rolling out for general availability", and previews count under the Methodology rules).
   - Tracing: "An *activity map* is generated for every activity." / "The step-by-step conversation that happens within an activity." https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-review-activity (ms.date 2026-11-19). Also "Each step in the trace appears as a node that shows what the agent did and why." https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-activity-trace
   Under the rubric's literal rules, elements (2) and (5) are met, so building blocks goes 8 → **10**. The total goes 3.00+1.05+2.50+0.90+1.20 = **8.65 → 8.7**. That ranks it **#4**: below n8n and Voiceflow (8.70) and above Gumloop and StackAI (8.40). The draft's "ranks #6 of 7" is CONTRADICTED.
2. **Botpress openness (a) was wrongly scored ✗.** Botpress's own SDK repo README says: "All packages in this repository are open-source software and licensed under the MIT License." It lists `@botpress/sdk`, `@botpress/cli` and `@botpress/client`, with license MIT. https://github.com/botpress/botpress (fetched today). This is the vendor's own wording about its SDK, so element (a) is met and openness goes 7 → **8**. The total goes 2.10+1.20+2.00+1.50+1.35 = **8.15 → 8.2**. It still ranks #7, below StackAI (8.40). The draft's "held back by building blocks and openness" no longer holds.
3. **Rank cascade (touches groups a/b).** With issue 1 fixed, the order is Dify, n8n, Voiceflow, **Copilot Studio**, Gumloop, StackAI, Botpress. The comparison table, card order, `#n` labels, jump_to_tool order and the "#n of 7" sentences for Gumloop and StackAI all have to move.

## Revision instructions
R1. research.md:
   - Element sheet, Copilot Studio row: change it to "✓ CS04 / ✓ CS13 / ✓ CS03 / ✓ CS02 / ✓ CS14 / ✓ CS05 / ✓ CS01, CS10 → **10**".
   - Add claim rows CS13 (memory-overview URL and quote above) and CS14 (authoring-review-activity URL and both quotes above).
   - Methodology, Memory bullet: move Copilot Studio from "Not credited" to "Credited: Copilot Studio Memory (CS13)".
   - Methodology, item 6, the score-sheet row, Arithmetic and the Consistency line: change them to 10 / 7 / 10 / 6 / 8 = 8.65 → 8.7, rank #4.
   - Line 106: the "covers all seven building blocks" sentence now has four 10s (n8n, Voiceflow, Gumloop, Copilot Studio).
R2. research.md, Botpress:
   - Add BP12: https://github.com/botpress/botpress, quoting "All packages in this repository are open-source software and licensed under the MIT License."
   - Openness: change Botpress to "✓ BP12 / ✗ BP05 / ✗ → 8".
   - Score sheet: change to 7 / 8 / 8 / 10 / 9 = 8.15 → 8.2. Update Arithmetic.
   - Equal treatment: check whether Voiceflow, Gumloop or StackAI have a vendor-owned SDK repo or doc that says "open source", and record the result either way. n8n stays ✗ ("fair-code").
R3. draft.md, Copilot Studio card. Make these changes, then move the card to position 4:
   - Change `#6` to `#4`.
   - Change "**8.1 /10**" to "**8.7 /10**".
   - Change SCORE BREAKDOWN to "Building blocks 10 · Openness 7 · Governance 10 · Free start 6 · Pricing transparency 8".
   - Replace the WHY sentence "It ranks #6 of 7 on our rubric and is strongest on governance." with "It ranks #4 of 7 on our rubric, with full marks on building blocks and governance, but only a trial is free." Keep the rest of the bullet.
   - Optional STANDOUT swap, to show the newly credited element: replace "Evaluations" with "**Memory:** agents "carry what [they learn] into later conversations" ([memory docs](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/memory-overview))". Only do this if it fits the field caps.
   - Comparison table: move the row to #4 and change SCORE (INTERNAL) to 8.7.
   - jump_to_tool: put Copilot Studio 4th.
R4. draft.md, Botpress card:
   - Change "**8.0 /10**" to "**8.2 /10**".
   - Change SCORE BREAKDOWN to "Building blocks 7 · Openness 8 · Governance 8 · Free start 10 · Pricing transparency 9".
   - Change the WHY sentence to "It ranks #7 of 7 on our rubric, held back by building blocks: its docs show no MCP tools or multi-agent handoff. It is strongest on free start, with a $0 plan that includes 100 hosted conversations." Source: absence of MCP and multi-agent, per the Element sheet (my site searches today found no botpress.com MCP-client or sub-agent page).
   - Table SCORE (INTERNAL): change to 8.2.
R5. draft.md, other cards (rank cascade only, no other change):
   - Gumloop "It ranks #4 of 7" → "#5 of 7".
   - StackAI "It ranks #5 of 7" → "#6 of 7".
   - Change the table `#` labels to match.
R6. draft.md, Botpress STANDOUT "Evals": change to "**Evals (ADK):** automated tests "simulate conversations with your agent and assert on the results" ([evals docs](https://botpress.com/docs/adk-v2/testing/evals.md))". The page shows these are `.eval.ts` files run with `adk evals`, so they are not in the visual Studio, which matters for this page's no-code audience.
R7. research.md, Absence checks, Botpress SSO row:
   - Replace "trust https://trust.botpress.com/ (HTTP 403, could not read)" with "trust https://trust.botpress.com/ (read via WebFetch 2026-12-05; Access Control lists only "Internal Single-Sign-On (SSO)", an employee control; no SAML or customer SSO)".
   - Replace "changelog (no SSO entry)" with "changelog (one entry, "After signing in via SSO, Studio now reliably returns you…", refers to Botpress's own login at sso.botpress.cloud, not IdP SSO)".
   - Result stays: not credited. The table cell "Not on pricing page" is accurate.
R8. research.md Gaps:
   - Item 2's "8.25 → 8.3, still #7" was wrong arithmetic: 8.25 beat Copilot's 8.05. Replace the whole item with "Trust center read via WebFetch: SOC 2 Type 2 and HIPAA listed; only internal SSO; no score change."
   - Delete gap 7 or close it: the Desk ADK page (https://botpress.com/docs/adk-v2/advanced/desk-hitl.md) says only that "a support agent takes over from there". It documents no return to the agent, so human approval stays ✗.

## Needs human input
1. **Live /agentic-ai-platforms/ consistency (lead or user):** the same Learn pages give Copilot Studio memory and tracing there too. Its score becomes 8.65 → 8.7, still #7 behind CrewAI 8.80, which that page's gap 6 predicted. Its card wording ("scores 10 on governance…", "lowest on openness and free start") stays true. Its research.md score sheet and any internal score field need the update. That folder is outside this audit, so I did not change it.
2. **Watch item, not blocking:** the Copilot Studio pricing page now lists "Coming Soon Microsoft AI Flex Plan … Available to eligible customers through a Microsoft sales representative." My ruling is no pricing deduction (a) while the plan can't be bought. If it launches with sales-only pricing, pricing drops 8 → 7 and the total to 8.50. The rank stays #4 here, and the score has to change on both pages.
3. Screenshots for both cards ([NEEDS HUMAN INPUT] markers). Per the brief, these don't block.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1 | Copilot Studio "ranks #6 of 7 on our rubric" | CONTRADICTED | memory-overview; authoring-review-activity (above) | n/a | R1, R3: #4 of 7 |
| C2 | (research) Copilot memory element ✗ | CONTRADICTED | https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/memory-overview | n/a | R1 |
| C3 | (research) Copilot tracing element ✗ "Analytics only" | CONTRADICTED | https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-review-activity | n/a | R1 |
| C4 | (research) Botpress openness (a) ✗; draft "held back by … openness" | CONTRADICTED | https://github.com/botpress/botpress | n/a | R2, R4 |
| C5 | "Best for Microsoft 365" / "Best for support chatbots" | OPINION | n/a | n/a | Acceptable labels |

The other 29 claims are VERIFIED against today's cache or my own fetches. Copilot Studio: definition and channels, plain-language creation, human review steps, sub-agents, MCP and the generative-orchestration requirement, evaluations, Entra identities, Purview audit logs, Sentinel, Application Insights, no training on prompts, "$200.00 /pack/month" for 25,000 credits, pay-as-you-go, free trial, internal agents "at no additional cost" with M365 Copilot, external publishing on the standalone license, and the table cells. Botpress: v12 and self-hosted sunset, three paid tiers, Autonomous Node, user variables, Inspect, Evals, the six integrations, Free $0 for 100 conversations, Plus $150 annual for 250 conversations, $65 per 100-conversation pack, "Teams, routing & RBAC", "no training on your data", Manager "Can view audit records", HITL Agent deprecated, Enterprise custom pricing, "Not on pricing page" for SSO, and Cloud-only deployment.

## Audit results
- 3 Sources ✓ Primary vendor docs and pricing pages throughout. All group-c cache files were fetched today. trust.botpress.com read via WebFetch (curl and headless Chrome hit a Cloudflare challenge).
- 4 Product claims ✗ Facts are correct, but the rubric was misapplied for both tools (issues 1, 2).
- 5 Competitor claims ✓
- 6 Technical ✓ Botpress Evals need the ADK qualifier (R6).
- 7 Outdated ⚠ The memory and activity-trace docs were updated after the agentic page's research (Nov 18-19). That page needs updating too (Needs human input 1).
- 8 E-E-A-T ⚠ 7/10 until the scoring is fixed.
- 9 Search intent ✓ Both cards serve business and ops builders.
- 10 SEO ✓ (lint)
- 11 AEO ✓
- 12 GEO ✓ Quotes are attributed and dated "As of Dec 2026".
- 13 Entities ✓
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ✓
- 18 Listicle and page structure ✗ The order is wrong after the rescoring (issue 3). Equal-rule check:
  - Botpress MCP, multi-agent and approval ✗, and Copilot Studio openness ✗✗✗: confirmed by my own site searches.
  - Botpress pricing-transparency 9: consistent with n8n executions and StackAI runs.
  - Copilot Studio free start 6: consistent.
  - Page-level note for the lead: draft line 80 gives the tie-break as "governance, then building blocks, then name", but research.md adds pricing transparency before name. It doesn't change any rank today.
- 19 to 21 Intro, conclusion, FAQ ✓ The FAQ line "Gumloop and Copilot Studio start with free trials" is verified.
- 22 Links ✓ (source-check). trust.botpress.com is cited in research only.
- Absence check (Botpress SSO): five-page check done:
  - pricing: no customer SSO row
  - docs llms.txt: none
  - workspace roles page: none
  - enterprise page: none
  - trust center: "Internal Single-Sign-On (SSO)" only
  - changelog: own-login mention only
  - site search: no botpress.com result; the only SAML hit is the sunset v12.botpress.com docs
  The cell "Not on pricing page" stands. Not credited.

## Previous instructions check
n/a (cycle 1)

## Proposed additions to content.md
None

## Google crawler check
NOT RUN (no live URL provided)
