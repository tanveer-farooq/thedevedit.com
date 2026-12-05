VERDICT: REVISE
CYCLE: 3
E-E-A-T: 8/10 (Experience 5, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota is 0; queue.md speed rules)
CRAWLER CHECK: NOT RUN (no live URL provided; live /playwright-review/ is the old template)
CLAIMS AUDITED: 38 (VERIFIED 36, NEEDS_SOURCE 1, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Full audit (rebuild), not delta. Every cited page was fetched today: cache index.json shows all 51 related URLs fetched 2026-12-05 15:02 to 15:11 IST. I also ran my own WebFetch of the Azure pricing page and two site searches for the absence rows.

## Blocking issues

1. **Pros and cons > CONS, bullet 3:** "Hosted cloud browsers bill per minute through Azure." Microsoft prices the service per test minute but says "We bill this time by the second, so you only pay for the exact duration used" (https://azure.microsoft.com/en-us/pricing/details/app-testing/, fetched today). "Bill per minute" reads as whole-minute billing, which the source contradicts. The Pricing table on the same page gets this right, so the con also contradicts the page itself. Fix: R1.
2. **"Test Agents are included free" (Pros bullet 4) and the Pricing row "Playwright framework | $0 | ... and Test Agents".** Playwright describes Test Agents as "three custom agent definitions designed to guide LLMs" (release notes, Version 1.56, https://playwright.dev/docs/release-notes). The setup page installs them into an AI agent loop: `npx playwright init-agents --loop=vscode|claude|codex|opencode` (https://playwright.dev/docs/test-agents). The definitions are free. Running them needs your own AI coding agent and model, and those may cost money. The page doesn't say this, so a reader can take "free" to mean free AI test generation. Fix: R2.

## Revision instructions

- **R1 (blocking):** CONS bullet 3. Replace "Hosted cloud browsers bill per minute through Azure." with: "Hosted cloud browsers are priced per test minute on Azure." (10 words). Source: Azure pricing page, which shows "Cloud browsers hosted on Linux operating system ... /minute" and "We bill this time by the second".
- **R2 (blocking):** Make two edits.
  - (a) In STANDOUT FEATURES, replace "Three built-in [Test Agents](https://playwright.dev/docs/test-agents): planner, generator and healer." with: "Three built-in [Test Agents](https://playwright.dev/docs/test-agents) that guide your AI coding agent: planner, generator, healer." (13 words).
  - (b) In PROS bullet 4, replace "Trace Viewer, codegen and Test Agents are included free." with: "Trace Viewer, codegen and Test Agent definitions ship free." (9 words).
  - Sources: release notes 1.56, "three custom agent definitions designed to guide LLMs", and the test-agents page, "Start with adding Playwright Test Agent definitions to your project using the init-agents command."
  - Leave the Pricing row as it is; once (a) is in, the "$0" row is accurate. Don't name the agent loops, because that would push the bullet over 15 words.
- **R3 (non-blocking, recommended):** CONS bullet 4, "Runs patched WebKit and Firefox builds, not branded Safari." The browsers page says this about **both** Safari and Firefox: "Playwright doesn't work with the branded version of Firefox since it relies on patches" (https://playwright.dev/docs/browsers). Replace it with: "Uses patched builds; branded Safari and Firefox won't run." (9 words).
- **R4 (non-blocking, "say it once"):** The point that workers and sharding are free appears 6 times:
  - Verdict
  - Why it scores well
  - Pros bullet 3
  - Pricing rows 1 and 2
  - CI fit
  - Price at scale

  The score rows have to give their reasons, but the Pros bullet adds nothing new. Replace PROS bullet 3, "Parallel workers and sharding need no paid service.", with: "Runs locally or in CI, headless or headed." Source: https://playwright.dev/docs/intro, "locally or in CI, headless or headed".
- **R5 (build note, no draft change):** The score card's `Visit <domain> ↗` button isn't in the markdown. The reference page also generates it at build. Point it to https://playwright.dev/, because the framework has no pricing page. content.js `rating` must change from 9.4 to 9.7 when the page is built.

## Needs human input

None blocking. One policy question for the lead to put to the user:
- **Node.js and the Linux Foundation.** Two FAQ answers name Node.js: the Node versions question and "falls back to Node.js" in the Bun answer. Node.js is stewarded by the OpenJS Foundation, which sits under the Linux Foundation, and the Linux Foundation is on excluded-vendors.md.
  - Earlier audits treated Node.js as excluded (free-ai-tools research, and the siem-tools and endpoint-security-software audits cite "Node.js/PyTorch" as precedent).
  - But live, audited pages name it: cypress-vs-playwright, pinecone-review, vs-code-review and langchain-alternatives.
  - Playwright's system requirements can't be stated without it.
  - I haven't blocked on this because the precedent is split. The user should decide once whether runtime and OS names (Node.js, Linux) count as Linux Foundation "products". If they do, the Node versions FAQ must go and the Bun answer must lose its last sentence.

## Claim table
Rows only for claims that are not VERIFIED. The other 36 are VERIFIED against pages fetched today: P0 to P16b, A0 to A2, the author card (content.js line 520) and the 9.7 math.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C19 | "Hosted cloud browsers bill per minute through Azure." | CONTRADICTED (billing granularity) | https://azure.microsoft.com/en-us/pricing/details/app-testing/ ("We bill this time by the second") | skipped | R1 |
| C36 | "Trace Viewer, codegen and Test Agents are included free." / $0 row incl. Test Agents | NEEDS_SOURCE (the source supports free agent *definitions*; running them needs an LLM agent) | https://playwright.dev/docs/release-notes (1.56), https://playwright.dev/docs/test-agents | skipped | R2 |

Spot results worth recording:
- The test-sharding "price placeholder" is the GitHub Actions `--shard=${{ matrix.shardIndex }}/${{ matrix.shardTotal }}` sample, a false positive.
- The Azure pricing page shows "$-/minute" (and "N/A" in the cache). The page rightly quotes no rate.
- "Microsoft Playwright Testing" and "Preview" no longer appear on the Azure page, so the Workspaces naming is current.

## Audit results
- 3 Source quality ✓ All sources are tier 1 or official (playwright.dev, Microsoft Learn and Azure, PyPI, and the vendor docs for the alternatives). The licence comes from PyPI, which correctly avoids the excluded GitHub.
- 4 Product claims ✗ C19 and C36 (above). Everything else matches: browsers and OS, Node 22/24/26, macOS 14+, Windows 11+, 1.65 Bun and `--bun`, Node 20 dropped, removed experimental-ct packages, Docker image on MAR "for testing and development purposes only", 30-day/100-minute trial, and Linux/Windows cloud browsers.
- 5 Competitor claims ✓ Each alternative is one neutral quoted line, with no scores. /cypress-review/ and /selenium-review/ are placeholders and are neither linked nor called reviewed.
- 6 Technical accuracy ✓ The CI single-worker advice and sharding are represented faithfully.
- 7 Currency ✓ The 1.62 CT model, the 1.65 changes and the Playwright Workspaces naming are current. PyPI 1.65.3 was released Dec 1, 2026.
- 8 E-E-A-T ⚠ 8/10. Experience is low by design: the page is docs-based and says so in the dek, the byline and "How we score". Trust rises once R1 and R2 are in.
- 9 Search intent ✓ Commercial investigation is met: verdict and score up front, then pricing, pros and cons, and alternatives.
- 10 SEO ✓ Title, H1, slug, canonical, noindex, breadcrumb and label all follow section 2. The meta says the score is docs-based. Internal link to the live /cypress-vs-playwright/.
- 11 AEO ✓ 5 FAQs, each opening with a direct answer and adding facts the body doesn't give (licence, runtime, Bun, CI workers, MCP).
- 12 GEO ✓ Quoted, dated, standalone statements. Prices carry an "as of Dec 2026" note.
- 13 Entities ✓ Playwright Workspaces, Azure App Testing, Microsoft and Trace Viewer are named consistently.
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓ (lint: 0 banned words or em dashes)
- 17 Repetition ⚠ The free workers and sharding point repeats 6 times (R4).
- 18 Listicle / page structure ✓
  - Order matches section 2: header, verdict, the review, pricing, pros and cons, score breakdown, alternatives, FAQ, author and CTA.
  - At a glance has 6 rows, with Languages in place of SSO (allowed: SSO doesn't split frameworks).
  - Dek is about 35 words and the verdict 19 words. Field caps pass (lint 0 FAIL).
  - Rubric: approved `playwright-review` rubric, applied as written. The rules are copied word for word from `cypress-vs-playwright`.
    - Stability 5+5
    - Authoring 3+2+2+1.5 = 8.5
    - Browsers 3x3+1
    - CI 4+3+3
    - Price 10
  - Score: 0.3(10)+0.2(8.5)+0.2(10)+0.15(10)+0.15(10) = 9.70, shown as 9.7.
  - My own checks of the absence rows confirm both. The test-components page names frameworks only in prose ("framework-agnostic") with no support table. The codegen, codegen-intro and test-agents pages carry no beta, experimental or preview label, and site searches found none.
  - No other tool's score appears anywhere on the page, and there are no hands-on test claims.
- 19 Introduction ✓
- 20 Conclusion ✓ (none; the structure doesn't call for one)
- 21 FAQ ✓
- 22 Links ✓ 23 in-draft URLs, 0 broken or redirected. The linked quotes match their pages. One LINK PENDING marker (the submit CTA) is known; the build drops it.

Excluded vendors ✓: every name on the page is allowed. GitHub Actions, CircleCI and Jenkins were correctly left off the Integrations line. Node.js is the open policy question under Needs human input.

## Previous instructions check
Not applicable. Audit-2 had no R-instructions. This is a rebuild, audited in full.

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
