# Research v2: LastPass alternatives

Accessed 2026-11-15. All sources are official vendor pages fetched today with curl. facts/ used only as a URL map (no password-manager entries existed).

## Candidates and exclusion check

| Candidate | Excluded-vendors.md | Result |
|---|---|---|
| Bitwarden | Not listed | #1 |
| Passbolt | Not listed | #2 |
| Keeper | Not listed | #3 |
| Enpass | Not listed | #4 |
| KeePassXC | Not listed (its code host is not named on the page) | #5 |
| RoboForm | Not listed | #6 |
| Dashlane | Not listed | #7 |
| 1Password, NordPass, Proton Pass, Zoho Vault, ManageEngine | Listed | Excluded, not named on page |

## Rubric

- Security evidence 25%: open source, zero-knowledge or local-only encryption, independent certification. 10 = three, 8 = two, 6 = one, 4 = none found.
- Admin and identity 25%: SSO, directory provisioning, roles or policies, audit or event logs. 10 = four, minus 2 each missing, floor 2.
- Deployment and data control 15%: 10 = self-hosted or local vault for any customer, 8 = self-hosting on some plans or sizes, 6 = vendor cloud only.
- Free and entry 15%: 10 = free plan plus a paid plan under $4/user/mo, or fully free; 8 = one; 6 = neither.
- Pricing clarity 20%: from 10, minus 2 paid prices not in static page text, minus 1 sales-only top tier, minus 1 user minimum.

## Score sheet

| Tool | Sec | Admin | Deploy | Free | Price | Total |
|---|---|---|---|---|---|---|
| Bitwarden | 10 | 10 | 8 | 10 | 9 | 9.5 |
| Passbolt | 6 | 10 | 10 | 8 | 8 | 8.3 |
| Keeper | 8 | 10 | 8 | 6 | 8 | 8.2 |
| Enpass | 6 | 8 | 10 | 10 | 8 | 8.1 |
| KeePassXC | 10 | 2 | 10 | 10 | 10 | 8.0 |
| RoboForm | 4 | 10 | 8 | 8 | 9 | 7.7 |
| Dashlane | 4 | 10 | 6 | 6 | 7 | 6.7 |
| LastPass (reference) | 6 | 6 | 6 | 8 | 8 | 6.7 |

## Claim table

| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| L1 | LastPass Free limited to one device type | https://www.lastpass.com/pricing | 2026-11-15 | "Limited to 1 device type." |
| L2 | LastPass Teams capped at 50 users | https://www.lastpass.com/pricing | 2026-11-15 | "Teams Up to 50 users" |
| L3 | LastPass base Business includes three SSO apps; unlimited SSO on Business Max | https://www.lastpass.com/pricing | 2026-11-15 | "in addition to the three included in the base Business plan" |
| L4 | LastPass prices are injected by script; static page shows placeholders | https://www.lastpass.com/pricing | 2026-11-15 | "{LPTeams} per user/mo" |
| L5 | LastPass zero-knowledge model | https://www.lastpass.com/pricing | 2026-11-15 | "LastPass zero-knowledge security model keeps your data private even from us." |
| B1 | Bitwarden Premium $1.65/mo, Families $3.99/mo, Teams $4, Enterprise $6 per user | https://bitwarden.com/pricing/ | 2026-11-15 | "Billed annually at $19.80" ; "Billed annually at $47.88" |
| B2 | Bitwarden free plan | https://bitwarden.com/pricing/ | 2026-11-15 | "Get basic password management today. Always free." |
| B3 | Bitwarden Teams: event logs, SCIM | https://bitwarden.com/pricing/ | 2026-11-15 | "Audit activity with event logs" ; "Automate provisioning with SCIM" |
| B4 | Bitwarden Enterprise: SSO, policies, self-host | https://bitwarden.com/pricing/ | 2026-11-15 | "Passwordless SSO integration" ; "Flexibility to self-host" |
| B5 | Bitwarden open source, zero-knowledge, Send | https://bitwarden.com/pricing/ | 2026-11-15 | "Open source security Zero-knowledge encryption" ; "Transmit data securely to anyone, even non-users, with end-to-end encryption." |
| B6 | Bitwarden certifications | https://bitwarden.com/pricing/business/ | 2026-11-15 | "holds certifications such as ISO 27001, SOC 2 Type II, and SOC 3" |
| B7 | Bitwarden Duo two-step | https://bitwarden.com/pricing/business/ | 2026-11-15 | "Organization two-step login via Duo" |
| P1 | Passbolt Community free, unlimited users, AGPLv3 | https://www.passbolt.com/pricing/pro | 2026-11-15 | "With unlimited users Open source under AGPLV3 license" |
| P2 | Passbolt Pro $4.9/user/mo, min 10 users | https://www.passbolt.com/pricing/pro | 2026-11-15 | "$4.9 /month per user Billed annually Minimum 10 users." |
| P3 | Passbolt Pro LDAP, SSO, activity log | https://www.passbolt.com/pricing/pro | 2026-11-15 | "Ldap provisioning (AD / OpenLdap) Single Sign On (SSO) with Microsoft, Google & OpenID" ; "Activity log (audit changes)" |
| P4 | Passbolt RBAC, CLI, open API, kdbx import | https://www.passbolt.com/pricing/pro | 2026-11-15 | "Browser extensions & CLI Open API Role Based Access Control" ; "Import / export (kdbx, csv)" |
| P5 | Passbolt install options | https://www.passbolt.com/pricing/pro | 2026-11-15 | "Turn-key installer Docker container Virtual Machine" |
| K1 | Keeper Business and Enterprise features | https://www.keepersecurity.com/pricing/business-and-enterprise.html | 2026-11-15 | "Includes encrypted vaults, shared team folders, role-based policies and basic two-factor authentication." ; "Adds advanced features like Single Sign-On (SAML 2.0), SCIM provisioning and advanced MFA options." |
| K2 | Keeper certifications | https://www.keepersecurity.com/pricing/business-and-enterprise.html | 2026-11-15 | "SOC 2 Type 2 and SOC 3 certified" ; "ISO 27001, 27017 and 27018 certified" |
| K3 | Keeper SIEM event feed | https://www.keepersecurity.com/pricing/business-and-enterprise.html | 2026-11-15 | "feed live event data into external SIEM products" |
| K4 | Keeper self-managed product, secrets manager | https://www.keepersecurity.com/pricing/business-and-enterprise.html | 2026-11-15 | "Self-Managed Keeper" ; "Secrets Manager" |
| K5 | Keeper personal plan: unlimited devices, emergency access | https://www.keepersecurity.com/pricing/personal-and-family.html | 2026-11-15 | "Unlimited devices and sync Secure record sharing Emergency access" |
| E1 | Enpass vault in your own cloud | https://www.enpass.io/pricing/ | 2026-11-15 | "Every plan keeps your vault in your own iCloud, Google Drive, OneDrive, Dropbox, Box, or other personal cloud" |
| E2 | Enpass free 25 items; Premium $1.99; Family $3.99 | https://www.enpass.io/pricing/ | 2026-11-15 | "Store up to 25 items in 1 vault" ; "$1.99 /month" ; "$3.99 /month" |
| E3 | Enpass business: SCIM, SIEM, policy | https://www.enpass.io/pricing/ | 2026-11-15 | "Admin Console SCIM provisioning SIEM integrations Policy enforcement" |
| E4 | Enpass TOTP | https://www.enpass.io/pricing/ | 2026-11-15 | "Integrated authenticator With one-time codes" |
| X1 | KeePassXC offline, no cloud | https://keepassxc.org/ | 2026-11-15 | "No cloud, no ads, no subscriptions." |
| X2 | KeePassXC GPLv3 | https://keepassxc.org/ | 2026-11-15 | "The source code is completely open source under the GPLv3 license" |
| X3 | KeePassXC ANSSI CSPN | https://keepassxc.org/ | 2026-11-15 | "KeePassXC 2.7.9 has been awarded a security Visa by the French National Cybersecurity Agency (ANSSI)." |
| X4 | KeePassXC encrypted file, any location | https://keepassxc.org/ | 2026-11-15 | "in an offline, encrypted file that can be stored in any location" |
| X5 | KeePassXC 2.8.0 release | https://keepassxc.org/ | 2026-11-15 | "KeePassXC 2.8.0 (Stable) released" |
| R1 | RoboForm Business $3.33/user/mo, renews $39.95/yr | https://www.roboform.com/pricing-business | 2026-11-15 | "$3.33 /user/mo" ; "Then renews at $39.95/yr" |
| R2 | RoboForm Business admin features | https://www.roboform.com/pricing-business | 2026-11-15 | "Single sign-on (SSO) integration SCIM provisioning Custom security policies Role-based access control" ; "Detailed activity logs" |
| R3 | RoboForm self-hosting 1,000+ users | https://www.roboform.com/pricing-business | 2026-11-15 | "Self-hosting model (available for 1,000+ user environments)" |
| R4 | RoboForm separate vaults, family plan | https://www.roboform.com/pricing-business | 2026-11-15 | "Separate personal and work password vaults" ; "(10+ paid licenses only)" |
| D1 | Dashlane Omnix Password Management features | https://www.dashlane.com/pricing | 2026-11-15 | "Integrate with SSO, SCIM, & more" ; "Try free for 14 days" |
| D2 | Dashlane SIEM, phishing detection | https://www.dashlane.com/pricing | 2026-11-15 | "Detect phishing risks in the browser" ; "Enforceable admin policies SIEM integration" |
| D3 | Dashlane Enterprise custom pricing | https://www.dashlane.com/pricing | 2026-11-15 | "Custom Volume-optimized pricing" |

## Gaps

- LastPass, Keeper and Dashlane load prices by script; no price figures in static HTML, so none are stated. The LastPass incident notice on its blog returned 403 to curl, so the 2022 breach is not cited.
- RoboForm personal and free plans not fetched; Keeper free plan not found.
- Passbolt and Enpass third-party certifications not on the fetched pages.
