VERDICT: REVISE
CYCLE: 1
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 8, Trust 6)
GEMINI LAYER: SKIPPED (quota 0, per lead; not run this cycle)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 91 (VERIFIED 71, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 16, UNVERIFIABLE 2, OPINION 2, MARKETING_CLAIM 0)

## Rulings on the writer's open items
1. **Google free tier: does not hold.** https://cloud.google.com/products/gemini-enterprise-agent-platform/pricing (fetch with curl; 16 MB) lists "Agent Compute $0.085 / 1 hour" and "Agent Memory (RAM) $0.009 / 1 gibibyte hour", with no free Agent Runtime allowance. Every component has a rate, so Gemini keeps Free start 8 and Pricing 9. Total 9.55.
2. **OpenAI SSO: confirmed.** The final URL (cached, 200) covers "an eligible standalone API Platform organization" and "Okta, Entra, or Custom SAML". Agent identity is also documented: https://developers.openai.com/api/docs/guides/agents-api/tools/vaults says "A vault stores credentials outside your agent's instructions and configuration" and "The real secret stays outside the sandbox." That is the same kind of credit given to AgentCore Identity and Agent Auth. Governance 10, total 9.25 (9.3, #5). The SSO filter no longer splits the seven.
3. **AWS no-training: exists.** https://aws.amazon.com/bedrock/faqs/: "No, AWS and the third-party model providers will not use any inputs to or outputs from Amazon Bedrock to train Amazon Nova, Amazon Titan, or any third-party models." This is the same model-level basis as Foundry's AP06; AWS Service Terms 50.3 doesn't list Bedrock or AgentCore. Governance 10, total 9.55. AgentCore and Gemini then have identical breakdowns (10/10/10/8/9), so the name tie-break gives AgentCore #2.
4. **Status changes: all verified.**
   - The Vertex AI rename is in the release notes (April 22, 2026).
   - Agent Builder and Evals shut down Nov 30, 2026 (deprecations page).
   - Bedrock Agents Classic closed to new customers July 30, 2026.
   - Refresh these lines after Nov 30, 2026.

**Lint WARNs:** literal. "harness" is the AWS, OpenAI and Microsoft product term; "curated" and "curate" are LangChain's and Microsoft's own wording.

**Source-check rows:**
- Confirmed by hand: AP01, 02, 08, 31, 62, 63, 71, 72, 90 and 94 (only formatting differs).
- AP37 is superseded by ruling 3.
- AP69 can't be checked: the page needs JavaScript (see Needs human input).

**Lead edits:** all 4 are correct.

## Blocking issues
1. **Foundry CONS "The pricing page shows hosted-agent compute rates as "$-"."** CONTRADICTED. "$-" is a placeholder in the raw HTML that the page's JavaScript fills in; the same text shows "$-" for priced items such as Code Interpreter. The page's `data-amount` attributes hold us-east 0.0994 (vCPU-hour) and 0.0118 (GiB-hour). The Azure Retail Prices API lists "Foundry Agents / Hosted vCPU Usage" at $0.0994 per hour, effective 2026-02-01. Deduction (d) is void: Pricing 10, total 10.0. Fix: R1.
2. **Table, OpenAI SSO "Not found"** and Governance 8. CONTRADICTED (ruling 2). Fix: R2.
3. **AgentCore Governance 9.** CONTRADICTED (ruling 3). Fix: R3.
4. **Copilot Studio Governance 9.** CONTRADICTED by https://learn.microsoft.com/en-us/training/modules/understand-features-copilot-studio-agents/how-copilot-studio-uses-your-data (ms.date 2026-07-06): "Microsoft does not use your prompts, responses, or the data accessed through your knowledge sources to train foundation AI models." Fix: R4.
5. **LangChain WHY "lists no rate for extra traces".** CONTRADICTED. The pricing-page tooltip (`data-tippy-content`) reads "0.005 LSU/base trace<br> 0.0025 LSU/extended trace upgrade". Deduction (d) still holds through Engine ("An Engine run can consume ~7-45 LSUs ... These ranges are estimates"), so the score is unchanged. Fix: R5.
6. **Ranking, score displays and rank references** change after fixes 1 to 4, and five sentences become false (C17, C51, C85, C86, C88). Fix: R1 to R6.
7. **Gemini CONS "The $300 trial credit excludes sign-ups from November 16, 2026."** CONTRADICTED as worded: the credit still exists but can't pay for Agent Platform for those sign-ups. Fix: R7.

## Revision instructions

- **R1 (Foundry).**
  - CONS bullet 1 → "Voice agents and some evaluation features are still in preview." Source: agents/overview ("Voice-based agents and some related monitoring, evaluation, avatar, WebRTC, and telephony capabilities are in preview").
  - SCORE BREAKDOWN: Pricing transparency 10. Score 10.0 in the short answer ("(10.0/10)"), the card and the table.
  - Card lead: "with full marks on four of our five criteria" → "with full marks on all five of our criteria".
  - WHY, sentence 1 → "Foundry is the only platform here with full marks on all five criteria."
  - Recommended PRICING: "As of November 2026, prompt agents and workflows carry no additional charge; hosted agents cost $0.0994 per vCPU-hour in US East, plus model and tool usage."
  - Rewrite AP03 with the data-amount and Retail Prices API evidence.
- **R2 (OpenAI).**
  - Table SSO cell → "Yes (eligible API organizations)". SCORE BREAKDOWN: Governance 10. Score 9.3.
  - Cite the SSO final URL https://help.openai.com/en/articles/9534785-single-sign-on-sso-setup-for-openai-products and the Vaults page.
  - WHY → "OpenAI and Microsoft Foundry are the only platforms here with full marks on pricing transparency; we found no sales-only tier, credit units, preview prices or unpublished rates. OpenAI also scores 10 on governance, including SAML SSO for eligible API organizations and Vaults that keep tool secrets outside the sandbox." Trim if lint flags it.
  - Filters line → "Filters: Free tier · Self-hosted option." All seven now have SSO (brief Human input 7).
- **R3 (AgentCore).**
  - SCORE BREAKDOWN: Governance 10. Score 9.6.
  - WHY, sentence 1 → "AgentCore scores 10 on building blocks, openness and governance, and AWS documents all seven of our blocks for it."
  - CONS bullet 3 → "Evaluations list support only for Strands and LangGraph traces." Source AP30: "AgentCore Evaluations supports evaluations on sessions, traces, and spans generated from Strands Agent or LangGraph frameworks".
  - Rewrite AP37 with the Bedrock FAQ quote.
- **R4 (Copilot Studio).**
  - SCORE BREAKDOWN: Governance 10. Score 8.1 (8.05; confirm that lint rounds half up).
  - WHY, sentence 2 → "It scores 10 on governance, like every platform here except CrewAI, but lowest on openness and free start, where only a trial is free."
  - Add a research row for the Learn module.
- **R5 (LangChain).**
  - WHY, sentence 1 → "LangChain scores 10 on four of our five criteria, second only to Foundry."
  - WHY, sentence 2 → "Pricing transparency (6) holds it back: LangSmith bills some usage in LSUs, its own unit, and gives only estimates for Engine runs (about 7 to 45 LSUs each)."
  - Update AP40. Source-check can't see tooltip text, so note that.
- **R6 (re-rank).** New order:

  | # | Tool | Score | Unrounded |
  |---|---|---|---|
  | 1 | Foundry | 10.0 | 10.00 |
  | 2 | Amazon Bedrock AgentCore | 9.6 | 9.55 |
  | 3 | Gemini Enterprise Agent Platform | 9.6 | 9.55 |
  | 4 | LangChain | 9.4 | 9.40 |
  | 5 | OpenAI Agents SDK | 9.3 | 9.25 |
  | 6 | CrewAI | 8.8 | 8.80 |
  | 7 | Copilot Studio | 8.1 | 8.05 |

  Update all of these:
  - frontmatter `jump_to_tool`
  - table row order, ranks and scores
  - review order and `#n` labels
  - Also considered: "(#2)" → "(#3)" for Gemini Enterprise and ADK, "(#4)" → "(#2)" for Strands
  - FAQ "(#2)" → "(#3)"
  - the research.md element sheet, score sheet, tie-break note and sensitivities

  Add to Gemini's WHY: "It matches Amazon Bedrock AgentCore on all five criterion scores and ranks #3 on the published name tie-break."
- **R7 (Gemini CONS).** → "From November 16, 2026, the $300 trial credit excludes Agent Platform." Source: free-cloud-features ("can't pay for Gemini platform (formerly known as Gemini Enterprise Agent Platform, Vertex AI) services if you sign up ... on or after November 16, 2026").
- **R8 (Gemini PRICING, recommended).**
  - Field → "As of November 2026, Agent Runtime bills $0.085 per vCPU-hour and $0.009 per GiB-hour; since September 1, 2026, Sessions and Memory Bank are metered too."
  - Table cell → "Agent Compute $0.085/vCPU-hour".
  - Source: the pricing page in ruling 1. Fetch it with curl; it is too big for WebFetch.
- **R9 (CrewAI WHY).** "on CrewAI's public pages" → "on the CrewAI pages we could load; its trust center did not render." AP69 shows that the trust center wasn't read.
- **R10 (price note).** "Prices checked by hand on Nov 14, 2026" → "Prices checked on Nov 14, 2026". The "$-" reading shows the pages were read as fetched text. /ai-tools/ and /ai-tools-like-chatgpt/ use the same wording; whether to change it site-wide is the lead's call.
- **R11 (rubric).** Free start cell: append "; 4 = none" (page-structures 1.3: "Keep every scoring rule complete").
- **R12 (internal links, content.md 6).** FAQ 1, sentence 2 → "For finished AI products instead, see our [top AI tools](https://thedevedit.com/ai-tools/) and [free AI tools](https://thedevedit.com/free-ai-tools/) lists."
- **R13 (FAQ Vertex AI, optional).** Link "replaced the Vertex AI name" to https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes (April 22, 2026 entry).

## Needs human input

1. **LangSmith exception (pending with the user).**
   - If the exception covers only the LangChain framework, these claims depend on LangSmith:
     - the card lead's LangSmith quote
     - the quick-pick "free LangSmith Developer plan"
     - the table's pricing, free-tier and SSO cells
     - WHY (LSUs, Engine, Agent Server)
     - the LangSmith Evaluation, Hosting choices and Agent Auth features
     - the Vercel AI SDK and LlamaIndex tracing integrations
     - the PRICING line
     - all 3 pros and all 3 cons
     - the FAQ "trace and deploy ... with LangSmith"
     - How to choose steps 2 and 4
   - Score elements that come from LangSmith:
     - Building blocks: tracing, evaluation and hosting (10 → 7)
     - Openness (c) (10 → 9)
     - Governance: all six elements (10 → 4)
     - Free start E2 (10 → 8)
     - Pricing transparency: all four deductions (6 → 10)
   - Result: 7.15 (7.2, #7). With no vendor-documented tracing or hosting, LangChain would also fail inclusion criterion 2, so #4 would need a replacement tool.
2. **CrewAI trust center.** https://trust.crewai.com/ renders only with JavaScript. Third-party sites claim CrewAI has SOC 2 Type II, but no official page I could load confirms it. Someone should open it in a browser and record whether it lists SOC 2 or HIPAA. If it does, Governance goes from 7 to 8 and the score to 9.1 (9.05). The rank stays #6 and the R9 sentence changes.
3. **Screenshots and submit URL.** 7 screenshot markers and the submit-page URL. These don't block (brief).

## Claim table
Only rows that are not VERIFIED are listed. The Gemini column is omitted because the layer was skipped.

| ID | Claim (quoted) | Status | Evidence (URL) | Resolution |
|---|---|---|---|---|
| C2 | "on our rubric (9.9/10)" | CONTRADICTED | B1 | 10.0 (R1) |
| C12 | OpenAI SSO "Not found" | CONTRADICTED | help.openai.com/.../9534785 | Yes (R2) |
| C14 | Filters: "Business plan with SSO" | CONTRADICTED | as C12 | drop (R2) |
| C15 | Rank order and scores, #2 to #7 | CONTRADICTED | rulings 1-3, B4 | R6 |
| C16 | "Prices checked by hand" | UNVERIFIABLE | research.md (WebFetch) | R10 |
| C17 | "full marks on four of our five criteria" | CONTRADICTED | as C2 | R1 |
| C29 | "shows hosted-agent compute rates as "$-"" | CONTRADICTED | azure.microsoft.com/.../foundry-agent-service/ raw HTML | R1 |
| C32 | Foundry "Pricing transparency 9" | CONTRADICTED | as C29 | 10 |
| C45 | "$300 trial credit excludes sign-ups from November 16, 2026" | CONTRADICTED | docs.cloud.google.com/free/docs/free-cloud-features | R7 |
| C51 | "scores 10 on four criteria, the same as Foundry" | CONTRADICTED | R1 rescoring | R5 |
| C52 | "lists no rate for extra traces" | CONTRADICTED | langchain.com/pricing tooltip | R5 |
| C69 | AgentCore "Governance 9" / no-training con | CONTRADICTED | aws.amazon.com/bedrock/faqs/ | R3 |
| C84 | "no ... compliance attestation on CrewAI's public pages" | UNVERIFIABLE | trust.crewai.com (JS only) | R9, human 2 |
| C85 | "only platform here with full marks on pricing transparency" | CONTRADICTED | R1 | R2 |
| C86 | "ties CrewAI at 8.8 ... (8.75 vs 8.80)" | CONTRADICTED | rulings 2 | R2 |
| C87 | OpenAI "Governance 8" | CONTRADICTED | SSO page; agents-api/tools/vaults | R2 |
| C88 | "scores 9 on governance, level with Amazon Bedrock AgentCore" | CONTRADICTED | B3, B4 | R4 |
| C89 | Copilot Studio "Governance 9" | CONTRADICTED | learn.microsoft.com training module | R4 |
| C90 | Quick-pick "BEST ..." labels | OPINION | rubric-backed | keep |
| C91 | "Copilot Studio is built for makers" | OPINION | quote-backed | keep |

## Audit results
- 3 Sources ✓ Tier-1 and tier-2 sources. AP37 and AP85 need new rows (R2, R3).
- 4 Product claims ✗ B1, B2.
- 5 Competitor claims ✗ B3 to B5.
- 6 Technical accuracy ✓
- 7 Outdated information ⚠ OpenAI lines go stale after Nov 30, 2026. The AgentCore FAQ says "pursuing FedRAMP", while the devguide says compliant; keep the devguide (primary source).
- 8 E-E-A-T ⚠ 7/10. Trust is held back by the contradicted claims and R10; it should reach 8 or more after R1 to R10.
- 9 Search intent ✓
- 10 SEO ⚠ 2 live internal links (content.md wants 3 to 5; R12). The slug is user-approved.
- 11 AEO ✓
- 12 GEO ✓
- 13 Entities ✓
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ✓
- 18 Listicle and structure ✗ Order and scores (R6) and the filters line (R2) must change. Sections, fields and caps are ✓. H2 tool names match the published siblings; the 1.3 and 1.7 deviations are explained in comments and accepted.
- 19 Introduction ✓
- 20 Conclusion ✓
- 21 FAQ ✓ One rank reference needs updating (R6).
- 22 Links ✓ All 200 in the cache. The CrewAI docs redirect to versioned URLs; keeping them unversioned is accepted.

## Previous instructions check
N/A (cycle 1)

## Proposed additions to content.md
None

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
