VERDICT: REVISE

Audit cycle 1 (speed mode), 2026-11-15. Sources: research-v2.md, source-check.md, cache fetched 2026-11-15 (all pricing pages), live WebFetch of supabase.com/pricing.

## Claims
- All plan/price cells verbatim-supported in today's cache: Pinecone ($20/month flat, $50 and $500 min usage), Zilliz (From $0 serverless, $126 dedicated, From $197, 5 GB, CMEK, SOC 2 Type II), Weaviate ($45/mo, RBAC all plans, SSO Premium, customer keys), Qdrant (usage-based, billed hourly, SSO/Private VPC Links Premium), turbopuffer ($16, $256, >= $4,096, 35% premium, CMEK, SSO/audit logs), Upstash ($0.4 per 100K, 10K daily, $60), Chroma ($5 credits, $250, $2.50, $0.33).
- Supabase $25 / $599 absent from cached text (script-rendered); confirmed live today: "from $25/month", "from $599/month". OK.
- Source-check MISSING/PARTIAL rows W4, S2, T2, T3 re-checked: text present in cache (differences are backtick/markup only). T7 model names are not quoted on the page; OK.
- Nothing stronger than sources found. No excluded vendors named (LangChain/LangGraph allowed; Google, AWS allowed per excluded-vendors.md; Databricks and Fireworks correctly omitted).

## Rubric math
All 7 weighted totals check: 9.55->9.6, 9.45->9.5, 9.0, 8.7, 8.15->8.2, 7.45->7.5, 7.1. Sub-scores consistent with rubric rules.

## Links
Internal: /vector-databases/, /open-source-llms/, /ai-agents/ return 200. Submit page correctly [LINK PENDING]. No em dashes.

## Fixes
copy: paragraph over 2 sentences (CTA line)
**Built a vector database? Send it in.** We review every submission against the same rubric. Listing is free. Get your tool listed [LINK PENDING: submit page, URL not set] -> **Built a vector database? Send it in.** We review every free submission against the same rubric: get your tool listed [LINK PENDING: submit page, URL not set]
