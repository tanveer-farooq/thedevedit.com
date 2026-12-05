VERDICT: REVISE
CYCLE: 1 (group b: #4 RoboForm, #5 LastPass)
E-E-A-T: 8/10 for this group once R1 to R3 are fixed; 7/10 as drafted (Experience 6, Expertise 8, Authoritativeness 8, Trust 7)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 34 (VERIFIED 30, NEEDS_SOURCE 0, OUTDATED 1, CONTRADICTED 1, UNVERIFIABLE 0, OPINION 2, MARKETING_CLAIM 0)

Scope: the RoboForm and LastPass cards, their comparison-table rows, their score-sheet rows in research.md, the LastPass absence check, and the FAQ sentences that name them. Evidence comes from cache pages fetched today (index.json, 2026-12-05) and from my own headless-Chrome renders of lastpass.com/pricing, roboform.com/pricing-business and roboform.com/pricing-personal, plus a curl of the static LastPass HTML.

## Blocking issues

1. **LastPass, CONS, first bullet.** The draft says: "[2022 incident](https://blog.lastpass.com/posts/notice-of-recent-security-incident): attacker could "copy a backup of customer vault data.""
   - "could" makes it sound possible but unconfirmed. The source says the copy happened: "The threat actor was also able to copy a backup of customer vault data".
   - The bullet leaves out the detail buyers need most. The same post says the backup "contains both unencrypted data, such as website URLs, as well as fully-encrypted sensitive fields such as website usernames and passwords".
   - The bullet also leaves out the regulator's finding. On 11 Dec 2025 the UK ICO fined LastPass £1.2 million over this breach and found "no evidence that hackers were able to unencrypt customer passwords" (https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined, fetched today).
   - As drafted, the bullet is unfair in both directions: it is vague about what was taken and silent on what stayed encrypted. Fix: R1.
2. **RoboForm, PRICING.** The draft says: "Business costs $3.33 per user per month billed annually, then renews at $39.95 per year."
   - "then renews at" reads like a price rise after an intro price. In fact $39.95 a year is the same $3.33 a month, and it is the list price.
   - The rendered page shows "Business SAVE 33%" and "New users: [script price] for the first year", so new buyers pay less than $3.33 in year one.
   - Fix: R2.

## Revision instructions

R1. **LastPass CONS.** Replace all three bullets with these three. Then add research rows L9 (update) and L11 (new) with the quotes below, and rerun source-check.
```
  - [2022 breach](https://blog.lastpass.com/posts/notice-of-recent-security-incident): an attacker copied vault backups; website URLs were unencrypted, passwords stayed encrypted.
  - The UK ICO [fined LastPass £1.2 million](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined) in December 2025 over the 2022 breach.
  - Teams caps out at 50 users and includes no SSO.
```
   - L9 quotes: "The threat actor was also able to copy a backup of customer vault data" ; "unencrypted data, such as website URLs"
   - L11 quote: "£1.2 million" ; "no evidence that hackers were able to unencrypt customer passwords"
   - Teams quotes (lastpass.com/pricing, rendered): "User limit Teams Up to 50 users" ; "Single sign-on (SSO) integration ... Teams Not included Business Limited to 3 apps"
   - The bullet "Static pricing page shows placeholders until scripts load." is a scoring input, not a buyer con. The Keeper card takes the same -2 and doesn't list it as a con. Dropping it keeps the two cards consistent.

R2. **RoboForm PRICING.** Replace the second sentence with: "Business lists at $3.33 per user per month ($39.95 a year), billed annually, and new users get a first-year discount."
   - Source: https://www.roboform.com/pricing-business, quotes "$3.33 /user/mo Billed annually" ; "for the first year Then renews at $39.95/yr"
   - Update the R1 resolution in research.md to say that $3.33 is the list price and renewal price.

R3. **LastPass PROS, first bullet.** The draft says: "Premium lists $3.00/month, shown at $1.50 during a 50% sale."
   - The sale is for new users only and ends in 9 days. The rendered page says: "This limited time discount offer expires on December 14, 2026. Advertised price valid for new users on their first year".
   - My render showed only $3.00 in the first price block, so the sale display also varies between loads.
   - Replace with: "Premium for individuals is $3.00/month, billed annually." Update research row L2 to match, and keep the expiry date in its notes.

R4. **LastPass WHY WE PICKED IT** (minor). Change "held back by cloud-only hosting and prices that load by script" to "held back by cloud-only hosting and lower pricing clarity". This matches the Keeper card's wording for the same deduction, and readers see the prices in a browser anyway.

R5. **RoboForm PROS, Premium** (optional, non-blocking). $2.49/month is the list and renewal price. The rendered page shows "$1.66 /mo" and "New users: $19.90 for the first year". If the line stays as is, add "list price" after "$2.49/month".

## Needs human input

1. **Rubric design, Security evidence** (for `rubrics.md`, not blocking this page). LastPass shows a gap in the rubric. It scores 8 on Security evidence, the same as RoboForm, Keeper and Dashlane, because the rule counts only open source code, zero-knowledge design and certifications. A confirmed vault-backup theft and a regulator's fine count for nothing. The rule was applied correctly. Whether incident history should cost points (for example, "minus 2 for a confirmed vault-data breach in the last 5 years") is a call for the user to make once in rubrics.md. If the user adopts that example rule, LastPass drops to 6 on Security evidence and 8.0 overall. It would then fall below Keeper (8.4) and Dashlane (8.1), and the order would change.
2. **Rubric wording, "paid prices ... in static page text"** (Pricing clarity; this answers audit-1-c's question).
   - I ran my own curl of lastpass.com/pricing today and stripped the scripts. The static FAQ has **no price**. Its questions are "Why choose LastPass?", "Are my passwords secure?", the free trial, the competitor comparison and "Free vs Premium".
   - Every plan card shows a `{LPTeams}`, `{LPBusiness}`, `{LPBusinessSSOMFA}`, `{LPPremium}`, `{LPFamilies}` or `{LPPlus}` placeholder.
   - The only dollar figure anywhere in the static text is one promo line on the personal Plus (password manager + VPN) card: "$42 (50% off)". That is a time-limited new-user sale on a bundle, not a list price for any plan the page compares.
   - Ruling: the -2 stands, and it matches Dashlane. Dashlane's static FAQ states its entry business price ("costs $8 per user per month"); LastPass's static text states no list price at all.
   - If the user reads the rule literally, so that any paid price counts, LastPass gets 10 on Pricing clarity and 8.9 overall. It stays #5 (RoboForm 9.0, Keeper 8.4), so the order doesn't change either way.
   - Suggested clause for rubrics.md: "list price of at least one scored plan; promo-only figures don't count."
3. **Screenshots** for RoboForm and LastPass (`[NEEDS HUMAN INPUT]` markers). Per the brief, these don't block the audit.

## Claim table

Counts are above. This table lists only the claims that are not VERIFIED.

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C-L9 | "attacker could "copy a backup of customer vault data."" | CONTRADICTED (wording): the source says the copy happened; "could" understates it and leaves out the encrypted/unencrypted split | https://blog.lastpass.com/posts/notice-of-recent-security-incident ; https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined | skipped | R1 |
| C-L2b | "Premium lists $3.00/month, shown at $1.50 during a 50% sale." | OUTDATED (time-limited): the sale is for new users only and ends Dec 14, 2026 | https://www.lastpass.com/pricing (rendered) | skipped | R3 |
| C-R1 | "Business costs $3.33 ... then renews at $39.95 per year" | VERIFIED figures, misleading sequence (counted as verified) | https://www.roboform.com/pricing-business (rendered: "SAVE 33%") | skipped | R2 |
| C-LW | "Best for policy control" / "Policy-heavy admins" | OPINION, supported by the 100+ policies quote | lastpass.com/pricing | skipped | OK |
| C-RW | "Best for small business" / "Small businesses" | OPINION, supported by the SSO and SCIM at $3.33 | roboform.com/pricing-business | skipped | OK |

Verified by hand:
- **LastPass prices** (Teams $4.25, Business $7.00, Business Max $11.00, Premium $3.00 list): my own Chrome render matches the cached render.
- **Research row L8:** the static curl HTML holds the `{LPTeams}`, `{LPBusiness}` and `{LPPremium}` placeholders and has 0 matches for "4.25". The static FAQ has no price; the only static dollar figure is the Plus promo "$42 (50% off)" (see Needs human input 2). The row is confirmed, and the -2 under Pricing clarity is correct.
- **LastPass features** (pricing compare table, fetched today):
  - Business includes 3 SSO apps; Business Max is unlimited.
  - Families for employees is on Business and Business Max but not Teams.
  - Shadow AI and SaaS discovery are on Business Max only.
  - Teams has 25 policies; Business has 100+.
  - Basic reporting creates "shareable audit trails".
- **LastPass directory sync:** both Entra ID and Okta use a SCIM API (directory-integration page).
- **RoboForm:**
  - SSO, SCIM, policies, RBAC, activity logs, "Comprehensive reports and audit", Family plan for 10+ licences, separate vaults, Enterprise self-hosting at 1,000+ users and custom pricing: pricing-business page.
  - Zero-knowledge design and the Secfault audit: security page.
  - Entra, Okta, Google Workspace, Ping and OneLogin: /business page.
  - Free plan on one device and Emergency Access: pricing-personal page.
  - Siber Systems: page footer.
- **Absence check (LastPass has no self-hosted vault):** my site search (`site:lastpass.com self-hosted on-premises`) found no LastPass self-host page. Third-party pages also describe LastPass as cloud-only. The check holds, and so does the FAQ line "LastPass and Dashlane run in the vendor's cloud".

## Audit results

3. Sources ✓ Primary vendor pages fetched today. ⚠ The Dec 2022 incident post now says "Please refer to the latest article". It is acceptable as the primary disclosure once R1 adds the ICO source.
4. Product claims ✓ Every RoboForm and LastPass feature matches its plan scope (Teams vs Business vs Business Max checked).
5. Competitor fairness ✗ The LastPass breach con is vague and one-sided (R1). Nothing else is manufactured.
6. Technical ✓ The zero-knowledge, SCIM and SSO descriptions are correct.
7. Outdated ⚠ The LastPass sale ends Dec 14, 2026 (R3).
8. E-E-A-T ⚠ Docs-based and transparent. Trust depends on R1.
9. Intent ✓ Both cards answer who each tool is for and what it costs.
10. SEO ✓ Scripts passed; anchors are descriptive.
11. AEO ✓ The FAQ "Bitwarden or LastPass?" answers directly and accurately.
12. GEO ✓ Specific prices and plan scopes. R1 adds a dated, citable incident fact.
13. Entities ✓ RoboForm (Siber Systems), LastPass, Microsoft Entra ID, PingOne/PingFederate.
14. Fluff ⚠ The LastPass "Static pricing page shows placeholders" con is not useful to a reader (R1).
15. Directness ✓
16. Human writing ✓
17. Repetition ✓ The two cards are distinct.
18. Listicle/structure ✓ Fields, order and lint all pass.
    - Rubric applied evenly. Free and entry access counts a personal plan under $4 for every tool (Bitwarden $1.65, LastPass $3.00).
    - The sales-only tier rule matches the even-rule note: LastPass Business Max has a price, so no deduction.
    - "Up to 50 users" on Teams is a maximum, not a minimum, so no deduction is right.
    - RoboForm's list prices are in the static HTML (only the sale price is scripted), so no -2 is right.
    - Ranking: RoboForm 9.0 and LastPass 8.5 are consistent.
19. Intro: N/A for this group.
20. Conclusion: N/A for this group.
21. FAQ ✓ Self-hosting and SSO answers about RoboForm and LastPass are accurate.
22. Links ✓ source-check: 0 broken. R1 adds the ICO link.

## Previous instructions check
N/A (cycle 1)

## Proposed additions to content.md
None

## Google crawler check
NOT RUN (no live URL provided)
