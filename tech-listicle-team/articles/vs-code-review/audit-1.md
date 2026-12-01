VERDICT: REVISE
CYCLE: 1
E-E-A-T: 7/10 (Experience 4, Expertise 8, Authoritativeness 9, Trust 7)
GEMINI LAYER: SKIPPED (quota is 0, per lead)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 30 (VERIFIED 26, NEEDS_SOURCE 2, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 0)

Cache: every code.visualstudio.com page was fetched 2026-11-15 01:18 (today), so I grepped the cache. Source-check shows 21/21 draft quotes and 19/19 research quotes OK. I read every quote against the draft sentence that uses it. Meaning, scope and qualifiers all match.

## Blocking issues
1. **The rubric reads as built from VS Code's own feature list (the PostgreSQL/Jamf pattern).** In research.md the rules are "signed extensions 3; org allow-list or private marketplace 3", "built-in debugger 3", "browser version 2 / remote development 2" and "free for commercial use 10; paid per seat 5". Each one matches a heading in VS Code's docs. VS Code takes full marks on 3 of 5 criteria and 9.6 overall. Nothing in the rubric measures where an Electron editor can lose points: performance or resource footprint, startup time, privacy and telemetry defaults, or offline/air-gapped use. Even the page's own cons (extension permissions, telemetry on by default) cost it nothing. No alternative is scored, so the 9.6 has nothing to compare against. The weights (Extensibility 30%) are the lead's spec. The rule contents and the missing criteria are the problem. See R1.
2. **The rubric rules are not on the page.** Score breakdown says: "Each criterion has a literal rule, listed in our research notes with its sources." research.md is local-only and never published, so readers cannot see the rules. That is a trust and transparency failure for a scored review. See R2.
3. **The rubric is new and has not been adopted.** research.md, Gaps item 1, says the lead or user must confirm it as the code-editor category standard. Until that happens the score cannot pass. See Needs human input.

## Revision instructions
R1. Rewrite the rubric rules in research.md so they are vendor-neutral, then rescore:
- **Extensibility:** score marketplace size or openness, an extension security model (signing, sandboxing or permission scoping) and admin control. Give partial credit when extensions run with full editor permissions. Source: V7b, "Extensions have the same permissions as VS Code itself." (extension-marketplace page).
- **Platform reach:** keep it.
- **Price:** keep it. A free product scoring 10 is fair. Add a note that paid AI is excluded.
- **AI:** keep it.
- **Footprint/privacy:** propose adding this as a sixth criterion, or folding it into Platform. Only the lead can change the weights, so put the proposal in revision-1.md and do not apply it yourself. It can use the documented figures "small download (< 200 MB) … disk footprint of < 500 MB" and "1 GB of RAM" (requirements page), plus telemetry on by default ("VS Code collects usage data and sends it to Microsoft", FAQ).
Show the new math and update every place the score appears: hero, verdict, meta_description and the table.

R2. Score breakdown: replace "Each criterion has a literal rule, listed in our research notes with its sources." with a short rule line under each criterion bullet, for example "Rule: marketplace 4, signed extensions 3, allow-list 3." Keep it within the length caps.

R3. Cons bullet "Telemetry is on until you turn it off": support it in the text. Add the FAQ quote "VS Code collects usage data and sends it to Microsoft" (https://code.visualstudio.com/docs/supporting/faq) to the FAQ answer, or add it to the claim table as V19b.

R4. Claim table: add rows for two claims that are on the page but have no row:
- "Stable builds auto-update on macOS and Windows", supported by the FAQ quote "By default, VS Code is set up to auto-update for macOS and Windows users"
- "recommends a 1.6 GHz processor and 1 GB of RAM", supported by the requirements page "1.6 GHz or faster processor 1 GB of RAM"
Both are verified in the cache. Rows are needed for traceability.

R5. Lint WARN: the FAQ has 3 questions against a target of 4 to 5. Add one genuine question, such as "Is VS Code free for commercial use?" or "Can admins block extensions?", answered from V1 or V7. Do not invent one.

## Needs human input
- Lead/user: adopt the revised code-editor rubric (rules and weights) as the category standard before this score can PASS. This includes the decision on a footprint/privacy criterion.

## Claim table (non-VERIFIED only)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C-T1 | "Telemetry is on until you turn it off" | NEEDS_SOURCE | FAQ: "VS Code collects usage data and sends it to Microsoft" | n/a | True per cache. Add the quote (R3) |
| C-U1 | "Stable builds auto-update on macOS and Windows" / "1.6 GHz … 1 GB of RAM" | NEEDS_SOURCE (no row) | FAQ; requirements page | n/a | True per cache. Add rows (R4) |
| C-S1 | "scored it 9.6 /10" | OPINION | research.md rubric | n/a | Math is right (3.00+2.00+1.80+1.275+1.50=9.575→9.6). The rubric itself is blocking (#1) |
| C-V1 | "start with VS Code" verdict | OPINION | | n/a | Fine once the rubric is fixed |

## Audit results
3. Source quality ✓ All sources are Tier 1 official docs. Today's pages, no redirects in use.
4. Product claims ✓ Features are quoted, not inflated ("almost every major", "eligible account" kept).
5. Competitors ✓ Self-descriptions are quoted and attributed. "World's fastest" is Zed's own claim in quotes. Nothing is invented.
6. Technical ✓ Code - OSS/MIT distinction, the web limits and remote modes are all correct.
7. Outdated ✓ 1.146 dated Nov 11, 2026 is current. Copilot pages use the new /docs/agents/ and /docs/setup/ URLs.
8. E-E-A-T ⚠ 7. The docs-only disclosure is honest: it is in the hero, byline, score section and footer, there are no "we tested" claims, and the STRUCTURE NOTE is accepted. The unadopted, vendor-shaped rubric caps Trust.
9. Search intent ✓ Verdict, pricing and alternatives come early.
10. SEO ✓ The H1, seo_title and slug follow the patterns. The meta matches the page and will need the new score.
11. AEO ⚠ "Is VS Code free" is answered directly. The FAQ is 3/5 (R5).
12. GEO ✓ Statements stand alone, with dates and named entities.
13. Entities ✓ Excluded-vendor grep is clean: "GitHub" appears only inside "GitHub Copilot", with no Red Hat, JetBrains, Codespaces or Settings Sync. No {{ tokens.
14. Fluff ✓
15. Directness ✓
16. Human writing ✓ The quote-heavy style is acceptable for a docs-only page.
17. Repetition ⚠ A minor repeat: the FAQ link plus "free for private or commercial use" appears 4 times (pros, pricing table, pricing text, sidebar). This is acceptable by the field rules.
18. Listicle/structure ⚠ The section 2 order and labels are right, and dropping 2.5 is covered by the header note. The 4 tools-list lint FAILs are ignored as instructed. The rubric is not shown on the page (#2).
19. Intro ✓ Two sentences, with the disclosure up front.
20. Conclusion ✓ There is none, and none is needed.
21. FAQ ⚠ The answers are accurate, but there are only 3 (R5).
22. Links ✓ 0 broken. LINK PENDING markers are known.

## Proposed additions to content.md
None

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
