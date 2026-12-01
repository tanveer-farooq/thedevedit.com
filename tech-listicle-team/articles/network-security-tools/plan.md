# Plan: network-security-tools (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Network protection · Deployment options · Free and entry · Pricing clarity · Admin and compliance.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | netbird | NetBird | Nb | Best open source zero trust network | Network protection 8 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 10 (9.0) | N1–N2 |
| 2 | tailscale | Tailscale | Ts | Best managed WireGuard mesh | Network protection 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 10 (8.7) | TS1–TS2 |
| 3 | pfsense | pfSense | pf | Best firewall with deployment choice | Network protection 8 · Deployment options 10 · Free and entry 10 · Pricing clarity 10 · Admin and compliance 5 (8.2) | PF1 |
| 4 | twingate | Twingate | Tw | Best VPN replacement for small teams | Network protection 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 8 · Admin and compliance 8 (8.0) | TW1 |
| 5 | opnsense | OPNsense | OP | Best open source firewall with IPS | Network protection 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 10 · Admin and compliance 5 (7.6) | OP1–OP2 |
| 6 | zscaler | Zscaler | Zs | Best enterprise cloud security edge | Network protection 9 · Deployment options 6 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 5 (6.9) | Z1–Z2 |
| 7 | nessus | Tenable Nessus | Ne | Best network vulnerability scanning | Network protection 6 · Deployment options 6 · Free and entry 6 · Pricing clarity 9 · Admin and compliance 5 (6.2) | NS1–NS2 |

## Group split
- **A (#1–#3):** NetBird, Tailscale, pfSense → reviews-a.md
- **B (#4–#5):** Twingate, OPNsense → reviews-b.md
- **C (#6–#7):** Zscaler, Tenable Nessus → reviews-c.md

## Notes for writers
- Refetch every source today before quoting. NetBird and OPNsense Business prices are in EUR.
- Never name GitHub (Tailscale IdP list, NetBird repo link) or link github.com. Never name Cloudflare.
- Missing rubric elements are "we found no … in its docs", never "it can't".
- Nessus Essentials was not on fetched pages: don't claim a free edition unless refetched from an official page.
- Twingate security page returned 404 today: find the live trust URL before claiming SOC 2 or self-hosted connectors.
- Integrations not sourced yet: fetch each vendor's integrations docs; allowed names only (check excluded-vendors.md: no GitHub, Cloudflare, Akamai, Elastic, Sumo Logic, SolarWinds, PagerDuty).
