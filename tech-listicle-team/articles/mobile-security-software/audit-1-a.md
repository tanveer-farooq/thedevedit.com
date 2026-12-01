VERDICT: REVISE

# Audit 1-a: mobile-security-software (scope #1-#3, dek, short answer, quick picks, table, FAQ, E-E-A-T, intent), 2026-11-15

Lint: 0 FAIL, 5 WARN (meta 169 chars; MD INTEGRATIONS 3 items; word counts on #2/#5/#7). Source-check: 0 broken, 26/26 draft quotes OK.
Excluded vendors: Microsoft, CrowdStrike and Zimperium are clear (excluded-vendors.md says Microsoft is not excluded). No excluded names in scope.
Rubric math checked for all seven: 9.45->9.5, 8.65->8.7, 8.40, 8.05->8.1, 7.75->7.8, 7.55->7.6, 6.95->7.0. All correct.
Verified against today's cache: MD MTD docs (phishing, rogue Wi-Fi, iOS-only jailbreak, Android-only malware, vuln assessment, work profile, MAM, non-Microsoft EMM, GCC/GCC High/DoD, Tunnel, unified Defender portal, Conditional Access); Defender for Business $3.00 paid yearly, up to 300 users, one-month free trial; Zimperium quotes, ChromeOS, cloud/on-prem/air-gapped/FedRamp, MDM/SIEM/SOAR/XDR; Falcon for Mobile quotes, BYOD, Device Trust; Falcon Go/Pro/Enterprise prices, Mobile Device Protection, 15-day trial, no card.

## Issues
1. Zimperium con contradicts its own quoted feature. The page says it "Detects jailbreaks, rooting, and other compromises before granting access to corporate resources", which is access blocking. Admin goes 7 -> 8 (only unified console and compliance policies are missing), so the total goes 8.65 -> 8.90 = 8.9. The ranking does not change.
2. "Only tool here with on-prem and air-gapped options" claims more than the sources show: the other pages only fail to mention it. Say "documented".

## Fixes (find -> replace)
- `  - We found no conditional access blocking in its docs.` -> `  - We found no unified console with desktops in its docs.`
- `Threat coverage 10 · Platform coverage 10 · Deployment and BYOD 10 · Pricing clarity 6 · Admin and integration 7` -> `Threat coverage 10 · Platform coverage 10 · Deployment and BYOD 10 · Pricing clarity 6 · Admin and integration 8`
- `Pick Zimperium (8.7) for` -> `Pick Zimperium (8.9) for`
- `**Best for on-prem and FedRAMP** · **8.7 /10**` -> `**Best for on-prem and FedRAMP** · **8.9 /10**`
- `| Not documented | 8.7 |` -> `| Not documented | 8.9 |`
- `  - Only tool here with on-prem and air-gapped options.` -> `  - Only tool here with documented on-prem and air-gapped options.`
- `Zimperium is the only tool on this list with on-premises and air-gapped options.` -> `Zimperium is the only tool on this list that documents on-premises and air-gapped options.`

Lead: also update research.md row Z (Admin 8, 8.90) so it matches.
