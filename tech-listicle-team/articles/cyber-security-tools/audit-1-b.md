VERDICT: REVISE

Scope: #4 CrowdStrike Falcon, #5 Okta. Lint: 0 FAIL. Sources: cached pricing pages fetched 2026-11-15 (crowdstrike.com/en-us/pricing/, okta.com/pricing/).
Excluded vendors: none in scope. Rubric math: Falcon 2.4+0.9+1.2+1.35+1.25=7.10 OK; Okta 2.1+0.9+1.5+1.05+1.5=7.05 -> 7.1 OK.
Verified: Falcon Go/Pro/Enterprise $7.99/$14.99/$19.99 monthly, Go 100-device cap, 15-day trial no card, 30-day refund, Go lists EDR/Threat Intel & Hunting/Identity Protection/Next-Gen SIEM, Complete MDR quote, Win/macOS/Linux quote. Okta Starter $6, Essentials $17, billed annually, $1,500 minimum, Integrator 10 active users non-production, 180-day inactivity, 5 Workflows, SSO/MFA/Universal Directory, products bought individually, API Access Management add-on.
Issue: pricing table does not clearly show Lifecycle Management as an add-on to Starter (row parses as add-on in fewer columns than Adaptive MFA/Device Access). Claim is stronger than source.

## Fixes
- **Modular add-ons:** Adaptive MFA, Device Access and Lifecycle Management can be added to Starter or Essentials. -> - **Modular add-ons:** Adaptive MFA and Device Access are listed as add-ons for Starter and Essentials.
