# CrowdStrike Falcon review, research v2

Subject: CrowdStrike Falcon. Type: review. Method: docs-based, no hands-on testing. Byline: TheDevEdit Editorial Team. All sources fetched 2026-11-15.

## Excluded-vendor check

CrowdStrike, Huntress, Wazuh and Microsoft are not on excluded-vendors.md. Marketplace partners named on crowdstrike.com (Airlock, Salt Security, Adaptiva, Nagomi) are not on the list, but are left out of the page to keep it short. Sophos left out: its site did not load for us today (timeout), so no fresh quote.

## Rubric (generic EDR rubric)

| Criterion | Weight | Rule | Score |
|---|---|---|---|
| Protection coverage | 30% | NGAV, device control, firewall, EDR, hunting, MDR all listed = 10 | 10 |
| Platform coverage | 20% | Windows, macOS, Linux = 8; +1 for Android/iOS; full marks need documented server/cloud workload detail on the pricing page | 9 |
| Entry cost and trial | 15% | Public entry price + trial without card = 9; free tier = 10 | 9 |
| Price transparency | 15% | All tiers priced = 10; -1 per contact-sales tier | 9 |
| Deployment and admin | 10% | Cloud console + single agent = 8; -1 SSO not documented on pages checked | 7 |
| Integrations | 10% | Marketplace with validated third-party tools = 7; public connector list count not checked = no extra | 7 |
| **Total** | | 3.0+1.8+1.35+1.35+0.7+0.7 | **8.9** |

## Claim table

| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| C1 | Falcon Go $7.99 per device billed monthly | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "per device, billed monthly" ; "$7.99" |
| C2 | Pro $14.99, Enterprise $19.99 monthly | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "$14.99" ; "$19.99" |
| C3 | Annual: Go $59.99, Pro $99.99, Enterprise $184.99 per device | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "per device, billed annually" ; "$184.99" |
| C4 | Complete is MDR, contact sales, with breach warranty | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "24/7 expert-led, AI-accelerated managed detection and response (MDR)" ; "CrowdStrike Breach Prevention Warranty" |
| C5 | 15-day trial, no card | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Our 15-day free trial provides access to CrowdStrike Falcon® Prevent (next-gen antivirus), CrowdStrike Falcon® Device Control, and Express Support." ; "No credit card required" |
| C6 | Go limited to 100 devices | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Purchases of Falcon Go are limited to a maximum of 100 devices." |
| C7 | OS support | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "The CrowdStrike Falcon® platform supports Windows, MacOS, and Linux operating systems." |
| C8 | Device control | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Provides the visibility and precise control required to enable safe usage of removable media devices such as USB, SD card, and Thunderbolt devices across your organization." |
| C9 | Mobile protection Android/iOS | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "prevents unauthorized access on Android and iOS devices" |
| C10 | Firewall from Pro | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Delivers simple, centralized host firewall management, making it easy to manage and control host firewall policies." |
| C11 | EDR in Enterprise | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Delivers continuous, comprehensive endpoint visibility and automatically detects and intelligently prioritizes malicious activity" |
| C12 | Threat hunting in Enterprise | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Partners you with a team of elite cybersecurity experts to hunt continuously within the Falcon platform" |
| C13 | Monthly billing available; 30-day refund on annual | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Falcon Go, Pro, and Enterprise are available with monthly billing." ; "You can cancel within 30 days for a full refund." |
| C14 | Express Support in Go, Pro, Enterprise | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Falcon Go, Pro, and Enterprise include Express Support." |
| C15 | Falcon Flex | https://www.crowdstrike.com/en-us/pricing/ | 2026-11-15 | "Access the entire CrowdStrike product portfolio. Swap modules annually." |
| C16 | One agent and console | https://www.crowdstrike.com/en-us/platform/ | 2026-11-15 | "Unify security and IT on one platform, with one agent and console to reduce complexity and cost." |
| C17 | MITRE 2025 result (vendor claim) | https://www.crowdstrike.com/en-us/platform/endpoint-security/ | 2026-11-15 | "100% detection, 100% protection, zero false positives in the 2025 MITRE ATT&CK® Enterprise Evaluations" |
| C18 | Gartner MQ leader 7th year (vendor claim) | https://www.crowdstrike.com/en-us/platform/endpoint-security/ | 2026-11-15 | "Named a Leader in the 2026 Gartner® Magic Quadrant™ for Endpoint Protection Platforms for the 7th year in a row." |
| C19 | Marketplace validated third-party tools | https://www.crowdstrike.com/en-us/marketplace/why-buy-on-crowdstrike-marketplace/ | 2026-11-15 | "All products – and vendors – that are purchasable via the Marketplace are screened, trusted, and validated to work with the CrowdStrike Falcon® platform." |
| C20 | Huntress fully managed by SOC | https://www.huntress.com/pricing | 2026-11-15 | "Every product is fully managed by our 24/7 human SOC." |
| C21 | Wazuh open source | https://wazuh.com/ | 2026-11-15 | "Free community support and trusted by thousands of enterprise users." |
| C22 | Defender for Business up to 300 users | https://learn.microsoft.com/en-us/defender-business/mdb-overview | 2026-11-15 | "Defender for Business is designed for small and medium sized business up to 300 users" |

## Gaps

- SSO for the Falcon console: not documented on the pages checked.
- Annual prices may include a seasonal discount (pricing page links a "Black Friday / Cyber Monday Deal"); monthly prices used as headline.
- MITRE and Gartner lines are CrowdStrike's own claims, attributed as such.
