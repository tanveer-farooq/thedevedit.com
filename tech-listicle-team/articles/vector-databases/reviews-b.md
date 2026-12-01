`#4` `tp`

### turbopuffer

**Best for large search on object storage** · **8.4 /10** (editorial score) · [Visit turbopuffer ↗](https://turbopuffer.com/pricing)

turbopuffer is an object-storage native search engine that pairs vector search with BM25 full-text search and server-side rank fusion.

<!-- END OF CARD -->

turbopuffer says it uses ["only object storage for state and NVMe SSD with memory cache for compute"](https://turbopuffer.com/docs).

[NEEDS HUMAN INPUT: turbopuffer homepage screenshot, caption "turbopuffer homepage, captured <date>", domain turbopuffer.com shown]

- **WHY WE PICKED IT:** Its docs cover hybrid search, with ["server-side rank fusion via RRF"](https://turbopuffer.com/docs/hybrid) and native reranking. Pricing clarity scores 9 because [every tier has a published price](https://turbopuffer.com/pricing), enterprise included.
- **WHO IT'S FOR:** Teams with large or fast-growing indexes that want search costs tied to object storage, not memory.
- **STANDOUT FEATURES:**
  - **Native reranking:** [set `rerank_by` on the multi-query](https://turbopuffer.com/docs/hybrid) to score and reorder combined candidates.
  - **Filtered search:** filters run ["against an inverted index"](https://turbopuffer.com/docs) alongside vector and full-text queries.
  - **BYOC:** deploy [into your own AWS, GCP, or Azure account](https://turbopuffer.com/docs/byoc) on the enterprise plan.
- **INTEGRATIONS:** Integrations include embedding models from Cohere, Google Gemini and Voyage AI, shown in the [turbopuffer quickstart](https://turbopuffer.com/docs/quickstart), plus SDKs for Python, TypeScript, Go, Java, Ruby, Rust and C#.
- **PRICING:** As of Nov 2026, [launch has a $16/mo minimum usage](https://turbopuffer.com/pricing); scale has a $256/mo minimum; enterprise starts at $4,096/mo with a 35% usage premium.
- **PROS:**
  - [SOC 2 report and GDPR-ready DPA](https://turbopuffer.com/pricing) on every plan.
  - [SSO and audit logs](https://turbopuffer.com/pricing) start on the scale plan.
  - [Per-namespace CMEK](https://turbopuffer.com/pricing) and private networking on enterprise.
- **CONS:**
  - We found no free tier on its [pricing page](https://turbopuffer.com/pricing).
  - [Unused minimum amounts](https://turbopuffer.com/pricing) don't roll over to next month.
  - We found no RBAC in its [docs](https://turbopuffer.com/docs) or pricing page.
- **SCORE BREAKDOWN:** Search features 8 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and data 9

`#5` `Su`

### Supabase

**Best for vectors inside Postgres** · **8.2 /10** (editorial score) · [Visit Supabase ↗](https://supabase.com/pricing)

Supabase is a Postgres platform that adds vector search through pgvector, with hybrid keyword search and row-level security on results.

<!-- END OF CARD -->

Supabase calls it ["an open source toolkit for developing AI applications using Postgres and pgvector."](https://supabase.com/docs/guides/ai)

[NEEDS HUMAN INPUT: Supabase homepage screenshot, caption "Supabase homepage, captured <date>", domain supabase.com shown]

- **WHY WE PICKED IT:** Entry access scores full marks: a [Free plan and Pro from $25/mo](https://supabase.com/pricing). Its docs show [hybrid search with `tsvector` and `pgvector`](https://supabase.com/docs/guides/ai/hybrid-search) in plain Postgres.
- **WHO IT'S FOR:** Teams already on Postgres that want embeddings next to their app data, auth and permissions.
- **STANDOUT FEATURES:**
  - **Permission-aware search:** row-level security can [restrict which documents a vector similarity search returns](https://supabase.com/docs/guides/ai/rag-with-permissions).
  - **Embeddings in Edge Functions:** generate embeddings [using open source models directly in Edge Functions](https://supabase.com/docs/guides/ai).
  - **Self-hosting:** run it yourself with [the Docker setup or the Supabase CLI](https://supabase.com/pricing).
- **INTEGRATIONS:** Integrations include OpenAI, Hugging Face, LangChain and LlamaIndex, listed in the [Supabase AI and vectors docs](https://supabase.com/docs/guides/ai).
- **PRICING:** As of Nov 2026, [Free is $0, Pro is from $25/mo](https://supabase.com/pricing), Team is from $599/mo and Enterprise is custom.
- **PROS:**
  - [Team adds SOC 2, ISO 27001](https://supabase.com/pricing) and dashboard SSO.
  - [Platform audit logs](https://supabase.com/pricing) are included on Team and Enterprise.
  - Vectors, auth and app tables share [one Postgres database](https://supabase.com/docs/guides/ai).
- **CONS:**
  - [Free projects pause](https://supabase.com/pricing) after one week of inactivity.
  - We found no customer-managed keys in its [pricing page](https://supabase.com/pricing).
  - We found no tenant partitions or reranking in its [AI docs](https://supabase.com/docs/guides/ai).
- **SCORE BREAKDOWN:** Search features 7 · Deployment options 8 · Free and entry 10 · Pricing clarity 9 · Admin and data 8
