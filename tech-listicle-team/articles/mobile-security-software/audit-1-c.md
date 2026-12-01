VERDICT: REVISE

# Audit 1-c: mobile-security-software, tools #6-#7 (Sophos Mobile, Check Point Harmony Mobile)

Lint: 0 FAIL, 5 WARN (Check Point 162 words below card, warn only). Source check: 0 broken; sophos.com/en-us/products/mobile-control redirects to /en-us/products/mobile. Pages read from cache fetched 2026-11-15. Exclusions: Sophos and Check Point not on the list, no parent listed. PASS.

## Findings

1. Sophos admin score is wrong. The page has "Conditional access support Use device compliance status to help control access to business services", XDR export ("uploads Android, iOS, and ChromeOS data into Sophos Fusion's unified context lake, enabling Sophos XDR and MDR"), a unified console with endpoints, and compliance actions. Only the government/air-gapped option is missing, so Admin = 9, not 5. The con "no SIEM export or conditional access" is false.
   Sophos math: 8x0.3 + 10x0.15 + 8x0.15 + 8x0.15 + 9x0.25 = 2.4+1.5+1.2+1.2+2.25 = 8.55, so **8.6**.
2. Check Point threat score is wrong. The page has "Detects OS vulnerabilities (CVE)" plus phishing, MitM, jailbreak/root and malicious apps, so all five are covered: Threat = 10. It also has "Blocks infected devices from accessing corporate assets and resources" (conditional access), so Admin = 10 - 4 (no SIEM, no unified console stated, no gov option, no compliance enforcement) = 6.
   Check Point math: 10x0.3 + 6x0.15 + 6x0.15 + 8x0.15 + 6x0.25 = 3+0.9+0.9+1.2+1.5 = **7.5**.
3. "no sales call needed" (Sophos pro) is not on the page. The page offers a free 30-day trial and nothing else.
4. RERANK NEEDED (lead): Sophos at 8.6 lands between Zimperium (8.7) and CrowdStrike (8.4), so the order becomes Defender 9.5, Zimperium 8.7, Sophos 8.6, CrowdStrike 8.4, Jamf 8.1, Ivanti 7.8, Check Point 7.5. Move the Sophos review block to #3, renumber the `#N` badges and table rows, and update jump_to_tool. The edits below fix the text and scores only.
5. Sophos redirect: cite the final URL https://www.sophos.com/en-us/products/mobile (optional, same page).

## Fixes (find -> replace)

- `Threat coverage 8 · Platform coverage 10 · Deployment and BYOD 8 · Pricing clarity 8 · Admin and integration 5` -> `Threat coverage 8 · Platform coverage 10 · Deployment and BYOD 8 · Pricing clarity 8 · Admin and integration 9`
- `**Best for MDM plus MTD** · **7.6 /10**` -> `**Best for MDM plus MTD** · **8.6 /10**`
- `| Quote on request | No (30-day trial) | Cloud | Not documented | 7.6 |` -> `| Quote on request | No (30-day trial) | Cloud | Not documented | 8.6 |`
- `  - We found no SIEM export or conditional access in its docs.` -> `  - We found no government or air-gapped option in its docs.`
- `  - Free 30-day trial, no sales call needed.` -> `  - Free 30-day trial, plus Conditional Access and XDR feeds.`
- `- **WHY WE PICKED IT:** Sophos takes full platform marks and pairs MDM with MTD.` -> `- **WHY WE PICKED IT:** Sophos takes full platform marks, pairs MDM with MTD and feeds Sophos XDR.`
- `Threat coverage 9 · Platform coverage 6 · Deployment and BYOD 6 · Pricing clarity 8 · Admin and integration 5` -> `Threat coverage 10 · Platform coverage 6 · Deployment and BYOD 6 · Pricing clarity 8 · Admin and integration 6`
- `**Best for Check Point shops** · **7.0 /10**` -> `**Best for Check Point shops** · **7.5 /10**`
- `| Quote on request | No (free trial) | Cloud | Not documented | 7.0 |` -> `| Quote on request | No (free trial) | Cloud | Not documented | 7.5 |`
- `- **WHY WE PICKED IT:** Harmony Mobile scores well on threat coverage.` -> `- **WHY WE PICKED IT:** Harmony Mobile takes full marks on threat coverage, including ["Detects OS vulnerabilities (CVE)"](https://www.checkpoint.com/harmony/mobile-security/).`
- `  - Covers phishing, network, device and app threats.` -> `  - Covers phishing, network, device, app and OS vulnerability threats.`

## Verified OK
Sophos: single-licence quote, threat-defense quote, compliance quote, BYOD/COPE ownership models, OS list (iOS, iPadOS, Android, Windows, macOS, ChromeOS), Get pricing, 30-day trial, no published price, no jailbreak/root detection stated. Check Point: MitM, jailbreak/root and malicious-app quotes, phishing via downloads, Free Trial, no price, no OS list, no named MDM integrations. House rules: "We found no" cons, "As of Nov 2026" pricing, no excluded vendors.
