---
title: "Jamf vs Kandji 2026"
seo_title: "Jamf vs Kandji 2026 | TheDevEdit"
meta_description: "Jamf vs Kandji (now Iru) compared from official docs: platform coverage, deployment automation, bundled security, compliance and pricing, as of Dec 2026."
slug: jamf-vs-kandji
url: /jamf-vs-kandji/
canonical: https://thedevedit.com/jamf-vs-kandji/
category: it-management
content_type: compare
structure: page-structures.md section 3
rubric: jamf-review
author: Zaid Bin Ashraf
tool_a: Jamf          # left side of the duel; the H1 order
tool_b: Kandji
primary_keyword: jamf vs kandji (proposed)
secondary_keywords: kandji vs jamf, jamf vs iru, kandji pricing, jamf pricing (proposed)
search_intent: commercial investigation (proposed)
target_audience: IT admins and IT leads choosing device management for Apple-first or mixed Mac and Windows fleets (proposed)
last_updated: 2026-12-05
prices_checked: Dec 05, 2026
item_count: 2
word_count: 959
revision: 1
research: research.md
---

# Jamf vs Kandji 2026

Jamf vs Kandji (now Iru) compared from official docs and pricing pages, without hands-on testing: platforms, deployment, bundled security, compliance and pricing, so you can pick the right tool for your team.

`// VERDICT`

Pick Jamf if your fleet is Apple-first and you want endpoint protection and ZTNA inside a published per-device bundle. Pick Kandji if you must manage Windows 11 PCs alongside Macs and can work with quote-based pricing.

`// AT A GLANCE`

| | Jamf | Kandji |
|---|---|---|
| Pricing from | $4 per device/month (Dec 2026) | Custom quote |
| Free tier | Jamf Now, up to 3 devices | 14-day free trial |
| Team plan | Jamf for Mac, $12.50/Mac/month (Dec 2026) | Modular licenses, annual contract |
| Enterprise plan | Contact Us; Premium Cloud option | Custom quote |
| Deployment | Jamf Cloud; bundles are cloud-only | Cloud-native on AWS |
| SSO | SAML SSO via your IdP | Native Entra ID or Google; SAML |
| Platforms | Apple, plus Android | Apple, Windows 11, Android |
| Endpoint security | Included in Jamf for Mac | EDR is an add-on |
| Compliance | SOC 2, ISO 27001, StateRAMP | SOC 2 Type 2, ISO 27001 |

`// OVERVIEW`

### Jamf

Jamf builds Apple-first device management and security software. [Jamf's product page](https://www.jamf.com/products/jamf-pro/) says "Jamf Pro delivers automated Apple device management and security, helping IT teams configure, protect, and patch devices using native Apple features."

### Kandji

Kandji has been renamed: [Iru's site](https://www.iru.com/kandji-mdm) says "Kandji is now Iru" and "Kandji Device Management is now Iru Endpoint Management." [Iru's docs](https://docs.iru.com/en/iru/platform-overview/iru-overview) say the platform "brings identity, device management, and compliance together in one system."

`// FEATURE BY FEATURE`

### Platform coverage

[Jamf's pricing page](https://www.jamf.com/pricing/) lists Jamf for Mobile support for "iOS, iPadOS, visionOS, watchOS, tvOS and Android," while Jamf for Mac covers macOS. [Iru's requirements](https://docs.iru.com/en/iru/requirements/device-requirements) say "Iru supports managing Apple devices, Windows computers, and Android mobile devices."

**Winner:** Tie, both manage Apple and Android devices.

### Deployment automation

[Jamf Pro](https://www.jamf.com/products/jamf-pro/) offers "hands-free zero-touch deployment" and can "patch all your Apple devices without needing user interaction." [Iru's enrollment guide](https://docs.iru.com/en/endpoint/settings/apple-integrations/configure-automated-device-enrollment) says devices "are managed and supervised as soon as they are activated," and [Managed OS](https://docs.iru.com/en/endpoint/library/managed-os/understanding-managed-os-for-apple-platforms) "deploys and enforces OS updates."

**Winner:** Tie, both automate enrollment and updates.

### Bundled security

[Jamf for Mac](https://www.jamf.com/pricing/) includes "Endpoint protection, vulnerability management and content filtering" plus "Zero Trust Network Access." For Kandji, [Iru's EDR docs](https://docs.iru.com/en/endpoint/endpoint-detection-response-edr/endpoint-detection-and-response-edr-overview) state "The Endpoint Detection and Response add-on is required to use the EDR Library Item."

**Winner:** Jamf, security ships inside the Mac bundle.

### Compliance

Jamf's [trust center](https://www.jamf.com/trust-center/) cites "certifications like SOC 2, ISO 27001 and StateRAMP." Iru's [security page](https://www.iru.com/security) lists "SOC 2 Type 2" and "ISO 27001" under "Certifications and frameworks."

**Winner:** Tie, both cite SOC 2 and ISO 27001.

### Pricing transparency

Jamf publishes per-device prices, with [Jamf Now](https://www.jamf.com/pricing/) "Starting at $4 per device, per month" as of December 2026. [Iru's pricing page](https://www.iru.com/pricing) offers "Get a custom quote" and says "Licensing is modular," scaling with computers, mobile devices and SSO users.

**Winner:** Jamf, per-device prices are public.

`// PRICING`

Prices as of December 2026. Jamf bills its Mac and Mobile bundles annually, and [Iru's pricing FAQ](https://www.iru.com/pricing) says "Iru contracts are annual commitments, billed annually."

| | Jamf | Kandji |
|---|---|---|
| Free | Jamf Now: up to 3 devices free | 14-day free trial |
| Entry | Jamf Now: from $4 per device/month | Custom quote |
| Mid | Jamf for Mobile: $5.75 per device/month | Custom quote |
| High use | Jamf for Mac: $12.50 per Mac/month | Custom quote |
| Team | Mac and Mobile: 25-device minimum | Modular licenses by product |
| Enterprise | Contact Us; Premium Cloud option | Custom quote, annual contract |

[Jamf's pricing page](https://www.jamf.com/pricing/) prices Jamf for Mac "per macOS device, per month, billed annually, 25-device minimum." At that minimum, 25 Macs cost $312.50 a month, or $3,750 a year.

`// STRENGTHS AND WEAKNESSES`

**Jamf pros**
- Public prices for every business plan
- Mac bundle includes endpoint protection and ZTNA
- AI Governance built into Jamf for Mac

**Kandji pros**
- Manages Apple, Windows 11 and Android devices
- Auto Apps patches 600+ Mac and Windows apps
- Native Entra ID and Google admin sign-in

**Jamf cons**
- 25-device minimum on Mac and Mobile bundles
- Mac and Mobile bundles are cloud-only
- Jamf Now built for under 25 employees

**Kandji cons**
- Quote-only pricing on Iru's website
- EDR and vulnerability management licensed separately
- Android management requires Android 14 or later

`// WHO SHOULD CHOOSE WHICH`

**Choose Jamf if** your fleet is mostly Macs, iPhones and iPads and you want security bundled at a listed price.

**Choose Kandji if** you run Windows 11 PCs beside your Macs and want both managed from one platform.

`// FAQ`

**Does Jamf manage Windows PCs?**
Not through its device management bundles, which list macOS, Apple mobile platforms and Android on [Jamf's pricing page](https://www.jamf.com/pricing/). Windows shows up in Jamf's security tools instead: its January 2025 [platform post](https://www.jamf.com/blog/what-device-platforms-does-jamf-supports/) says Jamf Connect ZTNA is "Available for Mac, iPad, iPhone, Apple Vision Pro, Android and Windows."

**Do Kandji-managed devices change under the Iru name?**
Iru says no: its [FAQ](https://www.iru.com/kandji-mdm) states "There are no changes on devices managed by Kandji." App names did change, and the [brand update](https://docs.iru.com/en/iru/platform-overview/iru-brand-update) notes "Kandji Self Service is now Iru Self Service," while "Some internal identifiers still use Kandji-prefixed values for compatibility."

**Can you move a Mac fleet from Jamf to Kandji?**
Yes, and [Iru's pricing FAQ](https://www.iru.com/pricing) says "Iru includes free onboarding and migration support for all customers." Iru also claims on the same [pricing page](https://www.iru.com/pricing) that its Migration Agent can "Migrate thousands of Mac devices from your existing MDM to Iru within days."

**Can you trial both before buying?**
Yes, both offer 14-day trials: [Jamf's pricing FAQ](https://www.jamf.com/pricing/) says "You can also request a free 14-day trial." Iru's trial covers "Workforce Identity, Endpoint Management, Vulnerability Management, and Endpoint Detection & Response," per [its pricing page](https://www.iru.com/pricing), with compliance products shown by demo.

**About the author**
Zaid Bin Ashraf researched this comparison from Jamf and Iru product pages, documentation, pricing and trust pages, with prices checked on Dec 5, 2026.

`// COMPARE MORE`

Compare more device management options on our [IT management](/it-management/) hub.
