# Revision 1 (response to audit-1.md)

| ID | What changed | Status | Source row / reason |
|---|---|---|---|
| R1 | How we evaluated: pricing-gap paragraph replaced with "One pricing gap: we found no published prices for Automation Anywhere's paid plans." | done | M25 |
| R1 | Table, Make PRICING: `Core $9/mo (annual)` | done | M25 |
| R1 | Price note replaced with the two audit paragraphs, verbatim | done (final-to-content.mjs line 81 renders only the first paragraph under the table) | M25 |
| R1 | Make PRICING field, audit text verbatim | done | M25 |
| R1 | Make [NEEDS HUMAN INPUT] marker and blog link deleted | done | M25 |
| R1 | research.md: M03 withdrawn, M25 added, Gaps 2 closed, element sheet updated | done | M25 |
| R2 | Short answer sentence 2, audit text verbatim | done | Z03, Z12 |
| R2 | Quick pick: "9,000+ apps; agent steps inside Zaps on paid plans." | done | Z12 |
| R2 | Card lead sentence 1 verbatim; sentence 2 kept | done | Z01, Z03 |
| R2 | CONS: migration bullet, verbatim | done | Z13 |
| R2 | "Agents are billed separately in activities..." removed from PRICING | done | Z13 |
| R3a | UiPath card lead: Autopilot link and quote, verbatim, as its own sentence (keeps sentences under 30 words) | done | U06 |
| R3b | UiPath PROS: `Agents: ["We do not use enterprise customers' data to train models."](agents data page)`; AI Trust Layer quote dropped | partly: "UiPath's agents data page says" shortened to "Agents:" to fit the 12-word PROS cap; same quote, link and agents scope | U22 |
| R3c | Zapier CONS: overage rate "depends on your plan and billing cycle type" (help article link) | done | Z14 |
| R4 | How we evaluated: rubric-specific scores sentence, verbatim, placed under the rubric | done | free-ai-tools final.md lines 100, 312 |
| R4 | FAQ 1 links the live /free-ai-tools/ page | partly: cut to 43 words and 2 sentences (Zapier Free clause dropped) so it stays one paragraph under the 2-sentence, 45-word cap; the converter reads one paragraph per FAQ answer | F11, AP01 |
| R5 | All 7 reviews rebuilt in the 1.6 shape: card lead, END OF CARD, WHY WE PICKED IT, WHO IT'S FOR, STANDOUT FEATURES (4 bullets), INTEGRATIONS (6 names), PRICING, PROS (3), CONS (3), SCORE BREAKDOWN; all SHOW MORE text moved into fields or cut | done (236 to 257 words below each card) | rows listed in audit R5 |
| R5 | Integration names from the R5 table only; no "never use" names | done | I01 to I07 |
| R5 | How we evaluated: 2 paragraphs, then the rubric with 18 to 20 words per criterion; full element rules stay in research.md | partly: the rubric stays a 3-column table because final-to-content.mjs lines 66 to 68 parse it from a table; one note paragraph (R4's text) sits under the rubric | Rubric section |
| R5 | Dek 37 words; short answer 54 words in 2 paragraphs | done | |
| R5 | Also considered: every line at most 20 words (Tray.ai, Boomi, Gumloop, Pipedream, Relay.app, Copilot Studio cut) | done | X02 to X07 |
| R5 | How to choose: every answer at most 40 words (Q4 now 37) | done | |
| R5 | FAQ: every answer is a 1-sentence direct answer plus 1 sentence, at most 45 words | done | |
| R6 | Power Automate CONS: Copilot Studio bullet, verbatim | done | PA23 |
| R6 | Agent step bullet: "standard harness agents only" | done | PA09 |
| R6 | Seeded-credits sentence | partly: cut, because no 1.6 field fits the 33-word sentence; CONS bullet "New customers "must purchase Copilot Credits" for AI prompts" keeps the credit point from the same page | PA05 |
| R6 | Free license covers "authoring and running desktop flows locally (attended)": How to choose Q2 (replaces "Premium includes attended desktop flows") | done | PA22 |
| R7 | Automation Anywhere CONS: "AI Agents consume Automation AI Credits, with a base entitlement on Enterprise." | partly: shortened to fit 12 words | AA19 |
| R7 | Table FREE TIER: `Yes (Community Edition, small businesses)` | done | AA01 |
| R7 | research.md pricing clarity: (c) −1, (e) none, score 8; Sensitivity 6 updated | done | AA19, AA20 |
| R8 | UiPath table: `Basic from $25/mo; Standard and Enterprise via sales` | done | U20 |
| R8 | UiPath CONS: European hosting on Basic; Community eligibility | done | U20, U23 |
| R8 | Automation Suite link: 2.2510 URL | done | U19 |
| R9 | 7 final URLs applied (tray.ai/pricing/, AA community-edition, make.com/, make.com/pricing, make.com/security, relay.app/, uipath.com/product/automation-cloud) | done | X02, AA01, M16, M25, M24, X06, U18 |
| R10 | research.md: new rows Z12 to Z14, U20 to U23, N15, PA22, PA23, AA19, AA20, M25, M26, I01 to I07; changed U06, U08, U18, U19, M01 to M03, M16, M24, AA01, AA02, PA09, X02, X06; rulings in Sensitivity 8; excluded-vendor row | done | |
| R10 | Word count 3,343; read time 15 min (was 20) | done | 3,343 ÷ 225 = 14.9 |
| R11 | n8n PROS: SOC 2 report "available to enterprise customers" | done | N15 |
| R11 | Make CONS: approvals guide built from webhooks and data stores | done | M26 |
| Links | Pending links in removed free-form text dropped: /n8n-vs-zapier/, /zapier-alternatives/, /n8n-review/ (in review), /agentic-ai-platforms/, /ai-agents/ (How we evaluated, FAQ 3). Kept: quick-pick /n8n-review/, Gumloop /ai-agents/ | done | no free-form paragraphs; FAQ caps |
| Say once | Activepieces lead drops "from $20" and "5 users" (in PRICING and FAQ 1); Zapier Copilot beta moved to FAQ 2 | done | AP01, Z05 |
| Frontmatter | revision 1, word_count 3343, structure line cites brief rule 10 | done | |
