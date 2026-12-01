VERDICT: REVISE

# Audit 1: splunk-alternatives/final.md (2026-11-15, speed mode)

Sources: research-v2.md, source-check.md (41/41 quotes OK), cache/ pages all fetched 2026-11-15 (allowed). Spot-checked by hand against cache: Datadog list price ($5 / $6 / $7.50 per 1M analyzed events), Wazuh Cloud Small ($571/mo, up to 100, 1 month), Graylog $15,000 / $18,000 and 10 GB/day, Sentinel 10 GB/day free for 31 days, Sentinel Azure portal end March 31, 2027, Rapid7 demo-only, Google "Contact sales for pricing", Graylog self-managed. All supported verbatim.

## Checks
- Prices and plan tables: every comparison-table cell traces to a cached vendor page; no summary-only cells.
- Rubric math: all 8 totals recompute exactly (8.4, 8.3, 8.0, 7.9, 7.9, 7.9, 7.6, 6.0). Tie order at 7.9 (CrowdStrike 8, Google 8, Sentinel 6 on data; then alphabetical) is correct.
- Claim strength: nothing stronger than sources; CrowdStrike "150x" is attributed as the vendor's own figure.
- Em dashes: none. Paragraphs: all at or under 2 sentences / 45 words.
- Internal links: /siem-tools/, /cloud-security-tools/, /endpoint-security-software/ return 200. Submit page stays [LINK PENDING].
- Excluded vendors: one hit. "Beats" is an Elastic product named in the Graylog integrations line. (SSPL is a license name inside a verbatim Graylog quote; left as is.)
- Lint "8 rows vs 7 reviews" is the Splunk reference row, intentional; not a blocker.

## Fixes (exact find -> replace)

1. [copy] Excluded vendor (Elastic Beats)
FIND: Graylog Open collects logs over Syslog, CEF, GELF, Beats and Netflow, and offers
REPLACE: Graylog Open collects logs over Syslog, CEF, GELF and Netflow, and offers
