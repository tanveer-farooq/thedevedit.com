// Generated from application-security-tools/final.md by final-to-content.mjs. Edit final.md, not this file.
export default {
 "cat": "security",
 "crumb": "Best application security tools",
 "updated": "UPDATED NOV 15, 2026",
 "h1": "The 7 best application security tools",
 "h1Muted": "for 2026",
 "dek": "Application security tools scan your code, dependencies, secrets and running apps for flaws. We ranked 7 from vendor pricing and product pages, scoring scan coverage, deployment, entry price and admin controls.",
 "meta": "12 min read · 7 tools reviewed · prices checked Nov 15, 2026",
 "seo": {
  "title": "Best application security tools | TheDevEdit",
  "description": "The 7 best application security tools for 2026, scored from vendor docs on scan coverage, deployment, pricing and admin controls. Prices checked Nov 15, 2026.",
  "canonical": "https://thedevedit.com/application-security-tools/",
  "datePublished": "2026-11-15",
  "dateModified": "2026-11-15"
 },
 "author": {
  "name": "Zaid Bin Ashraf",
  "role": "Writer and reviewer, security",
  "bio": "Application security leader and offensive security researcher. 11 years and 100+ penetration tests, now focused on AI and agentic security."
 },
 "shortAnswer": "GitLab is the best application security tool for most teams on our rubric (8.6/10). It runs SAST, secret detection and container scanning on every tier, including Free, and offers a Self-Managed edition you run on your own infrastructure. Pick DeepSource for pull request autofix or Checkmarx One for full scan coverage.",
 "toc": [
  {
   "href": "#summary",
   "label": "The short answer"
  },
  {
   "href": "#how-we-evaluated",
   "label": "How we evaluated"
  },
  {
   "href": "#compare",
   "label": "Comparison table"
  },
  {
   "href": "#reviews",
   "label": "The 7 best application security tools, reviewed"
  },
  {
   "href": "#choose",
   "label": "How to choose"
  },
  {
   "href": "#faq",
   "label": "FAQ"
  }
 ],
 "quickPicks": [
  {
   "id": "gitlab",
   "label": "BEST OVERALL",
   "line": "Basic security scans on every tier, Free included."
  },
  {
   "id": "deepsource",
   "label": "BEST AUTOFIX",
   "line": "AI review flags security issues in every pull request."
  },
  {
   "id": "checkmarx-one",
   "label": "BEST COVERAGE",
   "line": "All seven scan types across three packages, plus on-prem."
  }
 ],
 "method": {
  "h2": "Seven application security tools,",
  "h2Muted": "one published rubric.",
  "body": [
   "On November 15, 2026 we reviewed each tool's official pricing and product pages. We did not install, run or test any of them, and no vendor saw this article before publication.",
   "Each candidate needed a readable plans page that day. Veracode, Burp Suite, Socket, Jit and Black Duck missed because their pricing pages showed no prices or did not load."
  ],
  "rubric": [
   {
    "k": "Scan coverage",
    "w": "30%",
    "d": "SAST, SCA, secrets, DAST, IaC, container, API scanning. 10 = all seven, minus 1 each missing (floor 4)."
   },
   {
    "k": "Deployment options",
    "w": "15%",
    "d": "10 = managed cloud plus self-hosted or on-prem; 7 = one."
   },
   {
    "k": "Free and entry access",
    "w": "15%",
    "d": "10 = free tier plus a published paid price; 8 = one holds; 6 = neither."
   },
   {
    "k": "Pricing clarity",
    "w": "15%",
    "d": "From 10, minus 1 each: sales-only top tier, no published paid price, \"up to\" or \"from\" ranges, add-ons not priced."
   },
   {
    "k": "Admin and compliance",
    "w": "15%",
    "d": "SSO, audit logs, roles or teams. 10 = all three, minus 2 each missing (floor 4)."
   },
   {
    "k": "Remediation workflow",
    "w": "10%"
   }
  ],
  "after": [
   "|"
  ]
 },
 "table": {
  "h2": "Best application security tools compared",
  "note": "Prices checked by hand on Nov 15, 2026 from vendor pricing pages, for the entry paid plans; Detectify prices are in EUR.\n\nHow we score: scan coverage 30% · deployment options 15% · free and entry access 15% · pricing clarity 15% · admin and compliance 15% · remediation workflow 10%. Editorial scores from official docs and pricing, not hands-on tests.\n\nVendors can't pay for a ranking. Some links earn us a commission."
 },
 "filters": [
  {
   "key": "free",
   "label": "Free tier",
   "field": "freeTier"
  },
  {
   "key": "self",
   "label": "Self-hosted option",
   "field": "deployment",
   "match": "both|self"
  },
  {
   "key": "sso",
   "label": "Business plan with SSO",
   "field": "sso"
  }
 ],
 "reviewsH2": "The 7 best application security tools, reviewed",
 "tools": [
  {
   "id": "gitlab",
   "name": "GitLab",
   "initial": "GL",
   "bestFor": "Best all-in-one DevSecOps platform",
   "bestForShort": "All-in-one DevSecOps",
   "score": 8.6,
   "price": "Premium $29/user/mo (annual); Ultimate custom",
   "priceSort": 29,
   "freeTier": true,
   "freeLabel": "Yes (Free)",
   "deployment": "Cloud + self-managed",
   "sso": false,
   "ssoLabel": "Not documented",
   "site": "https://about.gitlab.com/pricing/",
   "scores": [
    [
     "Scan coverage",
     9
    ],
    [
     "Deployment options",
     10
    ],
    [
     "Free and entry",
     10
    ],
    [
     "Pricing clarity",
     9
    ],
    [
     "Admin and compliance",
     6
    ],
    [
     "Remediation workflow",
     6
    ]
   ],
   "summary": "GitLab is a single DevSecOps platform that runs SAST, secrets and container scans in every tier, cloud or self-managed.",
   "summaryRest": [],
   "whoFor": "Teams that want scanning built into the same platform that hosts their code and CI.",
   "pricingDetail": "As of Nov 2026, Free is $0, [Premium is $29/user/month billed annually](https://about.gitlab.com/pricing/), and Ultimate is custom pricing.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "GitLab takes full marks on deployment and entry access. Its [pricing page](https://about.gitlab.com/pricing/) says \"You can run basic scans for SAST, Secret Detection, and Container Scanning in all tiers,\" and Self-Managed runs on your own infrastructure."
    ],
    [
     "WHO IT'S FOR",
     "Teams that want scanning built into the same platform that hosts their code and CI."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Scans in every tier:** SAST, secret detection and container scanning start on the Free plan.",
      "**Self-Managed option:** you can [\"install, configure, and maintain on your own infrastructure.\"](https://about.gitlab.com/pricing/)",
      "**Merge request approvals:** Ultimate can [\"require security approvals for merge requests that affect your security posture.\"](https://about.gitlab.com/pricing/)",
      "**Broader testing rows:** the plan table lists DAST, IaC Scanning and Software Composition Analysis."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Jira, Jenkins, Microsoft Teams, Mattermost, Datadog and Asana, per [GitLab's integrations docs](https://docs.gitlab.com/integration/)."
    ],
    [
     "PRICING",
     "As of Nov 2026, Free is $0, [Premium is $29/user/month billed annually](https://about.gitlab.com/pricing/), and Ultimate is custom pricing."
    ],
    [
     "PROS",
     [
      "Free plan needs no credit card.",
      "Basic security scans run on every tier.",
      "Self-Managed runs on-prem or in your own cloud."
     ]
    ],
    [
     "CONS",
     [
      "We found no SSO on its pricing page.",
      "Enterprise-grade scanning features need Ultimate.",
      "Ultimate pricing is by quote only."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "deepsource",
   "name": "DeepSource",
   "initial": "DS",
   "bestFor": "Best code scanning with autofix",
   "bestForShort": "Code scanning with autofix",
   "score": 8.2,
   "price": "Team $24/user/mo (yearly); Enterprise custom",
   "priceSort": 24,
   "freeTier": true,
   "freeLabel": "Yes (open source repos)",
   "deployment": "Cloud + self-hosted",
   "sso": true,
   "ssoLabel": "Yes (Enterprise)",
   "site": "https://deepsource.com/pricing",
   "scores": [
    [
     "Scan coverage",
     6
    ],
    [
     "Deployment options",
     10
    ],
    [
     "Free and entry",
     10
    ],
    [
     "Pricing clarity",
     9
    ],
    [
     "Admin and compliance",
     8
    ],
    [
     "Remediation workflow",
     8
    ]
   ],
   "summary": "DeepSource is a code review and static analysis platform with AI autofix, dependency scanning and an Enterprise self-hosted option.",
   "summaryRest": [],
   "whoFor": "Teams that want security findings and suggested fixes inside every pull request.",
   "pricingDetail": "As of Nov 2026, Open Source is free, [Team is $24/user/month billed yearly](https://deepsource.com/pricing), and Enterprise is custom pricing.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "DeepSource scores full marks on deployment and entry access. Its [pricing page](https://deepsource.com/pricing) lists \"Static Analysis, SAST, IaC,\" AI review on pull requests, audit logs on Team, and SSO plus self-hosting on Enterprise."
    ],
    [
     "WHO IT'S FOR",
     "Teams that want security findings and suggested fixes inside every pull request."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**AI pull request review:** it [\"detects bugs, security issues, and anti-patterns in every pull request\"](https://deepsource.com/pricing).",
      "**Static analysis and IaC:** SAST and IaC checks are included on Open Source and Team.",
      "**Dependency scanning:** it scans [\"open-source dependencies for known vulnerabilities and license compliance issues\"](https://deepsource.com/pricing).",
      "**Self-hosted deployment:** Enterprise adds self-hosting and single sign-on."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Slack, Jira, GitLab and Bitbucket, plus an API and webhooks, per [DeepSource's pricing page](https://deepsource.com/pricing)."
    ],
    [
     "PRICING",
     "As of Nov 2026, Open Source is free, [Team is $24/user/month billed yearly](https://deepsource.com/pricing), and Enterprise is custom pricing."
    ],
    [
     "PROS",
     [
      "Free for open-source projects.",
      "14-day trial needs no credit card.",
      "Audit logs come with the Team plan."
     ]
    ],
    [
     "CONS",
     [
      "SSO and self-hosting need Enterprise.",
      "Extra dependency targets cost $8 per month each.",
      "AI Review is billed per processed lines of code."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "checkmarx-one",
   "name": "Checkmarx One",
   "initial": "Cx",
   "bestFor": "Best enterprise scan coverage",
   "bestForShort": "Enterprise scan coverage",
   "score": 7.7,
   "price": "Quote per package",
   "priceSort": 999,
   "freeTier": false,
   "freeLabel": "No",
   "deployment": "Cloud + self-hosted",
   "sso": false,
   "ssoLabel": "Not documented",
   "site": "https://checkmarx.com/pricing/",
   "scores": [
    [
     "Scan coverage",
     10
    ],
    [
     "Deployment options",
     10
    ],
    [
     "Free and entry",
     6
    ],
    [
     "Pricing clarity",
     7
    ],
    [
     "Admin and compliance",
     4
    ],
    [
     "Remediation workflow",
     6
    ]
   ],
   "summary": "Checkmarx One is an enterprise AppSec platform covering SAST, SCA, DAST, API, container, IaC and secrets scanning across its packages.",
   "summaryRest": [],
   "whoFor": "Large AppSec teams that need every scan type plus data residency or air-gapped options.",
   "pricingDetail": "As of Nov 2026, Checkmarx One is [\"priced per package and tailored to your environment\"](https://checkmarx.com/pricing/), with no published list price.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Checkmarx One is the only tool here with full marks on scan coverage. Its [pricing page](https://checkmarx.com/pricing/) spreads all seven scan types across three packages and supports SaaS, self-hosted and on-premises deployment."
    ],
    [
     "WHO IT'S FOR",
     "Large AppSec teams that need every scan type plus data residency or air-gapped options."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Essentials package:** SAST, SCA, API Security and ASPM in one foundation.",
      "**Professional package:** adds DAST, Container Security and Malicious Package Protection.",
      "**Enterprise package:** adds IaC Security, Secrets Detection and Codebashing.",
      "**Flexible deployment:** SaaS by default, with self-hosted and on-premises for regulated teams."
     ]
    ],
    [
     "PRICING",
     "As of Nov 2026, Checkmarx One is [\"priced per package and tailored to your environment\"](https://checkmarx.com/pricing/), with no published list price."
    ],
    [
     "PROS",
     [
      "Covers all seven scan types in our rubric.",
      "Self-hosted and on-premises deployment supported.",
      "Professional adds AI-assisted remediation."
     ]
    ],
    [
     "CONS",
     [
      "No self-serve free trial, demo only.",
      "We found no published price on its pricing page.",
      "We found no SSO or audit logs there."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "gitguardian",
   "name": "GitGuardian",
   "initial": "GG",
   "bestFor": "Best secrets detection",
   "bestForShort": "Secrets detection",
   "score": 7.3,
   "price": "Growth and Enterprise by quote",
   "priceSort": 999,
   "freeTier": true,
   "freeLabel": "Yes (up to 25 devs)",
   "deployment": "Cloud + self-hosted",
   "sso": true,
   "ssoLabel": "Yes (Growth)",
   "site": "https://www.gitguardian.com/pricing",
   "scores": [
    [
     "Scan coverage",
     4
    ],
    [
     "Deployment options",
     10
    ],
    [
     "Free and entry",
     8
    ],
    [
     "Pricing clarity",
     7
    ],
    [
     "Admin and compliance",
     10
    ],
    [
     "Remediation workflow",
     8
    ]
   ],
   "summary": "GitGuardian is a secrets detection platform with real-time scanning, honeytokens and SAML SSO, free for teams of up to 25 developers.",
   "summaryRest": [],
   "whoFor": "Security teams that need to find and stop leaked credentials across repos, CI and developer machines.",
   "pricingDetail": "As of Nov 2026, [Starter is $0](https://www.gitguardian.com/pricing) for up to 25 developers; Growth, Business and Enterprise are by quote (\"Let's Talk\").",
   "fields": [
    [
     "WHY WE PICKED IT",
     "GitGuardian scores full marks on deployment and admin controls. Its [pricing page](https://www.gitguardian.com/pricing) lists \"SSO (SAML 2.0) + SCIM\", \"12-month audit log retention\" and \"Self-hosted deployment + GitGuardian Bridge\". Scan coverage scores low because it covers secrets only."
    ],
    [
     "WHO IT'S FOR",
     "Security teams that need to find and stop leaked credentials across repos, CI and developer machines."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Real-time scanning:** Starter includes [\"Unlimited real-time scanning\"](https://www.gitguardian.com/pricing) at $0.",
      "**Pre-commit checks:** [\"ggshield CLI + pre-commit hooks\"](https://www.gitguardian.com/pricing) catch secrets before they are pushed.",
      "**Honeytokens:** Enterprise lists [\"NHI Governance (Honeytoken included)\"](https://www.gitguardian.com/pricing).",
      "**Custom detectors:** Enterprise adds [\"Custom regex detectors\"](https://www.gitguardian.com/pricing) for in-house secret formats."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include GitLab, Bitbucket, Azure DevOps, Slack, Jira, Cursor and GitHub Copilot CLI, per [GitGuardian's pricing page](https://www.gitguardian.com/pricing)."
    ],
    [
     "PRICING",
     "As of Nov 2026, [Starter is $0](https://www.gitguardian.com/pricing) for up to 25 developers; Growth, Business and Enterprise are by quote (\"Let's Talk\")."
    ],
    [
     "PROS",
     [
      "Free Starter plan needs no credit card.",
      "SAML SSO and SCIM on Growth and Enterprise.",
      "Self-hosted deployment is available on Enterprise."
     ]
    ],
    [
     "CONS",
     [
      "Covers secrets only, not code or dependency flaws.",
      "We found no published paid price on its pricing page.",
      "Starter historical scanning is capped at 500 detections."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "mend-io",
   "name": "Mend.io",
   "initial": "Me",
   "bestFor": "Best per-developer SAST and SCA",
   "bestForShort": "Per-developer SAST and SCA",
   "score": 7.3,
   "price": "AppSec up to $1,000 per dev/yr",
   "priceSort": 1,
   "freeTier": false,
   "freeLabel": "No",
   "deployment": "Cloud",
   "sso": false,
   "ssoLabel": "Not documented",
   "site": "https://www.mend.io/pricing/",
   "scores": [
    [
     "Scan coverage",
     8
    ],
    [
     "Deployment options",
     7
    ],
    [
     "Free and entry",
     8
    ],
    [
     "Pricing clarity",
     8
    ],
    [
     "Admin and compliance",
     4
    ],
    [
     "Remediation workflow",
     8
    ]
   ],
   "summary": "Mend.io is an application security platform that bundles SAST, SCA and container scanning, priced per contributing developer per year.",
   "summaryRest": [],
   "whoFor": "AppSec teams that want code and open source scanning billed by developer count, not by scans or apps.",
   "pricingDetail": "As of Nov 2026, [Mend AppSec is up to $1,000](https://www.mend.io/pricing/) per developer a year, Mend AI up to $300, Renovate Enterprise up to $250.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Mend.io scores 8 on scan coverage. Mend AppSec covers SAST, SCA and container scanning, and you can [add DAST and API Security](https://www.mend.io/pricing/). The price is published: up to $1,000 per developer a year."
    ],
    [
     "WHO IT'S FOR",
     "AppSec teams that want code and open source scanning billed by developer count, not by scans or apps."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Per-developer pricing:** it [\"does not limit you with code size, number of scans, and number of applications.\"](https://www.mend.io/pricing/)",
      "**AI code security:** AppSec includes \"AI-generated code security\"; Mend AI covers AI component discovery.",
      "**Renovate Enterprise:** dependency updates are priced at [up to $250 per developer a year](https://www.mend.io/pricing/).",
      "**Add-ons:** DAST, API Security, Mend AI Premium and EOL support extend the core plan."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include GitLab, Bitbucket and Azure repositories, plus Cursor, Windsurf and Copilot as AI coding assistants, per [Mend.io's pricing page](https://www.mend.io/pricing/)."
    ],
    [
     "PRICING",
     "As of Nov 2026, [Mend AppSec is up to $1,000](https://www.mend.io/pricing/) per developer a year, Mend AI up to $300, Renovate Enterprise up to $250."
    ],
    [
     "PROS",
     [
      "No caps on code size, scans or applications.",
      "SAST, SCA and containers in one plan.",
      "AI fix suggestions and automated dependency PRs through Renovate."
     ]
    ],
    [
     "CONS",
     [
      "We found no free tier or free trial on its pricing page.",
      "We found no SSO, audit logs or roles on its pricing page.",
      "DAST and API Security add-ons are unpriced."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "stackhawk",
   "name": "StackHawk",
   "initial": "SH",
   "bestFor": "Best testing inside coding agents",
   "bestForShort": "Testing inside coding agents",
   "score": 7.2,
   "price": "Wingman $10/user/mo; Scale by quote",
   "priceSort": 10,
   "freeTier": false,
   "freeLabel": "No (14-day trial)",
   "deployment": "Cloud",
   "sso": true,
   "ssoLabel": "Yes (Scale)",
   "site": "https://www.stackhawk.com/pricing/",
   "scores": [
    [
     "Scan coverage",
     5
    ],
    [
     "Deployment options",
     7
    ],
    [
     "Free and entry",
     8
    ],
    [
     "Pricing clarity",
     8
    ],
    [
     "Admin and compliance",
     8
    ],
    [
     "Remediation workflow",
     10
    ]
   ],
   "summary": "StackHawk is an attacker-style app tester that runs inside Claude Code, Cursor and GitHub Copilot, then rescans to verify each fix.",
   "summaryRest": [],
   "whoFor": "Developers shipping code with coding agents who want running-app tests before merge.",
   "pricingDetail": "As of Nov 2026, [Wingman is $10/user/mo](https://www.stackhawk.com/pricing/) with a 14-day free trial and 50 scans per user monthly; Scale is \"Talk to us\".",
   "fields": [
    [
     "WHY WE PICKED IT",
     "StackHawk puts security testing where AI-assisted code gets written. Its [pricing page](https://www.stackhawk.com/pricing/) says Wingman works inside Claude Code, Cursor and Copilot with no context switch. It also publishes a clear $10 per user price."
    ],
    [
     "WHO IT'S FOR",
     "Developers shipping code with coding agents who want running-app tests before merge."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**Agent-native testing:** it [\"Auto-configures and boots your app, then tests it the way an attacker would.\"](https://www.stackhawk.com/pricing/)",
      "**Fix and verify:** Wingman [\"Finds and fixes vulns in the same session, then rescans to verify the fix held.\"](https://www.stackhawk.com/pricing/)",
      "**Attestation:** it hands security teams a record that [\"this commit was tested, these issues are closed.\"](https://www.stackhawk.com/pricing/)",
      "**Attack surface discovery:** Scale finds [\"the apps, APIs, and endpoints you didn't know you had.\"](https://www.stackhawk.com/pricing/)"
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Claude Code, Cursor, GitHub Copilot, Codex and Antigravity, per [StackHawk's pricing page](https://www.stackhawk.com/pricing/)."
    ],
    [
     "PRICING",
     "As of Nov 2026, [Wingman is $10/user/mo](https://www.stackhawk.com/pricing/) with a 14-day free trial and 50 scans per user monthly; Scale is \"Talk to us\"."
    ],
    [
     "PROS",
     [
      "Published $10 per user monthly price.",
      "Unlimited apps on both plans.",
      "Rescans confirm each fix held."
     ]
    ],
    [
     "CONS",
     [
      "No free tier, only a 14-day trial.",
      "We found no self-hosted option on its pricing page.",
      "Wingman caps scans at 50 per user monthly; extra scans are unpriced."
     ]
    ]
   ],
   "more": []
  },
  {
   "id": "detectify",
   "name": "Detectify",
   "initial": "De",
   "bestFor": "Best external web and API scanning",
   "bestForShort": "External web and API scanning",
   "score": 7.1,
   "price": "Standard from €2,500/yr; Professional from €5,000/yr",
   "priceSort": 2,
   "freeTier": true,
   "freeLabel": "Yes (Starter)",
   "deployment": "Cloud",
   "sso": true,
   "ssoLabel": "Yes (Standard)",
   "site": "https://detectify.com/pricing",
   "scores": [
    [
     "Scan coverage",
     5
    ],
    [
     "Deployment options",
     7
    ],
    [
     "Free and entry",
     10
    ],
    [
     "Pricing clarity",
     8
    ],
    [
     "Admin and compliance",
     8
    ],
    [
     "Remediation workflow",
     6
    ]
   ],
   "summary": "Detectify is a cloud-based scanner that tests your public web apps and REST or GraphQL APIs from the outside.",
   "summaryRest": [],
   "whoFor": "Security teams that want ongoing outside-in testing of web apps and APIs without running scanners themselves.",
   "pricingDetail": "As of Nov 2026, annual platform fees run Starter from €0, [Standard from €2,500](https://detectify.com/pricing), Professional from €5,000 and Enterprise from €15,000.",
   "fields": [
    [
     "WHY WE PICKED IT",
     "Detectify takes full marks on free and entry access. Starter is [from €0](https://detectify.com/pricing), Standard is from €2,500 a year, and Standard adds SSO through Okta, Ping Identity, OneLogin or SAML 2.0."
    ],
    [
     "WHO IT'S FOR",
     "Security teams that want ongoing outside-in testing of web apps and APIs without running scanners themselves."
    ],
    [
     "STANDOUT FEATURES",
     [
      "**API scanning:** [\"REST & GraphQL capabilities included\"](https://detectify.com/pricing), starting on the Starter plan.",
      "**Local network agents:** agents scan behind a firewall or test internal CI/CD pipelines; Professional includes one.",
      "**Teams per plan:** Professional gives unlimited users across two teams; Enterprise gives unlimited teams.",
      "**PCI ASV add-on:** PCI ASV scanning is an [\"Additional fee €500 per year\"](https://detectify.com/pricing)."
     ]
    ],
    [
     "INTEGRATIONS",
     "Integrations include Jira, Slack, Microsoft Teams, Splunk and Opsgenie, plus SSO through Okta, Ping Identity and OneLogin, per Detectify's [integrations](https://detectify.com/product/integrations) and [pricing](https://detectify.com/pricing) pages."
    ],
    [
     "PRICING",
     "As of Nov 2026, annual platform fees run Starter from €0, [Standard from €2,500](https://detectify.com/pricing), Professional from €5,000 and Enterprise from €15,000."
    ],
    [
     "PROS",
     [
      "The free Starter plan lists REST and GraphQL API scanning.",
      "SSO arrives on the Standard plan.",
      "Fully cloud-based, so nothing to host."
     ]
    ],
    [
     "CONS",
     [
      "We found no SAST, SCA or secrets scanning on its pricing page.",
      "Prices are \"from\" figures; per-target add-ons are unpriced.",
      "We found no audit logs on its pricing page."
     ]
    ]
   ],
   "more": []
  }
 ],
 "also": {
  "h2": "",
  "items": []
 },
 "choose": {
  "h2": "",
  "h2Muted": "",
  "steps": []
 },
 "faqs": [
  {
   "q": "What are application security tools?",
   "a": "Application security tools find vulnerabilities in software before attackers do. They scan source code (SAST), open source dependencies (SCA), secrets, infrastructure as code, containers and running apps (DAST). Most teams combine two or three types, or buy a platform that bundles them."
  },
  {
   "q": "What is the difference between SAST and DAST?",
   "a": "SAST reads your source code without running it, so it catches flaws early in pull requests. DAST tests a running app from the outside, the way an attacker would. On this list, DeepSource leans on static analysis, while Detectify and StackHawk test running apps."
  },
  {
   "q": "Which application security tools have a free tier?",
   "a": "GitLab, Detectify and GitGuardian list a free tier as of Nov 2026, and DeepSource is free for open source repos. GitGuardian's Starter plan covers up to 25 developers. StackHawk offers a 14-day trial instead, and we found no free tier for Checkmarx One or Mend.io."
  },
  {
   "q": "Which application security tool covers the most scan types?",
   "a": "Checkmarx One covers all seven scan types in our rubric: SAST, SCA, DAST, API, container, IaC and secrets. They are spread across its Essentials, Professional and Enterprise packages, priced by quote."
  }
 ],
 "cta": {
  "title": "Built an application security tool?",
  "body": "Send it in. We review every submission against the same rubric. Listing is free.",
  "label": "Get your tool listed",
  "href": "/submit-a-tool/"
 }
};
