VERDICT: REVISE
CYCLE: 2
E-E-A-T: 8/10 (Experience 5, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0, per lead)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 9 delta claims (VERIFIED 9, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

## Blocking issues

1. **Rubric rules are not on the page** (Score breakdown: "Each criterion has a literal rule, listed in our research notes with its sources."). Readers cannot see research.md, so the 8.7 has no visible methodology. The content rules require a stated methodology for any score, and this rubric becomes the AI coding group standard. Fix: R6.

## Revision instructions

R6. Score breakdown, replace the sentence "Each criterion has a literal rule, listed in our research notes with its sources." with "Each criterion has a literal rule:" followed by this list, placed above the score table (one bullet per criterion, plain wording from research.md Rubric):
- **Agent capability (30%):** 10 if all seven are documented, minus 1 for each one missing: multi-file edits, runs commands or tests, git and PR workflow, parallel or background agents, MCP or an equivalent tool protocol, choice of non-Anthropic models, self-hosted or bring-your-own-model deployment.
- **Oversight and safety (20%):** start at 10, minus 1 per missing control: approval-based permission modes, sandboxed commands, undo or checkpoints (minus 0.5 if documented to miss some changes), deterministic hooks, organization-level mode restrictions.
- **Surfaces and platforms (15%):** 2.5 points each for a terminal tool, an IDE extension, web or cloud sessions, and the main surface on macOS, Windows and Linux.
- **Pricing clarity and entry (15%):** start at 10, minus 2 if no free plan includes the tool, minus 1 for usage billed on top of a seat price, minus 1 if limits are stated only as multiples.
- **Admin and data controls (20%):** start at 10, minus 1 for each of these missing from a business plan that includes the tool: SSO, SCIM, audit logs, no training by default, retention controls, a compliance certification.
Keep the existing per-criterion result bullets. Lint will recheck caps; if the 45-word cap bites, split the Agent capability bullet into two sentences. Source: research.md Rubric (no new facts).

## Needs human input
None.

## Claim table (non-VERIFIED rows only)
None. Delta claims checked: 8.7 total (0.3x8 + 0.2x9.5 + 0.15x10 + 0.15x6 + 0.2x10 = 8.7), Agent 5/7 (Claude models only incl. via Bedrock/Foundry/Google; no self-hosted model documented), Surfaces 4/4, Max/Ultra wording, training "Opt-out"/"None by default", certifications scope "commercial products". All match the pages source-check fetched today (23/23 quotes OK).

## Audit results
3 Sources ✓ · 4 Product ✓ (R3-R5 fixed) · 5 Competitor ✓ · 6 Technical ✓ · 7 Current ✓ · 8 E-E-A-T ✓ 8/10, Trust up after R2 · 9 Intent ✓ · 10 SEO ✓ meta/hero/table consistent at 8.7 · 11 AEO ✓ training FAQ now direct and correct · 12 GEO ⚠ score not reproducible from the page (R6) · 13 Entity ✓ · 14 Fluff ✓ · 15 Directness ✓ · 16 Human ✓ · 17 Repetition ✓ · 18 Listicle/structure ✗ methodology not printed (R6); lint 4 tools-list FAILs ignored per lead · 19 Intro ✓ · 20 Conclusion ✓ · 21 FAQ ✓ · 22 Links ✓ 0 broken.

**Rubric neutrality ruling:** accepted. Agent capability now includes two jobs Claude Code fails (model choice, self-hosting), so it no longer scores 10 by construction. Dropping "editor coverage beyond VS Code-family" is fair: the only documented non-VS Code editor is JetBrains (excluded vendor), and scoring it either way would mean naming or silently using that vendor. Residual note: Surfaces is now easy for most CLI agents to max out; acceptable at 15% weight, revisit when Cursor/Copilot are scored.

## Previous instructions check
R1 fixed (rescored, math checks, hero/meta/table/bullets updated, neutral-source line in research.md) · R2 fixed · R3 fixed · R4 fixed · R5 fixed (FAQ and Admin bullet).

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
