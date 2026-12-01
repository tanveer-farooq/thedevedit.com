VERDICT: REVISE

# Audit 1: nessus-review (2026-11-15, speed mode)

Sources: tech-listicle-team/cache (all Tenable pages fetched 2026-11-15) plus live curl of tenable.com today. Links checked with curl today: /network-security-tools/ 200; /qualys-vmdr-review/, /rapid7-insightvm-review/, /openvas-review/ 404.

## Passed
- Prices $4,790 (Pro, 1 yr) and $6,790 (Expert, 1 yr) verbatim on /buy and /products/nessus. Multi-year lower rate supported (Pro 2 yr $9,330.95, 3 yr $13,637.54).
- 117K+ CVEs, 319K+ plugins, 450+ templates, CVSS v4/EPSS/VPR, CIS audits, Live Results, Raspberry Pi, VM install, 5 FQDNs: all verbatim.
- Pro/Expert table cells verbatim on /buy ("Unlimited vulnerability scanning", "Pre-built policies for configuration & compliance audits", "Configurable reports", "Web app scanning", "External attack surface discovery scanning").
- Rubric math: 2.85+1.4+1.275+1.2+0.9+0.6 = 8.225, rounds to 8.2. Correct.
- Excluded vendors: none (Tenable, Qualys, Rapid7, Greenbone). No em dashes.

## Issues
1. claim: Essentials page says Essentials is a "30-day free license", "Not intended for commercial use", with a "30-day delay" on plugin updates. Draft presents it as plain free with no term.
2. claim: Essentials page lists "Nessus Essentials Plus $199/year (Free for verified students and instructors)". Draft omits it, so "Paid plans ... starting at $4,790" is false and "Essentials fits students" is unsupported.
3. copy: WHY IT SCORES WELL bullet has 3 sentences.
4. link: alternative rows keep raw URLs to 404 pages next to [LINK PENDING]; remove them.

## Fixes (exact unique find -> replace)
- claim: `| Free tier | Yes, Essentials scans up to 5 IPs |` -> `| Free tier | Yes, Essentials is a 30-day non-commercial license for up to 5 IPs |`
- claim: `| Essentials | Free | Scans up to 5 IPs, for evaluations and small home networks |` -> `| Essentials | Free (30-day license) | Scans up to 5 IPs, not intended for commercial use |\n| Essentials Plus | $199 per year | Free for verified students and instructors |`
- claim: `Essentials fits students and home labs; Expert fits teams that also scan web apps.` -> `Essentials fits short evaluations and home labs, and Essentials Plus is free for verified students. Expert fits teams that also scan web apps.`
- claim: `  - Con: Paid plans are annual only, starting at $4,790.` -> `  - Con: Commercial use starts at $4,790 per year for Professional.`
- claim: `  - Con: Essentials caps scans at 5 IPs.` -> `  - Con: Essentials caps scans at 5 IPs, runs on a 30-day license and gets plugin updates on a 30-day delay.`
- claim: `  - Pro: Free Essentials edition for learning and testing.` -> `  - Pro: Free 30-day Essentials license for learning and testing.`
- claim: `Nessus Essentials is free. It scans up to 5 IPs and is meant for evaluations, proof-of-concept work or a very small home network.` -> `Nessus Essentials is a free 30-day license for non-commercial use that scans up to 5 IPs. Essentials Plus costs $199 per year and is free for verified students and instructors.`
- copy: `Professional includes unlimited scanning, so cost does not grow with asset count. Its price and missing SSO details pull the score down.` -> `Professional includes unlimited scanning, and price and missing SSO details pull the score down.`
- copy: ` [LINK PENDING: /qualys-vmdr-review/] (https://thedevedit.com/qualys-vmdr-review/)` -> ` [LINK PENDING: /qualys-vmdr-review/]`
- copy: ` [LINK PENDING: /rapid7-insightvm-review/] (https://thedevedit.com/rapid7-insightvm-review/)` -> ` [LINK PENDING: /rapid7-insightvm-review/]`
- copy: ` [LINK PENDING: /openvas-review/] (https://thedevedit.com/openvas-review/)` -> ` [LINK PENDING: /openvas-review/]`
