VERDICT: REVISE
CYCLE: 2
E-E-A-T: 7/10 (Experience 4, Expertise 8, Authoritativeness 9, Trust 7). 8/10 once R1 to R4 are applied.
GEMINI LAYER: SKIPPED (quota 0; lead instruction. No Gemini call was made and no Gemini output is used)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 28 new or changed (VERIFIED 25, NEEDS_SOURCE 0, OUTDATED 1, CONTRADICTED 2, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Audit date: 2026-11-14. Method:
- I curled all 52 unique URLs in draft.md. All return 200 with 0 redirects, including every new one: AG100 to AG102, AG105 to AG107, AG109, /free-ai-tools/, and the two R12 replacements.
- I matched new quotes against curl text, and re-read the human-facing zapier.com/pricing page.
- Cycle-1 rows were reused without refetching.
- Word count: my script uses the formatter method. It reproduces 5,113 (draft-v1), 4,598 and 4,560 (/free-ai-tools/) and 4,388 (/ai-tools-like-chatgpt/ final). On draft.md it gives **5,469**, and 5,469 ÷ 225 = 24.3, so `24 min read` is correct.
- Scores were recomputed with Decimal arithmetic and half-up rounding: 9.70, 9.55, 9.55, 9.30, 8.30, 8.25, 7.75 → 9.7 / 9.6 / 9.6 / 9.3 / 8.3 / 8.3 / 7.8, and Lindy 7.40 → 7.4.
  - The header lines, table, SCORE BREAKDOWN lines, ties text and `jump_to_tool` all agree.
  - The ChatGPT lead ("only one here with full marks for agent jobs, oversight, free access and admin controls") is correct: no other tool has 10 on all four.
- Per the lead, the build was not rerun.
- The new review layout (page-structures 0 and 1.6, brief rule 10) is handled only in R5. The verdict is based on content.

## Blocking issues

1. **Manus: "is separating from Meta" is outdated** (D18). Manus's review, last paragraph, says: "Manus is separating from Meta… said it "will soon return to operating as an independent company"".
   - Manus published "Manus Resumes Independent Operations" on September 1, 2026: "Manus has formally resumed independent operations. Our founding team will continue to lead the company". https://manus.im/blog/manus-resumes-independent-operations (200, 0 redirects).
   - This is the primary source research.md Gap 2 was waiting for. Fix: R1.
2. **Perplexity free tier: the table and FAQ 2 suggest a free agent** (D13, D14). These were my own cycle-1 texts, and they predate AG109.
   - Perplexity's plan guide (updatedAt 2026-11-12, 200, 0 redirects) has the row "Browser Agent (Comet Assistant) Queries". Its values are: Free "No"; Pro and Education Pro "Monthly limits (average use)"; Max "Monthly limits (advanced use)"; Enterprise Pro "Extended limits (80/month)"; Enterprise Max "Highest limits (800/month)".
   - So "Comet Assistant only" (FREE TIER) and "Perplexity's Free plan includes the Comet Assistant in its browser" (FAQ 2) are true of the pricing page but mislead readers about free agent use. Fix: R2.
3. **The preview rule is applied to Microsoft but not to Zapier.**
   - The draft says "Preview and early-access features don't count." Zapier's own Agents page FAQ says: "Please note that because this is an early beta, we can't guarantee a response." https://zapier.com/agents
   - The help articles also send Agents users to "Zapier's Early Access Program Slack".
   - My ruling: Zapier Agents is not a preview under the rule's intent. It is open to every account, with a public Free plan and Agents Pro at $400 a year, and there is no enrollment. Copilot Code needs enrollment ("You need to be part of the Frontier preview program").
   - The rule text must say that, and the beta label must be disclosed. Fix: R4.

## Rulings on the writer's logged departures (all accepted)

- **Filters: "Free tier." only.** Accepted.
  - `FILTER_MAP` reads `freeTier: /^yes/i`, which splits the 7 tools: ChatGPT, Manus and Zapier.
  - "Business plan with SSO" would match all 7, because every SSO cell starts "Yes".
  - page-structures 1.4 gives the filters only as examples.
- **1.6 comment reworded.** Accepted. It matches 1.6 (continuous scroll, no toggle). Under R5, rewrite it to name the new fields.
- **"on or after December 29, 2025".** Accepted. It corrects my ambiguous "that date" and matches the source ("on/after December 29, 2025"). R1 replaces the paragraph anyway.
- **Sourced additions.**
  - (a) Plan-guide sentence in How they are ordered: accepted and verified. R2 merges it into the rule sentence, because it is the stronger evidence.
  - (b) Link on the moved Claude isolation quote: accepted (C16, cycle 1).
  - (c) "one-time free Computer turns": accepted (AG30 is the Computer page).

## Rulings on the writer's open items

- **Zapier conflict.** Keep the oversight (c) credit and keep "confirm with Zapier first".
  - The undated FAQs on zapier.com/pricing and zapier.com/agents ("Not out of the box. Agents doesn't currently support app a[nd action restrictions]") read as beta-era copy.
  - Two newer pages say the controls cover Agents:
    - the July 2, 2026 legal page: "Action Restrictions apply consistently across the Zap editor, Agents, SDK, and MCP connections."; "Controls are enforced across the Zap editor, Agents, SDK, and MCP."
    - the October 22, 2026 app-access article ("Zap workflows and Agents").
  - The score doesn't depend on this call: without (c), Zapier scores 7.55 → 7.6, still above Lindy's 7.40.
  - In the new layout, state it as a CON (R5).
- **FAQ 2 and the plan guide.** Yes, add it (R2).
- **Manus independence.** A primary source now exists (R1).
- **Two Zapier quotes from the human-facing pricing page.** Both verified by curl today:
  - "Agents Pro $400 billed annually $33.33 /month … 1,500 activities per month"
  - "Zapier Agents doesn't currently support app and action restrictions that may be in place on an Enterprise account."

## Revision instructions

**R1 (blocking). Manus status.**
- Delete the paragraph "Manus is separating from Meta… specific jurisdictions."
- Put the facts in the new fields (R5):
  - Overview: `[Meta acquired Manus on December 29, 2025](https://manus.im/blog/a-note-to-our-users), and Manus says it ["has formally resumed independent operations"](https://manus.im/blog/manus-resumes-independent-operations) as of September 1, 2026.` (21 words)
  - CONS bullet: `[Meta separation required some users to back up and restore data.](https://manus.im/blog/manus-resumes-independent-operations)` (11 words)
  - Source: "For some users, this transition required backing up and restoring data".
- In research.md, add an AG114 row for the September 1 post, close Gap 2, and update the excluded-vendor note ("is separating" becomes "resumed independent operations September 1, 2026").

**R2 (blocking). Perplexity free tier.** The plan-guide URL is `https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you` (AG109).
- **Table FREE TIER.** `Comet Assistant only (Computer: one-time free turns)` → `No (one-time Computer turns on some accounts)`. The filter result is unchanged.
- **FAQ 2.** Replace "Perplexity's Free plan includes the Comet Assistant in its browser, but Computer needs a paid plan beyond a one-time allowance of free turns on some accounts." with:
  `Perplexity's Free plan lists the Comet Assistant, but its [plan guide](<AG109 URL>) gives Free no browser-agent queries, and Computer needs a paid plan beyond one-time free turns on some accounts.`
- **How they are ordered**, the free-access paragraph. Replace both sentences with:
  `Free access needs a documented free way to run the agent's actions. Perplexity's [pricing page](https://www.perplexity.ai/hub/pricing) lists the Comet Assistant on Free, but its [plan guide](<AG109 URL>) lists "Browser Agent (Comet Assistant) Queries" as "No" on Free, so Perplexity scores 8.` (39 words)
- **Perplexity review.** Drop "its pricing page lists the Comet Assistant on Free, Pro and Max" (say it once). Add this CONS bullet: `Free plan has no browser-agent queries; Computer needs a paid plan.` (11 words)

**R3 (required, small). Zapier plan name.** The core plan is "Professional" on zapier.com/pricing ("Professional Starting from $19.99 /month"; JSON-LD offer name "Professional"). "Pro" also collides with "Agents Pro".
- Use this new PRICING line: `Free with 400 activities a month; [Agents Pro is $33.33/mo billed annually ($400 a year)](https://zapier.com/pricing) with 1,500; Enterprise is by sales.` (21 words)
- Anywhere the core plans stay, write `Professional (from $19.99/mo billed annually)`. pricing.md shows $19.99 annual vs $29.99 monthly.

**R4 (blocking). Preview rule and Zapier's beta label.**
- **How they are ordered.** `Preview and early-access features don't count.` → `Features that need enrollment in a preview or early-access program don't count.`
  - No score changes. Copilot Code needs Frontier enrollment. No other credited feature is a preview, as checked in cycle 1.
- **Zapier CONS bullet:** `[Zapier calls Agents "an early beta"](https://zapier.com/agents) and doesn't guarantee support replies.` (11 words)
- **research.md.** Add an AG115 row for zapier.com/agents:
  - "because this is an early beta, we can't guarantee a response"
  - "Not out of the box. Agents doesn't currently support app a[nd action restrictions]"
  - Then add the second quote to Gap 14.

**R5 (required, layout). Restructure every review into the page-structures 1.6 fields and limits.**
- **Scope.** Each review gets these fields, with no free-form paragraphs:
  - Card lead of 25 to 40 words. Manus (42) and Perplexity (24) are outside it now.
  - Optional overview.
  - WHY WE PICKED IT, tied to each tool's top rubric scores in the score sheet.
  - WHO IT'S FOR, STANDOUT FEATURES (3 to 5 bullets), INTEGRATIONS, PRICING (one line of 30 words or fewer), PROS and CONS (3 each, 12 words or fewer).
  - SCORE BREAKDOWN.
- **Same pass, section 0 limits.**
  - Tool names become H3s.
  - The dek must be 40 words or fewer (now about 63).
  - The short answer must be 60 words or fewer in 2 paragraphs (now about 70).
  - How we evaluated becomes 2 short paragraphs plus a rubric list, at 20 words or fewer per criterion.
  - FAQ answers are split to 2 sentences and 45 words per paragraph.
- **Methodology that must survive** (scores depend on it):
  - scope rule, preview rule (R4) and free-access rule (R2)
  - tie-breaks
  - "hosted web pages alone don't count"
  - "A missing element means we did not find it"
- Cut words, never these.

Reusable verified rows (research.md IDs) and integrations:

| Tool | Standout features | Pros | Cons | Integrations (4 to 8 names) |
|---|---|---|---|---|
| ChatGPT Work | AG02 Plan mode, drafts "unsent for review"; AG01 scheduled tasks, local files on desktop; AG03 app permissions, network limits; AG02 spreadsheets, docs, slides | AG04/AG05 Free and Go access; AG05 Business SSO, no training; AG03 RBAC; AT-C07 SOC 2, ISO 27001 | AG03 logs "don't establish a complete audit trail", Enterprise/Edu only; AG01 laptop must stay online; AG05 shared Work/Codex pool, credits | **New source needed.** research has no named Work connectors |
| Claude Cowork | AG10 Manual mode, delete permission, browser click/type/fill, Excel with formulas, cloud schedules; AG110 admin can hide Automatically approve; AG11 "Always allow" off by default | AG12 Pro $17 annual, Team from 2 seats (L10); AG12 Team SSO, no training; L14 certifications | AG10 paid plans only; AG11 local sessions outside retention, egress gaps, BAA needs HIPAA config, web/mobile beta on Team; AG12 SCIM/audit/retention Enterprise-only | **New source needed.** research names only Claude in Chrome and Excel |
| Perplexity Computer | AG32 per-site Browser Control / Read Only / No Access; AG30 condition-based triggers, cloud sandbox; AG34 Personal Computer local files, "auditable and reversible"; AG33 watch and stop | AG35 every tier priced; AT-C62 Enterprise SSO, SCIM, audit logs; AG30 admin off switch; AT-C63 SOC 2 | AG30 no undo in connected apps, variable credits; AG109 no free agent queries (R2); AG32 site rules Enterprise-only; AG34 Max-first, Mac | **Reuse AG30:** Gmail, Outlook, Slack, Notion, Linear. The same page (curled today) also names Google Drive, Google Calendar, HubSpot and Asana; record a quote first |
| Manus | AG42 three permission modes; AG41 isolated cloud browser, slides; AG44 400+ connectors with approval; AG45 Automations with run summaries; AG46 takeover | AG106 Free 300 credits/day, Pro from $20; AG40 Team $20/seat, admin dashboard, audit logs, no training; AG47 SOC 2, ISO 27001, ISO 27701 | AG40 SSO free only from 30 seats ($150 below); no SCIM or retention found; AG42 no Linux; AG43 add-on credits; AG114 data restore (R1) | **New names, same source** (AG44, connectors.md, curled today): Gmail, Google Calendar, Google Drive, Outlook, Notion, Slack, Airtable, Asana, Canva, HubSpot, Linear, Similarweb, Supabase, Zoom |
| Microsoft Copilot Cowork | AG20 risk-rated approval prompts, approve once or skip by recipient/domain, pause/resume/cancel, Edge web tasks; AG21 Cowork Browsing setting, automated-task approvals, unified audit log, isolated environment | AG20 "inherits your permissions"; AT-C52 EDP no training; AT-C53 Entra ID; AG21 audit log | AG20 no local files, EU Data Boundary GPT-only; L36/AG22 needs M365 Copilot license plus usage credits; AG107 Copilot Code preview-only; AG111 promo is time-limited | **Reuse:** AG20 (cowork-faq: Teams, SharePoint, OneDrive, Word, Excel, PowerPoint, Edge) and AG23 (get-started page names Outlook). The FAQ also names GitHub once: don't use it |
| Notion Custom Agents | AG81 Activity tab, version history, schedule or Notion/Slack triggers, explicit access grants; AG82 write-action confirmation, "same permissions you do", simple code | AG80 Business $20/member, SAML SSO, no training unless opt-in; AT-C82 SOC 2, ISO 27001; AT-C147 Enterprise retention | No browser actions, local access or live stop found (AG81/AG82); AG80 credits $10 per 1,000, trial-only on Free/Plus, SCIM/audit/ZDR Enterprise-only | **New source needed.** research names only Slack, plus Notion Mail and Notion Calendar (Notion's own) |
| Zapier Agents | AG101 per-run cap 10/40, activities separate from tasks; AG92 approval written into instructions; AG93 activity pages; AG102 Enterprise app access covers Agents | AG101 Free 400 activities/mo; AG103/AG90 Team SSO and 6-month log, Enterprise SCIM and retention; F82 no training on any plan, SOC 2 Type II, SOC 3 | AG100 migrating to AI by Zapier; 2 of 6 jobs (criterion 1 sheet); AG101 agents stop at the limit; AG103 vs AG104 restrictions conflict ("Zapier's pages disagree on Enterprise action restrictions for Agents."); AG115 early beta (R4) | **New source needed.** zapier.com/agents names no apps, only "9,000+ apps" |

Excluded-vendors check for integration names (checked against excluded-vendors.md today):
- **Allowed (not listed):** Gmail, Google Drive, Google Calendar, Google Sheets, Outlook, Teams, SharePoint, OneDrive, Word, Excel, PowerPoint, Edge (Google and Microsoft are allowed). Also Slack, Notion, Linear, HubSpot, Salesforce, Asana, Jira and Confluence (Atlassian is allowed), Box, Dropbox, Canva, Figma, Airtable, Similarweb, Supabase and Zoom.
- **Never name:**
  - GitHub: on Perplexity's Computer page, Manus connectors, the Cowork FAQ, Notion Enterprise Search, and OpenAI's "GitHub code review".
  - Shopify, Stripe and ElevenLabs: all on Manus's connectors page.
  - Snowflake and Databricks: Perplexity connectors.
  - Common Zapier and directory apps: monday.com, Zoho, Docusign, Twilio, Freshworks, Help Scout, Webflow, Wix, Adobe, Netlify, Cloudflare and Sentry.
- **For the four "new source needed" tools,** take 4 to 8 names from the vendor's own connector docs, choosing only from the allowed set above or names checked the same way. Record each name with a URL and quote in research.md, and add the names to the excluded-vendor table.
  - If the docs name none, write how it connects (for Zapier: "9,000+ apps") or leave the field out.

**R6 (housekeeping).**
- Recount `word_count` after R5 with the formatter method (validated above).
- Update the claim table: AG114, AG115, the AG109 updatedAt date (2026-11-12), and the new integration rows.
- Update Gaps 2, 13, 14 and 15.

## Needs human input

None blocking. Carried (non-blocking per brief): the 7 screenshot markers and the submit-page URL.

## Claim table

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| D1 | Zapier "moving Agents to AI by Zapier… task-based pricing… "has not set a date to turn off Agents yet."" | VERIFIED | help.zapier.com …47402591569805 (curl today) | n/a | Keep |
| D2 | LIMITATIONS: single AI by Zapier step, billed in tasks; approval quote | VERIFIED | same; …41776074420493 | n/a | Moves to CONS (R5) |
| D3 | Per-run cap 10/40; "prevents a single run…" | VERIFIED | …26559132765325 | n/a | Keep |
| D4 | "Agents Pro costs $33.33/mo billed annually ($400 a year)… with 1,500" | VERIFIED | https://zapier.com/pricing (human-facing, curl today) | n/a | Keep |
| D5 | "Free to Pro (from $19.99/mo billed annually), Team (from $69/mo…)" | VERIFIED (prices; plan is "Professional") | zapier.com/pricing; pricing.md "Professional (Pro)", $19.99 vs $29.99 | n/a | R3 |
| D6 | "Your agents will no longer run." | VERIFIED | …26559132765325 | n/a | Keep |
| D7 | App access for "Zaps and Agents"; FAQ "doesn't currently support app and action restrictions"; "confirm with Zapier first" | VERIFIED | …45852792795917 (Oct 22, 2026); zapier.com/pricing FAQ; conflict: https://zapier.com/legal/automation-platform-information (July 2, 2026) | n/a | Keep; CON per R5 |
| D8 | "Preview and early-access features don't count." (applied to all tools) | VERIFIED for Microsoft; Zapier Agents page says "early beta" | https://zapier.com/agents | n/a | R4 |
| D9 | Zapier 7.8 (pricing clarity 9) | VERIFIED | Recomputed 7.75 | n/a | Keep |
| D10 | How to choose step 1 and FAQ 4 AI by Zapier wording | VERIFIED | AG100 | n/a | Keep |
| D11 | Perplexity "pricing page lists the Comet Assistant on Free, Pro and Max" | VERIFIED (incomplete) | https://www.perplexity.ai/hub/pricing (raw HTML check today) | n/a | R2 |
| D12 | Plan guide lists "Browser Agent (Comet Assistant) Queries" as "No" on Free | VERIFIED | AG109 URL (updatedAt 2026-11-12) | n/a | Merge per R2 |
| D13 | Table FREE TIER "Comet Assistant only (Computer: one-time free turns)" | CONTRADICTED (in part) | AG109 | n/a | R2 |
| D14 | FAQ 2 "Perplexity's Free plan includes the Comet Assistant in its browser…" | CONTRADICTED (in part) | AG109 | n/a | R2 |
| D15 | "Some free accounts get a limited number of one-time free Computer turns." | VERIFIED | AG30 | n/a | Keep |
| D16 | Copilot Code "is still a Frontier preview" | VERIFIED | https://learn.microsoft.com/en-us/copilot/code/overview | n/a | Keep |
| D17 | Microsoft promo: existing Business customers, July 1 to Dec 31, 2026, $18, first year | VERIFIED | AG111 | n/a | Keep |
| D18 | "Manus is separating from Meta"; "will soon return to operating as an independent company" | OUTDATED | https://manus.im/blog/manus-resumes-independent-operations (Sept 1, 2026) | n/a | R1 |
| D19 | Meta acquired Manus December 29, 2025; data on or after that date deleted for regulatory reasons | VERIFIED | https://manus.im/blog/a-note-to-our-users | n/a | Reworded per R1 |
| D20 | Manus Free 300 credits a day; Pro from $20/mo, 17% off annual (PRICING, table, FAQ 2) | VERIFIED | AG106 | n/a | Keep |
| D21 | Manus approval "from you or… Manus's automatic review" | VERIFIED | manus.im/docs/features/desktop.md | n/a | Keep |
| D22 | How we evaluated: Manus sources sentence; "Seven ranked agents"; "(hosted web pages alone don't count)"; scope sentences | VERIFIED | research.md methodology | n/a | Keep |
| D23 | ChatGPT lead "only one here with full marks for agent jobs, oversight, free access and admin controls" | VERIFIED | Score sheet | n/a | Keep |
| D24 | Claude lead; "Automatically approve"… "doesn't appear in your members' mode selector."; linked isolation quote | VERIFIED | AG10, AG110 | n/a | Keep |
| D25 | All links (52 unique), R12 replacements | VERIFIED | curl: 52 × 200, 0 redirects | n/a | Keep |
| D26 | "Our free AI tools list goes wider." | VERIFIED | https://thedevedit.com/free-ai-tools/ (H1 "The 7 best free AI tools for 2026") | n/a | Keep |
| D27 | All scores and both tie-breaks | VERIFIED | Decimal recompute | n/a | Keep |
| D28 | `word_count: 5469`, "24 min read" | VERIFIED | Script (method validated on 4 files) | n/a | Recount after R5 |

## Audit results

- **3 Source quality:** ✓ All primary vendor pages. The Zapier price quotes now match the human-facing page.
- **4 Product claims:** ⚠ The Perplexity free tier is overstated in two places (R2), and the Zapier plan name is off (R3).
- **5 Competitor claims:** ✓ Factual and hedged. The Zapier restrictions conflict is disclosed.
- **6 Technical accuracy:** ✓
- **7 Outdated information:** ✗ The Manus status (R1).
- **8 E-E-A-T:** ⚠ 7/10.
  - Experience is capped at 4 by the docs-only method. No experience is fabricated.
  - Trust is held at 7 by R1, R2 and R4.
- **9 Search intent:** ✓ Unchanged.
- **10 SEO:**
  - ✓ The H1, slug, seo_title and meta description are unchanged and valid.
  - ✓ There are now 3 live internal links (/free-ai-tools/ added), with no counts stated.
- **11 AEO:** ⚠ FAQ 2's Perplexity answer (R2).
- **12 GEO:** ✓ Entity-named, dated statements.
- **13 Entities:** ⚠ Zapier "Pro" vs "Professional" (R3). Everything else is consistent.
- **14 Fluff:** ✓
- **15 Directness:** ⚠ The dek and short answer exceed the new section 0 caps (R5).
- **16 Human writing:** ✓ No forbidden words ("navigate" is literal, twice) and no em dashes.
- **17 Repetition:** ⚠ The Perplexity free-tier fact appears in three places. Say it once (R2, R5).
- **18 Listicle and page structure:**
  - ✓ The section order, the 7 reviews, 7 also-considered cards, 4 steps and 5 FAQs are intact, and all old-layout paragraphs are 2 sentences or fewer.
  - ✗ The draft does not yet use the new 1.6 fields (R5).
  - ✗ The preview rule needs its scope stated (R4).
- **19 Introduction:** ⚠ The facts are fine, but the dek is over the 40-word cap (R5).
- **20 Conclusion:** ✓ None.
- **21 FAQ:** ⚠ FAQ 2 needs R2. Paragraphs must be split under section 0 (R5).
- **22 Links:** ✓ 52 of 52 return 200 with 0 redirects. All pending slugs are unchanged.

## Previous instructions check

| Instruction | Status |
|---|---|
| B1/R1 Zapier migration (5 edits) | fixed |
| B2/R2 Zapier pricing clarity 9, 7.8, human-facing quotes | fixed |
| B3/R3 Zapier admin controls | fixed |
| B4/R4 Perplexity scope, default text, table, FAQ 2 | fixed as written; my own text is superseded by this audit's R2 (AG109) |
| B5/R5 Copilot Code and preview rule | fixed; rule scope clarified by this audit's R4 |
| B6/R6 Manus status note | fixed (departure accepted); now outdated by the Sept 1 post (R1), which is new evidence, not a writer error |
| B7/R10 pending-link sentences | fixed |
| B7/R14 filters | fixed (departure accepted) |
| B8/R9 H2 | fixed |
| R7 Manus prices | fixed |
| R8 Manus approval wording | fixed |
| R11 ChatGPT lead | fixed |
| R12 redirected links | fixed (0 old URLs remain; replacements return 200, 0 redirects) |
| R13 rubric row | fixed |
| R15 Claude admin lock | fixed |
| R16 Claude lead (optional) | fixed (link addition accepted) |
| R17 Microsoft promo (optional) | fixed |
| R18 comment, word count, claim table | fixed (comment departure accepted; 5,469 confirmed) |

## Lead notes (non-blocking)

- **N1. Zapier's beta label.** My ruling in R4 keeps Zapier ranked, because there is no enrollment, the plans are public, and the lead's cycle-1 N1 decision stands.
  - If the user prefers the strict reading (any vendor-labelled beta is excluded), Lindy (7.40) becomes #7.
  - Lindy would then need a full review from AG94 to AG99, and its own beta check.
- **N2. Integrations (R5) will add new claims.** The next cycle needs a fact check on the four "new source needed" tools' names.

## Proposed additions to content.md

None.

## Google crawler check

CRAWLER CHECK: NOT RUN (no live URL provided)
