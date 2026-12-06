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
Approved by the user on 2026-12-06 and moved to rubrics.md.

## password-managers
For: /password-managers/. Same criteria as the live /lastpass-alternatives/ page (research.md there), so ranks and the live Bitwarden review stay consistent.

| Criterion | Weight | Rule |
|---|---|---|
| Security evidence | 25% | Open source code, zero-knowledge or local-only encryption, independent certification (SOC 2, ISO 27001 or a published third-party audit). 10 = three, 8 = two, 6 = one, 4 = none found. |
| Admin and identity | 25% | SSO, directory provisioning (SCIM or directory connector), roles or policies, audit or event logs. 10 = four, minus 2 each missing, floor 2. |
| Deployment and data control | 15% | 10 = self-hosted or local vault for any customer, 8 = self-hosting on some plans or sizes, 6 = vendor cloud only. |
| Free and entry access | 15% | 10 = free plan plus a paid plan under $4/user/month, or fully free; 8 = one holds; 6 = neither. |
| Pricing clarity | 20% | From 10: minus 2 if paid prices are not in static page text, minus 1 sales-only top tier, minus 1 user minimum. |

## android-emulators
| Criterion | Weight | Rule |
|---|---|---|
| Emulation capability | 30% | Six elements: Google Play or APK install, hardware acceleration (Hyper-V, KVM, HAXM or Apple silicon), multiple instances, configurable device profiles (screen size and Android version), ADB access, sensor simulation (GPS, camera or rotation). 10, minus 1 each not documented, floor 5. |
| Host platforms | 15% | Windows, macOS, Linux or cloud browser. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free edition plus a paid plan at or below $10/month, or fully free; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | Standard rule. |
| Security and maintenance | 25% | From 10, minus 1 each missing: Android 13 or later image, a release in the last 6 months, a privacy policy that states what the emulator collects, free edition without ads, a business or team licence, an official signed download (floor 4). |

## terminal-emulators
| Criterion | Weight | Rule |
|---|---|---|
| Terminal capability | 30% | Six elements: GPU rendering, splits or panes, tabs, true color and font ligatures, config file, shell integration (command marks or blocks). 10, minus 1 each not documented, floor 5. |
| Host platforms | 15% | Windows, macOS, Linux. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free for commercial use with core features, or a free tier plus a paid plan at or below $15/user/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | Standard rule. |
| Privacy and security | 25% | From 10, minus 1 each missing: open source code, usable with no account, telemetry off or opt-out documented, signed releases, secure keyboard entry or paste protection, team admin controls (SSO or policy) where a paid team plan exists, else not deducted (floor 4). |

## app-development-software
| Criterion | Weight | Rule |
|---|---|---|
| Build capability | 30% | Seven elements: iOS target, Android target, web or desktop target, hot reload, visual UI preview or designer, debugger, emulator or simulator integration. 10, minus 1 each not documented, floor 5. |
| Developer platforms | 15% | Develops on Windows, macOS, Linux. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free for commercial use, or a free tier plus a paid plan at or below $50/user/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | Standard rule. |
| Maintenance and support | 25% | From 10, minus 1 each missing: release in the last 6 months, published release or LTS schedule, official package or plugin registry, official getting-started tutorials, paid or enterprise support option, published security or vulnerability reporting policy (floor 4). |

## no-code-app-builders
| Criterion | Weight | Rule |
|---|---|---|
| Builder capability | 30% | Seven elements: visual drag-and-drop UI, built-in database, external data connectors (spreadsheet, SQL or REST API), workflows or logic, user login with roles, native mobile publishing to app stores, AI app generation. 10, minus 1 each not documented, floor 5. |
| Deployment options | 15% | Web app, native iOS/Android app, custom domain or code export or self-hosting. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier plus a paid plan at or below $30/month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | Standard rule; usage units (workload, rows, runs) priced without a published rate count as "usage rates not published". |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, roles for app editors, audit logs, version history or rollback, SOC 2 or ISO 27001, GDPR DPA (floor 4). |

## git-clients
| Criterion | Weight | Rule |
|---|---|---|
| Git capability | 30% | Seven elements: visual commit graph, interactive rebase, merge conflict editor, line or hunk staging, stash management, submodule or LFS support, pull request view for a hosting service. 10, minus 1 each not documented, floor 5. |
| Host platforms | 15% | Windows, macOS, Linux. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free for commercial use, or a free tier plus a paid plan at or below $10/user/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | Standard rule. |
| Security and admin | 25% | From 10, minus 1 each missing: SSH key support, commit signing (GPG or SSH), OS credential manager or keychain support, OAuth sign-in to a hosting service, team licence management, release in the last 6 months (floor 4). |

## api-testing-tools
| Criterion | Weight | Rule |
|---|---|---|
| Testing capability | 30% | Seven elements: request collections, scripted assertions, environments and variables, CLI runner for CI, mock servers, OpenAPI or schema validation, a protocol beyond REST (GraphQL, gRPC or WebSocket). 10, minus 1 each not documented, floor 5. |
| Deployment options | 15% | Desktop app, cloud or web workspace, local-only or self-hosted storage. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or open-source edition plus a paid plan at or below $15/user/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | Standard rule. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, roles, audit logs, secrets vault or secret scanning, SOC 2 or ISO 27001 (floor 5). N/A rule: a library or tool with no hosted service or paid team plan scores the floor; research.md says why. |

## visual-testing-tools
| Criterion | Weight | Rule |
|---|---|---|
| Visual testing capability | 30% | Seven elements: perceptual or AI diff beyond raw pixels, baseline review with approve/reject, cross-browser rendering, responsive viewport sets, ignore regions or masking, component (Storybook) testing, pull request status checks. 10, minus 1 each not documented, floor 5. |
| Deployment options | 15% | Managed cloud, local or self-hosted run, official CI integration. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or open-source edition plus a paid plan at or below $150/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | Standard rule; screenshot or snapshot overage rates count as usage rates. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, roles, audit logs, data retention controls, SOC 2 or ISO 27001 (floor 5). Same N/A rule as api-testing-tools. |

## mobile-testing-tools
| Criterion | Weight | Rule |
|---|---|---|
| Mobile testing capability | 30% | Seven elements: Android, iOS, real devices, emulators or simulators, one test script across both platforms, recorder or element inspector, parallel runs. 10, minus 1 each not documented, floor 5. |
| Deployment options | 15% | Local run, managed real-device cloud, official CI integration. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or open-source edition plus a paid plan at or below $100/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | Standard rule; per-device-minute rates count as usage rates. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, roles, audit logs, data retention or device wipe controls, SOC 2 or ISO 27001 (floor 5). Same N/A rule as api-testing-tools. |

## regression-testing-tools
Not proposed: uses the approved `cypress-vs-playwright` rubric (browser test frameworks), as /automation-testing-tools/ does.

## testing-tools-for-python
| Criterion | Weight | Rule |
|---|---|---|
| Test capability | 30% | Seven elements: fixtures or setup/teardown, parametrized tests, plugin system, parallel execution, readable failure output (assertion introspection or diffs), async test support, JUnit XML or similar report output. 10, minus 1 each not documented (built in or by an official plugin), floor 5. |
| Python support | 15% | Supports the newest CPython release, supports PyPy, installs from PyPI. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free and open source for commercial use, or a free tier plus a paid plan at or below $50/month; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | Standard rule. |
| Maintenance and ecosystem | 25% | From 10, minus 1 each missing: release in the last 6 months, OSI-approved licence, official docs site, documented integration with pytest or the IDE test runners in VS Code and PyCharm, changelog, 50 or more third-party plugins or a documented extension API (floor 4). |

Performance testing tools uses `load-testing-tools`, proposed above.

## data-integration-tools
For: Airbyte vs Fivetran, and a later ETL or data integration list.

| Criterion | Weight | Rule |
|---|---|---|
| Integration capability | 30% | Six named elements: 300+ prebuilt connectors, a custom connector builder or SDK, incremental sync or CDC, schema change handling, transformations (built in or dbt), reverse ETL or activation. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Managed cloud, self-hosted, and a hybrid or customer-VPC data plane. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free tier or free open-source edition plus a published paid entry price at or below $100/month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, data residency choice, SOC 2 Type 2, ISO 27001 (floor 4). |

## data-warehouses
For: BigQuery vs Snowflake, and a later data warehouse list.

| Criterion | Weight | Rule |
|---|---|---|
| Warehouse capability | 30% | Six named elements: standard SQL, separate storage and compute scaling, semi-structured data (JSON), streaming ingestion, built-in ML or AI functions, data sharing across accounts. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Runs on more than one cloud provider, a choice of regions, and a serverless or auto-suspend compute option. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = an ongoing free tier (not a trial) plus pay-as-you-go with no minimum; 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, compute or storage rates not published, credit or slot conversions not published, minimum commitments on the entry option. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, RBAC, audit logs, customer-managed keys, SOC 2 Type 2, ISO 27001 (floor 4). |

## remote-desktop-software
For: AnyDesk vs TeamViewer, and a later remote desktop list.

| Criterion | Weight | Rule |
|---|---|---|
| Remote access capability | 30% | Six named elements: unattended access, file transfer, session recording, multi-monitor support, mobile device support, remote reboot and reconnect. 10, minus 1 for each not documented, floor 5. |
| Deployment options | 15% | Cloud-brokered service, on-premises or self-hosted option, and custom-branded clients. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = a free personal tier plus a paid business plan at or below $30/month; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, add-on rates not published, annual-only or minimum terms on the entry plan. |
| Admin and compliance | 25% | From 10, minus 1 each missing: SSO, two-factor authentication enforcement, role-based permissions, audit or session logs, SOC 2 or ISO 27001 (floor 4). |
