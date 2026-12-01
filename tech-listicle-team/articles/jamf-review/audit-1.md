VERDICT: REVISE
CYCLE: 1
E-E-A-T: 7/10 (Experience 4, Expertise 7, Authoritativeness 8, Trust 7)
GEMINI LAYER: SKIPPED (quota is 0, per lead)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 21 (VERIFIED 17, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 2)

## Blocking issues
1. **Score breakdown / rubric (research.md Methodology; draft `// SCORE BREAKDOWN`).** The math is right (2.4+2.0+2.0+1.5+1.2 = 9.1), but the rubric is not fair. Three of the five criteria are Jamf's own feature list turned into a checklist, the same problem as the PostgreSQL review:
   - "Deployment automation" requires exactly "zero-touch, self-service and patching without user interaction". Those are the three Jamf Pro page phrases (C3, C5).
   - "Security in the bundle" requires "endpoint protection, identity/ZTNA and threat defense". Those are the line items on Jamf for Mac and Jamf for Mobile (C7, C9).
   - "Compliance evidence" gives 10 for "3+ named certifications". Jamf names exactly three.
   As a result, Jamf scores 10/10 on 50% of the weight by construction, and the 9.1 is inflated. Required fix: see R1.
2. **"Apple device coverage" criterion name contradicts its rule.** Jamf loses points on "Apple device coverage" for not managing Windows or Android. That measures cross-platform coverage, not Apple coverage. Fix: see R2.

## Revision instructions
R1. Rewrite the three vendor-shaped criteria in research.md as neutral rules for any Apple or cross-platform MDM, then rescore and update the table, bullets and hero score.
- **Deployment automation**: 10 = documents Apple Automated Device Enrollment (ADE/ABM), app deployment, OS update enforcement and Declarative Device Management; minus 2 per missing item. Cite Jamf docs (learn.jamf.com) for each item, or score it as missing.
- **Security in the bundle**: score what the cheapest paid tier includes against a fixed list. Endpoint/EDR, ZTNA, mobile threat defense, vulnerability management and content filtering count 2 points each. Give no points for items sold as add-ons only.
- **Compliance evidence**: 10 = SOC 2 Type 2 + ISO 27001 + a government authorization (FedRAMP); 8 = SOC 2 + ISO 27001; 5 = one; 2 = none.
  - The trust-center quote says "SOC 2" and does not say Type 2, so Jamf cannot earn the Type 2 credit unless a page says it.
  - Jamf names StateRAMP and not FedRAMP (the draft's FAQ already notes this).
- State on the page that the rubric is a generic MDM rubric applied to Jamf's docs.

R2. Rename "Apple device coverage" to "Platform coverage" in both the table and the bullet, keeping the rule. Alternatively, keep the name and score only the Apple families (Mac, iPhone, iPad, Apple TV, Vision Pro), and move cross-platform support to the "WHAT HELD IT BACK" list.

R3. In the alternatives bullets, replace the Mosyle marketing line ("The best solutions...") with a factual line from mosyle.com that names the products or platforms it covers (MARKETING_CLAIM). If you keep the Jamf Protect "best-in-class" quote, keep it plainly attributed: "Jamf describes Protect as...".

R4. At a glance, "Founded | 2000": the about page says "co-founded Jamf in 2000", which supports this (VERIFIED). Optional: phrase it as "2000 (per Jamf)", because other sources often give 2002.

R5. Ownership is current information that readers expect. Try Jamf's own newsroom or investor page for the Francisco Partners take-private (research gap). Add one sourced sentence, or leave it off. Don't use it unsourced.

R6. Fix the frontmatter word_count (1150 vs lint's about 1148). This is minor and not blocking.

## Needs human input
None. Docs-only was the user's decision on 2026-11-15, and the page discloses it honestly: in the hero lede, the byline ("Docs-based review"), the score label, the score-breakdown note, the Our test STRUCTURE NOTE and the closing line. It makes no "we tested" claims.

## Claim table
Counts: 21 total. The 15 draft quotes are OK per source-check.md and the cache was fetched today. I spot-checked the about page (C1), the pricing page (C6, C8) and the 25-device minimums: all match.
| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C15 | "best-in-class Apple endpoint security for work" | MARKETING_CLAIM | https://www.jamf.com/products/jamf-protect/ | n/a | Attributed; keep the attribution (R3) |
| C19 | Mosyle "The best solutions, integrated..." | MARKETING_CLAIM | https://mosyle.com/ | n/a | Replace with a factual line (R3) |
| V1 | "start your shortlist with Jamf" | OPINION | n/a | n/a | OK as verdict |
| V2 | "Intune is the better fit for mixed fleets" | OPINION | C18 Intune platforms | n/a | Supported by C18 |

## Audit results
- 3 Source quality ✓ All sources are tier-1 vendor pages fetched today.
- 4 Product claims ✓ Prices, billing basis, bundles, free tier and trial all match the pricing page.
- 5 Competitor claims ⚠ The Mosyle line is marketing (R3). Intune, Mosyle and Addigy are not in excluded-vendors.md, and Microsoft is explicitly allowed.
- 6 Technical ✓
- 7 Outdated ⚠ Ownership change not covered (R5).
- 8 E-E-A-T ⚠ 7/10. The docs-only disclosure is honest, but the rubric fairness issue lowers Trust. 8+ is reachable after R1 and R2.
- 9 Search intent ✓ Price, platforms and alternatives are answered early.
- 10 SEO ✓ Title, slug and meta are fine. LINK PENDING is known.
- 11 AEO ✓ The short answer and FAQs are direct.
- 12 GEO ✓ Dated prices, named entities and standalone quotes.
- 13 Entity ✓ Consistent.
- 14 Fluff ✓
- 15 Directness ✓
- 16 Human writing ✓
- 17 Repetition ⚠ Apple-only and the 25-device minimum each appear three or four times (verdict, held-back list, pricing, FAQ). This is acceptable but could be trimmed.
- 18 Listicle / page structure ⚠ Section 2 order is followed: hero, tabs, overview, pricing, our test, alternatives, at a glance, FAQ. I accept the STRUCTURE NOTEs for Our test and for the unscored alternatives. The rubric is blocking (issues 1 and 2). I ignored the tools-list lint lines as instructed. No {{author_bio}} token is present (grep count 0).
- 19 Intro ✓
- 20 Conclusion ✓ None, and none is needed.
- 21 FAQ ✓
- 22 Links ✓ 14/14 OK, 0 redirects.

## Proposed additions to content.md
None.

## Google crawler check
CRAWLER CHECK: NOT RUN (no live URL provided)
