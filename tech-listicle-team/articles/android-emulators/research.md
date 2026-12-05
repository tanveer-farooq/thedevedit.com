# Research: Android emulators
Date: 2026-12-05

## Inputs
- slug: android-emulators · url: /android-emulators/ · content_type: tools · structure: page-structures.md section 1 (Cards layout)
- rubric: android-emulators (approved by user 2026-12-05, rubrics.md)
- author: Sameer Misger (dev tools) · category: dev-tools · ships noindex
- primary_keyword: android emulators
- secondary_keywords (proposed): android emulator for pc, best android emulator, android emulator for mac, android emulator for app testing. Reason: the top-ranking pages split between PC/Mac gaming players and developer emulators.
- search_intent: commercial (brief)
- target_audience (proposed): developers, QA engineers and IT teams choosing an Android emulator for app development, testing or running Android apps on a desktop. Reason: B2B site; the SERP mixes developer and gaming intent, so the list covers both and says which is which.
- item_count: 7 · test_data: none (docs-based page)

## Search intent and SERP notes
- Ahrefs `keywords-explorer-overview` and `serp-overview` both returned "Insufficient plan" (HTTP 400), so no volume or SERP export. SERP read through web search on 2026-12-05.
- Top results (androidauthority.com, geekflare.com, thectoclub.com, aimultiple.com, codersera.com, qamadness.com) are 7 to 12 item lists mixing gaming players (BlueStacks, LDPlayer, MuMu Player, MEmu, NoxPlayer) with developer tools (Android Studio's emulator, Genymotion) and sometimes Linux options (Waydroid, Bliss OS).
- Gaps: most lists don't say which tools show ads on the free tier, which need a paid plan for macOS (MuMu Player), or that Google's Windows hypervisor driver (AEHD) is sunset on Dec 31, 2026. Few give dated prices or separate developer features (ADB, device profiles, sensors) from gaming features.

## Methodology
- Inclusion criteria: runs Android apps on a desktop OS or in a cloud browser; a vendor download or sign-up page and docs; a vendor-dated release or update in the last 12 months; passes tech-listicle-team/excluded-vendors.md.
- Candidates from the SERP pages above plus vendor sites: Android Emulator, Genymotion, BlueStacks, MuMu Player, LDPlayer, MEmu, NoxPlayer, Waydroid, Appetize, Bliss OS, Sauce Labs and Firebase Test Lab virtual devices.
- Ordered by the approved `android-emulators` rubric (internal; not shown on the page). Tie (BlueStacks and MuMu Player, same unrounded total) broken alphabetically.
- Docs-based: official docs, pricing, help, release notes and privacy pages fetched 2026-12-05. No installs, no hands-on testing, no benchmarks.

### Also considered (not on the page; "Also considered" does not render)
| Tool | Why it missed |
|---|---|
| NoxPlayer | bignox.com lists "Version 7.0.6.1 2024/08/12" as the current download: no dated release in the last 12 months. |
| Waydroid | A Linux container, not an emulator; Linux-only; its image "is currently based on Android 13" (waydro.id). Its code and releases are hosted on an excluded vendor's site, so we can't link its release history. |
| Bliss OS | A full Android OS install for PCs rather than an emulator app. |
| Sauce Labs, Firebase Test Lab | Device-testing clouds, not emulator apps; better fit for /mobile-testing-tools/. |

### Excluded-vendor check
All 7 listed tools and their companies checked against excluded-vendors.md on 2026-12-05: Google (Android Emulator), Genymobile (Genymotion), now.gg (BlueStacks), NetEase (MuMu Player), Appetize, JUST OKAY LIMITED / XUANZHI INTERNATIONAL (LDPlayer), Microvirt (MEmu). None listed. Excluded vendors that make Android device or emulator products and were left out: Parallels, Pcloudy, TestMu AI, TestGrid, SmartBear (BitBar), Perforce (Perfecto), Digital.ai, Bitrise. Integration lines avoid GitHub (Genymotion SaaS docs mention GitHub sign-in; not used) and Stripe (Appetize FAQ; not used).

## Item dossiers
- **Android Emulator (Google):** ships with Android Studio; Windows 10+, macOS 12+, Linux, ChromeOS; 64 concurrent devices; emulator 37.3.10 stable Nov 19, 2026; AEHD sunset Dec 31, 2026. Free under the SDK licence.
- **Genymotion (Genymobile):** Desktop (Windows 11, macOS 15/26, Ubuntu/Debian/Fedora) plus SaaS, PaaS and self-hosted; free Personal Use; Indie $239.99/yr per computer; Business $479.99/yr; SaaS $0.06/min. Android 17 on SaaS Dec 2, 2026.
- **BlueStacks (now.gg):** BlueStacks 5 on Windows (Android 13 64-bit beta), BlueStacks 16 beta with Android 16 (Nov 4, 2026), BlueStacks Air on Apple silicon Macs; Prime $7.99/month ad-free.
- **MuMu Player (NetEase):** Windows V6.8.20 (Dec 3, 2026), macOS V1.8.11 Apple silicon (needs SVIP), Windows ARM beta; Android 15 and 12; Premium $10.00/30 days promo.
- **Appetize:** cloud emulators in the browser; Android up to 17 (changelog, Aug 2026); Free (30 min/month, 2 devices), Starter $59/mo annual or $89 monthly, Premium $319/mo annual; SOC 2 Type 2, ISO 27001; dated changelog through Nov 2026.
- **LDPlayer:** Windows; LDPlayer 9 (Android 9) and LDPlayer 14 (Android 14, "Beta" on homepage); version history through 14.0.39.0 (26 Nov 2026); ldconsole CLI; LD Premium removes ads, no public price.
- **MEmu (Microvirt):** Windows; 9.5.9 release notes dated 2026-11-19; Android 9 and 12 instances; free, "may contain advertisements"; MEmu for Business offers ad removal and custom builds via a contact form, no public price.

## Rubric
rubric: android-emulators (copied word for word from tech-listicle-team/rubrics.md)

Status: approved (user, 2026-12-05)
Source page type: tool

| Criterion | Weight | Rule |
|---|---|---|
| Emulation capability | 30% | Six elements: Google Play or APK install, hardware acceleration (Hyper-V, KVM, HAXM or Apple silicon), multiple instances, configurable device profiles (screen size and Android version), ADB access, sensor simulation (GPS, camera or rotation). 10, minus 1 each not documented, floor 5. |
| Host platforms | 15% | Windows, macOS, Linux or cloud browser. 10 = all three, 8 = two, 6 = one. |
| Free and entry access | 15% | 10 = free edition plus a paid plan at or below $10/month, or fully free; 8 = one holds; 6 = neither. Trials don't count. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, no published entry price, usage or add-on rates not published, annual-only or minimum terms on the entry plan. A tool with no paid product scores 10. |
| Security and maintenance | 25% | From 10, minus 1 each missing: Android 13 or later image, a release in the last 6 months, a privacy policy that states what the emulator collects, free edition without ads, a business or team licence, an official signed download (floor 4). |

Rules applied evenly (writer's readings, flagged for the auditor):
- Hardware acceleration: vendor docs for Hyper-V/WHPX, KVM, Apple silicon images, or the VT-x/AMD-V virtualization the emulator requires count. A cloud service with no host acceleration documented loses the point.
- Host platforms: a cloud-browser-only tool counts as one option (6). A tool with a cloud product plus desktop apps is scored on the desktop OS count, capped at 10.
- Free and entry: plans limited to students or other eligibility groups (Genymotion Educational) are not counted as the paid entry plan. A promotional price that meets the threshold on the day checked counts (MuMu Player $10.00, standard $12.00).
- Free edition without ads: credited unless the vendor documents ads in the free edition (BlueStacks, MuMu Player, LDPlayer, MEmu document them).
- Official signed download: credited when the vendor publishes a checksum or states the installer is signed. A cloud-only tool has no download and loses the point (literal rule; no N/A written in the rubric).
- A release in the last 6 months: a vendor-dated release note, changelog, download-page date or release post on or after 2026-06-05.

### Score sheet (internal; never on the page)
| Tool | Emulation capability | Host platforms | Free and entry access | Pricing clarity | Security and maintenance | Unrounded | Score |
|---|---|---|---|---|---|---|---|
| Android Emulator | 10: all six (A2, A3, A4, A5, A7, A8) | 10: Windows, macOS, Linux (A6) | 10: fully free (A12) | 10: no paid product | 9: no business licence; Android 16/17 images, release Nov 19 2026 (A9), SDK licence states collection (A11), SHA-256 published (A13) | 9.75 | 9.8 |
| Genymotion | 10: Play via Open GApps, APK (G6); KVM/Apple silicon (G4, G5); 2 simultaneous SaaS devices (G9); templates Android 5.1 to latest (G3); ADB (G7); GPS (G3) | 10: Windows, Linux, macOS (G2) + SaaS | 8: free Personal Use; cheapest open paid plan Indie $239.99/yr | 8: Premium contact sales; Indie annual-only | 10: Android 17 SaaS (G12), Desktop release Sep 24 2026 (G13), privacy notice (G15), "No Ads / No Adware" ticked for Free (G11), Business licence (G10), SHA256 on download page (G14) | 9.40 | 9.4 |
| BlueStacks | 10: Google Play (B6), Hyper-V (B8), multi-instance (B7), device profile + resolution (B9), ADB toggle in Advanced tab (B9, page dated Nov 3, 2026), camera/orientation (B9) | 8: Windows, macOS (B4, B5) | 10: Prime shows "Coming Soon" (B16), so no buyable paid plan: fully free | 10: no buyable paid product | 7: Android 16 beta (B1), release Nov 4 2026 (B2), privacy policy (B13; current in-force version, effective July 11, 2024, B13b; credited under ruling 7); free edition has ads (B11); no business licence; no vendor checksum or signing statement | 8.95 | 9.0 |
| MuMu Player | 10: APK via adb install (M6), Apple silicon (M3), unlimited instances (M1), resolution, DPI and device-model settings (M12, V5.3.3 dated 2025-08-07) + Android 15/12 (M1), ADB (M6), Virtual Location (M8) | 8: Windows, macOS (M2) | 10: free + Premium $10.00/30 days (M5) | 10: published monthly price | 7: Android 15 (M1), V6.8.20 Dec 3 2026 (M3), privacy policy (M9); ad-free only for members (M4); no business licence; no checksum | 8.95 | 9.0 |
| Appetize | 9: APK upload (P5, updated 1 year ago), multiple active devices (P1), device/OS choice (P3), ADB tunnel (P4), mock location via SDK setLocation (P14, updated 1 month ago); no host acceleration documented | 6: cloud browser only | 8: Free plan; Starter $59/mo annual | 9: Enterprise is contact sales | 9: Android 17 (P13), changelog entry Nov 2026 (P13), privacy policy states data (P9, ruling 4), no ads, team plans; no download | 8.40 | 8.4 |
| LDPlayer | 10: installapp (L5), VT (L7), multi-instance (L2), resolution + Android 9/14 builds (L1, L5), ADB (L3), GPS (L5) | 6: Windows (L4) | 8: free; LD Premium price not published | 9: no published entry price | 7: Android 14 (L1), release 14.0.39.0 dated 26 Nov 2026 (L10), privacy policy lists collected data (L11); ads in free edition (L6, L8); no business licence; no checksum | 8.20 | 8.2 |
| MEmu | 8: Google Play (E4), virtualization FAQ (E2), Multi-MEmu (E3), ADB (E3); screen-size profiles and rotation documented only in a 2020 blog post (fails ruling 2); /business has only a "Customize the device profiles" heading | 6: Windows (E2) | 8: free edition; business offer (E8) has no published price | 9: business tier is contact-form only | 7: release notes 2026-11-19 (E3), privacy policy (E6; current in-force version, last updated Sep 2019, E10; credited under ruling 7), business licence via /business (E8); newest image Android 12 (E3, E4); free edition may contain ads (E1); no checksum | 7.60 | 7.6 |

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence snippet |
|---|---|---|---|---|---|
| A1 | What the emulator is | https://developer.android.com/studio/run/emulator | 1 | 2026-12-05 | "The Android Emulator simulates Android devices on your computer so that you can test your application on a variety of devices and Android API levels without needing to have each physical device." |
| A2 | Sensors and Play Store | https://developer.android.com/studio/run/emulator | 1 | 2026-12-05 | "simulate rotation and other hardware sensors, access the Google Play Store, and much more" |
| A3 | Ships with Android Studio | https://developer.android.com/studio/run/emulator | 1 | 2026-12-05 | "The emulator comes with Android Studio, so you don't need to install it separately." |
| A4 | Device types | https://developer.android.com/studio/run/emulator | 1 | 2026-12-05 | "predefined configurations for various Android phone, tablet, Wear OS, Android Automotive OS, and Android TV devices" |
| A5 | 64 concurrent devices | https://developer.android.com/studio/run/emulator-commandline | 1 | 2026-12-05 | "allowing for 64 concurrent virtual devices" |
| A6 | Host OS and specs | https://developer.android.com/studio/run/emulator | 1 | 2026-12-05 | "64-bit Windows 10 or higher, MacOS 12 or higher, Linux, or ChromeOS operating system" |
| A6b | 16 GB RAM recommended | https://developer.android.com/studio/run/emulator | 1 | 2026-12-05 | "16 GB RAM" |
| A7 | Hardware profiles | https://developer.android.com/studio/run/managing-avds | 1 | 2026-12-05 | "An AVD contains a hardware profile, system image, storage area, skin, and other properties." |
| A7b | Gradle Managed Devices | https://developer.android.com/studio/run/managing-avds | 1 | 2026-12-05 | "consider using Gradle Managed Devices" |
| A8 | Location simulation | https://developer.android.com/studio/run/emulator-extended-controls | 1 | 2026-12-05 | "The emulator lets you simulate "my location" information" |
| A9 | Latest release | https://developer.android.com/studio/releases/emulator | 1 | 2026-12-05 | "37.3.10 Stable (Nov 19, 2026)" |
| A10 | AEHD sunset | https://developer.android.com/studio/run/emulator-acceleration | 1 | 2026-12-05 | "Android Emulator hypervisor driver will be sunset on December 31, 2026." |
| A10b | Apple silicon support | https://developer.android.com/studio/run/emulator-acceleration | 1 | 2026-12-05 | "Apple silicon" |
| A11 | Usage statistics | https://developer.android.com/studio/terms | 1 | 2026-12-05 | "Google may collect certain usage statistics from the software" |
| A12 | Royalty-free licence, limited use | https://developer.android.com/studio/terms | 1 | 2026-12-05 | "royalty-free, non-assignable, non-exclusive, and non-sublicensable license to use the SDK solely to develop applications for compatible implementations of Android" |
| A13 | SHA-256 checksums | https://developer.android.com/studio | 1 | 2026-12-05 | "SHA-256 checksum" |
| A14 | Emulator console | https://developer.android.com/studio/run/advanced-emulator-usage | 1 | 2026-12-05 | "you can send emulator console commands" |
| G1 | Genymotion Desktop definition | https://docs.genymotion.com/quickstart/desktop_install/ | 1 | 2026-12-05 | "Genymotion Desktop is a local Android emulator for PC and Mac." |
| G2 | Host OS | https://www.genymotion.com/product-desktop/ | 3 | 2026-12-05 | "Available for Windows, Linux and macOS." |
| G3 | Templates and widgets | https://www.genymotion.com/product-desktop/ | 3 | 2026-12-05 | "Over 40 ready-to-use customizable phone & tablet templates with Android 5.1 to the latest stable version." |
| G3b | Sensor widgets | https://www.genymotion.com/product-desktop/ | 3 | 2026-12-05 | "GPS spoofing, Camera & Media injection, Biometrics and many more!" |
| G4 | Apple silicon images | https://www.genymotion.com/product-desktop/ | 3 | 2026-12-05 | "Native ARM64 images are available on Apple Mac M series, without any translation layers!" |
| G5 | KVM on Linux; VMs unsupported | https://docs.genymotion.com/quickstart/desktop_install/ | 1 | 2026-12-05 | "Virtual environments such as Virtual Machines, VPS or Docker are not supported." |
| G5b | Hyper-V conflict | https://docs.genymotion.com/quickstart/desktop_install/ | 1 | 2026-12-05 | "Genymotion does not work well with VirtualBox hypervisor when Hyper-V is enabled" |
| G6 | Google Play via Open GApps | https://docs.genymotion.com/usage/desktop/install_apps/ | 1 | 2026-12-05 | "you need to use the Open GApps widget to install them" |
| G7 | ADB IDEs | https://www.genymotion.com/product-desktop/ | 3 | 2026-12-05 | "Compatible with any ADB-based IDE, such as Android Studio." |
| G8 | Pricing: free and Indie | https://www.genymotion.com/pricing/ | 3 | 2026-12-05 | "Does not apply to employees, contractors & resellers." |
| G8b | SaaS per-minute rate | https://www.genymotion.com/pricing/ | 3 | 2026-12-05 | "minute per running virtual device" |
| G8c | Cloud platforms rate | https://www.genymotion.com/pricing/ | 3 | 2026-12-05 | "hour per instance, without Cloud platform fees" |
| G8d | Personal-use limits | https://www.genymotion.com/pricing/ | 3 | 2026-12-05 | "The following features are not available in personal use mode: Latest available Android version Quick boot Camera and Media injection widgets" |
| G9 | 2 simultaneous SaaS devices | https://www.genymotion.com/product-cloud/ | 3 | 2026-12-05 | "The default Pay-as-you-go plan only allows 2 simultaneous devices" |
| G10 | Business licence | https://www.genymotion.com/pricing/ | 3 | 2026-12-05 | "Business Companies and Employees" |
| G11 | No ads row | https://www.genymotion.com/pricing/ | 3 | 2026-12-05 | "No Ads / No Adware" |
| G12 | Android 17 on SaaS | https://docs.genymotion.com/changelog/saas/changelog/ | 1 | 2026-12-05 | "Android 17 image has been released." |
| G13 | Desktop release post | https://www.genymotion.com/blog/ | 3 | 2026-12-05 | "September 24, 2026 We are extremely pleased to introduce the latest release of Genymotion Desktop" |
| G14 | SHA256 on download page | https://www.genymotion.com/product-desktop/download/ | 3 | 2026-12-05 | "SHA256" |
| G15 | Privacy notice | https://www.genymotion.com/privacy-statement/ | 2 | 2026-12-05 | "how Genymobile collects and handles information about you and your usage of our product" |
| G16 | PaaS clouds | https://www.genymotion.com/pricing/ | 3 | 2026-12-05 | "Integrate into your AWS, GCP, Azure, or Alibaba Cloud" |
| G17 | Desktop 3.11.0 SaaS integration | https://docs.genymotion.com/changelog/desktop/3_x/ | 1 | 2026-12-05 | "You can now create and delete Genymotion SaaS virtual devices directly within the app." |
| B1 | BlueStacks 16 | https://www.bluestacks.com/products/bluestacks16 | 3 | 2026-12-05 | "BlueStacks 16 runs Android 16 on your PC, with separate app windows, high-refresh gameplay and Smart App Archiving." |
| B2 | BlueStacks 16 date | https://www.bluestacks.com/blog/bluestacks-exclusives/bluestacks-16-en.html | 3 | 2026-12-05 | "Nov 04, 2026" |
| B3 | BlueStacks 16 requirements | https://www.bluestacks.com/products/bluestacks16 | 3 | 2026-12-05 | "8GB RAM at least" |
| B4 | Windows builds incl. Android 13 beta | https://www.bluestacks.com/download.html | 3 | 2026-12-05 | "Android 13 64-bit (Beta)" |
| B5 | BlueStacks Air | https://www.bluestacks.com/mac | 3 | 2026-12-05 | "BlueStacks Air Built for Apple Silicon Mac" |
| B5b | Air is free | https://www.bluestacks.com/mac | 3 | 2026-12-05 | "Is BlueStacks Air Free for Mac users? Yes, it’s completely free." |
| B6 | Google Play sign-in | https://www.bluestacks.com/download.html | 3 | 2026-12-05 | "Google account login is required to help install games from Google Play Store" |
| B7 | Multi-instance batches | https://www.bluestacks.com/features/multi-instance.html | 3 | 2026-12-05 | "Create, close, launch and remove instances in batches" |
| B8 | Hyper-V | https://support.bluestacks.com/hc/en-us/articles/4415238471053-System-requirements-for-BlueStacks-5-on-Hyper-V-enabled-Windows-10-and-11 | 2 | 2026-12-05 | "With BlueStacks version 5.20 and above, you can run BlueStacks 5 with Hyper-V enabled or disabled." |
| B9 | Settings: device profile, camera, display | https://support.bluestacks.com/hc/en-us/articles/360053245871-How-to-use-the-BlueStacks-5-Settings-menu | 2 | 2026-12-05 | "From this tab, you can select your device profile and/or mobile network provider." |
| B9b | Nougat 64-bit removed | https://support.bluestacks.com/hc/en-us/articles/360053245871-How-to-use-the-BlueStacks-5-Settings-menu | 2 | 2026-12-05 | "Nougat 64-bit will no longer be available for creating new instances through the Multi-Instance Manager" |
| B10 | ADB toggle | https://support.bluestacks.com/hc/en-us/articles/23925869130381-How-to-enable-Android-Debug-Bridge-on-BlueStacks-5 | 2 | 2026-12-05 | "You can now interact with the ADB shell" |
| B11 | Prime price and ad-free | https://now.gg/myaccount/nowbux?tab=prime&source=bluestacks_website | 3 | 2026-12-05 | "BlueStacks Prime costs $7.99/month." |
| B11b | Prime ad-free | https://now.gg/myaccount/nowbux?tab=prime&source=bluestacks_website | 3 | 2026-12-05 | "Ad-free gameplay" |
| B12 | Owner | https://www.bluestacks.com/download.html | 3 | 2026-12-05 | "BlueStacks name and logo are registered trademarks of now.gg, inc" |
| B13 | Privacy policy | https://www.bluestacks.com/terms-and-privacy.html | 2 | 2026-12-05 | "What Personal Data Do We Collect From You?" |
| M1 | Android 15 + 12, unlimited instances | https://www.mumuplayer.com/ | 3 | 2026-12-05 | "Run unlimited instances with Android 15 and Android 12 simultaneously." |
| M2 | Platforms | https://www.mumuplayer.com/ | 3 | 2026-12-05 | "Supports Windows, Windows on ARM, and macOS." |
| M3 | Versions and Apple silicon | https://www.mumuplayer.com/download/ | 3 | 2026-12-05 | "Requires Apple Silicon Mac" |
| M3b | Windows latest update | https://www.mumuplayer.com/download/ | 3 | 2026-12-05 | "Latest update: Dec 3, 2026" |
| M4 | macOS needs SVIP; ad-free for members | https://www.mumuplayer.com/help/win/membership-benefits.html | 2 | 2026-12-05 | "An SVIP membership is required to use the macOS version of MuMuPlayer." |
| M4b | Ad-free with membership | https://www.mumuplayer.com/help/win/membership-benefits.html | 2 | 2026-12-05 | "With an active VIP or SVIP membership , you can enjoy an ad-free experience" |
| M5 | Premium price | https://www.mumuplayer.com/help/win/membership-benefits.html | 2 | 2026-12-05 | "Monthly: $10.00 every 30 days (standard price: $12.00)" |
| M5b | Annual price (promotional; standard price $144.00) | https://www.mumuplayer.com/help/win/membership-benefits.html | 2 | 2026-12-05 | "Annual: $72.00 every 365 days (standard price: $144.00)" |
| M6 | ADB port and APK install | https://www.mumuplayer.com/help/win/developers-essentials-manual.html | 2 | 2026-12-05 | "adb connect 127.0.0.1:7555" |
| M7 | Mac CLI creates devices (dated Jun 3, 2024: page fact only; no longer on the page) | https://www.mumuplayer.com/help/mac/developer-support-function.html | 2 | 2026-12-05 | "connecting to Android devices via ADB" |
| M8 | Virtual Location | https://www.mumuplayer.com/update/ | 3 | 2026-12-05 | "Fixed an issue where the Virtual Location page failed to load." |
| M9 | Privacy policy, NetEase | https://www.mumuplayer.com/privacy-policy.html | 2 | 2026-12-05 | "Hong Kong NetEase Interactive Entertainment Limited" |
| P1 | Free plan limits | https://appetize.io/pricing | 3 | 2026-12-05 | "2 active devices maximum 30 minutes refilled monthly" |
| P1b | Starter usage | https://appetize.io/pricing | 3 | 2026-12-05 | "500 minutes included, then $0.06/min" |
| P1c | Free session limit | https://appetize.io/pricing | 3 | 2026-12-05 | "Session limit 3 minutes" |
| P1d | Starter annual billing | https://appetize.io/pricing | 3 | 2026-12-05 | "Billed at $1068 $708/year" |
| P2 | Playwright automation | https://appetize.io/pricing | 3 | 2026-12-05 | "Automation with AppRecorder & Playwright" |
| P3 | Emulators and device list | https://docs.appetize.io/features/devices-and-os-versions | 1 | 2026-12-05 | "Appetize strive to support a healthy mixture of Android emulators and iOS simulators" |
| P3b | Pixel 9 Pro on Android 16 | https://docs.appetize.io/features/devices-and-os-versions | 1 | 2026-12-05 | "Pixel 9 Pro pixel9pro 15.0, 16.0" |
| P4 | ADB tunnel | https://docs.appetize.io/features/advanced-features/android/adb-tunnel | 1 | 2026-12-05 | "as if it were a device plugged into your computer via USB" |
| P5 | APK only, convert AAB | https://docs.appetize.io/platform/app-management/uploading-apps/android | 1 | 2026-12-05 | "Appetize currently supports the .apk format and also accepts .apks (APK Set archive) files for upload." |
| P6 | Mock location (page last updated 2 years ago; superseded by P14 for scoring and the page) | https://docs.appetize.io/features/mock-location | 1 | 2026-12-05 | "Appetize supports simulating device location" |
| P7 | SSO only on Enterprise | https://docs.appetize.io/account/single-sign-on | 1 | 2026-12-05 | "Single Sign-on is only available on our Enterprise plans." |
| P11 | SSO providers (integrations line) | https://docs.appetize.io/account/single-sign-on | 1 | 2026-12-05 | "Azure Active Directory" |
| P12 | Embed and share features | https://appetize.io/pricing | 3 | 2026-12-05 | "Sharable Links" |
| B14 | Prime billed monthly, cancel anytime | https://now.gg/myaccount/nowbux?tab=prime&source=bluestacks_website | 3 | 2026-12-05 | "Cancel anytime" |
| L9 | Window tiling | https://www.ldplayer.net/support/ldplayer-ldconsole-command-line-developer-usage-guide.html | 2 | 2026-12-05 | "Automatically arrange (tile) all emulator windows" |
| M10 | Remote control via mobile app | https://www.mumuplayer.com/help/win/membership-benefits.html | 2 | 2026-12-05 | "MuMuPlayer Mobile allows you to remotely access and control Android devices running in MuMuPlayer from an iOS or Android phone." |
| M11 | Windows on ARM beta | https://www.mumuplayer.com/ | 3 | 2026-12-05 | "Windows ARM Beta" |
| B15 | Android 11 removed for new instances | https://support.bluestacks.com/hc/en-us/articles/4415238471053-System-requirements-for-BlueStacks-5-on-Hyper-V-enabled-Windows-10-and-11 | 2 | 2026-12-05 | "Android 11 will no longer be available for creating new instances" |
| A15 | SDK asks consent before collecting | https://developer.android.com/studio/terms | 1 | 2026-12-05 | "the SDK will notify you and seek your consent" |
| P8 | SOC 2 Type 2 | https://appetize.io/security-privacy | 2 | 2026-12-05 | "Appetize is SOC 2 Type 2 compliant" |
| P9 | Privacy policy | https://appetize.io/legal | 2 | 2026-12-05 | "What data do we collect?" |
| P10 | Hosting options | https://docs.appetize.io/infrastructure/enterprise-hosting-options | 1 | 2026-12-05 | "Global Cloud, Private Cloud, and Self-Hosting" |
| L1 | Android 14, versions | https://www.ldplayer.net/ | 3 | 2026-12-05 | "Industry-leading Android 14." |
| L1b | LDPlayer 14 beta + 9 | https://www.ldplayer.net/ | 3 | 2026-12-05 | "LDPlayer 14 Beta LDPlayer 9" |
| L2 | Multi-instance | https://www.ldplayer.net/ | 3 | 2026-12-05 | "Break through the limit on the number of instances with exclusive memory compression technology." |
| L3 | ADB ports | https://www.ldplayer.net/support/ldplayer-adb-command-usage-guide.html | 2 | 2026-12-05 | "Each LDPlayer instance is exposed through an ADB debugging port." |
| L3b | Port clash 9 + 14 | https://www.ldplayer.net/support/ldplayer-adb-command-usage-guide.html | 2 | 2026-12-05 | "both will attempt to seize 5555" |
| L4 | Windows program | https://www.ldplayer.net/support/ldplayer-ldconsole-command-line-developer-usage-guide.html | 2 | 2026-12-05 | "ldconsole is a native Windows program" |
| L5 | GPS, resolution, installapp | https://www.ldplayer.net/support/ldplayer-ldconsole-command-line-developer-usage-guide.html | 2 | 2026-12-05 | "Set emulator GPS location" |
| L5b | Install application | https://www.ldplayer.net/support/ldplayer-ldconsole-command-line-developer-usage-guide.html | 2 | 2026-12-05 | "installapp --filename OR --packagename Install application" |
| L6 | LD Premium no ads; monthly or yearly | https://www.ldplayer.net/support/membership-system-introduction.html | 2 | 2026-12-05 | "There are no ads on the emulator desktop, and you can have a fresh interface." |
| L6b | Plan choice at checkout | https://www.ldplayer.net/support/membership-system-introduction.html | 2 | 2026-12-05 | "choose the monthly or yearly plan" |
| L6c | Non-refundable | https://www.ldplayer.net/support/membership-system-introduction.html | 2 | 2026-12-05 | "All LDPlayer Premium subscriptions are non-refundable." |
| L7 | VT required | https://www.ldplayer.net/support/how-to-enable-vt.html | 2 | 2026-12-05 | "By enabling VT, you can run mobile games and apps flawlessly on Windows 10 or 11" |
| L8 | Ads keep it free | https://www.ldplayer.net/blog/ldplayer-vs-bluestacks-ad-experience.html | 3 | 2026-12-05 | "ads help keep our emulator completely free to use" |
| E1 | Free, may contain ads | https://www.memuplay.com/ | 3 | 2026-12-05 | "MEmu Play is a free software that may contain advertisements." |
| E2 | Windows focus | https://www.memuplay.com/ | 3 | 2026-12-05 | "The Best Android Emulator for Windows" |
| E2b | Virtualization FAQ | https://www.memuplay.com/ | 3 | 2026-12-05 | "How to enable virtualization technology?" |
| E2c | Multiple instances | https://www.memuplay.com/ | 3 | 2026-12-05 | "Easy to run multiple accounts for same game or play multiple games on different instances simultaneously" |
| E3 | 9.5.9 release, ADB fix | https://www.memuplay.com/blog/memu-9-5-9-is-officially-released.html | 3 | 2026-12-05 | "Fixed an issue that prevented ADB connections when using Bridged Networking on Android 9 and above." |
| E3b | 9.5.9 date | https://www.memuplay.com/blog/memu-9-5-9-is-officially-released.html | 3 | 2026-12-05 | "Oliver | 2026-11-19" |
| E3c | Android 12 instance | https://www.memuplay.com/blog/memu-9-5-9-is-officially-released.html | 3 | 2026-12-05 | "Fixed compatibility issues with Hay Day on Android 12." |
| E3d | Multi-MEmu list | https://www.memuplay.com/blog/memu-9-5-9-is-officially-released.html | 3 | 2026-12-05 | "Enhanced Multi-MEmu Interface" |
| E4 | Google Play | https://www.memuplay.com/blog/memu-9-5-8-is-officially-released.html | 3 | 2026-12-05 | "Fixed an issue preventing 红果短剧 from appearing in Google Play search results." |
| E5 | Download host (Google Drive file link) | https://www.memuplay.com/blog/memu-9-5-9-is-officially-released.html | 3 | 2026-12-05 | "Download link:" |
| E6 | Privacy policy | https://www.memuplay.com/privacy.html | 2 | 2026-12-05 | "What data do we collect" |
| E7 | Publisher | https://www.memuplay.com/support.html | 3 | 2026-12-05 | "Copyright © 2026 Microvirt." |
| P13 | Dated changelog, Nov 2026; Android 17 added Aug 2026 | https://docs.appetize.io/changelog | 1 | 2026-12-05 | "Added support for Android 17 and the Pixel 11 Pro and Pixel 11 Pro XL devices" |
| P13b | November 2026 entry | https://docs.appetize.io/changelog | 1 | 2026-12-05 | "November 2026 New Automation Commands" |
| P14 | SDK setLocation | https://docs.appetize.io/javascript-sdk/api-reference/session | 1 | 2026-12-05 | "Sets the simulated location of the device." |
| B16 | Prime subscribe shows Coming Soon | https://now.gg/myaccount/nowbux?tab=prime&source=bluestacks_website | 3 | 2026-12-05 | "Coming Soon" |
| B17 | 4K resolution | https://support.bluestacks.com/hc/en-us/articles/360053245871-How-to-use-the-BlueStacks-5-Settings-menu | 2 | 2026-12-05 | "BlueStacks 5 supports up to 3840 x 2160 (4K) resolution" |
| L1c | LDPlayer 9 is Android 9 (vendor post dated 2022-07-20; page fact only, not a rubric credit) | https://www.ldplayer.net/support/ldplayer9-faster-higher-smother-android-emulator.html | 3 | 2026-12-05 | "Based on Android 9 aka Pie OS" |
| L10 | Version history, newest build 26 Nov 2026 | https://www.ldplayer.net/other/version-history-and-release-notes.html | 2 | 2026-12-05 | "Version: 14.0.39.0" |
| L11 | Privacy policy lists collected data | https://www.ldplayer.net/other/privacy_policy.html | 2 | 2026-12-05 | "App activity such as app installation, app uninstallation" |
| E8 | MEmu for Business: ad removal, contact form | https://www.memuplay.com/business | 3 | 2026-12-05 | "Remove all the advertisements to enjoy a faster loading speed and a better viewing experience" |
| E9 | Enterprise licence in privacy policy (2019 page: page fact only, not a rubric credit) | https://www.memuplay.com/privacy.html | 2 | 2026-12-05 | "inquiry process of enterprise license" |
| B13b | BlueStacks privacy policy date | https://www.bluestacks.com/terms-and-privacy.html | 2 | 2026-12-05 | "Privacy Policy Effective Date: July 11, 2024" |
| M12 | Resolution and device-model settings (V5.3.3, 2025-08-07) | https://www.mumuplayer.com/update/ | 3 | 2026-12-05 | "resolution settings (screen resolution, DPI), phone model (brand, device model" |
| B9c | ADB toggle in settings guide (dated Nov 3, 2026) | https://support.bluestacks.com/hc/en-us/articles/360053245871-How-to-use-the-BlueStacks-5-Settings-menu | 2 | 2026-12-05 | "Enable/disable Android debug bridge" |
| E12 | Business: APKs as Windows software | https://www.memuplay.com/business | 3 | 2026-12-05 | "Package your Android APK files into our powerful software" |
| E10 | Privacy policy date | https://www.memuplay.com/privacy.html | 2 | 2026-12-05 | "Last Updated: Sep, 2019" |
| E11 | Ad networks receive data | https://www.memuplay.com/privacy.html | 2 | 2026-12-05 | "Ad networks" |

## Rulings
Lead rulings, revision 1 (2026-12-05):
1. Release in the last 6 months: Appetize credited (docs.appetize.io/changelog, November 2026 entry, P13b) and LDPlayer credited (version history, builds through Nov 26, 2026, L10).
2. Evidence age, one rule for every tool and criterion: a rubric credit needs a vendor page published or updated within the last 2 years. MEmu's device-profile and rotation evidence is a 2020 blog post and no current MEmu page documents the same control (/business has only a heading), so no credit and no page claim. Appetize's credited pages checked: devices list (updated 1 month ago), ADB tunnel (9 days), upload Android (1 year), SSO (7 months), hosting (6 months), changelog (23 days); its mock-location page (2 years ago) was replaced by the SDK session reference (1 month ago, P14), so the sensor credit stands.
3. MEmu business page: ad removal and custom builds via a contact form, so MEmu has a paid offer with no published price. Free and entry access 8, Pricing clarity 9 (sales-only tier), Security and maintenance gains the business-licence point (7).
4. Appetize's privacy policy keeps its "states what is collected" credit.
5. Exact ties break alphabetically and the page says so (BlueStacks #3, MuMu Player #4, both 8.95).
6. "Business plan with SSO" column: only a plan that lists SSO is Yes (Appetize Enterprise). All others "No" or "No SSO listed".
Also applied: BlueStacks Prime shows "Coming Soon", so BlueStacks scores as fully free with no buyable paid product (10 and 10, unchanged totals; audit-1-a ruling).

7. Lead ruling, revision 2 (clarifies ruling 2): the 2-year evidence rule applies to feature and capability evidence (docs, blogs, changelogs, help articles). A legal page (privacy policy, terms) counts when it is the vendor's current, in-force version, whatever its effective date, because it states what is collected today. The BlueStacks (effective July 11, 2024) and MEmu (last updated Sep 2019) privacy credits stand, so audit-2 R1/R2's order swap does not apply. Undated feature pages that are live today count as current. BlueStacks ADB re-cited to B9c (Nov 3, 2026) and MuMu device profiles to M12 (2025-08-07).

Final order (unrounded, recomputed in revision 2): Android Emulator 9.75, Genymotion 9.40, BlueStacks 8.95, MuMu Player 8.95, Appetize 8.40, LDPlayer 8.20, MEmu 7.60.

## Absence checks
| Claim on the page | Pages checked (docs, pricing, help, trust, changelog) | Site search used | Result |
|---|---|---|---|
| LDPlayer: LD Premium has no public price | https://www.ldplayer.net/ (home), https://www.ldplayer.net/support/membership-system-introduction.html (help), https://www.ldplayer.net/support/ldplayer-adb-command-usage-guide.html and ldconsole guide (docs), https://www.ldplayer.net/other/privacy_policy.html (privacy/trust), https://www.ldplayer.net/other/version-history-and-release-notes.html (changelog), https://www.ldshop.gg?platformChannel=ldplayer-web (the site's "Sale" link; game top-ups only) | web search `site:ldplayer.net "LDPlayer" "free" ads "ad-free" OR "remove ads"` | Membership page says to choose "the monthly or yearly plan" after sign-in; no dollar price on any official page. Auditor confirmed 2026-12-05. A third-party listing quotes $2.99/month; not used. |
| MEmu for Business: no public price | https://www.memuplay.com/ (home), https://www.memuplay.com/business (business/pricing), https://www.memuplay.com/support.html (help), https://www.memuplay.com/blog/release-archive.html (changelog), https://www.memuplay.com/privacy.html (trust) | web search `"MEmu for Business" OR "MEmu enterprise" license Microvirt` | Business page offers ad removal and customisation through a contact form; no price on any page checked. Auditor confirmed 2026-12-05. |

## Gaps and open questions
- source-check reports 2 research-only quotes as MISSING because the pages fill text by script and the script's fetch got under 1,500 characters without rendering: M3b (mumuplayer.com/download/, "Latest update: Dec 3, 2026") and P9 (appetize.io/legal, "What data do we collect?"). Both quotes were confirmed in a headless-Chrome render on 2026-12-05. Neither quote is used verbatim on the page.
- developer.android.com URLs redirect to the same path with `?auto_signin=false` (a sign-in parameter Google adds). The draft cites the canonical paths.
- Ahrefs data unavailable (plan limit), so keyword volume and difficulty are not recorded.
- BlueStacks support pages (support.bluestacks.com) return HTTP 403 to plain fetches and load only in a rendered browser; source-check may flag B8, B9, B10 as NO-TEXT. Quotes were confirmed from a headless-Chrome render on 2026-12-05.
- BlueStacks Prime page (bluestacks.com/bluestacks-prime.html) redirects to now.gg and renders by script; the page also shows "Coming Soon" beside the subscribe button, so Prime may not be purchasable in every region. Draft cites the price only.
- MuMu Player's $10.00 monthly price is promotional (standard $12.00); if it ends, MuMu's "Free and entry access" drops to 8 and its total to 8.65, which keeps it at #4.
- Screenshots: [NEEDS HUMAN INPUT] markers left for the 7 product-page screenshots (do not block audit).
- Internal links: /android-studio-review/, /bluestacks-alternatives/ and /mobile-testing-tools/ are placeholders (soon: true or per brief), so not linked. Only /automation-testing-tools/ is linked.

## Internal link candidates
- /automation-testing-tools/ (live): anchor "automation testing tools" in the FAQ on emulators vs testing tools.
- Later, when written: /android-studio-review/ (Android Emulator card), /bluestacks-alternatives/ (BlueStacks card), /mobile-testing-tools/ (FAQ).
