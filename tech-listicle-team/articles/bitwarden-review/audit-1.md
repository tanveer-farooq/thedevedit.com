VERDICT: REVISE

# Audit 1: bitwarden-review (2026-11-15, speed mode)

Pages fetched today: bitwarden.com/pricing/, /pricing/business/, /products/secrets-manager/, /help/directory-sync/, /help/password-manager-plans/.

## Checks
- Prices and plan table: every cell verbatim-supported on today's fetch ($1.65, $19.80, $3.99, $47.88, "6 premium accounts", "Unlimited sharing", "Unlimited collections", "Share credentials securely", "Audit activity with event logs", "Synchronize your existing directory", SCIM, "Enterprise policies", "Flexibility to self-host", "Free Families plan for all users", Secrets Manager $6.00/User/Month, unlimited secrets/projects, 20 machine accounts, $1 per additional). "Security reports and more" is on the Premium card. No summary-only cells.
- Integrations: Entra ID, Okta, Google Workspace, LDAP/Active Directory, GitLab, Jenkins, Kubernetes Operator all on vendor pages. GitHub Actions correctly left out.
- Excluded vendors: none named (Keeper, Dashlane, LastPass are not excluded).
- Rubric math: 2.375 + 1.9 + 1.8 + 1.35 + 0.85 + 0.75 = 9.025, rounds to 9.0. OK.
- Em dashes: 0.
- Links: /devops-security-tools/ 200. /keeper-review/, /dashlane-review/, /lastpass-review/ all 404 today; marked pending but still carry the raw URL.
- Paragraph rule: three FAQ answers have 3 sentences.

## Fixes (exact unique find -> replace)

1. copy: `[LINK PENDING: /keeper-review/] (https://thedevedit.com/keeper-review/)` -> `[LINK PENDING]`
2. copy: `[LINK PENDING: /dashlane-review/] (https://thedevedit.com/dashlane-review/)` -> `[LINK PENDING]`
3. copy: `[LINK PENDING: /lastpass-review/] (https://thedevedit.com/lastpass-review/)` -> `[LINK PENDING]`
4. copy: `Yes, the core Password Manager is free. Bitwarden's docs say the free plan includes` -> `Yes, Bitwarden's docs say the free plan includes`
5. copy: `Yes, on the Enterprise plan. Bitwarden supports any identity provider` -> `Yes, on the Enterprise plan, with any identity provider`
6. copy: `Yes, self-hosting is listed as an Enterprise plan feature. The Linux install guide uses Docker and Docker Compose.` -> `Yes, self-hosting is an Enterprise plan feature, and the Linux install guide uses Docker and Docker Compose.`
