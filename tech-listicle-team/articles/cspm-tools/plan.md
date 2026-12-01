# Plan: cspm-tools (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Posture coverage · Cloud coverage · Deployment options · Free and entry · Pricing clarity · Workflow and admin.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | prowler | Prowler | Pr | Best open source CSPM | Posture coverage 9 · Cloud coverage 10 · Deployment options 10 · Free and entry 10 · Pricing clarity 9 · Workflow and admin 9 (9.5) | PR1–PR2 |
| 2 | defender-for-cloud | Microsoft Defender for Cloud | Md | Best for Azure-led multicloud | Posture coverage 9 · Cloud coverage 10 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Workflow and admin 9 (8.7) | MD1–MD2 |
| 3 | powerpipe | Powerpipe | Pp | Best for compliance benchmarks as code | Posture coverage 6 · Cloud coverage 10 · Deployment options 10 · Free and entry 10 · Pricing clarity 10 · Workflow and admin 8 (8.5) | TP1–TP2 |
| 4 | datadog-cloud-security | Datadog Cloud Security | Dd | Best for Datadog monitoring users | Posture coverage 9 · Cloud coverage 8 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Workflow and admin 6 (7.8) | DD1–DD2 |
| 5 | aws-security-hub | AWS Security Hub | Aw | Best for AWS-first teams | Posture coverage 8 · Cloud coverage 6 · Deployment options 6 · Free and entry 8 · Pricing clarity 10 · Workflow and admin 7 (7.5) | AH1–AH2 |
| 6 | sysdig-secure | Sysdig Secure | Sy | Best for Kubernetes-heavy estates | Posture coverage 10 · Cloud coverage 4 · Deployment options 6 · Free and entry 6 · Pricing clarity 7 · Workflow and admin 8 (7.2) | SY1–SY2 |
| 7 | google-scc | Google Security Command Center | Gs | Best for Google Cloud teams | Posture coverage 7 · Cloud coverage 8 · Deployment options 6 · Free and entry 8 · Pricing clarity 8 · Workflow and admin 6 (7.2) | GS1 |

## Group split
- **A (#1–#3):** Prowler, Microsoft Defender for Cloud, Datadog Cloud Security → reviews-a.md
- **B (#4–#5):** AWS Security Hub, Sysdig Secure → reviews-b.md
- **C (#6–#7):** Google Security Command Center, Powerpipe → reviews-c.md

## Notes for writers
- Refetch every source today before quoting (brief rule 12).
- Integrations are not sourced yet: fetch each vendor's integrations page; allowed names only. Never name GitHub, Cloudflare, MongoDB, Oracle, Elastic, Snyk, Aqua, Wiz, PagerDuty or Sumo Logic. Jira and ServiceNow are allowed.
- Datadog's standalone Cloud Security price was not readable today; quote only DevSecOps Pro $22/host/mo annual (DD1) or refetch.
- Google SCC Premium prices were not readable; say Premium is billed pay-as-you-go or by subscription.
- Turbot's SSO line names GitHub (excluded): never quote it. Prowler lists GitHub and MongoDB Atlas providers: never name them.
- Missing rubric elements are "we found no … in its docs", never "it can't".
