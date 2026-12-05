VERDICT: REVISE
CYCLE: 1 (group a: #1 Bitwarden, #2 Passbolt, #3 Enpass + page-level sections and page-wide checks)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 46 (VERIFIED 43, NEEDS_SOURCE 0, OUTDATED 0, CONTRADICTED 1, UNVERIFIABLE 2, OPINION 0, MARKETING_CLAIM 0)

Scope: Bitwarden, Passbolt and Enpass cards; header, short answer, quick picks, methodology, comparison table and its notes, FAQ, author box; rubric ranking across all 7 (research.md score sheet). Cache pages used were all fetched today (index.json, 2026-12-05). Enpass pricing HTML was re-fetched with curl today. A headless-Chrome render of Enpass was blocked (CloudFront 403 without a browser UA; the retry with a UA was refused by the permission system).

## Blocking issues

1. **Enpass prices are script-replaced defaults, not the confirmed displayed price.** Location: table row "#3 Enpass … Business $1.99/user/mo (billed yearly)", the card PRICING line "Premium is $1.99/month and Business $1.99 per user per month, both billed yearly", and the table note "Enpass localizes prices at checkout".
   Evidence (https://www.enpass.io/pricing-business/ and https://www.enpass.io/pricing/, raw HTML today):
   - `<div id="business_per_month_price"> $1.99</div>` is overwritten on load by a FastSpring script: `permonthContainer = document.getElementById("business_per_month_price") … textContent = perMonthPrice`. The personal page does the same through `individual_permonth_price`.
   - The script also switches in a strike-through "introductory price" when the FastSpring annual price differs from the unit price ("then we need to show strike through price and introductory price").
   - A hidden block on the business page reads "$59.88 $17.96 for first 12 months". $59.88 a year works out to $4.99/user/month.
   - So $1.99 is a static default. The price a US visitor actually sees, and whether it is a first-year promo, is unconfirmed (UNVERIFIABLE).
   - "Localizes prices at checkout" is wrong: the page swaps prices as it loads, before checkout (CONTRADICTED).
   Why it blocks: if the rendered US price differs from $1.99, the page states a wrong price. The ranking would also move (see R2).

## Revision instructions

R1. **Confirm the Enpass prices from a rendered US page.** Render https://www.enpass.io/pricing-business/ and https://www.enpass.io/pricing/ in headless Chrome, the same way as LastPass (L8) and Keeper (K5), with an en-US browser user agent (CloudFront returns 403 without one). Record in research.md E2/E4:
   - the Business and Premium figures shown
   - whether a strike-through or "with your discount" introductory price appears, and the renewal figure
   If the rendered page cannot be reached, move this item to Needs human input. Do not keep $1.99 as a verified price.

R2. **Apply the pricing-clarity rule evenly once R1 is done.** The rubric deducts 2 "if paid prices are not in static page text". LastPass lost 2 because its static HTML holds `{LPTeams}` placeholders. Ruling:
   - If the rendered US price equals the static $1.99, there is no deduction and Enpass stays 9.3.
   - If it differs, the static text is a placeholder default, not the paid price. Apply the 2-point deduction: Pricing clarity 7, total 8.9. Enpass then ranks #4 and RoboForm #3 (9.0).
   - In that case, update the rank wording in every card from #3 down, the quick picks (Enpass would no longer be a top-3 pick, so name RoboForm as the third quick pick) and `jump_to_tool` order.

R3. **Fix the table note.** Replace "Enpass localizes prices at checkout." with:
   - if the rendered price matched: "Enpass swaps in a local price as its pricing page loads; figures shown are the US prices."
   - if Enpass's price is a first-year rate: "Enpass shows a first-year price that renews at $X."
   Source: the Enpass pricing HTML and script cited in Blocking issue 1.

R4. **State the Enpass PRICING line safely.** Match whatever R1 finds, in RoboForm's pattern: "Business costs $X per user per month billed yearly for the first year, then renews at $Y." If there is no promo, keep "billed yearly" and add "(US price; Enpass shows local prices by region)". Same fix in the table cell.

R5. **Clarify the tie wording** (Passbolt and Enpass are both 9.30 unrounded).
   - Passbolt WHY WE PICKED IT, replace "level with Enpass, and takes the spot on security evidence." with: "level with Enpass on our rubric, and placed ahead because its code is open source, which lifts its security evidence."
   - Enpass WHY WE PICKED IT, replace "tied with Passbolt and placed second on security evidence." with: "level with Passbolt overall, and placed behind it because Enpass's apps are not open source."
   - The current Enpass line reads as if Enpass ranks second on security evidence across all seven, which is false: four tools score 8 there.
   - In research.md Methodology, change "the first and highest-weighted criterion" to "the first-listed of the two 25% criteria (Admin and identity is also 10 for both, so it cannot break the tie)".
   - If R2 moves Enpass to #4, the tie disappears: drop both clauses.

R6. **Fix the Bitwarden CONS typo.** "need the  Enterprise plan" has a double space; change it to "need the Enterprise plan".

R7. **Remove the repeated Bitwarden fact in the FAQ** (Say it once, page-structures.md section 1). The FAQ answer "Bitwarden's free plan covers unlimited devices and passwords, and sharing with one other user." repeats the Bitwarden PROS bullet. Replace it with: "Bitwarden's free plan lets one user share items with one other user through a free organization." Source: https://bitwarden.com/pricing/ ("Share items with one other existing Bitwarden user by creating a Free organization").

## Rulings

- **Exact tie (Passbolt and Enpass, 9.30 = 9.30):** rubrics.md rule 6 covers only ties at one decimal, resolved by the unrounded total. It has no rule for a tie that remains after that. The writer's tie-break (first criterion, Security evidence) is reasonable, is applied to the only tie on the page, and is explained on the page in words. Accepted, subject to the R5 wording. A permanent rule belongs in rubrics.md (see Needs human input).
- **KeePassXC 8.0:** the arithmetic is correct: 10×.25 + 2×.25 + 10×.15 + 10×.15 + 10×.20 = 8.0.
  - Admin 2 is the floor: all four elements are missing, so 10 − 8 = 2.
  - ANSSI CSPN counts as a published third-party certification. Even scored 8 there, it would total 7.5 and change nothing.
  - KeePassXC also fails the research.md inclusion test: it has no shared vaults, no business plan and no pricing page. "Misses by 0.1" in research.md is therefore misleading. Change it to "fails inclusion (no shared vaults or business plan); rubric total 8.0 for reference". Nothing changes on the page.
- **Full ranking recomputed:** Bitwarden 9.8, Passbolt 9.3, Enpass 9.3, RoboForm 9.0, LastPass 8.5, Keeper 8.4, Dashlane 8.1. Lint agrees.
  - The rules are applied evenly for Bitwarden, Passbolt and Enpass: Bitwarden Free and entry access counts Premium at $1.65, the same way Enpass Premium $1.99 and Keeper Starter $2 are counted; Passbolt loses 1 for its 10-user minimum, as Keeper does for its 5-user minimum.
  - The Enpass static-price question is the only open application issue (R2).
- **Bitwarden and /bitwarden-review/:** the card links the review with "Bitwarden review" and shows no score in reader-facing text. Lint and the converter dry run confirm the 9.8 lead line, the breakdown and the table SCORE (INTERNAL) column are not rendered. OK.

## Needs human input

1. **rubrics.md rule 6, exact ties (non-blocking):** add a tie-break for totals that are equal unrounded. The writer used "higher score on the first-listed criterion, then the next". Suggested text: "Exact ties go to the higher score on the first criterion in table order, then the next." Approve it once so later lists apply it the same way.
2. **Enpass rendered price (only if R1 cannot render the page):** confirm the US Business and Premium prices shown on enpass.io/pricing-business/ and enpass.io/pricing/ in a browser.
3. **Screenshots (already marked, non-blocking):** three card screenshots for this group.

## Claim table

Counts above. Rows only for claims not VERIFIED:

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| E4 | "Business $1.99 per user per month … billed yearly" (card + table) | UNVERIFIABLE | https://www.enpass.io/pricing-business/ (static default overwritten by FastSpring; hidden "$59.88 / $17.96 for first 12 months") | skipped | R1, R2, R4 |
| E2 | "Premium is $1.99/month … billed yearly" | UNVERIFIABLE | https://www.enpass.io/pricing/ (`individual_permonth_price` script-replaced; intro-price logic present) | skipped | R1, R4 |
| T1 | "Enpass localizes prices at checkout" (table note) | CONTRADICTED | same pages: prices replaced on page load, not only at checkout | skipped | R3 |

Spot-verified against today's cache:
- B1–B9: prices $1.65 / $3.99 / $4 / $6; free plan; Send; SCIM, event logs and directory sync on Teams; SSO and policies on Enterprise; self-hosting free plus licence file; Directory Connector; Duo org 2FA; ISO 27001 / SOC2 / SOC3 / HIPAA; annual code audits; integrations list. JumpCloud is correctly left out.
- P1–P8: AGPLv3 on all editions; $4.9 with a 10-user minimum; LDAP/SSO/SCIM/activity log on Pro; CLI, open API and RBAC in CE; kdbx import; Offline Mode (BETA); BYO PGP key; SOC 2 Type II 2021; Cure53 reports listed through 2026; Cloud "Minimum 10 users"; air-gap use (homepage).
- E1, E3, E5, E6: own-cloud vaults; SSO, SCIM, logs and UEM/MDM; local encryption; ISO 27001; SOC 2 Type II; MCP server; M365/Workspace tenancy; keyfile; storage providers incl. Nextcloud.
- FAQ "All seven connect to … Okta or Microsoft Entra ID": Enpass is confirmed through its SCIM docs (https://help.enpass.io/business/latest/microsoft-365/provisioning-with-entra-id, https://help.enpass.io/business/latest/microsoft-365/provisioning-with-okta).

## Audit results

3 Source quality ✓ (Tier 1–3 vendor pages, all fetched today)
4 Product claims ✗ (Enpass price, see Blocking 1; the Bitwarden and Passbolt cards are clean)
5 Competitor claims ✓ (FAQ self-hosting and SSO statements match the cards)
6 Technical accuracy ✓ (OpenPGP E2E, zero-knowledge, SCIM, SAML usage correct)
7 Outdated info ✓ (Passbolt SOC 2 dated "In 2021" on the page, honest)
8 E-E-A-T ⚠ 8/10 (docs-only method disclosed; Trust depends on R1)
9 Search intent ✓ (commercial: ranked list, price table, short answer up top)
10 SEO ✓ (title, meta, H1/H2 order and slug per lint; meta's "Prices checked Dec 5, 2026" depends on R1)
11 AEO ✓ (short answer in the first 60 words; 5 FAQs with direct openers)
12 GEO ✓ (dated prices, named entities, quotable sourced sentences)
13 Entities ✓ (Bitwarden Send, Directory Connector, Passbolt Community/Pro/Cloud, Enpass Business consistent)
14 Fluff ✓
15 Directness ✓
16 Human writing ✓
17 Repetition ⚠ (R7; Passbolt CE "unlimited users" appears in quick pick, pricing and FAQ, which is acceptable as the FAQ adds the self-host caveat)
18 Listicle / structure ⚠ (ordering methodology stated; tie wording R5; possible re-rank R2; structure per lint)
19 Introduction ✓
20 Conclusion ✓ (none, correct for Cards layout)
21 FAQ ✓ (R7 only)
22 Links ✓ (source-check: 44 URLs, 0 broken; anchors 3 words or fewer; /bitwarden-review/, /lastpass-alternatives/, /okta-alternatives/, /microsoft-entra-id-vs-okta/ live)

Page-wide: excluded vendors are absent (lint plus manual read); byline is Zaid Bin Ashraf only; no testing claims and no /how-we-test/ link; no reader-facing scores.

## Previous instructions check

N/A (cycle 1).

## Proposed additions to content.md

None.

## Google crawler check

NOT RUN (no live URL provided).
