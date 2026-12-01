# Plan: cloud-security-tools (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Security coverage · Deployment options · Free and entry · Pricing clarity · Admin and compliance.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | google-scc | Google Security Command Center | Gs | Best for Google Cloud | Security coverage 10 · Deployment options 6 · Free and entry 10 · Pricing clarity 8 · Admin and compliance 8 (8.6) | G1 |
| 2 | defender-for-cloud | Microsoft Defender for Cloud | De | Best for Azure-first multicloud | Security coverage 9 · Deployment options 8 · Free and entry 8 · Pricing clarity 8 · Admin and compliance 9 (8.55, shown 8.6) | D1–D2 |
| 3 | prowler | Prowler | Pr | Best open source option | Security coverage 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 9 · Admin and compliance 9 (8.4) | PR1–PR2 |
| 4 | aws-security-hub | AWS Security Hub | Aw | Best for AWS-first teams | Security coverage 8 · Deployment options 6 · Free and entry 10 · Pricing clarity 10 · Admin and compliance 8 (8.3) | A1–A2 |
| 5 | crowdstrike | CrowdStrike Falcon Cloud Security | Cs | Best for runtime threat detection | Security coverage 10 · Deployment options 8 · Free and entry 8 · Pricing clarity 7 · Admin and compliance 7 (8.2) | CS1–CS2 |
| 6 | sysdig | Sysdig Secure | Sy | Best for containers and Kubernetes | Security coverage 10 · Deployment options 8 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 8 (8.15, shown 8.2) | SY1–SY2 |
| 7 | upwind | Upwind | Up | Best for eBPF runtime context | Security coverage 10 · Deployment options 6 · Free and entry 6 · Pricing clarity 7 · Admin and compliance 7 (7.6) | U1 |

## Group split
- **A (#1–#3):** Microsoft Defender for Cloud, Prowler, CrowdStrike Falcon Cloud Security → reviews-a.md
- **B (#4–#5):** AWS Security Hub, Google Security Command Center → reviews-b.md
- **C (#6–#7):** Sysdig Secure, Upwind → reviews-c.md

## Notes for writers
- Refetch every source today before quoting (brief rule 12).
- Never name Wiz (now a Google company), Aqua, Snyk, Falco or CNCF, IBM, Oracle Cloud / OCI, Cloudflare, GitHub, MongoDB, Elastic, Sumo Logic, Tines, Red Hat or SUSE. For Defender DevOps connectors name only Azure DevOps and GitLab.
- Google SCC: the Enterprise tier (the only multicloud tier) shuts down May 21, 2027; Premium covers Google Cloud only.
- CrowdStrike's pricing page prices are endpoint bundles; never present them as cloud prices.
- Missing rubric elements are "we found no … in its docs", never "it can't".

Revision 1 (2026-11-15): re-ranked after audit-1 score fixes (AWS, Google, Sysdig, Upwind). Group split reflects the original draft order.
