VERDICT: REVISE

# Audit 1: microsoft-sentinel-vs-splunk (2026-11-15, speed mode)

Sources: all 11 vendor pages in tech-listicle-team/cache were fetched 2026-11-15 (today). Every quote in final.md matched the cached text. Splunk pricing page returned 403, and the article says so correctly.

## Checks
- Claims: C1-C19 supported. Also confirmed: "no credit card required" (Splunk Enterprise and Cloud pages), LDAP (Splunk SAML/auth docs), Microsoft Entra ID RBAC (roles page), Azure portal to Defender portal move (sentinel-defender-portal page), Detection Studio (ES page).
- Pricing and plan tables: every cell is backed word for word or by a direct paraphrase. No cell relies only on a summary.
- Excluded vendors: none. Microsoft and Splunk are allowed. Defender is a Microsoft product.
- Rubric math: Sentinel 2.25+1.6+1.8+0.9+0.9+0.9 = 8.35, rounded to 8.4. Splunk 2.25+1.8+1.0+1.5+0.8+0.9 = 8.25, rounded to 8.3. Correct, and it matches research-v2.
- Em dashes: 0.
- Links: https://thedevedit.com/siem-tools/ returned 200. https://thedevedit.com/cyber-security-tools/ returns 200 now (source-check saw a 404 earlier), so the LINK PENDING placeholder can become a real link. The placeholder markup is also broken.
- Redirects: the Azure pricing URL and the Splunk SAML docs URL both redirect. Cite the final URLs.
- Paragraphs: two FAQ answers run to 3 sentences.
- Stronger than sources: "Longest free trial" is a comparative the docs do not state.

## Fixes (exact find -> replace)
1. [copy] `[LINK PENDING: /cyber-security-tools/] (https://thedevedit.com/cyber-security-tools/)` -> `[Cybersecurity tools](https://thedevedit.com/cyber-security-tools/)`
2. [copy] `Its [pricing page](https://azure.microsoft.com/en-us/pricing/details/microsoft-sentinel/) cites` -> `Its [pricing page](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/) cites`
3. [copy] `so check the [Azure pricing page](https://azure.microsoft.com/en-us/pricing/details/microsoft-sentinel/).` -> `so check the [Microsoft Sentinel pricing page](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/).`
4. [copy] `start the [Microsoft Sentinel free trial](https://azure.microsoft.com/en-us/pricing/details/microsoft-sentinel/)` -> `start the [Microsoft Sentinel free trial](https://www.microsoft.com/en-us/security/pricing/microsoft-sentinel/)`
5. [copy] `Splunk's [docs](https://docs.splunk.com/Documentation/Splunk/latest/Security/HowSAMLSSOworks) cover` -> `Splunk's [docs](https://help.splunk.com/en/splunk-enterprise/administer/manage-users-and-security/10.6/use-saml-as-an-authentication-scheme-for-single-sign-on/configure-single-sign-on-with-saml) cover`
6. [claim] `- Longest free trial, 60 days for Splunk Enterprise` -> `- 60-day free trial for Splunk Enterprise, no credit card required`
7. [copy] `We cannot say for sure. Sentinel publishes per-GB and commitment pricing, while Splunk's pricing page was not reachable when we checked. Compare quotes on your own daily log volume.` -> `We cannot say for sure, because Splunk's pricing page was not reachable when we checked. Sentinel publishes per-GB and commitment pricing, so compare quotes on your own daily log volume.`
8. [copy] `Yes. Splunk Enterprise can be deployed on-prem, in a private cloud or hybrid. Splunk Cloud Platform is the hosted option.` -> `Yes. Splunk Enterprise can be deployed on-prem, in a private cloud or hybrid, and Splunk Cloud Platform is the hosted option.`
