VERDICT: REVISE
CYCLE: 2 (delta audit, whole page)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 64 (VERIFIED 59, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 4, MARKETING_CLAIM 0)

Scope: diff-2.txt (draft-v1.md to draft.md), every R-instruction in audit-1-a/b/c, the whole score sheet (all 12 credits across the 7 tools plus Make and AI by Zapier), and order consistency. Lint (0 FAIL) and source-check (61/61 draft quotes OK) are trusted for what they cover. Unchanged sentences verified today in cycle 1 keep their status. I fetched these myself today: docs llms.txt for Botpress, Dify (+ cloud index), StackAI, n8n, Voiceflow and Gumloop; Botpress ADK request-notify page; StackAI execution-identity and memory-reset pages; github.com/botpress/botpress metadata; Zapier "Add tools to your AI by Zapier step", "What is Zapier MCP?", MCP Client app page, ai-step-tools blog; Make "AI providers and data zones". Cache files I used (Make intro, Make Academy conversations, Make HITL app, Make HITL blog, Zapier migration, AI by Zapier help) were fetched 2026-12-05 10:51 UTC or later.

## Blocking issues

1. **Botpress human approval is not applied evenly (research.md, Element sheet, Botpress row "✗ BP09 (legacy only)", and Methodology "Not credited: Botpress").** Botpress's current ADK documents a pause-and-resume step for a person. https://botpress.com/docs/adk-v2/workflows/request-notify.md (listed in botpress.com/docs/llms.txt, fetched today) says: "A request pauses the workflow and asks the conversation for data. The workflow defines what it needs, the conversation handler collects it from the user and sends it back to the workflow." It also says the step is passed back "so the workflow knows exactly which pending step to resume." That meets the literal rule ("a run pauses for a person, then resumes") on the same terms that credited Dify's Human Input node (D03, a request form) and StackAI's Ask Human (asks the chat user "for missing information or a decision"). The ADK already counts as Botpress platform evidence: Evals (BP04) is credited from it. Corrected Botpress: 8 / 8 / 8 / 10 / 9 = 2.40+1.20+2.00+1.50+1.35 = **8.45 → 8.5**. That ties Voiceflow at 8.45 unrounded. Governance is level (8 = 8), so building blocks decides (Voiceflow 10 > Botpress 8). **The order does not change** (Voiceflow #6, Botpress #7), and no reader-facing sentence becomes false. Only the internal score fields and research.md change. Fix: R1.

## Revision instructions

**R1 (Botpress approval credit; research.md + internal fields).**
- research.md claim table: add `BP13 | ADK workflow requests pause for the user and resume | https://botpress.com/docs/adk-v2/workflows/request-notify.md | 1 | 2026-12-05 | "A request pauses the workflow and asks the conversation for data." / "which pending step to resume"`.
- Element sheet, Botpress: change `✗ BP09 (legacy only)` to `✓ BP13 (ADK workflow requests; Studio HITL Agent is legacy, BP09)` and `4 → **7**` to `5 → **8**`.
- Methodology, Human approval: move Botpress to Credited ("Botpress ADK workflow requests (BP13)"). Remove it from Not credited. Keep the note that the Studio HITL Agent is legacy.
- Score sheet row 7: `7 | 8 | 8 | 10 | 9 | 8.45 | 8.5`. Arithmetic: `Botpress 2.40+1.20+2.00+1.50+1.35=8.45`.
- Ordering paragraph: tie-breaks are now used twice. Add: "Voiceflow and Botpress tie at 8.45 unrounded; governance is level (8), and building blocks (10 vs 8) puts Voiceflow #6."
- Change every "below Botpress (8.15)" / "below #7 Botpress (8.15)" (Rulings 3, Make and AI by Zapier notes, Also considered, revision-log text) to 8.45. Make (7.70) and AI by Zapier (7.65) stay out.
- Gaps item 7: replace it with "Studio HITL Agent is legacy and the Desk ADK page documents no return to the agent; ADK workflow requests (BP13) do pause and resume, so human approval is credited."
- draft.md line 312: `**8.2 /10**` → `**8.5 /10**`. Line 339 SCORE BREAKDOWN: `Building blocks 7` → `Building blocks 8`. Table row #7, SCORE (INTERNAL): `8.2` → `8.5`.
- No reader-text change is required. "Held back by building blocks" stays true: 8 is its joint-lowest score, on the heaviest-weighted criterion, and all six tools above it score 8 to 10 there. Rerun lint.

## Rulings (whole-sheet evenness check, all 7 plus Make and AI by Zapier)

| Credit | Applied evenly? | Notes from my own checks today |
|---|---|---|
| Open source (openness a) | ✓ | Dify and Botpress are credited. Botpress repo description is "The open-source hub to build & deploy GPT/LLM Agents", MIT (GitHub API, fetched today; research only, never linked). n8n fair-code ✗. Voiceflow, Gumloop and StackAI indexes have no "open source". Copilot Studio ✗ is kept: the only open-source kit its docs mention is Microsoft Agent Framework, which the agentic page's scope rule assigns to Foundry, so this matches that page. |
| Own cloud / VPC (openness b) | ✓ | Credited: Dify, n8n, StackAI, Gumloop, Voiceflow. Not credited: Copilot Studio, Botpress (self-hosted sunset), Make (Make-run AWS). |
| Other frameworks (openness c) | ✓ | ✗ for all nine, consistently. |
| MCP | ✓ | Botpress llms.txt has no MCP page. AI by Zapier: the tools article lists only "App action" and "Knowledge"; no doc says AI steps use MCP servers (an MCP Client app exists, but crediting it would be my inference). |
| Memory | ✓ | The cross-conversation rule is applied evenly. StackAI absence holds: memory-reset page scopes memory to "project, node, and conversation"; my site search found no stackai.com page. Make's long-term memory is a do-it-yourself pattern (write output to a knowledge file, Academy), not a feature, so ✗ like Dify and StackAI. |
| Multi-agent | ✓ | Botpress index has no delegation page. AI by Zapier: sub-Zap calling exists (migration page), but "AI by Zapier cannot be used as a tool within another AI by Zapier step". Crediting it gives 7.95, still out. |
| Human approval | ✗ → R1 | Botpress ADK requests, see Blocking 1. Make stays ✗: the HITL app is "closed beta — only available to invited customers", and its blog's pattern "stops cleanly until re-triggered". |
| Tracing | ✓ | ✓ for all seven. |
| Evaluation | ✓ | Dify: the cloud index has only an Annotation page, so ✗. Make: no evaluation page found (site search), so ✗. |
| Managed hosting | ✓ | ✓ for all. |
| SSO | ✓ | Only Botpress ✗ (absence row checked in cycle 1). |
| Audit logs | ✓ | Only Voiceflow ✗ (absence row). |
| Agent identity | ✓ | Only Copilot Studio is credited. StackAI's "Connection Access and Execution Identity" page covers delegated per-user OAuth, not an agent credential service, so ✗, like Gumloop (lead ruling 4). |
| Make, worst case | ✓ out | The two closest elements, approval and no-training, are both ✗ today. "AI providers and data zones" has no training statement, and Maia's system card covers Maia only. With both credited Make would be 8.25, still below Botpress 8.45. |

Order is identical everywhere: meta, short answer, picks, jump_to_tool, table, cards and "#n of 7" lines all read StackAI, Dify, n8n, Copilot Studio, Gumloop, Voiceflow, Botpress. Copilot Studio vs n8n (both 8.7) is decided by the unrounded total, and line 80 says so in words.

## Needs human input
1. **/agentic-ai-platforms/ shows Copilot Studio at 8.1 to readers** (final.md table and card "(editorial score)"). The same Learn pages (CS13 memory, CS14 activity map) give 8.65 → 8.7 there; it stays #7. That page also still shows scores, which breaks the 2026-12-05 scores-only-on-reviews rule. Outside this folder; doesn't block this page.
2. Copilot Studio "Coming Soon" Flex Plan (sales-only): if it launches, pricing 8 → 7 and the total is 8.50. Copilot Studio would drop to #5 behind Gumloop (8.55). Watch item.
3. Screenshots (7 markers) and the submit-page URL ([LINK PENDING]). Neither blocks.

## Claim table (non-VERIFIED rows only)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| A1 | research.md: Botpress human approval "✗ BP09 (legacy only)" | CONTRADICTED | https://botpress.com/docs/adk-v2/workflows/request-notify.md | skipped | R1 |
| A2 | "StackAI is the best AI agent builder for most teams" / BEST OVERALL | OPINION | rubric #1 (9.00) | skipped | OK, stated method |
| A3 | Dify "BEST OPEN SOURCE" | OPINION | D01, the only tool with openness 9 | skipped | OK |
| A4 | n8n "BEST FOR AUTOMATION" | OPINION | N04, N01 | skipped | OK |
| A5 | Card labels (Best for Microsoft 365 / business teams / CX teams / support chatbots) | OPINION | n/a | skipped | OK |

Meaning spot-checks passed: StackAI Ask Human quote cut ("…human response" drops "on its own", meaning kept); Gumloop "8% orchestration fee on top of credits" (G21 formula); "Pro (self-serve) content may train" (G20); n8n SSO con; Dify Dec 14 line (D21); Botpress "Evals (ADK)"; Copilot Memory "rolling out to general availability"; FAQ free-plan and self-host lists; "trails n8n only on governance" (Voiceflow); "trails Dify on openness and free start" (n8n); "strongest on governance" (Copilot, the only 10).

## Audit results
- 3 Sources ✓ Tier-1 docs, pricing and security pages. GitHub is research only.
- 4 Product claims ✓ Page text is accurate. The one rubric misapplication is research-level (R1).
- 5 Competitor claims ✓ Make and AI by Zapier are out on score, with evidence fetched today.
- 6 Technical ✓
- 7 Outdated ✓ Dec 14 Dify update, Botpress v12 sunset, n8n Preview and Copilot Memory rollout are all dated.
- 8 E-E-A-T ✓ 8/10. Docs-based method stated, no testing claims, Sameer byline.
- 9 Search intent ✓ Commercial list scoped to visual and low-code builders.
- 10 SEO ✓ Title, meta and one H1 are fine; meta "from StackAI to Botpress" matches the order.
- 11 AEO ✓ Short answer first; 5 FAQs are distinct.
- 12 GEO ✓
- 13 Entities ✓
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ✓ No identical breakdowns.
- 18 Listicle / structure ⚠ Order and structure are correct (lint); fix the score sheet per R1.
- 19 Intro ✓
- 20 Conclusion ✓ None.
- 21 FAQ ✓ The self-host answer now includes the Gumloop VPC.
- 22 Links ✓ 0 broken in draft. Internal links go to written pages (/agentic-ai-platforms/, /ai-agents/, /ai-automation-tools/).

## Previous instructions check
- a-R1 Voiceflow governance: fixed (absence row added; rank text now "#6"; the wording "trails n8n only on governance" is checked against the sheet).
- a-R2 n8n SSO con: fixed (shortened for the 12-word cap; meaning same; table cell applied).
- a-R3 Make and AI by Zapier: fixed (both scored and out on score; "covered elsewhere" reason deleted; rechecked today).
- a-R4 Dify Dec 14: fixed (line 159, D21).
- a-R5 tie-break wording: fixed (line 80).
- b-R1 StackAI and Gumloop research: fixed.
- b-R2 page order: fixed. BEST OVERALL is #1 StackAI.
- b-R3 StackAI lead line and breakdown: fixed.
- b-R4 StackAI WHY: fixed, with an absence row.
- b-R5 StackAI standout and con: fixed (quote trimmed for the cap).
- b-R6 Gumloop card: fixed (cons reworded for the cap; optional FAQ line added).
- b-R7 StackAI absence row: fixed. My site search today agrees.
- b-R8 tie-break note: fixed.
- c-R1 Copilot memory and tracing: fixed.
- c-R2 Botpress open source and the equal-treatment check: fixed. The new BP12 quote was verified today.
- c-R3 Copilot card: fixed. "Full marks" was replaced with sheet-true wording, which I accept.
- c-R4 Botpress card: fixed, partly. I accept dropping the absence clause.
- c-R5 rank cascade: fixed (superseded by the full reorder).
- c-R6 Botpress Evals (ADK): fixed.
- c-R7 Botpress SSO absence row: fixed.
- c-R8 Gaps 2 and 7: fixed. Gap 7 needs rewording per R1.

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
