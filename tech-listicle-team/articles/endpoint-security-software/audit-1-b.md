VERDICT: REVISE

Audit cycle 1, group B (tools #4 Microsoft Defender, #5 ESET PROTECT). Checked 2026-11-15 against cached pages fetched today (cache/739738ef62c2c5ad.txt, 8c02220fd9288dd6.txt, 9b69d6ba908553d8.txt, d68b47fda4db0b7f.txt).

Lint: 0 FAIL, 4 WARN (Defender INTEGRATIONS names 3 items; advisory only).
Exclusions: Microsoft and ESET not on excluded-vendors.md (Microsoft explicitly allowed). OK.
Rubric math: Defender 7/10/10/9/7 -> 8.20 (8.2 OK). ESET 9/6/8/8/7 -> 7.75 (7.8 OK). Sub-scores consistent with rubric rules and not stronger than sources.

Verified (Defender): $3.00 user/month paid yearly; "automatic attack disruption" quote; "examine and respond to alerts" quote; "up to five devices per user, with no minimum device requirement"; 300-user cap; Windows/macOS/iOS/Android; one-month trial with credit card required; Lighthouse; Intune P1 in Business Premium; Defender Suite $12.00 user/month; Endpoint covers Linux, EDR, mobile, advanced hunting.
Verified (ESET): full disk encryption quote (exact substring); "24/7 expert oversight"; firewall, web and device control; LiveGuard sandboxing/zero day; guided onboarding; Plus add-on for Microsoft 365/Google Workspace and patching; trial "No credit card required" on /us/business/; no OS list on plans page.

Issue 1 (accuracy): on the plans page the $216.00 sits beside the guided onboarding / MDR service text, not a Core or Premium plan price, so tying it to the plans implies a plan price the source does not show.

Fixes (find -> replace):
sells Core and Premium per year; it shows $216.00 without a clear unit. -> sells Core and Premium as yearly subscriptions priced by device count; no per-device price was readable.
