VERDICT: REVISE

# Audit 1-b: mobile-security-software, tools #4-#5 (2026-11-15, group mode, speed)

Lint: 0 FAIL, 5 WARN (Jamf/Ivanti not in WARN list except none; INTEGRATIONS warn is Defender, out of scope). Source-check: 0 broken, Ivanti URL redirects.
Exclusions: Jamf and Ivanti are not on excluded-vendors.md (parents checked). OK.
Rubric math: Jamf 2.7+1.2+0.9+1.5+1.75=8.05 -> 8.1 OK. Ivanti 2.7+1.2+1.2+0.9+1.75=7.75 -> 7.8 OK.
Verified against cache (fetched today): Jamf pricing $5.75/mobile device/mo, annual, 25-device min, 14-day trial, iOS/iPadOS/visionOS/watchOS/tvOS/Android, Cloud-only: OK. Jamf Protect quotes (phishing..., dangerous permissions, ZTNA, SIEM) and Google SecOps/Splunk/Sentinel: OK. Ivanti quotes (phishing real-time, no user action, disabling MTD, threat assessment score), no local servers, corporate and employee-owned, Contact Sales/no price: OK.

## Issues
1. Jamf con "We found no BYOD or MAM option in its docs" is contradicted: jamf.com/products/jamf-pro/ (powers Jamf for Mobile) says "zero-touch deployment for your users — including BYOD".
2. Ivanti con "Needs Ivanti MDM; no on-prem option" is stronger than source: page says it "integrates with Ivanti mobile device management", does not say required, and links a datasheet titled "In The Cloud or On-Premises".
3. Ivanti links use the redirecting URL; source-check says cite the final URL (all occurrences, incl. compare table row #5).

## Fixes (find -> replace)
- `  - We found no BYOD or MAM option in its docs.` -> `  - BYOD is documented for Jamf Pro, but the Jamf Protect page names no BYOD threat features.`
- `  - Needs Ivanti MDM; no on-prem option.` -> `  - Built to run with Ivanti MDM.`
- REPLACE ALL `https://www.ivanti.com/products/mobile-threat-defense` -> `https://www.ivanti.com/autonomous-endpoint-management/mobile-threat-defense`
