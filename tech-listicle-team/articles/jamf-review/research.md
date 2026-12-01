# Research: Jamf review
Date: 2026-11-15

## Inputs
- topic: Jamf review; content_type: review; structure: page-structures.md section 2; tools_covered: Jamf; test_data: not provided (docs-based by user decision 2026-11-15)
- primary_keyword: jamf review (proposed: the natural query for a /jamf-review/ page)
- secondary_keywords: jamf pricing, jamf pro review, jamf alternatives (proposed: pricing and alternatives are the review's two decision blocks)
- search_intent: commercial investigation (proposed)
- target_audience: IT admins and IT leads managing Apple fleets at SMB to enterprise companies (proposed)
- item_count: 1; site: thedevedit.com; author: TheDevEdit Editorial Team (house byline, queue.md)
- Ahrefs and SERP tools not run (speed mode; no Ahrefs plan access for non-demo keywords).

## Methodology
Docs-only review: jamf.com product pages, pricing page, trust center, about page and Jamf Pro documentation index, all fetched 2026-11-15. No hands-on testing, no test results.

Rubric (generic MDM rubric, revised per audit-1 R1/R2 and audit-2 R1; applies to any Apple or cross-platform MDM):
| Criterion | Weight | Rule | Jamf | Evidence |
|---|---|---|---|---|
| Platform coverage | 30% | 10 = Apple devices plus Windows or Android; 8 = 4+ Apple device families named; 6 = fewer | 8 | C3 |
| Deployment automation | 20% | 10 = docs cover ADE, app deployment, OS update enforcement, Declarative Device Management; minus 2 per missing | 10 | C22 |
| Security in the bundle | 20% | score the cheapest tier that includes the management product scored under Deployment automation; 2 pts each for endpoint/EDR, ZTNA, mobile threat defense, vulnerability management, content filtering; add-ons score 0 | 8 | C7 (Jamf for Mac: "Endpoint protection, vulnerability management and content filtering" + "Identity and access management, Zero Trust Network Access"; mobile threat defense only in Jamf for Mobile, C9) |
| Compliance evidence | 15% | 10 = SOC 2 Type 2 + ISO 27001 + FedRAMP; 8 = SOC 2 + ISO 27001; 5 = one; 2 = none | 8 | C12 (no "Type 2", StateRAMP not FedRAMP) |
| Price transparency | 15% | 10 = every plan priced publicly; minus 2 per unpriced product line | 8 | C6, C8, C10 (Jamf School unpriced) |
Total = 0.3x8 + 0.2x10 + 0.2x8 + 0.15x8 + 0.15x8 = 2.4 + 2.0 + 1.6 + 1.2 + 1.2 = **8.4**

Alternatives: Microsoft Intune, Mosyle, Addigy. Not scored. Excluded-vendor check: JumpCloud, NinjaOne, ManageEngine, Kandji-adjacent? (Kandji not on list but not used), Hexnode not used (quote could not be matched as one sentence). Integrations line uses only names on jamf.com/integrations: Apple, Google, Microsoft, Okta, ServiceNow (none excluded; AWS allowed but not used).

## Item dossier
- Jamf: Apple-only device management and security vendor, co-founded 2000. Products: Jamf Pro, Jamf Connect, Jamf Protect, Jamf Now, Jamf School. Pricing bundles Jamf for Mac ($12.50) and Jamf for Mobile ($5.75), annual, 25-device minimum.

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| C1 | Jamf co-founded in 2000 | https://www.jamf.com/about/ | 1 vendor | 2026-11-15 | "He co-founded Jamf in 2000" |
| C2 | 76,600+ organizations; 33.6M+ devices | https://www.jamf.com/about/ | 1 vendor | 2026-11-15 | "More than 76,600 organizations rely on Jamf" / "Jamf manages and secures more than 33.6 million devices" |
| C3 | Jamf Pro zero-touch for Mac, iPhone, iPad, Apple TV incl. BYOD | https://www.jamf.com/products/jamf-pro/ | 1 vendor | 2026-11-15 | "Provision Mac, iPhone, iPad or Apple TV with hands-free zero-touch deployment for your users" |
| C4 | Jamf Pro description | https://www.jamf.com/products/jamf-pro/ | 1 vendor | 2026-11-15 | "Jamf Pro delivers automated Apple device management and security, helping IT teams configure, protect, and patch devices" |
| C5 | Self Service+ and patching | https://www.jamf.com/products/jamf-pro/ | 1 vendor | 2026-11-15 | "Users can install apps, update software and maintain their own devices." / "patch all your Apple devices without needing user interaction" |
| C6 | Jamf for Mac $12.50, billing basis | https://www.jamf.com/pricing/ | 1 vendor | 2026-11-15 | "per macOS device, per month, billed annually, 25-device minimum" |
| C7 | Jamf for Mac powered by Pro, Connect, Protect; includes | https://www.jamf.com/pricing/ | 1 vendor | 2026-11-15 | "Jamf Pro, Jamf Connect and Jamf Protect" / "Endpoint protection, vulnerability management and content filtering" / "Identity and access management, Zero Trust Network Access" |
| C8 | Jamf for Mobile $5.75, billing basis | https://www.jamf.com/pricing/ | 1 vendor | 2026-11-15 | "per mobile device, per month, billed annually, 25-device minimum" |
| C9 | Jamf for Mobile includes | https://www.jamf.com/pricing/ | 1 vendor | 2026-11-15 | "Mobile threat defense" / "Zero Trust Network Access for mobile devices" |
| C10 | Jamf Now from $4, under 25 employees | https://www.jamf.com/pricing/ | 1 vendor | 2026-11-15 | "Starting at $4 per device, per month" / "Apple management and security for organizations with less than 25 employees." |
| C11 | Free 14-day trial | https://www.jamf.com/pricing/ | 1 vendor | 2026-11-15 | "You can also request a free 14-day trial." |
| C12 | Trust certifications | https://www.jamf.com/trust-center/ | 1 vendor | 2026-11-15 | "certifications like SOC 2, ISO 27001 and StateRAMP" |
| C13 | Jamf Now free for 3 devices | https://www.jamf.com/products/jamf-now/ | 1 vendor | 2026-11-15 | "Manage up to 3 devices for free." |
| C14 | Jamf School for K-12 | https://www.jamf.com/products/jamf-school/ | 1 vendor | 2026-11-15 | "Jamf School offers an easy MDM for school devices" |
| C15 | Jamf Protect description | https://www.jamf.com/products/jamf-protect/ | 1 vendor | 2026-11-15 | "Jamf Protect is best-in-class Apple endpoint security for work." |
| C16 | Jamf Connect description | https://www.jamf.com/products/jamf-connect/ | 1 vendor | 2026-11-15 | "Jamf Connect provides frictionless Mac authentication and secure access to everything users need with a single cloud sign-on." |
| C17 | Integrations partners | https://www.jamf.com/integrations/ | 1 vendor | 2026-11-15 | Partner names listed: Apple, Google, Microsoft, Okta, ServiceNow; "Visit the Jamf Marketplace for a full listing of partners and integrations available with Jamf." |
| C18 | Intune platforms | https://learn.microsoft.com/en-us/intune/fundamentals/what-is-intune | 1 vendor | 2026-11-15 | "Supported platforms include Android, iOS/iPadOS, Linux, macOS, tvOS, visionOS, and Windows." |
| C19 | Mosyle description | https://mosyle.com/ | 1 vendor | 2026-11-15 | "The best solutions, integrated to make Apple devices Work & School Ready." |
| C20 | Addigy description | https://addigy.com/ | 1 vendor | 2026-11-15 | "See every device in real time, manage it your way, and keep Apple expertise on your side." |
| C22 | Jamf Pro docs cover ADE, App Installers, Managed Software Updates, DDM | https://learn.jamf.com/r/en-US/jamf-pro-documentation-current/Jamf_Pro_Documentation | 1 vendor | 2026-11-15 | "Automated Device Enrollment for Computers" / "App Installers" / "Managed Software Updates" / "Declarative Device Management" |
| C23 | Jamf Now includes malware protection | https://www.jamf.com/pricing/ | 1 vendor | 2026-11-15 | "macOS malware protection" |
| C24 | Francisco Partners acquisition completed Jan 2026 | https://www.jamf.com/resources/press-releases/jamf-names-beth-tschida-as-chief-executive-officer/ | 1 vendor | 2026-11-15 | "following Francisco Partners' acquisition, completed in January 2026." |
| C25 | Mosyle patching line (replaces C19) | https://mosyle.com/ | 1 vendor | 2026-11-15 | "installation and patching of virtually any compatible application." |
| C21 | Jamf Pro docs version 11.34.0 | https://learn.jamf.com/r/en-US/jamf-pro-documentation-current/Jamf_Pro_Documentation | 1 vendor | 2026-11-15 | docs index titled for Jamf Pro 11.34.0 (not quoted on page) |

## Gaps and open questions
- Jamf School and education pricing not published on the pricing page.
- Cloud vs on-premises hosting for Jamf Pro not stated on pages fetched; left off the page.
- Screenshots (Fig 1 to 3) marked for the user.
- No /jamf-alternatives/ page and no list ranks Jamf yet, so APPEARS IN is pending.
- Review rubric differs from page-structures 2.3 testing weights (docs-based MDM criteria); lead/auditor to confirm category weights.
