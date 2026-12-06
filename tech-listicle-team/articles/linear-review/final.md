---
title: "Linear review 2026"
seo_title: "Linear Review 2026: Pricing, Features and Verdict"
meta_description: "Linear review from official docs: cycles, boards, Git links, SAML and SCIM on Enterprise, pricing from $0 and hosted-only setup. Scored 8.8/10 on our rubric."
slug: linear-review
url: /linear-review/
canonical: https://thedevedit.com/linear-review/
category: productivity
content_type: review
structure: page-structures.md section 2
rubric: project-management-tools
author: Sameer Misger
tool: Linear
visit_url: https://linear.app/pricing
visit_label: linear.app
primary_keyword: linear review (proposed)
secondary_keywords: linear pricing, is linear free, linear app review, linear issue tracker, linear sso (proposed)
search_intent: commercial investigation (proposed)
target_audience: engineering and product leads choosing an issue tracker for a software team (proposed)
last_updated: 2026-12-07
prices_checked: Dec 07, 2026
item_count: 1
word_count: 791
revision: 0
research: research.md
---

# Linear review 2026

Linear is a hosted issue tracker for software teams, built around issues, projects, cycles and initiatives with Git links and rule-based automation. We read its docs and pricing pages to judge who it suits and where it falls short.

`// AT A GLANCE`

| Row | Value |
|---|---|
| Best for | Product engineering teams running cycles |
| Pricing from | $0; Basic $10/user/mo (yearly) |
| Free tier | Yes, 2 teams and 250 issues |
| Deployment | Hosted cloud only (US or EU) |
| SSO | Google on all plans; SAML on Enterprise |

`// VERDICT`

Linear suits software teams that want cycles, boards and Git-linked issues with little setup, provided hosted-only deployment and no custom issue fields are acceptable.

`// THE REVIEW`

### Why it scores well

Linear's [pricing page](https://linear.app/pricing) lists "Issues, projects, cycles, initiatives" on every plan, including a $0 tier. Its [security docs](https://linear.app/docs/security) say "Linear is compliant with GDPR, SOC 2 Type II, ISO 27001, FedRAMP, and HIPAA."

### Who it's for

Product and engineering teams that plan work in time-boxed cycles and want issues tied to merge requests.

### Standout features

- [Cycles](https://linear.app/docs/use-cycles) are "time-boxed periods" for a pre-defined set of work.
- Capacity "is calculated from the velocity of the previous three completed cycles" ([cycle docs](https://linear.app/docs/use-cycles)).
- "Nearly all views in Linear can be shown in board layout" ([board layout](https://linear.app/docs/board-layout)).
- [Timeline views](https://linear.app/docs/timeline) "visualize and manage projects across time."
- [Automations](https://linear.app/docs/automations) "run on a schedule or in response to supported events on issues."

### Integrations

GitLab, Slack, Microsoft Teams, Zendesk, Intercom and Salesforce, per the [pricing page](https://linear.app/pricing) and [GitLab docs](https://linear.app/docs/gitlab).

### Custom fields

Linear has custom statuses per team, but not custom issue fields. Its [Jira importer docs](https://linear.app/docs/jira-to-linear) say "data not included above like custom fields will not import to Linear."

`// PRICING`

| Plan | Price | What you get |
|---|---|---|
| Free | $0 | "Free for everyone": unlimited members, 2 teams, 250 issues |
| Basic | $10/user/mo, billed yearly | 5 teams, unlimited issues, unlimited file uploads, admin roles |
| Business | $16/user/mo, billed yearly | Unlimited teams, private teams and guests, Insights, Zendesk and Intercom |
| Enterprise | Custom | SAML and SCIM, audit log, IP restrictions; "Annual billing only" |

Prices as of December 2026 from the [pricing page](https://linear.app/pricing), which shows yearly rates only. The [billing docs](https://linear.app/docs/billing-and-plans) say "we offer either monthly or yearly options," but no monthly rate is shown.

`// PROS AND CONS`

**Pros**
- Free plan allows unlimited members.
- Basic costs $10 per user, billed yearly.
- US or EU data region choice.
- SOC 2 Type II and ISO 27001 listed.

**Cons**
- No custom issue fields.
- No self-hosted or open-source edition.
- SAML, SCIM and audit log need Enterprise.
- Monthly-billing rates are not published.

`// SCORE BREAKDOWN`

| Criterion | Weight | Score |
|---|---|---|
| Work tracking | 30% | 9.0 |
| Deployment options | 15% | 6.0 |
| Free and entry access | 15% | 10.0 |
| Pricing clarity | 15% | 8.0 |
| Admin and compliance | 25% | 10.0 |
| Total | 100% | 8.8 |

- Rule: Work tracking: all seven elements count for 10, minus 1 each missing (floor 5). Linear documents boards, cycles, timeline, a cycle graph with velocity, [merge request links](https://linear.app/docs/gitlab) and automation, but not custom issue fields.
- Rule: Deployment options: managed cloud, self-hosted, open-source edition; 6 = one. Linear is hosted only, with a US or EU data region.
- Rule: Free and entry access: 10 = a free tier plus a paid plan at or below $10 per user per month. Free has no end date and Basic is $10 billed yearly.
- Rule: Pricing clarity: from 10, minus 1 each for sales-only top tier, no entry price, unpublished add-on rates or annual-only entry terms. Enterprise is sales-only, and the [Salesforce add-on](https://linear.app/docs/salesforce) says "reach out to sales@linear.app to purchase licenses."
- Rule: Admin and compliance: minus 1 each missing of SSO, SCIM, permissions, audit logs, data residency, SOC 2 or ISO 27001. All six are documented, with [SAML](https://linear.app/docs/saml-and-access-control), [SCIM](https://linear.app/docs/scim) and the [audit log](https://linear.app/docs/audit-log) on Enterprise.

`// ALTERNATIVES`

- **[Jira](/jira-review/)**: Atlassian's work tracker with custom fields and workflows, for teams needing deep configuration.
- **Plane**: an open-source project tool with cycles, for teams that want self-hosting.
- **[More options](/jira-vs-linear/)**: Jira and Linear compared side by side from official docs and pricing.

`// FAQ`

**Is Linear free?**
Yes. The Free plan is "Free for everyone" with unlimited members, but it caps a workspace at 2 teams and 250 issues, per the [pricing page](https://linear.app/pricing).

**How much does Linear cost?**
Linear Basic costs $10 and Business $16 per user per month billed yearly, as of December 2026. Enterprise pricing is custom and "Annual billing only," per the [pricing page](https://linear.app/pricing).

**Can I self-host Linear?**
No. Linear runs only as a hosted service, and its [security docs](https://linear.app/docs/security) say "you can choose to store data in the United States or European Union."

**Does Linear support SSO?**
Yes. Google sign-in works on every plan, and SAML is "Available to workspaces on our Enterprise plan," per the [SAML docs](https://linear.app/docs/saml-and-access-control).

**Do Linear's AI features cost extra?**
Some do. The [AI credits docs](https://linear.app/docs/ai-credits) say "Using AI credits is opt-in" and that "Other Linear AI features are included in your plan."
