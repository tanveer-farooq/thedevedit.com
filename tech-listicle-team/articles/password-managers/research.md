# Research: password managers
Date: 2026-12-05

## Inputs

- slug: password-managers · url: /password-managers/ · content_type: tools · structure: page-structures.md section 1 (Cards layout)
- primary_keyword: password managers
- secondary_keywords (proposed): best password managers; business password managers; password manager for teams; self-hosted password manager. Reason: the list is built for team buyers and splits on self-hosting.
- search_intent: commercial (brief)
- target_audience (proposed): IT leads, security teams and small-business owners choosing a team password manager. Reason: the approved rubric weights admin, identity and deployment controls.
- item_count: 7 · author: Zaid Bin Ashraf (security) · rubric: password-managers (approved 2026-12-05)
- images: not set in brief; screenshots marked `[NEEDS HUMAN INPUT]` per Human input 5.

## Search intent and SERP notes

Commercial "best of" intent: readers expect a ranked list of 7 to 10 tools, a price table, free-plan notes and business features (SSO, SCIM, self-hosting). Common gaps in ranking pages: Dashlane's free plan still listed after it was retired in 2025, Keeper's free version left out, and no plan-level note on where SSO or self-hosting sits. Ahrefs was not used (no plan access for non-demo keywords).

## Methodology

- Inclusion: a password manager with shared vaults or a business plan, a public pricing page, a release or docs update in 2026, and not on `excluded-vendors.md`.
- Candidates: Bitwarden, Passbolt, Enpass, RoboForm, LastPass, Keeper, Dashlane, KeePassXC (source map: /lastpass-alternatives/ research, vendor sites, SERP). Every fact re-fetched today (curl or headless Chrome for script-loaded prices).
- Ordering: weighted total on the approved rubric below. Exact ties at the unrounded total break on the first criterion (lead ruling 2). After revision 1 no tie remains: Enpass dropped to 8.90 (Pricing clarity 7), so the Passbolt/Enpass tie clause is gone from the page.
- Not done: no install, no hands-on test, no vendor contact. Docs, pricing, trust and help pages only.

## Rubric

rubric: password-managers (copied word for word from tech-listicle-team/rubrics.md)

| Criterion | Weight | Rule |
|---|---|---|
| Security evidence | 25% | Open source code, zero-knowledge or local-only encryption, independent certification (SOC 2, ISO 27001 or a published third-party audit). 10 = three, 8 = two, 6 = one, 4 = none found. |
| Admin and identity | 25% | SSO, directory provisioning (SCIM or directory connector), roles or policies, audit or event logs. 10 = four, minus 2 each missing, floor 2. |
| Deployment and data control | 15% | 10 = self-hosted or local vault for any customer, 8 = self-hosting on some plans or sizes, 6 = vendor cloud only. |
| Free and entry access | 15% | 10 = free plan plus a paid plan under $4/user/month, or fully free; 8 = one holds; 6 = neither. |
| Pricing clarity | 20% | From 10: minus 2 if paid prices are not in static page text, minus 1 sales-only top tier, minus 1 user minimum. |

Even-rule notes: "sales-only top tier" is applied to any tier above the published plans that is bought only through sales (Bitwarden large-org quote, Passbolt Enterprise, Enpass Large Enterprises, RoboForm Enterprise, Keeper Enterprise "Request a Quote", Dashlane Omnix Enterprise). LastPass Business Max has a price and a "Subscribe now" button, so no deduction. "Open source" means an open source licence; Dashlane's public mobile code is under a non-commercial licence, so it is not counted.

## Score sheet (internal; never shown on the page)

| Tool | Security evidence | Admin and identity | Deployment and data control | Free and entry access | Pricing clarity | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Bitwarden | 10 (AGPL/open source B5, zero-knowledge B5, ISO 27001/SOC 2 B6) | 10 (SSO B4, SCIM B3, policies B4, event logs B3) | 10 (self-hosting free for any account B7) | 10 (free plan B2 + Premium $1.65 B1) | 9 (static prices; -1 large-org quote B8) | 9.80 | 9.8 |
| Passbolt | 10 (AGPL P1, E2E with user-held keys P6, SOC 2 Type II + Cure53 audits P7) | 10 (SSO P3, LDAP + SCIM P3, RBAC P4, activity log P3) | 10 (Community Edition self-hosted P1/P5) | 8 (free CE; Pro $4.9 not under $4 P2) | 8 (static; -1 Enterprise custom, -1 10-user minimum P2) | 9.30 | 9.3 |
| RoboForm | 8 (zero-knowledge R5, Secfault Security audit R5; not open source) | 10 (SSO, SCIM, policies, RBAC, activity logs R2) | 8 (self-hosting at 1,000+ users R3) | 10 (free single device R6 + Business $3.33 R1) | 9 (static; -1 Enterprise custom R3) | 9.00 | 9.0 |
| Enpass | 8 (local encryption E1/E5, ISO 27001 + SOC 2 Type II E5; app not open source) | 10 (SSO, SCIM, policy, event and audit logs E3) | 10 (vault in customer's own cloud, every plan E1) | 10 (free 25 items + Premium; static default $1.99 and rendered local price both under $4 equivalent E2) | 7 (-2 displayed prices are script-set by region, static $1.99 is a default, rulings 1 and 5; -1 Large Enterprises via sales E4) | 8.90 | 8.9 |
| LastPass | 8 (zero-knowledge L5, ISO 27001/SOC2 Type II L6; not open source) | 10 (SSO L3, SCIM directory sync L7, policies L4, reporting/audit trails L4) | 6 (vendor cloud only, see Absence checks) | 10 (Free plan L1 + Premium $3.00 list L2) | 8 (-2 prices load by script L8) | 8.50 | 8.5 |
| Keeper | 8 (zero-knowledge K2, SOC 2/ISO 27001 K2; not open source) | 10 (SAML SSO, SCIM, AD/LDAP, RBAC K1; activity reporting K3) | 8 (Self-Managed Keeper, separate product K4) | 10 (Keeper Free K6 + Business Starter $2 K5) | 6 (-2 script prices, -1 Enterprise via quote, -1 5-user minimum K5) | 8.40 | 8.4 |
| Dashlane | 8 (zero-knowledge D3, SOC 2 Type II D4; code public under non-commercial licence, not counted) | 10 (SSO, SCIM, policies D1; audit logs D5) | 6 (vendor cloud only, see Absence checks) | 6 (Free plan retired D6; entry $8 D1) | 9 (static in curl HTML; -1 Omnix Enterprise custom D2) | 8.10 | 8.1 |
| KeePassXC (also considered) | 10 (GPLv3 X2, offline encrypted file X1, ANSSI CSPN X3) | 2 (no admin features: single-user desktop app) | 10 | 10 (fully free) | 10 (no paid product) | 8.00 | 8.0 |

Rank (revision 1): Bitwarden, Passbolt, RoboForm, Enpass, LastPass, Keeper, Dashlane. KeePassXC fails inclusion (no shared vaults or business plan); rubric total 8.0 for reference.

## Excluded-vendor check

| Candidate | On excluded-vendors.md? | Result |
|---|---|---|
| Bitwarden, Passbolt, Enpass, RoboForm (Siber Systems), LastPass, Keeper, Dashlane, KeePassXC | No | Eligible |
| 1Password, NordPass, Proton Pass (Proton), Zoho Vault (Zoho), ManageEngine | Yes | Excluded, never named on the page |
| Integration names used: Entra ID, Okta, Google, Duo, Auth0, Keycloak, OneLogin, AD FS, OpenLDAP, Microsoft 365, Google Workspace, iCloud, OneDrive, Dropbox, Box, Nextcloud, Ping Identity, PingOne, PingFederate, Slack, Splunk, Microsoft Sentinel, ServiceNow, Azure, Yubico, KnowBe4 | No | Allowed. JumpCloud (listed on Bitwarden's and LastPass's pages) is excluded and left out. |

## Claim table

| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| B1 | Bitwarden Premium $1.65/mo billed annually; Families $3.99/mo; Teams $4 and Enterprise $6 per user/mo annual | https://bitwarden.com/pricing/ | 3 | 2026-12-05 | "Billed annually at $19.80" ; "Billed annually at $47.88" |
| B2 | Bitwarden free plan | https://bitwarden.com/pricing/ | 3 | 2026-12-05 | "Get basic password management today. Always free." |
| B3 | Bitwarden Teams: event logs, directory sync, SCIM | https://bitwarden.com/pricing/ | 3 | 2026-12-05 | "Audit activity with event logs" ; "Synchronize your existing directory" ; "Automate provisioning with SCIM" |
| B4 | Bitwarden Enterprise: SSO, policies, self-host | https://bitwarden.com/pricing/ | 3 | 2026-12-05 | "Passwordless SSO integration" ; "Enterprise policies" ; "Flexibility to self-host" |
| B5 | Bitwarden open source, zero-knowledge; Send | https://bitwarden.com/pricing/ | 3 | 2026-12-05 | "Open source security Zero-knowledge encryption" ; "Transmit data securely to anyone, even non-users, with end-to-end encryption." |
| B6 | Bitwarden certifications, annual code audits | https://bitwarden.com/compliance/ | 2 | 2026-12-05 | "ISO 27001 certification, SOC2 and SOC3 certifications, and HIPAA compliance" ; "Bitwarden completes annual source code audits and penetration tests for each client" |
| B7 | Bitwarden self-hosting free for any account; paid features need licence | https://bitwarden.com/help/licensing-on-premise/ | 1 | 2026-12-05 | "Self-hosting Bitwarden is free, however some features must be unlocked in your self-hosted instance with a registered license file." |
| B8 | Bitwarden large-organization quote; Directory Connector; Duo org 2FA | https://bitwarden.com/pricing/business/ | 3 | 2026-12-05 | "For large organizations" ; "using the standalone Directory Connector application" ; "Enable and enforce organization-wide two-factor authentication through Duo MFA." |
| B9 | Bitwarden SSO integrations | https://bitwarden.com/integrations/ | 3 | 2026-12-05 | "Authenticate users into Bitwarden using Microsoft Entra ID." ; "Authenticate users into Bitwarden using Keycloak." |
| P1 | Passbolt Community Edition free, unlimited users, AGPLv3 | https://www.passbolt.com/pricing/pro | 3 | 2026-12-05 | "Free With unlimited users Open source under AGPLV3 license" |
| P2 | Passbolt Pro $4.9/user/mo, annual, 10-user minimum; Enterprise custom | https://www.passbolt.com/pricing/pro | 3 | 2026-12-05 | "$4.9 /month per user Billed annually Minimum 10 users." ; "Custom Get a quote tailored to your requirements" |
| P3 | Passbolt Pro: LDAP, SSO, activity log, SCIM | https://www.passbolt.com/pricing/pro | 3 | 2026-12-05 | "Ldap provisioning (AD / OpenLdap) Single Sign On (SSO) with Microsoft, Google & OpenID" ; "Activity log (audit changes)" ; "Single Sign On (SSO) with AD FS" |
| P4 | Passbolt CE: CLI, open API, RBAC, kdbx import, Offline Mode beta | https://www.passbolt.com/pricing/pro | 3 | 2026-12-05 | "Browser extensions & CLI Open API Role Based Access Control" ; "Import / export (kdbx, csv)" ; "Offline Mode (BETA)" |
| P5 | Passbolt install: installer, Docker, VM (VM on Pro) | https://www.passbolt.com/pricing/pro | 3 | 2026-12-05 | "Turn-key installer Included in Community Edition" ; "Virtual Machine Not included in Community Edition" |
| P6 | Passbolt E2E encryption, private key control, open source | https://www.passbolt.com/security | 2 | 2026-12-05 | "End-to-end encryption 100% open source" ; "Full private key control" |
| P7 | Passbolt SOC 2 Type II (2021) and Cure53 audits | https://www.passbolt.com/security | 2 | 2026-12-05 | "In 2021 we got successfully audited for SOC 2 Type II." ; "fully audited by Cure53 in 2021" |
| P8 | Passbolt Cloud $5.4/user/mo billed monthly, 10-user minimum | https://www.passbolt.com/pricing/cloud | 3 | 2026-12-05 | "$5.4 /month per user Billed monthly Minimum 10 users." |
| E1 | Enpass vault in customer's own cloud, every plan | https://www.enpass.io/pricing/ | 3 | 2026-12-05 | "Every plan keeps your vault in your own iCloud, Google Drive, OneDrive, Dropbox, Box, or other personal cloud" |
| E2 | Enpass free 25 items; Premium and Family prices set by script (static defaults $1.99 and $3.99; Chrome render 2026-12-05 from our location showed INR: Premium ₹231.49 list, ₹138.89/month "with your discount, then ₹ 2,777.99, billed yearly"); US price not verified | https://www.enpass.io/pricing/ | 3 | 2026-12-05 | "Store up to 25 items in 1 vault" ; "$1.99 /month" ; "$3.99 /month" |
| E3 | Enpass Business: SSO, SCIM, policy, logs, SIEM, UEM/MDM | https://www.enpass.io/pricing-business/ | 3 | 2026-12-05 | "Automatic user provisioning via SCIM" ; "Single Sign-on (SSO)" ; "Event and audit logs" ; "UEM/MDM configurations for deployment" |
| E4 | Enpass Business price set by FastSpring script at load (static default $1.99; render showed ₹195.25/user/month; hidden block "$59.88 $17.96 for first 12 months"); US price not verified; Large Enterprises via sales; 30-day trial | https://www.enpass.io/pricing-business/ | 3 | 2026-12-05 | "/user/month billed yearly" ; "Large Enterprises Please contact sales" ; "Get started with a 30-day free trial." |
| E5 | Enpass local encryption; ISO 27001; SOC 2 Type II | https://www.enpass.io/security/ | 2 | 2026-12-05 | "Encryption and decryption always happens locally on your device." ; "Enpass (ISMS) is ISO/IEC 27001 certified." ; "SOC 2 Type II Audited" |
| E6 | Enpass MCP server for admin data; Microsoft 365 / Google Workspace vaults | https://www.enpass.io/business/ | 3 | 2026-12-05 | "AI-powered admin insights via the Enpass MCP server" ; "Encrypted vaults live in your organization's own Microsoft 365, Google Workspace, or other trusted environment" |
| R1 | RoboForm Business list (and renewal) price $3.33/user/mo = $39.95/yr billed annually; new users get a first-year discount (script-filled) | https://www.roboform.com/pricing-business | 3 | 2026-12-05 | "$3.33 /user/mo Billed annually" ; "Then renews at $39.95/yr" |
| R2 | RoboForm Business admin features | https://www.roboform.com/pricing-business | 3 | 2026-12-05 | "Single sign-on (SSO) integration SCIM provisioning Custom security policies Role-based access control" ; "Detailed activity logs" |
| R3 | RoboForm Enterprise: custom pricing; self-hosting at 1,000+ users | https://www.roboform.com/pricing-business | 3 | 2026-12-05 | "Customized, volume-based pricing" ; "Self-hosting model (available for 1,000+ user environments)" |
| R4 | RoboForm separate vaults; family plan with 10+ licences | https://www.roboform.com/pricing-business | 3 | 2026-12-05 | "Separate personal and work password vaults" ; "(10+ paid licenses only)" |
| R5 | RoboForm zero-knowledge; Secfault Security audit | https://www.roboform.com/security | 2 | 2026-12-05 | "All decryption happens on your device and not on our servers." ; "RoboForm has undergone thorough testing by Secfault Security." |
| R6 | RoboForm Free on a single device; Premium $2.49/mo annual | https://www.roboform.com/pricing-personal | 3 | 2026-12-05 | "Unlimited passwords on a single device" ; "Premium features, unlimited devices $2.49" |
| R7 | RoboForm SSO/SCIM identity providers | https://www.roboform.com/business | 3 | 2026-12-05 | "including Microsoft Entra, Okta, Google Workspace, Ping, and OneLogin" |
| L1 | LastPass Free limited to one device type | https://www.lastpass.com/pricing | 3 | 2026-12-05 | "Limited to 1 device type." |
| L2 | LastPass prices (rendered): Teams $4.25, Business $7, Business Max $11 per user/mo; Premium $3.00/mo billed annually (a 50% new-user first-year sale shows on some loads and, per audit-1-b, expires December 14, 2026; not used on the page) | https://www.lastpass.com/pricing | 3 | 2026-12-05 | "Teams Up to 50 users" ; "billed annually" (prices inject by script; figures read from the Chrome-rendered page, see L8) |
| L3 | LastPass base Business includes three SSO apps | https://www.lastpass.com/pricing | 3 | 2026-12-05 | "in addition to the three included in the base Business plan" |
| L4 | LastPass policies and reporting | https://www.lastpass.com/pricing | 3 | 2026-12-05 | "100+ advanced security policies" ; "Basic reporting allows admins to create shareable audit trails" |
| L5 | LastPass zero-knowledge model | https://www.lastpass.com/pricing | 3 | 2026-12-05 | "LastPass zero-knowledge security model keeps your data private even from us." |
| L6 | LastPass certifications | https://www.lastpass.com/security | 2 | 2026-12-05 | "LastPass holds third-party security certifications like ISO 27001, SOC2 Type II, SOC3, BSI C5, TRUSTe, and more." |
| L7 | LastPass directory sync via SCIM | https://www.lastpass.com/features/directory-integration | 3 | 2026-12-05 | "Through a SCIM API, our Microsoft Entra ID endpoint syncs user profiles from your consolidated cloud directory." ; "Automatically provision and deprovision from your single sign-on provider through a SCIM API." |
| L8 | LastPass static pricing HTML shows placeholders | https://www.lastpass.com/pricing | 3 | 2026-12-05 | Static curl HTML shows {LPTeams} placeholders where prices sit; the source-check cache holds the Chrome-rendered page with prices, so this row is checked by hand |
| L9 | LastPass 2022 breach: vault backup copied; URLs unencrypted, credentials encrypted | https://blog.lastpass.com/posts/notice-of-recent-security-incident | 2 | 2026-12-05 | "The threat actor was also able to copy a backup of customer vault data" ; "unencrypted data, such as website URLs" |
| L11 | UK ICO fined LastPass £1.2 million (Dec 2025); no evidence passwords decrypted | https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined | 4 | 2026-12-05 | "£1.2 million" ; "no evidence that hackers were able to unencrypt customer passwords" |
| L12 | LastPass Teams: up to 50 users, no SSO | https://www.lastpass.com/pricing | 3 | 2026-12-05 | "Teams Up to 50 users" ; "Teams Not included Business Limited to 3 apps" |
| L10 | LastPass Business Max AI tool discovery | https://www.lastpass.com/pricing | 3 | 2026-12-05 | "Discover AI tools used across your organization" |
| K1 | Keeper Enterprise: SCIM, AD/LDAP, SSO/SAML; quote-only | https://www.keepersecurity.com/pricing/business-and-enterprise.html | 3 | 2026-12-05 | "Advanced provisioning (SCIM, AD/LDAP, SSO/SAML)" ; "Enterprise Password Manager Request a Quote" |
| K2 | Keeper zero-knowledge; SOC 2, ISO; FedRAMP High | https://www.keepersecurity.com/pricing/business-and-enterprise.html | 3 | 2026-12-05 | "SOC 2 Type 2 and SOC 3 certified" ; "FedRAMP High and GovRAMP Authorized" ; "Zero-knowledge encryption" |
| K3 | Keeper SIEM feed needs ARAM add-on | https://www.keepersecurity.com/pricing/business-and-enterprise.html | 3 | 2026-12-05 | "Automatically feed live event data into external SIEM products ARAM required" |
| K4 | Self-Managed Keeper: Docker on Linux, air-gapped; separate tenant | https://www.keepersecurity.com/self-hosted-password-manager/ | 3 | 2026-12-05 | "Run Self-Managed Keeper on a 64-bit Linux machine running Docker in an on-premises, private cloud or fully air-gapped environment." ; "Self-Managed Keeper and Keeper Cloud are separate tenants." |
| K5 | Keeper Business Starter $2.00, Business $4.00, Enterprise $6.00 per user/mo annual (rendered); Starter for 5 to 10 users | https://www.keepersecurity.com/pricing/business-and-enterprise.html | 3 | 2026-12-05 | "Protection for 5–10 users" (prices script-loaded; read from Chrome-rendered page) |
| K6 | Keeper Free version after trial | https://www.keepersecurity.com/free-trial-vs-free-version.html | 3 | 2026-12-05 | "you’ll be downgraded to the Keeper Free Version with limited features and functionality" ; "Limited to 1 Mobile Device" ; "Limited to 10 Records" |
| K7 | Keeper Free: 10 records, one mobile device | https://www.keepersecurity.com/blog/2023/02/20/which-keeper-password-manager-plan-is-best-for-me/ | 2 | 2026-12-05 | "Storage for up to 10 passwords or passkeys on one mobile device" |
| K8 | Keeper Unlimited $3.58/mo ($42.99/yr), rendered | https://www.keepersecurity.com/pricing/personal-and-family.html | 3 | 2026-12-05 | "Unlimited devices and sync" (price script-loaded; read from rendered page) |
| K9 | Keeper integrations | https://www.keepersecurity.com/integrations/ | 3 | 2026-12-05 | "Use the Keeper Slack app to securely access vault cre" ; "Keeper SSO Connect unlocks a simplified login" |
| D1 | Dashlane Omnix Password Management $8/user/mo annual; SSO/SCIM; 14-day trial | https://www.dashlane.com/pricing | 3 | 2026-12-05 | "Integrate with SSO, SCIM, & more" ; "Try free for 14 days" ; "costs $8 per user per month (billed annually)" |
| D2 | Dashlane Omnix Enterprise custom, 50+ users; phishing detection | https://www.dashlane.com/pricing | 3 | 2026-12-05 | "Omnix Enterprise is built for organizations with more than 50 users" ; "Detect phishing risks in the browser" |
| D3 | Dashlane zero-knowledge architecture on every package | https://www.dashlane.com/pricing | 3 | 2026-12-05 | "Every package is built on our patented, zero-knowledge architecture" |
| D4 | Dashlane SOC 2 Type II audits | https://support.dashlane.com/hc/en-us/articles/32877605633042-9-Compliance-certifications | 1 | 2026-12-05 | "Dashlane undergoes annual SOC 2 Type II audits conducted by independent assessors." |
| D5 | Dashlane exportable audit logs, SCIM, RBAC | https://support.dashlane.com/hc/en-us/articles/32877605633042-9-Compliance-certifications | 1 | 2026-12-05 | "Admins can export detailed activity and audit logs" |
| D6 | Dashlane Free plan retired | https://support.dashlane.com/hc/en-us/articles/360001166969-Compare-Dashlane-personal-plans | 1 | 2026-12-05 | "Dashlane no longer offers or sells these plans: Dashlane Free" |
| D7 | Dashlane Premium $5.42/mo annual; passwordless for new users only; VPN | https://www.dashlane.com/pricing-personal | 3 | 2026-12-05 | "Passwordless login (currently new users only)" ; "VPN for the plan manager only" |
| D9 | Dashlane role-based access, API and CLI | https://www.dashlane.com/security | 3 | 2026-12-05 | "ROLE-BASED ACCESS API & CLI" |
| D8 | Dashlane SSO identity providers | https://www.dashlane.com/sso | 3 | 2026-12-05 | "(such as Azure, Okta, and Google Workspace)" |
| X1 | KeePassXC offline, no cloud (also considered) | https://keepassxc.org/ | 2 | 2026-12-05 | "No cloud, no ads, no subscriptions." |
| X2 | KeePassXC GPLv3 | https://keepassxc.org/ | 2 | 2026-12-05 | "The source code is completely open source under the GPLv3 license" |
| X3 | KeePassXC ANSSI CSPN | https://keepassxc.org/ | 2 | 2026-12-05 | "KeePassXC 2.7.9 has been awarded a security Visa by the French National Cybersecurity Agency (ANSSI)." |

## Absence checks

| Claim on the page | Pages checked (docs, pricing, help, trust, changelog) | Site search used | Result |
|---|---|---|---|
| LastPass offers no self-hosted vault (scoring only; Deployment 6; the page states "Cloud" only) | https://www.lastpass.com/pricing ; https://www.lastpass.com/security ; https://www.lastpass.com/trust-center ; https://www.lastpass.com/features/directory-integration ; release notes at lastpass.com/features/release-notes (returned 404, no changelog found) | `site:lastpass.com self-hosted on-premises LastPass server` | No self-host, on-prem or self-hosted text on any fetched page (grep for self-host, on-prem); site search returned no LastPass page. Holds. |
| Dashlane offers no self-hosted vault (scoring only; Deployment 6; the page states "Cloud" only) | https://www.dashlane.com/pricing ; https://www.dashlane.com/business-password-manager ; https://support.dashlane.com/hc/en-us/articles/32877451371154-5-Enterprise-features (security overview, help) ; https://www.dashlane.com/security ; https://trust.dashlane.com/ | `site:dashlane.com self-hosted on-premises deployment` | Only "self-hosted" text is the AI Advisor model running inside Dashlane's enclave, and a white-paper heading for a self-hosted SSO connector; no self-hosted vault. Holds. |
| Keeper has no free plan (checked before scoring) | https://www.keepersecurity.com/pricing/personal-and-family.html ; business pricing ; https://www.keepersecurity.com/free-trial-vs-free-version.html | `site:keepersecurity.com free plan password manager free version` | Claim does NOT hold: Keeper Free exists (K6, K7). Scored 10 on Free and entry access; the page names Keeper Free. |

## Rulings

Lead rulings, revision 1 (2026-12-05):
1. Enpass price: render with a browser UA and state the shown price; if the rendered price isn't in static text, apply the same 2-point deduction as LastPass and re-rank. Result: the Chrome render (browser UA) showed region-set INR prices, not the static $1.99, so Pricing clarity drops to 7 and Enpass to 8.9, #4 behind RoboForm. US price not verifiable from here: marked [NEEDS HUMAN INPUT] on the card.
2. Exact ties at the unrounded total break on the first criterion and are explained on the page in words. No tie remains after ruling 1.
3. Keeper Enterprise (published price, quote-only purchase) counts as a sales-only top tier; Keeper Commander (admin CLI/SDK) does not count as open source code. Order stands.
4. Breaches are not a rubric criterion. LastPass 2022 breach stated in the cons as audit-1-b R1 gives it, with no score effect.
5. The static-price rule counts only a list price of at least one scored plan; promo-only figures don't count.

## Gaps and open questions

- LastPass and Keeper load prices by script; figures come from the Chrome-rendered pages (L8, K5). source-check may need a rendered fetch.
- Open for the user: Enpass US prices (Business, Premium, first-year and renewal) need a check from a US location. Per audit-2 ruling, the card states no price (free tier, billing basis and a link to the pricing page), so the [NEEDS HUMAN INPUT] marker was removed in revision 2. The Pricing clarity deduction stands either way.
- KeePassXC fails inclusion (no shared vaults or business plan); rubric total 8.0 for reference.
- Screenshots for all 7 cards: `[NEEDS HUMAN INPUT]` markers.
- Listing CTA submit URL not set: `[LINK PENDING]`, as on /automation-testing-tools/.

## Internal link candidates

- /bitwarden-review/ (anchor "Bitwarden review") (live)
- /lastpass-alternatives/ (anchor "LastPass alternatives") (live)
- /okta-alternatives/ (anchor "Okta alternatives") (live)
- /microsoft-entra-id-vs-okta/ (anchor "Entra ID vs Okta") (live)
