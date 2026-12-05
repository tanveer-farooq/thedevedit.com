VERDICT: REVISE
CYCLE: 2 (delta audit of the whole page; SeleniumBase block, table row, score and inclusion audited in full)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 38 this cycle (VERIFIED 36, NEEDS_SOURCE 1, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0). Unchanged sentences keep their VERIFIED status from cycle 1 (all three cycle-1 audits used pages fetched today).

Scripts trusted: lint.md (0 FAIL, 2 WARN), source-check.md (98 URLs, 0 broken, 101/101 research quotes and 51/51 draft quotes OK). I checked every SeleniumBase page against the cache (all fetched 2026-12-05 11:08 UTC), plus the SeleniumBase requirements.txt (curl, today, research only). For changed sentences outside SeleniumBase I used cache files fetched today between 09:32 and 10:37 UTC.

## Blocking issues

1. **Cypress › PROS, bullet 2:** "[Auto Cancellation](https://docs.cypress.io/cloud/features/smart-orchestration/run-cancellation) stops a failed run after "1 by default."" In cycle 1 the con "Spec Prioritization and Auto Cancellation need the $267/month Business plan" gave the plan. The revised con only covers "Failed-first runs", so the plan requirement dropped off the page. The pro now sits directly under "included on free Starter" and reads as a free feature. The source says it "is available on the Business and Enterprise plans" (same URL, cached today). This is CONTRADICTED in scope, the same problem as Ghost Inspector Auto-Retry in cycle 1. The quote fragment "1 by default" also doesn't parse without its noun. Fix: R1.
2. **SeleniumBase › CONS, bullet 3:** "Mobile mode emulates devices in Chrome only." The docs say `--mobile` uses "Chrome's mobile device emulator" (https://seleniumbase.io/help_docs/mobile_testing/ and the options page). Neither says "only", and there is no absence-check row for it. This is a restriction claim about a listed tool that goes further than the evidence (NEEDS_SOURCE). Fix: R2. The replacement is a verified, regression-relevant limitation.

## Revision instructions

R1 (blocking). Cypress PROS bullet 2. Replace it with:
`- On Business, [Auto Cancellation](https://docs.cypress.io/cloud/features/smart-orchestration/run-cancellation) stops a run after failures ("1 by default").` (11 words.)
Source: run-cancellation page, "cancels a recorded test run once the number of failed tests reaches a threshold you set (1 by default)" / "available on the Business and Enterprise plans".

R2 (blocking). SeleniumBase CONS bullet 3. Replace it with:
`- `check_window()` is "not very effective for websites that have dynamic content."` (10 words.)
Source: https://seleniumbase.io/examples/visual_testing/ReadMe/ (cached today): "Automated Visual Testing with self.check_window() is not very effective for websites that have dynamic content because that changes the layout and structure of web pages." Add the quote to research.md SB9.

R3 (required, small). Katalon STANDOUT FEATURES, Katalon Docker Image. "with a Runtime Engine "floating license"" reads as if the image includes the licence. The docs list it as a requirement: "Have an active Katalon Runtime Engine floating license." Replace it with:
`- **Katalon Docker Image:** bundles current Chrome, Firefox and Edge for CI, but needs an active Runtime Engine "floating license" ([KDI docs](https://docs.katalon.com/katalon-studio/execute-tests/katalon-runtime-engine/katalon-docker-image)).`

R4 (copied wording, minor). FAQ "Cypress or Playwright?": "Our Cypress vs Playwright comparison goes feature by feature." is identical to the sentence on /automation-testing-tools/. Replace it with: `For a side-by-side, see our [Cypress vs Playwright](/cypress-vs-playwright/) comparison.`

R5 (research.md only). In Rubric fit problems 12, or in the SeleniumBase dossier, record which feature carries criterion 2. It is `--reruns`, which SeleniumBase documents on its own options page ("How to retry failing tests automatically", SB2) and installs by default: its requirements.txt pins `pytest-rerunfailures` (read today; GitHub-hosted, so not linked). The HTML baseline is a supporting feature. This separates SeleniumBase from Selenium, whose only retry evidence was Maven Surefire in an example (S14). Without the note, a later audit could call the two calls inconsistent.

R6 (optional). The dek is 44 words. That is inside the section 1 limit ("3 lines ideal, 4 at most"; lint fails only above 48), so no fix is required. If you want 3 lines, use: "These 7 tools run browser UI regression suites in CI or on a schedule. We compare their retries, flaky-test handling and screenshot baselines and rank them on one rubric from vendor docs, not hands-on tests. API and load tools are left out." (41 words)

R7 (optional). SeleniumBase CONS bullet 1 ("Baselines compare "HTML tags and attributes," not screenshot pixels.") repeats the Why line ("checking HTML tags and attributes rather than pixels"). You may drop the clause from the Why line, or replace the con with "Docker" or another verified limitation. Keeping both is acceptable.

## Rulings

- **SeleniumBase inclusion: accepted.**
  - Criterion 1: pytest runs from CI; an Azure Pipelines guide is in the nav.
  - Criterion 2: `--reruns` (see R5).
  - Criterion 3: 4.59.2, "Released: Nov 29, 2026" (PyPI, today).
  - Criterion 4: free, MIT.
  - Criterion 5: PyPI shows "Author: Michael Mintz", "License MIT". Neither SeleniumBase, seleniumbase.io, Mintz, PyPI, pytest nor behave is in excluded-vendors.md. The card names no GitHub or Jenkins items (both appear in the SeleniumBase nav) and links only seleniumbase.io and pypi.org.
- **SeleniumBase score 6.85: correct on the approved rubric, applied the same way as for other tools.**
  - Stability 5: auto-wait verified; no step-by-step replay.
  - Authoring 4: Recorder Mode, no beta label, 3; the MCP server is browser control, so 0, same reading as ruling 3; Python 1; no component testing (CT) 0.
  - Browsers 10: "Chrome, Edge, Firefox, and Safari", plus `--mobile` 1.
  - CI fit 7: `-n` multi-process 4; Grid "distributing tests on several machines" 3; Dockerfile only, no published image, 0. That is strict but consistent, and at 3 the rank would not change.
  - Price 10.
- **Tie and alphabetical break: consistent.** SeleniumBase and TestCafe score 6.85 each, with the same values on all five criteria. "S" comes before "T". The tie is stated in How we evaluated ("ties are listed alphabetically"), in SeleniumBase Why ("tied with TestCafe on every criterion and listed first alphabetically") and in TestCafe Why ("second in alphabetical order"). No score is shown to readers.
- **Order: identical everywhere.** Playwright, Nightwatch, Cypress, SeleniumBase, TestCafe, Katalon Studio, Ghost Inspector appear in the same order in jump_to_tool, the table (#1 to #7), the card numbers and the Why "#n of 7" lines. The FAQ "free" answer lists its subset in the same order.
- **Copied sibling wording:** I compared every sentence with /automation-testing-tools/final.md using bigram similarity. All free-text segments flagged in cycle 1 are reworded. The remaining matches at 0.8 or above are template text, internal lines, or fixed-format Integrations and Pricing fields, which cycle 1 ruled acceptable. The one exception is the FAQ sentence in R4.
- **Lint WARNs:**
  - The dek WARN needs no fix (R6 is optional).
  - The "say it once" WARN comes from the internal SCORE BREAKDOWN lines of SeleniumBase and TestCafe. They are identical because of the tie and are never rendered. Accepted.
- **revision-1 partial items: all accepted.**
  - b-R2: npm is GitHub-owned, so it is not linked, per the user ruling. Patch 3.7.8 (2026-11-26) was verified today in cycle 1 and is recorded as T13.
  - c-R1: dropping the "pricing still says 40" clause is fine. The release notes are newer and more specific.
  - c-R5: the headless-Firefox clause was dropped to fit the cap.
  - a-R4 and a-R7: trimmed versions keep the facts. The a-R7 pro has a scope problem: see blocking issue 1.

## Needs human input

- 7 image markers (logos and screenshots) and 1 LINK PENDING (submit page). These don't block the audit.
- Rubric (carried over from audit-1-c, not blocking): how a beta trace viewer should score (Katalon Tracer).
- Rubric (new, not blocking): `cypress-vs-playwright` has no tiebreak beyond the unrounded total. The alphabetical rule works, but one line in rubrics.md ("exact ties: alphabetical") would settle future ties.

## Claim table (non-VERIFIED only)
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C2-1 | Cypress pro: "Auto Cancellation stops a failed run after "1 by default."" (no plan named) | CONTRADICTED (scope) | https://docs.cypress.io/cloud/features/smart-orchestration/run-cancellation ("available on the Business and Enterprise plans") | skipped | R1 |
| C2-2 | SeleniumBase con: "Mobile mode emulates devices in Chrome only." | NEEDS_SOURCE | https://seleniumbase.io/help_docs/mobile_testing/ (says "Chrome's mobile device emulator", not "only") | skipped | R2 |

Also verified today (selection): SB1 to SB10 quotes and their meaning, including -n "multiple processes", "--reruns-delay", the HTML-not-pixels basis, "--visual_baseline ... rebuild the visual baseline", "Create your Docker image from your Dockerfile", PyPI 4.59.2 / Nov 29, 2026 / MIT, and the nav Integrations (pytest, behave, Selenium Grid, Docker, Azure Pipelines). Changed sentences: TestCafe Studio "until Dec 2027" and security-only updates; TestCafe device mode in Chromium-based browsers; Katalon Smart Wait "timing issues in automated web testing"; Katalon Enterprise "SSO / SAML and SCIM", "Role-based access control and audit logs"; Nightwatch retryAssertionTimeout; the Playwright Bun note. /playwright-vs-selenium/ is written (content.js, not `soon`).

## Audit results
3 Sources ✓ official docs and PyPI throughout; npm not linked, per ruling.
4 Product claims ⚠ C2-1 dropped the plan scope (R1).
5 Competitor claims ⚠ C2-2 claims more than the docs say (R2); KDI licence wording is ambiguous (R3).
6 Technical ✓ HTML-layout baseline described accurately; `--only-changed` and `--last-failed` wording fixed.
7 Outdated ✓ Katalon 10 suites and TestCafe patch currency now correct.
8 E-E-A-T ✓ 8: transparent docs-only method, primary sources, honest limits; Experience capped at 6 by design.
9 Intent ✓ regression angle carried by Why lines, best-for tags and the FAQ.
10 SEO ✓ title, slug, meta (now regression-led), H2s.
11 AEO ✓ short answer is 2 sentences up front; FAQs are real questions.
12 GEO ✓ dated, quoted, entity-named statements.
13 Entities ✓ SeleniumBase vs Selenium kept distinct; "TestCafe Studio" separate from the runner.
14 Fluff ✓
15 Directness ✓
16 Human writing ✓ "stops a failed run after "1 by default"" is garbled (R1).
17 Repetition ⚠ SeleniumBase HTML-basis said twice in one card (R7, optional).
18 Listicle/structure ✓ 7 items, order and tie stated, no scores shown, Also considered kept off the page per section 1.
19 Intro ✓ dek accurate after cycle 1 R1; 44 words, within max.
20 Conclusion ✓ none (correct for template).
21 FAQ ⚠ one copied sentence (R4).
22 Links ✓ 0 broken; internal targets live.

## Previous instructions check
- audit-1-a: R1 fixed · R2 fixed · R3 fixed · R4 fixed (trimmed, accepted) · R5 fixed · R6 fixed (both) · R7 fixed, but bullet 2 regressed on plan scope (blocking 1) · R8 fixed · R9 fixed · R10 fixed (reworded; Auto Cancellation scope lost, see R1) · R11 fixed (Rubric fit 7).
- audit-1-b: R1 fixed (option b; SeleniumBase promoted, audited in full above) · R2 partly fixed, accepted (npm unlinked per ruling) · R3 moot (card removed) · R4 fixed (Rubric fit 7, 8) · R5 fixed.
- audit-1-c: R1 partly fixed, accepted · R2 fixed · R3 fixed · R4 fixed (Rubric fit 9, ruling 2) · R5 partly fixed, accepted (FAQ in absence row and Rubric fit 2) · R6 fixed · R7 fixed.

## Proposed additions to content.md
- Bare quoted fragments that need their noun ("after "1 by default""): quote the full phrase or paraphrase it ("after 1 failure, the default").

## Google crawler check
NOT RUN (no live URL provided)
