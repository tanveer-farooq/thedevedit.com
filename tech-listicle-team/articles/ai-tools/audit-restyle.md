VERDICT: REVISE
CYCLE: restyle
E-E-A-T: 8/10 (Experience 4, Expertise 8, Authoritativeness 7, Trust 8 now, 9 once R1 and R2 are applied)
GEMINI LAYER: SKIPPED (quota 0, lead instruction; no Gemini call was made and no Gemini output was used)
CRAWLER CHECK: NOT RUN (delta audit of an unpublished restyle: the live URL still serves the pre-restyle build, and the page is noindex by user rule. Run it after publishing.)
CLAIMS AUDITED: 126 (VERIFIED 117, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 1, OPINION 7, MARKETING_CLAIM 0)

Audit date 2026-11-15. Scope: every new or changed line in diff-restyle.txt (dek, short answer, quick pick, table note, all 7 reviews, FAQ 4 and 5), checked against the page cache. One page was re-fetched live (Perplexity Computer, for the contradicted claim). Unchanged lines that audit-3 or audit-7 verified within 7 days keep their status.

## Blocking issues

1. **Perplexity, CONS bullet 3:** "Computer is available on paid plans only, not Free." CONTRADICTED. The cited page says: "Computer is available on paid plans, with no setup or installation needed. Some free accounts also include a limited number of free Computer turns so you can try it." I confirmed this live on 2026-11-15. https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer. The fix is R1.
2. **Cursor, STANDOUT FEATURES, Plan Mode:** the quoted text "waits for approval before coding" is not on the quickstart page. The page says: "Instead of writing code right away, Cursor will: … Create a detailed implementation plan / Wait for your approval before building". The meaning matches, but a quote has to be verbatim. https://cursor.com/docs/get-started/quickstart. The fix is R2.

## Revision instructions

Apply each find → replace exactly, in final.md and in draft.md.

**R1 [claim] Perplexity CONS bullet 3**
- Find: `  - [Computer is available on paid plans](https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer) only, not Free.`
- Replace: `  - [Computer is a paid-plan feature](https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer); some free accounts get limited trial turns.`
- 12 words. Source: the quote in blocking issue 1.
- Also update research.md C64 with the free-turns sentence.

**R2 [claim] Cursor STANDOUT, Plan Mode**
- Find: `drafts a plan and "waits for approval before coding".`
- Replace: `drafts a plan and waits for your approval before building.`
- 19 words with the label. Source: the quickstart step 5 list.
- Also set research.md C113's quote to "Wait for your approval before building".

**R3 [claim] Claude PROS bullet 2.** HIPAA-ready is Enterprise-only, and the bullet gives no plan.
- Find: `  - It offers a ["HIPAA-ready configuration (BAA available)"]`
- Replace: `  - Enterprise offers a ["HIPAA-ready configuration (BAA available)"]`
- Leave the link unchanged. 6 words.
- Source: the https://claude.com/pricing comparison table. The "HIPAA-ready offering" row reads No on Free, Pro, Max and Ultra, and No on Team / Yes / Yes on the Team / Enterprise columns. The Enterprise card lists "HIPAA-ready offering available".

**R4 [claim] Gemini STANDOUT, Admin logs.** Google offers three fixed options, not a range. The pre-restyle text had them right.
- Find: `after 90 to 1,080 days.`
- Replace: `after 90, 540 or 1,080 days.`
- 20 words with the label, which is the cap.
- Source: https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-gemini-in-workspace-conversation-history-settings ("Delete after 90 days", "Delete after 540 days", "Delete after 1080 days").

**R5 [claim] Cursor CONS bullet 3.** "beyond top-offs" doesn't match the page. Top-offs extend the plan's own usage pool. Third-party models are a separate charge.
- Find: `  - Third-party models are ["billed separately by usage"](https://cursor.com/pricing), beyond top-offs.`
- Replace: `  - Third-party models are ["billed separately by usage"](https://cursor.com/pricing) at API list price.`
- 11 words.
- Source: https://cursor.com/pricing FAQ ("Third-party models remain available in Cursor at API list price.").

**R6 [copy] Claude WHY WE PICKED IT.** The restyle dropped the date on a "now lists" count. The pre-restyle text dated it (July 28, 2026).
- Find: `which [Anthropic says](https://claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude) "now lists over 950 MCP servers"`
- Replace: `which [Anthropic said in July 2026](https://claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude) "now lists over 950 MCP servers"`
- Brings the field to 37 words, under the 70-word cap.

## Needs human input

None that blocks the verdict. Lead decisions, outside the writer's text:
- **Read time.** The byline says "17 min read", but the rendered page is about 2,800 words, roughly 12 to 13 minutes (research gap 16a). Either compute the read time from the rendered text or set it to 13 min.
- **Missing images.** images.json has no ChatGPT or Claude entry. Section 1.6 requires an image for every tool, and 7 screenshot `[NEEDS HUMAN INPUT]` placeholders are still in final.md.
- **Frontmatter.** `audit:` still points to audit-7.md. Change it to audit-restyle.md once this passes.

## Claim table

Counts: 126 claims in new or changed lines. 117 VERIFIED, 7 OPINION (the WHO IT'S FOR lines for ChatGPT, Perplexity, Microsoft, Cursor and Hugging Face; "three separate offers"; "Non-developers will get more…"), 1 CONTRADICTED, 1 UNVERIFIABLE. Rows below are only claims that are not VERIFIED, or VERIFIED claims whose wording needs a fix.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| X1 | "Computer is available on paid plans only, not Free" | CONTRADICTED | perplexity.ai/help-center/…/13837784-what-is-computer | skipped | R1 |
| X2 | Plan Mode "waits for approval before coding" | UNVERIFIABLE (quote not on page; meaning matches) | cursor.com/docs/get-started/quickstart | skipped | R2 |
| X3 | Claude "offers a HIPAA-ready configuration" | VERIFIED, plan scope missing | claude.com/pricing; privacy.claude.com/…/10015870 | skipped | R3 |
| X4 | Gemini auto-delete "after 90 to 1,080 days" | VERIFIED, overbroad (3 fixed options) | knowledge.workspace.google.com/…/conversation-history-settings | skipped | R4 |
| X5 | Cursor third-party models "billed separately by usage, beyond top-offs" | VERIFIED quote, wrong gloss | cursor.com/pricing | skipped | R5 |
| X6 | "now lists over 950 MCP servers" (undated) | VERIFIED (July 28, 2026 article) | claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude | skipped | R6 |

**Source-check rows checked by hand** (only the ones the new lines rely on):
- **C01:** on the page; the inner quote marks are absent there.
- **C10a:** the US plans page lists "Gemini Notebook Research and writing assistant" under the $0 tier.
- **C12c:** on the page ("ISO 42001, BSI C5 and FedRAMP High").
- **C20:** "$17 Per month with annual subscription discount … $20 if billed monthly".
- **C61:** the page has "Enterprise Pro : $40/month or $400/year per seat"; only the spacing differs.
- **C133:** verbatim in the cache; the checker missed it.
- **C152, C156:** "library of connectors" and the Microsoft 365/HubSpot/Jira quote are on the plans page, and the connector names are on the connectors page. The draft cites each from the right page.
- **C113:** see R2.

C05, C06, C07, C43, C65, C81, C100, C101, C120, C125, C126, C134, C138, C139 and C153 are not used by any new or changed line. They are either absent from the draft or sit in unchanged or non-rendering sections, and they keep their audit-3/audit-7 status. trust.openai.com still returns 403 to bots, as it has since audit-1.

## Audit results

- 3 Sources: ✓ every new line cites the vendor's own docs, pricing, help or trust page. The lead's swap to the final Gemini connectors URL is in place (line 200).
- 4 Product claims: ⚠ R1 (contradicted), R3 (scope), R4 (range).
- 5 Competitor claims: ✓ the Plus vs Copilot Pro $10 and Claude Pro $17 comparison is verified (github.com/features/copilot/plans, claude.com/pricing).
- 6 Technical: ⚠ R5 gloss. MCP, SCIM, OIDC/SAML and federated-connector wording is accurate.
- 7 Outdated: ⚠ R6 (undated "now" count). Every price matches the cache from Nov 14 and 15.
- 8 E-E-A-T: ✓ 8/10. The page stays docs-based with no experience claims.
- 9 Intent: ✓ the short answer names #1 and the "Pick X if" alternatives inside the caps.
- 10 SEO: ✓ the build sets the keyword-led H2s ("The 7 best AI tools, reviewed", "FAQs about AI tools"; build-tools-page.mjs lines 92 and 93).
- 11 AEO: ✓ every card lead is a direct definition.
- 12 GEO: ⚠ R6.
- 13 Entities: ✓ "Microsoft Teams" matches the "Teams" tile and "ChatGPT in Slack and Teams". The Copilot app rename is quoted verbatim.
- 14 to 17 Fluff, directness, human writing, repetition: ✓. Claude's "full integration marks" echoes its lead, which is minor and needs no fix.
- 18 Listicle and structure: ✓ 7 tools, the 1.6 field order, and score breakdowns that match page-content.mjs. I re-did the weighted totals: 9.55, 9.45, 9.40, 9.15, 8.70, 8.35 and 8.15, which round to the same ranks.
- 19 to 21 Intro, conclusion, FAQ: ✓ FAQ 4's cut leaves its meaning intact; R2 now carries the approval point. FAQ 5's merge is accurate: ChatGPT Business and Claude Team Standard are both $20 billed annually.
- 22 Links: ✓ no new broken links. trust.openai.com still returns 403 to bots, a known issue.

**Integrations and excluded vendors:**
- I found all 47 names in the cited vendor docs.
- None of them matches excluded-vendors.md, by name or by parent. Atlassian, Microsoft, Google and AWS are allowed.
- The excluded names that do appear on those source pages are left out, as logged: GitHub, Adobe Acrobat, JetBrains, Snowflake, Databricks and Oracle.
- No exception was needed.

**Cut facts:**
- **EU Data Boundary caveat:** dropping it does not mislead. No rendered line mentions EU Data Boundary, residency, in-country processing, HIPAA, web grounding or model choice for Copilot. The policy claims that remain (short answer, quick pick, EDP standout, the labels/retention/audit standout) match the EDP page: "Your access controls and policies apply to Copilot… inherits your sensitivity labels, applies your retention policies, supports audit". The caveat only covered Bing web queries and Anthropic models, and the page claims neither. If a future edit adds residency, HIPAA or model choice for Copilot, the caveat has to come back.
- **Other cuts:** none mislead.
  - "Pro from $100" and "Gemini Enterprise starts at $21" keep the "from" and "starts at".
  - The $21 list price shown for Copilot is the higher figure, so it is conservative.
  - No rendered line claims Copilot Code.
  - The Cursor pricing line omits Super and Ultra but states the entry pricing correctly.

**House rules:** ✓ 7 tools, "reviewed" or "not hands-on tests" only, the house byline, and no em dashes (0 found).

## Previous instructions check

audit-7 R1 to R4 are all still in final.md: the How we evaluated H2, the Cursor price comparison (now in WHY), the GitHub Copilot card reason and How to choose step 2. None regressed.

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL serves this restyle yet)
