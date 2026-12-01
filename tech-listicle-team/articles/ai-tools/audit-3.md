VERDICT: PASS
CYCLE: 3
E-E-A-T: 8/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 9)
GEMINI LAYER: SKIPPED (HTTP 429 free-tier quota, limit 0, on gemini-3.1-pro, "Please retry in 7h2m". The script exited 1 and wrote no output. No Gemini output was produced or used. Claims file: gemini-claims-3.txt.)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 38 (VERIFIED 35, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 3, MARKETING_CLAIM 0)

Audit date: 2026-11-14. This is the final gate, so this cycle covers every claim that changed in revision 2, every score input that decides a rank position, and every link. I opened the primary sources with WebFetch and with curl (browser user agent), and I recomputed the score sheet with decimal arithmetic. Unchanged claims that audit-2 verified earlier today were not re-opened, except the prices and plan facts listed in the claim table.

**Why PASS.** No claim is contradicted or outdated. The ChatGPT Pro 200 error is gone, and OpenAI's help article (read directly today, "Updated: 11 days ago") still says "Pro 200 is also available for new subscriptions again". Every new revision-2 fact matches its source. The published ranking reproduces exactly from the stated rubric. Two small format-stage edits remain (F1 is a link URL, F2 is a precision fix to wording I wrote in audit-2). Neither changes a score or a rank, and both come with exact text below. The formatter must log both in `format-log.md` under "Claim-bearing changes" so regression mode checks them.

**E-E-A-T notes.** Experience stays at 4 because of the user's docs-only decision (Human input 2). The article discloses that plainly and invents no experience, so it gets no penalty beyond the cap. Trust rises to 9: every claim in the draft is now traceable and verified, the limitations are honest, the affiliate and no-vendor-review disclosures are present, and the order is reproducible. Authoritativeness stays at 7: the sources are primary, but the house byline carries no credentials (Human input 5, accepted). A named author with relevant credentials would be the next gain. The 8/10 is not inflated. It is the score audit-2 projected if R1 to R4 were applied cleanly, and they were.

**Corrections to audit-2 (my errors).**
- My audit-2 recomputation was incomplete. I did not check Cursor's help center, Hugging Face's Inference Providers security page or n8n's privacy docs, and I asked for the Claude Code (d) check without doing it myself. The writer's revision-2 numbers (Cursor 8.4, Hugging Face 8.2, n8n 7.9, Claude Code 7.5) are correct, and audit-2's (8.2, 8.0, 7.7, 7.3) were not.
- The audit-2 R3 replacement text ("with users provisioned from your identity provider through SCIM and optional SAML single sign-on") merges two different account setups from GitHub's page. F2 fixes it. The writer applied my text faithfully.

## Rulings on the three revision-2 judgment calls

**1. Narrow no-training statements credited for Hugging Face and n8n: UPHELD.**
- Hugging Face: https://huggingface.co/docs/inference-providers/security says "Hugging Face does not store any user data for training purposes." The same page says "The Hugging Face Hub, which Inference Providers is a feature of, is SOC2 Type 2 certified", and https://huggingface.co/pricing lists for Team: "All organization members get ZeroGPU and Inference Providers PRO benefits". So the statement covers a feature of the reviewed product that is included in a business plan.
- n8n: https://docs.n8n.io/privacy-and-security (final URL, see F1) says "This data is not used to train the AI services' models" and "Data is only sent to AI services if your workspace has opted in to use the Assistant, which is on by default for n8n Cloud". It also says credentials and "The actual data processed by your workflows" are not sent. The Assistant is n8n's own AI feature. LLM nodes inside workflows run on the customer's own model credentials.
- Why the credits stand: the published rubric deducts only for an element "we did not find on any business plan", and audit-2 accepted a narrow-scope SCIM credit for Gemini on the same basis (C104, R7). Both reviews quote the statement and name its scope ("For its Inference Providers API...", "Workflow context that n8n sends to its AI Assistant..."), so a reader can see exactly what was credited.
- Sensitivity, for the record: withdrawing both credits would give Hugging Face 7.95 → 8.0 (#8, behind GitHub Copilot at 8.1) and n8n 7.70 → 7.7 (still #9). The #7/#8 order depends on this call. F3 (optional) would put the scope rule into the visible rubric.

**2. "100+ catalogue" credited only when the vendor states a count: UPHELD.**
- https://cursor.com/marketplace (re-checked today) shows category sections with "View 10 more", "View 41 more", "View 33 more" and "View 56 more", and states no total. Every (d) credit in the sheet rests on a count the vendor states: Microsoft "over 100 prebuilt connectors", Perplexity "Connect 400+ app connectors", n8n "2,000+ integrations" and Anthropic "over 950 MCP servers". The draft's rubric row now says "a catalogue the vendor says holds 100+ integrations or connectors", so the rule is visible.
- This call does not affect the ranking. Crediting Cursor gives 8.50 → 8.5, and Cursor is #6 either way.
- Related check: Claude Code's (d) credit holds. Anthropic's "over 950 MCP servers in the connectors directory" links to https://claude.ai/directory/connectors. That is the same Anthropic Directory (claude.ai/directory) that https://code.claude.com/docs/en/mcp says you can add "any remote server listed there with `claude mcp add`" from.

**3. New links not checked for redirects: CHECKED, one fix needed.**
- I ran curl (browser user agent) on all 62 unique external URLs in draft.md, both the first hop and with `-L`.
  - 59 return 200 with no redirect, including all 6 audit-2 R6 replacements and all 9 links new in revision 2 except n8n's.
  - `https://docs.n8n.io/privacy-and-security/privacy/` takes 2 hops (302 → `/privacy-and-security/privacy`, then 307 → `/privacy-and-security`) and ends at 200. The final page has the title "Privacy | Privacy and security | n8n Docs", the canonical `https://docs.n8n.io/privacy-and-security`, and the quoted sentence. Fix: F1.
  - `https://trust.openai.com/` returns 403 to curl. This is unchanged since audit-1, and the page loaded through WebFetch in cycle 1. It is bot-protected, not broken.
  - `https://www.perplexity.ai/hub/pricing` and `/hub/security` returned 403 on the first pass and 200 on 2 retries. That is intermittent bot protection, not a broken link.

## Additional score check: GitHub Copilot compliance (decides #7/#8)

Copilot's compliance element stays "not found" under the literal rubric ("a compliance certification or attestation stated on the vendor's trust, security or data-protection page"):
- https://copilot.github.trust.page/ still renders only "github.com Trust Center", in both curl and WebFetch.
- https://github.com/trust-center names no certification.
- GitHub's enterprise compliance-reports docs page lists SOC 1 Type 2, SOC 2 Type 2, ISO/IEC 27001:2022 and CSA STAR Level 2, but never mentions Copilot.

GitHub changelog posts from 2024 say Copilot Business and Enterprise entered GitHub's SOC 2 and ISO 27001 scope. Those are changelog posts, not trust or security pages, they are two years old, and non-Copilot GitHub pages can't be cited (Human input 4). No other tool got a compliance credit from a changelog or blog, so the treatment is consistent. Sensitivity: crediting it would give Copilot 8.30 → 8.3, at #7 ahead of Hugging Face (8.2), with Cursor still #6 (8.4) and "highest-scoring coding tool" still true. At the next price refresh, re-check the Copilot trust center and re-score if it lists a certification.

## Recomputed scores and ranking (confirmed)

| # | Tool | Breadth | Free/entry | Pricing | Integrations | Admin | Unrounded | Score |
|---|---|---|---|---|---|---|---|---|
| 1 | ChatGPT | 10 | 10 | 8 | 9 | 10 | 9.55 | 9.6 |
| 2 | Claude | 10 | 8 | 9 | 10 | 10 | 9.45 | 9.5 |
| 3 | Gemini | 10 | 10 | 7 | 9 | 10 | 9.40 | 9.4 |
| 4 | Perplexity | 9 | 8 | 9 | 10 | 10 | 9.15 | 9.2 |
| 5 | Microsoft 365 Copilot | 10 | 6 | 8 | 10 | 9 | 8.70 | 8.7 |
| 6 | Cursor | 6 | 10 | 8 | 9 | 10 | 8.35 | 8.4 |
| 7 | Hugging Face | 6 | 10 | 9 | 8 | 9 | 8.15 | 8.2 |
| 8 | GitHub Copilot | 6 | 10 | 9 | 9 | 8 | 8.10 | 8.1 |
| 9 | n8n | 6 | 8 | 8 | 10 | 9 | 7.90 | 7.9 |
| 10 | Claude Code | 6 | 4 | 9 | 10 | 10 | 7.45 | 7.5 |
| AC | Notion AI | 7 | 6 | 7 | 9 | 10 | 7.70 | 7.7 |
| AC | Replit | 6 | 8 | 7 | 8 | 8 | 7.25 | 7.3 |

Weights 0.30/0.20/0.15/0.15/0.20, half-up rounding with Python `Decimal`. No two of the 10 share a one-decimal score. The draft's table, rank labels, review order, headers, quick picks, FAQ pair (9.6 vs 9.5), methodology sentence and also-considered scores all match this sheet. Notion AI (7.7) falls between n8n and Claude Code. The draft says plainly that it was left out because it was not on the keyword-research shortlist, which is the stated selection rule. I re-checked Notion's pricing-clarity (d) deduction today: the Business card shows "$20 per member / month" under a "Pay monthly / Pay yearly" toggle without saying which period the $20 is for. The deduction and the 7.7 stand.

## Blocking issues

None.

## Revision instructions

None for the writer. No further revision cycle is needed.

**Format-stage edits (required, exact text, log both as claim-bearing changes in format-log.md for regression mode):**

**F1 (link).** n8n trailing paragraph: change the URL of the "n8n's privacy docs" link from `https://docs.n8n.io/privacy-and-security/privacy/` to `https://docs.n8n.io/privacy-and-security`. Keep the anchor text. The final URL returns 200, is its own canonical, and contains "This data is not used to train the AI services' models." (curl and WebFetch, 2026-11-14.)

**F2 (precision, my audit-2 wording).** GitHub Copilot trailing paragraph. Replace:
"Copilot Business can be managed through an enterprise account, with users provisioned from your identity provider through SCIM and optional SAML single sign-on ([GitHub Copilot docs](https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business)), and admins can review events in the [audit log](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs), which keeps the last 180 days."
with:
"Copilot Business can be managed through an enterprise account: with managed users, you provision accounts from your identity provider through SCIM and people sign in with single sign-on; with personal accounts, SAML single sign-on is optional ([GitHub Copilot docs](https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business)). Admins can review events in the [audit log](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs), which keeps the last 180 days."
Source: the page's "Enterprise Managed Users" section says "You'll add users to the enterprise by provisioning managed user accounts from an identity provider (IdP) using SCIM" and "they can use single sign-on to authenticate to their GitHub account". Its "Personal accounts" section says "Optionally, you can configure SAML single sign-on (SSO)". The current sentence makes SSO sound optional in the SCIM setup, which it is not. No score change: SSO and SCIM are both documented.

**F3 (optional, recommended).** "How we evaluated" table, Admin and data controls row: after "no training on business data by default", add "(a vendor statement that business data its AI features handle is not used for training)". This puts the scope rule behind the Hugging Face and n8n credits (Ruling 1) into the visible rubric, the same way audit-2 R7 defined SCIM. If applied, log it as claim-bearing. No score change.

**Formatter flags (carried from audit-2 R9, still open by design):**
- Remove the three `[STRUCTURE NOTE: ...]` lines at build.
- The sidebar "ON THIS PAGE" must read "How we evaluated", and the `<a id="how-we-evaluated">` anchor must stay.
- Each review's trailing paragraph goes in the "Show more" area.
- "JUMP TO TOOL" order: ChatGPT, Claude, Gemini, Perplexity, Microsoft 365 Copilot, Cursor, Hugging Face, GitHub Copilot, n8n, Claude Code.
- Recount `word_count`. The writer estimated 4,270 without a counting tool.
- Keep the `[LINK PENDING]` and screenshot markers until those pages and images exist.
- When the page is built, update the content.js ratings to these scores (Human input 4).

## Needs human input

1. **Homepage screenshots for all 10 tools** with real capture dates (markers in the draft). Non-blocking. They would add some Experience signal.
2. **Submit page URL** for the CTA (`[LINK PENDING: submit page, URL not set]`). Non-blocking.
3. **Optional:** a named author with relevant credentials could later replace the house byline and raise Authoritativeness. Not required for this pass.

## Claim table

Gemini was skipped, so the Gemini column reads "n/a". IDs C1 to C105 follow audits 1 and 2, and new IDs start at C106. "research Cnnn" refers to research.md's claim table. Audit-2 verified the claims not listed here earlier on 2026-11-14, and their text is unchanged in revision 2 (checked with `diff draft-v2.md draft.md`).

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C1a | "$0 (Free), $8/mo (Go), $20/mo (Plus) and from $100/mo (Pro, with $100, $200 and $500 tiers)" | VERIFIED | https://learn.chatgpt.com/docs/pricing ; https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers (read directly 2026-11-14: "Pro 200 is also available for new subscriptions again"; "The monthly price remains $200") | n/a | Keep. Pause sentence removed (audit-2 R1) |
| C10 | Google AI Plus $4.99, AI Pro $19.99, AI Ultra from $99.99; Gemini Enterprise $21 (Business, up to 300 seats) / $30 | VERIFIED | https://gemini.google/us/subscriptions/?hl=en | n/a | Keep |
| C18 | Claude Free, Pro $17/$20, Max $100, Ultra $200, Team Standard $20/$25, Premium $100/$125, Enterprise $20 annual plus usage, 20-seat minimum | VERIFIED | https://claude.com/pricing | n/a | Keep |
| C37 | Cursor Free, Plus $8, Premium $30, Super $100, Ultra $200, Teams from $30, Enterprise custom; "The pricing page shows no annual prices" | VERIFIED | https://cursor.com/pricing | n/a | Keep |
| C38 | "The $8 Plus plan is limited to Grok models" | VERIFIED | same ("Only Grok models are available on this plan") | n/a | Keep |
| C56 | n8n Starter €20, Pro €50, Business €667 (self-hosted only), annual; Enterprise contact sales | VERIFIED | https://n8n.io/pricing/ | n/a | Keep |
| C92 | Copilot audit log "keeps the last 180 days" | VERIFIED | https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs (200, no redirect) | n/a | Keep |
| C106 | Claude "now lists over 950 MCP servers in the connectors directory" (July 28, 2026) | VERIFIED | https://claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude (links to claude.ai/directory/connectors) | n/a | Keep |
| C107 | "On Free, Pro, Max and Ultra, model training is listed as 'Opt-out'" | VERIFIED | https://claude.com/pricing (Free, Pro, Max, Ultra "Opt-out"; Team "No model training on your content by default") | n/a | Keep |
| C108 | Google "says you can extend usage limits by purchasing AI credits" | VERIFIED | https://gemini.google/us/subscriptions/?hl=en ("You can extend your limits by purchasing AI credits.") | n/a | Keep |
| C109 | "Gemini Enterprise can also reach other data sources through a custom MCP server" | VERIFIED | https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server ("how to connect your data sources using a custom Model Context Protocol (MCP) server") | n/a | Keep |
| C110 | "you can add custom remote connectors through MCP; in an organization, an admin has to allow it first" | VERIFIED | https://www.perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors ("an administrator must turn on Allow members to add custom connectors"; "This is disabled by default") | n/a | Keep |
| C111 | "When included usage runs out, Cursor offers top-offs, and third-party models are billed separately by usage" | VERIFIED | https://cursor.com/pricing ("you can keep going with top-offs"; "3rd party models are available in Cursor, billed separately by usage") | n/a | Keep |
| C112 | Privacy Mode "is enabled by default for all team members" and on by default for Enterprise; "your code is never used for training"; individuals can turn it on in settings | VERIFIED | https://cursor.com/help/security-and-privacy/privacy | n/a | Keep |
| C113 | "SCIM seat management and audit logs are Enterprise-only; Teams gets SSO and custom chat data retention" | VERIFIED | https://cursor.com/pricing (Teams "SAML/OIDC SSO", "Custom Chat data retention"; Enterprise "SCIM seat management", "Audit logs and service accounts") | n/a | Keep |
| C114 | "For its Inference Providers API, Hugging Face states that it 'does not store any user data for training purposes.'" | VERIFIED | https://huggingface.co/docs/inference-providers/security | n/a | Keep |
| C115 | Pricing page lists SSO (SAML and OIDC), audit logs and storage regions on Team, SCIM on Enterprise; "We found no customer retention control in the pages we read" | VERIFIED | https://huggingface.co/pricing (no retention statement); inference-providers/security (30-day debugging logs, not a customer control) | n/a | Keep |
| C116 | Custom agents, "specialized versions of the Copilot agent that you tailor to particular tasks and workflows" | VERIFIED | https://docs.github.com/en/copilot/concepts/customizations/custom-agents | n/a | Keep |
| C117 | "Copilot Business can be managed through an enterprise account, with users provisioned from your identity provider through SCIM and optional SAML single sign-on" | VERIFIED (wording merges two setups) | https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business (SCIM under "Enterprise Managed Users"; optional SAML SSO under "Personal accounts") | n/a | F2 |
| C118 | "We found no customer retention control in the Copilot pages we read, and the Copilot trust center did not load for review" | VERIFIED | https://copilot.github.trust.page/ (renders only "github.com Trust Center", curl and WebFetch) | n/a | Keep |
| C119 | n8n: "overage charges may apply above the execution quota (capped on Starter and Pro)" | VERIFIED | https://n8n.io/pricing/ ("Overage fees": Starter "Capped", Pro "Capped", Enterprise "Custom"; "overage charges may apply if you do not upgrade to the next usage tier") | n/a | Keep |
| C120 | "Workflow context that n8n sends to its AI Assistant 'is not used to train the AI services' models'" | VERIFIED | https://docs.n8n.io/privacy-and-security (final URL; linked URL redirects twice) | n/a | F1 |
| C121 | Claude Code's MCP docs "say you can add any remote server listed in the Anthropic Directory with `claude mcp add`" | VERIFIED | https://code.claude.com/docs/en/mcp | n/a | Keep |
| C122 | "with Gemini, it is one of two tools here with full marks for breadth, free access and admin controls, and it loses fewer points than Gemini on pricing clarity (8 vs 7)" | VERIFIED | Recomputed sheet: only ChatGPT and Gemini are 10/10/10 on those three criteria; pricing 8 vs 7 | n/a | Keep |
| C123 | Published scores and order for the 10 tools | VERIFIED | Recomputed sheet above | n/a | Keep |
| C124 | Cursor "is the highest-scoring coding tool on this list" | VERIFIED | 8.4 vs GitHub Copilot 8.1 and Claude Code 7.5 | n/a | Keep |
| C125 | "the three coding tools, n8n and Hugging Face each cover one job on our count and take places 6 to 10" | VERIFIED | Ranks 6 to 10: Cursor, Hugging Face, GitHub Copilot, n8n, Claude Code | n/a | Keep |
| C126 | Claude Code "scores lowest here ... on admin and data controls it matches Claude" | VERIFIED | 7.5 (lowest of 10); admin 10 and 10 | n/a | Keep |
| C127 | Hugging Face: "which is why its admin-and-data score is 9" | VERIFIED | Admin checklist: retention not found → 9 | n/a | Keep |
| C128 | FAQ: "On our rubric they are close (9.6 vs 9.5), and both cover five of our six jobs" | VERIFIED | Sheet; breadth checklist (5 jobs each) | n/a | Keep |
| C129 | FAQ: "Among the general assistants, ChatGPT and Gemini are the two that score 10 on our free-and-entry criterion" | VERIFIED | Claude 8, Perplexity 8, Microsoft 365 Copilot 6 | n/a | Keep |
| C130 | "Notion AI scored 7.7"; Replit "scored 7.3" | VERIFIED | Sheet; Notion Business card "$20 per member / month" with no stated billing period (deduction holds) | n/a | Keep |
| C131 | Score input: Cursor "no training by default" credited (research C137) | VERIFIED | https://cursor.com/help/security-and-privacy/privacy (Teams and Enterprise default on) | n/a | Keep |
| C132 | Score input: Claude Code integrations (d) credited (research C133, C134) | VERIFIED | Directory link target claude.ai/directory/connectors = Anthropic Directory in Claude Code docs | n/a | Keep |
| C133 | Score input: GitHub Copilot compliance "not found" (research C126, C153) | VERIFIED (literal rubric) | copilot.github.trust.page (shell only); github.com/trust-center and GitHub's compliance-reports docs page name no Copilot certification | n/a | Keep. Re-check at next refresh |
| C134 | Score input: Hugging Face "no training" credited from Inference Providers statement (research C144) | OPINION (scope judgment) | Inference Providers security page; pricing page Team "Inference Providers PRO benefits" | n/a | Upheld (Ruling 1); F3 optional |
| C135 | Score input: n8n "no training" credited from AI Assistant statement (research C140) | OPINION (scope judgment) | https://docs.n8n.io/privacy-and-security | n/a | Upheld (Ruling 1); F3 optional |
| C136 | Score input: Cursor integrations (d) not credited, vendor-stated-count rule (research C138) | OPINION (rule choice) | https://cursor.com/marketplace (no total stated) | n/a | Upheld (Ruling 2); not rank-relevant |

## Audit results

- 3 Source quality: ✓ Primary sources throughout: vendor docs, pricing, help-center, trust and security pages. The only independent source (the-decoder, research C130) corroborates a fact and is not linked. No listicles, affiliates or aggregators are used as evidence.
- 4 Product claims: ✓ All revision-2 product facts verified (C106 to C121). One sentence merges two GitHub account setups (C117, F2). Its elements are true and no score is affected.
- 5 Competitor claims: ✓ Factual, sourced and scoped comparisons. No superlatives beyond the rubric. "Lowest paid entry", "cheapest paid plan among the three coding tools" and "lowest published business seat price among the coding tools" all check out against the listed prices.
- 6 Technical accuracy: ⚠ MCP, SCIM, SAML/OIDC, Graph grounding, EDP, the EU Data Boundary exclusions, Privacy Mode, Claude Code hooks and `CLAUDE.md`, and the Code node are all described correctly. Minor: the Copilot SSO/SCIM sentence (F2).
- 7 Outdated information: ✓ The Pro 200 pause sentence is gone, and the help article still says Pro 200 is open to new subscriptions. Prices re-read today for ChatGPT, Claude, Gemini, Cursor and n8n match the draft. Renames (Microsoft Copilot app, Gemini Notebook) and the custom GPT retirement are current.
- 8 E-E-A-T: ✓ 8/10. See the header notes.
- 9 Search intent: ✓ Commercial investigation for work tools. The dek states the scope (writing, research, coding, automation and model hosting; no image, video or voice tools). The answer comes first, then a ranked table with prices and a best-for line for each tool.
- 10 SEO: ✓ H1 "The 10 best AI tools for 2026" and SEO title "Best AI tools | TheDevEdit" (26 characters) follow page-structures.md. The meta description is 156 characters, accurate, and now lists Claude before Gemini to match the ranking. Slug `/ai-tools/` is correct. "top 10 AI tools" appears in the first sentence. The H2 wording is fixed by page-structures.md, so no H2 carries the keyword, which is acceptable under "where natural". Internal links are `[LINK PENDING]` per Human input 4.
- 11 AEO: ✓ The direct answer is in the first 46 words. Comparison table, 4 numbered question steps, and 5 genuine FAQs with 2 to 4 sentences each.
- 12 GEO: ✓ Entity-named, dated, standalone facts. The methodology states the selection rule, rubric, weights, tie-break and N/A rule, and the order reproduces exactly (recomputed). The deductions are visible in the text (Gemini AI credits, Cursor top-offs, n8n overages).
- 13 Entities: ✓ Official names and capitalization. GitHub appears only as "GitHub Copilot" and in the quoted Copilot data statement. No other GitHub product is named, and F2 names none.
- 14 Fluff: ✓ Forbidden-word regex scan (content.md section 5 list): 0 hits. Em dashes: 0.
- 15 Directness: ⚠ Non-blocking. How to choose step 4 is still 64 words in its first sentence. page-structures.md 1.8 limits each step to 2 sentences, and the writer kept that limit. The short answer's first sentence is now 46 words.
- 16 Human writing: ✓ Varied structure, no forced casualness, and scores labelled as editorial scores from documentation review.
- 17 Repetition: ✓ Each review carries distinct facts. The new revision-2 sentences add information rather than repeat the summaries.
- 18 Listicle: ✓ The count matches the title (10). Methodology, selection rule and inclusion criteria are stated. The order is reproducible. Each entry has a distinct reason for inclusion. There is no own-product bias, and the vendor-review status is disclosed.
- 19 Introduction: ✓ A 2-sentence dek (50 words) states the method, scope and sourcing. The byline counts "10 tools reviewed · prices checked Nov 14, 2026".
- 20 Conclusion: ✓ None. How to choose and the FAQ end the page.
- 21 FAQ: ✓ 5 genuine questions, each answered in 2 to 4 sentences. The score pair is updated to 9.6 vs 9.5.
- 22 Links: ⚠ 62 unique external URLs checked with curl. 59 return 200 directly. One redirects twice (F1). trust.openai.com returns 403 to curl (bot protection, known since audit-1). Perplexity's pricing and security pages returned 403 once, then 200 on retry. No broken links. Anchors are descriptive.
- Excluded vendors: ✓ A scripted, case-insensitive, word-bounded scan of all 305 rows (627 terms: names, parenthetical products, parents, domains) against draft.md found only Microsoft (allowed), Cursor and cursor.com (allowed exception), and GitHub and github.com. All 32 "GitHub" hits are "GitHub Copilot" or the quoted Copilot data statement. All 12 github.com URLs are `github.com/features/copilot/plans` or `docs.github.com/en/copilot/...` (allowed, Human input 4).
- No hands-on wording: ✓ Every hit for test/tested/benchmark/hands-on is a negation, a `[STRUCTURE NOTE]`, or "We found no ... in the pages we read" (a documentation finding, not a test claim). There is no /how-we-test/ link.
- Page structure (page-structures.md section 1, as modified by brief Human input 2 and 5): ✓
  - 1.1: eyebrow and UPDATED date, H1, 2-sentence dek, house byline with "10 tools reviewed · prices checked", and a trust line linking #how-we-evaluated.
  - 1.2: a 3-sentence paragraph (the #1 pick, then "Pick X if" twice) and 3 quick-pick cards of 10, 11 and 11 words, with Visit and Read review (pending).
  - 1.3: replaced as directed: H2 claim, sources reviewed and date, weighted rubric, no terminal block.
  - 1.4: H2, filters, sort, compare note, all 7 columns, BEST FOR 2 to 4 words in every row, price note and empty state.
  - 1.5: omitted (optional).
  - 1.6: all 10 blocks in rank order, each with rank, initials, H2, best-for tag, 2-sentence summary, score, Visit button, screenshot marker, a one-sentence WHO IT'S FOR, STANDOUT, PRICING, 2-sentence LIMITATIONS and a trailing detail paragraph. No test strip.
  - 1.7: adapted heading, 8 one-line cards.
  - 1.8: H2 and 4 question steps of 2 sentences each.
  - 1.9: H2 and 5 questions in the reference pattern.
  - 1.10: house author box per Human input 5, and a submit CTA with "same rubric" and a pending link.
  - 1.11: formatter items, flagged above.
- Rubric arithmetic: ✓ All 12 weighted sums and half-up roundings are correct, and every input I re-checked matches its source.

## Previous instructions check

| Audit-2 instruction | Status | Note |
|---|---|---|
| R1 ChatGPT Pro pause | fixed | Sentence and link deleted. research.md C03a rewritten with both quotes, gap 2 closed, SERP note marked stale. Pro 200 confirmed open again today |
| R2(a) seven element changes plus Copilot SSO/SCIM | fixed | All eight applied with claim IDs, URLs, quotes and dates. Each verified this cycle |
| R2(b) re-check every tool | fixed (exceeded) | All 10 tools plus Notion and Replit. The writer found four elements my recomputation missed (Cursor, Hugging Face and n8n admin; Claude Code (d)), all verified. ChatGPT (d) and Hugging Face (a) are recorded as not found, with the pages searched |
| R2(c) recompute, re-rank, propagate | fixed | Order and scores reproduce exactly. Every dependent sentence I listed was updated or re-confirmed. The Hugging Face sentence correctly reads "is 9" |
| R2(d) visible deductions | fixed | Gemini AI credits, Cursor top-offs and usage billing, and n8n overages are all in the PRICING fields |
| R3 Copilot trailing paragraph | fixed (wording refined by F2) | Applied as instructed. My replacement text merged two account setups, which F2 corrects |
| R4 ChatGPT "because" sentence | fixed | The new sentence states the actual differentiator (pricing clarity 8 vs 7) and is accurate |
| R5 Claude Ultra opt-out | fixed | "Free, Pro, Max and Ultra", verified on claude.com/pricing |
| R6 redirecting URLs | fixed | All six replaced, and all return 200 with no redirect. The Pro link was removed with R1 |
| R7 SCIM definition | fixed | The rubric row reads "SCIM (documented for syncing users or groups from an identity provider)" |
| R8 BEST FOR length | fixed | "Coding in existing editors" (4 words) |
| R9 formatter flags | flagged (by design) | Carried above for the formatter |
| Check 15 long sentences (non-blocking) | partly (justified) | Short answer sentence 1 is shortened to 46 words. Step 4 is limited by the 2-sentence structure rule |

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
