VERDICT: REVISE

Audit cycle 1, group A (dek, short answer, quick picks, how we evaluated, table, #1 Otter.ai, #2 Notion, #3 Fathom, FAQ, author/E-E-A-T, intent). Checked 2026-11-15 against cache text fetched today (otter.ai/pricing, notion.com/pricing, fathom.ai/pricing).

Lint: 0 FAIL, 4 WARN (meta_description 190 chars; INTEGRATIONS item counts on #4, #6, #7 are out of scope). source-check: 0 broken. A2 "Otter API & Webhooks" and A8 Fathom integrations show MISSING only for "&" vs "and" encoding; both confirmed by hand in cache text ("Otter API and Webhooks"; Asana, ChatGPT, Claude, HubSpot, Salesforce, Zapier present).
Excluded vendors: none named in scope (GitHub correctly omitted from Notion's list).
Verified OK: Otter free 300 min, AI Chat, MCP server, SCIM, activity logs, HIPAA add-on, SSO and SCIM 100-user minimum, $8.33/$19.99, Salesforce/HubSpot/Zapier. Notion $10/$20, "Trial of Notion AI", no-bot meeting notes, Enterprise Search, Agent, no-training quote, zero data retention, SCIM/audit log, no certification found. Fathom free forever, instant summaries, Ask Fathom single/team, follow-up emails, Public API & MCP, Standard BAA, $16/$15/$25 annual, 2 user min.

## Issues
1. claim: Otter admin score misses "Custom data retention" (Enterprise list: "Activity logs Custom data retention Single Sign-On (SSO)"). Admin 8 -> 9; total 8.45 -> 8.70 = 8.7.
2. claim: Fathom admin score misses "Custom data retention & custom BAA eligibility" (Enterprise). Admin 7 -> 8; total 8.35 -> 8.60 = 8.6. Fathom now ranks #2 above Notion (8.4). Writer must move the Fathom review block above Notion, swap table rows #2/#3 and their `#2`/`#3` labels, and swap "Notion"/"Fathom" in jump_to_tool. Quick picks and short answer stay valid.
3. copy: rubric "Free and entry access" says "a paid plan of $12/user/mo or less", but Notion scores 6 though Plus is $10. Research scored it as a paid plan WITH AI. Clarify wording so the 6 holds (check #4-#7 still score the same under it).
4. copy: meta_description 190 chars; trim to under 160.

## Fixes (find -> replace, each find unique)
- claim: `rubric (8.5/10)` -> `rubric (8.7/10)`
- claim: `| 8.5 | [Visit ↗](https://otter.ai/pricing) |` -> `| 8.7 | [Visit ↗](https://otter.ai/pricing) |`
- claim: `**8.5 /10** (editorial score)` -> `**8.7 /10** (editorial score)`
- claim: `Pricing clarity 7 · Admin and data 8` -> `Pricing clarity 7 · Admin and data 9`
- claim: `| 8.4 | [Visit ↗](https://www.fathom.ai/pricing) |` -> `| 8.6 | [Visit ↗](https://www.fathom.ai/pricing) |`
- claim: `**8.4 /10** (editorial score) · [Visit Fathom` -> `**8.6 /10** (editorial score) · [Visit Fathom`
- claim: `Pricing clarity 8 · Admin and data 7` -> `Pricing clarity 8 · Admin and data 8`
- claim: `  - We found no audit log on its pricing page.` -> `  - We found no audit log or no-training statement on its pricing page.`
- claim: `| #3 \`Fa\` Fathom |` -> `| #2 \`Fa\` Fathom |` and `| #2 \`No\` Notion |` -> `| #3 \`No\` Notion |` (then move the Fathom row above Notion; same for review blocks `#3` `Fa` -> `#2`, `#2` `No` -> `#3`, Fathom block before Notion; jump_to_tool order Otter.ai, Fathom, Notion)
- copy: `10 = free plan with AI features plus a paid plan of $12/user/mo or less.` -> `10 = free plan with AI features plus a paid plan with AI features at $12/user/mo or less.`
- copy: `meta_description: "The 7 best AI productivity tools for meetings, docs, calendars and tasks in 2026, scored from vendor docs on AI features, integrations, price and admin controls. Prices checked Nov 15, 2026."` -> `meta_description: "The 7 best AI productivity tools for meetings, docs, calendars and tasks in 2026, scored from vendor docs on AI, integrations, price and admin controls."`

E-E-A-T and intent: docs-only method disclosed, no-hands-on stated, exclusions explained, house byline, commission disclosure present; commercial-investigation intent served by short answer, table and FAQ. FAQ claims consistent with sources. No change beyond the fixes above.
