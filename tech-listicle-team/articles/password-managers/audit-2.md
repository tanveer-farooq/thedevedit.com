VERDICT: REVISE
CYCLE: 2 (delta audit, whole page)
E-E-A-T: 8/10 (Experience 6, Expertise 8, Authoritativeness 9, Trust 8)
GEMINI LAYER: SKIPPED (quota 0)
CRAWLER CHECK: NOT RUN (no live URL provided)
CLAIMS AUDITED: 24 (VERIFIED 21, NEEDS_SOURCE 1, OUTDATED 0, CONTRADICTED 0, UNVERIFIABLE 2, OPINION 0, MARKETING_CLAIM 0)

All evidence comes from pages fetched today (cache index shows 2026-12-05 11:01 to 11:51 UTC) or from my own curl of enpass.io/pricing-business/ today. lint 0 FAIL / 0 WARN and source-check 45/45 OK were taken as given.

## Blocking issues

1. **Enpass > WHO IT'S FOR: "…want vaults inside their own tenant at a low per-seat price."** The page no longer gives any Enpass price, and the US price is unverified (research E2/E4, revision-1). "Low per-seat price" is now a price claim with no source a reader can check. Fix: R1.
2. **Enpass > PRICING: "Premium and Business prices load by region, and Premium shows a first-year discount before its renewal rate."**
   - The Premium discount was seen only on the INR render ("with your discount, then ₹ 2,777.99"). "Your discount" may be specific to a region or offer, so it can't be stated as a general fact: UNVERIFIABLE.
   - The line also leaves out the billing basis that 1.4 requires. That basis is in static text and verified: "/user/month billed yearly" (https://www.enpass.io/pricing-business/).
   - Fix: R2.

## Revision instructions

R1 (blocking). Enpass WHO IT'S FOR. Replace the line with: "Microsoft 365 or Google Workspace companies that want business vaults kept inside their own tenant." Source: E6, https://www.enpass.io/business/ ("Encrypted vaults live in your organization's own Microsoft 365, Google Workspace…").

R2 (blocking). Enpass PRICING. Replace the line with: "As of Dec 2026, Enpass Free stores 25 items. Business is billed yearly per user at a price set by region; see its [pricing page](https://www.enpass.io/pricing-business/)." That is 25 words. The URL is not linked anywhere else on the page, and the anchor is 2 words. Source: E2 ("Store up to 25 items in 1 vault") and E4 ("/user/month billed yearly"). Optional, same pass: change the table cell to "Business, billed yearly; price set by region".

R3 (required, small). LastPass CONS bullet 1: "passwords stayed encrypted" claims more than the evidence. The LastPass post says the backup held "fully-encrypted sensitive fields such as website usernames and passwords". The ICO says only "There is no evidence that hackers were able to unencrypt customer passwords". Change to: "[2022 breach](…): vault backups copied; URLs unencrypted, passwords encrypted." (8 words). Sources: https://blog.lastpass.com/posts/notice-of-recent-security-incident and the ICO URL already cited.

R4 (non-blocking). LastPass CONS bullet 2: "over the breach in December 2025" can be read as a breach in December 2025. Change to: "UK ICO [fined LastPass £1.2 million](…) in December 2025 over the 2022 breach." (12 words; the ICO page says "following a 2022 data breach").

R5 (non-blocking, Say it once).
- RoboForm: the card lead and WHY WE PICKED IT both say "under $4 per user", and the short answer says it a third time. Change WHY sentence 1 to: "It ranks #3 of 7 on our rubric, strongest on admin controls and free and entry access." The score sheet has 10 on both.
- Bitwarden CONS: "$6 Enterprise plan" repeats the PRICING line. audit-1-a R6 asked only for the double space to be removed. Revert to "need the Enterprise plan". The $6 itself is verified on bitwarden.com/pricing/ ("Enterprise … $ 6 per month / per user billed annually").

R6 (non-blocking). The RoboForm quick-pick tag "BEST SMALL BUSINESS" doesn't match the card tag "Best for small business". The other two picks match their cards exactly. Change the card tag to "Best small business". "BEST FOR SMALL BUSINESS" would break the 20-character tab cap.

## Rulings

- **Enpass card without a price (the lead's question; the rule is page-structures 1.4 "Pricing", not 1.6).** A card can pass without a dollar figure. Sections 0 and 2.5 already tell writers to write "See pricing page" or "Not on fetched pages" rather than guess. But a price-free line still needs the other parts of the 1.4 field: the free tier, the entry plan with its billing basis, and where to see the price. R2 gives that line. The current line fails that test and also carries an unverifiable claim. Once R2 is applied, the US-price [NEEDS HUMAN INPUT] marker no longer blocks the page.
- **Enpass rubric after the change.** The 2-point Pricing clarity deduction applies evenly: the render shows a script-set regional price, not the static $1.99, which is the same test LastPass and Keeper failed. Ruling 5 holds. Free and entry access stays at 10. The static $1.99 default and the rendered ₹231.49 list price (about $2.60) both clear the under-$4 test. Even if a US render later shows a different price, the deduction stays, because the price would still be set by script.
- **Order.** The order is Bitwarden, Passbolt, RoboForm, Enpass, LastPass, Keeper, Dashlane everywhere: jump_to_tool, the short answer and the 3 quick picks (top 3), the table rows #1 to #7, the card numbers and headings, each card's "ranks #n of 7" wording, and the research.md score sheet and rank line. No stale "#3 Enpass", "level with" or "tied" wording remains. The FAQ makes no claims that depend on rank.
- **Shorter wordings in revision-1.**
  - audit-1-b R1 (LastPass cons): the facts and limits survived (copy confirmed, URLs unencrypted, the ICO fine and its amount, Teams capped at 50 users with no SSO). Only the hedge (R3) and the date order (R4) need touching.
  - audit-1-c R1 (Dashlane): the facts and limits survived. Phishing detection is now tied to the separate $4, sales-only package ("Credential Protection $4 Per user/month billed annually Contact Sales" and "Detect phishing risks in the browser" sit on the same card of dashlane.com/pricing). Dropping the weak and reused password detail loses no limit.
  - audit-1-a R3/R4: the table note is accurate. The PRICING line needs R2.

## Needs human input

1. **Enpass US prices (non-blocking once R2 is applied).** Load enpass.io/pricing-business/ and enpass.io/pricing/ from a US location and record the Business and Premium prices, plus any first-year and renewal figures. The static HTML also holds a hidden "$59.88 $17.96 for first 12 months" block, so a US first-year promo may exist. If the human supplies the prices, the writer can put a US price back. The score stays 8.9 either way, because the price is still set by script.
2. Screenshots for all 7 cards (already marked; they don't block the audit).
3. The rubric questions from cycle 1 (exact ties, the sales-only tier, open source scope, breaches) are settled by the lead's rulings 2 to 5 and the user's ruling of 2026-12-05. Nothing is open.

## Claim table (non-VERIFIED rows only)

| ID | Claim (quoted) | Status | Evidence (URL) | Gemini said | Resolution |
|---|---|---|---|---|---|
| C11 | Enpass WHO: "at a low per-seat price" | NEEDS_SOURCE | No US price verified (E2/E4) | skipped | R1: remove |
| C12 | Enpass PRICING: "Premium shows a first-year discount before its renewal rate" | UNVERIFIABLE | INR render only; "with your discount" may depend on region or offer | skipped | R2: remove |
| C16 | LastPass con: "passwords stayed encrypted" | UNVERIFIABLE (wording goes past the evidence) | https://ico.org.uk/…/password-manager-provider-fined ("no evidence that hackers were able to unencrypt") | skipped | R3: "passwords encrypted" |

All other delta claims are VERIFIED:
- Bitwarden: Enterprise $6; the FAQ's "Free organization" sharing
- RoboForm: $3.33 list and $39.95 a year; first-year discount for new users; Premium $2.49 list price
- the Enpass table cell and price note
- Passbolt "ties for the lead" (score sheet)
- LastPass: Premium $3.00 list; Teams "Up to 50 users" and SSO "Not included"; ICO £1.2 million
- Keeper: Enterprise "$6.00 … Request a Quote"
- Dashlane: Credential Protection $4 with Contact Sales; "ROLE-BASED ACCESS API & CLI"
- all rank wording

## Audit results

3. Sources ✓ Primary vendor pages plus the ICO, a regulator.
4. Product claims ✗ Enpass WHO and PRICING (R1, R2). The rest is accurate.
5. Competitor fairness ✓ The LastPass breach is now factual and balanced (small hedge in R3).
6. Technical ✓
7. Outdated ✓ The LastPass sale price is gone. The Enpass price is no longer stated.
8. E-E-A-T ⚠ 8/10. The page is transparent that it is docs-based, and the price note openly states the Enpass gap. Trust rises after R1 to R3.
9. Intent ✓ Commercial-investigation intent is met. The short answer and top picks fit the new order.
10. SEO ✓ (lint)
11. AEO ✓ The short answer still gives a direct #1 pick and two "pick X if" options.
12. GEO ✓ Prices are dated, and the reason Enpass has no price is stated where a reader can quote it.
13. Entities ✓
14. Fluff ✓
15. Directness ✓
16. Human writing ✓
17. Repetition ⚠ RoboForm "under $4" appears three times, and Bitwarden "$6" twice (R5).
18. Listicle and structure ⚠ The order is consistent. The Enpass PRICING field misses the 1.4 parts (R2). The quick-pick tag doesn't match the card tag (R6).
19. Intro ✓
20. Conclusion: none, which is correct.
21. FAQ ✓ The Bitwarden answer no longer repeats the PROS bullet. The SSO answer is accurate for Enpass and RoboForm.
22. Links ✓ 0 broken. The ICO link is new and works. R2 adds one new link to enpass.io/pricing-business/, which source-check already shows as 200.

## Previous instructions check

| Instruction | Status |
|---|---|
| audit-1-a R1 (Enpass rendered US price) | Fixed by the fallback: the render was done, but the region was wrong, so the item moved to human input as R1 allowed. |
| audit-1-a R2 (even static-price rule) | Fixed: 8.9, #4, re-ranked everywhere. |
| audit-1-a R3 (table note) | Fixed: new accurate wording. |
| audit-1-a R4 (Enpass PRICING line) | Not fixed: the line has no billing basis and an unverifiable clause (R2). |
| audit-1-a R5 (tie wording) | Fixed: the tie is gone and the Passbolt wording is true. |
| audit-1-a R6 (double space) | Fixed, but "$6" was added unasked and duplicates PRICING (R5, minor). |
| audit-1-a R7 (FAQ repeat) | Fixed. |
| audit-1-b R1 (LastPass cons) | Fixed in shorter words. The facts survived, apart from the hedge (R3). |
| audit-1-b R2 (RoboForm PRICING) | Fixed. |
| audit-1-b R3 (LastPass Premium) | Fixed. |
| audit-1-b R4 (LastPass WHY) | Fixed. |
| audit-1-b R5 (RoboForm Premium list price) | Fixed. |
| audit-1-c R1 (Dashlane phishing scope) | Fixed in shorter words. The scope and limits survived. |
| audit-1-c R2 (Keeper Enterprise quote) | Fixed. Verified: "$6.00 user / month billed annually … Request a Quote". |

## Proposed additions to content.md

None.

## Google crawler check

NOT RUN (no live URL provided)
