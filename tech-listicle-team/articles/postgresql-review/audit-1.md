VERDICT: REVISE
CYCLE: 1
E-E-A-T: 8/10 (Experience 5, Expertise 8, Authoritativeness 9, Trust 9)
GEMINI LAYER: SKIPPED (quota is 0, per lead)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 31 (VERIFIED 30, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 0, MARKETING_CLAIM 0)

Cache pages checked were all fetched 2026-11-15 (index.json). Source-check OK rows accepted; meaning checked by hand on the rows below.

## Blocking issues
1. **Author bio placeholder.** At the end of the page, "**About the author:** TheDevEdit Editorial Team. {{author_bio}}" still shows the raw placeholder. Fix: R1.
2. **The rubric description contradicts the rubric.** In SCORE BREAKDOWN, "Each criterion awards 2 points per documented capability" is wrong for Cost and licensing, which research.md scores as "5 pts $0 license fee, 5 pts permissive license". Status: CONTRADICTED (internal). Fix: R2.

## Revision instructions
R1. Replace `{{author_bio}}` with the standing editorial-team bio block from queue.md / the author profile. Do not invent credentials.
R2. In SCORE BREAKDOWN, replace the second sentence with: "Four criteria award 2 points for each of 5 documented capabilities; cost and licensing awards 5 points for a $0 license and 5 for a permissive license. The full sheet with sources is in our research notes." Source: research.md rubric table.
R3. Rubric fairness (⚠, not blocking once fixed). The math is correct (3.0+2.0+2.0+1.2+1.5 = 9.7). However, the capabilities in three criteria are taken almost word for word from postgresql.org/about's own feature list, so a 10 is nearly guaranteed. Readers can't see this unless the checklist is visible. Add the five checklist items to each score bullet. Data model: JSON/JSONB, full-text search, partitioning, Serializable isolation, geometry types. Reliability: WAL, sync replication, logical replication, PITR, active standbys. Extensibility: custom types, procedural languages, FDWs, extensions, custom table storage. Operations: 5-year support, quarterly minors, pg_upgrade, minor-release storage compatibility, built-in pooler. Also add one sentence under the table: "This is a capability checklist from documentation; it does not measure performance or operational difficulty."
R4. In What PostgreSQL does well, add a blank line between the "**Foreign data.**" paragraph and the "**Security.**" paragraph. As written, Markdown merges them into one paragraph.
R5. In WHAT WE LIKED bullet 4, keep the quote, but change "showed" to "says benchmarks showed" so it is clear the 3x figure is the project's own benchmark (release note: "Benchmarking has demonstrated performance gains of up to 3x in certain scenarios").

## Needs human input
- Screenshots Fig 1 to 3 ([SCREENSHOT FOR USER]), plus the hero rank and APPEARS IN structure notes. Known items, not blocking.
- Editorial-team bio text, only if queue.md has none.

## Claim table
Counts above. Only the non-VERIFIED row is shown.
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| R-1 | "Each criterion awards 2 points per documented capability" | CONTRADICTED | research.md rubric (Cost = 5+5) | n/a | R2 |

Hand checks: C7 "ACID-compliant since 2001" matches the about page ("has been ACID -compliant since 2001"; the space is a scraping artifact), so VERIFIED. C10: PG 14 final release November 12, 2026, and PG 18 final release November 14, 2030, appear in the versioning table, VERIFIED. C14: 1 GB field, 32 TB relation (default BLCKSZ) and "columns per table 1,600", VERIFIED; "at most" is accurate because the page says "further limited". The pooler absence is correctly hedged as "on the pages we checked".

## Audit results
- 3 Source quality ✓ all tier-1 official pages
- 4 Product claims ✓ no feature inflated; pooler absence hedged
- 5 Competitor claims ✓ one quoted definition each; Azure PgBouncer claim verified
- 6 Technical accuracy ✓
- 7 Currency ✓ 18.7 / 19 RC 2 dated Nov 12, 2026
- 8 E-E-A-T ⚠ Experience is low by design. The docs-based disclosure appears in the hero, the byline, the score note and the Our test tab, which is honest and sufficient. The 8 holds only with R1 fixed.
- 9 Search intent ✓ (proposed commercial investigation); the verdict block works as the short answer
- 10 SEO ✓ title, meta and slug fit the pattern; one H1
- 11 AEO ✓ the four FAQs are genuine questions with direct answers
- 12 GEO ✓ dated, standalone, quotable statements
- 13 Entities ✓
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ⚠ the about page features are restated in the score bullets and in "does well". This is acceptable but should be trimmed if R3 adds text.
- 18 Listicle / page structure ⚠ the rubric description is wrong (R2), the checklist is not visible (R3), and the structure notes are accepted. Lint FAILs listed by the lead are ignored as tools-list checks.
- 19 Intro ✓
- 20 Conclusion ✓ none, none needed
- 21 FAQ ✓
- 22 Links ✓ 16/16 OK; alternatives use [LINK PENDING] (sentences omitted on publish, per rule)

## Proposed additions to content.md
None

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
