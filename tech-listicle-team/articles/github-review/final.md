---
title: "GitHub review 2026"
seo_title: "GitHub Review 2026: Pricing, Plans and Verdict"
meta_description: "GitHub review 2026 from docs and pricing pages: pull requests, Actions, self-hosting, data residency, plan prices and a 10/10 score."
slug: github-review
url: /github-review/
canonical: https://thedevedit.com/github-review/
category: dev-tools
content_type: review
structure: page-structures.md section 2
rubric: code-hosting-platforms
author: Sameer Misger
tool: GitHub
visit_url: https://github.com/pricing
visit_label: github.com
primary_keyword: GitHub review
secondary_keywords: GitHub pricing, GitHub Team plan, GitHub Enterprise pricing, GitHub Enterprise Server, GitHub data residency
search_intent: commercial investigation
target_audience: engineering leads and platform teams choosing where to host code
last_updated: 2026-12-07
prices_checked: Dec 07, 2026
item_count: 1
revision: 1
research: research.md
word_count: 866
---

# GitHub review 2026

GitHub hosts Git repositories with pull requests, issues, Actions CI/CD, packages and code scanning, in the cloud or self-hosted. We read its docs and pricing pages to judge who it suits and where it falls short.

`// AT A GLANCE`

| Row | Value |
|---|---|
| Best for | Teams wanting hosting and CI together |
| Pricing from | $0 (Free); Team $4/user/mo |
| Free tier | Yes, unlimited private repositories |
| Deployment | Cloud, self-hosted server, data residency |
| SSO | SAML on Enterprise plan only |

`// VERDICT`

GitHub suits teams that want repositories, code review, CI/CD and security scanning in one service, with a free plan and published paid prices.

`// THE REVIEW`

### Why it scores well

GitHub documents all six hosting elements and all six admin controls the rubric checks. Its [plans docs](https://docs.github.com/en/get-started/learning-about-github/githubs-plans) offer "GitHub Enterprise Server, which is self-hosted", next to a cloud option with regional data residency.

### Who it's for

Teams that want code hosting, review and CI/CD in one place, and enterprises that must self-host or keep data in a chosen region.

### Standout features

- [Stacked pull requests](https://blog.github.com/changelog/2026-10-06-stacked-pull-requests-generally-available/) split big changes into parts you "review independently and merge together".
- [GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) is a built-in "continuous integration and continuous delivery (CI/CD) platform" ([our review](/github-actions-review/)).
- [Code scanning](https://docs.github.com/en/code-security/concepts/code-scanning/code-scanning) runs CodeQL, "the code analysis engine developed by GitHub".
- [GitHub Packages](https://docs.github.com/en/packages/learn-github-packages/introduction-to-github-packages) hosts npm, Maven, NuGet, RubyGems and Docker packages "privately or publicly".
- [Issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues) support sub-issues that "break down larger pieces of work into smaller issues".

### Integrations

The [integrations docs](https://docs.github.com/en/integrations/concepts/featured-github-integrations) list Visual Studio Code, Visual Studio, Jira Cloud, Slack and Microsoft Teams.

`// PRICING`

| Plan | Price | What you get |
|---|---|---|
| Free | $0 | Unlimited public and private repositories, $12 of Actions compute/month (2,000 Linux minutes), 500MB Packages storage |
| Team | $4/user/mo | Required reviewers, code owners, $18 of Actions compute/month (3,000 Linux minutes), 2GB Packages storage |
| Enterprise | $21/user/mo | SAML single sign-on, SCIM provisioning, data residency, $300 of Actions compute/month (50,000 Linux minutes) |
| Secret Protection | $19/active committer/mo | Add-on with secret scanning and push protection |
| Code Security | $30/active committer/mo | Add-on with code scanning for private repositories |
| Git LFS | $0.07/GiB storage, $0.0875/GiB transfer | Metered; 10 GiB storage and bandwidth included on Free, 250 GiB on Team and Enterprise |

Prices as of December 2026; the [upgrade docs](https://docs.github.com/en/billing/how-tos/manage-plan-and-licenses/upgrade-plan) let you "choose whether you want to pay monthly or yearly".

`// PROS AND CONS`

**Pros**
- Free plan includes unlimited private repositories.
- Team plan costs $4 per user per month.
- Self-hosted server and data residency options.
- CI minute and storage overage rates are published.

**Cons**
- SAML single sign-on needs Enterprise Cloud.
- Private-repo code scanning costs $30 per active committer monthly.
- Org audit log lists 180 days; streaming needs Enterprise.

`// SCORE BREAKDOWN`

| Criterion | Weight | Score |
|---|---|---|
| Code hosting capability | 30% | 10.0 |
| Deployment options | 15% | 10.0 |
| Free and entry access | 15% | 10.0 |
| Pricing clarity | 15% | 10.0 |
| Admin and compliance | 25% | 10.0 |
| Total | 100% | 10.0 |

- Rule: Code hosting capability: six elements, 10 = all six, minus 1 each missing (floor 5). All six are documented: Git repositories, [pull requests](https://docs.github.com/en/pull-requests/reference/pull-requests) with review, Actions CI/CD, Issues, Packages and code scanning.
- Rule: Deployment options: managed cloud, self-hosted server, dedicated or data-residency cloud; 10 = all three. GitHub.com, [Enterprise Server](https://docs.github.com/en/enterprise-server@3.22/admin/overview/about-github-enterprise-server) and Enterprise Cloud with data residency are all documented.
- Rule: Free and entry access: 10 = a free tier with private repositories plus a paid plan at or below $5 per user per month. Free includes private repositories and Team is $4 on the [pricing page](https://github.com/pricing).
- Rule: Pricing clarity: minus 1 each for a sales-only top tier, no published entry price, unpublished CI or storage rates, annual-only or minimum entry terms. None apply: Enterprise lists $21, the [Actions billing docs](https://docs.github.com/en/billing/concepts/product-billing/github-actions) publish minute and storage rates, and Team bills monthly.
- Rule: Admin and compliance: from 10, minus 1 each missing of six controls (floor 4). All found: [SAML SSO](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-saml-single-sign-on-for-your-organization/about-identity-and-access-management-with-saml-single-sign-on), SCIM, the [audit log](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization), [branch protection rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), data residency and [compliance reports](https://docs.github.com/en/enterprise-cloud@latest/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/accessing-compliance-reports-for-your-organization) including "SOC 2, Type 2".

`// ALTERNATIVES`

- **[GitLab](/github-actions-vs-gitlab-ci/)**: code hosting with built-in CI/CD, as SaaS, self-managed or single-tenant Dedicated.
- **Bitbucket**: Atlassian's code and CI/CD service, for teams that plan work in Jira.
- **Azure Repos**: Microsoft's version control with Git or centralized TFVC, for teams that need TFVC.

`// FAQ`

**Is GitHub free?**
Yes, with limits. The [plans docs](https://docs.github.com/en/get-started/learning-about-github/githubs-plans) give organizations "unlimited private repositories with a limited feature set" on Free. Protected branches and required reviewers in private repositories start on the $4 Team plan.

**How much does GitHub cost?**
Team costs $4 and Enterprise $21 per user per month as of December 2026. Security add-ons bill per active committer, and Actions usage past the included compute bills per minute, such as $0.006 on a standard Linux 2-core runner.

**Can GitHub be self-hosted?**
Yes. [GitHub Enterprise Server](https://docs.github.com/en/enterprise-server@3.22/admin/overview/about-github-enterprise-server) runs on a hypervisor "within your on-premises datacenter" or on AWS, Google Cloud or Azure. Version 3.22 has been generally available since September 2026, per the [changelog](https://blog.github.com/changelog/2026-09-08-github-enterprise-server-3-22-is-now-generally-available/).

**Where can GitHub store our data?**
In a region you pick, on Enterprise Cloud with [data residency](https://docs.github.com/en/enterprise-cloud@latest/admin/data-residency/about-github-enterprise-cloud-with-data-residency): the EU, Australia, the US or Japan. Your enterprise is "hosted on a dedicated subdomain of GHE.com".

**Does GitHub Enterprise include Copilot?**
For some customers so far. The [October 2026 changelog](https://blog.github.com/changelog/2026-10-28-github-enterprise-now-includes-access-to-github-copilot/) says customers working with an account team "get Copilot included with GitHub Enterprise for every licensed user", with self-serve access in stages. It "does not include monthly AI credits per seat"; see our [Copilot review](/github-copilot-review/).
