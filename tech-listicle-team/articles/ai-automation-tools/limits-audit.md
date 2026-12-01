VERDICT: PASS
SCOPE: delta audit of the + lines in diff-limits.txt (final-pre-limits.md to final.md), 2026-11-15. Copy-only pass, so lint counts were not redone (0 FAIL).
GEMINI LAYER: SKIPPED (copy-only delta with no new facts; every fact checked against the page cache)
CRAWLER CHECK: NOT RUN (delta copy audit)

## Fixes required
None

## Checks on the + lines
1. Support: ✓. Every fact traces to the page's verified text or to its cited page in cache/.
   - Power Automate, "free for work or school accounts in a Microsoft Entra tenant": the licensing/types page lists "Power Automate Free License type User license (free)", and says basic capabilities are "included at no cost for work or school accounts in a Microsoft Entra tenant". "Basic version" keeps the scope. VERIFIED.
   - UiPath, "its free Community plan includes Autopilot": uipath.com/pricing, Community ("free forever"), says "Start quickly with ... UiPath Autopilot". The Visit button links that page. VERIFIED.
   - n8n: docs.n8n.io/deploy/host-n8n says "Without a license key, n8n runs as the free Community edition". VERIFIED.
   - Activepieces: the license page says "core is released as open source under the MIT license". VERIFIED.
   - Automation Anywhere overview: the Community Edition page says "build AI-powered automations on our Automation 360 cloud platform" and names Prompt-to-Automate. VERIFIED.
   - Zapier and Make: same facts, quotes and links as before. The "AI automation platform" category comes from the dek. VERIFIED.
2. Nothing got stronger: ✓.
   - "Free for" (Power Automate) is backed by Microsoft's own "(free)" license type and keeps the "basic version" and Entra-tenant limits.
   - `BEST SELF-HOSTED` reads the same as the card tag "Best for self-hosting".
3. No lead/overview repeats: ✓.
   - UiPath names Autopilot twice, but the lead says it is included and the overview says what it does.
   - Other overlaps were already there before this pass and are between a lead and a review field, not between a lead and its overview. Example: "flat" appears in both the Activepieces lead and PRICING.
4. House rules: ✓. No em or en dashes, no "tested", and no new vendor names.

## Optional (not required for PASS)
- n8n quick pick: UiPath (9.7) also offers a self-hosted Automation Suite. For a label that can't be read as ranking n8n above UiPath on self-hosting, change `BEST SELF-HOSTED` → `SELF-HOST FOR FREE` (copy, 18 characters). This mirrors the short answer, "or n8n to self-host for free".
