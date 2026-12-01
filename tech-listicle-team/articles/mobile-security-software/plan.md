# Plan: mobile-security-software (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Threat coverage · Platform coverage · Deployment and BYOD · Pricing clarity · Admin and integration.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | microsoft-defender | Microsoft Defender for Endpoint | MD | Best for Microsoft 365 shops | Threat coverage 10 · Platform coverage 8 · Deployment and BYOD 10 · Pricing clarity 10 · Admin and integration 9 (9.5) | M1–M3 |
| 2 | zimperium | Zimperium | Zi | Best for on-prem and FedRAMP | Threat coverage 10 · Platform coverage 10 · Deployment and BYOD 10 · Pricing clarity 6 · Admin and integration 8 (8.9) | Z1 |
| 3 | sophos | Sophos Mobile | So | Best for MDM plus MTD | Threat coverage 8 · Platform coverage 10 · Deployment and BYOD 8 · Pricing clarity 8 · Admin and integration 9 (8.6) | S1 |
| 4 | crowdstrike | CrowdStrike Falcon for Mobile | CS | Best for Falcon customers | Threat coverage 9 · Platform coverage 8 · Deployment and BYOD 10 · Pricing clarity 10 · Admin and integration 6 (8.4) | C1–C2 |
| 5 | jamf | Jamf for Mobile | Ja | Best for Apple-first fleets | Threat coverage 9 · Platform coverage 8 · Deployment and BYOD 6 · Pricing clarity 10 · Admin and integration 7 (8.1) | J1–J2 |
| 6 | ivanti | Ivanti Mobile Threat Defense | Iv | Best for Ivanti MDM users | Threat coverage 9 · Platform coverage 8 · Deployment and BYOD 8 · Pricing clarity 6 · Admin and integration 7 (7.8) | I1 |
| 7 | check-point | Check Point Harmony Mobile | CP | Best for Check Point shops | Threat coverage 10 · Platform coverage 6 · Deployment and BYOD 6 · Pricing clarity 8 · Admin and integration 6 (7.5) | K1 |

## Group split
- **A (#1–#3):** Microsoft Defender for Endpoint, Zimperium, CrowdStrike Falcon for Mobile → reviews-a.md
- **B (#4–#5):** Jamf for Mobile, Ivanti Mobile Threat Defense → reviews-b.md
- **C (#6–#7):** Sophos Mobile, Check Point Harmony Mobile → reviews-c.md

## Notes for writers
- Refetch every source today before quoting. Lookout pages return 403: don't mention it.
- Never name Broadcom/Symantec, IBM/MaaS360, ManageEngine, Sumo Logic, Elastic or GitHub. Don't link github.com.
- Microsoft: say Intune is licensed separately. Jamf: confirm Android threat features before claiming them.
- Missing rubric elements are "we found no … in its docs", never "it can't".
- Sophos and Check Point pages were thin: writers may fetch their docs; any score change goes back to the lead.


Revision 1 (2026-11-15): re-ranked after audits; Sophos moved #6 -> #3 (group files keep original split).
