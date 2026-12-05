VERDICT: REVISE
CYCLE: 1 (group b: #4 Gumloop, #5 StackAI)
E-E-A-T: 6/10 (Experience 5, Expertise 7, Authoritativeness 8, Trust 5)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 36 (VERIFIED 28, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 6, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 0)

## Blocking issues

1. **StackAI human approval was marked not found, but StackAI documents it** (research Element sheet "StackAI ... ✗ SA06 (deployment approvals only)", Methodology "Not credited: StackAI", and the draft CON "[Approval rules] gate deployment stages, not single agent actions"). StackAI's technical reference says: "Human-input controls pause a workflow for a person's response or approval." (https://docs.stackai.com/technical-reference/interfaces-and-conversations/human-input-and-approval-controls.md). Paused runs resume through `POST /v2/runs/{run_id}/resume` (https://docs.stackai.com/technical-reference/workflow-execution/paused-runs-human-input-and-resumption.md). The Ask Human tool says it will "Pause a conversation to ask for missing information or a decision." (https://docs.stackai.com/stackai-tools/communication-and-human-input/ask-human-in-chat-interface.md). These pages are listed in docs.stackai.com/llms.txt but are missing from llms-full.txt, which is the only file the writer searched. Element 4 = ✓.
2. **StackAI multi-agent was marked not found, but StackAI sells it.** The product page says: "An "orchestrator" or "manager" agent will break down a complex project or question and delegate tasks to its subagents." (https://www.stackai.com/platform/multi-agent-teams). The launch post, dated Sep 15, 2026, says: "an Orchestration system to assign distinct roles to Sub-agents and delegates work across them" (https://www.stackai.com/blog/introducing-multi-agent-teams-turn-one-ai-agent-into-a-team-of-specialists). Element 3 = ✓. This fits the same delegation rule that credited n8n, Copilot Studio and Gumloop.
3. **Gumloop openness (b) was marked not found, but Gumloop documents self-hosting in your own cloud.** The security page says: "Run Gumloop as managed SaaS, or deploy into your own cloud (VPC), in the region of your choice." (https://www.gumloop.com/solutions/security, cache fetched today). The enterprise page says: "Deploy Gumloop inside your own AWS, Azure, or Google Cloud environment" (https://www.gumloop.com/enterprise). Voiceflow got (b) for "hosting in your organization's own cloud" (V09), so the same rule gives Gumloop (b) = ✓ and openness 8.
4. **The page ranking changes.** With the same rule applied to every tool:
   - StackAI: blocks 9 (only cross-conversation memory missing, SA09) → 2.70+1.20+2.25+1.50+1.35 = **9.00**
   - Gumloop: 3.00+1.20+2.25+0.90+1.20 = **8.55** (8.6)

   New order: **StackAI 9.00 #1, Dify 8.85 #2, n8n 8.70 #3, Voiceflow 8.70 #4, Gumloop 8.55 #5, Copilot Studio 8.05 #6, Botpress 8.00 #7.** Every "ranks #n" line, the short answer ("Dify is the best AI agent builder for most teams"), the BEST OVERALL pick, the comparison-table order, jump_to_tool and the card order are now wrong. This goes beyond group b: the lead must re-route the Dify, n8n and Voiceflow cards for edits.

## Revision instructions

**R1 (research.md, Element sheet + Methodology + claim table).**
- Change the StackAI line to: `StackAI: ✓ SA01 / ✗ SA09 (memory scoped to project, node and conversation) / ✓ SA16 (Multi-Agent Teams) / ✓ SA17 (Human Input and Approval Controls) / ✓ SA02 / ✓ SA03 / ✓ SA04 → 6 → **9**`.
- Openness: change the Gumloop entry to `Gumloop ✗ / ✓ G18 (VPC in your own cloud) / ✗ → 8`.
- Add these claim rows:
  - SA16 | https://www.stackai.com/platform/multi-agent-teams | "delegate tasks to its subagents"
  - SA17 | https://docs.stackai.com/technical-reference/interfaces-and-conversations/human-input-and-approval-controls.md | "Human-input controls pause a workflow for a person's response or approval."
  - G18 | https://www.gumloop.com/solutions/security | "deploy into your own cloud (VPC)"
- Update the Score sheet, the Arithmetic line, the Ordering paragraph (drop the Gumloop/StackAI tie note and add "n8n and Voiceflow tie at 8.70: name puts n8n first") and the Methodology "Human approval" line (move StackAI to Credited). Rerun lint.

**R2 (draft: whole page order).**
- Reorder to StackAI, Dify, n8n, Voiceflow, Gumloop, Copilot Studio, Botpress in jump_to_tool, the comparison table (`#1 Sk` ... `#5 Gl`, SCORE (INTERNAL) 9.0 / 8.9 / 8.7 / 8.7 / 8.6 / 8.1 / 8.0), the card order and the `#n` badges.
- Rewrite the short answer and the three picks so StackAI is #1. Its card label can stay "Best for regulated teams", but the BEST OVERALL slot must go to the rubric's #1, or the writer must explain the pick with a [STRUCTURE NOTE].
- Fix the "ranks #n" in the Dify (#2), n8n (#3) and Voiceflow (#4, "level with n8n on every criterion; n8n is listed first by name") cards.

**R3 (StackAI card, hidden lead line and breakdown).**
- Change `**8.4 /10**` to `**9.0 /10**`.
- Change the breakdown to `Building blocks 9 · Openness 8 · Governance 9 · Free start 10 · Pricing transparency 9`.

**R4 (StackAI WHY WE PICKED IT).** Replace it with: "It ranks #1 of 7 on our rubric: its free plan includes 500 hosted runs a month, [Multi-Agent Teams](https://www.stackai.com/platform/multi-agent-teams) let an orchestrator agent "delegate tasks to its subagents," and the [security page](https://www.stackai.com/security) lists SOC 2 Type II, ISO 27001 and HIPAA. We found no memory that carries into a new conversation." Add a matching row to `## Absence checks` (see R7).

**R5 (StackAI STANDOUT + CONS).**
- Replace the "API publishing" standout with: `**Human approval:** human-input controls "pause a workflow for a person's response or approval" ([approval controls](https://docs.stackai.com/technical-reference/interfaces-and-conversations/human-input-and-approval-controls.md)).` API publishing can stay in research as the hosting evidence.
- Replace the CON "[Approval rules] gate deployment stages, not single agent actions." with: `The Ask Human step needs a chat interface: "an unattended schedule cannot supply a human response on its own" ([Ask Human docs](https://docs.stackai.com/stackai-tools/communication-and-human-input/ask-human-in-chat-interface.md)).` (Verified on the page today.)

**R6 (Gumloop card).**
- Change the lead line to `**8.6 /10**` and the breakdown to `Building blocks 10 · Openness 8 · Governance 9 · Free start 6 · Pricing transparency 8`.
- Change WHY to: "It ranks #5 of 7 on our rubric and covers all seven building blocks, but trails on free start: there is no free plan, only a 14-day Pro trial." Delete "It ties StackAI overall and places higher on building blocks."
- Comparison-table Deployment cell: "Cloud; your own cloud (VPC) on Enterprise" (sources: security page and https://www.gumloop.com/enterprise; the pricing page lists Virtual Private Cloud only under Enterprise).
- Replace the PRO "Webhook triggers give each agent a unique URL." with: `Enterprise can [deploy Gumloop](https://www.gumloop.com/enterprise) "inside your own AWS, Azure, or Google Cloud environment."`
- Trust fix for the CONS: the PRO says Enterprise content isn't used for training, but the same policy says the opposite for Pro. Replace the CON "A new conversation starts empty" (Search Past Tasks makes it a weak con) with: `Self-serve (Pro) content may be used to train Gumloop's AI models ([privacy policy](https://www.gumloop.com/privacy-policy)).` Policy text: "We may use Self-Serve Tier Content to develop, train, and improve our AI models."
- Pricing completeness: the pricing page and the credits doc list an 8% orchestration fee on every agent run ("Orchestration Fee = 8% x (Chat & Reasoning + Compute + Tool Calls)", 16% on BYOK). Replace the CON "Credit cost depends on model, tools and run time" with: `Each agent run adds an 8% orchestration fee on top of its model, tool and compute credits ([credits](https://docs.gumloop.com/core-concepts/credits.md)).` Pricing-transparency score is unchanged, because the rate is shown.
- Optional: in the FAQ "Can you self-host", add "Gumloop offers deployment into your own cloud (VPC) on Enterprise."

**R7 (research.md `## Absence checks`).** Add a StackAI memory row:
- Pages checked: conversation-memory.md, technical-reference memory-reset-and-persistence.md, memory-isolation-across-users-and-workflows.md, conversation-memory-and-context-windows.md (all say memory is scoped to "project, node, and conversation"), llms.txt and llms-full.txt.
- Site search: `site:stackai.com "long-term memory"` (2026-12-05: no StackAI page).
- Result: not found.

Also note that llms-full.txt leaves out the technical-reference and stackai-tools pages, so search llms.txt titles too.

**R8 (low, page note).** The rubric note says "Ties go to governance, then building blocks, then name", but research.md has governance, building blocks, pricing transparency, then name. Make them match.

## Needs human input

1. **Gumloop agent identity (ruling, no action needed unless the user disagrees).** I kept the writer's ✗.
   - What exists: Gumloop's public Okta Cross App Access page is a one-line stub behind sign-in ("members use Slack, ... in Gumloop through their Okta connection"). The security page's "Every call is tied to a specific user, agent, or service principal" is product messaging tied to Gumstack.
   - Why ✗: no public doc describes an agent identity or credential service.
   - What credit would mean: governance 10 → 8.80, Gumloop #3. If the user reads Cross App Access as an agent credential service, `rubrics.md` should say so once.
2. Screenshots for both cards (non-blocking, per brief).

## Claim table
Rows only for claims that are not VERIFIED. Every other Gumloop/StackAI quote was checked against cache pages fetched today (10:46 to 11:08 UTC). G10, G11, G14 and G17 are NO-TEXT rows; I read them by hand and the quotes match. They are public sign-in stubs, so the page claims only what the stub text says.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1 | StackAI CON "Approval rules gate deployment stages, not single agent actions" | CONTRADICTED | docs.stackai.com/technical-reference/interfaces-and-conversations/human-input-and-approval-controls.md | n/a | R5 |
| C2 | Research: StackAI human approval ✗ | CONTRADICTED | same + paused-runs page | n/a | R1 |
| C3 | Research: StackAI multi-agent ✗ "not found" | CONTRADICTED | stackai.com/platform/multi-agent-teams; launch blog Sep 15, 2026 | n/a | R1 |
| C4 | Research: Gumloop openness (b) ✗; table Deployment "Cloud" | CONTRADICTED | gumloop.com/solutions/security; gumloop.com/enterprise | n/a | R1, R6 |
| C5 | "It ranks #4 of 7" (Gumloop) / "#5 of 7" (StackAI) / "It ties StackAI overall" | CONTRADICTED | corrected score sheet | n/a | R2, R4, R6 |
| C6 | Gumloop "trails on openness" | CONTRADICTED | openness 8, level with n8n, Voiceflow, StackAI | n/a | R6 |
| C7 | "Best for business teams" / "Best for regulated teams" | OPINION | — | n/a | OK as labels |

## Audit results
- 3 Sources ✓ Official docs, pricing and security pages. ⚠ StackAI absence checks used only llms-full.txt, which is incomplete.
- 4 Product claims ✗ C1 to C4.
- 5 Competitor claims ✗ The ranking between tools is wrong (C5).
- 6 Technical ✓
- 7 Outdated ⚠ StackAI Multi-Agent Teams launched Sep 15, 2026 and was missed.
- 8 E-E-A-T ✗ Trust 5: the ranking depends on two wrong absences and one missed credit. Expected 8 after R1 to R7.
- 9 Intent ✓
- 10 SEO ✓ Group b has no title or meta issues.
- 11 AEO ✓
- 12 GEO ✓ Attributed, quotable lines.
- 13 Entities ✓ "StackAI" and "Gumloop" are used consistently. AgentHub Inc. is used in research only.
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ✓
- 18 Listicle / page structure ✗ Ordering does not follow the rubric once rules are applied evenly (blocking 4). The card fields and order match section 1.
- 19 to 21 Intro, conclusion, FAQ ✓ for group b. The FAQ free-plan and self-host answers stay true, with the optional Gumloop VPC add.
- 22 Links ✓ All group-b links returned 200 (source-check). The new URLs in R4 to R6 were fetched today and returned 200.

## Previous instructions check
N/A (cycle 1).

## Proposed additions to content.md
None.

## Google crawler check
NOT RUN (no live URL provided)
