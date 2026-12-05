# Proposed rubrics (awaiting user approval)

Built from the house template in `rubrics.md` for the pending comparison pages with no approved rubric (2026-12-05).
Jira vs Linear and Notion vs Obsidian use the rubrics the user approved the same day (`project-management-tools`, `docs-and-wiki-tools` in rubrics.md), so they are not proposed here.
They stay internal on comparison pages: they decide the Winner lines and stay in research.md, never shown as scores.
On approval, each moves into `rubrics.md` with `Status: approved (user, <date>)` and a "Pick by category" row.

## load-testing-tools
For: Grafana k6 vs JMeter, and a later load testing tools list.

| Criterion | Weight | Rule |
|---|---|---|
| Load testing capability | 30% | Six named elements: test scripts as code, HTTP plus at least one more protocol (WebSocket, gRPC or similar), pass/fail thresholds, distributed or cloud execution, browser-level tests, results export to a dashboard or standard format. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Run locally or self-hosted, managed cloud runs, and an official CI integration (action, plugin or documented pipeline step). 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free or open-source edition plus a paid plan at or below $100/month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, role-based access, audit logs, data retention controls, SOC 2 or ISO 27001 (floor 4). N/A rule: a project with no hosted service scores the floor and the page says why. |

## online-whiteboard-tools
For: Miro vs Mural, and a later online whiteboard list.

| Criterion | Weight | Rule |
|---|---|---|
| Whiteboard capability | 30% | Six named elements: template library, real-time co-editing with comments, facilitation tools (timer and voting), diagramming shapes and connectors, export to PDF or image, an app or embed for a video meeting tool. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Web app, desktop apps, and a data residency choice. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier plus a paid plan at or below $10 per user per month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SAML SSO, SCIM, audit logs, guest and sharing controls, SOC 2 Type 2, ISO 27001 (floor 4). |
