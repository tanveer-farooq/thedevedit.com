# Research v2: Okta alternatives

Subject: Okta (workforce identity). Type: alternatives. All pages fetched 2026-11-15. Docs-based evaluation, nothing installed or tested.

## Excluded-vendor check

- Dropped by excluded-vendors.md: JumpCloud, Descope, WorkOS, Stytch (Twilio), Keycloak (Red Hat, CNCF project).
- Auth0 dropped: Okta owns it, so it is not an alternative.
- Also considered, cut: CyberArk Workforce Identity (okta-era URL now redirects to Palo Alto Networks "Idira" PAM page, no workforce pricing), AWS IAM Identity Center (scoped to AWS access; no price statement in fetched text).
- Kept: Microsoft Entra ID, OneLogin, authentik, FusionAuth, Zitadel, Google Cloud Identity, Ping Identity. None on the list.

## Rubric

| Criterion | Weight | Scoring |
|---|---|---|
| Workforce access features | 25% | SSO, MFA, directory, automated provisioning, conditional or adaptive access. 10 = all five, minus 1 each missing. |
| Deployment options | 15% | 10 = managed cloud and self-hosted; 7 = one. |
| Free and entry access | 20% | 10 = free tier plus a paid plan at $10/user/mo or $200/mo or less; 8 = one holds; 6 = neither. |
| Pricing clarity | 20% | From 10, minus 1 each: sales-only top tier, no published entry price, annual-only billing. |
| Integrations | 20% | 10 = catalog of thousands of prebuilt apps; 8 = catalog or SDK list of named apps; 6 = standards only. |

## Score sheet

| Tool | Access | Deploy | Free/entry | Clarity | Integr. | Total |
|---|---|---|---|---|---|---|
| Microsoft Entra ID | 10 | 7 | 10 | 9 | 10 | 9.35 -> 9.4 |
| OneLogin | 10 | 7 | 8 | 9 | 10 | 8.95 -> 9.0 |
| authentik | 10 | 7 | 10 | 9 | 8 | 8.95 -> 9.0 |
| FusionAuth | 8 | 10 | 10 | 9 | 8 | 8.90 -> 8.9 |
| Zitadel | 9 | 10 | 10 | 9 | 6 | 8.75 -> 8.8 |
| Google Cloud Identity | 10 | 7 | 8 | 9 | 8 | 8.55 -> 8.6 |
| Ping Identity | 9 | 10 | 6 | 8 | 6 | 7.75 -> 7.8 |

Notes: Entra clarity -1 annual ("paid yearly"). OneLogin -1 Enterprise "Call for Pricing"; no free plan. authentik self-hosted only; -1 annual. FusionAuth access 8: conditional access and directory sync not documented in fetched pages. Zitadel access 9: no conditional access found; integrations = protocols. Google Cloud Identity: Premium price not on the editions page (-1 entry price; free tier only). Ping: no published prices (-2), no free tier.

## Claim table

| ID | Claim | Source URL | Accessed | Evidence |
|---|---|---|---|---|
| OK1 | Okta Starter $6, Essentials $17 per user/month | https://www.okta.com/pricing/ | 2026-11-15 | "Our Starter Suite begins at $6 per user/month, and our Essentials Suite begins at $17 per user/month" |
| OK2 | Okta Workforce $1,500 annual minimum, billed annually | https://www.okta.com/pricing/ | 2026-11-15 | "$1,500 annual contract minimum required for Okta Workforce Identity" |
| OK3 | Okta Professional and Enterprise by quote | https://www.okta.com/pricing/ | 2026-11-15 | "For our Professional and Enterprise suites, we recommend contacting our sales team for a custom quote" |
| OK4 | Okta Customer Identity from $3,000/month | https://www.okta.com/pricing/ | 2026-11-15 | "required Enterprise base product at $3,000 per month, billed annually" |
| OK5 | Okta Integration Network 8,000+ | https://www.okta.com/integrations/ | 2026-11-15 | "Discover more than 8,000 ready-to-use, pre-built integrations" |
| OK6 | Okta Starter includes 5 Workflows | https://www.okta.com/pricing/ | 2026-11-15 | "Universal Directory 5 Workflows" |
| EN1 | Entra ID P1 $7 | https://www.microsoft.com/en-us/security/microsoft-entra-pricing | 2026-11-15 | "Microsoft Entra ID P1 Secure access for any identity with a market-leading cloud identity and access management solution. $7.00 user/month, paid yearly" |
| EN2 | Entra ID P2 $10 | https://www.microsoft.com/en-us/security/microsoft-entra-pricing | 2026-11-15 | "$10.00 user/month, paid yearly" |
| EN3 | Entra ID Free: MFA, unlimited SSO | https://www.microsoft.com/en-us/security/microsoft-entra-pricing | 2026-11-15 | "Get seamless, protected sign in experiences with MFA, unlimited SSO, and password self-service" |
| EN4 | M365 E3 includes P1 | https://www.microsoft.com/en-us/security/microsoft-entra-pricing | 2026-11-15 | "Microsoft 365 E3 includes Microsoft Entra ID P1" |
| EN5 | Entra Suite $12 | https://www.microsoft.com/en-us/security/microsoft-entra-pricing | 2026-11-15 | "Microsoft Entra Suite $12.00 user/month, paid yearly" |
| EN6 | P2 adds risk-based Conditional Access | https://www.microsoft.com/en-us/security/microsoft-entra-pricing | 2026-11-15 | "Risk-based Conditional Access" |
| EN7 | App gallery, thousands of apps | https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/overview-application-gallery | 2026-11-15 | "thousands of applications that make it easy to deploy and configure single sign-on (SSO) and automated user provisioning" |
| OL1 | OneLogin $3/$6/$10 | https://www.onelogin.com/product/pricing/ | 2026-11-15 | "Limited User Management $3 /user/month" |
| OL2 | OneLogin Business $10 | https://www.onelogin.com/product/pricing/ | 2026-11-15 | "Automation $10 /user/month" |
| OL3 | OneLogin Enterprise call for pricing | https://www.onelogin.com/product/pricing/ | 2026-11-15 | "Advanced User Management Call for Pricing" |
| OL4 | Thousands of prebuilt connectors | https://www.onelogin.com/product/pricing/ | 2026-11-15 | "Thousands of Prebuilt App Connectors" |
| OL5 | HR integrations | https://www.onelogin.com/product/pricing/ | 2026-11-15 | "HR Integrations (Workday, UKG, Namely, BambooHR)" |
| OL6 | SmartFactor adaptive auth | https://www.onelogin.com/product/pricing/ | 2026-11-15 | "SmartFactor Adaptive Authentication" |
| AK1 | authentik protocols | https://goauthentik.io/pricing/ | 2026-11-15 | "Supports OIDC , SAML , LDAP , SCIM , RADIUS , Kerberos , and Proxy" |
| AK2 | Enterprise $5 workforce | https://goauthentik.io/pricing/ | 2026-11-15 | "Workforce accounts $5 /user/month" |
| AK3 | No hosted version | https://goauthentik.io/pricing/ | 2026-11-15 | "We do not currently provide a hosted version of authentik" |
| AK4 | No support for open source | https://goauthentik.io/pricing/ | 2026-11-15 | "Community Discord No support Free" |
| AK5 | Enterprise Plus from $20k | https://goauthentik.io/pricing/ | 2026-11-15 | "Starting at $20k annually" |
| AK6 | Features stay open source | https://goauthentik.io/pricing/ | 2026-11-15 | "we will not move any features from the open source version to the enterprise version" |
| AK7 | Web-based RDP/SSH | https://goauthentik.io/pricing/ | 2026-11-15 | "Web-based RDP/SSH access" |
| AK8 | Integrations catalog | https://integrations.goauthentik.io/ | 2026-11-15 | "An integration is how authentik connects to third-party applications, directories, and other identi" |
| FA1 | Community free self-host | https://fusionauth.io/pricing | 2026-11-15 | "FusionAuth Community is free and unlimited" |
| FA2 | Starter $162/mo | https://fusionauth.io/pricing | 2026-11-15 | "Starter Starting at: $ 162 / mo" |
| FA3 | Essentials $2,970/mo | https://fusionauth.io/pricing | 2026-11-15 | "Essentials Starting at: $ 2,970 / mo" |
| FA4 | Starter adds advanced MFA | https://fusionauth.io/pricing | 2026-11-15 | "Starter adds Premium features including advanced MFA and application theming" |
| FA5 | Self-host free | https://fusionauth.io/pricing | 2026-11-15 | "Self-host FusionAuth on your own infrastructure for free" |
| ZI1 | Zitadel Free $0, 100 DAU | https://zitadel.com/pricing | 2026-11-15 | "Unlimited Organizations 100 Daily Active Users" |
| ZI2 | Pro $100/mo, 25,000 DAU | https://zitadel.com/pricing | 2026-11-15 | "US$ 100 /Month" |
| ZI3 | Feature set | https://github.com/zitadel/zitadel | 2026-11-15 | "SSO, MFA, Passkeys, OIDC, SAML, SCIM" |
| ZI4 | AGPL-3.0 | https://github.com/zitadel/zitadel | 2026-11-15 | "AGPL-3.0 license" |
| ZI5 | Self-host on Docker, Kubernetes | https://zitadel.com/docs/self-hosting/deploy/overview | 2026-11-15 | "Docker" |
| ZI6 | Data residency regions | https://zitadel.com/pricing | 2026-11-15 | "Data Residency: EU, US, Switzerland, Australia" |
| GC1 | Free and Premium editions | https://docs.cloud.google.com/identity/docs/editions | 2026-11-15 | "Cloud Identity offers a free subscription option and a premium option with additional enterprise features for larger organizations" |
| GC2 | SSO to third-party SAML apps | https://docs.cloud.google.com/identity/docs/editions | 2026-11-15 | "Set up SSO using Google as an IdP to access third-party SAML" |
| GC3 | 2-Step Verification in both | https://docs.cloud.google.com/identity/docs/editions | 2026-11-15 | "2-Step Verification" |
| GC4 | Context-Aware Access in Premium | https://docs.cloud.google.com/identity/docs/editions | 2026-11-15 | "Control access based on user and device context (Context-Aware Access)" |
| GC5 | Premium SLA | https://docs.cloud.google.com/identity/docs/editions | 2026-11-15 | "24x7 Chat and Email SLA 99.9%" |
| PI1 | Ping deployment models | https://www.pingidentity.com/en/platform/pricing.html | 2026-11-15 | "Choose from fully-managed cloud, self-managed on-prem, hybrid, and FedRAMP-authorized environments" |
| PI2 | Ping quote only | https://www.pingidentity.com/en/platform/pricing.html | 2026-11-15 | "Contact our sales team for a quote tailored to your requirements" |
| PI3 | Ping priced by identity count and type | https://www.pingidentity.com/en/platform/pricing.html | 2026-11-15 | "Our pricing tiers are structured predictably by identity count and type" |
| PI4 | Ping JIT privilege | https://www.pingidentity.com/en/platform/pricing.html | 2026-11-15 | "Deliver just-in-time (JIT) access for sensitive operations" |
| PI5 | Ping single-tenant cloud | https://www.pingidentity.com/en/platform/pricing.html | 2026-11-15 | "PingOne Advanced Identity Cloud is Ping’s single-tenant cloud platform" |

## Gaps

- Google Cloud Identity Premium per-user price: not on the editions page fetched today.
- AWS IAM Identity Center pricing: product and FAQ pages render without a price statement in curl text.
- Ping integration count not fetched; scored on standards only.
