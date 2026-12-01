# Plan: penetration-testing-tools (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Testing coverage · Automation · Free and entry · Pricing clarity · Team and admin.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | burp-suite | Burp Suite | Bu | Best for web app pentesting | Testing coverage 7 · Automation 8 · Free and entry 10 · Pricing clarity 9 · Team and admin 9 (8.5) | B1–B4 |
| 2 | projectdiscovery | ProjectDiscovery | PD | Best for template-based scanning | Testing coverage 8 · Automation 6 · Free and entry 10 · Pricing clarity 9 · Team and admin 8 (8.3) | PD1–PD3 |
| 3 | zap | ZAP | ZA | Best free web scanner | Testing coverage 7 · Automation 8 · Free and entry 8 · Pricing clarity 10 · Team and admin 6 (7.6) | Z1–Z4 |
| 4 | nessus | Nessus | Ne | Best for CVE vulnerability scans | Testing coverage 6 · Automation 4 · Free and entry 10 · Pricing clarity 10 · Team and admin 7 (7.3) | T1–T4 |
| 5 | nmap | Nmap | Nm | Best for network discovery | Testing coverage 6 · Automation 6 · Free and entry 8 · Pricing clarity 10 · Team and admin 6 (7.0) | N1–N2 |
| 6 | caido | Caido | Ca | Best lightweight web proxy | Testing coverage 6 · Automation 6 · Free and entry 8 · Pricing clarity 8 · Team and admin 5 (6.5) | C1 |
| 7 | metasploit | Metasploit | Me | Best for exploitation | Testing coverage 6 · Automation 4 · Free and entry 8 · Pricing clarity 8 · Team and admin 6 (6.4) | M1–M2 |

## Group split
- **A (#1–#3):** Burp Suite, ZAP, ProjectDiscovery → reviews-a.md
- **B (#4–#5):** Nmap, Nessus → reviews-b.md
- **C (#6–#7):** Caido, Metasploit → reviews-c.md

## Notes for writers
- Refetch every source today before quoting (brief Human input 12). Confirm the Burp Pro "$499" billing period on a page that loads today (portswigger.net/burp/pricing returned 404).
- Integrations: allowed names only. Never GitHub/GitHub Actions, CircleCI, Snyk, Semgrep, Elastic, Cloudflare. Don't link github.com or GHCR.
- Nessus Essentials is non-commercial only (5 IPs); say so wherever "free" appears.
- Missing rubric elements are "we found no … in its docs", never "it can't".
