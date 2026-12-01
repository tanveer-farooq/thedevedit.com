# Plan: dast-tools (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Scan coverage · Deployment options · Free and entry · Pricing clarity · Admin and compliance.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | burp-suite | Burp Suite | Bu | Best for pentesters and enterprise DAST | Scan coverage 10 · Deployment options 10 · Free and entry 10 · Pricing clarity 8 · Admin and compliance 8 (9.2) | B1–B3 |
| 2 | pentest-tools | Pentest-Tools.com | Pt | Best for small teams on a budget | Scan coverage 10 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 8 (9.1) | PT1–PT2 |
| 3 | beagle-security | Beagle Security | Be | Best for scheduled app and API tests | Scan coverage 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 6 (7.7) | BE1–BE2 |
| 4 | detectify | Detectify | De | Best for attack surface monitoring | Scan coverage 8 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 6 (7.7) | D1 |
| 5 | zap | ZAP | ZA | Best free open source scanner | Scan coverage 7 · Deployment options 8 · Free and entry 8 · Pricing clarity 10 · Admin and compliance 5 (7.3) | Z1–Z3 |
| 6 | rapid7-insightappsec | Rapid7 InsightAppSec | R7 | Best for per-app pricing | Scan coverage 6 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and compliance 5 (6.8) | R1–R2 |
| 7 | tenable-was | Tenable Web App Scanning | Te | Best for Tenable One users | Scan coverage 6 · Deployment options 8 · Free and entry 6 · Pricing clarity 9 · Admin and compliance 6 (6.8) | T1–T2 |

## Group split
- **A (#1–#3):** Burp Suite, Pentest-Tools.com, Beagle Security → reviews-a.md
- **B (#4–#5):** Detectify, ZAP → reviews-b.md
- **C (#6–#7):** Rapid7 InsightAppSec, Tenable Web App Scanning → reviews-c.md

## Notes for writers
- Refetch every source today before quoting; claim table is in research.md.
- Never name or link GitHub, GitHub Actions, CircleCI, Oracle, IBM, Snyk, Invicti, Acunetix. ZAP: link zaproxy.org only, not its GitHub repo.
- Tenable /buy shows two prices for 5 FQDNs ($3,578 and $6,790); recheck and state carefully.
- Burp Pro $499: page doesn't state the term; recheck before writing "per year".
- Missing rubric elements are "we found no … in its docs", never "it can't".
