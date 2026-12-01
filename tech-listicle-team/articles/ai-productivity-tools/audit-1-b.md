VERDICT: REVISE

# Audit 1-b: ai-productivity-tools, tools #4-#5 (Reclaim.ai, ClickUp)

Checked against cache pages fetched 2026-11-15 01:53 (reclaim.ai/pricing = cache/59cf4012956d97b9.txt; clickup.com/pricing = cache/2bbb3b4939a2f00e.txt). Lint: 0 FAIL, 4 WARN (Reclaim INTEGRATIONS 9 items is in scope). No excluded vendors in scope.

Verified OK: all Reclaim quotes (Habits, Focus Time, Claude connection), Reclaim prices $10/$12, $15/$18, $22 yearly only, SSO & SCIM on Enterprise, integrations list. ClickUp: "No credit card required", 500 credits/workspace, "Unlimited AI Notetaker", HIPAA with BAA, US/EU/APAC residency, SCIM and audit trails on Enterprise/Max, SOC 2 and ISO 27001, $9/$17/$100, Custom Enterprise, $10 per 10K credits, Google SSO on Business.

## Issues

1. Reclaim (claim): the pricing page lists "AI Assistant (LLM chat)" ("Chat with your AI Assistant to plan, prioritize, and optimize your schedule"). The con "no ... AI chat" is false, and AI features must rise 7 -> 8.
2. Reclaim (claim, rubric): the page sells Attendee User add-ons ("Additional 10 AUs in Enterprise: $18/month"). That is an add-on on top, so pricing clarity 10 -> 9, and "full marks on pricing clarity" is wrong. New total: 2.4 + 1.5 + 1.5 + 1.35 + 1.5 = 8.25 -> 8.3.
3. ClickUp (claim, rubric): the page names Google Drive, OneDrive, Gmail, Microsoft Teams and Slack ("and much more") under Connected Search. Integrations is 8 (three to five), not 6. The card also has no INTEGRATIONS bullet. New total: 2.1 + 1.2 + 1.5 + 1.2 + 2.25 = 8.25 -> 8.3.
4. Ranking: Reclaim and ClickUp now tie at 8.3, both still below Fathom 8.4 and above Todoist 7.3. The lead decides the tie-break. These fixes keep the current order.
5. Reclaim INTEGRATIONS names 9 items (copy, lint WARN). Trim it to 8.

## Fixes (exact find -> replace)

- claim: `| No (Enterprise $22/seat/mo) | 8.1 |` -> `| No (Enterprise $22/seat/mo) | 8.3 |`
- claim: `**Best for AI calendar scheduling** · **8.1 /10**` -> `**Best for AI calendar scheduling** · **8.3 /10**`
- claim: `Reclaim takes full marks on integrations, entry access and pricing clarity.` -> `Reclaim takes full marks on integrations and entry access.`
- claim: `  - We found no meeting notes or AI chat on its pricing page.` -> `  - We found no meeting notes on its pricing page.`
- claim: `- **SCORE BREAKDOWN:** AI features 7 · Integrations 10 · Free and entry 10 · Pricing clarity 10 · Admin and data 6` -> `- **SCORE BREAKDOWN:** AI features 8 · Integrations 10 · Free and entry 10 · Pricing clarity 9 · Admin and data 6`
- copy: `paid plans add Todoist, Asana, ClickUp, Jira and Linear, per [Reclaim's pricing page]` -> `paid plans add Todoist, Asana, Jira and Linear, per [Reclaim's pricing page]`
- claim: `| Yes (Business, Google SSO) | 8.0 |` -> `| Yes (Business, Google SSO) | 8.3 |`
- claim: `**Best for AI in project work** · **8.0 /10**` -> `**Best for AI in project work** · **8.3 /10**`
- claim: `- **PRICING:** As of Nov 2026, Free Forever is $0,` -> `- **INTEGRATIONS:** Connected Search covers Google Drive, OneDrive, Gmail, Microsoft Teams and Slack on Enterprise, per [ClickUp's pricing page](https://clickup.com/pricing).\n- **PRICING:** As of Nov 2026, Free Forever is $0,`
- claim: `- **SCORE BREAKDOWN:** AI features 7 · Integrations 6 · Free and entry 10 · Pricing clarity 8 · Admin and data 9` -> `- **SCORE BREAKDOWN:** AI features 7 · Integrations 8 · Free and entry 10 · Pricing clarity 8 · Admin and data 9`
