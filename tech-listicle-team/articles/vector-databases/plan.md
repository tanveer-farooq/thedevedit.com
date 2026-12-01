# Plan: vector-databases (scout, 2026-11-15)

Rubric order for every SCORE BREAKDOWN line: Search features · Deployment options · Free and entry · Pricing clarity · Admin and data.

| Rank | id | Name | Initial | Best-for tag | Score breakdown | Claim IDs |
|---|---|---|---|---|---|---|
| 1 | pinecone | Pinecone | Pi | Best for managed RAG search | Search features 10 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and data 10 (9.6) | P1–P4 |
| 2 | weaviate | Weaviate | We | Best open source with built-in embeddings | Search features 10 · Deployment options 10 · Free and entry 10 · Pricing clarity 8 · Admin and data 9 (9.5) | W1–W6 |
| 3 | qdrant | Qdrant | Qd | Best for self-hosting and hybrid cloud | Search features 10 · Deployment options 10 · Free and entry 8 · Pricing clarity 7 · Admin and data 9 (9.0) | Q1–Q7 |
| 4 | turbopuffer | turbopuffer | tp | Best for large search on object storage | Search features 9 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and data 9 (8.7; corrected 2026-11-15, built-in embedding per T9) | T1–T9 |
| 5 | supabase | Supabase | Su | Best for vectors inside Postgres | Search features 7 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and data 8 (8.2) | S1–S4 |
| 6 | upstash-vector | Upstash Vector | Up | Best for serverless pay per request | Search features 9 · Deployment options 6 · Free and entry 10 · Pricing clarity 9 · Admin and data 4 (7.5) | U1–U4 |
| 7 | chroma | Chroma | Ch | Best for local-first prototyping | Search features 7 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and data 5 (7.1) | C1–C4 |

## Group split
- **A (#1–#3):** Pinecone, Weaviate, Qdrant → reviews-a.md
- **B (#4–#5):** turbopuffer, Supabase → reviews-b.md
- **C (#6–#7):** Upstash Vector, Chroma → reviews-c.md

## Notes for writers
- Refetch every source today before quoting; quotes in research.md claim table are from 2026-11-15 fetches.
- Integrations are not sourced yet: fetch each vendor's integrations page; allowed names only (never Databricks, MongoDB, Redis, Elastic, Snowflake, Confluent, Fivetran, Cloudflare, GitHub). LangChain is allowed.
- Don't name Redis in the Upstash review. Don't link github.com (excluded).
- Missing rubric elements are "we found no … in its docs", never "it can't".
