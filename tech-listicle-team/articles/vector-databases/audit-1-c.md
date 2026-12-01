VERDICT: PASS

Scope: #6 Upstash Vector, #7 Chroma (table rows + cards). Lint: 0 FAIL, 6 WARN (Upstash INTEGRATIONS names 3 items: review only).

Verified 2026-11-15 against fetched pages:
- upstash.com/pricing/vector: Free $0, 10K daily queries, 1 GB, 100 namespaces; PAYG $0.40/100K requests; Fixed $60/mo, 99.9% SLA; Pro Contact us; no SSO listed. Match.
- upstash.com/docs/vector/features/hybridindexes: both quotes exact. The docs fuse results with RRF/DBSF and describe a reranker you build yourself; "no server-side reranking" still holds.
- trychroma.com/pricing: Starter $0 + $5 credits; Team $250 + $100 credits; Enterprise custom; $2.50/GiB written; $0.33/GiB-month; no SSO/RBAC. Match.
- docs.trychroma.com hybrid-search: dense semantic + sparse keyword RRF; "operates on the documents that pass the filter" exact.
- Other links (namespaces, filtering, integrations, intro, cloud getting-started) are carried over from source-check.md verified claims (reuse rule).

Rubric math: Upstash 9/6/10/9/4 = 7.45 -> 7.5. Chroma 7/8/8/9/5 = 7.1. Both match.
Excluded vendors: none in scope (LangChain allowed). Nothing stated more strongly than the sources. House rules OK.

Fixes: none.
