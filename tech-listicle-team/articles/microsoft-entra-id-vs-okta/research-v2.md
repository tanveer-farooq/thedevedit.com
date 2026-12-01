# Research: Microsoft Entra ID vs Okta (v2, fresh fetches 2026-11-15)

Type: compare. Method: docs-based evaluation from official vendor pages only. Nothing tested hands-on.

## Excluded-vendor check
- Microsoft: allowed (only GitHub excluded among Microsoft products). Okta: not on the list. Auth0 (Okta-owned): not on the list, but left off the page to keep scope on workforce identity.
- No other vendor is named on the page.

## Rubric (same for both)
| Criterion | Weight | Entra ID | Okta | Rule |
|---|---|---|---|---|
| SSO and app catalog | 25% | 8 | 10 | 10 = 8,000+ prebuilt integrations documented; 8 = SAML/OIDC/password SSO documented, no catalog count fetched |
| Access policy and MFA | 20% | 9 | 9 | 9 = documented signal-based policy engine plus MFA |
| Directory and hybrid | 15% | 10 | 8 | 10 = first-party on-prem sync app plus cloud sync; 8 = AD/LDAP/HR unification documented |
| Price of entry | 20% | 9 | 7 | 9 = paid tier at or under $7/user/month, no stated minimum; 7 = $6 tier with $1,500 annual minimum |
| Free tier | 10% | 9 | 6 | 9 = free license tier; 6 = free developer plan only (10 MAU) |
| Ecosystem fit | 10% | 8 | 9 | 8 = centred on the Microsoft directory; 9 = vendor-neutral catalog |
| Total | 100% | 8.8 | 8.4 | weighted sum |

## Claim table
| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| E1 | Entra ID definition | https://learn.microsoft.com/en-us/entra/fundamentals/whatis | 2026-11-15 | "It's a cloud-based identity and access management service that provides authentication, policy enforcement, and protection for users, devices, apps, and resources." |
| E2 | Free license exists | https://learn.microsoft.com/en-us/entra/fundamentals/whatis | 2026-11-15 | "These licenses include Microsoft Entra ID Free, Microsoft Entra ID P1, Microsoft Entra ID P2" |
| E3 | P1 price | https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing | 2026-11-15 | "$7.00 user/month, paid yearly" |
| E4 | P2 price | https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing | 2026-11-15 | "$10.00 user/month, paid yearly" |
| E5 | Entra Suite price | https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing | 2026-11-15 | "Microsoft Entra Suite $12.00 user/month, paid yearly" |
| E6 | P2 adds ID Protection | https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing | 2026-11-15 | "Microsoft Entra ID Protection" |
| E7 | Conditional Access | https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview | 2026-11-15 | "Conditional Access is Microsoft's Zero Trust policy engine" |
| E8 | CA if-then | https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview | 2026-11-15 | "Conditional Access policies at their simplest are if-then statements" |
| E9 | Entra Connect hybrid | https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-azure-ad-connect | 2026-11-15 | "Microsoft Entra Connect is an on-premises Microsoft application designed to meet and accomplish your hybrid identity goals." |
| E10 | Cloud Sync option | https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-azure-ad-connect | 2026-11-15 | "Microsoft Entra Cloud Sync" |
| E11 | SSO definition | https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on | 2026-11-15 | "Single sign-on (SSO) lets users sign in once and reach many applications." |
| E12 | Password-based SSO | https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on | 2026-11-15 | "Password-based SSO works with apps that use" |
| O1 | Okta suite prices | https://www.okta.com/pricing/ | 2026-11-15 | "Our Starter Suite begins at $6 per user/month, and our Essentials Suite begins at $17 per user/month." |
| O2 | Core Essentials | https://www.okta.com/pricing/ | 2026-11-15 | "Core Essentials $14 per user/month" |
| O3 | Annual minimum | https://www.okta.com/pricing/ | 2026-11-15 | "$1,500 annual contract minimum required for Okta Workforce Identity." |
| O4 | Billed annually | https://www.okta.com/pricing/ | 2026-11-15 | "sold as suites on a per-user, per-month basis and are billed annually" |
| O5 | Starter includes SSO, MFA | https://www.okta.com/pricing/ | 2026-11-15 | "Includes: Single Sign-On Multi-Factor Authentication (MFA)" |
| O6 | Essentials adds | https://www.okta.com/pricing/ | 2026-11-15 | "Everything in Starter, plus: Adaptive MFA Privileged Access" |
| O7 | Free developer plan | https://www.okta.com/pricing/ | 2026-11-15 | "Create an Okta Integrator Free Plan and explore our APIs and SDKs for up to 10 monthly active users." |
| O8 | Professional by quote | https://www.okta.com/pricing/ | 2026-11-15 | "Professional Inquire for pricing" |
| O9 | Integration count | https://www.okta.com/integrations/ | 2026-11-15 | "Discover more than 8,000 ready-to-use, pre-built integrations" |
| O10 | Directory unification | https://www.okta.com/products/single-sign-on/ | 2026-11-15 | "Unify all existing directories (AD, LDAP, HR) into one central control plane." |
| O11 | Adaptive MFA biometrics | https://www.okta.com/products/adaptive-multi-factor-authentication/ | 2026-11-15 | "Okta Adaptive MFA supports a wide range of modern factors, including biometrics via Okta FastPass" |
| O12 | ThreatInsight | https://www.okta.com/products/adaptive-multi-factor-authentication/ | 2026-11-15 | "Enable Okta ThreatInsight to block" |

## Gaps / uncertain
- Okta free trial length not found (free-trial page is JS-rendered); pricing page says only "Start free trial".
- Entra app gallery count not fetched; Entra's SSO score rests on protocol docs.
- Okta help-center conditional-access URL returned 404; Okta policy claims use the Adaptive MFA product page.
- Entra ID Free feature limits not quoted; the docs only confirm the Free license exists.
- source-check.mjs reads research.md; this folder holds research-v2.md only (per job), so the script checks draft quotes, not this table.
