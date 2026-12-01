VERDICT: REVISE

# Audit 1: crowdstrike-vs-sentinelone/final.md (2026-11-15, speed mode)

Sources: CrowdStrike pricing, endpoint and Charlotte AI pages curled live today. SentinelOne pages are behind a Vercel checkpoint today, so the cache was used (all SentinelOne entries fetched 2026-11-15). Internal links: /endpoint-security-software/ 200, /security/ 200.

Verified OK: all CrowdStrike prices (Go $59.99/$7.99, Pro $99.99/$14.99, Enterprise $184.99/$19.99 from page JSON-LD), 100-device cap, 15-day trial scope (Prevent, Device Control, Express Support), 30-day refund, Windows/macOS/Linux, single sensor quote, Charlotte quote. SentinelOne $179.99, $229.99, Enterprise contact sales, 14-day and 90-day retention, partner-only, 5-100 workstations, deployment quote, roll back quote, offline quote, Windows rollback, "primarily SaaS based". Rubric math correct (8.7, 8.6). No excluded vendors. No em dashes. Paragraphs within limits.

## Fixes

1. [claim] SentinelOne FAQ names Linux, MacOS and Windows ("Best-in-industry coverage across Linux, MacOS, and Windows operating systems"); table understates it.
FIND: | Operating systems | Windows, macOS, Linux | Windows and Linux named in FAQ |
REPLACE: | Operating systems | Windows, macOS, Linux | Windows, macOS, Linux (per FAQ) |

2. [claim] Same OS fix in FAQ answer.
FIND: SentinelOne's FAQ covers Windows rollback and Linux servers, so check its support matrix for versions.
REPLACE: SentinelOne's FAQ names Linux, macOS and Windows, so check each vendor's support matrix for versions.

3. [claim] "One lightweight agent covers endpoints and identities" is not in today's cached endpoint page (source-check MISSING too). Page text supports correlation across endpoints and identities; FAQ supports "single-agent EPP+EDR".
FIND: Its [endpoint page](https://www.sentinelone.com/platform/endpoint-security/) says one lightweight agent covers both endpoints and identities.
REPLACE: Its [endpoint page](https://www.sentinelone.com/platform/endpoint-security/) describes correlating behavior across endpoints and identities, and its [FAQ](https://www.sentinelone.com/faq/) calls it a single-agent EPP and EDR solution.

4. [claim] Purple AI "automates triage, investigation and threat hunting" not found in today's cache (source-check MISSING). Page FAQ says "Purple AI is an agentic AI security analyst embedded in the Singularity Platform."
FIND: SentinelOne's [Purple AI page](https://www.sentinelone.com/platform/purple/) describes an agentic AI analyst that automates triage, investigation and threat hunting.
REPLACE: SentinelOne's [Purple AI page](https://www.sentinelone.com/platform/purple/) calls Purple AI "an agentic AI security analyst embedded in the Singularity Platform."

5. [claim] "MDR add-on: contact sales" is not verbatim on the pricing page; only Wayfinder MDR is named, with no price.
FIND: | Managed | Falcon Complete: contact sales | MDR add-on: contact sales |
REPLACE: | Managed | Falcon Complete: contact sales | Wayfinder MDR: no price listed |

6. [claim] "Cloud platform" for CrowdStrike is not stated on the pages checked; the quote is "single lightweight sensor and unified platform".
FIND: CrowdStrike runs Falcon as a cloud platform with one sensor per device.
REPLACE: CrowdStrike describes Falcon as one lightweight sensor on a unified platform, with no on-premises option listed on the pages we checked.

7. [claim] Same unsupported "cloud" wording in the table.
FIND: | Deployment | Cloud platform, single sensor | SaaS, on-premises, hybrid, air-gapped |
REPLACE: | Deployment | Single sensor, unified platform | SaaS, on-premises, hybrid, air-gapped |

8. [copy] SentinelOne /pricing/ redirects to /platform-packages/; cite the final URL (3 unique occurrences).
FIND: Singularity Complete lists "14 days of Data Retention" on its [pricing page](https://www.sentinelone.com/pricing/).
REPLACE: Singularity Complete lists "14 days of Data Retention" on its [pricing page](https://www.sentinelone.com/platform-packages/).
FIND: SentinelOne's [pricing page](https://www.sentinelone.com/pricing/) states "All purchases
REPLACE: SentinelOne's [pricing page](https://www.sentinelone.com/platform-packages/) states "All purchases
FIND: "Price displayed for 5-100 workstations" on its [pricing page](https://www.sentinelone.com/pricing/)
REPLACE: "Price displayed for 5-100 workstations" on its [pricing page](https://www.sentinelone.com/platform-packages/)
