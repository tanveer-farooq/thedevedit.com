VERDICT: REVISE

Scope: #6 Tenable Nessus, #7 Burp Suite. Pages fetched 2026-11-15: tenable.com/products/nessus/nessus-professional, /nessus-essentials, /buy; portswigger.net/burp/pro, /burp/communitydownload, /buy/pro.

Lint: 0 FAIL, 8 WARN (out of scope apart from the Nessus and Burp word counts, 163 each, which are soft warnings).
Excluded vendors: Tenable and PortSwigger are not on the list, and neither are their parents. Clean.
Rubric math: Nessus 7*.30+6*.15+8*.15+9*.15+6*.25 = 7.05, shown as 7.1. Burp 6*.30+6*.15+8*.15+8*.15+5*.25 = 6.35, shown as 6.4. Both are correct, and the criterion scores match the rubric.
Verified: 336K+ CVEs quote, 450+ templates, CIS audit quote, 5 IPs, non-commercial use, $4,790 and $6,790 for 1-year terms, multi-year "Save", no monthly plan. Also verified: $499, the Community proxy and tools quotes, Intruder demo only, 300+ extensions and 250+ authors, no named integrations.

## Fixes (find -> replace)

1. Comparative claim is stronger than the source ("most in the industry" is Tenable's own claim, and we made no comparison across this list):
FIND: Nessus has the widest vulnerability coverage on this list and clear one-year prices
REPLACE: Nessus claims the most CVE coverage in the industry and shows clear one-year prices

2. The per-user rule is not on the cited /burp/pro page. It is on portswigger.net/buy/pro ("Everyone who uses Burp Suite Professional needs to have a subscription", 1-year term):
FIND: [Burp Suite Professional is $499](https://portswigger.net/burp/pro) per user per year.
REPLACE: [Burp Suite Professional is $499](https://portswigger.net/burp/pro), with [one subscription per user](https://portswigger.net/buy/pro) on 1-, 3- or 10-year terms.
