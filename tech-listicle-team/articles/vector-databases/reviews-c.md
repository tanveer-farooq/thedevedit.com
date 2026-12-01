`#6` `Up`

## Upstash Vector

**Best for serverless pay per request** · **7.5 /10** (editorial score) · [Visit Upstash Vector ↗](https://upstash.com/pricing/vector)

Upstash Vector is a serverless vector database billed per request, with hybrid indexes, namespaces and hosted embedding models.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Search scores 9 because [hybrid indexes "manage a dense and a sparse index component for you"](https://upstash.com/docs/vector/features/hybridindexes). Entry access is full marks: a free plan plus [pay as you go at $0.4 per 100K requests](https://upstash.com/pricing/vector).
- **WHO IT'S FOR:** Developers on serverless apps who want vector search priced by request, not by cluster.
- **STANDOUT FEATURES:**
  - **Hybrid indexes:** one index holds [dense and sparse components](https://upstash.com/docs/vector/features/hybridindexes), so keyword and semantic search share it.
  - **Hosted embedding:** Upstash ["provides some hosted models"](https://upstash.com/docs/vector/features/hybridindexes) so you can upsert and query raw text.
  - **Namespaces:** you can [partition a single index into multiple isolated namespaces](https://upstash.com/docs/vector/features/namespaces).
  - **SQL-like filters:** metadata filters use a [syntax that resembles SQL](https://upstash.com/docs/vector/features/filtering).
- **INTEGRATIONS:** Integrations include [LangChain](https://upstash.com/docs/vector/integrations/langchain) and [LlamaIndex](https://upstash.com/docs/vector/integrations/llamaindex), both documented in Upstash's own docs.
- **PRICING:** As of Nov 2026, [Free is $0 with 10K daily queries and 1 GB](https://upstash.com/pricing/vector); pay as you go is $0.4 per 100K requests; Fixed is $60/mo; Pro is "Contact Us."
- **PROS:**
  - [Free plan](https://upstash.com/pricing/vector) allows 100 namespaces and 1 GB of data.
  - [Fixed plan](https://upstash.com/pricing/vector) adds a 99.9% uptime SLA.
  - Hosted models remove a separate embedding pipeline.
- **CONS:**
  - We found no server-side reranking in its docs.
  - Managed only; we found no self-hosted or BYOC option.
  - We found no SSO, RBAC or SOC 2 on fetched pages.
- **SCORE BREAKDOWN:** Search features 9 · Deployment options 6 · Free and entry 10 · Pricing clarity 9 · Admin and data 4

`#7` `Ch`

## Chroma

**Best for local-first prototyping** · **7.1 /10** (editorial score) · [Visit Chroma ↗](https://www.trychroma.com/pricing)

Chroma is an Apache 2.0 vector database you can run locally, self-host or use as the managed Chroma Cloud.

<!-- END OF CARD -->

- **WHY WE PICKED IT:** Chroma says you can ["run it locally, self-host, or use Chroma Cloud"](https://docs.trychroma.com/docs/overview/introduction), which suits prototypes that later move to production. Chroma Cloud also adds [dense plus sparse hybrid search with RRF](https://docs.trychroma.com/cloud/search-api/hybrid-search).
- **WHO IT'S FOR:** Developers prototyping RAG on a laptop who want the same API in a managed cloud later.
- **STANDOUT FEATURES:**
  - **Open source:** ["Chroma is licensed under Apache 2.0"](https://docs.trychroma.com/docs/overview/introduction).
  - **Hybrid RRF:** Cloud search combines [dense semantic and sparse keyword embeddings](https://docs.trychroma.com/cloud/search-api/hybrid-search) with rank fusion.
  - **Filtered ranking:** each RRF component ["operates on the documents that pass the filter"](https://docs.trychroma.com/cloud/search-api/hybrid-search).
  - **SOC 2 cloud:** [Chroma Cloud is SOC 2 Type II certified](https://docs.trychroma.com/cloud/getting-started).
- **INTEGRATIONS:** Integrations include OpenAI, Cohere, Hugging Face, Ollama, LangChain, LlamaIndex and Haystack, per [Chroma's integrations docs](https://docs.trychroma.com/integrations/chroma-integrations).
- **PRICING:** As of Nov 2026, [Starter is $0/mo plus usage with $5 free credits](https://www.trychroma.com/pricing); Team is $250/mo plus usage with $100 credits; Enterprise is custom.
- **PROS:**
  - [Usage rates are published](https://www.trychroma.com/pricing): $2.50 per GiB written.
  - Storage costs [$0.33 per GiB per month](https://www.trychroma.com/pricing).
  - Same database runs locally, self-hosted or in Cloud.
- **CONS:**
  - [Team plan](https://www.trychroma.com/pricing) jumps to $250/mo plus usage.
  - We found no SSO, RBAC or audit logs in its docs.
  - We found no tenant partitions or server-side reranking documented.
- **SCORE BREAKDOWN:** Search features 7 · Deployment options 8 · Free and entry 8 · Pricing clarity 9 · Admin and data 5
