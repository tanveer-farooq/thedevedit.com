VERDICT: REVISE

Audit cycle 1 (speed mode), 2026-11-15. Sources: research-v2.md, source-check.md, cache files fetched today (okta pricing 6758cbbedfb6c5eb, entra pricing 591e5b28fcbdb7a2, SSO docs 0c6c447494a85fcb). Rubric math OK (8.8, 8.4). No excluded vendors. No em dashes. Internal links /how-we-test/, /security/, /it-management/ all 200.

## Fixes (exact find -> replace)

1. claim: Okta's pricing page lists Enterprise ("Inquire for pricing") above Professional, so Professional is not the top tier.
FIND: | Top tier | Entra Suite $12.00 user/month | Professional, price on request |
REPLACE: | Top tier | Entra Suite $12.00 user/month | Enterprise, price on request |

2. claim: same issue, pricing table.
FIND: | Top tier | Entra Suite: $12.00 user/month | Professional: price on request |
REPLACE: | Top tier | Entra Suite: $12.00 user/month | Professional and Enterprise: price on request |

3. claim: Okta compare table lists Adaptive MFA as an "Add-on" for Starter, so "requires" overstates.
FIND: - Adaptive MFA requires the $17 Essentials suite
REPLACE: - Adaptive MFA is included from the $17 Essentials suite, an add-on below it

4. claim: same, feature section.
FIND: Adaptive MFA starts in the $17 Essentials suite, not Starter.
REPLACE: Adaptive MFA is included from the $17 Essentials suite and listed as an add-on for Starter.

5. claim: "for every directory" not in sources; pricing page says Free is included with a Microsoft cloud subscription.
FIND: - Free license tier for every directory
REPLACE: - Free license tier included with Microsoft cloud subscriptions

6. claim: "relies on Okta's own agents" is unsourced.
FIND: That covers more source types but relies on Okta's own agents.
REPLACE: That covers more directory source types than AD alone.

7. claim: "cheaper risk-based tier" is not a sourced comparison.
FIND: **Winner:** Microsoft Entra ID, for no stated minimum and a cheaper risk-based tier.
REPLACE: **Winner:** Microsoft Entra ID, for no stated minimum contract.

8. copy: cite final URLs after redirects (source-check.md).
FIND: (https://learn.microsoft.com/en-us/entra/fundamentals/whatis)
REPLACE: (https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
(apply to both occurrences)
FIND: (https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing)
REPLACE: (https://www.microsoft.com/en-us/security/microsoft-entra-pricing)
FIND: (https://www.okta.com/products/single-sign-on/)
REPLACE: (https://www.okta.com/products/single-sign-on-workforce-identity/)

9. copy: author paragraph has 3 sentences (limit 2); the CTA already links /security/.
FIND:  More identity and security picks are on our [Security hub](https://thedevedit.com/security/).
REPLACE: (delete; keep the preceding period)
