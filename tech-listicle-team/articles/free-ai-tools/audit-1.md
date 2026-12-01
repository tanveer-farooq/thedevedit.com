VERDICT: REVISE
CYCLE: 1
E-E-A-T: 7/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 7)
GEMINI LAYER: SKIPPED (skipped: quota 0. The free-tier quota is 0 and returns HTTP 429, so the lead told me not to call it. No Gemini output was produced or used.)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 69 (VERIFIED 60, NEEDS_SOURCE 1, OUTDATED 1, CONTRADICTED 4, UNVERIFIABLE 0, OPINION 3, MARKETING_CLAIM 0)

Audit date: 2026-11-14.

**Method**
- I fetched all 64 draft URLs with curl (browser user agent, `-L`), plus 14 more vendor pages. I checked every quote with a normalizing text matcher, and I read raw HTML where a page renders client-side.
- I reused sibling-verified claims from the same day where the URL and quote match: OpenAI SOC 2, Copilot Business SSO/SCIM, the Copilot trust center, and the Claude card facts. Every price was re-read.
- I recomputed all 10 scores with decimal arithmetic.
- Two OpenAI help pages return 403. My curl retry of those pages was denied by this session's permission system, and I did not retry. I verified the same facts on readable OpenAI pages instead (see R5).

**Why REVISE**
- The arithmetic is correct and the sourcing is mostly excellent.
- One score input that decides who makes the list is applied inconsistently. Hugging Face's `hf` CLI is credited as an "AI command-line tool", but n8n's CLI is not. Both are platform clients that vendors document for AI agents. Under the rubric's literal wording, Hugging Face drops to 8.4 and Cursor enters the seven.
- One claim is contradicted: Copilot's "39 models" on Free.
- One FAQ statement misleads: "no hardware requirements". Ollama's docs list them.
- Two `/ai-tools/` anchors are outdated, and one Copilot sentence repeats the SSO/SCIM merge that `/ai-tools/` already fixed.
- The writer can fix all of this with the sources below.

**E-E-A-T notes**
- **Experience 4:** capped by the user's docs-only decision. Nothing is fabricated.
- **Expertise 8.**
- **Authoritativeness 7:** primary sources throughout, but a house byline with no credentials.
- **Trust 7:** the published order isn't reproducible until R1 is applied, and the Copilot sentence in R2 is wrong. Applied cleanly, R1 to R5 should bring Trust to 9 and the overall score to 8, matching both siblings.

## Rulings on the writer's flags and the 8 research.md sensitivities

1. **ChatGPT Temporary Chat (sensitivity 1): VERIFIED, and the credit stands.** The readable OpenAI help page https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt (curl 200, "Updated: 4 days ago") says temporary chats "do not appear in your chat history", "are not used to improve OpenAI models" and "may be retained for up to 30 days for safety purposes". ChatGPT stays #1 (9.45 vs n8n 9.25). The tie-break scenario does not arise.
2. **ChatGPT ads (sensitivity 2): VERIFIED, and the deduction stands.** OpenAI's post https://openai.com/index/chatgpt-ads-expands-26-new-countries/ (Oct 21, 2026) says "Ads will appear only on the Free and Go plans." The help article in the draft returns 403. Swap the link (R5).
3. **Training opt-out (F07): VERIFIED** on the same Data Controls page: "On personal workspaces with ChatGPT Free, Plus, or Pro, data sharing is enabled by default. You can turn off Improve the model for everyone".
4. **n8n client apps (sensitivity 3): UPHELD (not credited) under the rule in R1.** Note that n8n does document an "n8n CLI", "Best for: Programmers, AI agents, remote management" (https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line). That is why Hugging Face's CLI credit can't stand.
5. **GitHub Copilot models (sensitivity 4): the credit holds, but the evidence is wrong.**
   - https://github.com/features/copilot/plans lists 38 models, not 39. In the Free column, 36 of them are marked "Not included" (rendered `aria-label="Not included"`, and strikethrough in the page data).
   - Only "Anthropic Claude Haiku 4.5" and "OpenAI GPT-5 mini" are included on Free.
   - Two named models still meet (d), so the score is unchanged (8.65). The text must change (R2).
6. **Gemini Connected Apps (sensitivity 5): UPHELD, and stronger than recorded.** The table defines "Subscriptions: The required Google AI subscription, if any". Dropbox and Airtable list none, so they work on Free (US only, English, 18 or over).
7. **Ollama no-account use (sensitivity 6): UPHELD.** https://docs.ollama.com/cloud: "Both connection methods require an Ollama account" (cloud), and "To keep inference on your own hardware, follow Run a model locally".
8. **Hugging Face agent mode (sensitivity 7): UPHELD (not credited).** https://huggingface.co/docs/hub/agents says HF Agents "connect AI agents to the Hub". These are tools for agents, not an agent Hugging Face runs for you.
9. **Cursor MCP, CLI and models (sensitivity 8): UPHELD.** These credits now matter for the ranking, because Cursor enters at #6 (R1).
10. **New: Hugging Face client apps: OVERTURNED (blocking, R1).**
    - Per https://huggingface.co/docs/huggingface_hub/guides/cli, the `hf` CLI "allows you to interact with the Hugging Face Hub directly from a terminal. For example, you can log in to your account, create a repository, upload and download files". It is a Hub client that agents can drive (https://huggingface.co/docs/hub/agents-cli), not a command-line tool where you prompt the product's AI.
    - Every other credited CLI is an AI tool:
      - Copilot CLI: "Use Copilot from your terminal"
      - Cursor CLI: "interact with AI agents directly from your terminal"
      - Ollama: runs models in the terminal
    - Applying the broader reading ("any official CLI") consistently would also credit n8n's CLI. That gives n8n 9.55, which moves it to #1. The current mix of the two readings is not allowed.
11. **New: Ollama retention (c): UPHELD as an interpretation.** Cloud prompts are "never logged", and local data stays on your machine. This does not change any rank after R1: withdrawing the credit gives 8.65, level with Copilot, and the data tie-break (7 vs 6) keeps Ollama #3.
12. **Gemini vs Cursor (0.05): superseded.** After R1 both are ranked (#5 and #6). The new close call is Cursor 8.45 vs Hugging Face 8.40.
13. **Hugging Face as an editorial pick: acceptable, because it is disclosed.** But its place rested on ruling 10, and after R1 it moves to Also considered.

## Recomputed scores (after R1)

Weights 0.30/0.20/0.15/0.15/0.20, decimal, half-up.

| # | Tool | Feat | Allow | Access | Upgrade | Data | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| 1 | ChatGPT | 10 | 10 | 9 | 10 | 8 | 9.45 | 9.5 |
| 2 | n8n | 9 | 10 | 9 | 8 | 10 | 9.25 | 9.3 |
| 3 | Ollama | 9 | 10 | 9 | 8 | 8 | 8.85 | 8.9 |
| 4 | GitHub Copilot | 10 | 8 | 9 | 10 | 6 | 8.65 | 8.7 |
| 5 | Gemini | 9 | 6 | 10 | 10 | 8 | 8.50 | 8.5 |
| 6 | Cursor | 10 | 6 | 9 | 10 | 7 | 8.45 | 8.5 |
| 7 | Perplexity | 8 | 8 | 10 | 8 | 8 | 8.30 | 8.3 |
| AC | Hugging Face | **8** | 8 | 10 | 10 | 7 | **8.40** | **8.4** |
| AC | Zapier | 8 | 8 | 9 | 8 | 8 | 8.15 | 8.2 |
| AC | Claude | 9 | 6 | 9 | 8 | 8 | 8.05 | 8.1 |

- **Selection.** The job winners are ChatGPT, Perplexity, Copilot (8.65 > Cursor 8.45), n8n and Ollama (8.85 > Hugging Face 8.40). The two pool places go to Gemini (8.50) and Cursor (8.45).
- **One-decimal tie.** Gemini and Cursor both show 8.5. The unrounded total puts Gemini first.
- **Ollama's pricing.** The pricing page also shows Ollama Pro at "$16.67 / mo. billed annually". It is still in the 8 band.
- **Every other input is unchanged.** I checked each one against its source today.

## Blocking issues

1. **The Hugging Face client-apps credit is applied inconsistently, so the published order is wrong.**
   - Where: research.md criterion 1, HF (e) "✓ web Hub and `hf` CLI", together with the HF score of 8.7, its #4 placement, and the selection sentence in "How we evaluated".
   - Evidence: https://huggingface.co/docs/huggingface_hub/guides/cli and https://docs.n8n.io/deploy/host-n8n/configure-n8n/use-the-command-line.
   - Fix: R1.
2. **"The plans page lists 39 models in the Free column, from Anthropic, OpenAI, Google and other families" is contradicted.**
   - Where: GitHub Copilot, Show more.
   - Evidence: https://github.com/features/copilot/plans. The Free column shows 2 models included and 36 marked "Not included".
   - Fix: R2.
3. **"Neither vendor lists hardware requirements on the pages we read" is misleading.**
   - Where: FAQ "Can I run AI models...". The same problem affects "Ollama's download page lists no system requirements" in the Ollama Show more.
   - Evidence: https://docs.ollama.com/macos ("MacOS Sonoma (v14) or newer") and https://docs.ollama.com/windows ("Windows 10 22H2 or newer"). Both pages also say models "can be tens to hundreds of GB in size".
   - Fix: R4.
4. **Outdated internal anchors.**
   - Where: "How we evaluated" and the Gemini Show more both use "top 10 AI tools list". /ai-tools/ is being trimmed to 7 (its draft-7.md H1 is "The 7 best AI tools for 2026"). Gemini's 9.4 there stays true.
   - Fix: R6.

## Revision instructions

**R1 (blocking): define "AI command-line tool" and re-rank.**
- **Visible rubric, "Free-plan features" row.**
  - Replace: "two or more client apps (web, desktop, mobile, editor extension or AI command-line tool)."
  - With: "two or more client apps (web, desktop, mobile, editor extension, or an AI command-line tool in which you prompt the product's model or agent)."
  - Use the same wording in the research.md rubric (e).
- **research.md, criterion 1.**
  - HF (e): change to "not credited: web Hub only; the `hf` CLI is a Hub client ('interact with the Hugging Face Hub directly from a terminal ... log in to your account, create a repository, upload and download files'), not an AI command-line tool". Count 3, score 8.
  - n8n (e): add "the n8n CLI ('Best for: Programmers, AI agents, remote management') manages workflows through the API; not an AI command-line tool under the same rule".
- **research.md, score sheet.**
  - HF arithmetic: 2.40 + 1.60 + 1.50 + 1.50 + 1.40 = 8.40 → 8.4.
  - Order, selection check and tie-breaks: as in the table above.
  - Add a new sensitivity: Cursor 8.45 vs HF 8.40.
- **draft.md frontmatter.** `jump_to_tool`: ChatGPT, n8n, Ollama, GitHub Copilot, Gemini, Cursor, Perplexity.
- **Dek.**
  - Replace: "two assistants, a research engine, a coding assistant, an automation platform and two ways to use open models."
  - With: "two assistants, a research engine, two coding assistants, an automation platform and a way to run open models on your own computer."
- **"How tools were chosen".**
  - Replace: "and the last two places went to the next-highest scores, Hugging Face and Gemini. Cursor, Zapier and Claude sit under Also considered with their scores."
  - With: "and the last two places went to the next-highest scores, Gemini and Cursor. Hugging Face, Zapier and Claude sit under Also considered with their scores."
- **Comparison table.**
  - Delete the Hugging Face row and renumber: Copilot becomes #4 and Gemini #5.
  - Insert before Perplexity: `| #6 `Cu` Cursor | AI code editor | Free; Plus $8/mo | Yes (free plan) | Cloud | Yes (Teams) | 8.5 | [Visit ↗](https://cursor.com/pricing) |`
- **Reviews.**
  - Delete the Hugging Face block. Relabel Copilot `#4` and Gemini `#5`.
  - Add a `#6` `Cu` Cursor block before Perplexity. Use the page-structures fields, the score line "**8.5 /10**" and the breakdown "Free-plan features 10 · Free allowance 6 · Access terms 9 · Upgrade cost 10 · Data controls 7".
  - Use only these verified facts (curl, 2026-11-14):
    - https://cursor.com/pricing:
      - Free is "$0 /month" with "Limited agent requests" and "Limited Chat requests", and the feature table shows "Cursor Agent ✓" on Free.
      - "Cloud agents & automations" and "AI code reviews via Bugbot" are "—" on Free and Plus.
      - Plus is "$8 /month" with "*Only Grok models are available on this plan". Premium is $30, Super $100 and Ultra $200 per month.
      - Teams is "$30 +/user/month" with "SAML/OIDC SSO" and "Custom Chat data retention". Enterprise is "Custom".
      - "Third Party model usage in Cursor is not included in the monthly prices shown and must be purchased separately."
    - https://cursor.com/help/account-and-billing/pricing: "You can use Agent, Chat, and Tab completions with Cursor models (Grok and Composer), along with standard X."
    - https://cursor.com/docs/agent/overview: "Agent is Cursor's assistant that can complete complex coding tasks independently, run terminal commands, and edit code."
    - https://cursor.com/docs/mcp: MCP "enables Cursor to connect to external tools and data sources". Use this final URL, because /docs/context/mcp redirects.
    - https://cursor.com/docs/cli/overview: "Cursor CLI lets you interact with AI agents directly from your terminal to write, review, and modify code."
    - https://cursor.com/security:
      - Privacy Mode "is available to anyone (free or Pro)" and "When enabled, we will not train on your data."
      - "Cursor holds AIUC-1, ISO/IEC 27001:2022, and ISO/IEC 42001:2023 certifications, along with a SOC 2 Type II attestation."
    - https://cursor.com/help/security-and-privacy/privacy: "For teams, Privacy Mode is enabled by default for all team members."
  - LIMITATIONS for Cursor: no published free allowance ("Limited"); Privacy Mode is on by default only for teams; cloud agents and Bugbot reviews need Premium or above. Do not name any other GitHub product.
- **Also considered.**
  - Replace the Cursor card with: "- `HF` **Hugging Face**: Scored 8.4 (8.40 before rounding), 0.05 behind Cursor for the last place. A free account gets [ZeroGPU](https://huggingface.co/docs/hub/spaces-zerogpu) time for Spaces (5 minutes a day, 2 without an account) and free model downloads, but ["Free users can use Inference Providers by purchasing credits, or by upgrading to PRO"](https://huggingface.co/docs/inference-providers/pricing)."
  - The total stays at 8 cards.
- **How to choose.**
  - Step 1:
    - Replace: "For code, take GitHub Copilot Free; for workflows, n8n; for open models, Ollama on your machine or Hugging Face in the browser."
    - With: "For code, take GitHub Copilot Free in the editor you already use, or Cursor if you'll work in Cursor's own editor; for workflows, n8n; for open models, Ollama on your machine."
  - Step 2:
    - Replace: "ChatGPT, Gemini, Perplexity and GitHub Copilot each have a setting"
    - With: "ChatGPT, Gemini, Perplexity, GitHub Copilot and Cursor each have a setting"
    - Source: Privacy Mode, https://cursor.com/security.
  - Step 3:
    - Replace: "ChatGPT, Gemini, Perplexity and Hugging Face work in the browser"
    - With: "ChatGPT, Gemini and Perplexity work in the browser"
  - Step 4:
    - Replace the sentence pair with: "As of November 2026: Gemini's Google AI Plus $4.99/mo, ChatGPT Go $8, Cursor Plus $8, GitHub Copilot Pro $10, Perplexity Pro $17 (annual) or $20, n8n Starter €20 (annual, Cloud) and Ollama Pro $20. Only ChatGPT's pricing page says its entry plan "may include ads.""
    - Why: Cursor's Plus card lists "Less timeline ads", which is an X feature, so "only ChatGPT Go carries an ads note" would no longer be precise.

**R2 (blocking): Copilot models.**
- GitHub Copilot Show more:
  - Replace: "The plans page lists 39 models in the Free column, from Anthropic, OpenAI, Google and other families, but on Free, Copilot picks the model for you."
  - With: "On Free, Copilot picks the model for you ("Auto model selection only"), and the plans page marks 2 models as included for Free: Anthropic's Claude Haiku 4.5 and OpenAI's GPT-5 mini."
- research.md: update F41, criterion 1 (d) and sensitivity 4 to "38 listed; 36 'Not included' on Free; 2 included; credited on 2 named models". The score is unchanged.

**R3: Copilot SSO/SCIM precision.** This is the same fix as /ai-tools/ F2, which was verified in that page's audit-final today.
- Replace: "Copilot Business adds SCIM provisioning and optional SAML single sign-on through an enterprise account ([Copilot Business docs](https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business))."
- With: "Copilot Business can be managed through an enterprise account: with managed users, you provision accounts from your identity provider through SCIM and people sign in with single sign-on; with personal accounts, SAML single sign-on is optional ([Copilot Business docs](https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business))."

**R4 (blocking): Ollama requirements.**
- Ollama Show more:
  - Replace: "Ollama's download page lists no system requirements, so check a model's size against your machine before you pull it."
  - With: "Ollama's docs list macOS Sonoma (v14) or newer and Windows 10 22H2 or newer, and warn that models "can be tens to hundreds of GB in size" ([macOS](https://docs.ollama.com/macos), [Windows](https://docs.ollama.com/windows)), so check a model's size against your machine before you pull it."
- FAQ:
  - Replace: "Neither vendor lists hardware requirements on the pages we read, so start with a small model."
  - With: "Ollama's docs list the supported systems (macOS Sonoma or newer, Windows 10 22H2 or newer) and warn that models can take tens to hundreds of GB of disk space, so start with a small model."
- Add both pages as claim rows in research.md.

**R5: use the OpenAI pages that load.**
- "How we evaluated": delete "OpenAI's help center blocked our fetcher, so ChatGPT's ad, training-setting and Temporary Chat details come from search-engine copies of those help pages, linked in the entry."
- ChatGPT LIMITATIONS: replace the bullet with: "**LIMITATIONS:** OpenAI says [ads "will appear only on the Free and Go plans"](https://openai.com/index/chatgpt-ads-expands-26-new-countries/), and the pricing page says Go "may include ads." On Free, "data sharing is enabled by default," so your chats can train OpenAI's models until you turn off "Improve the model for everyone" ([Data controls in ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt))."
- ChatGPT Show more:
  - Replace the Temporary Chat sentence with: "For a sensitive question, use a Temporary Chat: OpenAI says these chats don't appear in your history, "are not used to improve OpenAI models" and "may be retained for up to 30 days for safety purposes" ([Data controls in ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt))."
  - Optional: add "Free users can also opt out of ads "in exchange for fewer daily free messages" ([OpenAI](https://openai.com/index/testing-ads-in-chatgpt/))."
- research.md: rewrite F06, F07 and F08 with these URLs and quotes, and close gap 2 and sensitivities 1 and 2.

**R6 (blocking): /ai-tools/ references.**
- "How we evaluated":
  - Replace: "Gemini scores 9.4 on our [top 10 AI tools list](https://thedevedit.com/ai-tools/), which weighs business plans, and 8.5 here,"
  - With: "Gemini scores 9.4 on our [top AI tools list](https://thedevedit.com/ai-tools/), which also scores capability breadth, integrations and business admin controls, and 8.5 here,"
  - "top AI tools list" is the anchor /ai-tools-like-chatgpt/ draft-7.md uses.
- Gemini Show more: delete "On our [top 10 AI tools list](https://thedevedit.com/ai-tools/), which weighs business plans, Gemini scores 9.4." It repeats "How we evaluated".
- No other draft sentence states an /ai-tools/ rank or score for n8n, GitHub Copilot or Claude Code.
- The Microsoft Copilot card ("#1") and the Mistral Vibe card ("ranked") still match /ai-tools-like-chatgpt/ draft-7.md (#1 and #6).

**R7: replace redirecting URLs with their final URLs.** Each replacement returns 200 with no redirect.
- `https://docs.n8n.io/deploy/host-n8n/community-edition-features/` → `https://docs.n8n.io/deploy/host-n8n/community-edition-features` (2 places)
- `.../root-nodes/n8n-nodes-langchain.agent/` → `https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent`
- `.../sub-nodes/n8n-nodes-langchain.lmchatollama/` → `https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatollama`
- `https://docs.n8n.io/n8n-community-license/community-license` → `https://docs.n8n.io/n8n-community-license`
- `https://docs.n8n.io/privacy-and-security/privacy` → `https://docs.n8n.io/privacy-and-security`. The quotes are on the final page.
- `https://help.zapier.com/hc/en-us/articles/32337438839565` → `https://help.zapier.com/hc/en-us/articles/32337438839565-What-s-included-in-Zapier-s-Free-plan`
- The OpenAI help URLs are replaced by R5.

**R8: research.md sync.** Update the following for R1 to R5:
- the rubric (e) wording
- criterion 1 (HF, n8n, Copilot)
- the score sheet, arithmetic, selection check and tie-breaks
- the sensitivities: close 1 and 2, rewrite 4, and add Cursor vs HF
- the F06–F08 and F41 rows, plus new rows for the Ollama requirement pages
- the item dossiers (Cursor promoted, HF to Also considered)
- the internal-link anchor table
- gaps 2 and 12

**R9: frontmatter.** Recount `word_count` after the edits. Today's draft counts 4,429 by the formatter's method; the frontmatter says 4,420. Set the read time to words ÷ 225, rounded.

**Optional (non-blocking):**
- Gemini STANDOUT: after "most of them for personal Google accounts only", add "(US only, English, 18 or over)". Source: the Connected Apps table.

## Needs human input

1. Homepage screenshots with capture dates (markers are in place). Non-blocking.
2. Submit page URL for the CTA. Non-blocking.
3. Optional: a named author with credentials would raise Authoritativeness.
4. Optional, lead's call: if you prefer the broader CLI reading to R1's ruling, n8n must also be credited (9.55 → 9.6, #1) and Hugging Face stays at 8.70. Either reading is consistent. The current mix is not.

## Claim table

Gemini was skipped, so "Gemini said" is n/a for every row. "reused" means the claim was verified in a sibling audit on 2026-11-14 with the same URL and quote.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1 | "unlimited text chats "subject to abuse guardrails""; "the only hosted one here that promises unlimited text chats" | VERIFIED | https://chatgpt.com/pricing/ | n/a | Keep |
| C2 | Free: uploads, image creation, voice, deep research, memory, Codex, ChatGPT Work "Limited"; Projects | VERIFIED | https://chatgpt.com/pricing/ | n/a | Keep |
| C3 | Start without an account; "Log in to get answers based on saved chats, plus create images and upload files." | VERIFIED | https://chatgpt.com/ (WebFetch; raw HTML renders client-side) | n/a | Keep |
| C4 | Plugins "Yes" for Free; plugins "bundle capabilities into reusable workflows in ChatGPT and Codex"; MCP servers | VERIFIED | https://chatgpt.com/pricing/ ; https://learn.chatgpt.com/docs/plugins | n/a | Keep |
| C5 | $0/$8/$20/from $100; Business $20/user annual for 2+; Enterprise contact sales; SAML SSO, MFA, "No training on your business data by default." | VERIFIED | https://learn.chatgpt.com/docs/pricing | n/a | Keep |
| C6 | "ads may appear on the Free and Go plans" | VERIFIED | https://openai.com/index/chatgpt-ads-expands-26-new-countries/ ("Ads will appear only on the Free and Go plans."); linked help page 403 | n/a | R5 (link) |
| C7 | Go "may include ads." | VERIFIED | https://chatgpt.com/pricing/ | n/a | Keep |
| C8 | Training until you turn off "Improve the model for everyone" | VERIFIED | https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt (linked URL redirects) | n/a | R5 |
| C9 | Temporary Chat: not used to train, not in history, kept up to 30 days | VERIFIED | same page; the linked FAQ redirects to a 403 page | n/a | R5 |
| C10 | Web, desktop, iOS and Android | VERIFIED | https://chatgpt.com/download/ | n/a | Keep |
| C11 | Trust portal lists SOC 2 Type 2 | VERIFIED (reused /ai-tools/ AT-C07) | https://trust.openai.com/ (403 to curl, bot protection) | n/a | Keep |
| C12 | "OpenAI's help center blocked our fetcher, so ... search-engine copies" | VERIFIED (process), superseded | as C6, C8 and C9 | n/a | R5 delete |
| C13 | "Without a license key, n8n runs as the free Community edition"; "includes almost the complete feature set"; Docker Compose or one-line setup | VERIFIED | https://docs.n8n.io/deploy/host-n8n ; .../community-edition-features | n/a | R7 (URL) |
| C14 | AI Agent node quote; Ollama Chat Model node for local models | VERIFIED | n8n node docs | n/a | R7 (URLs) |
| C15 | No execution or workflow cap listed; exclusions; registration adds folders, debug and custom execution data | VERIFIED | .../community-edition-features | n/a | Keep |
| C16 | Starter €20 (2,500, Cloud), Pro €50 (10,000), Business €667 (40,000, self-hosted), Enterprise; "Cloud trial needs no credit card" | VERIFIED | https://n8n.io/pricing/ (a card is needed only for the Business plan trial; the draft's wording is correct) | n/a | Keep |
| C17 | "Only the instance owner ..."; self-hosters handle TLS and encryption at rest | VERIFIED | .../community-edition-features ; https://n8n.io/legal/security/ | n/a | Keep |
| C18 | Data "stays on your infrastructure and we never receive it"; telemetry on by default; `N8N_DIAGNOSTICS_ENABLED=false`; 14-day pruning | VERIFIED | https://docs.n8n.io/privacy-and-security ; .../manage-execution-data | n/a | R7 |
| C19 | MCP Client Tool quote; "aligns" to SOC 2; SOC 3 | VERIFIED | https://docs.n8n.io/build/integrate-ai/mcp-servers ; https://n8n.io/legal/security/ | n/a | Keep |
| C20 | Sustainable Use License quote | VERIFIED | https://docs.n8n.io/n8n-community-license | n/a | R7 |
| C21 | "Running models on your own hardware is always unlimited."; cloud per token "from the first request" | VERIFIED | https://ollama.com/pricing ("Pay as you go accounts pay for each request with usage credits.") | n/a | Keep |
| C22 | API/clients quote; integrations list Claude Code, Claude Desktop, ChatGPT Desktop, VS Code | VERIFIED | https://docs.ollama.com/ ; https://docs.ollama.com/integrations | n/a | Keep |
| C23 | macOS, Windows, Linux; drag-and-drop quote; cloud needs an account | VERIFIED | https://ollama.com/download ; https://ollama.com/blog/new-app ; https://docs.ollama.com/cloud | n/a | Keep |
| C24 | Pro $20/mo or $200/yr ($60), Max $100 ($300), Team $500 early access ($1,000 shared), Enterprise custom | VERIFIED | https://ollama.com/pricing (also "$16.67 / mo. billed annually") | n/a | Keep |
| C25 | No SSO or certification found; Team "centralized billing and administration" | VERIFIED | https://ollama.com/pricing | n/a | Keep |
| C26 | "Your prompts are never stored or trained on"; cloud "never logged or trained on"; Gemma 3, July 30, 2025 | VERIFIED | https://ollama.com/ ; https://ollama.com/pricing ; blog | n/a | Keep |
| C27 | "lists no system requirements"; "Neither vendor lists hardware requirements on the pages we read" | CONTRADICTED (misleading) | https://docs.ollama.com/macos ; https://docs.ollama.com/windows | n/a | R4 |
| C28 | Hub "hosts over 3M models, 1M datasets, and 2M AI apps (Spaces)" | VERIFIED | https://huggingface.co/docs/hub/index | n/a | Moves with R1 |
| C29 | ZeroGPU free to all; 2 and 5 minutes; 2 Spaces; 24-hour reset; $1 per 10 minutes | VERIFIED | https://huggingface.co/docs/hub/spaces-zerogpu | n/a | Keep in the AC card |
| C30 | CPU Basic 2 vCPU/16 GB free; `hf download`; MCP Server connects Cursor, VS Code, Claude Desktop | VERIFIED | https://huggingface.co/pricing ; .../models-downloading ; .../agents-mcp | n/a | Moves with R1 |
| C31 | PRO $9, $2 credits, 8× ZeroGPU; Team $20/user with SSO (SAML & OIDC) | VERIFIED | https://huggingface.co/pricing | n/a | Moves with R1 |
| C32 | No Inference Providers credits for free users; no training statement in the privacy policy; SOC2 Type 2; Inference Providers no training | VERIFIED | inference-providers/pricing ; /privacy ; hub/security ; inference-providers/security | n/a | Moves with R1 |
| C33 | 2,000 completions; agent mode in VS Code, Visual Studio, Xcode, Eclipse; MCP and Copilot CLI on Free | VERIFIED | https://github.com/features/copilot/plans (agent-mode section; the cloud-agent section's MCP row is "Not included", which the draft doesn't claim) | n/a | Keep |
| C34 | "Limited to 2000 completions per month on Copilot Free."; credits allowance with no number; "Auto model selection only." | VERIFIED | https://docs.github.com/en/copilot/get-started/plans | n/a | Keep |
| C35 | Pro $10, Pro+ $39, Max $100, Business $19/seat, Enterprise $39/seat; "1 AI credit = $0.01 USD" | VERIFIED | docs plans page ; plans page | n/a | Keep |
| C36 | April 24, 2026 training; setting to Disabled; code review and cloud agent paid | VERIFIED | .../manage-policies ; plans page | n/a | Keep |
| C37 | "39 models in the Free column, from Anthropic, OpenAI, Google and other families" | CONTRADICTED | plans page: 38 listed, 36 "Not included", 2 included | n/a | R2 |
| C38 | No Copilot certification or retention setting found | VERIFIED (reused /ai-tools/ C118, C133) | https://copilot.github.trust.page/ | n/a | Keep |
| C39 | "Copilot Business adds SCIM provisioning and optional SAML single sign-on through an enterprise account" | NEEDS_SOURCE (merges two setups) | https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business (reused /ai-tools/ RF2, RF3) | n/a | R3 |
| C40 | Free only for people without org/enterprise Copilot; teachers and maintainers may get Pro free | VERIFIED | docs plans page | n/a | Keep |
| C41 | Free: Deep Research, Gemini Live, Canvas, Skills, image generation; some features without sign-in; AI Plus $4.99 is the cheapest upgrade | VERIFIED | https://gemini.google/us/subscriptions/?hl=en ; https://support.google.com/gemini/answer/13278668?hl=en | n/a | Keep |
| C42 | Connected Apps: Dropbox, Airtable, Linear, Spotify; personal accounts | VERIFIED | https://support.google.com/gemini/table/17434654?hl=en | n/a | Optional US/18+ note |
| C43 | Flash-Lite; Gemini Notebook; 15 GB; "Standard limits"; 5-hour refresh; 32k tokens | VERIFIED | plans page ; https://support.google.com/gemini/answer/16275805?hl=en | n/a | Keep |
| C44 | Pro $19.99, Ultra from $99.99, AI credits; Enterprise $21 (Business), no term | VERIFIED | plans page (reused /ai-tools/ C10, C82) | n/a | Keep |
| C45 | High-demand note; Keep Activity training quote; human reviewers; temporary chats; auto-delete options | VERIFIED | https://support.google.com/gemini/answer/13594961?hl=en | n/a | Keep |
| C46 | OIDC or SAML 2.0; ISO 42001, BSI C5, FedRAMP High | VERIFIED | Google Cloud docs ; https://workspace.google.com/security/ai-privacy/ | n/a | Keep |
| C47 | "Gemini scores 9.4 on our top 10 AI tools list" (2 places) | OUTDATED (anchor; the 9.4 stays) | ai-tools/draft-7.md (H1 "The 7 best AI tools", Gemini 9.4) | n/a | R6 |
| C48 | "Citations in every answer"; logged-out use; 14-day expiry; incognito 24 hours | VERIFIED | https://www.perplexity.ai/hub/pricing ; .../12637451-where-did-my-threads-go | n/a | Keep |
| C49 | "Good for limited daily usage"; 3 Pro Searches a day, 1 Research a month; Limited uploads; basic models; connectors, model selection and Computer not on Free; basic searches capped | VERIFIED | pricing page ; .../11187416-... | n/a | Keep |
| C50 | Pro $20/$200 ($17 annual), Max $200/$2,000, Enterprise Pro $40, Enterprise Max $325 | VERIFIED | .../12167980-using-the-connector-for-slack ; pricing page | n/a | Keep |
| C51 | AI Data Retention on by default (Free, Pro, Max); Enterprise SSO and no-training quote; SOC 2 Type 2 | VERIFIED | .../11564572-... ; https://www.perplexity.ai/enterprise ; https://www.perplexity.ai/hub/security | n/a | Keep |
| C52 | Cursor card: "Scored 8.5 ... 0.05 behind Gemini for the last place"; "Limited agent requests" | VERIFIED (quote); placement changes | https://cursor.com/pricing | n/a | R1 |
| C53 | Zapier: 100 tasks, two-step Zaps, free Zapier Agents | VERIFIED | Zapier help (URL redirects) | n/a | R7 |
| C54 | Claude: web search and code execution, no Research or Claude Code, no numbers | VERIFIED (reused sibling C12, C16, C74; $17 re-read) | https://claude.com/pricing | n/a | Keep |
| C55 | Microsoft "limited free version" quote; "#1 on our AI tools like ChatGPT list" | VERIFIED | https://www.microsoft.com/en-us/copilot/pricing/individuals ; ai-tools-like-chatgpt/draft-7.md | n/a | Keep |
| C56 | Mistral Vibe "100+ connectors"; ranked on that list | VERIFIED | https://mistral.ai/pricing/ ; draft-7.md (#6) | n/a | Keep |
| C57 | Gemini Notebook, Google AI Studio ("Content used to improve our products"), Claude Code cards | VERIFIED | plans page ; https://aistudio.google.com/docs/pricing ; claude.com/pricing | n/a | Keep |
| C58 | Gemini Code Assist FAQ quote; Gemini CLI; Antigravity | VERIFIED | https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals | n/a | Keep |
| C59 | "business plans with SSO for every tool here except Ollama" | VERIFIED (also after R1: Cursor Teams SSO) | pricing pages | n/a | Keep |
| C60 | How to choose steps 2 to 4 | VERIFIED for the current list | sources above | n/a | R1 edits |
| C61 | FAQ: Copilot vs Cursor (Grok and Composer, "Limited", $10 vs $8) | VERIFIED | Cursor help and pricing ; Copilot docs | n/a | Keep |
| C62 | Published scores, order and selection | CONTRADICTED (arithmetic correct; one input wrong) | recomputation above | n/a | R1 |
| C63 | Hugging Face added as an editorial pick | OPINION (disclosed) | research.md | n/a | Moot after R1 |
| C64 | Score input: Ollama retention (c) credited | OPINION | ollama.com/pricing ; docs.ollama.com/cloud | n/a | Upheld; not rank-relevant |
| C65 | Score input: n8n (e) not credited | OPINION (rule application) | n8n command-line docs | n/a | Upheld under R1 |
| C66 | Score input: Gemini (c) Connected Apps | VERIFIED | Connected Apps table, "Subscriptions ... if any" | n/a | Keep |
| C67 | Score input: Ollama no-account local use | VERIFIED | https://docs.ollama.com/cloud | n/a | Keep |
| C68 | Score input: HF (a) agent mode not credited | VERIFIED | https://huggingface.co/docs/hub/agents | n/a | Keep |
| C69 | Score input: HF (e) "web Hub and `hf` CLI" | CONTRADICTED (rubric wording) | https://huggingface.co/docs/huggingface_hub/guides/cli ; .../agents-cli | n/a | R1 |

## Audit results

- **3 Source quality:** ✓ Vendor docs, pricing, help and trust pages throughout. R5 replaces the two OpenAI pages that return 403 with readable OpenAI primary pages.
- **4 Product claims:** ✗ C37 (Copilot models) and C39 (SSO/SCIM merge). Everything else matches, including every price re-read today.
- **5 Competitor claims:** ✓ Comparisons are factual ("publishes a number" vs "Limited"), and no weaknesses are invented.
- **6 Technical accuracy:** ⚠ MCP, SCIM, SAML/OIDC, pruning, telemetry and the ZeroGPU quotas are correct. C39 needs the R3 fix.
- **7 Outdated information:** ⚠
  - The "top 10" anchors (R6) are outdated.
  - The Gemini Code Assist shutdown is handled well.
  - "Mistral Vibe (formerly Le Chat)" is consistent with the siblings.
- **8 E-E-A-T:** ⚠ 7/10. See the header.
- **9 Search intent:** ✓ A commercial-investigation list of free plans across 5 jobs, with the answer first. It is distinct from both siblings.
- **10 SEO:** ✓
  - H1 and title "The 7 best free AI tools for 2026". SEO title 31 characters. Meta description 153 characters, accurate.
  - The keyword is in the H1, the first sentence and the "How we evaluated" H2.
  - The slug is approved.
  - Two live internal links: /ai-tools/ and /ai-tools-like-chatgpt/ both return 200.
  - All 9 pending slugs exist in queue.md.
- **11 AEO:** ✓ The short answer leads with the #1 pick and two alternatives. There is a comparison table, 4 numbered steps and 5 genuine FAQs.
- **12 GEO:** ⚠ The rubric, weights, tie-break and "not found" rule are published, but the order isn't reproducible until R1.
- **13 Entities:** ✓
  - Excluded-vendor scan: all 305 rows, 940 terms, word-bounded. Hits are only allowed names or generic words:
    - GitHub (all hits are GitHub Copilot, Copilot URLs, or the quoted Copilot setting name)
    - Cursor and LangChain (allowed exceptions; LangChain appears only in n8n URL paths)
    - Microsoft (allowed)
    - generic words ("developer", "integrate")
  - R1 and R2 add Anthropic and OpenAI, which are not listed.
- **14 Fluff:** ✓ 0 forbidden-word hits ("Spaces" is a product name), 0 em or en dashes, 0 exclamation marks.
- **15 Directness:** ⚠ Non-blocking. The average sentence is about 25 words (approximate; lists merge). About 28 sentences run past 40 words, mostly price lists and rubric cells.
- **16 Human writing:** ✓ The entries open with different constructions. There is no forced casualness.
- **17 Repetition:** ⚠ Gemini's /ai-tools/ 9.4 appears twice (R6 removes one).
- **18 Listicle:** ✗ Count 7 and methodology are stated, but the ordering input is inconsistent (R1).
- **19 Introduction:** ✓ The dek is about 60 words. R1 adjusts its job list.
- **20 Conclusion:** ✓ None; the page ends with How to choose, the FAQ and the CTA.
- **21 FAQ:** ⚠ 5 genuine questions. One answer misleads (R4).
- **22 Links:** ⚠ I checked 64 URLs.
  - 54 return 200 with no redirect.
  - 7 redirect (R7, plus the 2 OpenAI help links in R5).
  - help.openai.com ads and Temporary Chat links return 403 (R5).
  - trust.openai.com returns 403 (bot protection, the same on the siblings).
  - thedevedit.com/free-ai-tools/ returns 404 (canonical only; not live yet).
  - Anchors are descriptive.
- **Brief compliance:** ✓
  - Docs-only wording: every "test" hit is a negation or an HTML comment, and there is no /how-we-test/ link.
  - House byline and the exact bio.
  - The trust line links #how-we-evaluated.
  - Screenshot markers are present.
  - At most 7 ranked tools, and Also considered stays at 8 cards after R1.

## Previous instructions check

N/A (cycle 1).

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
