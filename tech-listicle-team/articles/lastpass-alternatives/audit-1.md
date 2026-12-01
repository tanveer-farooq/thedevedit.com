VERDICT: REVISE

# Audit 1: lastpass-alternatives/final.md (2026-11-15, speed mode)

Sources: research-v2.md, source-check.md, vendor page cache fetched 2026-11-15 (tech-listicle-team/cache, index.json). All 14 vendor URLs fetched today.

## Checks
- Prices and plan cells: all verbatim-supported. Bitwarden Teams $4 / Enterprise $6 ("$ 4 per month / per user billed annually", "$ 6 per month / per user billed annually" on bitwarden.com/pricing/); Premium $1.65, Families $3.99; Passbolt $4.9 min 10; Enpass $1.99 / $3.99 / 25 items; RoboForm $3.33 and $39.95/yr; Dashlane "Custom Volume-optimized pricing". LastPass, Keeper, Dashlane prices correctly not stated. No summary-only cells.
- Passbolt "Self-hosted + cloud": supported ("Self-hosted Cloud-managed").
- KeePassXC "October 2026": supported ("21 October 2026").
- Rubric math: all 8 totals recompute correctly (9.5, 8.3, 8.2, 8.1, 8.0, 7.7, 6.7, 6.7). Sub-scores consistent with rubric text.
- Excluded vendors: none named. 1Password, NordPass, Proton Pass, Zoho Vault, ManageEngine absent. Duo, Yubico mentioned only as integrations from vendor text.
- Em dashes: none. Paragraphs: all within 2 sentences / 45 words.
- Links: /endpoint-security-software/ 200, /network-security-tools/ 200, /password-managers/ 404 (still carries a live URL after the pending marker).

## Fixes

1. [copy] Broken link left in after LINK PENDING marker.
FIND: password managers [LINK PENDING: /password-managers/] (https://thedevedit.com/password-managers/)
REPLACE: password managers [LINK PENDING: /password-managers/]

2. [claim] Bitwarden STAY line is contradicted by source: Bitwarden Enterprise lists "Free Families plan for all users", and "built-in ... add-ons" is self-contradictory; LastPass page lists "SaaS Monitoring & Protect" as a separate product.
FIND: - **STAY WITH LASTPASS IF:** Your team relies on LastPass Families for employees and its built-in SaaS monitoring add-ons.
REPLACE: - **STAY WITH LASTPASS IF:** Your team uses LastPass SaaS Monitoring & Protect, which Bitwarden's pricing pages do not list.

3. [claim] Enpass SSO statement is stronger than sources (only the pricing page was fetched).
FIND: You want SSO for the vault, which we found no Enpass docs for.
REPLACE: You want SSO for the vault, which the Enpass pricing page does not list.

4. [claim] Dashlane page says "Credential Risk Detection", not risk scoring.
FIND: You want phishing alerts and credential risk scoring next to the password vault.
REPLACE: You want phishing alerts and credential risk detection next to the password vault.

5. [copy] Duplicated verb in Enpass pricing line.
FIND: As of Nov 2026, Free stores ["Store up to 25 items in 1 vault"]
REPLACE: As of Nov 2026, Free lets you ["Store up to 25 items in 1 vault"]

6. [copy] "New-user pricing" is not the page's wording; the renewal sits next to the first-year sale price.
FIND:   - New-user pricing ["Then renews at $39.95/yr"](https://www.roboform.com/pricing-business).
REPLACE:   - The first-year sale price ["Then renews at $39.95/yr"](https://www.roboform.com/pricing-business).
