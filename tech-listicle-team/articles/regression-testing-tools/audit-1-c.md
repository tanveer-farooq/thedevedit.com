VERDICT: REVISE
CYCLE: 1 (group c: #6 Katalon Studio, #7 Ghost Inspector)
E-E-A-T: 7/10 (Experience 6, Expertise 8, Authoritativeness 8, Trust 7). Should reach 8 once R1 to R3 are fixed.
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 34 (VERIFIED 30, NEEDS_SOURCE 0, OUTDATED 1, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 0)

Scope: the Katalon Studio and Ghost Inspector cards, their comparison-table rows, short-answer and FAQ mentions, their score-sheet rows in research.md, and the Ghost Inspector absence row. Cached pages were fetched 2026-12-05 between 09:33 and 10:37 UTC. These docs pages were not in the cache, so I fetched them today: docs.ghostinspector.com test-settings, test-runner-browser-versions, integration, integration/docker and faq; ghostinspector.com/about; and the Katalon Tracer and feature-comparison docs.

## Blocking issues
1. **Katalon Studio, CONS: "Free edition test suites are capped: "Up to 40, static.""** This is OUTDATED. The current release (11.7.0, Oct 28, 2026) says: "Free-plan projects can create up to 10 Test Suites , reduced from 40." The pricing table still says 40, but the release notes are the newer, more specific source. Evidence: https://docs.katalon.com/katalon-studio/release-notes/katalon-studio-release-notes-version-11.x (cached today). Fix: R1.
2. **Ghost Inspector, STANDOUT FEATURES: "**Auto-Retry:** "enabled by default," it reruns a failed test and replaces the first failed result."** This is CONTRADICTED in scope. The docs limit the retry to tests that were passing before: the feature "will re-run the test if a failure is encountered" "when the test was previously passing." The draft drops that condition, so it overstates the feature. Evidence: https://docs.ghostinspector.com/test-settings/ (fetched today). Fix: R2.

## Revision instructions
- **R1 (blocking). Katalon CONS, bullet 1.** Replace it with:
  `- Since v11.7.0, free projects can create "up to 10 Test Suites" ([release notes](https://docs.katalon.com/katalon-studio/release-notes/katalon-studio-release-notes-version-11.x)); the pricing table still says 40.`
  In research.md:
  - Add a K10 claim row for that URL with these quotes: "up to 10 Test Suites" / "reduced from 40" / "Retrying failed tests now requires a paid plan" / "Free users can no longer run data-driven tests".
  - Change the dossier text "(suites up to 40, static)" to "(10 test suites since 11.7.0; pricing page still says 40)".
- **R2 (blocking). Ghost Inspector STANDOUT FEATURES, Auto-Retry.** Replace it with:
  `- **Auto-Retry:** "enabled by default," it reruns a failed test "when the test was previously passing" and keeps only the retry's result.`
  Source: https://docs.ghostinspector.com/test-settings/. Add the quote to research.md G3.
- **R3 (strongly advised; this is the regression angle). Katalon CONS, bullet 3.** Replace "AI self-healing is "Not included" in the free edition." with:
  `- Since v11.7.0, "Retrying failed tests now requires a paid plan," as does AI self-healing.`
  Sources: the 11.x release notes (K10) and https://katalon.com/pricing ("AI self-healing ... Not included" for Free).
- **R4 (research.md only; no page change).** The score sheet does not mention Katalon Studio Tracer:
  - The 11.0.0 release notes describe it as capturing "DOM snapshots, network activity, console logs, and browser state to help debug test failures and flaky behavior".
  - Its docs say "Starting Katalon Studio version 11.0.0, Katalon Studio Tracer is available as a beta feature", "Tracer currently supports Chrome only", and the built-in trace viewer is temporarily unavailable (traces are viewed by uploading to trace.katalon.com). The docs never say whether the Free edition can use it.

  Add a K11 row (https://docs.katalon.com/katalon-studio/maintain-tests/katalon-studio-tracer) and a "Rubric fit problems" entry. The entry should record that the Tracer earns Stability 0 because it is beta, Chrome-only, has no built-in viewer and has no documented free availability. Also record the sensitivity: at 5 Katalon would total 7.65 → 7.7 and rank #3 above Cypress; at 2.5 it would total 6.90 → 6.9 and rank #4 above TestCafe (6.85). I accept 0 on today's evidence. See also Needs human input.
- **R5 (advised). Ghost Inspector browser conflict.** The FAQ settles the conflict in favor of the docs: "Currently our service offers Google Chrome and Mozilla Firefox options in a Linux environment," and Safari and Edge are listed as future options ("We do not yet have ETAs for these browsers").
  1. Add https://docs.ghostinspector.com/faq/ to the Ghost Inspector row in `## Absence checks` and to Rubric fit problems 2.
  2. Replace CONS bullet 1 with:
  `- Runs use "Google Chrome and Mozilla Firefox options in a Linux environment" ([FAQ](https://docs.ghostinspector.com/faq/)), and "Firefox runs headless only" ([browser list](https://docs.ghostinspector.com/test-runner-browser-versions/)).`

  This makes clear that the Safari in the "Recorder extensions" bullet is for recording only, not for runs.
- **R6 (minor). Katalon WHY WE PICKED IT.** "Smart Wait and a recorder help authoring" is wrong because Smart Wait is a wait mechanism, not an authoring aid. Replace it with: "Smart Wait steadies runs and Web Recorder Plus speeds authoring, but parallel suites and CI runs need paid licences."
- **R7 (minor). Katalon INTEGRATIONS.** Add the plan scope: on the pricing table, the Jira/Azure DevOps ALM, TestLink and Slack integrations are "Not included" on Free (Free gets Email only), while Git source control is included. Append: "; the Jira, TestLink and Slack integrations need a paid plan." Source: https://katalon.com/pricing.

## Needs human input
- **Rubric `cypress-vs-playwright`, Stability: beta trace viewers.** The rule ("failure replay or trace viewer usable with no paid plan = 5") has no beta value, but Authoring and Browser coverage both halve for beta or experimental features. Katalon's beta Tracer shows the gap. The decision changes the order: Katalon would rank #3 if the Tracer gets 5, #4 if it gets 2.5, and #6 if it gets 0 (the current reading, which I accept). One ruling in rubrics.md settles it. It does not block this group.
- Screenshots for both cards (the [NEEDS HUMAN INPUT] markers). They do not block.

## Claim table
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| K-CON1 | "Free edition test suites are capped: "Up to 40, static."" | OUTDATED | docs.katalon.com/.../katalon-studio-release-notes-version-11.x | n/a | R1 |
| G-AR | "it reruns a failed test and replaces the first failed result" | CONTRADICTED (scope) | docs.ghostinspector.com/test-settings/ | n/a | R2 |
| K-WHY | "Smart Wait and a recorder help authoring" | OPINION (mislabels Smart Wait) | docs.katalon.com/.../smart-wait-function | n/a | R6 |
| K-INT | Integrations list with no plan scope | OPINION/scope (each name verified) | katalon.com/pricing | n/a | R7 |

All other claims are VERIFIED against pages fetched today: Katalon price ($1,800/seat/yr, first 5 seats, ≈$150/mo), Enterprise SSO/SCIM/RBAC/audit logs, dynamic suites, KRE for CLI/CI, KDI browsers plus floating licence, Smart Wait, Web Recorder Plus (GA since 11.0.0), self-healing quote, Safari in supported technologies, 11.7.0 date; Ghost Inspector $109 annual / $125 monthly / $1,308, 14-day trial, SSO add-on, run counting, parallel on all plans, baseline comparison, every-minute schedules, sensitivity and exclusions, screenshot and video alerts, recorder extensions incl. Safari, auto-wait, Docker ngrok quote, all eight integrations, "Firefox runs headless only."

## Audit results
- 3 Sources: ✓ Tier-1 docs and pricing pages. Ghost Inspector feature claims come from a tier-3 product page but match the docs.
- 4 Product claims: ✗ K-CON1 outdated, G-AR overstated (blocking 1-2).
- 5 Competitor claims: ✓ No invented weaknesses.
- 6 Technical: ✓ Docker images run suites through the cloud API, and research.md states this.
- 7 Outdated: ✗ The Katalon 11.7.0 free-tier changes (10 suites, paid retries, no data-driven tests) are missing.
- 8 E-E-A-T: ⚠ 7. Method note is transparent and there are no test claims. Trust drops for one outdated cap.
- 9 Search intent: ✓ Both cards stress regression features (self-healing, baselines, retries, schedules).
- 10 SEO: ✓ (group scope)
- 11 AEO: ✓ The FAQ "testers who don't code" answer is accurate.
- 12 GEO: ✓ Quotes are dated and attributed.
- 13 Entities: ✓ Katalon Studio / Katalon Runtime Engine / KDI used consistently. Owner check: SureSwift Capital confirmed on ghostinspector.com/about/ today ("part of SureSwift Capital's portfolio"). Neither SureSwift nor Katalon is in excluded-vendors.md. The only near match is "Ghost (ghost.build)", an unrelated Postgres service. No excluded integration (GitHub, CircleCI, PagerDuty, BlazeMeter, TeamCity, qTest, TestRail) is named in either card.
- 14 Fluff: ✓
- 15 Directness: ✓
- 16 Human writing: ✓
- 17 Repetition: ✓ The FAQ repeats "Record & playback" once but adds the comparison.
- 18 Listicle and rubric: ⚠
  - Score math is correct (6.15 → 6.2; 4.55 → 4.6).
  - The rules are applied evenly: Docker counts 3 for both KDI and the GI images; screenshots and video are not counted as replay; JS steps = 1 language.
  - Price 4 is correct for both (Katalon ≈$150/seat/mo; GI $109 with no free plan).
  - The Tracer is not addressed (R4).
  - The "How we evaluated" caveat on Ghost Inspector's fit is present.
- 19 Intro: n/a (group)
- 20 Conclusion: n/a
- 21 FAQ: ✓
- 22 Links: ✓ source-check found 0 broken. The two docs pages listed with price placeholders (Katalon self-healing, GI Docker) carry no price claims.

**Absence check (Ghost Inspector Safari):** my site search plus a fetch of docs.ghostinspector.com/faq/ confirm that the runner offers only Chrome and Firefox (on Linux), with Safari and Edge "planned". The page is consistent:
- the Safari mention is only in the recorder-extensions bullet
- the table, lead, short answer and FAQ make no Safari claim
- the score sheet uses WebKit 0

R5 adds the FAQ citation.

## Previous instructions check
n/a (cycle 1)

## Proposed additions to content.md
None

## Google crawler check
NOT RUN (no live URL provided)
